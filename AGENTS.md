<!-- BEGIN:next-octane-agent-rules -->
# This Project Uses Official Octane UI Engine

This repository is **`next-octane`**, built with **Next.js 16 (Turbopack)** and the official **Octane UI Engine** (`octane` ^0.1.18 by Dominic Gannaway, successor to Inferno JS) alongside `@octanejs/rspack-plugin`.

## Mandatory Architecture & Coding Conventions:

1. **Official Engine Import**:
   - Project UI framework engine is **`octane`** (`npm i octane`).
   - Import compatibility wrappers from **`octane/react`** (`<OctaneCompat>`).
   - Do NOT import deprecated `octanejs` signals package.

2. **Subtree Hosting (`OctaneCompat`)**:
   - Wrap Octane island components inside `<OctaneCompat>` from `octane/react` inside React 19 / Next.js 16 trees.

3. **Compiler & Loader Configuration**:
   - `next.config.ts` must maintain `@octanejs/rspack-plugin/loader` configuration under `webpack` and `optimizePackageImports: ["octane"]`.

4. **Octane Native Directives & Conventions**:
   - Embrace Octane's native template directives (`@if`, `@else`, `@for`, `@switch`, `@case`, `@try`) and fine-grained reactivity patterns.
<!-- END:next-octane-agent-rules -->
