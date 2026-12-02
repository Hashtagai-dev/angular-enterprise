# Structure (single app; same rules map to Nx libraries)
```
src/
├── main.ts
├── app/
│   ├── app.config.ts           providers: router, http + interceptors, hydration, error handler
│   ├── app.routes.ts           shell + lazy features
│   ├── core/                   auth/, http/ (interceptors), errors/, layout/, config/
│   ├── shared/
│   │   ├── ui/                 design-system components (button, field, table, dialog…)
│   │   └── util/               pipes, validators, date/money helpers
│   └── features/
│       └── orders/
│           ├── orders.routes.ts
│           ├── pages/          orders-list.page.ts, order-detail.page.ts (smart)
│           ├── ui/             order-table.component.ts, order-form.component.ts (presentational)
│           ├── data-access/    orders.api.ts, orders.store.ts, order.model.ts
│           └── orders.spec…    tests next to files
├── environments/               only build-time flags; URLs come from runtime config
└── styles/                     tokens.css, theme
public/config.json              runtime config per environment
e2e/                            Playwright
```
Naming: `kebab-case.type.ts` (`orders-list.page.ts`, `orders.store.ts`); selectors with app prefix.
