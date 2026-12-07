import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { LucideMoon, LucideSun } from '@lucide/angular';
import { TemaVertice } from './tema-vertice';

@Component({
  selector: 'app-alternador-tema',
  imports: [LucideMoon, LucideSun],
  host: {
    '(pointerenter)': 'sobre.set(true)',
    '(pointerleave)': 'sobre.set(false); rearmarDica()',
  },
  template: `
    <button type="button" [attr.aria-label]="acao()"
      (click)="tema.alternar()"
      (focus)="foco.set(true)" (blur)="foco.set(false); rearmarDica()">
      @if (tema.atual() === 'dark') {
        <svg lucideSun [size]="18" aria-hidden="true"></svg>
      } @else {
        <svg lucideMoon [size]="18" aria-hidden="true"></svg>
      }
    </button>
    @if (dicaVisivel()) {
      <span class="dica-tema" aria-hidden="true">{{ acao() }}</span>
    }
  `,
  styles: `
    :host { display: inline-flex; position: relative; flex: none; }
    button {
      display: grid; place-items: center; width: 44px; height: 44px;
      border: 1px solid var(--borda-controle); border-radius: 7px;
      background: var(--superficie); color: var(--apoio);
    }
    button:is(:hover, :active) { background: var(--acento-suave); color: var(--acento); }
    .dica-tema {
      position: absolute; z-index: 60; inset: calc(100% + 8px) 0 auto auto;
      width: max-content; max-width: min(220px, 75vw); padding: 8px 12px; border-radius: 6px;
      background: var(--superficie); color: var(--tinta); border: 1px solid var(--borda);
      box-shadow: var(--sombra-dialogo); font-size: 14px;
    }
    /* Mantém o hover ao atravessar o intervalo entre acionador e dica. */
    .dica-tema::before { content: ''; position: absolute; inset: -9px -1px 0; }
  `,
})
export class AlternadorTemaComponent {
  protected readonly tema = inject(TemaVertice);
  protected readonly acao = computed(() => this.tema.atual() === 'dark'
    ? 'Ativar tema claro' : 'Ativar tema escuro');
  protected readonly foco = signal(false);
  protected readonly sobre = signal(false);
  private readonly dispensada = signal(false);
  protected readonly dicaVisivel = computed(() => !this.dispensada() && (this.foco() || this.sobre()));

  constructor() {
    const documento = inject(DOCUMENT);
    const fechar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') this.dispensarDica(evento);
    };
    // A dica aberta por hover também responde quando o foco está em outro campo.
    documento.addEventListener('keydown', fechar, true);
    inject(DestroyRef).onDestroy(() => documento.removeEventListener('keydown', fechar, true));
  }

  protected dispensarDica(evento: Event): void {
    if (!this.dicaVisivel()) return;
    this.dispensada.set(true);
    evento.preventDefault();
    evento.stopPropagation();
  }

  protected rearmarDica(): void {
    if (!this.foco() && !this.sobre()) this.dispensada.set(false);
  }
}
