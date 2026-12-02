import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import type { CreateOrderInput, Order, OrderFilters, OrdersPage } from './order.model';

@Injectable({ providedIn: 'root' })
export class OrdersApi {
  private readonly http = inject(HttpClient);

  list(filters: OrderFilters, cursor: string | null) {
    let params = new HttpParams().set('limit', 50);
    if (filters.status) params = params.set('status', filters.status);
    if (filters.search) params = params.set('q', filters.search);
    if (cursor) params = params.set('cursor', cursor);
    return this.http.get<OrdersPage>('/api/v1/orders', { params });
  }

  get(id: string) {
    return this.http.get<Order>(`/api/v1/orders/${encodeURIComponent(id)}`);
  }

  create(input: CreateOrderInput, idempotencyKey: string) {
    return this.http.post<Order>('/api/v1/orders', input, { headers: { 'Idempotency-Key': idempotencyKey } });
  }
}
