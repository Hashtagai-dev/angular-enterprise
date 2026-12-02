---
name: new-feature
description: Create a new lazy-loaded Angular feature with routes, a signal store, an API service, smart pages, presentational components and tests, respecting the boundaries.
---

# Create a feature
1. Folder `features/<name>/` with `pages/`, `ui/`, `data-access/`; routes file exporting `<NAME>_ROUTES`.
2. Register lazily in `app.routes.ts` with `canMatch` for its permission.
3. `data-access`: models (from OpenAPI), `<name>.api.ts` (HTTP only), `<name>.store.ts` (signals, status, error, methods).
4. Pages: read URL inputs, call store methods, pass signals to ui components.
5. UI components: `input()`/`output()`, `OnPush`, no services, accessible markup.
6. Tests: store with `HttpTestingController`; one component test with Testing Library; one Playwright path.
7. Add lint tags/scope for the new feature.
