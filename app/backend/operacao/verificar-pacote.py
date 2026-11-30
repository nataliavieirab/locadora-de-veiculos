"""Inventário fail-closed do pacote Windows; não executa nem qualifica os nativos."""
import json
import pathlib
import struct
import sys
import xml.etree.ElementTree as ET


def verificar(raiz):
    arquivos = sorted(p.relative_to(raiz).as_posix() for p in raiz.rglob("*") if p.is_file())
    obrigatorios = {"web.config", "Locadora.Api.dll", "Locadora.Api.deps.json",
                    "Locadora.Api.runtimeconfig.json", "libSkiaSharp.dll",
                    "Microsoft.Data.SqlClient.SNI.dll"}
    if not obrigatorios.issubset(arquivos):
        raise ValueError("Pacote incompleto.")
    for nome in arquivos:
        n = nome.lower()
        if (n.startswith(("runtimes/", "properties/")) or
            any(s in n for s in ("appsettings", "development", ".pdb", ".exe", ".so", ".dylib",
                                "turbojpeg", ".native-fotos", "processadorimagens", "protocolo",
                                "secrets", ".env", ".pubxml")) or
            pathlib.Path(n).name in {"coreclr.dll", "hostfxr.dll", "hostpolicy.dll", "system.private.corelib.dll"}):
            raise ValueError("Arquivo proibido no pacote.")
    runtime = json.loads((raiz / "Locadora.Api.runtimeconfig.json").read_text())["runtimeOptions"]
    if "includedFrameworks" in runtime or not runtime.get("frameworks"):
        raise ValueError("Pacote não é framework-dependent.")
    config = ET.parse(raiz / "web.config").find(".//aspNetCore")
    if config is None or config.get("processPath") != "dotnet" or "Locadora.Api.dll" not in config.get("arguments", ""):
        raise ValueError("web.config incompatível.")
    for nome in ("libSkiaSharp.dll", "Microsoft.Data.SqlClient.SNI.dll"):
        dados = (raiz / nome).read_bytes()
        offset = struct.unpack_from("<I", dados, 0x3c)[0]
        if dados[:2] != b"MZ" or dados[offset:offset+4] != b"PE\0\0" or struct.unpack_from("<H", dados, offset+4)[0] != 0x8664:
            raise ValueError("Nativo não é PE x64.")
    return arquivos


if __name__ == "__main__":
    inventario = verificar(pathlib.Path(sys.argv[1]))
    print(f"Pacote estruturalmente válido: {len(inventario)} arquivos; nativos PE x64. Funcionamento das fotos ainda deve ser comprovado na aplicação publicada (5.6/6.4).")
    print("\n".join(inventario))
