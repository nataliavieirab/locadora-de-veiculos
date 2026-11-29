import { Component, input } from '@angular/core';
import { LucideCircleX } from '@lucide/angular';

@Component({
  selector: 'app-resumo-erro',
  imports: [LucideCircleX],
  template: `
    @if (mensagem()) {
      <div
        [id]="identificador()"
        tabindex="-1"
        role="alert"
        class="estado-erro"
      >
        <svg lucideCircleX [size]="20" class="mt-0.5 shrink-0" aria-hidden="true"></svg>
        <p>{{ mensagem() }}</p>
      </div>
    }
  `,
})
export class ResumoErroComponent {
  readonly mensagem = input<string | null>(null);
  readonly identificador = input('resumo-erro');
}
