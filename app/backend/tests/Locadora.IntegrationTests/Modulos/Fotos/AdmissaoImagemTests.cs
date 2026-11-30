using Locadora.Application.Modulos.Fotos;
using Locadora.Infrastructure.Modulos.Fotos;

namespace Locadora.IntegrationTests.Modulos.Fotos;

[TestClass]
public sealed class AdmissaoImagemTests
{
    [TestMethod]
    [DataRow(false)]
    [DataRow(true)]
    public async Task CancelamentoDuranteCodecRetemVagaAteTerminoEDescartaResultado(bool porPrazo)
    {
        using var iniciou = new ManualResetEventSlim();
        using var liberar = new ManualResetEventSlim();
        using var cancelar = new CancellationTokenSource();
        var tempo = new TempoControlado();
        var processador = new ProcessadorImagemSkia(tempo, (_, _, _) =>
        {
            iniciou.Set();
            if (!liberar.Wait(TimeSpan.FromSeconds(10))) throw new InvalidOperationException();
            return new([1], "image/png", 1, 1);
        });
        var primeiro = Task.Run(() => processador.ProcessarAsync(new MemoryStream([1]), "image/png", cancelar.Token));
        try
        {
            Assert.IsTrue(iniciou.Wait(TimeSpan.FromSeconds(10)));
            if (porPrazo) tempo.Avancar(TimeSpan.FromSeconds(15)); else cancelar.Cancel();
            Assert.IsFalse(primeiro.IsCompleted, "Cancelar não encerra uma chamada não cooperativa.");
            var leu = false;
            var erro = await Assert.ThrowsExactlyAsync<ProcessamentoImagemException>(() =>
                new ProcessadorImagemSkia().ProcessarAsync(_ =>
                {
                    leu = true;
                    return Task.FromResult(new EntradaImagem(new MemoryStream([1]), "image/png"));
                }, CancellationToken.None));
            Assert.AreEqual(FalhaProcessamentoImagem.Indisponivel, erro.Falha);
            Assert.IsFalse(leu, "Outra instância não deve ler enquanto o codec ocupa a vaga.");
        }
        finally { liberar.Set(); }
        if (porPrazo)
        {
            var erro = await Assert.ThrowsExactlyAsync<ProcessamentoImagemException>(async () => await primeiro);
            Assert.AreEqual(FalhaProcessamentoImagem.Indisponivel, erro.Falha);
        }
        else await Assert.ThrowsAsync<OperationCanceledException>(async () => await primeiro);
        var resultado = await new ProcessadorImagemSkia().ProcessarAsync(
            new MemoryStream(ProcessamentoImagemTests.Imagem()), "image/png", CancellationToken.None);
        Assert.AreEqual(32, resultado.Largura);
    }

    [TestMethod]
    public async Task PrazoTotalIncluiLeituraEVerificaTokenMesmoSeLeitorIgnorarCancelamento()
    {
        var tempo = new TempoControlado();
        var saneou = false;
        var processador = new ProcessadorImagemSkia(tempo, (_, _, _) =>
        {
            saneou = true;
            return new([1], "image/png", 1, 1);
        });
        var arquivo = new MemoryStream([1]);
        var erro = await Assert.ThrowsExactlyAsync<ProcessamentoImagemException>(() =>
            processador.ProcessarAsync(token =>
            {
                tempo.Avancar(TimeSpan.FromSeconds(14));
                Assert.IsFalse(token.IsCancellationRequested);
                tempo.Avancar(TimeSpan.FromSeconds(1));
                Assert.IsTrue(token.IsCancellationRequested);
                return Task.FromResult(new EntradaImagem(arquivo, "image/png"));
            }, CancellationToken.None));
        Assert.AreEqual(FalhaProcessamentoImagem.Indisponivel, erro.Falha);
        Assert.IsFalse(saneou);
        Assert.IsFalse(arquivo.CanRead, "Entrada descartada mesmo quando a leitura não coopera.");
    }

    [TestMethod]
    public async Task CancelamentoDaRequisicaoChegaALeituraELiberaVaga()
    {
        using var cancelar = new CancellationTokenSource();
        var iniciou = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        var terminou = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        var primeiro = new ProcessadorImagemSkia().ProcessarAsync(async token =>
        {
            iniciou.SetResult();
            try { await Task.Delay(Timeout.InfiniteTimeSpan, token); }
            finally { terminou.SetResult(); }
            return new EntradaImagem(new MemoryStream([1]), "image/png");
        }, cancelar.Token);
        await iniciou.Task;
        cancelar.Cancel();
        await Assert.ThrowsAsync<OperationCanceledException>(async () => await primeiro);
        Assert.IsTrue(terminou.Task.IsCompleted);
        Assert.AreEqual(32, (await new ProcessadorImagemSkia().ProcessarAsync(
            new MemoryStream(ProcessamentoImagemTests.Imagem()), "image/png", CancellationToken.None)).Largura);
    }

    [TestMethod]
    [DataRow("nativo")]
    [DataRow("arquitetura")]
    [DataRow("memoria")]
    public async Task FalhaRecuperavelEhSanitizadaELiberaVaga(string falha)
    {
        var processador = new ProcessadorImagemSkia(TimeProvider.System, (_, _, _) =>
        {
            Exception erroInterno = falha switch
            {
                "nativo" => new DllNotFoundException("DETALHE-INTERNO"),
                "arquitetura" => new BadImageFormatException("DETALHE-INTERNO"),
                _ => new OutOfMemoryException("DETALHE-INTERNO")
            };
            throw erroInterno;
        });
        var erro = await Assert.ThrowsExactlyAsync<ProcessamentoImagemException>(() =>
            processador.ProcessarAsync(new MemoryStream([1]), "image/png", CancellationToken.None));
        Assert.AreEqual(FalhaProcessamentoImagem.Indisponivel, erro.Falha);
        Assert.IsNull(erro.InnerException);
        Assert.IsFalse(erro.ToString().Contains("DETALHE-INTERNO", StringComparison.Ordinal));
        Assert.AreEqual(32, (await new ProcessadorImagemSkia().ProcessarAsync(
            new MemoryStream(ProcessamentoImagemTests.Imagem()), "image/png", CancellationToken.None)).Largura);
    }

    internal sealed class TempoControlado : TimeProvider
    {
        private TimeSpan decorrido;
        private Temporizador? temporizador;
        public override ITimer CreateTimer(TimerCallback callback, object? state, TimeSpan dueTime, TimeSpan period)
        {
            temporizador = new Temporizador(callback, state, dueTime);
            return temporizador;
        }
        public void Avancar(TimeSpan intervalo)
        {
            decorrido += intervalo;
            temporizador?.Disparar(decorrido);
        }
        private sealed class Temporizador(TimerCallback callback, object? estado, TimeSpan prazo) : ITimer
        {
            private bool encerrado;
            public bool Change(TimeSpan dueTime, TimeSpan period) { prazo = dueTime; return !encerrado; }
            public void Disparar(TimeSpan decorrido)
            {
                if (encerrado || decorrido < prazo) return;
                encerrado = true;
                callback(estado);
            }
            public void Dispose() => encerrado = true;
            public ValueTask DisposeAsync() { Dispose(); return ValueTask.CompletedTask; }
        }
    }
}
