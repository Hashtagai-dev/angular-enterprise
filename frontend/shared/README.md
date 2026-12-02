# shared/
- `ui/`: design-system components built on Angular CDK (or Material themed with tokens): button,
  icon button, form field with error slot, select, date picker, table with sort/pagination,
  dialog, drawer, toast, empty state, skeleton. Each one accessible (keyboard, focus, ARIA) and documented in Storybook.
- `util/`: money formatting from minor units, date helpers (UTC in, local display), validators,
  `trackBy` helpers, typed route params.
Nothing in `shared/` imports from `features/`.
