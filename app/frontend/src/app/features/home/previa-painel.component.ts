import { Component } from '@angular/core';
import {
  LucideCarFront, LucideContactRound, LucideDynamicIcon, LucideFileText,
  LucideHistory, LucideLayers, LucideLayoutGrid, LucideMenu, LucideRotateCcw,
  LucideSettings, LucideUsers,
} from '@lucide/angular';
import { MarcaVerticeComponent } from '../../shared/marca-vertice.component';

@Component({
  selector: 'app-previa-painel',
  imports: [LucideDynamicIcon, LucideMenu, MarcaVerticeComponent],
  templateUrl: './previa-painel.component.html',
  styleUrl: './previa-painel.component.css',
})
export class PreviaPainelComponent {
  protected readonly operacao = [
    { nome: 'Visão geral', icone: LucideLayoutGrid }, { nome: 'Locações', icone: LucideFileText },
    { nome: 'Devoluções', icone: LucideRotateCcw }, { nome: 'Histórico', icone: LucideHistory },
  ];
  protected readonly cadastros = [
    { nome: 'Veículos', icone: LucideCarFront }, { nome: 'Grupos', icone: LucideLayers },
    { nome: 'Clientes', icone: LucideUsers }, { nome: 'Condutores', icone: LucideContactRound },
    { nome: 'Planos', icone: LucideFileText }, { nome: 'Taxas e serviços', icone: LucideLayers },
    { nome: 'Configurações', icone: LucideSettings },
  ];
  protected readonly indicadores = [
    { nome: 'Disponíveis', total: 18, legenda: 'Prontos para o próximo caminho' },
    { nome: 'Alugados', total: 24, legenda: 'Em movimento agora' },
    { nome: 'Total da frota', total: 42, legenda: 'Veículos na sua operação' },
  ];
  protected readonly grupos = [
    { nome: 'Econômico', livres: 8, total: 18 }, { nome: 'Intermediário', livres: 5, total: 12 },
    { nome: 'SUV', livres: 3, total: 8 }, { nome: 'Executivo', livres: 2, total: 4 },
  ];
}
