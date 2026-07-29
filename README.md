# next-octane

> High-Performance, Next-Gen UI Application Template for Next.js 16 (Turbopack) & Octane Engine.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.12-black?style=flat-square&logo=next.js)](https://nextjs.org/) [![Turbopack](https://img.shields.io/badge/Engine-Turbopack-blueviolet?style=flat-square)](https://nextjs.org/docs/app/api-reference/turbopack) [![Octane](https://img.shields.io/badge/UI_Engine-Octane-ff007f?style=flat-square)](https://github.com/octanejs/octane) [![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

---

## 📌 Overview

**`next-octane`** is a starter architecture combining the server-side capabilities of **Next.js 16 (App Router)** with **Octane** (successor to Inferno JS by Dominic Gannaway) and **TSRX** (TypeScript Render Extensions) — using native TSRX syntax for all UI components.

All UI components are written in `.tsrx` using native TSRX idioms: `@{}` statement containers, `@if`/`@for` directives, `class=`, lazy destructuring, and automatic dependency inference — compiled via `@octanejs/rspack-plugin/loader`.

---

## 🚀 Key Features

- **⚡ Octane Engine**: High-performance UI runtime with automatic dependency inference — no manual dependency arrays needed.
- **🧩 Native TSRX Syntax**: All components use `@{}`, `@if`/`@for`, `class=`, and `&{}` lazy destructuring.
- **🛡️ Next.js 16 Turbopack**: Full SSR compatibility via `<OctaneCompat>` from `octane/react`.
- **⌨️ Keyboard-Driven Controls**: Native event handlers bound to tactile shortcuts (<kbd>C</kbd>, <kbd>D</kbd>, <kbd>S</kbd>, <kbd>A</kbd>, <kbd>R</kbd>).
- **🗂️ Enterprise Table Component**: Full-featured data table with sorting, filtering, bulk actions, pagination, and row selection.

---

## 💻 Quick Start

### Prerequisites

```bash
# Ensure Bun is installed
bun --version
```

### 1. Installation

```bash
bun install
```

### 2. Development

```bash
bun dev
```

### 3. Production Build

```bash
bun run build
bun start
```

---

## 🛠️ VS Code Setup

Before editing `.tsrx` files, install these VS Code extensions:

1. **TSRX for VS Code** — Search `Ripple-TS.ripple-ts-vscode-plugin` in Extensions panel (Ctrl+Shift+X) or install from [marketplace](https://marketplace.visualstudio.com/items?itemName=Ripple-TS.ripple-ts-vscode-plugin)

   This enables syntax highlighting for `@{}`, `@if`/`@for` directives, diagnostics, go-to-definition, and autocomplete for `.tsrx` files.

2. **Prettier** — For format-on-save support inside `.tsrx` files (optional but recommended).

After installing, the `.tsrx` files will have full syntax highlighting and editor support. Without this extension, `.tsrx` files will appear greyed out.

---

## 📁 Repository Structure

```text
next-octane/
├── app/
│   ├── components/
│   │   ├── Button.tsrx           # Enterprise Button (variants, loading, links)
│   │   ├── CounterButton.tsrx    # Action controls with keyboard shortcuts
│   │   ├── CounterDisplay.tsrx   # Live state display node
│   │   ├── CounterSection.tsrx   # Counter orchestrator
│   │   └── Table.tsrx           # Enterprise data table
│   ├── test/
│   │   ├── OctaneTestCard.tsrx   # Test playground card
│   │   ├── OctaneTestSection.tstsx# Test section with OctaneCompat host
│   │   └── page.tsx              # Test route (React host)
│   ├── globals.css               # Tailwind CSS + base tokens
│   ├── layout.tsx                # Root layout (React)
│   └── page.tsx                  # Main page (React host)
├── .vscode/
│   └── settings.json             # TSRX TS plugin + workspace SDK
├── next.config.ts                # Turbopack + Octane loader config
├── tsconfig.json                 # TypeScript config with TSRX plugin
├── AGENTS.md                     # AI agent coding rules
└── package.json
```

---

## 🧩 Architecture: Native TSRX

This project uses **native TSRX syntax** for all `.tsrx` components. The key patterns:

```tsrx
// Statement container — replaces return()
export function Counter() @{
  const [count, setCount] = useState(0);

  function increment() {
    setCount((prev: number) => prev + 1);
  }

  // @if directive — replaces ternary/&&
  @if (count > 0) {
    <div class="text-green-500">Positive</div>
  } @else {
    <div class="text-red-500">Zero or negative</div>
  }

  // @for directive — replaces .map()
  @for (const item of items; index i; key item.id) {
    <span>{item.name}</span>
  }

  <button onClick={increment}>Count: {count}</button>
}
```

---

## 📖 Usage Example

```tsx
// page.tsx (React host — must be .tsx for Next.js App Router)
'use client';

import { OctaneCompat } from 'octane/react';
import { OctaneTestSection } from './test/OctaneTestSection.tsrx';

export default function Page() {
  return (
    <main>
      <OctaneCompat component={OctaneTestSection} />
    </main>
  );
}
```

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (Turbopack) |
| UI Engine | Octane ^0.1.18 |
| Language | TSRX (`.tsrx`) |
| Compiler | `@octanejs/rspack-plugin/loader` |
| TypeScript Plugin | `@tsrx/typescript-plugin` |
| Styling | Tailwind CSS 4 |
| Runtime | Node.js >= 22 |

---

## 📄 License

This project is open-source software licensed under the **[MIT License](LICENSE)**.
