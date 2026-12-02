---
name: new-ui-component
description: Add an accessible, reusable presentational component to the design system with tokens, tests and a Storybook story.
---

# Add a design-system component
1. Check the CDK first (overlay, a11y, listbox, menu…); build on it instead of from scratch.
2. Standalone, `OnPush`, `input()`/`output()`/`model()`; no services except CDK ones.
3. Styles only with design tokens; support light/dark.
4. Keyboard and screen reader behaviour following the WAI-ARIA pattern for that widget.
5. Story with all states (default, disabled, error, loading); unit test for inputs/outputs and keyboard.
