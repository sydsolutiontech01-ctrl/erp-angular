import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { permissionGuard } from './core/guards/permission.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then((m) => m.Login)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'dashboard' },
    loadComponent: () =>
      import('./features/dashboard/dashboard').then((m) => m.Dashboard)
  },
  {
    path: 'sales',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'sales' },
    loadComponent: () => import('./features/sales/sales').then((m) => m.Sales)
  },
  {
    path: 'inventory',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'inventory' },
    loadComponent: () =>
      import('./features/inventory/inventory').then((m) => m.Inventory)
  },
  {
    path: 'warehouses',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'warehouses' },
    loadComponent: () =>
      import('./features/warehouses/warehouses').then((m) => m.Warehouses)
  },
  {
    path: 'purchasing',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'purchasing' },
    loadComponent: () =>
      import('./features/purchasing/purchasing').then((m) => m.Purchasing)
  },
  {
    path: 'finance',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'finance' },
    loadComponent: () =>
      import('./features/finance/finance').then((m) => m.Finance)
  },
  {
    path: 'reports',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'reports' },
    loadComponent: () =>
      import('./features/reports/reports').then((m) => m.Reports)
  },
  {
    path: 'sync',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'sync' },
    loadComponent: () => import('./features/sync/sync').then((m) => m.Sync)
  },
  {
    path: 'people',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'people' },
    loadComponent: () =>
      import('./features/people/people').then((m) => m.People)
  },
  {
    path: 'settings',
    canActivate: [authGuard, permissionGuard],
    data: { permission: 'settings' },
    loadComponent: () =>
      import('./features/settings/settings').then((m) => m.Settings)
  },
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: '**', redirectTo: 'dashboard' }
];
