using System.Runtime.InteropServices;
using Locadora.Application.Modulos.Fotos;
using Locadora.Infrastructure.Modulos.Fotos;

if (!OperatingSystem.IsWindows() || RuntimeInformation.ProcessArchitecture != Architecture.X64)
{
    Console.Error.WriteLine("Qualificação exige processo Windows x64.");
    return 1;
}
// Fixture sintética: PNG transparente 1x1; não carrega Skia para gerar a entrada.
var png = Convert.FromBase64String("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR4nGNgAAIAAAUAAXpeqz8AAAAASUVORK5CYII=");
try
{
    using var entrada = new MemoryStream(png);
    await new ProcessadorImagemSkia().ProcessarAsync(entrada, "image/png", CancellationToken.None);
    Console.Error.WriteLine("Nativo ausente não causou a falha esperada.");
    return 1;
}
catch (ProcessamentoImagemException erro) when (erro.Falha == FalhaProcessamentoImagem.Indisponivel)
{
    Console.WriteLine("Windows x64: ausência real do nativo recusada com erro sanitizado.");
    return 0;
}
catch
{
    Console.Error.WriteLine("Falha inesperada no ensaio; detalhes omitidos.");
    return 1;
}
