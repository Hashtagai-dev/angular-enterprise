# orders feature (complete example)
| File | Role |
|---|---|
| `orders.routes.ts` | Lazy routes; providers scoped to the feature (store) |
| `data-access/order.model.ts` | Types that mirror the API (generated from OpenAPI when possible) |
| `data-access/orders.api.ts` | HTTP calls only |
| `data-access/orders.store.ts` | Signals state: list, filters, status, errors; methods |
| `pages/orders-list.page.ts` | Smart: reads URL params, calls store, passes data to ui |
| `ui/order-table.component.ts` | Presentational table |
| `ui/order-form.component.ts` | Typed reactive form with server error mapping |
| `data-access/orders.store.spec.ts` | Unit test with HttpTestingController |
