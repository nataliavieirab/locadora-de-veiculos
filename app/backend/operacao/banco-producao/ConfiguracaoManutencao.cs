using System.Text.RegularExpressions;
using Microsoft.Data.SqlClient;

namespace Locadora.Manutencao;

public sealed class ConfiguracaoManutencao
{
    public string ConexaoManutencao { get; }
    public string ConexaoRuntime { get; }
    public string Banco { get; }
    public string UsuarioRuntime { get; }
    public string SenhaRuntime { get; }

    private ConfiguracaoManutencao(SqlConnectionStringBuilder manutencao, SqlConnectionStringBuilder runtime)
    {
        // A manutenção controla as novas tentativas de abertura; o driver não repete por conta própria.
        manutencao.ConnectRetryCount = runtime.ConnectRetryCount = 0;
        manutencao.Pooling = runtime.Pooling = false;
        ConexaoManutencao = manutencao.ConnectionString;
        ConexaoRuntime = runtime.ConnectionString;
        Banco = runtime.InitialCatalog;
        UsuarioRuntime = runtime.UserID;
        SenhaRuntime = runtime.Password;
    }

    public static ConfiguracaoManutencao Ler(Func<string, string?> ambiente)
    {
        try
        {
            string Exigir(string nome) => ambiente(nome) is { Length: > 0 } valor
                ? valor : throw new InvalidOperationException();
            if (Exigir("LOCADORA_MANUTENCAO_AMBIENTE") != "Production")
                throw new InvalidOperationException();
            var servidor = Exigir("LOCADORA_MANUTENCAO_SERVIDOR_AUTORIZADO");
            var banco = Exigir("LOCADORA_MANUTENCAO_BANCO_AUTORIZADO");
            if (!Regex.IsMatch(servidor, @"\A[a-z0-9][a-z0-9-]*\.database\.windows\.net\z",
                    RegexOptions.CultureInvariant) || !IdentificadorValido(banco)
                || banco.Equals("master", StringComparison.OrdinalIgnoreCase))
                throw new InvalidOperationException();
            var manutencao = new SqlConnectionStringBuilder(Exigir("LOCADORA_MANUTENCAO_CONEXAO"));
            var runtime = new SqlConnectionStringBuilder(Exigir("LOCADORA_RUNTIME_CONEXAO"));
            foreach (var conexao in new[] { manutencao, runtime })
            {
                var permitidas = new[] { "Data Source", "Initial Catalog", "User ID", "Password", "Encrypt",
                    "Trust Server Certificate", "Connect Timeout", "Connect Retry Count", "Pooling",
                    "Persist Security Info", "Application Name" };
                if (conexao.Keys.Cast<string>().Any(chave => conexao.ShouldSerialize(chave) && !permitidas.Contains(chave))
                    || !conexao.DataSource.Equals($"tcp:{servidor},1433", StringComparison.OrdinalIgnoreCase)
                    || !conexao.InitialCatalog.Equals(banco, StringComparison.Ordinal)
                    || (conexao.Encrypt != SqlConnectionEncryptOption.Mandatory
                        && conexao.Encrypt != SqlConnectionEncryptOption.Strict)
                    || conexao.TrustServerCertificate || conexao.PersistSecurityInfo
                    || !IdentificadorValido(conexao.UserID) || conexao.UserID.Equals("dbo", StringComparison.OrdinalIgnoreCase)
                    || conexao.Password.Length is < 16 or > 128 || conexao.Password.Contains('\0')
                    || conexao.ConnectTimeout is < 1 or > 120)
                    throw new InvalidOperationException();
            }
            if (manutencao.UserID.Equals(runtime.UserID, StringComparison.OrdinalIgnoreCase)
                || manutencao.Password == runtime.Password)
                throw new InvalidOperationException();
            return new ConfiguracaoManutencao(manutencao, runtime);
        }
        catch (Exception)
        {
            // Nunca propagar mensagem do parser, nomes/valores de ambiente ou inner exception.
            throw new InvalidOperationException("Configuração de manutenção inválida; nenhuma conexão iniciada.");
        }
    }

    public static bool IdentificadorValido(string valor)
        => Regex.IsMatch(valor, @"\A[A-Za-z][A-Za-z0-9_]{0,127}\z", RegexOptions.CultureInvariant);

    public override string ToString() => "Configuração de manutenção (valores privados omitidos)";
}
