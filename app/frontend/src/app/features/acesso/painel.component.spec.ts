import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { MemoriaSessao } from '../../core/memoria-sessao';
import { SessaoService } from '../../core/sessao.service';
import { Grupo, GruposPlanosService, Pagina } from '../frota/grupos-planos.service';
import { Veiculo, VeiculosService } from '../frota/veiculos.service';
import { AlugueisService, ItemListaAluguel } from '../locacoes/alugueis.service';
import { coletarPaginas, comporPainel } from './painel-dados';
import { PainelComponent } from './painel.component';

const agora = new Date('2026-11-29T02:30:00Z'); // Ainda dia 28 em São Paulo.
const grupo = (id = 'g1'): Grupo => ({ id, nome: `Grupo ${id}`, planos: [] });
const veiculo = (id = 'v1', grupoId = 'g1'): Veiculo => ({
  id, grupoId, placa: `PLACA${id}`, marca: 'Marca sintética', modelo: 'Modelo sintético',
  cor: 'Azul', combustivel: 'Gasolina', capacidadeLitros: '50.000', ano: 2026,
});
const aluguel = (id = 'a1', v = veiculo(), retorno = '2026-11-29T02:00:00Z'): ItemListaAluguel => ({
  id, estado: 'EmAberto', revisao: 1, condutorNome: `Condutor ${id}`, condutorCpfResumo: '***',
  veiculoPlaca: v.placa, planoModalidade: 'Diario', saidaUtc: '2026-11-27T12:00:00Z',
  retornoPrevistoUtc: retorno, totalConhecido: '1234567890123.456789',
});
const pagina = <T>(items: T[], page = 1): Pagina<T> => ({
  items: items.slice((page - 1) * 20, page * 20), page, pageSize: 20, total: items.length,
});

describe('PainelComponent — F6-VG-01–04', () => {
  let fixture: ComponentFixture<PainelComponent>;
  let grupos: Grupo[];
  let frota: Veiculo[];
  let disponiveis: Veiculo[];
  let abertos: ItemListaAluguel[];
  let listarGrupos: ReturnType<typeof vi.fn>;
  let listarVeiculos: ReturnType<typeof vi.fn>;
  let listarAlugueis: ReturnType<typeof vi.fn>;
  let consultarSessao: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    grupos = [grupo()];
    frota = [veiculo('v1'), veiculo('v2')];
    disponiveis = [frota[1]];
    abertos = [aluguel('a1', frota[0])];
    listarGrupos = vi.fn(async (page = 1) => pagina(grupos, page));
    listarVeiculos = vi.fn(async (page = 1, _grupoId = '', somenteDisponiveis = false) =>
      pagina(somenteDisponiveis ? disponiveis : frota, page));
    listarAlugueis = vi.fn(async (page = 1) => pagina(abertos, page));
    consultarSessao = vi.fn(async () => undefined);
    await TestBed.configureTestingModule({
      imports: [PainelComponent],
      providers: [
        provideZonelessChangeDetection(), provideRouter([]),
        { provide: SessaoService, useFactory: () => ({
          memoria: TestBed.inject(MemoriaSessao), consultar: consultarSessao, sair: vi.fn(),
        }) },
        { provide: GruposPlanosService, useValue: { listarGrupos } },
        { provide: VeiculosService, useValue: { listar: listarVeiculos } },
        { provide: AlugueisService, useValue: { listar: listarAlugueis } },
      ],
    }).compileComponents();
    vi.spyOn(Date, 'now').mockReturnValue(agora.getTime());
  });

  afterEach(() => {
    fixture?.destroy();
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  function iniciar() {
    fixture = TestBed.createComponent(PainelComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }
  async function pronto() {
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('[role="status"]')).toBeNull();
    });
  }

  it('exibe totais reais, barras coerentes, dados históricos e estimativa sem reduzir precisão antes de formatar', async () => {
    const el = iniciar();
    await pronto();
    expect([...el.querySelectorAll('.numero')].map(n => n.textContent?.trim())).toEqual(['1', '1', '2']);
    expect(listarVeiculos).toHaveBeenCalledWith(1, '', true);
    expect(listarAlugueis).toHaveBeenCalledWith(1, 20, { estado: 'EmAberto' });
    expect(el.querySelector('.preenchimento')?.getAttribute('style')).toContain('50%');
    expect(el.querySelector('.grupo-contagem')?.textContent).toContain('1 de 2 disponíveis');
    expect(el.querySelector('.grupo-contagem')?.textContent).toContain('1 alugados');
    const linha = el.querySelector('tbody tr')!;
    expect(linha.textContent).toContain('PLACAv1');
    expect(linha.textContent).toContain('Condutor a1');
    expect(linha.textContent).toContain('Diário');
    expect(linha.textContent).toContain('28/11/2026 · 23:00');
    expect(linha.textContent).toContain('1.234.567.890.123,46');
    expect(linha.textContent).toContain('Valor não final');
    expect(el.querySelector('time[datetime="2026-11-29T02:00:00Z"]')).not.toBeNull();
    expect(el.querySelector('caption')?.textContent).toContain('estimativas, valores não finais');
    expect(el.textContent).not.toContain('***');
    expect(el.querySelector('h1')?.previousElementSibling?.getAttribute('aria-hidden')).toBe('true');
  });

  it('percorre todas as páginas dos quatro conjuntos, mantendo só a primeira página da tabela na ordem da API', async () => {
    grupos = Array.from({ length: 21 }, (_, i) => grupo(`g${i}`));
    frota = grupos.flatMap(g => [veiculo(`${g.id}a`, g.id), veiculo(`${g.id}b`, g.id)]);
    disponiveis = frota.filter((_, i) => i % 2);
    abertos = frota.filter((_, i) => !(i % 2)).map((v, i) => aluguel(`a${i}`, v));
    const el = iniciar();
    await pronto();
    expect([...el.querySelectorAll('.numero')].map(n => n.textContent?.trim())).toEqual(['21', '21', '42']);
    expect(listarGrupos).toHaveBeenCalledTimes(2);
    expect(listarVeiculos).toHaveBeenCalledTimes(5);
    expect(listarAlugueis).toHaveBeenCalledTimes(2);
    expect(el.querySelectorAll('.preenchimento').length).toBe(21);
    expect(el.querySelectorAll('tbody tr').length).toBe(20);
    expect(el.querySelector('tbody tr')?.textContent).toContain('Condutor a0');
    expect(el.querySelector('tbody tr:last-child')?.textContent).toContain('Condutor a19');
    expect(el.querySelector('.locacoes-rodape')?.textContent).toContain('Exibindo 20 de 21 em aberto');
    expect(el.querySelector('main input, main select')).toBeNull();
  });

  it('mantém carregamento até a última página sem publicar totais parciais', async () => {
    let concluir!: (resposta: Pagina<ItemListaAluguel>) => void;
    abertos = Array.from({ length: 21 }, (_, i) => aluguel(`a${i}`, veiculo(`v${i}`)));
    frota = abertos.map((_, i) => veiculo(`v${i}`));
    disponiveis = [];
    listarAlugueis.mockImplementation((page: number) => page === 1
      ? Promise.resolve(pagina(abertos, 1))
      : new Promise<Pagina<ItemListaAluguel>>(resolve => { concluir = resolve; }));
    const el = iniciar();
    await vi.waitFor(() => expect(concluir).toBeDefined());
    fixture.detectChanges();
    expect(el.querySelector('[role="status"]')?.textContent).toContain('Carregando');
    expect(el.querySelector('.numero')).toBeNull();
    expect(el.querySelector('.icone-titulo')).not.toBeNull();
    concluir(pagina(abertos, 2));
    await pronto();
    expect(el.querySelector('.retornos-numero')).not.toBeNull();
  });

  it('distingue frota zero de carregamento e ausência de contratos', async () => {
    grupos = [grupo()]; frota = []; disponiveis = []; abertos = [];
    const el = iniciar();
    await pronto();
    expect([...el.querySelectorAll('.numero')].map(n => n.textContent?.trim())).toEqual(['0', '0', '0']);
    expect(el.textContent).toContain('Nenhum grupo com veículos.');
    expect(el.textContent).toContain('Nenhuma locação em aberto.');
    expect(el.querySelector('.retornos-numero')?.textContent).toBe('00');
    expect(el.querySelector('.atrasos')?.textContent).toContain('0 com retorno em atraso');
    expect(el.querySelector('[role="alert"]')).toBeNull();
    expect(el.querySelector('.preenchimento')).toBeNull();
    expect(el.textContent).not.toMatch(/NaN|Infinity/);
  });

  it('mostra disponibilidade completa quando não há contratos, sem inventar grupos ou linhas', async () => {
    disponiveis = frota; abertos = [];
    const el = iniciar();
    await pronto();
    expect(el.querySelector('.preenchimento')?.getAttribute('style')).toContain('100%');
    expect(el.querySelector('table')).toBeNull();
    expect(el.querySelector('a[href="/alugueis/nova"]')).not.toBeNull();
  });

  it('invalida falha na página posterior e permite nova tentativa com foco no título persistente', async () => {
    frota = Array.from({ length: 21 }, (_, i) => veiculo(`v${i}`));
    disponiveis = frota; abertos = [];
    listarVeiculos.mockImplementation(async (page: number, _grupo: string, somenteDisponiveis: boolean) => {
      if (page === 2) throw new Error('Falha sintética sem dados de servidor');
      return pagina(somenteDisponiveis ? disponiveis : frota, page);
    });
    const el = iniciar();
    await pronto();
    expect(el.querySelector('[role="alert"]')?.textContent).toContain('Não foi possível concluir');
    expect(el.querySelector('.numero, table, .preenchimento')).toBeNull();
    expect(el.querySelector('.icone-titulo')).not.toBeNull();
    listarVeiculos.mockImplementation(async (page: number) => pagina(frota, page));
    const repetir = el.querySelector('main button') as HTMLButtonElement;
    repetir.focus(); repetir.click();
    expect(document.activeElement).toBe(el.querySelector('h1'));
    await pronto();
    expect(el.querySelector('[role="alert"]')).toBeNull();
    expect(el.querySelector('.numero')?.textContent).toBe('21');
  });

  it('expõe inconsistência de associação sem consultar detalhe por linha nem corrigir dados ficticiamente', async () => {
    abertos = [aluguel('a1', veiculo('inexistente'))];
    const el = iniciar();
    await pronto();
    expect(el.querySelector('[role="alert"]')).not.toBeNull();
    expect(el.querySelector('.numero, table')).toBeNull();
    expect(listarAlugueis).toHaveBeenCalledTimes(1);
  });

  it('mantém destinos reais e região de tabela nomeada/focável, sem ação de devolução por linha', async () => {
    const el = iniciar();
    await pronto();
    expect(el.querySelector('main a[href="/alugueis?estado=EmAberto"]')?.textContent).toContain('Registrar devolução');
    expect(el.querySelector('a[href="/alugueis/nova"]')?.textContent).toContain('Nova locação');
    expect(el.querySelector('.locacoes a[href="/alugueis"]')?.textContent).toContain('Ver todas');
    const tabela = el.querySelector('[role="region"][aria-label="Locações em aberto"]') as HTMLElement;
    expect(tabela.tabIndex).toBe(0);
    tabela.focus();
    expect(document.activeElement).toBe(tabela);
    expect(el.querySelector('tbody a, tbody button')).toBeNull();
  });

  it('descarta resposta após destruição e não continua paginação ou altera a tela', async () => {
    let concluir!: (resposta: Pagina<Grupo>) => void;
    listarGrupos.mockImplementation(() => new Promise<Pagina<Grupo>>(resolve => { concluir = resolve; }));
    iniciar();
    await vi.waitFor(() => expect(concluir).toBeDefined());
    fixture.destroy();
    concluir(pagina(Array.from({ length: 21 }, (_, i) => grupo(`g${i}`)), 1));
    await Promise.resolve(); await Promise.resolve();
    expect(listarGrupos).toHaveBeenCalledTimes(1);
    expect(fixture.componentInstance['dados']()).toBeNull();
  });

  it('preserva a validação de sessão antes das leituras e redireciona falha sem carregar dados', async () => {
    consultarSessao.mockRejectedValue(new Error('Sessão inválida'));
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    TestBed.inject(MemoriaSessao).username.set('Conta sintética');
    iniciar();
    await vi.waitFor(() => expect(navegar).toHaveBeenCalledWith('/entrar'));
    expect(TestBed.inject(MemoriaSessao).username()).toBeNull();
    expect(listarGrupos).not.toHaveBeenCalled();
  });
});

describe('Composição e paginação do painel', () => {
  it('usa dia civil de São Paulo, instantes estritos e contagens independentes inclusive em páginas posteriores', () => {
    const retornos = ['2026-11-29T02:00:00Z', agora.toISOString(), '2026-11-29T02:59:59Z',
      '2026-11-29T03:00:00Z', '2026-11-28T02:59:59Z'];
    const frota = retornos.map((_, i) => veiculo(`v${i}`));
    const dados = comporPainel([grupo()], frota, [], retornos.map((r, i) => aluguel(`a${i}`, frota[i], r)), agora);
    expect(dados.previstosHoje).toBe(3);
    expect(dados.emAtraso).toBe(2);
    expect(dados.primeiraPagina.map(a => a.emAtraso)).toEqual([true, false, false, false, true]);
    expect(dados.grupos[0]).toMatchObject({ disponiveis: 0, alugados: 5, total: 5, percentual: 0 });
  });

  it('não usa AtrasoPendente nem offset fixo: dia histórico com horário de verão em São Paulo', () => {
    const a = { ...aluguel(), retornoPrevistoUtc: '2018-11-05T02:15:00Z', atrasoPendente: false };
    const dados = comporPainel([grupo()], [veiculo()], [], [a], new Date('2018-11-05T03:30:00Z'));
    expect(dados.previstosHoje).toBe(1);
    expect(dados.emAtraso).toBe(1);
  });

  it.each(['vazia', 'repetida', 'total alterado', 'número de página errado'])('rejeita página posterior %s sem laço ou acumulado parcial', async (caso) => {
    const itens = Array.from({ length: 21 }, (_, i) => grupo(`g${i}`));
    const consultar = vi.fn(async (page: number) => {
      if (page === 1) return pagina(itens, 1);
      const resposta = pagina(itens, 2);
      if (caso === 'vazia') resposta.items = [];
      if (caso === 'repetida') resposta.items = [itens[0]];
      if (caso === 'total alterado') resposta.total = 22;
      if (caso === 'número de página errado') resposta.page = 1;
      return resposta;
    });
    await expect(coletarPaginas(consultar, () => true)).rejects.toThrow();
    expect(consultar).toHaveBeenCalledTimes(2);
  });

  it('rejeita disponível e alugado simultâneos, grupo ausente e contrato com retorno inválido', () => {
    expect(() => comporPainel([grupo()], [veiculo()], [veiculo()], [aluguel()], agora)).toThrow();
    expect(() => comporPainel([], [veiculo()], [veiculo()], [], agora)).toThrow();
    expect(() => comporPainel([grupo()], [veiculo()], [], [aluguel('a1', veiculo(), 'inválido')], agora)).toThrow();
  });
});
