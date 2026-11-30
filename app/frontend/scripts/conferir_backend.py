"""Confere execução backend exata; não toma sucesso de empacotamento por deploy."""
import json
import os
import re
import sys
import urllib.request


def conferir(ambiente, consultar):
    if ambiente.get("GITHUB_REF") != "refs/heads/main":
        raise ValueError()
    repo = ambiente["GITHUB_REPOSITORY"]
    run = ambiente["LOCADORA_BACKEND_RUN_ID"]
    if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo) or not re.fullmatch(r"[0-9]+", run):
        raise ValueError()
    base = f"/repos/{repo}/actions/runs/{run}"
    dados = consultar(base)
    if not (dados["conclusion"] == "success" and dados["status"] == "completed"
            and dados["head_sha"] == ambiente["GITHUB_SHA"]
            and dados["head_branch"] == "main" and dados["event"] == "workflow_dispatch"
            and dados["path"] == ".github/workflows/publicar-backend.yml"):
        raise ValueError()
    # filter=latest evita usar steps de tentativa anterior aprovada; sem paginação truncada.
    jobs = consultar(base + "/jobs?filter=latest&per_page=100")
    if jobs["total_count"] > 100:
        raise ValueError()
    publicar = [j for j in jobs["jobs"] if j["name"] == "publicar" and j["conclusion"] == "success"]
    if len(publicar) != 1:
        raise ValueError()
    steps = {s["name"]: s["conclusion"] for s in publicar[0]["steps"]}
    for nome in (
        "Migrations e validação runtime (sem retry do job)",
        "Remover e confirmar regra própria mesmo após falha",
        "Mesclar configuração sem imprimir payload",
        "Publicar exatamente o ZIP inspecionado",
        "Health finito não equivale a homologação",
    ):
        if steps.get(nome) != "success":
            raise ValueError()


if __name__ == "__main__":
    def consultar(caminho):
        pedido = urllib.request.Request("https://api.github.com" + caminho, headers={
            "Authorization": "Bearer " + os.environ["GH_TOKEN"],
            "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"})
        with urllib.request.urlopen(pedido, timeout=30) as resposta:
            return json.load(resposta)
    try:
        conferir(os.environ, consultar)
        print("Backend do mesmo SHA publicado com health aprovado; compatibilidade exige aceite humano.")
    except Exception:
        print("Evidência backend insuficiente; frontend bloqueado. Detalhes omitidos.")
        sys.exit(1)
