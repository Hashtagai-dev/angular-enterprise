# api/ — talking to the backend
- Generate TypeScript models (and optionally services) from the backend's OpenAPI spec in CI
  (`openapi-typescript` or `ng-openapi-gen`); never hand-write types that can drift.
- Base URL from runtime config; all calls through `/api/…` prefixed paths rewritten by the interceptor.
- Errors as RFC 9457 problem details: map `errors` (field → message) to form `serverErrors`.
- Lists: cursor pagination; filters mirrored in the URL.
- Mutations that create/charge send an `Idempotency-Key` generated when the form opens.
- Real-time updates (WebSocket/SSE) feed the same stores, never components directly.
