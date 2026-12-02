import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import type { Order, OrderStatus } from '../data-access/order.model';

/** Presentational: no services, no HTTP. Inputs in, outputs out. */
@Component({
  selector: 'app-order-table',
  imports: [CurrencyPipe, DatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label>
      Status
      <select [value]="status() ?? ''" (change)="statusChange.emit($any($event.target).value || null)">
        <option value="">All</option>
        @for (option of statuses; track option) {
          <option [value]="option">{{ option }}</option>
        }
      </select>
    </label>

    <table [attr.aria-busy]="loading()">
      <caption class="visually-hidden">Orders</caption>
      <thead>
        <tr><th scope="col">Number</th><th scope="col">Customer</th><th scope="col">Status</th><th scope="col">Total</th><th scope="col">Created</th></tr>
      </thead>
      <tbody>
        @for (order of orders(); track order.id) {
          <tr (click)="open.emit(order.id)" (keydown.enter)="open.emit(order.id)" tabindex="0">
            <td>{{ order.number }}</td>
            <td>{{ order.customerName }}</td>
            <td>{{ order.status }}</td>
            <td>{{ +order.total.amount / 100 | currency: order.total.currency }}</td>
            <td>{{ order.createdAt | date: 'mediumDate' }}</td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class OrderTableComponent {
  readonly orders = input.required<Order[]>();
  readonly loading = input(false);
  readonly status = input<OrderStatus | null>(null);
  readonly statusChange = output<OrderStatus | null>();
  readonly open = output<string>();

  protected readonly statuses: OrderStatus[] = ['draft', 'submitted', 'approved', 'rejected'];
}
