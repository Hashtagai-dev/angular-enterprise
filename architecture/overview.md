# Overview

## Library types (Nx-style tags, also valid without Nx)
| Type | Contains | May import |
|---|---|---|
| `feature` | Routed pages (smart components), feature routes | ui, data-access, util |
| `ui` | Presentational components: inputs in, outputs out, no services | ui, util |
| `data-access` | API services, stores (signals), models | data-access, util |
| `util` | Pure functions, pipes, validators | util |
| `core` (app-level, once) | Interceptors, error handler, auth, layout shell, app config | everything shared |

Scopes (`scope:orders`, `scope:customers`, `scope:shared`) prevent features from reaching into each
other. Enforced with `@nx/enforce-module-boundaries` or `eslint-plugin-boundaries`.

## Data flow
```
route → feature page (smart) ──reads signals──► store (data-access) ──► API service ──► HttpClient
             │                                     ▲
             └─ passes data to ui components ──────┘ (outputs → page → store methods)
```
- Server state lives in stores (signals), loaded by the page on route activation.
- UI state (open panels, form drafts) stays in the component.
- URL is state too: filters, pagination and selected tabs live in query params.

## App shell
`core/` provides the layout (header, nav, user menu), auth bootstrap, global error handling,
toasts, and the router outlet. Features are lazy-loaded with `loadChildren`/`loadComponent`.
