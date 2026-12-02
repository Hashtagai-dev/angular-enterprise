import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { OrdersStore } from './orders.store';

describe('OrdersStore', () => {
  let store: OrdersStore;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OrdersStore, provideHttpClient(), provideHttpClientTesting()],
    });
    store = TestBed.inject(OrdersStore);
    http = TestBed.inject(HttpTestingController);
  });

  it('loads orders and exposes loading and empty states', async () => {
    const done = store.load({ status: null, search: '' });
    expect(store.loading()).toBe(true);

    http.expectOne((request) => request.url === '/api/v1/orders').flush({ items: [], nextCursor: null });
    await done;

    expect(store.loading()).toBe(false);
    expect(store.empty()).toBe(true);
  });

  it('keeps the newest request when an older one answers later', async () => {
    const first = store.load({ status: 'draft', search: '' });
    const second = store.load({ status: 'approved', search: '' });
    const [old, latest] = http.match((request) => request.url === '/api/v1/orders');

    latest.flush({ items: [{ id: '2' }], nextCursor: null });
    old.flush({ items: [{ id: '1' }], nextCursor: null });
    await Promise.all([first, second]);

    expect(store.orders().map((order) => order.id)).toEqual(['2']);
  });
});
