using Locadora.IntegrationTests.Suporte;
using Locadora.Manutencao;
using Microsoft.Data.SqlClient;

namespace Locadora.IntegrationTests.Operacao;

[TestClass]
public sealed class ManutencaoExecucaoTests
{
    [TestMethod]
    [DataRow(40613, 40613)]
    [DataRow(-2, -2)]
    [DataRow(-2, 40613)]
    public async Task AberturaIndisponivelOuTimeoutPermiteDuasReconexoesCom15E30Segundos(int primeiro, int segundo)
    {
        var etapas = new Etapas { ErrosDeAbertura = [primeiro, segundo] };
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
        StringAssert.Contains(saida.ToString(), $"código {primeiro}; nova tentativa em 15 s");
        StringAssert.Contains(saida.ToString(), $"código {segundo}; nova tentativa em 30 s");
    }

    [TestMethod]
    [DataRow(40613, 40613, 40613)]
    [DataRow(-2, -2, -2)]
    [DataRow(40613, -2, 40613)]
    public async Task EsgotarAberturasNaoIniciaMigrationsERegistraUltimoCodigo(int primeiro, int segundo, int ultimo)
    {
        var etapas = new Etapas { ErrosDeAbertura = [primeiro, segundo, ultimo] };
        using var saida = new StringWriter();

        Assert.AreEqual(1, await ExecucaoManutencao.ExecutarAsync(etapas, saida, (_, _) => Task.CompletedTask));
        Assert.AreEqual(3, etapas.Aberturas);
        Assert.AreEqual(0, etapas.ValidacoesDestino);
        Assert.AreEqual(0, etapas.Migrations);
        StringAssert.Contains(saida.ToString(), $"Falha sanitizada na fase: abertura. Código SQL: {ultimo}.");
    }

    [TestMethod]
    public async Task OutroErroDeAberturaNaoRepeteNemIniciaMigrations()
    {
        var etapas = new Etapas { ErroPermanente = true };
        using var saida = new StringWriter();

        Assert.AreEqual(1, await ExecucaoManutencao.ExecutarAsync(etapas, saida));
        Assert.AreEqual(1, etapas.Aberturas);
        Assert.AreEqual(0, etapas.ValidacoesDestino);
        Assert.AreEqual(0, etapas.Migrations);
        StringAssert.Contains(saida.ToString(), "Falha sanitizada na fase: abertura.");
    }

    [TestMethod]
    [DataRow(40613, true)]
    [DataRow(-2, true)]
    [DataRow(18456, false)]
    [DataRow(4060, false)]
    public void ApenasOsCodigosPermitidosSaoClassificadosParaRepeticao(int numeroSql, bool permitido)
        => Assert.AreEqual(permitido, AberturaIndisponivelException.PodeRepetir(numeroSql));

    [TestMethod]
    public async Task CancelamentoAposTimeoutImpedeNovaAbertura()
    {
        var etapas = new Etapas { ErrosDeAbertura = [-2] };
        using var saida = new StringWriter();
        using var cancelamento = new CancellationTokenSource();

        var resultado = await ExecucaoManutencao.ExecutarAsync(etapas, saida, (_, _) =>
        {
            cancelamento.Cancel();
            return Task.CompletedTask;
        }, cancelamento.Token);

        Assert.AreEqual(1, resultado);
        Assert.AreEqual(1, etapas.Aberturas);
        Assert.AreEqual(0, etapas.ValidacoesDestino);
        Assert.AreEqual(0, etapas.Migrations);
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
        public int[] ErrosDeAbertura { get; init; } = [];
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
            if (Aberturas <= ErrosDeAbertura.Length) throw new AberturaIndisponivelException(ErrosDeAbertura[Aberturas - 1]);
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
            if (FalharEm == "migration") throw new AberturaIndisponivelException(-2);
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
