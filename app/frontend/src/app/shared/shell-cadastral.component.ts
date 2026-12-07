import { Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LucideDynamicIcon, LucideLayoutGrid, LucideRotateCcw, LucideHistory, LucideCarFront, LucideLayers, LucideUsers, LucideContactRound, LucideFileText, LucideSettings, LucideChevronDown, LucideMenu, LucideX, LucideLogOut } from '@lucide/angular';
import { MemoriaSessao } from '../core/memoria-sessao';
import { SessaoService } from '../core/sessao.service';
import { AlternadorTemaComponent } from './alternador-tema.component';
import { MarcaVerticeComponent } from './marca-vertice.component';

@Component({
  selector: 'app-shell-cadastral',
  imports: [RouterLink, LucideDynamicIcon, AlternadorTemaComponent, MarcaVerticeComponent],
  templateUrl: './shell-cadastral.component.html',
  host: {
    '(document:keydown)': 'tecla($event)',
    '(document:pointerdown)': 'cliqueExterno($event)',
    '(document:focusin)': 'mudouFoco($event)',
    '(window:resize)': 'redimensionar()',
    '(window:scroll)': 'ocultarDica()',
  },
})
export class ShellCadastralComponent {
  readonly conteudoId = input.required<string>();
  readonly contexto = input<string | null>(null);
  readonly destino = input('Visão geral');
  readonly podeEncerrarSessao = input<() => boolean>(() => true);
  protected readonly memoria = inject(MemoriaSessao);
  private readonly roteador = inject(Router);
  private readonly injetor = inject(Injector);
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly lateral = viewChild<ElementRef<HTMLElement>>('lateral');
  private readonly abrir = viewChild<ElementRef<HTMLButtonElement>>('abrir');
  private readonly fechar = viewChild<ElementRef<HTMLButtonElement>>('fechar');
  private readonly alternador = viewChild<ElementRef<HTMLButtonElement>>('alternador');
  private readonly conta = viewChild<ElementRef<HTMLElement>>('conta');
  private readonly contaBotao = viewChild<ElementRef<HTMLButtonElement>>('contaBotao');
  private readonly saida = viewChild<ElementRef<HTMLButtonElement>>('saida');
  private readonly configuracoes = viewChild<ElementRef<HTMLElement>>('configuracoes');
  private readonly configBotao = viewChild<ElementRef<HTMLButtonElement>>('configBotao');
  private readonly configLinks = viewChild<ElementRef<HTMLElement>>('configLinks');
  protected readonly largura = signal(window.innerWidth);
  protected readonly mobile = computed(() => this.largura() < 768);
  protected readonly expandida = computed(() => this.mobile() || (this.memoria.navegacaoExpandida() ?? this.largura() >= 1280));
  protected readonly drawer = signal(false);
  protected readonly contaAberta = signal(false);
  protected readonly configAberta = signal(false);
  protected readonly encerrando = signal(false);
  protected readonly impedimento = signal<string | null>(null);
  protected readonly url = signal(this.roteador.url);
  protected readonly dica = signal<{ texto: string; x: number; y: number; abaixo: boolean } | null>(null);
  protected readonly configPosicao = signal({ x: 92, y: 8 });
  protected readonly agora = signal(new Date());
  protected readonly icones = { configuracoes: LucideSettings, baixo: LucideChevronDown, menu: LucideMenu, fechar: LucideX, sair: LucideLogOut };
  protected readonly grupos = [
    { nome: 'Operação', destinos: [
      { chave: 'painel', rota: '/painel', nome: 'Visão geral', query: {}, icone: LucideLayoutGrid },
      { chave: 'locacoes', rota: '/alugueis', nome: 'Locações', query: {}, icone: LucideFileText },
      { chave: 'EmAberto', rota: '/alugueis', nome: 'Devoluções', query: { estado: 'EmAberto' }, icone: LucideRotateCcw },
      { chave: 'Concluido', rota: '/alugueis', nome: 'Histórico', query: { estado: 'Concluido' }, icone: LucideHistory },
    ] },
    { nome: 'Cadastros', destinos: [
      { chave: 'veiculos', rota: '/veiculos', nome: 'Veículos', query: {}, icone: LucideCarFront },
      { chave: 'grupos', rota: '/grupos-planos', nome: 'Grupos', query: { aba: 'grupos' }, icone: LucideLayers },
      { chave: 'clientes', rota: '/clientes', nome: 'Clientes', query: { aba: 'clientes' }, icone: LucideUsers },
      { chave: 'condutores', rota: '/clientes', nome: 'Condutores', query: { aba: 'condutores' }, icone: LucideContactRound },
      { chave: 'planos', rota: '/grupos-planos', nome: 'Planos', query: { aba: 'planos' }, icone: LucideFileText },
      { chave: 'taxas', rota: '/precos-servicos', nome: 'Taxas e serviços', query: { aba: 'taxas' }, icone: LucideLayers },
    ] },
  ];
  protected readonly sublinks = [{ chave: 'seguros', nome: 'Seguros' }, { chave: 'combustiveis', nome: 'Combustíveis' }];
  protected readonly identificacao = computed(() => this.memoria.username() ?? '');
  protected readonly iniciais = computed(() => {
    const partes = this.identificacao().split(/[\s._-]+/u).filter(Boolean);
    return (partes.length > 1 ? partes.slice(0, 2).map(p => Array.from(p)[0]).join('') : Array.from(partes[0] ?? '').slice(0, 2).join('')).toLocaleUpperCase('pt-BR');
  });
  protected readonly ativo = computed(() => {
    const arvore = this.roteador.parseUrl(this.url());
    const caminho = this.url().split(/[?#]/u, 1)[0];
    const contexto = this.contexto();
    if (caminho.startsWith('/veiculos')) return 'veiculos';
    if (caminho === '/grupos-planos') return contexto ?? (arvore.queryParams['aba'] === 'planos' ? 'planos' : 'grupos');
    if (caminho === '/clientes') return contexto === 'vinculos' ? 'clientes' : contexto ?? (arvore.queryParams['aba'] === 'condutores' ? 'condutores' : 'clientes');
    if (caminho === '/precos-servicos') return contexto ?? (['seguros', 'combustiveis'].includes(arvore.queryParams['aba']) ? arvore.queryParams['aba'] : 'taxas');
    if (caminho === '/alugueis') return ['EmAberto', 'Concluido'].includes(arvore.queryParams['estado']) ? arvore.queryParams['estado'] : 'locacoes';
    if (caminho.startsWith('/alugueis/')) return 'locacoes';
    return 'painel';
  });
  protected readonly configAtiva = computed(() => ['seguros', 'combustiveis'].includes(this.ativo()));
  protected readonly data = computed(() => {
    const instante = this.agora();
    const opcoes = { timeZone: 'America/Sao_Paulo' };
    const formatar = (opcao: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('pt-BR', { ...opcoes, ...opcao }).format(instante);
    const partes = new Intl.DateTimeFormat('en-CA', { ...opcoes, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(instante);
    const valor = (tipo: string) => partes.find(p => p.type === tipo)!.value;
    return { iso: `${valor('year')}-${valor('month')}-${valor('day')}`, dia: formatar({ weekday: 'long' }), extensa: formatar({ day: 'numeric', month: 'long', year: 'numeric' }), curta: `${formatar({ weekday: 'short' })} · ${formatar({ day: 'numeric', month: 'short', year: 'numeric' })}` };
  });
  private overflowAnterior: string | null = null;
  private ultimoFoco: HTMLElement | null = null;
  private origemDica: HTMLElement | null = null;

  constructor() {
    const destruir = inject(DestroyRef);
    let relogio: ReturnType<typeof window.setTimeout>;
    const atualizarData = () => this.agora.set(new Date());
    const agendarData = () => {
      atualizarData();
      // Alinha ao próximo minuto, incluindo a virada do dia em São Paulo.
      relogio = window.setTimeout(agendarData, 60_000 - Date.now() % 60_000);
    };
    agendarData();
    window.addEventListener('focus', atualizarData);
    document.addEventListener('visibilitychange', atualizarData);
    destruir.onDestroy(() => {
      window.clearTimeout(relogio);
      window.removeEventListener('focus', atualizarData);
      document.removeEventListener('visibilitychange', atualizarData);
    });
    this.roteador.events.pipe(takeUntilDestroyed()).subscribe(evento => {
      if (evento instanceof NavigationEnd) {
        this.url.set(evento.urlAfterRedirects);
        this.agora.set(new Date());
        this.fecharDrawer();
        this.contaAberta.set(false);
        this.configAberta.set(this.expandida() && this.configAtiva());
        this.revelarConfiguracao();
      }
    });
    effect(() => {
      this.ativo();
      if (this.configAtiva() && this.expandida() && !this.mobile()) {
        this.contaAberta.set(false);
        this.configAberta.set(true);
        this.revelarConfiguracao();
      }
    });
    afterNextRender(() => {
      // Os diálogos de negócio mantêm seus próprios gates e gestão de foco.
      const observador = new MutationObserver(() => {
        const dialogo = this.elemento.nativeElement.querySelector('dialog[open]');
        if (dialogo) {
          this.contaAberta.set(false);
          this.configAberta.set(false);
          this.fecharDrawer(false);
          this.ocultarDica();
        }
      });
      observador.observe(this.elemento.nativeElement, { subtree: true, attributes: true, attributeFilter: ['open'] });
      destruir.onDestroy(() => observador.disconnect());
    });
    destruir.onDestroy(() => this.liberarRolagem());
  }

  protected alternar(): void {
    this.memoria.navegacaoExpandida.set(!this.expandida());
    this.contaAberta.set(false);
    this.configAberta.set(this.expandida() && this.configAtiva());
    this.ocultarDica();
  }

  protected saltar(evento: Event): void {
    const destino = document.getElementById(this.conteudoId());
    if (!destino) return;
    evento.preventDefault();
    destino.focus();
    destino.scrollIntoView?.();
  }

  protected abrirDrawer(): void {
    if (this.drawer()) return;
    this.contaAberta.set(false);
    this.configAberta.set(this.configAtiva());
    this.drawer.set(true);
    this.overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Após aplicar hidden/inert, antes de qualquer transição terminar.
    afterNextRender(() => {
      if (this.drawer()) this.fechar()?.nativeElement.focus();
    }, { injector: this.injetor });
  }

  protected fecharDrawer(restituir = true): void {
    const estavaAberto = this.drawer();
    this.drawer.set(false);
    this.liberarRolagem();
    if (estavaAberto && restituir) {
      afterNextRender(() => {
        if (this.mobile() && !this.drawer()) this.abrir()?.nativeElement.focus();
      }, { injector: this.injetor });
    }
  }

  private liberarRolagem(): void {
    if (this.overflowAnterior !== null) {
      document.body.style.overflow = this.overflowAnterior;
      this.overflowAnterior = null;
    }
  }

  protected redimensionar(): void {
    const eraMobile = this.mobile();
    const foco = document.activeElement === document.body ? this.ultimoFoco : document.activeElement;
    const naLateral = this.lateral()?.nativeElement.contains(foco);
    const noAbrir = foco === this.abrir()?.nativeElement;
    const noAlternador = foco === this.alternador()?.nativeElement;
    this.largura.set(window.innerWidth);
    this.ocultarDica();
    if (eraMobile !== this.mobile()) {
      this.fecharDrawer(false);
      this.contaAberta.set(false);
      this.configAberta.set(false);
      afterNextRender(() => {
        if (this.mobile() && (naLateral || noAlternador)) this.abrir()?.nativeElement.focus();
        else if (!this.mobile() && (noAbrir || naLateral)) this.alternador()?.nativeElement.focus();
      }, { injector: this.injetor });
    } else if (this.configAberta()) this.posicionarConfiguracoes();
  }

  protected alternarConta(focar = false): void {
    this.configAberta.set(false);
    this.contaAberta.set(focar || !this.contaAberta());
    if (focar) {
      afterNextRender(() => {
        if (this.contaAberta()) this.saida()?.nativeElement.focus();
      }, { injector: this.injetor });
    }
  }

  protected alternarConfiguracoes(focar = false): void {
    this.contaAberta.set(false);
    this.configAberta.set(focar || !this.configAberta());
    this.ocultarDica();
    if (this.configAberta()) {
      afterNextRender(() => {
        if (!this.configAberta()) return;
        this.posicionarConfiguracoes();
        if (focar) this.configLinks()?.nativeElement.querySelector<HTMLElement>('a')?.focus();
      }, { injector: this.injetor });
    }
  }

  private posicionarConfiguracoes(): void {
    if (this.expandida()) return;
    const caixa = this.configBotao()?.nativeElement.getBoundingClientRect();
    const lateral = this.lateral()?.nativeElement.getBoundingClientRect();
    const painel = this.configLinks()?.nativeElement;
    if (!caixa || !lateral || !painel) return;
    this.configPosicao.set({
      x: Math.max(8, Math.min(lateral.right + 12, window.innerWidth - painel.offsetWidth - 8)),
      y: Math.max(8, Math.min(caixa.top, window.innerHeight - painel.offsetHeight - 8)),
    });
  }

  private revelarConfiguracao(): void {
    afterNextRender(() => {
      this.configLinks()?.nativeElement.querySelector<HTMLElement>('[aria-current="page"]')?.scrollIntoView?.({ block: 'nearest' });
    }, { injector: this.injetor });
  }

  protected escolherDestino(): void {
    this.fecharDrawer();
    this.contaAberta.set(false);
    this.ocultarDica();
  }

  protected async sair(): Promise<void> {
    if (this.encerrando()) return;
    if (!this.podeEncerrarSessao()()) {
      this.impedimento.set('A saída está bloqueada pela operação em andamento. Conclua ou resolva o resultado pendente e tente sair novamente.');
      return;
    }
    this.impedimento.set(null);
    this.encerrando.set(true);
    try {
      await this.injetor.get(SessaoService).sair();
      await this.roteador.navigateByUrl('/entrar');
    } finally {
      this.encerrando.set(false);
    }
  }

  protected cliqueExterno(evento: Event): void {
    const alvo = evento.target as Node;
    if (!this.conta()?.nativeElement.contains(alvo)) this.contaAberta.set(false);
    if (!this.configuracoes()?.nativeElement.contains(alvo)) this.configAberta.set(false);
  }

  protected mudouFoco(evento: FocusEvent): void {
    this.ultimoFoco = evento.target instanceof HTMLElement ? evento.target : null;
    const alvo = evento.target as Node;
    if (!this.conta()?.nativeElement.contains(alvo)) this.contaAberta.set(false);
    if (!this.configuracoes()?.nativeElement.contains(alvo)) this.configAberta.set(false);
  }

  protected tecla(evento: KeyboardEvent): void {
    if (evento.key === 'Escape') {
      if (this.dica()) { this.ocultarDica(); evento.preventDefault(); }
      else if (this.contaAberta()) { this.contaAberta.set(false); this.contaBotao()?.nativeElement.focus(); evento.preventDefault(); }
      else if (this.configAberta()) { this.configAberta.set(false); this.configBotao()?.nativeElement.focus(); evento.preventDefault(); }
      else if (this.drawer()) { this.fecharDrawer(); evento.preventDefault(); }
    }
    if (evento.key !== 'Tab' || !this.drawer()) return;
    const controles = [...(this.lateral()?.nativeElement.querySelectorAll<HTMLElement>('button,a[href]') ?? [])]
      .filter(e => !e.closest('[hidden]') && !e.matches(':disabled') && e !== this.alternador()?.nativeElement);
    const primeiro = controles[0];
    const ultimo = controles.at(-1);
    if (evento.shiftKey && document.activeElement === primeiro) { evento.preventDefault(); ultimo?.focus(); }
    else if (!evento.shiftKey && document.activeElement === ultimo) { evento.preventDefault(); primeiro?.focus(); }
  }

  protected mostrarDica(evento: Event, texto: string, sempre = false): void {
    if (this.mobile() || (this.expandida() && !sempre)) return;
    const caixa = (evento.currentTarget as HTMLElement).getBoundingClientRect();
    this.ocultarDica();
    this.origemDica = evento.currentTarget as HTMLElement;
    this.origemDica.setAttribute('aria-describedby', 'dica-navegacao');
    this.dica.set({
      texto,
      abaixo: sempre,
      x: Math.max(8, Math.min(sempre ? caixa.left : caixa.right + 12, window.innerWidth - 228)),
      y: Math.max(8, Math.min(sempre ? caixa.bottom + 8 : caixa.top, window.innerHeight - 60)),
    });
  }

  protected ocultarDica(): void {
    this.origemDica?.removeAttribute('aria-describedby');
    this.origemDica = null;
    this.dica.set(null);
  }

  protected sairDaDica(evento: MouseEvent): void {
    const destino = evento.relatedTarget;
    const dica = this.elemento.nativeElement.querySelector('#dica-navegacao');
    if (destino instanceof Node && (dica?.contains(destino) || this.origemDica?.contains(destino))) return;
    if (this.origemDica === document.activeElement) return;
    this.ocultarDica();
  }
}
