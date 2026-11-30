using System.Data.Common;
using System.Net;
using Locadora.Domain.Modulos.Acesso;
using Locadora.Domain.Modulos.Fotos;
using Locadora.Domain.Modulos.FrotaPrecos;
using Locadora.Infrastructure.Modulos.Fotos;
using Locadora.Infrastructure.Modulos.Transversal;
using Locadora.Infrastructure.Persistencia;
using Locadora.IntegrationTests.Modulos.Locacoes;
using Locadora.IntegrationTests.Suporte;
using Locadora.Manutencao;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;

namespace Locadora.IntegrationTests.Operacao;

[TestClass]
public sealed class PermissoesSqlTests
{
    public TestContext TestContext { get; set; } = null!;
    private const string Usuario = "runtime_sintetico";
    private static string _conexao = "";

    [ClassInitialize]
    public static async Task Iniciar(TestContext _)
    {
        _conexao = new SqlConnectionStringBuilder(await AmbienteIntegracao.CriarCatalogoVazioAsync())
        {
            Pooling = false, ConnectRetryCount = 0,
        }.ConnectionString;
        await using var conexao = new SqlConnection(_conexao);
        await conexao.OpenAsync();
        await EtapasSql.MigrarAsync(conexao);
        // Não habilita contained database authentication global no SQL Developer.
        // WITHOUT LOGIN prova privilégios via impersonação, não autenticação contida Azure.
        await ExecutarAsync(conexao, $"CREATE USER [{Usuario}] WITHOUT LOGIN");
        await MatrizPermissoes.AplicarAsync(conexao, Usuario);
    }

    [ClassCleanup]
    public static Task Encerrar() => AmbienteIntegracao.RemoverCatalogoAsync(_conexao);

    [TestMethod]
    public async Task MatrizEfetivaRepetidaSemRolesNemAcessoIdentityNaoUtilizado()
    {
        await using var conexao = new SqlConnection(_conexao);
        await conexao.OpenAsync();
        await MatrizPermissoes.ValidarAsync(conexao, Usuario);
        await MatrizPermissoes.AplicarAsync(conexao, Usuario);
        await MatrizPermissoes.ValidarAsync(conexao, Usuario);
        await ExecutarAsync(conexao, $"EXECUTE AS USER = '{Usuario}'");
        Assert.AreEqual(Usuario, await EscalarAsync(conexao, "SELECT USER_NAME()"));
        foreach (var tabela in new[] { "AspNetUserClaims", "AspNetUserLogins", "AspNetUserTokens", "__EFMigrationsHistory" })
            Assert.AreEqual(0, Convert.ToInt32(await EscalarAsync(conexao,
                $"SELECT COALESCE(HAS_PERMS_BY_NAME('dbo.{tabela}','OBJECT','SELECT'),0)")));
        await ExecutarAsync(conexao, "REVERT");
    }

    [TestMethod]
    public async Task ValidadorRecusaPrivilegeExtraSemCorrigirAutomaticamente()
    {
        await using var conexao = new SqlConnection(_conexao);
        await conexao.OpenAsync();
        await ExecutarAsync(conexao, $"GRANT UPDATE ON dbo.RevisoesContrato TO [{Usuario}]");
        try
        {
            await Assert.ThrowsExactlyAsync<InvalidOperationException>(() => MatrizPermissoes.ValidarAsync(conexao, Usuario));
            Assert.AreNotEqual(Usuario, await EscalarAsync(conexao, "SELECT USER_NAME()")); // REVERT inclusive na falha.
        }
        finally { await ExecutarAsync(conexao, $"REVOKE UPDATE ON dbo.RevisoesContrato FROM [{Usuario}]"); }
        await MatrizPermissoes.ValidarAsync(conexao, Usuario);
    }

    [TestMethod]
    [DataRow("dbo")]
    [DataRow("manutencao_sintetica")]
    public async Task ValidadorRecusaImpersonacaoEspecificaDeUsuarioPrivilegiado(string alvo)
    {
        await using var administrador = new SqlConnection(_conexao);
        await administrador.OpenAsync();
        if (alvo != "dbo")
        {
            await ExecutarAsync(administrador, $"CREATE USER [{alvo}] WITHOUT LOGIN");
            await ExecutarAsync(administrador, $"GRANT CONTROL TO [{alvo}]");
        }
        try
        {
            await MatrizPermissoes.ValidarAsync(administrador, Usuario);
            await ExecutarAsync(administrador, $"GRANT IMPERSONATE ON USER::[{alvo}] TO [{Usuario}]");
            await using (var runtime = new SqlConnection(_conexao))
            {
                await runtime.OpenAsync();
                await ExecutarAsync(runtime, $"EXECUTE AS USER = '{Usuario}'");
                Assert.AreEqual(0, Convert.ToInt32(await EscalarAsync(runtime,
                    "SELECT COALESCE(HAS_PERMS_BY_NAME(DB_NAME(),'DATABASE','IMPERSONATE ANY USER'),0)")));
                Assert.AreEqual(0, Convert.ToInt32(await EscalarAsync(runtime,
                    "SELECT COALESCE(HAS_PERMS_BY_NAME(DB_NAME(),'DATABASE','CONTROL'),0)")));
                await ExecutarAsync(runtime, $"EXECUTE AS USER = '{alvo}'");
                try
                {
                    Assert.AreEqual(alvo, await EscalarAsync(runtime, "SELECT USER_NAME()"));
                    Assert.AreEqual(1, Convert.ToInt32(await EscalarAsync(runtime,
                        "SELECT HAS_PERMS_BY_NAME(DB_NAME(),'DATABASE','CONTROL')")));
                }
                finally { await ExecutarAsync(runtime, "REVERT; REVERT;"); }
            }
            await Assert.ThrowsExactlyAsync<InvalidOperationException>(() => MatrizPermissoes.ValidarAsync(administrador, Usuario));
            Assert.AreNotEqual(Usuario, await EscalarAsync(administrador, "SELECT USER_NAME()"));
        }
        finally
        {
            await ExecutarAsync(administrador, $"REVOKE IMPERSONATE ON USER::[{alvo}] FROM [{Usuario}]");
            if (alvo != "dbo") await ExecutarAsync(administrador, $"DROP USER [{alvo}]");
        }
        await MatrizPermissoes.ValidarAsync(administrador, Usuario);
    }

    [TestMethod]
    [DataRow("view")]
    [DataRow("view_coluna")]
    [DataRow("procedure")]
    [DataRow("funcao_tabela")]
    [DataRow("funcao_escalar")]
    public async Task ValidadorRecusaAcessoIndiretoPorObjetoForaDaMatriz(string tipo)
    {
        // Cada módulo tem o mesmo dono dbo das tabelas. A cadeia de propriedade
        // permite o acesso indireto, mas não concede o direito na tabela base.
        var (criar, grant, executar, remover) = tipo switch
        {
            "view" => (
                "CREATE VIEW dbo.AcessoIndevido AS SELECT Acao FROM dbo.AuditoriasAcesso",
                "SELECT", "SELECT COUNT(Acao) FROM dbo.AcessoIndevido", "VIEW"),
            "view_coluna" => (
                "CREATE VIEW dbo.AcessoIndevido AS SELECT Acao FROM dbo.AuditoriasAcesso",
                "SELECT (Acao)", "SELECT COUNT(Acao) FROM dbo.AcessoIndevido", "VIEW"),
            "procedure" => (
                "CREATE PROCEDURE dbo.AcessoIndevido AS BEGIN SET NOCOUNT ON; UPDATE dbo.RevisoesContrato SET Id=Id WHERE 1=0; SELECT 1; END",
                "EXECUTE", "EXEC dbo.AcessoIndevido", "PROCEDURE"),
            "funcao_tabela" => (
                "CREATE FUNCTION dbo.AcessoIndevido() RETURNS TABLE AS RETURN (SELECT Acao FROM dbo.AuditoriasAcesso)",
                "SELECT", "SELECT COUNT(Acao) FROM dbo.AcessoIndevido()", "FUNCTION"),
            _ => (
                "CREATE FUNCTION dbo.AcessoIndevido() RETURNS int AS BEGIN RETURN (SELECT COUNT(Acao) FROM dbo.AuditoriasAcesso); END",
                "EXECUTE", "SELECT dbo.AcessoIndevido()", "FUNCTION"),
        };
        await using var administrador = new SqlConnection(_conexao);
        await administrador.OpenAsync();
        await ExecutarAsync(administrador, criar);
        try
        {
            // A mera existência de módulo sem acesso não é rejeitada.
            await MatrizPermissoes.ValidarAsync(administrador, Usuario);
            await ExecutarAsync(administrador, $"GRANT {grant} ON OBJECT::dbo.AcessoIndevido TO [{Usuario}]");
            await using (var runtime = new SqlConnection(_conexao))
            {
                await runtime.OpenAsync();
                await ExecutarAsync(runtime, $"EXECUTE AS USER = '{Usuario}'");
                try
                {
                    var direto = tipo == "procedure"
                        ? "UPDATE dbo.RevisoesContrato SET Id=Id WHERE 1=0"
                        : "SELECT Acao FROM dbo.AuditoriasAcesso";
                    var erro = await Assert.ThrowsExactlyAsync<SqlException>(() => ExecutarAsync(runtime, direto));
                    Assert.IsTrue(erro.Number is 229 or 230);
                    Assert.IsNotNull(await EscalarAsync(runtime, executar));
                }
                finally { await ExecutarAsync(runtime, "REVERT"); }
            }
            await Assert.ThrowsExactlyAsync<InvalidOperationException>(() => MatrizPermissoes.ValidarAsync(administrador, Usuario));
            Assert.AreNotEqual(Usuario, await EscalarAsync(administrador, "SELECT USER_NAME()"));
        }
        finally { await ExecutarAsync(administrador, $"DROP {remover} dbo.AcessoIndevido"); }
        await MatrizPermissoes.ValidarAsync(administrador, Usuario);
    }

    [TestMethod]
    [DataRow("SELECT")]
    [DataRow("EXECUTE")]
    [DataRow("ALTER")]
    [DataRow("CONTROL")]
    public async Task ValidadorRecusaGrantEmSchemaAlheioMesmoVazio(string permissao)
    {
        await using var administrador = new SqlConnection(_conexao);
        await administrador.OpenAsync();
        await ExecutarAsync(administrador, "CREATE SCHEMA AlheioSintetico AUTHORIZATION dbo");
        try
        {
            await MatrizPermissoes.ValidarAsync(administrador, Usuario);
            await ExecutarAsync(administrador, $"GRANT {permissao} ON SCHEMA::AlheioSintetico TO [{Usuario}]");
            await Assert.ThrowsExactlyAsync<InvalidOperationException>(() => MatrizPermissoes.ValidarAsync(administrador, Usuario));
            Assert.AreNotEqual(Usuario, await EscalarAsync(administrador, "SELECT USER_NAME()"));
        }
        finally { await ExecutarAsync(administrador, "DROP SCHEMA AlheioSintetico"); }
        await MatrizPermissoes.ValidarAsync(administrador, Usuario);
    }

    [TestMethod]
    public async Task ValidadorRecusaPropriedadeDeSchemaSemGrantExplicito()
    {
        await using var administrador = new SqlConnection(_conexao);
        await administrador.OpenAsync();
        await ExecutarAsync(administrador, $"CREATE SCHEMA AlheioSintetico AUTHORIZATION [{Usuario}]");
        try
        {
            await Assert.ThrowsExactlyAsync<InvalidOperationException>(() => MatrizPermissoes.ValidarAsync(administrador, Usuario));
        }
        finally { await ExecutarAsync(administrador, "DROP SCHEMA AlheioSintetico"); }
        await MatrizPermissoes.ValidarAsync(administrador, Usuario);
    }

    [TestMethod]
    public async Task DdlDeleteHistoricoELeituraDeAuditoriaSaoNegadosPeloSql()
    {
        await using var conexao = new SqlConnection(_conexao);
        await conexao.OpenAsync();
        await ExecutarAsync(conexao, $"EXECUTE AS USER = '{Usuario}'");
        var comandos = new List<string>
        {
            "CREATE TABLE dbo.Invasao (Id int)",
            "ALTER TABLE dbo.Grupos ADD Invasao int",
            "CREATE USER invasao WITHOUT LOGIN",
            "SELECT Acao FROM dbo.AuditoriasAcesso",
            "SELECT CamposAlterados FROM dbo.AuditoriasCadastro",
            "SELECT * FROM dbo.AspNetUserClaims",
            "SELECT * FROM dbo.AspNetUserLogins",
            "SELECT * FROM dbo.AspNetUserTokens",
            "SELECT * FROM dbo.__EFMigrationsHistory",
            "UPDATE dbo.FotosObjetos SET Chave=Chave WHERE 1=0",
            "UPDATE dbo.TrabalhosObjetos SET FotoObjetoId=FotoObjetoId WHERE 1=0",
            "UPDATE dbo.Alugueis SET SaidaUtc=SaidaUtc WHERE 1=0",
        };
        comandos.AddRange(MatrizPermissoes.Tabelas.Select(t => $"DELETE FROM dbo.[{t.Tabela}] WHERE 1=0"));
        comandos.AddRange(MatrizPermissoes.Tabelas.Where(t => t.Atualizacao is null)
            .Select(t => $"UPDATE dbo.[{t.Tabela}] SET Id=Id WHERE 1=0"));
        foreach (var sql in comandos)
        {
            var erro = await Assert.ThrowsExactlyAsync<SqlException>(() => ExecutarAsync(conexao, sql), sql);
            Assert.IsTrue(erro.Number is 229 or 230 or 262 or 1088 or 15151 or 15247, $"{sql}: código {erro.Number}");
        }
        TestContext.WriteLine($"Negações SQL efetivamente verificadas: {comandos.Count}.");
        // OUTPUT da chave permitido, mas não se pode extrair valores de auditoria.
        var id = Guid.NewGuid();
        await using var comando = conexao.CreateCommand();
        comando.CommandText = """
            INSERT dbo.AuditoriasAcesso (Id,EmpresaId,ContaId,Momento,Acao)
            OUTPUT INSERTED.Id VALUES (@id,NEWID(),NEWID(),SYSDATETIMEOFFSET(),'registro')
            """;
        comando.Parameters.AddWithValue("@id", id);
        Assert.AreEqual(id, await comando.ExecuteScalarAsync());
        await ExecutarAsync(conexao, "REVERT");
    }

    [TestMethod]
    public async Task LockDeEmpresaFuncionaSemUpdateIdOuAlteracaoDeDados()
    {
        await using var cenario = await CenarioLocacoesSql.CriarAsync(_conexao, criarBanco: CriarRestrito);
        Assert.AreEqual(0, await cenario.Banco.Database.SqlQuery<int>($"""
            SELECT COALESCE(HAS_PERMS_BY_NAME('dbo.Empresas','OBJECT','UPDATE','Id','COLUMN'),0) AS [Value]
            """).SingleAsync());
        Assert.AreEqual(1, await PersistenciaDevolucaoSqlTests.Unidade(cenario)
            .ExecutarAsync(_ => Task.FromResult(1), CancellationToken.None));
    }

    [TestMethod]
    public async Task NegocioEfRestritoRegistraContrataConcluiEAuditaComLockReal()
    {
        await using var cenario = await CenarioLocacoesSql.CriarAsync(_conexao, criarBanco: CriarRestrito);
        var banco = cenario.Banco;
        var usuario = await banco.Database.SqlQuery<string>($"SELECT USER_NAME() AS [Value]").SingleAsync();
        Assert.AreEqual(Usuario, usuario);
        banco.AuditoriasAcesso.Add(AuditoriaAcesso.Registrar(cenario.Contexto.EmpresaId!.Value,
            cenario.Contexto.ContaId!.Value, CenarioLocacoesSql.Agora));
        await banco.SaveChangesAsync();
        var aluguel = await ContratacaoSqlTests.Casos(banco, cenario.Contexto)
            .CriarAsync(EstimativasSelecoesTests.Comando(cenario), Guid.NewGuid(), CancellationToken.None);
        await PersistenciaDevolucaoSqlTests.FecharAsync(cenario, aluguel.AluguelId,
            await PersistenciaDevolucaoSqlTests.PrepararDadosAsync(cenario));
        Assert.AreEqual(1, await banco.DemonstrativosFinais.CountAsync());
        Assert.IsTrue(await banco.ItensDevolucao.AnyAsync());
        Assert.IsTrue(await banco.ComponentesFinal.AnyAsync());
        // SELECT só de Id: não há leitura indiscriminada nem filtro em coluna sem grant.
        Assert.AreEqual(2, await banco.Database.SqlQuery<Guid>(
            $"SELECT Id AS [Value] FROM AuditoriasCadastro").CountAsync());
        var combustivel = await banco.PrecosCombustiveis.SingleAsync();
        Assert.IsTrue(combustivel.Ordem > 0); // DEFAULT da sequência, sem UPDATE direto na sequência.
    }

    [TestMethod]
    public async Task GuardaRealSobRestricaoPermiteConhecidoEBloqueiaSemMetadadosOuNovaDependencia()
    {
        await using var cenario = await CenarioLocacoesSql.CriarAsync(_conexao, criarBanco: CriarRestrito);
        var foto = FotoObjeto.Preparar(cenario.Dados.Veiculo, "image/png", 1, 1, 1, new byte[32],
            cenario.Dados.Veiculo.RowVersion, ProvedorFoto.Local, "sintetico", cenario.Contexto.ContaId!.Value,
            "prova-local", CenarioLocacoesSql.Agora);
        await using (var transacao = await cenario.Banco.Database.BeginTransactionAsync())
        {
            cenario.Banco.FotosObjetos.Add(foto);
            await cenario.Banco.SaveChangesAsync();
            await transacao.CommitAsync();
        }
        Assert.IsTrue(await GuardaReferenciasFotos.PermiteAsync(cenario.Banco, foto, CancellationToken.None));
        await using var administrador = new SqlConnection(_conexao);
        await administrador.OpenAsync();
        await ExecutarAsync(administrador, $"REVOKE SELECT ON OBJECT::sys.sql_expression_dependencies FROM [{Usuario}]");
        try
        {
            var erro = await Assert.ThrowsExactlyAsync<SqlException>(() =>
                GuardaReferenciasFotos.PermiteAsync(cenario.Banco, foto, CancellationToken.None));
            Assert.AreEqual(229, erro.Number); // Falha fechada, sem bypass ou grants automáticos.
        }
        finally { await ExecutarAsync(administrador, $"GRANT SELECT ON OBJECT::sys.sql_expression_dependencies TO [{Usuario}]"); }
        await ExecutarAsync(administrador, $"REVOKE VIEW DEFINITION FROM [{Usuario}]");
        try
        {
            Assert.IsFalse(await GuardaReferenciasFotos.PermiteAsync(cenario.Banco, foto, CancellationToken.None));
        }
        finally { await ExecutarAsync(administrador, $"GRANT VIEW DEFINITION TO [{Usuario}]"); }
        await ExecutarAsync(administrador, "CREATE TABLE dbo.ReferenciaDesconhecida (FotoFutura uniqueidentifier)");
        try
        {
            Assert.IsFalse(await GuardaReferenciasFotos.PermiteAsync(cenario.Banco, foto, CancellationToken.None));
        }
        finally { await ExecutarAsync(administrador, "DROP TABLE dbo.ReferenciaDesconhecida"); }
        Assert.IsTrue(await GuardaReferenciasFotos.PermiteAsync(cenario.Banco, foto, CancellationToken.None));
    }

    [TestMethod]
    public async Task MigrationRepetidaPreservaSchemaEEstadoParcialNaoDesfazMigration()
    {
        var catalogo = await AmbienteIntegracao.CriarCatalogoVazioAsync();
        try
        {
            await using var conexao = new SqlConnection(catalogo);
            await conexao.OpenAsync();
            var etapas = new ManutencaoParcial(conexao);
            var saida = new StringWriter();
            Assert.AreEqual(1, await ExecucaoManutencao.ExecutarAsync(etapas, saida));
            var antes = await EscalarAsync(conexao, "SELECT COUNT(*) FROM dbo.__EFMigrationsHistory");
            Assert.AreEqual(7, Convert.ToInt32(antes));
            Assert.AreEqual(1, etapas.Migrations);
            await EtapasSql.MigrarAsync(conexao);
            Assert.AreEqual(antes, await EscalarAsync(conexao, "SELECT COUNT(*) FROM dbo.__EFMigrationsHistory"));
            StringAssert.Contains(saida.ToString(), "Migrations confirmadas.");
            StringAssert.Contains(saida.ToString(), "parcial");
        }
        finally { await AmbienteIntegracao.RemoverCatalogoAsync(catalogo); }
    }

    [TestMethod]
    public async Task PrincipalExistenteIncompativelNaoEhConvertidoOuRotacionado()
    {
        await using var conexao = new SqlConnection(_conexao);
        await conexao.OpenAsync();
        var senha = Convert.ToHexString(System.Security.Cryptography.RandomNumberGenerator.GetBytes(24));
        var erro = await Assert.ThrowsExactlyAsync<SqlException>(() =>
            EtapasSql.CriarUsuarioContidoAsync(conexao, Usuario, senha));
        Assert.AreEqual(51000, erro.Number);
        Assert.IsFalse(erro.Message.Contains(senha, StringComparison.Ordinal));
        Assert.AreEqual(0, Convert.ToInt32(await EscalarAsync(conexao,
            $"SELECT authentication_type FROM sys.database_principals WHERE name='{Usuario}'")));
    }

    [TestMethod]
    public async Task HostProductionSemSchemaRespondeHealthSemIniciarMigration()
    {
        var catalogo = await AmbienteIntegracao.CriarCatalogoVazioAsync();
        try
        {
            await using var fabrica = new FabricaApi(catalogo, AmbienteIntegracao.Chave, "Production");
            using var cliente = fabrica.CreateClient();
            Assert.AreEqual(HttpStatusCode.OK, (await cliente.GetAsync("/health")).StatusCode);
            await using var conexao = new SqlConnection(catalogo);
            await conexao.OpenAsync();
            Assert.AreEqual(0, Convert.ToInt32(await EscalarAsync(conexao, "SELECT COUNT(*) FROM sys.tables")));
        }
        finally { await AmbienteIntegracao.RemoverCatalogoAsync(catalogo); }
    }

    private static LocadoraDbContext CriarRestrito(ContextoEmpresa contexto, string? conexao)
    {
        var builder = new SqlConnectionStringBuilder(conexao) { Pooling = false, ConnectRetryCount = 0 };
        var opcoes = new DbContextOptionsBuilder<LocadoraDbContext>().UseSqlServer(builder.ConnectionString)
            .AddInterceptors(new Impersonacao(), new GuardaEscritaEmpresa(contexto)).Options;
        return new(opcoes, contexto);
    }

    private sealed class Impersonacao : DbConnectionInterceptor
    {
        public override async Task ConnectionOpenedAsync(DbConnection connection, ConnectionEndEventData eventData,
            CancellationToken cancellationToken = default)
        {
            await using var comando = connection.CreateCommand();
            comando.CommandText = $"EXECUTE AS USER = '{Usuario}'";
            await comando.ExecuteNonQueryAsync(cancellationToken);
        }
    }

    private sealed class ManutencaoParcial(SqlConnection conexao) : IEtapasManutencao
    {
        public int Migrations { get; private set; }
        public Task AbrirAsync(CancellationToken token) => Task.CompletedTask;
        public Task ValidarDestinoAsync(CancellationToken token) => Task.CompletedTask;
        public async Task MigrarAsync(CancellationToken token)
        {
            Migrations++;
            await EtapasSql.MigrarAsync(conexao, token);
        }
        public Task PrepararRuntimeAsync(CancellationToken token) => throw new InvalidOperationException("falha sintética após migrations");
        public Task ValidarRuntimeAsync(CancellationToken token) => throw new AssertFailedException("Não deve executar.");
    }

    private static async Task ExecutarAsync(SqlConnection conexao, string sql)
    {
        await using var comando = conexao.CreateCommand();
        comando.CommandText = sql;
        await comando.ExecuteNonQueryAsync();
    }

    private static async Task<object?> EscalarAsync(SqlConnection conexao, string sql)
    {
        await using var comando = conexao.CreateCommand();
        comando.CommandText = sql;
        return await comando.ExecuteScalarAsync();
    }
}
