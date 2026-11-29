import { HttpErrorResponse } from '@angular/common/http';
import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { MemoriaSessao } from '../../core/memoria-sessao';
import { VeiculoDetalheComponent } from './veiculo-detalhe.component';
import { Veiculo, VeiculosService } from './veiculos.service';
import { routes } from '../../app.routes';

describe('VeiculoDetalheComponent', () => {
  let fixture: ComponentFixture<VeiculoDetalheComponent>;
  let tela: HTMLElement;
  let parametros: BehaviorSubject<ReturnType<typeof convertToParamMap>>;
  const veiculo: Veiculo = {
    id: 'veiculo-a', placa: 'ABC1D23', marca: 'Marca sintética', modelo: 'Modelo sintético',
    cor: 'Azul', ano: 2026, combustivel: 'Alcool', capacidadeLitros: '48.125', grupoId: 'grupo-a',
  };
  const foto = { id: 'foto-a', caminho: 'https://nao-seguir.invalid/privado', mime: 'image/png' as const, tamanhoBytes: 3, largura: 1, altura: 1 };
  const api = { consultar: vi.fn(), listarGrupos: vi.fn(), lerFoto: vi.fn() };

  beforeEach(async () => {
    vi.resetAllMocks();
    api.consultar.mockResolvedValue({ dados: veiculo, etag: '"v1"' });
    api.listarGrupos.mockResolvedValue([{ id: 'grupo-a', nome: 'Compactos', planos: [] }]);
    api.lerFoto.mockResolvedValue(new Blob(['img'], { type: 'image/png' }));
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:foto-privada');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    parametros = new BehaviorSubject(convertToParamMap({ id: 'veiculo-a' }));
    await TestBed.configureTestingModule({
      imports: [VeiculoDetalheComponent],
      providers: [provideZonelessChangeDetection(), provideRouter([]),
        { provide: VeiculosService, useValue: api },
        { provide: ActivatedRoute, useValue: { paramMap: parametros.asObservable(), snapshot: { queryParamMap: convertToParamMap({}) } } }],
    }).compileComponents();
    TestBed.inject(MemoriaSessao).accessToken.set('sessao-sintetica');
  });

  afterEach(() => {
    fixture?.destroy();
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  async function criar(): Promise<void> {
    fixture = TestBed.createComponent(VeiculoDetalheComponent);
    tela = fixture.nativeElement;
    document.body.appendChild(tela);
    await fixture.whenStable();
  }

  async function clicarRetry(): Promise<void> {
    const botao = [...tela.querySelectorAll<HTMLButtonElement>('main button')].find(b => b.textContent?.trim() === 'Tentar novamente')!;
    botao.focus();
    botao.click();
    await fixture.whenStable();
  }

  it('declara rota lazy protegida e consulta campos reais somente leitura, com grupo e retorno', async () => {
    expect(routes.find(r => r.path === 'veiculos/:id')?.canActivate?.length).toBe(1);
    expect(routes.find(r => r.path === 'veiculos/:id')?.loadComponent).toBeTypeOf('function');
    await criar();
    expect(api.consultar).toHaveBeenCalledExactlyOnceWith('veiculo-a');
    for (const valor of ['ABC1D23', 'Marca sintética', 'Modelo sintético', 'Azul', '2026', 'Álcool', '48,125 litros', 'Compactos']) {
      expect(tela.querySelector('dl')?.textContent).toContain(valor);
    }
    expect(tela.querySelector('h1')?.textContent).toBe('Veículo ABC1D23');
    expect(tela.querySelector('main form, main input, main select')).toBeNull();
    expect(tela.querySelector('a.frota-voltar')?.getAttribute('href')).toBe('/veiculos');
    expect(tela.textContent).toContain('Veículo sem foto');
    expect(api.lerFoto).not.toHaveBeenCalled();
    expect(tela.querySelector('.icone-titulo')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('lê Blob autenticado pelo ID, nunca pelo caminho, e revoga ao mudar registro/destruir', async () => {
    api.consultar.mockResolvedValue({ dados: { ...veiculo, foto }, etag: '"v1"' });
    await criar();
    expect(api.lerFoto).toHaveBeenCalledExactlyOnceWith('veiculo-a');
    expect(tela.querySelector('main img')?.getAttribute('src')).toBe('blob:foto-privada');
    expect(tela.querySelector('main img')?.getAttribute('alt')).toBe('Foto do veículo ABC1D23');
    api.consultar.mockResolvedValue({ dados: { ...veiculo, id: 'veiculo-b', placa: 'XYZ9A87', foto }, etag: '"v2"' });
    parametros.next(convertToParamMap({ id: 'veiculo-b' }));
    await fixture.whenStable();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:foto-privada');
    expect(tela.querySelector('h1')?.textContent).toBe('Veículo XYZ9A87');
    const antes = vi.mocked(URL.revokeObjectURL).mock.calls.length;
    fixture.destroy();
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(antes + 1);
  });

  it('revoga imagem e dados ao encerrar sessão', async () => {
    api.consultar.mockResolvedValue({ dados: { ...veiculo, foto }, etag: '"v1"' });
    await criar();
    TestBed.inject(MemoriaSessao).limparCredenciais();
    await fixture.whenStable();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:foto-privada');
    expect(tela.querySelector('main img, dl')).toBeNull();
    expect(tela.textContent).toContain('Sessão encerrada');
  });

  it.each([404, 503])('distingue indisponibilidade de erro %s e conserva título/retorno', async status => {
    api.consultar.mockRejectedValueOnce(new HttpErrorResponse({ status }));
    await criar();
    expect(tela.textContent).toContain(status === 404 ? 'Veículo não disponível para consulta.' : 'Não foi possível confirmar');
    expect(tela.querySelector('dl')).toBeNull();
    expect(tela.querySelector('h1 .icone-titulo, .cabecalho-titulo .icone-titulo')).not.toBeNull();
    expect(tela.querySelector('a.frota-voltar')).not.toBeNull();
    if (status === 503) {
      await clicarRetry();
      expect(tela.querySelector('dl')).not.toBeNull();
      expect(document.activeElement?.id).toBe('titulo-veiculo-detalhe');
    }
  });

  it('mantém dados durante falha só de foto, repete apenas leitura e devolve foco', async () => {
    api.consultar.mockResolvedValue({ dados: { ...veiculo, foto }, etag: '"v1"' });
    api.lerFoto.mockRejectedValueOnce(new HttpErrorResponse({ status: 503 }));
    await criar();
    expect(tela.textContent).toContain('Não foi possível carregar a foto');
    expect(tela.textContent).not.toContain('Veículo sem foto');
    expect(tela.querySelector('dl')?.textContent).toContain('ABC1D23');
    await clicarRetry();
    expect(api.consultar).toHaveBeenCalledTimes(1);
    expect(api.lerFoto).toHaveBeenCalledTimes(2);
    expect(document.activeElement?.id).toBe('titulo-veiculo-detalhe');
    expect(tela.querySelector('main img')).not.toBeNull();
    tela.querySelector('main img')!.dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:foto-privada');
    expect(tela.textContent).toContain('Não foi possível carregar a foto');
  });

  it.each([new Blob([], { type: 'image/png' }), new Blob(['html'], { type: 'text/html' })])('não renderiza Blob inválido como imagem nem ausência', async blob => {
    api.consultar.mockResolvedValue({ dados: { ...veiculo, foto }, etag: '"v1"' });
    api.lerFoto.mockResolvedValue(blob);
    await criar();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
    expect(tela.textContent).toContain('Não foi possível carregar a foto');
    expect(tela.querySelector('dl')).not.toBeNull();
  });

  it('descarta resposta de registro anterior e mostra carregamento sem cadastro obsoleto', async () => {
    let resolver!: (valor: { dados: Veiculo; etag: string }) => void;
    api.consultar.mockReturnValueOnce(new Promise(resolve => { resolver = resolve; }));
    await criar();
    expect(tela.textContent).toContain('Carregando veículo');
    expect(tela.querySelector('.icone-titulo')).not.toBeNull();
    parametros.next(convertToParamMap({ id: 'veiculo-b' }));
    await fixture.whenStable();
    expect(api.consultar).toHaveBeenLastCalledWith('veiculo-b');
    await vi.waitFor(() => expect(tela.querySelector('h1')?.textContent).toBe('Veículo ABC1D23'));
    resolver({ dados: { ...veiculo, placa: 'ANTERIOR', foto }, etag: '"v1"' });
    await fixture.whenStable();
    expect(tela.querySelector('h1')?.textContent).toBe('Veículo ABC1D23');
    expect(api.lerFoto).not.toHaveBeenCalled();
  });

  it.each(['destruicao', 'sessao', 'registro'])('descarta foto tardia após %s sem criar URL', async motivo => {
    let resolver!: (valor: Blob) => void;
    api.consultar.mockResolvedValueOnce({ dados: { ...veiculo, foto }, etag: '"v1"' });
    api.lerFoto.mockReturnValueOnce(new Promise(resolve => { resolver = resolve; }));
    await criar();
    expect(tela.textContent).toContain('Carregando foto');
    if (motivo === 'destruicao') fixture.destroy();
    else if (motivo === 'sessao') TestBed.inject(MemoriaSessao).limparCredenciais();
    else parametros.next(convertToParamMap({ id: 'veiculo-b' }));
    await fixture.whenStable();
    resolver(new Blob(['img'], { type: 'image/png' }));
    await fixture.whenStable();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });
});
