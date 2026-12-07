import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCarFront, LucideDynamicIcon, LucideSlidersHorizontal, LucideUsers } from '@lucide/angular';
import { MemoriaSessao } from '../../core/memoria-sessao';
import { AlternadorTemaComponent } from '../../shared/alternador-tema.component';
import { MarcaVerticeComponent } from '../../shared/marca-vertice.component';
import { PreviaPainelComponent } from './previa-painel.component';

@Component({
  selector: 'app-home',
  imports: [NgTemplateOutlet, RouterLink, LucideArrowRight, LucideDynamicIcon, AlternadorTemaComponent, MarcaVerticeComponent, PreviaPainelComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly sessao = inject(MemoriaSessao);
  protected readonly destino = computed(() => this.sessao.accessToken() ? '/painel' : '/entrar');
  protected readonly recursos = [
    { titulo: 'Uma frota bem organizada.', texto: 'Veículos por grupo, foto privada e planos Diário, Controlado e Livre. Cada veículo no seu lugar.', icone: LucideCarFront },
    { titulo: 'Pessoas, não só cadastros.', texto: 'Clientes PF e PJ, condutores e validade da CNH cadastrada. Informações essenciais sempre por perto.', icone: LucideUsers },
    { titulo: 'Cada detalhe na conta.', texto: 'Taxas, seguros e combustíveis organizados. Estimativa transparente, com a caução sempre separada.', icone: LucideSlidersHorizontal },
  ];
  protected readonly passos = [
    { titulo: 'Frota pronta', texto: 'Organize grupos e planos para começar com uma base sólida.' },
    { titulo: 'Locação em curso', texto: 'Monte a estimativa e edite contratos enquanto estiverem abertos.' },
    { titulo: 'Devolução sem ruído', texto: 'Registre hodômetro e combustível ao encerrar cada percurso.' },
    { titulo: 'História completa', texto: 'Consulte o histórico e o demonstrativo de cada locação concluída.' },
  ];
}
