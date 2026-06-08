import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard').then((m) => m.Dashboard)
  },
  {
    path: 'sales',
    loadComponent: () => import('./features/sales/sales').then((m) => m.Sales)
  },
  {
    path: 'inventory',
    loadComponent: () =>
      import('./features/inventory/inventory').then((m) => m.Inventory)
  },
  {
    path: 'purchasing',
    loadComponent: () =>
      import('./features/purchasing/purchasing').then((m) => m.Purchasing)
  },
  {
    path: 'finance',
    loadComponent: () =>
      import('./features/finance/finance').then((m) => m.Finance)
  },
  {
    path: 'people',
    loadComponent: () =>
      import('./features/people/people').then((m) => m.People)
  },
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: '**', redirectTo: 'dashboard' }
];
