"""Adaptador Actions: token apenas em memória e conexão exatamente a qualificada."""
import importlib.util
import json
import os
from pathlib import Path
import sys

from firewall_temporario import token_arm


def configurar(ambiente, configurador, obter_token=token_arm):
    try:
        recurso = ambiente["LOCADORA_APP_RESOURCE_ID"]
        configurador.exigir(recurso.rsplit("/", 1)[-1] == ambiente["LOCADORA_APP_NOME"])
        novas = json.loads(ambiente["LOCADORA_APP_SETTINGS_JSON"])
        runtime = ambiente["LOCADORA_RUNTIME_CONEXAO"]
        configurador.exigir(runtime)
        # Uma só fonte runtime para manutenção e configuração; não aceita divergência.
        normalizadas = configurador.normalizar(novas)
        configurador.exigir(normalizadas.get("ConnectionStrings__Locadora", runtime) == runtime)
        normalizadas["ConnectionStrings__Locadora"] = runtime
        return configurador.executar({
            **ambiente, "LOCADORA_APP_SETTINGS_JSON": json.dumps(normalizadas),
            "AZURE_ACCESS_TOKEN": obter_token()})
    except Exception:
        print("Configuração não confirmada; conferir estado parcial sem replay cego.")
        return 1


if __name__ == "__main__":
    spec = importlib.util.spec_from_file_location(
        "configurador", Path(__file__).with_name("configurar-app-service.py"))
    modulo = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(modulo)
    sys.exit(configurar(os.environ, modulo))
