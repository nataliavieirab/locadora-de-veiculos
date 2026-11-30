namespace Locadora.Manutencao;

public static class Entrada
{
    public static async Task<int> Main(string[] args)
        => await ExecutarAsync(args, Environment.GetEnvironmentVariable, Console.Out);

    public static async Task<int> ExecutarAsync(string[] args, Func<string, string?> ambiente, TextWriter saida)
    {
        try
        {
            if (args.Length != 0)
                throw new InvalidOperationException();
            var configuracao = ConfiguracaoManutencao.Ler(ambiente);
            await using var etapas = new EtapasSql(configuracao);
            return await ExecucaoManutencao.ExecutarAsync(etapas, saida);
        }
        catch (Exception)
        {
            await saida.WriteLineAsync("Configuração ou inicialização de manutenção inválida; valores privados omitidos.");
            return 1;
        }
    }
}
