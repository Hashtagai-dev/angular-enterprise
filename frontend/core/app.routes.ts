import type { Routes } from '@angular/router';

import { authGuard, permissionGuard } from './core/auth/guards';
import { ShellComponent } from './core/layout/shell.component';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./core/auth/login.page').then((m) => m.LoginPage) },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'orders' },
      {
        path: 'orders',
        canMatch: [permissionGuard('orders:read')],
        loadChildren: () => import('./features/orders/orders.routes').then((m) => m.ORDERS_ROUTES),
      },
      { path: '**', loadComponent: () => import('./core/layout/not-found.page').then((m) => m.NotFoundPage) },
    ],
  },
];
