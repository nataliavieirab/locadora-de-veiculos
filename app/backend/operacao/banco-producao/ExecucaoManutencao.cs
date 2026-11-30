using Microsoft.Data.SqlClient;

namespace Locadora.Manutencao;

public interface IEtapasManutencao
{
    Task AbrirAsync(CancellationToken token);
    Task ValidarDestinoAsync(CancellationToken token);
    Task MigrarAsync(CancellationToken token);
    Task PrepararRuntimeAsync(CancellationToken token);
    Task ValidarRuntimeAsync(CancellationToken token);
}

public sealed class AberturaIndisponivelException(int numeroSql) : Exception
{
    public int NumeroSql { get; } = numeroSql;

    public static bool PodeRepetir(int numeroSql) => numeroSql is 40613 or -2;
}

public static class ExecucaoManutencao
{
    public static async Task<int> ExecutarAsync(IEtapasManutencao etapas, TextWriter saida,
        Func<TimeSpan, CancellationToken, Task>? esperar = null, CancellationToken token = default)
    {
        esperar ??= Task.Delay;
        var fase = "abertura";
        try
        {
            for (var tentativa = 0; ; tentativa++)
            {
                token.ThrowIfCancellationRequested();
                try { await etapas.AbrirAsync(token); break; }
                catch (AberturaIndisponivelException erro) when (tentativa < 2 && !token.IsCancellationRequested)
                {
                    var segundos = 15 * (tentativa + 1);
                    await saida.WriteLineAsync($"Abertura SQL: código {erro.NumeroSql}; nova tentativa em {segundos} s.");
                    await esperar(TimeSpan.FromSeconds(segundos), token);
                }
            }
            fase = "validação do destino";
            await etapas.ValidarDestinoAsync(token);
            fase = "migrations iniciadas";
            await etapas.MigrarAsync(token);
            await saida.WriteLineAsync("Migrations confirmadas.");
            fase = "preparação do runtime";
            await etapas.PrepararRuntimeAsync(token);
            fase = "validação do runtime";
            await etapas.ValidarRuntimeAsync(token);
            await saida.WriteLineAsync("Manutenção e validação concluídas.");
            return 0;
        }
        catch (Exception erro)
        {
            // Nunca registrar mensagens do driver, dados da exceção ou detalhes da conexão.
            int? numeroSql = erro switch
            {
                SqlException sql => sql.Number,
                AberturaIndisponivelException abertura => abertura.NumeroSql,
                _ => null
            };
            await saida.WriteLineAsync($"Falha sanitizada na fase: {fase}. " +
                (numeroSql is int numero ? $"Código SQL: {numero}. " : "") +
                "Estado pode ser parcial; conferir schema e permissões antes de nova execução. Sem downgrade ou replay automático.");
            return 1;
        }
    }
}
