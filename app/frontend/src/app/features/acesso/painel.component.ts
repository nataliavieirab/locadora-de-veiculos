import { Component, DestroyRef, ElementRef, inject, OnInit, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCarFront, LucideClock, LucideFileText, LucideLayers, LucideLayoutGrid, LucidePlus, LucideUndo2 } from '@lucide/angular';
import { ShellCadastralComponent } from '../../shared/shell-cadastral.component';
import { SessaoService } from '../../core/sessao.service';
import { GruposPlanosService } from '../frota/grupos-planos.service';
import { VeiculosService } from '../frota/veiculos.service';
import { AlugueisService } from '../locacoes/alugueis.service';
import { MoedaBrlPipe } from '../../shared/moeda-brl.pipe';
import { formatarInstanteSp } from '../../shared/horario-sao-paulo';
import { coletarPaginas, comporPainel, DadosPainel } from './painel-dados';

@Component({
  selector: 'app-painel',
  imports: [ShellCadastralComponent, RouterLink, MoedaBrlPipe, LucideLayoutGrid, LucideCarFront,
    LucideFileText, LucideLayers, LucideClock, LucidePlus, LucideUndo2, LucideArrowRight],
  templateUrl: './painel.component.html',
})
export class PainelComponent implements OnInit {
  private readonly sessao = inject(SessaoService);
  private readonly roteador = inject(Router);
  private readonly grupos = inject(GruposPlanosService);
  private readonly veiculos = inject(VeiculosService);
  private readonly alugueis = inject(AlugueisService);
  private readonly destruicao = inject(DestroyRef);
  private readonly titulo = viewChild<ElementRef<HTMLElement>>('titulo');
  protected readonly dados = signal<DadosPainel | null>(null);
  protected readonly carregando = signal(true);
  protected readonly falha = signal<string | null>(null);
  protected readonly formatarSp = formatarInstanteSp;
  protected modalidade(valor: string): string { return valor === 'Diario' ? 'Diário' : valor; }

  async ngOnInit(): Promise<void> {
    try {
      await this.sessao.consultar();
    } catch {
      if (this.destruicao.destroyed) return;
      this.sessao.memoria.limparCredenciais();
      await this.roteador.navigateByUrl('/entrar');
      return;
    }
    if (!this.destruicao.destroyed) await this.carregar();
  }

  protected async carregar(novaTentativa = false): Promise<void> {
    if (novaTentativa) this.titulo()?.nativeElement.focus();
    this.carregando.set(true);
    this.falha.set(null);
    this.dados.set(null);
    const ativa = () => !this.destruicao.destroyed;
    try {
      const [grupos, frota, disponiveis, abertos] = await Promise.all([
        coletarPaginas(pagina => this.grupos.listarGrupos(pagina), ativa),
        coletarPaginas(pagina => this.veiculos.listar(pagina), ativa),
        coletarPaginas(pagina => this.veiculos.listar(pagina, '', true), ativa),
        coletarPaginas(pagina => this.alugueis.listar(pagina, 20, { estado: 'EmAberto' }), ativa),
      ]);
      if (ativa()) this.dados.set(comporPainel(grupos, frota, disponiveis, abertos, new Date(Date.now())));
    } catch {
      if (ativa()) this.falha.set('Não foi possível concluir a leitura das páginas. Os totais dependentes não estão disponíveis.');
    } finally {
      if (ativa()) this.carregando.set(false);
    }
  }
}
