# Next-Octane

> High-Performance, Zero Virtual DOM Reactive Application Template for Next.js 16 (Turbopack) & OctaneJS Signals.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.12-black?style=flat-square&logo=next.js)](https://nextjs.org/) [![Turbopack](https://img.shields.io/badge/Engine-Turbopack-blueviolet?style=flat-square)](https://nextjs.org/docs/app/api-reference/turbopack) [![OctaneJS](https://img.shields.io/badge/Reactivity-OctaneJS_Signals-ff007f?style=flat-square)](https://octanejs.org) [![Runtime](https://img.shields.io/badge/Runtime-Bun-fbf0df?style=flat-square&logo=bun)](https://bun.sh) [![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

---

## 📌 Overview

**`next-octane`** is an enterprise-ready starter architecture combining the server-side capabilities and routing of **Next.js 16 (App Router)** with the fine-grained, zero Virtual DOM reactivity of **OctaneJS Signals**. 

Unlike traditional React applications that trigger full Virtual DOM diffing cycles on every state update, `next-octane` mutates target HTML DOM nodes directly via fine-grained signal subscriptions (`createSignal` & `createEffect`).

---

## 🚀 Key Architectural Advantages

- **⚡ Zero Virtual DOM Overhead**: Direct DOM node mutations bypass React component re-renders completely during reactive signal updates.
- **🛡️ Full Next.js 16 & Turbopack SSR Compatibility**: Pre-rendered on the server side and hydrated cleanly without hydration mismatches or compiler errors.
- **⌨️ Keyboard-Driven Controls**: Native event handlers bound to tactile keyboard shortcuts (<kbd>C</kbd>, <kbd>D</kbd>, <kbd>S</kbd>, <kbd>A</kbd>, <kbd>R</kbd>).
- **🧩 Enterprise Component Suite**: Includes a type-safe, signal-compatible `Button` component supporting loading states, links, and design variants.

---

## 🏗️ Reactive Architecture Flow

```mermaid
flowchart LR
    A[User Action / Keypress] --> B(OctaneJS Signal Mutation: set)
    B --> C{Octane Effect Observer}
    C -->|Bypasses React VDOM| D[Direct DOM Ref Mutation: textContent]
    C -->|0x Re-render| E[Component Remains Un-rendered]
```

---

## 💻 Quick Start Guide

### Prerequisites

Ensure you have **[Bun](https://bun.sh/)** installed on your system.

### 1. Installation

Clone the repository and install dependencies using Bun:

```bash
bun install
```

### 2. Development

Run the development server with Turbopack acceleration:

```bash
bun dev
```

The application will be available at `http://localhost:3000`.

### 3. Production Build

Compile the application for production:

```bash
bun run build
bun start
```

---

## 📁 Repository Structure

```text
next-octane/
├── app/
│   ├── components/
│   │   ├── Button.tsx          # Type-safe, Signal-compatible Button component
│   │   ├── CounterDisplay.tsx  # Self-contained OctaneJS Signals & Live State Node
│   │   └── CounterButton.tsx   # Action mutator controls & keyboard shortcut listeners
│   ├── globals.css             # Base CSS tokens & glassmorphism styling
│   ├── layout.tsx              # Root HTML layout & next-octane metadata
│   └── page.tsx                # Main application page
├── public/
│   └── hero-banner.jpg         # Hero visual asset
├── next.config.ts              # Next.js 16 configuration (Turbopack + OctaneJS)
├── package.json                # Project manifest & Bun scripts
└── README.md                   # Technical documentation
```

---

## 📖 Usage & Code Pattern

### Declaring Signals & Effects

```typescript
import { createSignal, createEffect, get, set } from 'octanejs';

// 1. Declare Fine-Grained Reactive Signals
export const countSignal = createSignal(100);
export const statusSignal = createSignal("Aktif");

// 2. Register Direct DOM Effect
createEffect(() => {
  console.log('Current count value:', get(countSignal));
}, [countSignal]);

// 3. Mutate Signal Value (Triggers Direct Target Node Update)
set(countSignal, get(countSignal) + 1);
```

---

## 📄 License

This project is open-source software licensed under the **[MIT License](LICENSE)**.
