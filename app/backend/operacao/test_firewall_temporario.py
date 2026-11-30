import contextlib
import io
import json
from pathlib import Path
import tempfile
import unittest

import firewall_temporario as f


class Transporte:
    def __init__(self, falha=None):
        self.regras = {"alheia": {"name": "alheia", "properties": {
            "startIpAddress": "8.8.4.4", "endIpAddress": "8.8.4.4"}}}
        self.chamadas = []
        self.falha = falha

    def __call__(self, metodo, caminho, corpo=None):
        nome = caminho.split("/firewallRules/")[1].split("?")[0]
        self.chamadas.append((metodo, nome, corpo))
        if metodo == "PUT":
            self.regras[nome] = {"name": nome, **corpo}
        if self.falha == metodo:
            raise RuntimeError("conteudo-remoto-privado")
        if self.falha == "interrupcao" and metodo == "PUT":
            raise KeyboardInterrupt()
        if metodo == "DELETE":
            self.regras.pop(nome, None)
        return self.regras.get(nome)


class FirewallTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.diario = Path(self.tmp.name) / "diario.json"
        self.env = {
            "LOCADORA_SQL_RESOURCE_ID": "/subscriptions/00000000-1111-2222-3333-444444444444"
            "/resourceGroups/sintetico/providers/Microsoft.Sql/servers/sintetico",
            "GITHUB_RUN_ID": "123", "GITHUB_RUN_ATTEMPT": "2",
            "GITHUB_REF": "refs/heads/main", "LOCADORA_OPERACAO_AUTORIZADA": "true",
            "LOCADORA_FIREWALL_DIARIO": str(self.diario)}
        self.t = Transporte()

    def executar(self, acao, descobrir=lambda: "8.8.8.8"):
        saida = io.StringIO()
        with contextlib.redirect_stdout(saida):
            resultado = f.executar(self.env, acao, self.t, descobrir)
        self.assertNotIn("conteudo-remoto-privado", saida.getvalue())
        return resultado

    def test_sucesso_32_cleanup_so_propria_e_repeticao(self):
        self.assertEqual(0, self.executar("abrir"))
        estado = json.loads(self.diario.read_text())
        self.assertTrue(estado["nome"].startswith("locadora-123-2-"))
        puts = [c for c in self.t.chamadas if c[0] == "PUT"]
        self.assertEqual(1, len(puts))
        self.assertEqual({"properties": {"startIpAddress": "8.8.8.8",
                                        "endIpAddress": "8.8.8.8"}}, puts[0][2])
        self.assertEqual(0, self.executar("limpar"))
        self.assertEqual(0, self.executar("limpar"))
        self.assertEqual(["alheia"], list(self.t.regras))

    def test_ip_invalido_ou_descoberta_falha_nao_toca_arm(self):
        for ip in ("0.0.0.0", "127.0.0.1", "::1", "10.0.0.1",
                   "8.8.8.8/0", "255.255.255.255", "224.0.0.1", "html"):
            with self.subTest(ip=ip):
                self.assertEqual(1, self.executar("abrir", lambda: ip))
        def falhar():
            raise TimeoutError("conteudo-remoto-privado")
        self.assertEqual(1, self.executar("abrir", falhar))
        self.assertEqual([], self.t.chamadas)

    def test_put_incerto_ou_interrupcao_conserva_diario_para_cleanup(self):
        for falha in ("PUT", "interrupcao"):
            with self.subTest(falha=falha):
                self.t.falha = falha
                self.assertEqual(1, self.executar("abrir"))
                self.assertTrue(self.diario.exists())
                self.t.falha = None
                self.assertEqual(0, self.executar("limpar"))
                self.assertEqual(["alheia"], list(self.t.regras))

    def test_cleanup_negado_e_falha_de_leitura_nao_apagam_diario(self):
        self.assertEqual(0, self.executar("abrir"))
        for falha in ("GET", "DELETE"):
            self.t.falha = falha
            self.assertEqual(1, self.executar("limpar"))
            self.assertTrue(self.diario.exists())
        self.assertIn("alheia", self.t.regras)

    def test_nao_sobrescreve_colisao(self):
        self.assertRaises(ValueError, f.abrir, self.env, self.diario,
                          lambda *args: {"name": "preexistente"}, lambda: "8.8.8.8")
        self.assertFalse(self.diario.exists())

    def test_recusa_diario_alheio_e_regra_modificada(self):
        self.assertEqual(0, self.executar("abrir"))
        estado = json.loads(self.diario.read_text())
        self.t.regras[estado["nome"]]["properties"]["endIpAddress"] = "8.8.4.4"
        self.assertEqual(1, self.executar("limpar"))
        self.env["GITHUB_RUN_ID"] = "124"
        self.assertEqual(1, self.executar("limpar"))
        self.assertFalse(any(c[0] == "DELETE" for c in self.t.chamadas))

    def test_sem_main_ou_autorizacao_nao_toca_arm(self):
        for chave, valor in (("GITHUB_REF", "refs/heads/feature"),
                             ("LOCADORA_OPERACAO_AUTORIZADA", "false")):
            env = {**self.env, chave: valor}
            with contextlib.redirect_stdout(io.StringIO()):
                self.assertEqual(1, f.executar(env, "abrir", self.t))
        self.assertEqual([], self.t.chamadas)
