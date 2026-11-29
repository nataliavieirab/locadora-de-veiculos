import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-campo-texto',
  imports: [FormField],
  template: `
    <div class="campo-texto">
      <label class="campo-rotulo" [for]="identificador()">{{ rotulo() }}</label>
      <input
        [id]="identificador()"
        [formField]="campo()"
        [type]="tipo()"
        [attr.inputmode]="modoEntrada()"
        [attr.autocomplete]="autocomplete()"
        [attr.aria-invalid]="invalido()"
        [attr.aria-describedby]="descricao()"
        class="campo-controle"
      />
      @if (ajuda()) {
        <p [id]="'ajuda-' + identificador()" class="campo-ajuda">{{ ajuda() }}</p>
      }
      @if (invalido()) {
        <p [id]="'erro-' + identificador()" class="campo-erro">
          {{ campo()().errors()[0]?.message ?? 'Revise este campo.' }}
        </p>
      }
    </div>
  `,
})
export class CampoTextoComponent {
  readonly campo = input.required<FieldTree<string>>();
  readonly identificador = input.required<string>();
  readonly rotulo = input.required<string>();
  readonly tipo = input('text');
  readonly modoEntrada = input('text');
  readonly autocomplete = input('off');
  readonly ajuda = input('');

  protected invalido(): boolean {
    return this.campo()().invalid() && this.campo()().touched();
  }

  protected descricao(): string | null {
    return [
      this.ajuda() ? `ajuda-${this.identificador()}` : '',
      this.invalido() ? `erro-${this.identificador()}` : '',
    ].filter(Boolean).join(' ') || null;
  }
}
