# core/
Provided once at app level: `app.config.ts` and `app.routes.ts` (they live in `src/app/`), `auth/guards.ts`, `http/interceptors.ts`.
Also expected: `RuntimeConfig` (fetches `/config.json`, exposes a readonly signal), `AuthService`
(session signal, `can(permission)`), `GlobalErrorHandler` (logs to the monitoring tool with the
route and user id, shows a toast), `ShellComponent` (layout), `Toasts`.
