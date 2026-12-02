# infra/
| Topic | Rule |
|---|---|
| Build | `ng build` with budgets; one artefact for all environments |
| Runtime config | `public/config.json` replaced at deploy (or served by the backend); contains public values only |
| Hosting | Static files behind a CDN with long cache for hashed files and no-cache for `index.html` and `config.json`; SSR apps on Node behind the CDN |
| Security headers | CSP with nonce, HSTS, X-Content-Type-Options, Referrer-Policy, frame-ancestors |
| CI | install → lint (incl. boundaries) → unit tests → build → e2e (Playwright) → bundle size check; Nx `affected` in monorepos |
| Monitoring | Error tracking with source maps (uploaded privately), Core Web Vitals (RUM) |
| Updates | `ng update` every major within a few months; Renovate for the rest |
