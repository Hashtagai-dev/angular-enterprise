import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import type { Order, OrderFilters } from './order.model';
import { OrdersApi } from './orders.api';

type Status = 'idle' | 'loading' | 'loaded' | 'error';

/**
 * Feature store with plain signals (NgRx SignalStore is a drop-in alternative).
 * State is private and writable; the outside world gets readonly signals and methods.
 */
@Injectable()
export class OrdersStore {
  private readonly api = inject(OrdersApi);

  private readonly state = signal({
    orders: [] as Order[],
    nextCursor: null as string | null,
    filters: { status: null, search: '' } as OrderFilters,
    status: 'idle' as Status,
    error: null as string | null,
  });
  private requestId = 0;

  readonly orders = computed(() => this.state().orders);
  readonly filters = computed(() => this.state().filters);
  readonly loading = computed(() => this.state().status === 'loading');
  readonly error = computed(() => this.state().error);
  readonly hasMore = computed(() => this.state().nextCursor !== null);
  readonly empty = computed(() => this.state().status === 'loaded' && this.state().orders.length === 0);

  async load(filters: OrderFilters): Promise<void> {
    const id = ++this.requestId; // a newer request wins over a slower older one
    this.state.update((s) => ({ ...s, filters, status: 'loading', error: null }));
    try {
      const page = await firstValueFrom(this.api.list(filters, null));
      if (id !== this.requestId) return;
      this.state.update((s) => ({ ...s, orders: page.items, nextCursor: page.nextCursor, status: 'loaded' }));
    } catch {
      if (id !== this.requestId) return;
      this.state.update((s) => ({ ...s, status: 'error', error: 'Could not load orders.' }));
    }
  }

  async loadMore(): Promise<void> {
    const { nextCursor, filters, status } = this.state();
    if (!nextCursor || status === 'loading') return;
    this.state.update((s) => ({ ...s, status: 'loading' }));
    const page = await firstValueFrom(this.api.list(filters, nextCursor));
    this.state.update((s) => ({ ...s, orders: [...s.orders, ...page.items], nextCursor: page.nextCursor, status: 'loaded' }));
  }
}
