#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
projeto=src/Locadora.Api/Locadora.Api.csproj
destino="${1:?Informe um diretório novo de saída}"
if [[ -e "$destino" ]]; then
  echo "A saída deve ser um diretório novo." >&2
  exit 1
fi
dotnet restore "$projeto" -r win-x64 -p:UseAppHost=false -p:SelfContained=false \
  -p:EnableRuntimePackDownload=false -p:EnableAppHostPackDownload=false --locked-mode
dotnet publish "$projeto" -p:PublishProfile=Windows --no-restore -o "$destino"
python3 operacao/verificar-pacote.py "$destino"
