import { Grupo, Pagina } from '../frota/grupos-planos.service';
import { Veiculo } from '../frota/veiculos.service';
import { ItemListaAluguel } from '../locacoes/alugueis.service';

export interface DisponibilidadeGrupo {
  id: string;
  nome: string;
  total: number;
  disponiveis: number;
  alugados: number;
  percentual: number;
}

export interface DadosPainel {
  frota: number;
  disponiveis: number;
  alugados: number;
  grupos: DisponibilidadeGrupo[];
  previstosHoje: number;
  emAtraso: number;
  primeiraPagina: Array<ItemListaAluguel & { emAtraso: boolean }>;
}

/** Não aceita uma coleção parcial como leitura completa, nem páginas sem progresso. */
export async function coletarPaginas<T extends { id: string }>(
  consultar: (pagina: number) => Promise<Pagina<T>>,
  ativa: () => boolean,
): Promise<T[]> {
  const itens = new Map<string, T>();
  let total: number | undefined;
  for (let pagina = 1; ; pagina++) {
    if (!ativa()) throw new Error('Leitura encerrada.');
    const resposta = await consultar(pagina);
    if (!ativa()) throw new Error('Leitura encerrada.');
    total ??= resposta.total;
    if (resposta.page !== pagina || resposta.pageSize !== 20 ||
      !Number.isSafeInteger(total) || total < 0 || resposta.total !== total ||
      resposta.items.length !== Math.min(20, Math.max(0, total - (pagina - 1) * 20))) {
      throw new Error('Paginação incompleta ou alterada durante a leitura.');
    }
    for (const item of resposta.items) {
      if (!item.id || itens.has(item.id)) throw new Error('Página repetida ou sem progresso.');
      itens.set(item.id, item);
    }
    if (itens.size === total) return [...itens.values()];
  }
}

const diaSp = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function comporPainel(
  grupos: Grupo[], frota: Veiculo[], disponiveis: Veiculo[],
  abertos: ItemListaAluguel[], agora: Date,
): DadosPainel {
  const porGrupo = new Map(grupos.map(grupo => [grupo.id, {
    id: grupo.id, nome: grupo.nome, total: 0, disponiveis: 0, alugados: 0, percentual: 0,
  }]));
  const porId = new Map(frota.map(veiculo => [veiculo.id, veiculo]));
  const porPlaca = new Map(frota.map(veiculo => [veiculo.placa, veiculo]));
  const livres = new Set(disponiveis.map(veiculo => veiculo.id));
  const alugados = new Set<string>();
  const inconsistente = () => { throw new Error('As leituras da frota e dos contratos não correspondem.'); };
  if (porPlaca.size !== frota.length) inconsistente();
  for (const veiculo of frota) {
    const grupo = porGrupo.get(veiculo.grupoId);
    if (!grupo) return inconsistente();
    grupo.total++;
  }
  for (const veiculo of disponiveis) {
    const atual = porId.get(veiculo.id);
    if (!atual || atual.grupoId !== veiculo.grupoId || atual.placa !== veiculo.placa) return inconsistente();
    porGrupo.get(atual.grupoId)!.disponiveis++;
  }
  let previstosHoje = 0;
  let emAtraso = 0;
  const hoje = diaSp.format(agora);
  for (const aluguel of abertos) {
    const veiculo = porPlaca.get(aluguel.veiculoPlaca);
    if (aluguel.estado !== 'EmAberto' || !veiculo || livres.has(veiculo.id) || alugados.has(veiculo.id)) {
      return inconsistente();
    }
    alugados.add(veiculo.id);
    porGrupo.get(veiculo.grupoId)!.alugados++;
    const retorno = new Date(aluguel.retornoPrevistoUtc);
    if (!Number.isFinite(retorno.getTime())) return inconsistente();
    if (diaSp.format(retorno) === hoje) previstosHoje++;
    if (retorno.getTime() < agora.getTime()) emAtraso++;
  }
  for (const grupo of porGrupo.values()) {
    if (grupo.disponiveis + grupo.alugados !== grupo.total) return inconsistente();
    grupo.percentual = grupo.total ? grupo.disponiveis / grupo.total * 100 : 0;
  }
  return {
    frota: frota.length, disponiveis: disponiveis.length, alugados: abertos.length,
    grupos: [...porGrupo.values()].filter(grupo => grupo.total > 0),
    previstosHoje, emAtraso,
    primeiraPagina: abertos.slice(0, 20).map(aluguel => ({
      ...aluguel, emAtraso: Date.parse(aluguel.retornoPrevistoUtc) < agora.getTime(),
    })),
  };
}
