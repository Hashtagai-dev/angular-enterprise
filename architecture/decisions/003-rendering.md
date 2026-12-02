# 003: Rendering and performance

- Internal apps (back-office, dashboards): client-side rendering is fine.
- Public pages (marketing, catalog, profiles): SSR with hydration (`provideClientHydration` with
  event replay) and route-level render mode (prerender static pages).
- `@defer` for heavy below-the-fold parts (charts, editors); `NgOptimizedImage` for images.
- Budgets in `angular.json`; bundle analysis in CI; virtual scroll for long lists.
- Zoneless change detection when all components are OnPush/signals and libraries support it.
