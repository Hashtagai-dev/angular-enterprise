---
name: frontend-review
description: Review Angular code for boundary violations, state and change-detection problems, accessibility, security and missing tests.
---

# Angular review
Report file:line for each problem.
- Feature imports only its own files, `shared/` and `core/` public APIs.
- No `HttpClient` in components; stores expose readonly signals.
- `OnPush`; no heavy work in templates; `track` in every `@for`.
- No manual subscriptions without `takeUntilDestroyed`; no nested subscribes.
- Typed forms; server errors mapped to fields.
- No `bypassSecurityTrust*` with user data; no tokens in localStorage.
- Labels, focus, keyboard, contrast; `aria-live` for async messages.
- Tests for store logic and the main user path.
