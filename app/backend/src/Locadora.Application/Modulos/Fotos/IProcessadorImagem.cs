namespace Locadora.Application.Modulos.Fotos;

public sealed record ImagemSaneada(byte[] Bytes, string Mime, int Largura, int Altura);

public enum FalhaProcessamentoImagem { Invalida, Formato, Excesso, Indisponivel }

public sealed class ProcessamentoImagemException(FalhaProcessamentoImagem falha)
    : Exception("Não foi possível processar a imagem.")
{
    public FalhaProcessamentoImagem Falha { get; } = falha;
}

public interface IProcessadorImagem
{
    // A leitura só ocorre após admissão. A posse do stream retornado passa ao processador.
    Task<ImagemSaneada> ProcessarAsync(
        Func<CancellationToken, Task<EntradaImagem>> ler, CancellationToken cancelamento);
}

public sealed record EntradaImagem(Stream Arquivo, string Mime) : IDisposable
{
    public void Dispose() => Arquivo.Dispose();
}

public static class ExtensoesProcessadorImagem
{
    public static Task<ImagemSaneada> ProcessarAsync(this IProcessadorImagem processador,
        Stream arquivo, string mime, CancellationToken cancelamento) =>
        processador.ProcessarAsync(_ => Task.FromResult(new EntradaImagem(arquivo, mime)), cancelamento);
}
