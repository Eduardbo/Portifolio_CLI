import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'core',
    loadComponent: () =>
      import('./pages/core-page/core-page').then((m) => m.CorePage),
  },
  {
    path: 'contato',
    loadComponent: () =>
      import('./pages/satellite-page/satellite-page').then(
        (m) => m.SatellitePage,
      ),
  },
  { path: '**', redirectTo: '' },
];
