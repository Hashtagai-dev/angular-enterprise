# Blueprint: angular-enterprise

A large Angular application that stays maintainable with many features and many developers:
standalone components, feature-based structure with enforced boundaries, signals for state,
a typed API layer, auth and error handling in interceptors, typed forms, a design system,
SSR for public pages, accessibility, i18n and tests at three levels.

Use it alone or with a product Blueprint (`#saas-starter`, `#ecommerce`, `#banking-core`) that
describes the screens and the API.

## Read only what the request needs
Always start with `architecture/overview.md` and `architecture/anti-patterns.md`.

| Request | Then read |
|---|---|
| New app from scratch | `architecture/` → `frontend/structure.md` → `frontend/core/` → `frontend/features/orders/` → `infra/` |
| New feature | `frontend/features/orders/` → skill `new-feature` |
| State management | `architecture/decisions/002-state.md` → `frontend/features/orders/data-access/` |
| Auth, HTTP, errors | `frontend/core/` |
| Forms | `frontend/features/orders/ui/order-form.component.ts` |
| Performance, SSR | `architecture/decisions/003-rendering.md` |

## Map
```
angular-enterprise/
├── architecture/   overview, security, anti-patterns, references, decisions
├── frontend/       structure, core/, shared/, features/ (complete example), design/
├── api/            how the app talks to the backend
├── infra/          build, CI, runtime config, deployment
├── skills/         tasks the agent can run
└── workflows/      processes
```

## Rules
- Reference, not a template: adapt to the Angular version in the project (examples target v19+).
- Standalone components, `OnPush`, signals, `inject()`, functional guards/interceptors.
- A feature never imports another feature's internals; shared code goes to `shared/` or a library.
- Components do not call `HttpClient`; data-access services/stores do.
# angular-enterprise
