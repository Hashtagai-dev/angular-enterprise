import type { Routes } from '@angular/router';

import { OrdersStore } from './data-access/orders.store';

export const ORDERS_ROUTES: Routes = [
  {
    path: '',
    providers: [OrdersStore], // one store instance for this feature
    children: [
      { path: '', loadComponent: () => import('./pages/orders-list.page').then((m) => m.OrdersListPage) },
      { path: ':id', loadComponent: () => import('./pages/order-detail.page').then((m) => m.OrderDetailPage) },
    ],
  },
];
