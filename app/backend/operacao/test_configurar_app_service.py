import base64
import copy
import importlib.util
import io
import json
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("configurador", Path(__file__).with_name("configurar-app-service.py"))
c = importlib.util.module_from_spec(spec)
spec.loader.exec_module(c)


def entradas():
    # Valores apenas sintéticos, nunca usados em conexão ou requisição.
    sql = {"Server": "tcp:sintetico.database.windows.net,1433", "Database": "Sintetico",
           "User ID": "runtime_sintetico", "Password": "SOMENTE-SINTETICO",
           "Encrypt": "True", "TrustServerCertificate": "False"}
    return {
        "ConnectionStrings__Locadora": ";".join(f"{k}={v}" for k, v in sql.items()),
        "Cors__Origem": "https://interface.example.com",
        c.JWT + "Emissor": "locadora", c.JWT + "Audiencia": "locadora-api",
        c.JWT + "VersaoAtiva": "v2", c.JWT + "Chaves__v2": base64.b64encode(bytes(range(32))).decode(),
        "Fotos__Provedor": "R2", c.R2 + "Endpoint": "https://sintetico.r2.cloudflarestorage.com",
        c.R2 + "Bucket": "bucket-sintetico", c.R2 + "AccessKey": "ACESSO-SINTETICO",
        c.R2 + "SecretKey": "SEGREDO-SINTETICO", c.R2 + "BucketPrivadoConfirmado": "true",
    }


class ConfiguracaoTests(unittest.TestCase):
    def test_preserva_chaves_antigas_e_settings_remove_filho_sem_mutar_entrada(self):
        antigas = {c.JWT + "Chaves__v1": base64.b64encode(bytes([7] * 32)).decode(),
                   "OUTRA_CONFIGURACAO": "preservada", "Outro:Nome": "literal",
                   "Fotos:Processador:Caminho": "historico"}
        copia = copy.deepcopy(antigas)
        resultado = c.compor(antigas, entradas())
        self.assertEqual(copia, antigas)
        self.assertEqual(antigas[c.JWT + "Chaves__v1"], resultado[c.JWT + "Chaves__v1"])
        self.assertEqual("preservada", resultado["OUTRA_CONFIGURACAO"])
        self.assertEqual("literal", resultado["Outro:Nome"])
        self.assertFalse(any(k.startswith("Fotos__Processador") for k in resultado))
        self.assertEqual("Production", resultado["ASPNETCORE_ENVIRONMENT"])

    def test_invalidos_recusados(self):
        casos = [
            ("Cors__Origem", "https://interface.example.com/caminho"),
            ("Cors__Origem", "https://usuario:senha@interface.example.com"),
            ("Cors__Origem", "http://localhost:4200"),
            (c.R2 + "Endpoint", "https://externo.invalid"),
            (c.R2 + "BucketPrivadoConfirmado", "false"),
            (c.JWT + "VersaoAtiva", "inexistente"),
            (c.JWT + "Chaves__v2", "invalida"), ("Fotos__Provedor", "Local"),
            ("Fotos__Processador__Caminho", "indevido"), ("ConnectionStrings__Manutencao", "indevida"),
        ]
        for chave, valor in casos:
            with self.subTest(chave=chave):
                novas = entradas()
                novas[chave] = valor
                with self.assertRaises(Exception):
                    c.compor({}, novas)
        for trecho, substituto in [("Encrypt=True", "Encrypt=False"),
                                    ("TrustServerCertificate=False", "TrustServerCertificate=True"),
                                    ("runtime_sintetico", "sa"), ("database.windows.net", "externo.invalid")]:
            novas = entradas()
            novas["ConnectionStrings__Locadora"] = novas["ConnectionStrings__Locadora"].replace(trecho, substituto)
            with self.assertRaises(Exception):
                c.compor({}, novas)

    def test_sql_aspas_ponto_virgula_e_duplicatas(self):
        novas = entradas()
        novas["ConnectionStrings__Locadora"] = novas["ConnectionStrings__Locadora"].replace(
            "SOMENTE-SINTETICO", '"SINTETICO;com""aspas"')
        c.compor({}, novas)
        novas["ConnectionStrings__Locadora"] += ";Encrypt=False"
        with self.assertRaises(Exception):
            c.compor({}, novas)
        with self.assertRaises(Exception):
            c.compor({"Cors:Origem": "a", "cors__origem": "b"}, entradas())

    def test_transporte_controlado_mescla_e_confirma_sem_arm(self):
        chamadas = []
        estado = {"properties": {"OUTRA": "preservada"}}
        def transporte(metodo, caminho, corpo=None):
            chamadas.append((metodo, caminho))
            if metodo == "PUT":
                estado.update(corpo)
            return copy.deepcopy(estado)
        saida = io.StringIO()
        self.assertEqual(0, c.executar(self.ambiente(), transporte, saida))
        self.assertEqual(["POST", "PUT", "POST"], [m for m, _ in chamadas])
        self.assertEqual("preservada", estado["properties"]["OUTRA"])
        self.assertNotIn("SINTETICO", saida.getvalue())

    def test_falha_remota_ou_confirmacao_divergente_nao_expoe_valores(self):
        for modo in ("erro", "divergente"):
            def transporte(metodo, caminho, corpo=None):
                if modo == "erro":
                    raise RuntimeError(json.dumps(entradas()))
                return {"properties": {}}
            saida = io.StringIO()
            self.assertEqual(1, c.executar(self.ambiente(), transporte, saida))
            self.assertEqual(c.FALHA + "\n", saida.getvalue())

    def test_sem_autorizacao_ou_destino_invalido_nao_chama_transporte(self):
        for alteracao in ({"LOCADORA_CONFIGURACAO_AUTORIZADA": "false"},
                          {"LOCADORA_APP_RESOURCE_ID": "https://externo.invalid"}):
            ambiente = self.ambiente() | alteracao
            chamadas = []
            def proibido(*args):
                chamadas.append(args)
                raise RuntimeError("Transporte não deveria ser chamado")
            self.assertEqual(1, c.executar(ambiente, proibido, io.StringIO()))
            self.assertEqual([], chamadas)

    @staticmethod
    def ambiente():
        return {"LOCADORA_CONFIGURACAO_AUTORIZADA": "true",
                "LOCADORA_APP_SETTINGS_JSON": json.dumps(entradas()),
                "LOCADORA_APP_RESOURCE_ID": "/subscriptions/00000000-0000-0000-0000-000000000001"
                "/resourceGroups/sintetico/providers/Microsoft.Web/sites/sintetico"}


if __name__ == "__main__":
    unittest.main()
