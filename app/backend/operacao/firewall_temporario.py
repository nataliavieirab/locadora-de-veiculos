"""Regra individual ARM com diário antes do PUT; nunca enumera para excluir."""
import ipaddress
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import urllib.error
import urllib.request
import uuid

FALHA = "Firewall não confirmado; conferir diário e remover somente a regra própria."
VERSAO = "?api-version=2023-08-01"


def exigir(condicao):
    if not condicao:
        raise ValueError(FALHA)


def ipv4(texto):
    ip = ipaddress.ip_address(texto.strip())
    exigir(ip.version == 4 and ip.is_global and not ip.is_multicast)
    return str(ip)


class SemRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def descobrir_ip():
    with urllib.request.build_opener(SemRedirect).open(
            "https://api.ipify.org", timeout=20) as resposta:
        return ipv4(resposta.read(65).decode("ascii"))


def token_arm():
    processo = subprocess.run(
        ["az", "account", "get-access-token", "--resource", "https://management.azure.com/",
         "--output", "json"], capture_output=True, text=True, timeout=60)
    exigir(processo.returncode == 0)
    token = json.loads(processo.stdout)["accessToken"]
    exigir(token and not any(c in token for c in "\r\n"))
    return token


class TransporteArm:
    def __init__(self):
        self.token = token_arm()

    def __call__(self, metodo, caminho, corpo=None):
        pedido = urllib.request.Request(
            "https://management.azure.com" + caminho,
            data=None if corpo is None else json.dumps(corpo).encode(),
            method=metodo, headers={"Authorization": "Bearer " + self.token,
                                    "Content-Type": "application/json"})
        try:
            with urllib.request.build_opener(SemRedirect).open(pedido, timeout=60) as resposta:
                dados = resposta.read()
                return json.loads(dados) if dados else {}
        except urllib.error.HTTPError as erro:
            if erro.code == 404 and metodo == "GET":
                return None
            raise ValueError(FALHA) from None


def identidade(ambiente):
    recurso = ambiente["LOCADORA_SQL_RESOURCE_ID"]
    exigir(re.fullmatch(r"/subscriptions/[0-9a-fA-F-]{36}/resourceGroups/[A-Za-z0-9_.()-]+"
                       r"/providers/Microsoft.Sql/servers/[a-z0-9-]+", recurso))
    execucao, tentativa = ambiente["GITHUB_RUN_ID"], ambiente["GITHUB_RUN_ATTEMPT"]
    exigir(re.fullmatch(r"[0-9]+", execucao) and re.fullmatch(r"[0-9]+", tentativa))
    return recurso, f"locadora-{execucao}-{tentativa}-"


def conferir(regra, estado):
    exigir(regra is not None)
    props = regra["properties"]
    exigir(props["startIpAddress"] == estado["ip"] == props["endIpAddress"])
    exigir(regra["name"] == estado["nome"])


def abrir(ambiente, diario, transporte, descobrir=descobrir_ip):
    recurso, prefixo = identidade(ambiente)
    ip = ipv4(descobrir())
    nome = prefixo + uuid.uuid4().hex
    caminho = recurso + "/firewallRules/" + nome + VERSAO
    exigir(transporte("GET", caminho) is None)  # não sobrescreve regra preexistente
    estado = {"recurso": recurso, "nome": nome, "ip": ip}
    # Diário exclusivo, público e restrito; sobrevive a resposta incerta/interrupção.
    with diario.open("x", encoding="utf-8") as arquivo:
        os.chmod(diario, 0o600)
        json.dump(estado, arquivo)
        arquivo.flush()
        os.fsync(arquivo.fileno())
    transporte("PUT", caminho, {"properties": {"startIpAddress": ip, "endIpAddress": ip}})
    conferir(transporte("GET", caminho), estado)


def limpar(ambiente, diario, transporte):
    recurso, prefixo = identidade(ambiente)
    if not diario.exists():
        return  # abertura nunca chegou ao PUT
    estado = json.loads(diario.read_text())
    exigir(estado["recurso"] == recurso and
           re.fullmatch(re.escape(prefixo) + r"[0-9a-f]{32}", estado["nome"]))
    ipv4(estado["ip"])
    caminho = recurso + "/firewallRules/" + estado["nome"] + VERSAO
    atual = transporte("GET", caminho)
    if atual is not None:
        conferir(atual, estado)  # regra alterada externamente: não apaga
        transporte("DELETE", caminho)
    exigir(transporte("GET", caminho) is None)
    diario.unlink()


def executar(ambiente, acao, transporte=None, descobrir=descobrir_ip):
    try:
        exigir(ambiente.get("LOCADORA_OPERACAO_AUTORIZADA") == "true")
        exigir(ambiente.get("GITHUB_REF") == "refs/heads/main")
        exigir(acao in ("abrir", "limpar"))
        diario = Path(ambiente["LOCADORA_FIREWALL_DIARIO"])
        identidade(ambiente)
        (abrir if acao == "abrir" else limpar)(
            ambiente, diario, transporte or TransporteArm(),
            **({"descobrir": descobrir} if acao == "abrir" else {}))
        print("Firewall: " + acao + " confirmado; sem valores privados.")
        return 0
    except (Exception, KeyboardInterrupt):
        print(FALHA)
        return 1


if __name__ == "__main__":
    sys.exit(executar(os.environ, sys.argv[1] if len(sys.argv) == 2 else ""))
