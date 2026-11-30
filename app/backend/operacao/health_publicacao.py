"""Uma consulta com prazo finito; não consulta SQL nem mantém serviço acordado."""
import os
import sys
import urllib.request
from urllib.parse import urlsplit

from firewall_temporario import SemRedirect


def verificar(origem, abrir=None):
    url = urlsplit(origem)
    if not (url.scheme == "https" and url.hostname and "." in url.hostname
            and not url.path and not url.query and not url.fragment
            and not url.username and not url.password):
        raise ValueError("Origem inválida.")
    abrir = abrir or urllib.request.build_opener(SemRedirect).open
    with abrir(origem + "/health", timeout=60) as resposta:
        if resposta.status != 200:
            raise ValueError("Health não confirmado.")


if __name__ == "__main__":
    try:
        verificar(os.environ["LOCADORA_API_ORIGEM"])
        print("Health de processo aprovado; dependências e homologação não comprovadas.")
    except Exception:
        print("Health não confirmado; publicação possivelmente parcial.")
        sys.exit(1)
