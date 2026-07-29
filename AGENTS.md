<!-- BEGIN:next-octane-agent-rules -->
# This Project Uses Native TSRX with Octane UI Engine

This repository is **`next-octane`**, built with **Next.js 16 (Turbopack)**, the official **Octane UI Engine** (`octane` ^0.1.18 by Dominic Gannaway), and **native TSRX syntax** compiled via `@octanejs/rspack-plugin/loader`.

## Mandatory Architecture & Coding Conventions

### 1. File Extensions
- **`.tsx`** — Only for Next.js App Router pages (`page.tsx`, `layout.tsx`). These are React host files.
- **`.tsrx`** — All UI components. These are compiled by Octane/TSRX loader.

### 2. TSRX Native Syntax (`.tsrx` files)
- **`@{}` statement container** — All component bodies use `@{ {} }` instead of `return()`.
- **`class=`** — Never `className=` in `.tsrx` files.
- **`@if`/`@else`/`@for`** — Use template directives instead of ternary/`.map()`.
- **JS comments** — Use `// comment` instead of `{/* JSX comment */}`.
- **`&{}` lazy destructuring** — Use for props that need reactive access (Solid/Vue/Ripple targets).
- **No `useCallback`** — Plain functions; Octane compiler infers dependencies from closure.
- **No dependency arrays** — `useEffect(() => {})` without `[deps]`; Octane compiler derives them.
- **No `return()`** — Component body ends with JSX directly inside `@{}`.

### 3. React Host Pages (`.tsx` files)
- Use `className=` (React convention).
- Use `return()` (React convention).
- Wrap Octane islands with `<OctaneCompat component={...} />` from `octane/react`.
- Only the host page imports `OctaneCompat`; nested `.tsrx` components call each other directly.

### 4. Imports
- Import hooks from **`octane`** — `import { useState, useEffect } from 'octane'`.
- Import JSX runtime from **`octane/react`** — `import { OctaneCompat } from 'octane/react'`.
- Do NOT import from `react` for hooks (only for types like `ReactNode` when needed).
- Do NOT import deprecated `octanejs` signals package.

### 5. Compiler & Loader Configuration
- `next.config.ts` must maintain `@octanejs/rspack-plugin/loader` under `webpack` and turbopack rules.
- `optimizePackageImports: ["octane"]` must be present.
- `tsconfig.json` must include `"**/*.tsrx"` in `include` and the `@tsrx/typescript-plugin` plugin.

### 6. VS Code Setup
- Install **TSRX for VS Code** extension (`Ripple-TS.ripple-ts-vscode-plugin`).
- Install **`@tsrx/typescript-plugin`** as dev dependency.
- `.vscode/settings.json` must configure `typescript.tsdk` to workspace SDK.

### 7. Octane Hooks Reference
All hooks from `octane` API — key ones:

| Hook | Usage |
|---|---|
| `useState` | Local state |
| `useEffect` | Side effects (no deps array needed) |
| `useRef` | DOM references |
| `useMemo` | Memoized values (no deps array needed) |
| `useCallback` | **Not needed** — use plain functions instead |
| `useEffectEvent` | Stable event references |
| `useBatch` | Batch multiple state updates |
| `useOptimistic` | Optimistic UI |
| `useActionState` | Form action state |
| `useTransition` | Non-blocking transitions |
| `useDeferredValue` | Deferred rendering |
| `ErrorBoundary` | Octane native error boundary |
| `Suspense` | Octane native suspense |

### 8. Example: Native TSRX Component

```tsrx
export function Counter(&{ initial = 0 }: { initial?: number }) @{
  const [count, setCount] = useState(initial);

  function increment() {
    setCount((prev: number) => prev + 1);
  }

  @if (count > 0) {
    <span class="text-green-500">Count: {count}</span>
  } @else {
    <span class="text-slate-400">Click to start</span>
  }

  <button onClick={increment} class="btn">+1</button>
}
```

### 9. Example: React Host Page

```tsx
'use client';
import { OctaneCompat } from 'octane/react';
import { Counter } from './Counter.tsrx';

export default function Page() {
  return (
    <main>
      <OctaneCompat component={Counter} props={{ initial: 10 }} />
    </main>
  );
}
```

### 10. Forbidden Patterns in `.tsrx`
- ❌ `return (...)` — Use `@{}` body instead
- ❌ `className` — Use `class=`
- ❌ `{/* JSX comment */}` — Use `// JS comment`
- ❌ `useCallback(() => {...}, [deps])` — Use plain `function`
- ❌ `useEffect(() => {...}, [deps])` — Remove deps array
- ❌ `import { ... } from 'react'` — Use `from 'octane'`
- ❌ Nested ternaries in `@{}` body — Extract to helper functions outside `@{}`

### 11. Valid Patterns in `.tsx` (React Host)
- ✅ `return (...)` — React convention
- ✅ `className` — React convention
- ✅ `import { ... } from 'react'` — Types only
- ✅ `<OctaneCompat component={...} />` — Bridge to Octane
<!-- END:next-octane-agent-rules -->
