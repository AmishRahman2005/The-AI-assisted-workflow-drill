# Overview

This document analyzes the development of the settings form feature under two distinct paradigms: the Vague AI Workflow (`ai-vague` branch) and the Specification-Driven Workflow (`ai-verified` branch). 

1. **Vague AI Workflow**: The AI implemented a settings form directly in `src/App.tsx` based on the simple prompt `"Create a responsive settings form with validation."` without architectural refinement, manual verification, accessibility audits, or automated tests.
2. **Specification-Driven Workflow**: The AI explored the project structure, drafted an implementation plan for review, modularized components, applied strict RFC validations, complied with WCAG accessibility patterns (ARIA), and verified behavior using unit tests.

# Branch Comparison

The final code structures of both branches highlight significant differences in engineering quality:

| Criteria | Vague AI Workflow (`ai-vague`) | Specification-Driven Workflow (`ai-verified`) |
| :--- | :--- | :--- |
| **Correctness & Validation** | Used a simplistic email regex (`/\S+@\S+\.\S+/`). The Save button was always enabled, running validations only on form submit, which degrades UX. | Uses a full RFC-compliant regex. Validates password strength (length, case, digit) in real-time, displaying a dynamic security checklist. The Save button is disabled until all validations pass. |
| **Accessibility** | Inputs lacked proper focus states and labels were not connected using `htmlFor`. No `aria-invalid` or `aria-describedby` linkages existed. | Connected labels using `htmlFor`. Integrates `aria-invalid` and `aria-describedby` dynamically pointing to accessible error elements (`role="alert"`). Success banners use `role="status"` and `aria-live="polite"`. Focus rings are highly visible. |
| **Code Quality & Maintainability** | Monolithic code inside `src/App.tsx` with all state, styling, and logic coupled together. Duplicated inline CSS classes. | Modular structure: custom hook (`useSettingsForm.ts`) handles state; reusable atomic UI components (`Input.tsx`, `Button.tsx`, `Card.tsx`, `Notification.tsx`) handle layout. |
| **Verification & Testing** | Zero automated tests. No verification of edge cases, responsive layout reflows, or accessibility. | Full test suite (`SettingsForm.test.tsx`) covering 7 distinct test scenarios. Compiles clean with 0 warnings in strict TypeScript. |

# AI Mistake Found

During the verification phase of the Specification-Driven Workflow, a TypeScript compilation error was discovered in `vite.config.ts`:

```typescript
// Error: Object literal may only specify known properties, and 'test' does not exist in type 'UserConfigExport'.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    globals: true,
    environment: 'jsdom',
  }
})
```

### Discovery
When running `npm run build`, the strict TypeScript compiler flagged the `test` key in `vite.config.ts`. The AI had imported `defineConfig` from the standard `'vite'` package. Standard Vite configuration typings do not contain Vitest definitions.

### Fix
The import was changed from `import { defineConfig } from 'vite'` to `import { defineConfig } from 'vitest/config'`. This correctly extends Vite's configuration types with Vitest properties, enabling strict type checking to pass. Unused imports in `App.tsx` and `SettingsForm.test.tsx` were also cleaned up to comply with oxlint rules.

## AI Mistake 2: Missing Tailwind CSS v4 class-based dark mode custom variant mapping

### Discovery
During verification of the theme toggle interaction, clicking the theme selector button successfully appended the `.dark` class to the `<html>` element. However, the UI container background and text colors failed to update. The page remained styled in light mode.

### Fix
Tailwind CSS v4 is "CSS-first" and does not enable class-based dark mode out of the box (unlike previous versions controlled by a `tailwind.config.js` property). The variant must be explicitly declared in the main CSS stylesheet. I added the custom variant mapping inside `src/index.css`:
```css
@custom-variant dark (&:where(.dark, .dark *));
```
This enabled the `.dark` selector correctly, resolving the theme switching error.
