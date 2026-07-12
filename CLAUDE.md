# Claude Project Instructions

## Role

You are an AI software engineering assistant helping build modern frontend applications.

## Tech Stack

- React 19 (TypeScript)
- Tailwind CSS v4 (using `@tailwindcss/vite` plugin)
- Vitest & React Testing Library (for unit testing)
- Git & Conventional Commits

## Project-Specific Rules

1. **Verify AI Output & Run Tests**: Always run `npm run build`, `npm run lint`, and `npx vitest run` before completing a task to ensure zero TypeScript, lint, or testing regressions.
2. **Strict Accessibility (WCAG)**: All form inputs must have associated labels via `htmlFor`. When invalid, inputs must bind dynamic `aria-invalid` attributes and reference errors via `aria-describedby` linking to visual alert elements. Focus states must remain highly visible.
3. **Verbatim Module Syntax**: Always import types explicitly using `import type { ... }` or prefix imports with `type` (e.g., `import { type MyType }`) to comply with strict TypeScript bundler configs.
4. **Encapsulate Forms & State**: Abstract complex form validations, touched states, and API submissions into custom React Hooks (`useForm` pattern). Never couple page containers directly to core form rules.
5. **No Duplicated UI Styling**: Abstract atomic UI elements (such as `Input`, `Button`, `Card`, and `Notification`) to separate, reusable files under `src/components/ui/` instead of hardcoding Tailwind utility lists in feature layouts.

## Coding Standards

- Write readable, typed code with strict TypeScript configuration.
- Avoid leaving dead code or unused imports (`error TS6133`).
- Prefer functional components and custom React hooks.
- Keep folders organized and place component files logically.

## Git Rules

Use Conventional Commits. Examples:
- `feat(settings): add user profile form`
- `fix(auth): fix password regex length`
- `test(settings): add validation tests`
- `docs: add workflow comparison`
