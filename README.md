# FlyRank FE-03: The AI-Assisted Workflow Drill

This repository contains the implementation of FlyRank Frontend Engineering Internship Assignment FE-03: "The AI-assisted workflow drill." 

It demonstrates the implementation of a responsive, accessible Settings Page feature using two separate development workflows (`ai-vague` and `ai-verified`).

## Tech Stack

- **React 19** (TypeScript)
- **Tailwind CSS v4** (using the `@tailwindcss/vite` plugin)
- **Vite** (build system)
- **Vitest & React Testing Library** (automated testing)
- **Lucide React** (icons)
- **Framer Motion** (animations)

---

## Features

- **Full Name, Email, Password, and Confirm Password fields** with real-time dynamic validations.
- **Strict Accessibility (WCAG compliant)**:
  - Form labels linked to inputs using `htmlFor`.
  - Dynamic `aria-invalid` properties when validations fail.
  - Linked error descriptions using `aria-describedby`.
  - Visible focus indicators.
  - Announcements on form submissions using `role="status"` and `aria-live="polite"`.
- **Responsive design** supporting Mobile, Tablet, and Desktop layouts.
- **Theme support**: Dark and light mode toggle.

---

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AmishRahman2005/The-AI-assisted-workflow-drill.git
   cd The-AI-assisted-workflow-drill
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

---

## Running the Application

### Development Server
Run the local dev server:
```bash
npm run dev
```

### Production Build & Preview
Build the production bundle and preview it locally:
```bash
npm run build
npm run preview
```

### Running Tests
Execute the Vitest automated test suite:
```bash
npm run test
# Or to run once:
npx vitest run
```

---

## Repository Structure

```
├── .gitignore
├── .oxlintrc.json
├── CLAUDE.md
├── LICENSE
├── README.md
├── WORKFLOW.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── src
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── components
│   │   ├── SettingsForm.tsx
│   │   └── ui
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Input.tsx
│   │       └── Notification.tsx
│   ├── hooks
│   │   └── useSettingsForm.ts
│   ├── test
│   │   └── setup.ts
│   └── __tests__
│       └── SettingsForm.test.tsx
```
