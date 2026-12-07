import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { protegerContratacao } from './features/locacoes/proteger-contratacao.guard';
import { protegerDevolucao } from './features/locacoes/proteger-devolucao.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/home/home.component').then((modulo) => modulo.HomeComponent),
  },
  {
    path: 'entrar',
    loadComponent: () => import('./features/acesso/login.component').then((modulo) => modulo.LoginComponent),
  },
  {
    path: 'registrar',
    loadComponent: () => import('./features/acesso/registro.component').then((modulo) => modulo.RegistroComponent),
  },
  {
    path: 'grupos-planos',
    canActivate: [authGuard],
    loadComponent: () => import('./features/frota/grupos-planos.component').then((modulo) => modulo.GruposPlanosComponent),
  },
  {
    path: 'veiculos',
    canActivate: [authGuard],
    loadComponent: () => import('./features/frota/veiculos.component').then((modulo) => modulo.VeiculosComponent),
  },
  {
    path: 'veiculos/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./features/frota/veiculo-detalhe.component').then((modulo) => modulo.VeiculoDetalheComponent),
  },
  {
    path: 'clientes',
    canActivate: [authGuard],
    loadComponent: () => import('./features/pessoas/pessoas.component').then((modulo) => modulo.PessoasComponent),
  },
  {
    path: 'precos-servicos',
    canActivate: [authGuard],
    loadComponent: () => import('./features/precos/precos.component').then((modulo) => modulo.PrecosComponent),
  },
  {
    path: 'alugueis/nova',
    canActivate: [authGuard],
    canDeactivate: [protegerContratacao],
    data: { nova: true },
    loadComponent: () => import('./features/locacoes/alugueis.component').then((modulo) => modulo.AlugueisComponent),
  },
  {
    path: 'alugueis/:id/devolucao',
    canActivate: [authGuard],
    canDeactivate: [protegerDevolucao],
    loadComponent: () => import('./features/locacoes/devolucao-locacao.component').then((modulo) => modulo.DevolucaoLocacaoComponent),
  },
  {
    path: 'alugueis/:id/editar',
    canActivate: [authGuard],
    canDeactivate: [protegerContratacao],
    loadComponent: () => import('./features/locacoes/alugueis.component').then((modulo) => modulo.AlugueisComponent),
  },
  {
    path: 'alugueis',
    canActivate: [authGuard],
    canDeactivate: [protegerContratacao],
    loadComponent: () => import('./features/locacoes/alugueis.component').then((modulo) => modulo.AlugueisComponent),
  },
  {
    path: 'painel',
    canActivate: [authGuard],
    loadComponent: () => import('./features/acesso/painel.component').then((modulo) => modulo.PainelComponent),
  },
];
