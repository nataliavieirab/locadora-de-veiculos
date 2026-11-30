using System.Security.Cryptography;
using Locadora.Manutencao;
using Microsoft.Data.SqlClient;

namespace Locadora.IntegrationTests.Operacao;

[TestClass]
public sealed class ManutencaoConfiguracaoTests
{
    internal static Dictionary<string, string?> Ambiente()
    {
        string Conexao(string usuario) => new SqlConnectionStringBuilder
        {
            DataSource = "tcp:sintetico.database.windows.net,1433", InitialCatalog = "LocadoraSintetica",
            UserID = usuario, Password = Convert.ToHexString(RandomNumberGenerator.GetBytes(24)),
            Encrypt = SqlConnectionEncryptOption.Mandatory, TrustServerCertificate = false,
        }.ConnectionString;
        return new()
        {
            ["LOCADORA_MANUTENCAO_AMBIENTE"] = "Production",
            ["LOCADORA_MANUTENCAO_SERVIDOR_AUTORIZADO"] = "sintetico.database.windows.net",
            ["LOCADORA_MANUTENCAO_BANCO_AUTORIZADO"] = "LocadoraSintetica",
            ["LOCADORA_MANUTENCAO_CONEXAO"] = Conexao("manutencao_sintetica"),
            ["LOCADORA_RUNTIME_CONEXAO"] = Conexao("runtime_sintetico"),
        };
    }

    [TestMethod]
    public void ConfiguracaoValidaSemReconexaoImplicitaOuExposicao()
    {
        var ambiente = Ambiente();
        var configuracao = ConfiguracaoManutencao.Ler(ambiente.GetValueOrDefault);
        var conexao = new SqlConnectionStringBuilder(configuracao.ConexaoManutencao);
        Assert.AreEqual(0, conexao.ConnectRetryCount);
        Assert.IsFalse(conexao.Pooling);
        Assert.IsFalse(configuracao.ToString().Contains(configuracao.SenhaRuntime, StringComparison.Ordinal));
    }

    [TestMethod]
    [DataRow("Data Source", "tcp:outro.database.windows.net,1433")]
    [DataRow("Data Source", "127.0.0.1,1433")]
    [DataRow("Initial Catalog", "master")]
    [DataRow("Initial Catalog", "OutroBanco")]
    [DataRow("Encrypt", "False")]
    [DataRow("Trust Server Certificate", "True")]
    [DataRow("Persist Security Info", "True")]
    [DataRow("Failover Partner", "outro")]
    [DataRow("User ID", "dbo")]
    [DataRow("User ID", "runtime']; --")]
    [DataRow("Application Intent", "ReadOnly")]
    public void RejeitaDestinoTlsOuOpcoesNaoAutorizados(string chave, string valor)
    {
        var ambiente = Ambiente();
        foreach (var nome in new[] { "LOCADORA_MANUTENCAO_CONEXAO", "LOCADORA_RUNTIME_CONEXAO" })
        {
            var original = ambiente[nome];
            var alterada = new SqlConnectionStringBuilder(original) { [chave] = valor };
            ambiente[nome] = alterada.ConnectionString;
            var erro = Assert.ThrowsExactly<InvalidOperationException>(() =>
                ConfiguracaoManutencao.Ler(ambiente.GetValueOrDefault));
            Assert.IsNull(erro.InnerException);
            Assert.IsFalse(erro.ToString().Contains(alterada.Password, StringComparison.Ordinal));
            ambiente[nome] = original;
        }
    }

    [TestMethod]
    public async Task RejeitaCredenciaisIguaisAusenciasEParserSemVazarSaida()
    {
        foreach (var modo in new[] { "usuario", "senha", "ausente", "parser", "ambiente", "destino" })
        {
            var ambiente = Ambiente();
            var manutencao = new SqlConnectionStringBuilder(ambiente["LOCADORA_MANUTENCAO_CONEXAO"]);
            var runtime = new SqlConnectionStringBuilder(ambiente["LOCADORA_RUNTIME_CONEXAO"]);
            switch (modo)
            {
                case "usuario": runtime.UserID = manutencao.UserID; break;
                case "senha": runtime.Password = manutencao.Password; break;
                case "ausente": ambiente.Remove("LOCADORA_MANUTENCAO_CONEXAO"); break;
                case "parser": ambiente["LOCADORA_MANUTENCAO_CONEXAO"] = manutencao.Password + "=inválido"; break;
                case "ambiente": ambiente["LOCADORA_MANUTENCAO_AMBIENTE"] = "Development"; break;
                case "destino": ambiente["LOCADORA_MANUTENCAO_SERVIDOR_AUTORIZADO"] = "qualquer.example"; break;
            }
            ambiente["LOCADORA_RUNTIME_CONEXAO"] = runtime.ConnectionString;
            var saida = new StringWriter();
            Assert.AreEqual(1, await Entrada.ExecutarAsync([], ambiente.GetValueOrDefault, saida));
            Assert.IsFalse(saida.ToString().Contains(runtime.Password, StringComparison.Ordinal));
            Assert.IsFalse(saida.ToString().Contains(manutencao.Password, StringComparison.Ordinal));
        }
        var ambienteValido = Ambiente();
        Assert.AreEqual(1, await Entrada.ExecutarAsync(["--destino"], ambienteValido.GetValueOrDefault, new StringWriter()));
    }
}
