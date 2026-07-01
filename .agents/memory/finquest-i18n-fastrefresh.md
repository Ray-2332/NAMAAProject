---
name: i18n Fast Refresh split
description: Why the language context/hook lives in a separate module from the provider + translations.
---

The React context object and the `useLang` hook live in a **component-free** module (`src/lib/i18n-context.ts`), separate from the `LangProvider` component and the large translations map (`src/lib/i18n.tsx`, which exports ONLY the provider component).

**Why:** When the context/hook, the provider component, and the frequently-edited translations all lived in one `.tsx` file, Vite React Fast Refresh flagged it incompatible ("useLang export is incompatible"). Every translation edit re-executed the module and created a NEW context object while already-rendered consumers still held the OLD one, so `useContext` returned undefined and threw "useLang must be used within a LangProvider". It only surfaced during dev HMR; a full reload masked it.

**How to apply:** A file that exports a React component must export ONLY components (Fast Refresh rule). Keep contexts, hooks, and constants in their own module. Consumers import `useLang` from `@/lib/i18n-context`; only the app root imports `LangProvider` from `@/lib/i18n`.
