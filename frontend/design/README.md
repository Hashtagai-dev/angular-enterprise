# design/
- Design tokens as CSS custom properties (`--color-surface`, `--space-3`, `--radius-2`,
  `--font-size-body`), light and dark themes, used by every component.
- 4/8-px spacing scale, type scale, max line length, focus ring visible everywhere.
- Accessibility: WCAG 2.2 AA contrast, keyboard paths for every action, `aria-live` for toasts,
  forms with labels and error text linked by `aria-describedby`.
- i18n: `@angular/localize` (build per locale) or a runtime library (Transloco) when languages
  change without rebuild; dates, numbers and currencies through Intl pipes.
