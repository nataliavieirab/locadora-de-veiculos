import { Component, input } from '@angular/core';

@Component({
  selector: 'app-editorial-acesso',
  template: `
    <aside class="editorial" [class.registro]="registro()" aria-label="Vértice">
      <img class="marca" src="/logo-vertice.svg" width="168" height="45" alt="Vértice — Gestão de locadoras" />
      <div class="acento" aria-hidden="true"></div>
      @if (registro()) {
        <h2>Sua próxima fase<br>começa aqui.</h2>
        <p class="lede">Um espaço para a sua empresa.<br>Uma visão completa da sua operação.</p>
      } @else {
        <h2>Operação sob<br>controle.<br>Caminho livre.</h2>
        <p class="lede">Da saída à devolução, cada veículo,<br>cada contrato e cada detalhe no lugar.</p>
      }
      <section class="ciclo" aria-label="Ciclo da operação">
        <p class="ciclo-kicker">Cada etapa, conectada.</p>
        <ol class="passos">
          <li class="p1"><span class="num">01</span><span class="nome">Cadastre</span></li>
          <li class="p2"><span class="num">02</span><span class="nome">Alugue</span></li>
          <li class="p3"><span class="num">03</span><span class="nome">Devolva</span></li>
        </ol>
        <span class="liga l1" aria-hidden="true"></span>
        <span class="liga l2" aria-hidden="true"></span>
      </section>
      <p class="editorial-foot">Feito para quem conduz a operação.</p>
    </aside>
  `,
  styleUrl: './editorial-acesso.css',
})
export class EditorialAcessoComponent {
  readonly registro = input(false);
}
