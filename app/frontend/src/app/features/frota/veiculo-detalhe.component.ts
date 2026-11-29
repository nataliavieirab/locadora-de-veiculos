import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideCarFront } from '@lucide/angular';
import { MemoriaSessao } from '../../core/memoria-sessao';
import { problemaCadastro } from '../../shared/erro-cadastro';
import { ShellCadastralComponent } from '../../shared/shell-cadastral.component';
import { Veiculo, VeiculosService } from './veiculos.service';

@Component({
  selector: 'app-veiculo-detalhe',
  imports: [RouterLink, ShellCadastralComponent, LucideCarFront, LucideArrowLeft],
  templateUrl: './veiculo-detalhe.component.html',
})
export class VeiculoDetalheComponent {
  private readonly api = inject(VeiculosService);
  private readonly memoria = inject(MemoriaSessao);
  private readonly destruicao = inject(DestroyRef);
  private id = '';
  private consulta = 0;
  private leitura = 0;
  protected readonly veiculo = signal<Veiculo | null>(null);
  protected readonly grupo = signal('');
  protected readonly carregando = signal(true);
  protected readonly erro = signal<string | null>(null);
  protected readonly indisponivel = signal(false);
  protected readonly imagem = signal<string | null>(null);
  protected readonly carregandoFoto = signal(false);
  protected readonly erroFoto = signal(false);
  protected readonly titulo = computed(() => this.veiculo() ? `Veículo ${this.veiculo()!.placa}` : 'Veículo');
  protected readonly combustiveis = { Gasolina: 'Gasolina', Gas: 'Gás', Alcool: 'Álcool', Diesel: 'Diesel' };

  constructor() {
    inject(ActivatedRoute).paramMap.pipe(takeUntilDestroyed()).subscribe((parametros) => {
      this.id = parametros.get('id') ?? '';
      void this.carregar();
    });
    effect(() => {
      if (this.memoria.accessToken()) return;
      this.consulta++;
      this.limparFoto();
      this.veiculo.set(null);
      this.carregando.set(false);
      this.erro.set('Sessão encerrada. Entre novamente no sistema para continuar.');
    });
    this.destruicao.onDestroy(() => { this.consulta++; this.limparFoto(); });
  }

  protected async carregar(tentativa = false): Promise<void> {
    const consulta = ++this.consulta;
    this.limparFoto();
    this.veiculo.set(null);
    this.grupo.set('');
    this.erro.set(null);
    this.indisponivel.set(false);
    this.carregando.set(true);
    if (tentativa) this.focarTitulo();
    try {
      const [recurso, grupos] = await Promise.all([this.api.consultar(this.id), this.api.listarGrupos()]);
      if (!this.vigente(consulta)) return;
      this.veiculo.set(recurso.dados);
      this.grupo.set(grupos.find((grupo) => grupo.id === recurso.dados.grupoId)?.nome ?? recurso.dados.grupoId);
      if (recurso.dados.foto) void this.carregarFoto();
    } catch (erro) {
      if (!this.vigente(consulta)) return;
      if (erro instanceof HttpErrorResponse && erro.status === 404) this.indisponivel.set(true);
      else this.erro.set(problemaCadastro(erro).title!);
    } finally {
      if (this.vigente(consulta)) this.carregando.set(false);
    }
  }

  protected async carregarFoto(tentativa = false): Promise<void> {
    const veiculo = this.veiculo();
    if (!veiculo?.foto || !this.memoria.accessToken()) return;
    this.limparFoto();
    const leitura = this.leitura;
    const consulta = this.consulta;
    this.carregandoFoto.set(true);
    if (tentativa) this.focarTitulo();
    try {
      const blob = await this.api.lerFoto(veiculo.id);
      if (!this.vigente(consulta) || leitura !== this.leitura) return;
      if (!['image/png', 'image/jpeg'].includes(blob.type) || !blob.size || blob.size > 5242880) throw new Error('Imagem indisponível.');
      this.imagem.set(URL.createObjectURL(blob));
    } catch {
      if (this.vigente(consulta) && leitura === this.leitura) this.erroFoto.set(true);
    } finally {
      if (this.vigente(consulta) && leitura === this.leitura) this.carregandoFoto.set(false);
    }
  }

  protected falharImagem(): void {
    this.limparFoto();
    this.erroFoto.set(true);
  }

  private vigente(consulta: number): boolean {
    return consulta === this.consulta && !this.destruicao.destroyed && !!this.memoria.accessToken();
  }

  private limparFoto(): void {
    this.leitura++;
    const url = this.imagem();
    if (url) URL.revokeObjectURL(url);
    this.imagem.set(null);
    this.erroFoto.set(false);
    this.carregandoFoto.set(false);
  }

  private focarTitulo(): void { document.getElementById('titulo-veiculo-detalhe')?.focus(); }
}
