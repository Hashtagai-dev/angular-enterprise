# Security

| Concern | Rule |
|---|---|
| XSS | Rely on Angular's sanitization; never `bypassSecurityTrust*` with user data; no `innerHTML` with untrusted HTML unless sanitized |
| Tokens | Prefer HttpOnly cookies set by the backend (BFF pattern). If tokens are needed in the browser, keep them in memory, not localStorage |
| CSRF | With cookies: `withXsrfConfiguration()` + backend validation |
| CSP | Strict CSP with nonces (`ngCspNonce`/`CSP_NONCE`); no inline scripts |
| Route guards | UX only; the API enforces permissions on every call |
| Secrets | None in the bundle; runtime config contains public values only |
| Dependencies | Lockfile, `npm audit`/Renovate, avoid unmaintained libraries |
| Open redirects | Validate `returnUrl` against same-origin paths after login |
