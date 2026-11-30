using Microsoft.Data.SqlClient;

namespace Locadora.Manutencao;

public sealed record PermissaoTabela(string Tabela, bool Inserir, string[]? Leitura = null, string[]? Atualizacao = null);

public static class MatrizPermissoes
{
    // null em Leitura = SELECT da tabela; null em Atualizacao = nenhum UPDATE.
    // "*" em Atualizacao = UPDATE da entidade mutável completa.
    public static IReadOnlyList<PermissaoTabela> Tabelas { get; } = Array.AsReadOnly(new[]
    {
        new PermissaoTabela("Empresas", true, ["Id"]), // O lock real foi provado sem UPDATE.
        new PermissaoTabela("AspNetUsers", true, Atualizacao: ["*"]), // UserStore.UpdateAsync atualiza a conta inteira.
        new PermissaoTabela("SessoesAutenticacao", true, Atualizacao: ["VersaoAcesso", "RevogadaEm"]),
        new PermissaoTabela("RefreshesSessao", true, Atualizacao: ["ConsumidoEm"]),
        new PermissaoTabela("Grupos", true, Atualizacao: ["*"]),
        new PermissaoTabela("Planos", true, Atualizacao: ["*"]),
        new PermissaoTabela("Veiculos", true, Atualizacao: ["*"]),
        new PermissaoTabela("Clientes", true, Atualizacao: ["*"]),
        new PermissaoTabela("VinculosClientes", true, Atualizacao: ["*"]),
        new PermissaoTabela("Condutores", true, Atualizacao: ["*"]),
        new PermissaoTabela("TaxasServicos", true, Atualizacao: ["*"]),
        new PermissaoTabela("PrecosSeguros", true, Atualizacao: ["*"]),
        new PermissaoTabela("PrecosCombustiveis", true),
        new PermissaoTabela("Alugueis", true, Atualizacao: ["ClienteId", "CondutorId", "VeiculoId", "PlanoId",
            "RetornoPrevistoUtc", "HodometroInicial", "NumeroRevisaoAtual", "Estado", "ExcluidoEmUtc", "AlteradoEmUtc"]),
        new PermissaoTabela("RevisoesContrato", true),
        new PermissaoTabela("ItensContratados", true),
        new PermissaoTabela("DemonstrativosEstimados", true),
        new PermissaoTabela("ComponentesEstimativa", true),
        new PermissaoTabela("ComandosIdempotentes", true),
        new PermissaoTabela("DemonstrativosFinais", true),
        new PermissaoTabela("ItensDevolucao", true),
        new PermissaoTabela("ComponentesFinal", true),
        new PermissaoTabela("FotosObjetos", true, Atualizacao: ["Estado", "AlteradoEmUtc", "RemovidaEmUtc", "ExcluirAposUtc"]),
        new PermissaoTabela("TrabalhosObjetos", true, Atualizacao: ["Tipo", "Estado", "TokenPosse", "LeaseAteUtc",
            "Tentativas", "ProximoProcessamentoUtc", "CodigoFalha", "UltimaFalhaEmUtc", "EnvioConfirmadoEmUtc", "AlteradoEmUtc"]),
        new PermissaoTabela("AuditoriasAcesso", true, ["Id"]),
        new PermissaoTabela("AuditoriasCadastro", true, ["Id"]),
    });

    public static string GerarGrants(string usuario)
    {
        var principal = Identificador(usuario);
        var comandos = new List<string> { $"GRANT CONNECT TO {principal};", $"GRANT VIEW DEFINITION TO {principal};",
            $"GRANT SELECT ON OBJECT::sys.sql_expression_dependencies TO {principal};" };
        foreach (var tabela in Tabelas)
        {
            var alvo = $"OBJECT::[dbo].{Identificador(tabela.Tabela)}";
            var colunasLeitura = tabela.Leitura is null ? "" : Colunas(tabela.Leitura);
            comandos.Add($"GRANT SELECT ON {alvo}{colunasLeitura} TO {principal};");
            if (tabela.Inserir) comandos.Add($"GRANT INSERT ON {alvo} TO {principal};");
            if (tabela.Atualizacao is { } atualizacao)
                comandos.Add($"GRANT UPDATE ON {alvo}{(atualizacao.Contains("*") ? "" : Colunas(atualizacao))} TO {principal};");
        }
        // NEXT VALUE FOR no DEFAULT usa ownership chaining (mesmo dbo); nenhum grant direto na sequência.
        return string.Join(Environment.NewLine, comandos);
    }

    public static async Task AplicarAsync(SqlConnection conexao, string usuario, CancellationToken token = default)
    {
        await using var comando = conexao.CreateCommand();
        comando.CommandText = GerarGrants(usuario);
        await comando.ExecuteNonQueryAsync(token);
    }

    public static async Task ValidarAsync(SqlConnection conexao, string usuario, CancellationToken token = default)
    {
        // Inventário sob manutenção; prova efetiva sob runtime, nunca sob dbo.
        var verificacoes = new List<string>
        {
            "IF USER_NAME() <> @usuario SET @divergente=1;",
            "IF EXISTS (SELECT 1 FROM sys.database_role_members WHERE member_principal_id=USER_ID()) SET @divergente=1;",
            "IF COALESCE(HAS_PERMS_BY_NAME(DB_NAME(),'DATABASE','VIEW DEFINITION'),0)<>1 SET @divergente=1;",
            "IF COALESCE(HAS_PERMS_BY_NAME('sys.sql_expression_dependencies','OBJECT','SELECT'),0)<>1 SET @divergente=1;"
        };
        foreach (var permissao in new[] { "CONTROL", "ALTER", "CREATE TABLE", "CREATE PROCEDURE", "CREATE VIEW",
            "CREATE FUNCTION", "CREATE TYPE", "CREATE SYNONYM", "CREATE SEQUENCE", "ALTER ANY SCHEMA",
            "ALTER ANY USER", "ALTER ANY ROLE", "IMPERSONATE ANY USER", "TAKE OWNERSHIP", "EXECUTE", "CREATE SCHEMA" })
            verificacoes.Add($"IF COALESCE(HAS_PERMS_BY_NAME(DB_NAME(),'DATABASE','{permissao}'),0)<>0 SET @divergente=1;");

        await using (var inventario = conexao.CreateCommand())
        {
            // Inventariar antes de impersonar: a visibilidade do runtime não delimita
            // quais principais/objetos devem ter os direitos efetivos conferidos.
            inventario.CommandText = """
                SELECT name FROM sys.database_principals
                WHERE type IN ('S','U','G','E','X','C','K') AND principal_id<>USER_ID(@usuario);
                SELECT QUOTENAME(name) FROM sys.schemas
                WHERE name NOT IN ('sys','INFORMATION_SCHEMA');
                SELECT QUOTENAME(SCHEMA_NAME(schema_id))+N'.'+QUOTENAME(name)
                FROM sys.objects WHERE is_ms_shipped=0 AND parent_object_id=0 AND type<>'U';
                """;
            inventario.Parameters.AddWithValue("@usuario", usuario);
            await using var leitor = await inventario.ExecuteReaderAsync(token);
            while (await leitor.ReadAsync(token))
            {
                var principal = Literal(leitor.GetString(0));
                // IMPERSONATE ANY USER não implica o inverso: um grant específico
                // sobre dbo (ou outro usuário privilegiado) também permite escalada.
                foreach (var permissao in new[] { "IMPERSONATE", "ALTER", "CONTROL" })
                    verificacoes.Add($"IF COALESCE(HAS_PERMS_BY_NAME({principal},'USER','{permissao}'),0)<>0 SET @divergente=1;");
            }
            await leitor.NextResultAsync(token);
            while (await leitor.ReadAsync(token))
                AdicionarVerificacaoSemAcesso(Literal(leitor.GetString(0)), "SCHEMA");
            await leitor.NextResultAsync(token);
            while (await leitor.ReadAsync(token))
                AdicionarVerificacaoSemAcesso(Literal(leitor.GetString(0)), "OBJECT");
        }

        void AdicionarVerificacaoSemAcesso(string alvo, string classe)
        {
            // VIEW DEFINITION já é concedido no banco. Nenhum outro direito em
            // schemas/objetos fora das tabelas da matriz é necessário ao runtime.
            // fn_my_permissions inclui grants em colunas e direitos herdados:
            // uma view/procedure dbo pode contornar negações nas tabelas via
            // ownership chaining mesmo sem SELECT/EXECUTE no banco ou schema.
            verificacoes.Add($"IF EXISTS (SELECT 1 FROM sys.fn_my_permissions({alvo},'{classe}') " +
                "WHERE permission_name<>'VIEW DEFINITION') SET @divergente=1;");
        }

        var presentes = new HashSet<string>();
        await using (var inventario = conexao.CreateCommand())
        {
            inventario.CommandText = """
                SELECT SCHEMA_NAME(t.schema_id),t.name,c.name
                FROM sys.tables t JOIN sys.columns c ON c.object_id=t.object_id
                """;
            await using var leitor = await inventario.ExecuteReaderAsync(token);
            while (await leitor.ReadAsync(token))
            {
                var schema = leitor.GetString(0);
                var tabela = leitor.GetString(1);
                var coluna = leitor.GetString(2);
                var primeiraColuna = presentes.Add($"{schema}.{tabela}");
                var regra = schema == "dbo" ? Tabelas.SingleOrDefault(t => t.Tabela == tabela) : null;
                var objeto = Literal($"{schema}.{tabela}");
                foreach (var permissao in new[] { "SELECT", "UPDATE", "REFERENCES" })
                {
                    var permitido = permissao switch
                    {
                        "SELECT" => regra is not null && (regra.Leitura is null || regra.Leitura.Contains(coluna)),
                        "UPDATE" => regra?.Atualizacao is { } atualizacao && (atualizacao.Contains("*") || atualizacao.Contains(coluna)),
                        _ => false
                    };
                    verificacoes.Add($"IF COALESCE(HAS_PERMS_BY_NAME({objeto},'OBJECT','{permissao}',{Literal(coluna)},'COLUMN'),0)<>{(permitido ? 1 : 0)} SET @divergente=1;");
                }
                // INSERT/DELETE e DDL são permissões da tabela.
                foreach (var permissao in primeiraColuna
                    ? new[] { "INSERT", "DELETE", "ALTER", "CONTROL", "TAKE OWNERSHIP" } : [])
                {
                    var permitido = permissao == "INSERT" && regra?.Inserir == true;
                    verificacoes.Add($"IF COALESCE(HAS_PERMS_BY_NAME({objeto},'OBJECT','{permissao}'),0)<>{(permitido ? 1 : 0)} SET @divergente=1;");
                }
            }
        }
        if (Tabelas.Any(t => !presentes.Contains($"dbo.{t.Tabela}")))
            throw new InvalidOperationException("Schema incompleto para a matriz.");
        await using var comando = conexao.CreateCommand();
        comando.CommandText = $"""
            EXECUTE AS USER = {Literal(usuario)};
            BEGIN TRY
            DECLARE @divergente int=0;
            {string.Join(Environment.NewLine, verificacoes)}
            REVERT;
            SELECT @divergente;
            END TRY
            BEGIN CATCH
            REVERT;
            THROW;
            END CATCH;
            """;
        comando.Parameters.AddWithValue("@usuario", usuario);
        var divergente = Convert.ToInt32(await comando.ExecuteScalarAsync(token));
        if (divergente != 0)
            throw new InvalidOperationException("Permissões efetivas divergentes da matriz.");
    }

    internal static string Identificador(string valor)
        => ConfiguracaoManutencao.IdentificadorValido(valor)
            ? $"[{valor}]" : throw new InvalidOperationException("Identificador inválido.");
    private static string Colunas(string[] valores) => $" ({string.Join(",", valores.Select(Identificador))})";
    private static string Literal(string valor) => "N'" + valor.Replace("'", "''", StringComparison.Ordinal) + "'";
}
