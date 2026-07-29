# next-octane

> High-Performance, Next-Gen UI Application Template for Next.js 16 (Turbopack) & Octane Engine.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.12-black?style=flat-square&logo=next.js)](https://nextjs.org/) [![Turbopack](https://img.shields.io/badge/Engine-Turbopack-blueviolet?style=flat-square)](https://nextjs.org/docs/app/api-reference/turbopack) [![Octane](https://img.shields.io/badge/UI_Engine-Octane-ff007f?style=flat-square)](https://github.com/octanejs/octane) [![Runtime](https://img.shields.io/badge/Runtime-Bun-fbf0df?style=flat-square&logo=bun)](https://bun.sh) [![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

---

## 📌 Overview

**`next-octane`** is an enterprise-ready starter architecture combining the server-side capabilities and routing of **Next.js 16 (App Router)** with the high-performance UI framework engine of **Octane** (the successor to Inferno JS created by Dominic Gannaway).

---

## 🚀 Key Architectural Advantages

- **⚡ High-Performance UI Engine**: Built on the official `octane` UI engine (`npm i octane`).
- **🛡️ Full Next.js 16 & Turbopack SSR Compatibility**: Integrates cleanly using `<OctaneCompat>` from `octane/react`.
- **⌨️ Keyboard-Driven Controls**: Native event handlers bound to tactile keyboard shortcuts (<kbd>C</kbd>, <kbd>D</kbd>, <kbd>S</kbd>, <kbd>A</kbd>, <kbd>R</kbd>).
- **🧩 Enterprise Component Suite**: Includes a type-safe `Button` component supporting loading states, links, and design variants.

---

## 💻 Quick Start Guide

### Prerequisites

Ensure you have **[Bun](https://bun.sh/)** installed on your system.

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

## 📁 Repository Structure

```text
next-octane/
├── app/
│   ├── components/
│   │   ├── Button.tsx          # Type-safe Button component
│   │   ├── CounterDisplay.tsx  # Octane Live State Display Node
│   │   ├── CounterButton.tsx   # Action mutator controls & keyboard shortcut listeners
│   │   └── CounterSection.tsx # OctaneCompat wrapper section
│   ├── globals.css             # Base CSS tokens & glassmorphism styling
│   ├── layout.tsx              # Root HTML layout & next-octane metadata
│   └── page.tsx                # Main application page
├── public/
│   └── hero-banner.jpg         # Hero visual asset
├── next.config.ts              # Next.js 16 configuration (Turbopack + Octane)
├── package.json                # Project manifest & Bun scripts
└── README.md                   # Technical documentation
```

---

## 📖 Usage Example

```tsx
import { OctaneCompat } from 'octane/react';
import { CounterDisplay } from './components/CounterDisplay';

export function MySection() {
  return (
    <OctaneCompat>
      <CounterDisplay count={100} />
    </OctaneCompat>
  );
}
```

---

## 📄 License

This project is open-source software licensed under the **[MIT License](LICENSE)**.
