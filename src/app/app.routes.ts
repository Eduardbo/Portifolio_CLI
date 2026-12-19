import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then((m) => m.Login),
  },
  {
    path: 'hub',
    loadComponent: () => import('./pages/hub/hub').then((m) => m.Hub),
  },
  {
    path: 'projetos',
    loadComponent: () =>
      import('./pages/projetos/projetos').then((m) => m.Projetos),
  },
  {
    path: 'experiencia',
    loadComponent: () =>
      import('./pages/experiencia/experiencia').then((m) => m.Experiencia),
  },
  {
    path: 'contato',
    loadComponent: () =>
      import('./pages/contato/contato').then((m) => m.Contato),
  },
  // Compatibilidade com rotas antigas
  { path: 'core', redirectTo: 'hub' },
  { path: '**', redirectTo: '' },
];
