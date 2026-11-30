using Locadora.Infrastructure.Modulos.Transversal;
using Locadora.Infrastructure.Persistencia;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace Locadora.Manutencao;

public sealed class EtapasSql(ConfiguracaoManutencao configuracao) : IEtapasManutencao, IAsyncDisposable
{
    private readonly SqlConnection _manutencao = new(configuracao.ConexaoManutencao);

    public async Task AbrirAsync(CancellationToken token)
    {
        try { await _manutencao.OpenAsync(token); }
        catch (SqlException erro) when (AberturaIndisponivelException.PodeRepetir(erro.Number))
        {
            await _manutencao.CloseAsync();
            throw new AberturaIndisponivelException(erro.Number);
        }
    }

    public async Task ValidarDestinoAsync(CancellationToken token)
    {
        await using var comando = _manutencao.CreateCommand();
        comando.CommandText = "SELECT CASE WHEN DB_NAME()=@banco AND SERVERPROPERTY('EngineEdition')=5 THEN 1 ELSE 0 END";
        comando.Parameters.AddWithValue("@banco", configuracao.Banco);
        if (Convert.ToInt32(await comando.ExecuteScalarAsync(token)) != 1)
            throw new InvalidOperationException("Destino SQL divergente.");
    }

    public Task MigrarAsync(CancellationToken token) => MigrarAsync(_manutencao, token);

    public static async Task MigrarAsync(SqlConnection conexao, CancellationToken token = default)
    {
        var opcoes = new DbContextOptionsBuilder<LocadoraDbContext>().UseSqlServer(conexao).Options;
        await using var banco = new LocadoraDbContext(opcoes, new ContextoEmpresa());
        // Sem EnableRetryOnFailure, logging sensível ou transação externa ao migrator.
        await banco.Database.MigrateAsync(token);
    }

    public async Task PrepararRuntimeAsync(CancellationToken token)
    {
        await CriarUsuarioContidoAsync(_manutencao, configuracao.UsuarioRuntime, configuracao.SenhaRuntime, token);
        await MatrizPermissoes.AplicarAsync(_manutencao, configuracao.UsuarioRuntime, token);
        await MatrizPermissoes.ValidarAsync(_manutencao, configuracao.UsuarioRuntime, token);
    }

    public async Task ValidarRuntimeAsync(CancellationToken token)
    {
        // Não se reconecta automaticamente nem se altera senha se a conexão do usuário existente falhar.
        await using var runtime = new SqlConnection(configuracao.ConexaoRuntime);
        await runtime.OpenAsync(token);
        await using var comando = runtime.CreateCommand();
        comando.CommandText = """
            SELECT CASE WHEN DB_NAME()=@banco AND USER_NAME()=@usuario
                AND COALESCE(IS_SRVROLEMEMBER('sysadmin'),0)=0
                AND COALESCE(HAS_PERMS_BY_NAME(DB_NAME(),'DATABASE','CONTROL'),0)=0
                THEN 1 ELSE 0 END
            """;
        comando.Parameters.AddWithValue("@banco", configuracao.Banco);
        comando.Parameters.AddWithValue("@usuario", configuracao.UsuarioRuntime);
        if (Convert.ToInt32(await comando.ExecuteScalarAsync(token)) != 1)
            throw new InvalidOperationException("Identidade runtime divergente.");
    }

    public static async Task CriarUsuarioContidoAsync(SqlConnection conexao, string usuario, string senha,
        CancellationToken token = default)
    {
        _ = MatrizPermissoes.GerarGrants(usuario); // Mesmo validador de identificador; nunca concatenar entrada livre.
        if (senha.Length is < 16 or > 128 || senha.Contains('\0'))
            throw new InvalidOperationException("Senha de runtime inválida.");
        await using var comando = conexao.CreateCommand();
        comando.CommandText = """
            IF DATABASE_PRINCIPAL_ID(@usuario) IS NULL
            BEGIN
                DECLARE @sql nvarchar(max) = N'CREATE USER ' + QUOTENAME(@usuario)
                    + N' WITH PASSWORD = ' + QUOTENAME(@senha,'''') + N';';
                EXEC sys.sp_executesql @sql;
            END
            ELSE IF NOT EXISTS (SELECT 1 FROM sys.database_principals
                WHERE name=@usuario AND type='S' AND authentication_type=2
                    AND principal_id>4)
                THROW 51000, 'Principal existente incompatível; manutenção interrompida.', 1;
            """;
        comando.Parameters.AddWithValue("@usuario", usuario);
        comando.Parameters.AddWithValue("@senha", senha);
        await comando.ExecuteNonQueryAsync(token);
    }

    public ValueTask DisposeAsync() => _manutencao.DisposeAsync();
}
