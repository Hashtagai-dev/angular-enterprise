import { ChangeDetectionStrategy, Component, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router';

import { OrdersStore } from '../data-access/orders.store';
import type { OrderStatus } from '../data-access/order.model';
import { OrderTableComponent } from '../ui/order-table.component';

/** Smart page: URL ⇄ store ⇄ presentational components. */
@Component({
  selector: 'app-orders-list-page',
  imports: [OrderTableComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Orders</h1>

    @if (store.error(); as error) {
      <p role="alert">{{ error }} <button type="button" (click)="reload()">Retry</button></p>
    }

    <app-order-table
      [orders]="store.orders()"
      [loading]="store.loading()"
      [status]="store.filters().status"
      (statusChange)="setStatus($event)"
      (open)="router.navigate(['/orders', $event])" />

    @if (store.empty()) {
      <p>No orders match these filters.</p>
    }
    @if (store.hasMore()) {
      <button type="button" (click)="store.loadMore()" [disabled]="store.loading()">Load more</button>
    }
  `,
})
export class OrdersListPage {
  protected readonly store = inject(OrdersStore);
  protected readonly router = inject(Router);

  // Bound from query params thanks to withComponentInputBinding().
  readonly status = input<OrderStatus | undefined>();
  readonly q = input<string | undefined>();

  constructor() {
    effect(() => {
      void this.store.load({ status: this.status() ?? null, search: this.q() ?? '' });
    });
  }

  protected setStatus(status: OrderStatus | null) {
    void this.router.navigate([], { queryParams: { status }, queryParamsHandling: 'merge' });
  }

  protected reload() {
    void this.store.load(this.store.filters());
  }
}
