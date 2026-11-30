"""Mescla App Settings via ARM, sem SDK adicional, valores em logs ou arquivos."""
import base64
import json
import os
import re
import sys
import urllib.request
from urllib.parse import urlsplit

FALHA = "Configuração recusada ou não confirmada; valores e detalhes remotos omitidos."
JWT = "Autenticacao__Jwt__"
R2 = "Fotos__R2__"
FIXAS = {
    "ConnectionStrings__Locadora", "Cors__Origem", JWT + "Emissor", JWT + "Audiencia",
    JWT + "VersaoAtiva", "Fotos__Provedor", R2 + "Endpoint", R2 + "Bucket",
    R2 + "AccessKey", R2 + "SecretKey", R2 + "BucketPrivadoConfirmado",
}


def exigir(condicao):
    if not condicao:
        raise ValueError(FALHA)


def origem_https(valor):
    u = urlsplit(valor)
    exigir(u.scheme == "https" and u.netloc and not u.username and not u.password
           and not u.path and not u.query and not u.fragment
           and "." in (u.hostname or "") and not re.fullmatch(r"[\d.]+", u.hostname or "")
           and not u.hostname.endswith((".localhost", ".local", ".internal"))
           and "[" not in u.netloc and not any(c.isspace() for c in valor))
    return u


def ler_sql(texto):
    # Subconjunto explícito ADO.NET: valores livres ou entre aspas com escape duplicado.
    # Não tenta corrigir conexão ambígua nem aceita opções adicionais de autenticação.
    padrao = re.compile(r"""\s*([^=;]+)\s*=\s*(?:"((?:[^"]|"")*)"|'((?:[^']|'')*)'|([^;]*))\s*(?:;|$)""")
    valores = {}
    aliases = {"server": "server", "data source": "server", "database": "database",
               "initial catalog": "database", "user id": "user", "uid": "user",
               "password": "password", "pwd": "password", "encrypt": "encrypt",
               "trustservercertificate": "trust", "persist security info": "persist",
               "connection timeout": "timeout", "connect timeout": "timeout",
               "multipleactiveresultsets": "mars"}
    posicao = 0
    while posicao < len(texto):
        m = padrao.match(texto, posicao)
        exigir(m is not None)
        chave = aliases.get(m[1].strip().lower())
        exigir(chave and chave not in valores)
        valor = m[2].replace('""', '"') if m[2] is not None else (
            m[3].replace("''", "'") if m[3] is not None else m[4].strip())
        valores[chave] = valor
        posicao = m.end()
    exigir(re.fullmatch(r"(?:tcp:)?[a-z0-9-]+\.database\.windows\.net(?:,1433)?",
                       valores.get("server", ""), re.I))
    exigir(valores.get("database", "").lower() not in ("", "master"))
    exigir(valores.get("user", "").lower() not in ("", "sa") and valores.get("password"))
    exigir(valores.get("encrypt", "").lower() in ("true", "mandatory", "strict"))
    exigir(valores.get("trust", "").lower() == "false")
    exigir(valores.get("persist", "false").lower() == "false")


def normalizar(mapa):
    exigir(isinstance(mapa, dict))
    resultado = {}
    vistos = set()
    for chave, valor in mapa.items():
        exigir(isinstance(chave, str) and isinstance(valor, str))
        if chave.split(":")[0].split("__")[0].lower() in ("fotos", "autenticacao", "cors", "connectionstrings"):
            chave = chave.replace(":", "__")
        exigir(chave.lower() not in vistos)
        vistos.add(chave.lower())
        resultado[chave] = valor
    return resultado


def compor(existentes, novas):
    existentes, novas = normalizar(existentes), normalizar(novas)
    for chave, valor in novas.items():
        exigir(chave in FIXAS or re.fullmatch(JWT + r"Chaves__[A-Za-z0-9_-]+", chave))
        exigir(valor.strip())
    # Evita duplicatas case-insensitive e conserva grafia canônica das entradas novas.
    sobrescritas = {k.lower() for k in novas}
    resultado = {k: v for k, v in existentes.items()
                 if k.lower() not in sobrescritas
                 and k.lower() != "fotos__processador"
                 and not k.lower().startswith("fotos__processador__")}
    resultado.update(novas)
    exigir(all(resultado.get(k, "").strip() for k in FIXAS))
    exigir(resultado["Fotos__Provedor"] == "R2")
    exigir(resultado[R2 + "BucketPrivadoConfirmado"].lower() == "true")
    origem_https(resultado["Cors__Origem"])
    endpoint = origem_https(resultado[R2 + "Endpoint"])
    exigir(re.fullmatch(r"[a-z0-9]+\.r2\.cloudflarestorage\.com", endpoint.hostname))
    exigir(endpoint.port in (None, 443))
    exigir(re.fullmatch(r"[a-z0-9][a-z0-9-]{1,61}[a-z0-9]", resultado[R2 + "Bucket"]))
    chaves = {k.removeprefix(JWT + "Chaves__"): v for k, v in resultado.items()
              if k.startswith(JWT + "Chaves__")}
    exigir(resultado[JWT + "VersaoAtiva"] in chaves)
    for versao, valor in chaves.items():
        exigir(versao.lower() not in ("default", "padrao") and re.fullmatch(r"[A-Za-z0-9_-]+", versao))
        exigir(len(base64.b64decode(valor, validate=True)) == 32)
    ler_sql(resultado["ConnectionStrings__Locadora"])
    # Publicamos sem appsettings: preserva a proteção de logs existente na aplicação.
    resultado.update({
        "ASPNETCORE_ENVIRONMENT": "Production", "DOTNET_ENVIRONMENT": "Production",
        "Logging__LogLevel__Microsoft.EntityFrameworkCore.Database.Command": "Warning",
        "Logging__LogLevel__Microsoft.AspNetCore": "Warning",
    })
    return resultado


class TransporteArm:
    def __init__(self, token):
        exigir(token and not any(c in token for c in "\r\n"))
        self.token = token

    def __call__(self, metodo, caminho, corpo=None):
        dados = None if corpo is None else json.dumps(corpo).encode()
        pedido = urllib.request.Request(
            "https://management.azure.com" + caminho, data=dados, method=metodo,
            headers={"Authorization": "Bearer " + self.token, "Content-Type": "application/json"})
        # Sem retry: timeout de PUT pode representar aplicação parcial.
        with urllib.request.urlopen(pedido, timeout=60) as resposta:
            return json.load(resposta)


def aplicar(recurso, novas, transporte):
    exigir(re.fullmatch(r"/subscriptions/[0-9a-fA-F-]{36}/resourceGroups/[A-Za-z0-9_.()-]+"
                       r"/providers/Microsoft.Web/sites/[A-Za-z0-9-]+", recurso))
    base = recurso + "/config/appsettings"
    consulta = "?api-version=2025-03-01"
    atuais = transporte("POST", base + "/list" + consulta)["properties"]
    mescladas = compor(atuais, novas)
    transporte("PUT", base + consulta, {"properties": mescladas})
    confirmado = normalizar(transporte("POST", base + "/list" + consulta)["properties"])
    exigir(confirmado == mescladas)


def executar(ambiente, transporte=None, saida=None):
    saida = saida or sys.stdout
    try:
        exigir(ambiente.get("LOCADORA_CONFIGURACAO_AUTORIZADA") == "true")
        novas = json.loads(ambiente["LOCADORA_APP_SETTINGS_JSON"])
        aplicar(ambiente["LOCADORA_APP_RESOURCE_ID"], novas,
                transporte or TransporteArm(ambiente.get("AZURE_ACCESS_TOKEN")))
        print("App Settings mescladas e conferidas; valores omitidos.", file=saida)
        return 0
    except Exception:
        print(FALHA, file=saida)
        return 1


if __name__ == "__main__":
    sys.exit(executar(os.environ))
