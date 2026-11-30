"""Contrato estrutural com arquivos sintéticos; não carrega nativos Windows."""
import importlib.util
import json
from pathlib import Path
import struct
import tempfile
import unittest


spec = importlib.util.spec_from_file_location(
    "verificar_pacote", Path(__file__).with_name("verificar-pacote.py"))
pacote = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pacote)


class PacoteTests(unittest.TestCase):
    def setUp(self):
        self.temporario = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporario.cleanup)
        self.raiz = Path(self.temporario.name)
        self.gravar("Locadora.Api.dll", b"assembly-sintetico")
        self.gravar("Locadora.Api.deps.json", b"{}")
        self.gravar("Locadora.Api.runtimeconfig.json", json.dumps({
            "runtimeOptions": {"frameworks": [{"name": "Microsoft.NETCore.App", "version": "10.0.0"}]}
        }).encode())
        self.gravar("web.config", b'<configuration><system.webServer><aspNetCore processPath="dotnet" arguments="Locadora.Api.dll"/></system.webServer></configuration>')
        for nome in ("libSkiaSharp.dll", "Microsoft.Data.SqlClient.SNI.dll"):
            dados = bytearray(128)
            dados[:2] = b"MZ"
            struct.pack_into("<I", dados, 0x3c, 64)
            dados[64:68] = b"PE\0\0"
            struct.pack_into("<H", dados, 68, 0x8664)
            self.gravar(nome, dados)

    def gravar(self, nome, dados):
        arquivo = self.raiz / nome
        arquivo.parent.mkdir(parents=True, exist_ok=True)
        arquivo.write_bytes(dados)

    def test_aceita_estrutura_framework_dependent_pe_x64(self):
        self.assertEqual(6, len(pacote.verificar(self.raiz)))

    def test_recusa_nativo_ausente(self):
        for nome in ("libSkiaSharp.dll", "Microsoft.Data.SqlClient.SNI.dll"):
            with self.subTest(nome=nome):
                dados = (self.raiz / nome).read_bytes()
                (self.raiz / nome).unlink()
                with self.assertRaises(ValueError):
                    pacote.verificar(self.raiz)
                self.gravar(nome, dados)

    def test_recusa_arquitetura_x86_ou_assinatura_invalida(self):
        for nome in ("libSkiaSharp.dll", "Microsoft.Data.SqlClient.SNI.dll"):
            original = (self.raiz / nome).read_bytes()
            for offset, valor in ((68, b"\x4c\x01"), (0, b"XX"), (64, b"XXXX")):
                with self.subTest(nome=nome, offset=offset):
                    dados = bytearray(original)
                    dados[offset:offset + len(valor)] = valor
                    self.gravar(nome, dados)
                    with self.assertRaises(ValueError):
                        pacote.verificar(self.raiz)
            self.gravar(nome, original)

    def test_recusa_arquivos_privados_plataforma_ou_runtime_embarcado(self):
        for nome in ("appsettings.json", ".env", "secrets.json", "api.pdb",
                     "runtimes/win-x86/nativo.dll", "coreclr.dll", "hostfxr.dll",
                     "hostpolicy.dll", "System.Private.CoreLib.dll", "libSkiaSharp.so",
                     "TurboJPEG.dll", "Locadora.ProcessadorImagens.dll", "perfil.pubxml"):
            with self.subTest(nome=nome):
                self.gravar(nome, b"sintetico")
                with self.assertRaises(ValueError):
                    pacote.verificar(self.raiz)
                (self.raiz / nome).unlink()

    def test_recusa_runtime_autocontido(self):
        self.gravar("Locadora.Api.runtimeconfig.json", json.dumps({
            "runtimeOptions": {"includedFrameworks": [{"name": "Microsoft.NETCore.App"}]}
        }).encode())
        with self.assertRaises(ValueError):
            pacote.verificar(self.raiz)

    def test_recusa_configuracao_iis_incompativel(self):
        self.gravar("web.config", b'<configuration><aspNetCore processPath="api.exe" arguments="outro.dll"/></configuration>')
        with self.assertRaises(ValueError):
            pacote.verificar(self.raiz)
