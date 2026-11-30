using Locadora.Manutencao;

namespace Locadora.IntegrationTests.Operacao;

[TestClass]
public sealed class ManutencaoExecucaoTests
{
    [TestMethod]
    public async Task Abertura40613PermiteSomenteDuasReconexoesCom15E30Segundos()
    {
        var etapas = new Etapas { FalhasAbertura = 2 };
        var esperas = new List<TimeSpan>();
        var resultado = await ExecucaoManutencao.ExecutarAsync(etapas, new StringWriter(),
            (tempo, _) => { esperas.Add(tempo); return Task.CompletedTask; });
        Assert.AreEqual(0, resultado);
        Assert.AreEqual(3, etapas.Aberturas);
        Assert.AreEqual(1, etapas.Migrations);
        Assert.AreEqual(1, etapas.Preparacoes);
        CollectionAssert.AreEqual(new[] { TimeSpan.FromSeconds(15), TimeSpan.FromSeconds(30) }, esperas);
    }

    [TestMethod]
    public async Task AberturaEsgotadaOuOutroErroNaoIniciamMigrations()
    {
        foreach (var permanente in new[] { false, true })
        {
            var etapas = new Etapas { FalhasAbertura = 3, ErroPermanente = permanente };
            Assert.AreEqual(1, await ExecucaoManutencao.ExecutarAsync(etapas, new StringWriter(), (_, _) => Task.CompletedTask));
            Assert.AreEqual(permanente ? 1 : 3, etapas.Aberturas);
            Assert.AreEqual(0, etapas.Migrations);
        }
    }

    [TestMethod]
    [DataRow("migration")]
    [DataRow("preparacao")]
    [DataRow("validacao")]
    public async Task FalhaNaoRepeteMigrationIniciadaNemDesfazEstadoEDetalhePrivadoNaoSai(string fase)
    {
        var etapas = new Etapas { FalharEm = fase };
        var saida = new StringWriter();
        Assert.AreEqual(1, await ExecucaoManutencao.ExecutarAsync(etapas, saida));
        Assert.AreEqual(1, etapas.Aberturas);
        Assert.AreEqual(1, etapas.Migrations);
        Assert.AreEqual(fase == "migration" ? 0 : 1, etapas.Preparacoes);
        Assert.IsFalse(saida.ToString().Contains(etapas.Segredo, StringComparison.Ordinal));
        StringAssert.Contains(saida.ToString(), "parcial");
        StringAssert.Contains(saida.ToString(), "Sem downgrade ou replay");
    }

    private sealed class Etapas : IEtapasManutencao
    {
        public string Segredo { get; } = Guid.NewGuid().ToString("N");
        public int FalhasAbertura { get; init; }
        public bool ErroPermanente { get; init; }
        public string? FalharEm { get; init; }
        public int Aberturas { get; private set; }
        public int Migrations { get; private set; }
        public int Preparacoes { get; private set; }
        public Task AbrirAsync(CancellationToken token)
        {
            Aberturas++;
            if (ErroPermanente) throw new InvalidOperationException(Segredo);
            if (Aberturas <= FalhasAbertura) throw new AberturaIndisponivelException();
            return Task.CompletedTask;
        }
        public Task MigrarAsync(CancellationToken token)
        {
            Migrations++;
            if (FalharEm == "migration") throw new AberturaIndisponivelException();
            return Task.CompletedTask;
        }
        public Task PrepararRuntimeAsync(CancellationToken token)
        {
            Preparacoes++;
            if (FalharEm == "preparacao") throw new InvalidOperationException(Segredo);
            return Task.CompletedTask;
        }
        public Task ValidarRuntimeAsync(CancellationToken token)
            => FalharEm == "validacao" ? throw new InvalidOperationException(Segredo) : Task.CompletedTask;
    }
}
