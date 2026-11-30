using Locadora.Application.Modulos.Fotos;
using Locadora.Domain.Modulos.Fotos;

namespace Locadora.Infrastructure.Modulos.Fotos;

public sealed class ProcessadorImagemSkia : IProcessadorImagem
{
    // Compartilhada também por instâncias criadas fora do contêiner de DI.
    private static readonly SemaphoreSlim Vaga = new(1, 1);
    internal static readonly TimeSpan Prazo = TimeSpan.FromSeconds(15);
    private readonly TimeProvider tempo;
    private readonly Func<byte[], string, CancellationToken, ImagemSaneada> sanear;

    public ProcessadorImagemSkia() : this(TimeProvider.System, SanitizadorImagem.Sanear) { }

    // Ponto interno de teste para observar chamadas nativas não cooperativas sem abandoná-las.
    internal ProcessadorImagemSkia(TimeProvider tempo,
        Func<byte[], string, CancellationToken, ImagemSaneada> sanear)
    {
        this.tempo = tempo;
        this.sanear = sanear;
    }

    public async Task<ImagemSaneada> ProcessarAsync(
        Func<CancellationToken, Task<EntradaImagem>> ler, CancellationToken cancelamento)
    {
        if (!await Vaga.WaitAsync(0, cancelamento))
            throw new ProcessamentoImagemException(FalhaProcessamentoImagem.Indisponivel);
        try
        {
            using var limite = new CancellationTokenSource(Prazo, tempo);
            using var prazo = CancellationTokenSource.CreateLinkedTokenSource(cancelamento, limite.Token);
            var token = prazo.Token;
            token.ThrowIfCancellationRequested();
            using var entrada = await ler(token);
            token.ThrowIfCancellationRequested();
            if (entrada.Mime is not ("image/png" or "image/jpeg"))
                throw new ProcessamentoImagemException(FalhaProcessamentoImagem.Formato);
            using var buffer = new MemoryStream();
            var bloco = new byte[81920];
            int lidos;
            while ((lidos = await entrada.Arquivo.ReadAsync(bloco, token)) != 0)
            {
                if (buffer.Length + lidos > FotoObjeto.MaximoBytes)
                    throw new ProcessamentoImagemException(FalhaProcessamentoImagem.Excesso);
                buffer.Write(bloco, 0, lidos);
            }
            if (buffer.Length == 0)
                throw new ProcessamentoImagemException(FalhaProcessamentoImagem.Invalida);
            token.ThrowIfCancellationRequested();
            // Sem Task.Run/WhenAny: cancelamento nunca abandona trabalho nativo nem libera a vaga.
            var resultado = sanear(buffer.ToArray(), entrada.Mime, token);
            token.ThrowIfCancellationRequested();
            return resultado;
        }
        catch (OperationCanceledException) when (cancelamento.IsCancellationRequested) { throw; }
        catch (ProcessamentoImagemException) { throw; }
        catch (Exception erro) when (erro is OperationCanceledException or IOException
            or InvalidOperationException or ArgumentException or OutOfMemoryException
            or DllNotFoundException or EntryPointNotFoundException or BadImageFormatException
            or TypeInitializationException)
        {
            throw new ProcessamentoImagemException(FalhaProcessamentoImagem.Indisponivel);
        }
        finally { Vaga.Release(); }
    }
}
