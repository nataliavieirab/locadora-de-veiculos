"""Resumo público limitado a resultados; nunca aceita mensagens remotas."""
import os
import sys


def resumir(ambiente):
    fases = ("SQL", "CLEANUP", "CONFIG", "DEPLOY", "HEALTH")
    resultados = [ambiente.get("RESULTADO_" + fase) for fase in fases]
    permitido = {"success", "failure", "cancelled", "skipped"}
    linhas = [f"{fase}: {valor if valor in permitido else 'indeterminado'}"
              for fase, valor in zip(fases, resultados)]
    sucesso = all(valor == "success" for valor in resultados)
    linhas.append("Somente entrega/health; homologação pendente." if sucesso else
                  "Execução incompleta: estado parcial possível; conferir schema, regra própria, "
                  "configuração e pacote antes de nova tentativa. Sem downgrade automático.")
    return "\n".join(linhas), 0 if sucesso else 1


if __name__ == "__main__":
    texto, codigo = resumir(os.environ)
    print(texto)
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as arquivo:
            arquivo.write(texto + "\n")
    sys.exit(codigo)
