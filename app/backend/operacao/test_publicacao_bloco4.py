"""Provas locais estruturais/controladas. Não executa Actions, SQL ou Azure."""
import contextlib
import copy
import importlib.util
import io
import json
from pathlib import Path
import sys
import unittest
from unittest.mock import patch
import urllib.error

import yaml  # ferramenta já disponível neste ambiente; não é dependência da aplicação
import configurar_publicacao as config
import firewall_temporario as firewall
import health_publicacao as health
import resumir_publicacao as resumo

RAIZ = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location(
    "evidencia_backend", RAIZ / "frontend/scripts/conferir_backend.py")
evidencia = importlib.util.module_from_spec(spec)
spec.loader.exec_module(evidencia)


def workflow(nome):
    return yaml.safe_load((RAIZ.parent / ".github/workflows" / nome).read_text())


class WorkflowsTests(unittest.TestCase):
    def setUp(self):
        self.backend = workflow("publicar-backend.yml")
        self.frontend = workflow("publicar-frontend.yml")

    def test_manual_sem_push_preview_e_serializado_sem_cancelar(self):
        for w in (self.backend, self.frontend):
            self.assertEqual(["workflow_dispatch"], list(w["on"]))
            self.assertFalse(w["concurrency"]["cancel-in-progress"])
            self.assertEqual({"contents": "read"}, w["permissions"])
            for job in w["jobs"].values():
                self.assertGreater(job["timeout-minutes"], 0)
                self.assertNotIn("continue-on-error", job)

    def test_empacotamento_sem_qualificacao_oidc_secrets_sql_ou_azure(self):
        self.assertEqual({"empacotar", "publicar"}, set(self.backend["jobs"]))
        job = self.backend["jobs"]["empacotar"]
        texto = json.dumps(job)
        self.assertEqual("windows-latest", job["runs-on"])
        self.assertEqual({"contents": "read"}, job["permissions"])
        for proibido in ("secrets.", "azure/login", "LOCADORA_MANUTENCAO_CONEXAO", "id-token"):
            self.assertNotIn(proibido, texto)
        runs = [s["run"] for s in job["steps"] if "run" in s]
        self.assertEqual(["./app/backend/operacao/empacotar-windows.ps1"], runs)
        for proibido in ("qualificar-windows", "dotnet test", "Fotos.Windows"):
            self.assertNotIn(proibido, json.dumps(self.backend))
        script = (RAIZ / "backend/operacao/empacotar-windows.ps1").read_text()
        for exigido in ("'restore'", "'--locked-mode'", "'publish'", "'--no-restore'",
                        "'operacao/verificar-pacote.py'", "Compress-Archive",
                        "Get-FileHash $zip -Algorithm SHA256", "'Destino deve ser novo.'"):
            self.assertIn(exigido, script)
        for proibido in ("qualificar-windows", "'test'", "azure", "Remove-Item"):
            self.assertNotIn(proibido, script)
        upload = next(s for s in job["steps"] if s.get("uses") == "actions/upload-artifact@v4")
        self.assertEqual("backend-${{ github.sha }}", upload["with"]["name"])
        self.assertEqual(1, upload["with"]["retention-days"])
        self.assertEqual("error", upload["with"]["if-no-files-found"])
        self.assertEqual(["${{ runner.temp }}/locadora-pacote/api.zip",
                          "${{ runner.temp }}/locadora-pacote/api.sha256"],
                         upload["with"]["path"].splitlines())

    def test_remoto_depende_pacote_main_gates_e_oidc_restrito(self):
        job = self.backend["jobs"]["publicar"]
        self.assertEqual("empacotar", job["needs"])
        self.assertEqual("${{ inputs.publicar && inputs.gates_aprovados && github.ref == "
                         "'refs/heads/main' && needs.empacotar.result == 'success' && "
                         "vars.F7_PUBLICACAO_LIBERADA == 'true' }}", job["if"])
        self.assertEqual({"contents": "read", "id-token": "write"}, job["permissions"])
        steps = {s["id"]: s for s in job["steps"] if "id" in s}
        self.assertEqual("azure/login@v2", steps["login"]["uses"])
        self.assertNotIn("creds", steps["login"]["with"])
        self.assertEqual("${{ always() && steps.login.outcome == 'success' && "
                         "steps.firewall.outcome != 'skipped' }}", steps["cleanup"]["if"])
        self.assertNotIn("continue-on-error", steps["cleanup"])
        for id in ("configuracao", "deploy"):
            self.assertIn("success()", steps[id]["if"])
            self.assertIn("steps.cleanup.outcome == 'success'", steps[id]["if"])
        ordem = [s["id"] for s in job["steps"] if "id" in s]
        self.assertEqual(["login", "firewall", "manutencao", "cleanup", "configuracao", "deploy", "health"], ordem)
        self.assertEqual("${{ runner.temp }}/backend/api.zip", steps["deploy"]["with"]["package"])
        self.assertNotIn("publish-profile", steps["deploy"]["with"])
        runs = "\n".join(s.get("run", "") for s in job["steps"])
        self.assertIn("sha256sum --check api.sha256", runs)
        self.assertNotIn("dotnet publish", runs)  # não reconstrói API após inspeção
        download = next(s for s in job["steps"] if s.get("uses") == "actions/download-artifact@v4")
        self.assertEqual("backend-${{ github.sha }}", download["with"]["name"])
        self.assertEqual("${{ runner.temp }}/backend", download["with"]["path"])
        self.assertIn('python "$GITHUB_WORKSPACE/app/backend/operacao/verificar-pacote.py" api', runs)
        self.assertEqual("Publicar exatamente o ZIP inspecionado", steps["deploy"]["name"])
        posicoes = [s.get("id", s.get("name", "")) for s in job["steps"]]
        self.assertLess(posicoes.index("Conferir pacote transferido"), posicoes.index("login"))
        self.assertNotIn("${{ secrets.", runs)
        for step in job["steps"]:
            if "run" in step:
                self.assertNotIn("${{ inputs.", step["run"])

    def test_contexto_runner_somente_em_step(self):
        # GitHub recusa o arquivo inteiro quando `runner` aparece em
        # jobs.<job_id>.env; o contexto só é válido em steps.
        for w in (self.backend, self.frontend):
            for job in w["jobs"].values():
                for valor in job.get("env", {}).values():
                    self.assertNotIn("runner.", valor)
        publicar = self.backend["jobs"]["publicar"]
        steps = {s["id"]: s for s in publicar["steps"] if "id" in s}
        diario = ("${{ runner.temp }}/firewall-${{ github.run_id }}-"
                  "${{ github.run_attempt }}.json")
        for id in ("firewall", "cleanup"):
            self.assertEqual(diario, steps[id]["env"]["LOCADORA_FIREWALL_DIARIO"])

    def test_confirmacoes_fechadas_e_checkout_sem_credenciais(self):
        for nome in ("publicar", "gates_aprovados"):
            entrada = self.backend["on"]["workflow_dispatch"]["inputs"][nome]
            self.assertEqual("boolean", entrada["type"])
            self.assertIs(False, entrada["default"])
        for w in (self.backend, self.frontend):
            for job in w["jobs"].values():
                for step in job["steps"]:
                    if step.get("uses") == "actions/checkout@v4":
                        self.assertIs(False, step["with"]["persist-credentials"])

    def test_roteiro_exige_fotos_publicadas_sem_ensaio_destrutivo(self):
        for caminho in ("backend/operacao/README.md", "docs/operacao-publicacao.md"):
            texto = (RAIZ / caminho).read_text()
            for exigido in ("5.6", "6.4", "JPEG", "PNG", "crash/OOM", "aceite F7"):
                self.assertIn(exigido, texto)
        texto = (RAIZ / "backend/operacao/README.md").read_text()
        self.assertIn("opcional, não são chamados pelo workflow", texto)
        self.assertIn("Nenhum teste Windows foi executado", (RAIZ / "docs/validacao-fase-7-pendencias-3.2-4.5.md").read_text())

    def test_frontend_pin_saida_sem_api_e_backend_aprovado(self):
        job = self.frontend["jobs"]["publicar"]
        for guarda in ("refs/heads/main", "inputs.backend_compativel_aprovado", "F7_PUBLICACAO_LIBERADA"):
            self.assertIn(guarda, job["if"])
        steps = job["steps"]
        self.assertIn("conferir_backend.py", steps[1]["run"])
        node = next(s for s in steps if s.get("uses") == "actions/setup-node@v4")
        self.assertEqual("app/frontend/.node-version", node["with"]["node-version-file"])
        self.assertEqual("24.21.0", (RAIZ / "frontend/.node-version").read_text().strip())
        build = next(s for s in steps if "npm ci" in s.get("run", ""))
        self.assertIn("npm run build", build["run"])
        self.assertIn("verificar-bundle.mjs", build["run"])
        upload = steps[-1]["with"]
        self.assertEqual({"action", "app_location", "api_location", "output_location",
                          "azure_static_web_apps_api_token", "skip_app_build"}, upload.keys())
        self.assertEqual("upload", upload["action"])
        self.assertEqual("app/frontend/dist/frontend/browser", upload["app_location"])
        self.assertEqual("", upload["api_location"])
        self.assertEqual("", upload["output_location"])
        self.assertTrue(upload["skip_app_build"])


class EvidenciaTests(unittest.TestCase):
    def setUp(self):
        self.env = {"GITHUB_REF": "refs/heads/main", "GITHUB_REPOSITORY": "dono/repo",
                    "LOCADORA_BACKEND_RUN_ID": "123", "GITHUB_SHA": "a" * 40}
        self.run = {"conclusion": "success", "status": "completed", "head_sha": "a" * 40,
                    "head_branch": "main", "event": "workflow_dispatch",
                    "path": ".github/workflows/publicar-backend.yml"}
        w = workflow("publicar-backend.yml")["jobs"]["publicar"]
        nomes = [s["name"] for s in w["steps"] if s.get("id") in
                 ("manutencao", "cleanup", "configuracao", "deploy", "health")]
        self.jobs = {"total_count": 2, "jobs": [{"name": "publicar", "conclusion": "success",
                     "steps": [{"name": n, "conclusion": "success"} for n in nomes]}]}

    def conferir(self):
        evidencia.conferir(self.env, lambda url: self.jobs if "/jobs?" in url else self.run)

    def test_mesmo_sha_deploy_e_health(self):
        self.conferir()

    def test_recusa_outro_sha_trigger_branch_workflow_ou_falha(self):
        for chave, valor in (("head_sha", "b" * 40), ("head_branch", "feature"),
                             ("event", "push"), ("path", "outro.yml"),
                             ("conclusion", "failure"), ("status", "in_progress")):
            original = self.run.copy()
            self.run[chave] = valor
            with self.assertRaises(ValueError):
                self.conferir()
            self.run = original

    def test_empacotamento_sozinho_cleanup_ou_health_falhos_nao_liberam(self):
        original = copy.deepcopy(self.jobs)
        for i in range(5):
            self.jobs["jobs"][0]["steps"][i]["conclusion"] = "skipped"
            with self.assertRaises(ValueError):
                self.conferir()
            self.jobs = copy.deepcopy(original)
        self.jobs["jobs"][0]["conclusion"] = "skipped"
        with self.assertRaises(ValueError):
            self.conferir()
        self.jobs = {"total_count": 1, "jobs": [{"name": "empacotar", "conclusion": "success", "steps": []}]}
        with self.assertRaises(ValueError):
            self.conferir()


class AdaptadoresTests(unittest.TestCase):
    def test_runtime_divergente_ou_app_divergente_bloqueia_antes_token(self):
        from types import SimpleNamespace
        def exigir(valor):
            if not valor:
                raise ValueError()
        fake = SimpleNamespace(exigir=exigir, normalizar=lambda x: x,
                               executar=lambda env: 0)
        env = {"LOCADORA_APP_RESOURCE_ID": "/sites/app", "LOCADORA_APP_NOME": "app",
               "LOCADORA_APP_SETTINGS_JSON": "{}", "LOCADORA_RUNTIME_CONEXAO": "sintetico"}
        token = unittest.mock.Mock(return_value="token-sintetico")
        self.assertEqual(0, config.configurar(env, fake, token))
        for alteracao in ({"LOCADORA_APP_NOME": "outro"},
                          {"LOCADORA_APP_SETTINGS_JSON": '{"ConnectionStrings__Locadora":"divergente"}'}):
            token.reset_mock()
            with contextlib.redirect_stdout(io.StringIO()):
                self.assertEqual(1, config.configurar({**env, **alteracao}, fake, token))
            token.assert_not_called()

    def test_falha_configuracao_nao_vaza_token_payload_ou_excecao(self):
        from types import SimpleNamespace
        fake = SimpleNamespace(exigir=lambda x: None, normalizar=lambda x: x)
        def falhar(env):
            raise RuntimeError("conteudo-privado")
        fake.executar = falhar
        env = {"LOCADORA_APP_RESOURCE_ID": "/sites/app", "LOCADORA_APP_NOME": "app",
               "LOCADORA_APP_SETTINGS_JSON": "{}", "LOCADORA_RUNTIME_CONEXAO": "conteudo-privado"}
        saida = io.StringIO()
        with contextlib.redirect_stdout(saida):
            self.assertEqual(1, config.configurar(env, fake, lambda: "conteudo-privado"))
        self.assertNotIn("conteudo-privado", saida.getvalue())

    def test_resumo_falha_cleanup_e_estado_parcial(self):
        env = {"RESULTADO_" + fase: "success" for fase in ("SQL", "CLEANUP", "CONFIG", "DEPLOY", "HEALTH")}
        self.assertEqual(0, resumo.resumir(env)[1])
        for fase in ("CLEANUP", "CONFIG", "DEPLOY", "HEALTH"):
            texto, codigo = resumo.resumir({**env, "RESULTADO_" + fase: "failure"})
            self.assertEqual(1, codigo)
            self.assertIn("estado parcial", texto)
        self.assertNotIn("conteudo-privado", resumo.resumir({"RESULTADO_SQL": "conteudo-privado"})[0])

    def test_health_prazo_unico_sem_sql_ou_corpo_em_log(self):
        resposta = unittest.mock.MagicMock()
        resposta.__enter__.return_value.status = 200
        abrir = unittest.mock.Mock(return_value=resposta)
        health.verificar("https://api.example.com", abrir)
        abrir.assert_called_once_with("https://api.example.com/health", timeout=60)
        resposta.__enter__.return_value.status = 503
        self.assertRaises(ValueError, health.verificar, "https://api.example.com", abrir)
        self.assertRaises(ValueError, health.verificar, "http://localhost", abrir)

    def test_transporte_arm_nao_esconde_403_como_ausencia(self):
        for status in (403, 404):
            erro = urllib.error.HTTPError("https://management.azure.com/", status, "privado", {}, None)
            with patch.object(firewall, "token_arm", return_value="sintetico"), \
                 patch("urllib.request.OpenerDirector.open", side_effect=erro):
                transporte = firewall.TransporteArm()
                if status == 404:
                    self.assertIsNone(transporte("GET", "/sintetico"))
                else:
                    self.assertRaises(ValueError, transporte, "GET", "/sintetico")
                self.assertRaises(ValueError, transporte, "DELETE", "/sintetico")
