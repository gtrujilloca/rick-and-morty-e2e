import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'characters',
    loadComponent: () => import('./application/pages/characters-page/characters-page')
  },
  {
    path: 'episodes',
    loadComponent: () => import('./application/pages/episodes-page/episodes-page')
  },
  {
    path: '**',
    redirectTo: 'characters',
  }
];
