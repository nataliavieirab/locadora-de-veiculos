import { Component, input } from '@angular/core';
import { MarcaVerticeComponent } from '../../shared/marca-vertice.component';

@Component({
  selector: 'app-editorial-acesso',
  imports: [MarcaVerticeComponent],
  template: `
    <aside class="editorial" aria-label="Vértice">
      <app-marca-vertice class="marca" />
      <div class="chamada">
        <p class="olho">O próximo movimento é seu</p>
        @if (registro()) {
          <h2>Sua próxima fase começa aqui.</h2>
        } @else {
          <h2>Operação sob controle.<br /><em>Caminho livre.</em></h2>
        }
        <p class="lede">Clareza para cuidar de cada detalhe.<br />Liberdade para olhar mais longe.</p>
        <p class="ciclo">Cadastre <span aria-hidden="true">→</span> Alugue <span aria-hidden="true">→</span> Devolva</p>
      </div>
      <div class="pista" aria-hidden="true"></div>
      <p class="editorial-foot">Vértice — Gestão que move sua locadora.</p>
    </aside>
  `,
  styleUrl: './editorial-acesso.css',
})
export class EditorialAcessoComponent {
  readonly registro = input(false);
}
