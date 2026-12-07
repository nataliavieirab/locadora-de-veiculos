import { Component, input } from '@angular/core';

@Component({
  selector: 'app-marca-vertice',
  template: `
    <span class="marca" role="img" aria-label="Vértice — Gestão de locadoras">
      <svg viewBox="0 0 32 34" fill="none" aria-hidden="true">
        <path d="M2 3h8l7 19L24 3h6L18 32h-5L2 3Z" fill="currentColor" />
        <path d="m21 17 7-3-7 18h-6l6-15Z" fill="var(--acento)" />
      </svg>
      @if (!compacta()) {
        <span aria-hidden="true">vértice<span class="ponto">.</span></span>
      }
    </span>
  `,
  styles: `
    :host { display: inline-flex; color: var(--tinta); }
    .marca { display: inline-flex; align-items: center; gap: 10px; font-size: var(--marca-fonte, 24px); line-height: 1.1; font-weight: 600; letter-spacing: -1.2px; }
    svg { flex: none; width: var(--marca-largura, 30px); height: var(--marca-altura, 32px); }
    .ponto { color: var(--acento); }
  `,
})
export class MarcaVerticeComponent {
  readonly compacta = input(false);
}
