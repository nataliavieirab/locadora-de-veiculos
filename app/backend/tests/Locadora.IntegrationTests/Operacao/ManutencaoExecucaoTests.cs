using Locadora.IntegrationTests.Suporte;
using Locadora.Manutencao;
using Microsoft.Data.SqlClient;

namespace Locadora.IntegrationTests.Operacao;

[TestClass]
public sealed class ManutencaoExecucaoTests
{
    [TestMethod]
    public async Task Abertura40613PermiteSomenteDuasReconexoesCom15E30Segundos()
    {
        var etapas = new Etapas { FalhasAbertura = 2 };
        using var saida = new StringWriter();
        var esperas = new List<TimeSpan>();
        var resultado = await ExecucaoManutencao.ExecutarAsync(etapas, saida,
            (tempo, _) => { esperas.Add(tempo); return Task.CompletedTask; });
        Assert.AreEqual(0, resultado);
        Assert.AreEqual(3, etapas.Aberturas);
        Assert.AreEqual(1, etapas.ValidacoesDestino);
        Assert.AreEqual(1, etapas.Migrations);
        Assert.AreEqual(1, etapas.Preparacoes);
        CollectionAssert.AreEqual(new[] { TimeSpan.FromSeconds(15), TimeSpan.FromSeconds(30) }, esperas);
        StringAssert.Contains(saida.ToString(), "código 40613; nova tentativa em 15 s");
        StringAssert.Contains(saida.ToString(), "código 40613; nova tentativa em 30 s");
    }

    [TestMethod]
    public async Task AberturaEsgotadaOuOutroErroNaoIniciamMigrations()
    {
        foreach (var permanente in new[] { false, true })
        {
            var etapas = new Etapas { FalhasAbertura = 3, ErroPermanente = permanente };
            using var saida = new StringWriter();
            Assert.AreEqual(1, await ExecucaoManutencao.ExecutarAsync(etapas, saida, (_, _) => Task.CompletedTask));
            Assert.AreEqual(permanente ? 1 : 3, etapas.Aberturas);
            Assert.AreEqual(0, etapas.ValidacoesDestino);
            Assert.AreEqual(0, etapas.Migrations);
            StringAssert.Contains(saida.ToString(), "Falha sanitizada na fase: abertura.");
            if (!permanente)
                StringAssert.Contains(saida.ToString(), "Código SQL: 40613.");
        }
    }

    [TestMethod]
    public async Task FalhaSqlAoValidarDestinoInformaSomenteNumeroESemRetry()
    {
        await using var conexao = new SqlConnection(AmbienteIntegracao.Conexao);
        await conexao.OpenAsync();
        await using var comando = conexao.CreateCommand();
        comando.CommandText = "THROW 51000, 'mensagem privada sintética', 1;";
        var etapas = new Etapas { AoValidarDestino = token => comando.ExecuteNonQueryAsync(token) };
        using var saida = new StringWriter();

        Assert.AreEqual(1, await ExecucaoManutencao.ExecutarAsync(etapas, saida));
        Assert.AreEqual(1, etapas.Aberturas);
        Assert.AreEqual(1, etapas.ValidacoesDestino);
        Assert.AreEqual(0, etapas.Migrations);
        StringAssert.Contains(saida.ToString(), "Falha sanitizada na fase: validação do destino. Código SQL: 51000.");
        Assert.IsFalse(saida.ToString().Contains("mensagem privada sintética", StringComparison.Ordinal));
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
        public Func<CancellationToken, Task>? AoValidarDestino { get; init; }
        public string? FalharEm { get; init; }
        public int Aberturas { get; private set; }
        public int ValidacoesDestino { get; private set; }
        public int Migrations { get; private set; }
        public int Preparacoes { get; private set; }
        public Task AbrirAsync(CancellationToken token)
        {
            Aberturas++;
            if (ErroPermanente) throw new InvalidOperationException(Segredo);
            if (Aberturas <= FalhasAbertura) throw new AberturaIndisponivelException();
            return Task.CompletedTask;
        }
        public Task ValidarDestinoAsync(CancellationToken token)
        {
            ValidacoesDestino++;
            return AoValidarDestino?.Invoke(token) ?? Task.CompletedTask;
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
