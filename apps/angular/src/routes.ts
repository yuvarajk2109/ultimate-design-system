import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home').then((m) => m.HomePage) },
  { path: ':page', loadComponent: () => import('./page-host').then((m) => m.PageHost) },
];
