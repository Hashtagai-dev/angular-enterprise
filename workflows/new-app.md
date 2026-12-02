# New app
1. `ng new` (standalone, strict, SCSS/CSS, SSR only if public pages) or Nx workspace for several apps.
2. ESLint + boundaries rules; Prettier.
3. `core/`: runtime config, auth (BFF/cookies), interceptors, error handler, shell layout.
4. `shared/ui` foundations: tokens, button, form field, dialog, toast.
5. First feature with skill `new-feature`.
6. CI with unit, e2e and budgets; deploy with runtime config.
