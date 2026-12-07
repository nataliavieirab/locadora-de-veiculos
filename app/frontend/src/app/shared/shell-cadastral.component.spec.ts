import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { MemoriaSessao } from '../core/memoria-sessao';
import { SessaoService } from '../core/sessao.service';
import { ShellCadastralComponent } from './shell-cadastral.component';

describe('ShellCadastralComponent', () => {
  let fixture: ComponentFixture<ShellCadastralComponent>;
  let tela: HTMLElement;
  let memoria: MemoriaSessao;
  let http: HttpTestingController;
  const larguraOriginal = window.innerWidth;
  const sair = vi.fn();
  const botao = (nome: string) => tela.querySelector<HTMLButtonElement>(`button[aria-label="${nome}"]`)!;
  const estabilizar = async () => { fixture.detectChanges(); await fixture.whenStable(); };
  const largura = async (valor: number) => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: valor });
    window.dispatchEvent(new Event('resize'));
    await estabilizar();
  };
  const tecla = (alvo: HTMLElement, key: string, shiftKey = false) =>
    alvo.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true }));

  beforeEach(async () => {
    vi.resetAllMocks();
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1440 });
    await TestBed.configureTestingModule({
      imports: [ShellCadastralComponent],
      providers: [
        provideZonelessChangeDetection(), provideRouter([]),
        provideHttpClient(), provideHttpClientTesting(),
        { provide: SessaoService, useValue: { sair } },
      ],
    }).compileComponents();
    memoria = TestBed.inject(MemoriaSessao);
    memoria.username.set('ana.silva');
    memoria.accessToken.set('credencial-sintetica');
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ShellCadastralComponent);
    fixture.componentRef.setInput('conteudoId', 'conteudo-teste');
    tela = fixture.nativeElement;
    document.body.appendChild(tela);
    await estabilizar();
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
    http.verify();
    document.body.replaceChildren();
    document.body.style.overflow = '';
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: larguraOriginal });
    vi.restoreAllMocks();
  });

  it('oferece destinos reais com queries, nomes e salto para conteúdo sem GET de data/identidade', () => {
    expect(tela.querySelector('a')?.getAttribute('href')).toBe('#conteudo-teste');
    expect(tela.querySelector('nav')?.getAttribute('aria-label')).toBe('Navegação cadastral');
    const destinos = [...tela.querySelectorAll('nav a')].map(item => item.getAttribute('href'));
    expect(destinos).toEqual(['/painel', '/alugueis', '/alugueis?estado=EmAberto', '/alugueis?estado=Concluido',
      '/veiculos', '/grupos-planos?aba=grupos', '/clientes?aba=clientes',
      '/clientes?aba=condutores', '/grupos-planos?aba=planos', '/precos-servicos?aba=taxas',
      '/precos-servicos?aba=seguros', '/precos-servicos?aba=combustiveis']);
    expect(tela.querySelector('header .alternador')).not.toBeNull();
    expect(tela.querySelectorAll('.breadcrumb')).toHaveLength(1);
    expect(tela.querySelector('header .contexto-destino')?.textContent).toBe('Visão geral');
    http.expectNone(() => true);
  });

  it.each([1440, 768, 767, 390, 320])('mantém marca vetorial sem ação/foco em %i px', async (valor) => {
    await largura(valor);
    if (valor < 768) { botao('Abrir menu').click(); await estabilizar(); }
    const logo = tela.querySelector<HTMLElement>('.sidebar [role="img"]')!;
    expect(logo.getAttribute('aria-label')).toBe('Vértice — Gestão de locadoras');
    expect(logo.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 32 34');
    expect(logo.tabIndex).toBe(-1);
    expect(logo.closest('a,button')).toBeNull();
    expect(logo.textContent?.trim()).toBe(valor >= 1280 || valor < 768 ? 'vértice.' : '');
  });

  it('aplica padrões por faixa e mantém escolha manual entre rotas sem recriar botão ou apagar estado', async () => {
    const alternador = botao('Recolher navegação');
    alternador.focus();
    alternador.click();
    await estabilizar();
    expect(tela.querySelector('.shell')?.classList.contains('compacta')).toBe(true);
    expect(botao('Expandir navegação')).toBe(alternador);
    expect(document.activeElement).toBe(alternador);
    await largura(1280);
    expect(memoria.navegacaoExpandida()).toBe(false);
    fixture.destroy();
    fixture = TestBed.createComponent(ShellCadastralComponent);
    fixture.componentRef.setInput('conteudoId', 'outra-rota');
    tela = fixture.nativeElement;
    document.body.appendChild(tela);
    await estabilizar();
    expect(botao('Expandir navegação').getAttribute('aria-expanded')).toBe('false');
    memoria.navegacaoExpandida.set(null);
    await largura(1279);
    expect(botao('Expandir navegação').getAttribute('aria-expanded')).toBe('false');
    await largura(1280);
    expect(botao('Recolher navegação').getAttribute('aria-expanded')).toBe('true');
  });

  it('mantém tooltip no trilho por foco, fora da rolagem e dispensável por Escape', async () => {
    await largura(1024);
    const link = tela.querySelector<HTMLElement>('a[href="/veiculos"]')!;
    link.focus();
    await estabilizar();
    expect(tela.querySelector('[role="tooltip"]')?.textContent).toBe('Veículos');
    expect(tela.querySelector('nav [role="tooltip"]')).toBeNull();
    tecla(link, 'Escape');
    await estabilizar();
    expect(tela.querySelector('[role="tooltip"]')).toBeNull();
    expect(document.activeElement).toBe(link);
  });

  it('permite atravessar do trilho à dica e voltar sem ocultá-la', async () => {
    await largura(1024);
    const link = tela.querySelector<HTMLElement>('a[href="/veiculos"]')!;
    link.dispatchEvent(new MouseEvent('mouseenter'));
    await estabilizar();
    const dica = tela.querySelector<HTMLElement>('[role="tooltip"]')!;
    link.dispatchEvent(new MouseEvent('mouseleave', { relatedTarget: dica }));
    await estabilizar();
    expect(tela.querySelector('[role="tooltip"]')).toBe(dica);
    dica.dispatchEvent(new MouseEvent('mouseleave', { relatedTarget: link }));
    await estabilizar();
    expect(tela.querySelector('[role="tooltip"]')).toBe(dica);
    link.dispatchEvent(new MouseEvent('mouseleave', { relatedTarget: document.body }));
    await estabilizar();
    expect(tela.querySelector('[role="tooltip"]')).toBeNull();
    expect(link.hasAttribute('aria-describedby')).toBe(false);
  });

  it('abre drawer com foco, contém Tab/Shift+Tab e fecha por Escape/backdrop/destino limpando bloqueios', async () => {
    await largura(390);
    const abrir = botao('Abrir menu');
    abrir.click();
    await estabilizar();
    const fechar = botao('Fechar menu');
    expect(document.activeElement).toBe(fechar);
    expect(tela.querySelector('aside')?.getAttribute('role')).toBe('dialog');
    expect(tela.querySelector('aside')?.getAttribute('aria-modal')).toBe('true');
    expect(tela.querySelector('.corpo')?.hasAttribute('inert')).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');
    tecla(fechar, 'Tab', true);
    expect(document.activeElement).toBe(botao('Configurações'));
    tecla(botao('Configurações'), 'Tab');
    expect(document.activeElement).toBe(fechar);
    tecla(fechar, 'Escape');
    await estabilizar();
    expect(document.activeElement).toBe(abrir);
    expect(document.body.style.overflow).toBe('');
    expect(tela.querySelector('.corpo')?.hasAttribute('inert')).toBe(false);
    abrir.click(); await estabilizar();
    tela.querySelector<HTMLElement>('.backdrop')!.click(); await estabilizar();
    expect(document.activeElement).toBe(abrir);
    abrir.click(); await estabilizar();
    // O handler fecha antes da navegação; não se exige uma rota fictícia no teste.
    tela.querySelector<HTMLElement>('a[href="/painel"]')!.dispatchEvent(new MouseEvent('click', { bubbles: true, ctrlKey: true }));
    await estabilizar();
    expect(tela.querySelector('aside')?.hasAttribute('hidden')).toBe(true);
  });

  it('limpa modal ao cruzar breakpoint e mantém continuidade de foco e preferência desktop', async () => {
    botao('Recolher navegação').click(); await estabilizar();
    botao('Expandir navegação').focus();
    await largura(767);
    expect(document.activeElement).toBe(botao('Abrir menu'));
    botao('Abrir menu').click(); await estabilizar();
    await largura(768);
    expect(document.activeElement).toBe(botao('Expandir navegação'));
    expect(document.body.style.overflow).toBe('');
    expect(tela.querySelector('.corpo')?.hasAttribute('inert')).toBe(false);
    expect(tela.querySelector('.backdrop')?.hasAttribute('hidden')).toBe(true);
    expect(memoria.navegacaoExpandida()).toBe(false);
  });

  it.each([1440, 1024, 390])('opera Configurações por teclado em %i px e não mantém conta simultânea', async (valor) => {
    await largura(valor);
    if (valor < 768) { botao('Abrir menu').click(); await estabilizar(); }
    const config = botao('Configurações');
    config.focus();
    tecla(config, 'ArrowDown');
    await estabilizar();
    expect(config.getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement?.textContent?.trim()).toBe('Seguros');
    tecla(document.activeElement as HTMLElement, 'Escape');
    await estabilizar();
    expect(document.activeElement).toBe(config);
    expect(config.getAttribute('aria-expanded')).toBe('false');
    if (valor < 768) { tecla(config, 'Escape'); await estabilizar(); }
    botao('ana.silva, Administrador').click(); await estabilizar();
    expect(config.getAttribute('aria-expanded')).toBe('false');
    expect(botao('ana.silva, Administrador').getAttribute('aria-expanded')).toBe('true');
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await estabilizar();
    expect(botao('ana.silva, Administrador').getAttribute('aria-expanded')).toBe('false');
  });

  it('deriva iniciais da sessão, opera disclosure por seta/Escape/saída de foco e descarta identidade', async () => {
    expect(tela.querySelector('.avatar')?.textContent).toBe('AS');
    const conta = botao('ana.silva, Administrador');
    tecla(conta, 'ArrowDown'); await estabilizar();
    expect(document.activeElement?.textContent?.trim()).toBe('Sair da conta');
    tecla(document.activeElement as HTMLElement, 'Escape'); await estabilizar();
    expect(document.activeElement).toBe(conta);
    expect(conta.getAttribute('aria-expanded')).toBe('false');
    conta.click(); await estabilizar();
    botao('Recolher navegação').focus(); await estabilizar();
    expect(conta.getAttribute('aria-expanded')).toBe('false');
    memoria.username.set('natalia'); await estabilizar();
    expect(tela.querySelector('.avatar')?.textContent).toBe('NA');
    memoria.limparCredenciais(); await estabilizar();
    expect(tela.querySelector('.avatar')?.textContent).toBe('');
    expect(tela.textContent).not.toContain('natalia');
  });

  it('mantém o nome completo da conta e o destino contextual no header', async () => {
    const username = 'administracao'.repeat(16);
    memoria.username.set(username);
    fixture.componentRef.setInput('destino', 'Cadastros / Veículos / FIC1A01');
    await estabilizar();
    expect(tela.querySelector('header .contexto-destino')?.textContent).toBe('Cadastros / Veículos / FIC1A01');
    const conta = botao(`${username}, Administrador`);
    conta.click();
    await estabilizar();
    expect(tela.querySelector('#conta-dropdown strong')?.textContent).toBe(username);
    expect(tela.querySelector('#conta-dropdown p')?.textContent).toBe('Administrador');
  });

  it('mantém seleção única por contexto/query, inclusive Vínculos no contexto de Clientes', async () => {
    for (const [url, contexto, destino] of [
      ['/alugueis', null, 'Locações'],
      ['/alugueis?estado=EmAberto', null, 'Devoluções'],
      ['/alugueis?estado=Concluido', null, 'Histórico'],
      ['/alugueis?estado=invalido', null, 'Locações'],
      ['/grupos-planos?aba=planos', 'planos', 'Planos'],
      ['/clientes', 'vinculos', 'Clientes'],
      ['/clientes?aba=condutores', 'condutores', 'Condutores'],
      ['/precos-servicos?aba=seguros', 'seguros', 'Seguros'],
      ['/precos-servicos?aba=combustiveis', 'combustiveis', 'Combustíveis'],
      ['/alugueis/contrato/devolucao', null, 'Locações'],
    ] as const) {
      fixture.componentRef.setInput('contexto', contexto);
      fixture.componentInstance['url'].set(url);
      await estabilizar();
      const selecionados = tela.querySelectorAll('nav [aria-current="page"]');
      expect(selecionados).toHaveLength(1);
      expect(selecionados[0].textContent?.trim()).toBe(destino);
      expect(botao('Configurações').hasAttribute('aria-current')).toBe(false);
    }
  });

  it('usa dia civil de São Paulo com datetime coerente e leitura extensa única', async () => {
    fixture.destroy();
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-11-29T01:30:00Z'));
    window.dispatchEvent(new Event('resize'));
    // Uma nova instância representa a abertura da rota nesse instante.
    fixture = TestBed.createComponent(ShellCadastralComponent);
    fixture.componentRef.setInput('conteudoId', 'conteudo-teste');
    tela = fixture.nativeElement;
    fixture.detectChanges();
    expect(tela.querySelector('time')?.getAttribute('datetime')).toBe('2026-11-28');
    expect(tela.querySelector('.data-extensa')?.textContent).toContain('sábado');
    expect(tela.querySelector('.data-extensa')?.textContent).toContain('28 de novembro de 2026');
    expect(tela.querySelector('.data-curta')?.getAttribute('aria-hidden')).toBe('true');
    http.expectNone(() => true);
  });

  it('atualiza o dia sem navegar e ao retornar à aba, descartando relógio e listeners', () => {
    fixture.destroy();
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-08T02:59:59.500Z'));
    fixture = TestBed.createComponent(ShellCadastralComponent);
    fixture.componentRef.setInput('conteudoId', 'conteudo-teste');
    tela = fixture.nativeElement;
    document.body.appendChild(tela);
    fixture.detectChanges();
    const alternador = botao('Recolher navegação');
    alternador.focus();
    expect(tela.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-07');
    vi.advanceTimersByTime(500);
    fixture.detectChanges();
    expect(tela.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-08');
    expect(document.activeElement).toBe(alternador);
    expect(botao('Recolher navegação')).toBe(alternador);

    vi.setSystemTime(new Date('2026-12-10T12:00:00Z'));
    document.dispatchEvent(new Event('visibilitychange'));
    fixture.detectChanges();
    expect(tela.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-10');
    vi.setSystemTime(new Date('2026-12-11T12:00:00Z'));
    window.dispatchEvent(new Event('focus'));
    fixture.detectChanges();
    expect(tela.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-11');
    http.expectNone(() => true);

    const cancelar = vi.spyOn(window, 'clearTimeout');
    const removerJanela = vi.spyOn(window, 'removeEventListener');
    const removerDocumento = vi.spyOn(document, 'removeEventListener');
    fixture.destroy();
    expect(cancelar).toHaveBeenCalled();
    expect(removerJanela).toHaveBeenCalledWith('focus', expect.any(Function));
    expect(removerDocumento).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
  });

  it('bloqueia logout antes do serviço preservando memória; liberação exige nova ação explícita', async () => {
    let liberada = false;
    fixture.componentRef.setInput('podeEncerrarSessao', () => liberada);
    botao('ana.silva, Administrador').click(); await estabilizar();
    const botaoSair = tela.querySelector<HTMLButtonElement>('.sair')!;
    botaoSair.click(); await estabilizar();
    expect(sair).not.toHaveBeenCalled();
    expect(memoria.accessToken()).toBe('credencial-sintetica');
    expect(memoria.username()).toBe('ana.silva');
    expect(tela.querySelector('[role="alert"]')?.textContent).toContain('bloqueada');
    liberada = true;
    await estabilizar();
    expect(sair).not.toHaveBeenCalled();
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    sair.mockImplementation(async () => memoria.limparCredenciais());
    botaoSair.click(); await estabilizar();
    expect(sair).toHaveBeenCalledOnce();
    expect(navegar).toHaveBeenCalledWith('/entrar');
    expect(memoria.username()).toBeNull();
  });

  it('fecha sobreposições quando um diálogo de negócio abre sem roubar seu foco ou fechá-lo', async () => {
    botao('ana.silva, Administrador').click(); await estabilizar();
    const dialogo = document.createElement('dialog');
    const campo = document.createElement('input');
    dialogo.appendChild(campo);
    tela.querySelector('.corpo')!.appendChild(dialogo);
    dialogo.setAttribute('open', '');
    campo.focus();
    await estabilizar();
    expect(botao('ana.silva, Administrador').getAttribute('aria-expanded')).toBe('false');
    expect(dialogo.open).toBe(true);
    expect(document.activeElement).toBe(campo);
    expect(document.body.style.overflow).toBe('');
  });
});
