# PokerDash

> Mobile-first poker tournament browser with registration animations and an optimized triplet-matching algorithm.

![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?logo=vitest&logoColor=white)
![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow)

[![Deploy](https://img.shields.io/badge/▲_deployed_on-Vercel-black?logo=vercel&logoColor=white)](https://pokerdash-app.vercel.app)

## Features

- **2,600+ tournaments** --- Browse a full tournament catalog with flags, game types, buy-ins, and prize pools
- **Virtual scroll** --- Only ~20 DOM rows rendered out of 2,603 (TanStack Virtual)
- **Registration animation** --- Tap a tournament to register with a chip-bounce animation (Framer Motion)
- **Triplet filter** --- Find 3 compatible tournaments within a budget, no time overlap (optimized with pruning)
- **Accessible** --- Semantic HTML, ARIA labels, keyboard navigation, 44x44px touch targets (WCAG AA)
- **Mobile-first** --- Designed for iPhone 12 Pro (390x844), responsive portrait layout

## Tech Stack

| Layer      | Technology                 | Why                                                 |
| ---------- | -------------------------- | --------------------------------------------------- |
| Build      | Vite 5                     | Fast HMR, native ESM                                |
| UI         | React 18 + TypeScript 5    | Type-safe component model                           |
| Styling    | Tailwind CSS 4             | `@theme` design tokens, utility-first               |
| Components | Base UI 1.2                | Headless, accessible primitives (Drawer, Slider)    |
| Animation  | Framer Motion 12           | Declarative chip-bounce and exit animations         |
| Virtual    | TanStack Virtual 3         | List virtualization --- ~20 visible rows from 2,603 |
| Validation | Zod 4                      | Runtime schema validation for tournament data       |
| Variants   | CVA                        | Type-safe component variants (Typography, Button)   |
| Testing    | Vitest 4 + Testing Library | Behavior-driven, fast unit tests                    |
| CI         | GitHub Actions             | 4 parallel jobs: tsc, lint, test, build             |

## Getting Started

```bash
pnpm install      # Install dependencies
pnpm dev          # Start dev server -> http://localhost:5173
pnpm test         # Run tests in watch mode
pnpm build        # Production build (tsc + Vite)
```

Requires **Node 18+** and **pnpm 9+**.

## Architecture

Feature-based module structure with folder colocation:

```
src/
├── app/                         # Shell, routing, layout
│   ├── routes.tsx               # Single route config (router + nav)
│   └── layout/                  # Header, BottomNav, Layout
├── features/
│   ├── tournaments/             # Home tab
│   │   ├── components/          # TournamentList, TournamentRow, FilterDrawer
│   │   ├── hooks/               # use-triplet-filter, use-registration
│   │   ├── utils/               # find-triplets algorithm, formatters
│   │   └── index.ts             # Public barrel export
│   └── readme/                  # Readme tab
├── components/ui/               # Shared design system (Typography, Button)
├── constants/                   # UI strings, routes, centralized assets
├── data/                        # Tournament JSON + Zod schemas
└── lib/                         # Utilities (cn)
```

Each component and hook lives in its own folder with colocated tests --- no hunting across `__tests__/` directories.

## Triplet Algorithm

The filter finds **triplets of 3 tournaments** from the first 350 where:

- Total buy-in falls within a user-defined budget range `[min, max]`
- No two tournaments start within 1 hour of each other
- Results sorted by total buy-in ascending, capped at 200

**Approach:**

1. **Precompute time-compatibility matrix** --- O(n^2) pairwise check in a flat `Uint8Array`
2. **Sort indices by buy-in** --- enables early exit when partial sums exceed budget
3. **Triple nested loop with multi-level pruning** --- breaks on budget overshoot, skips incompatible time pairs via matrix lookup
4. **Early termination** at 200 results

Real-world execution: **<10ms** for 350 tournaments. Covered by 16 unit tests (boundary conditions, time constraints, budget edges, sort order, limit enforcement).

## Performance

### Virtual Scroll

With 2,603 tournaments, rendering every row creates ~20,000 React hooks and a >1s mount. TanStack Virtual renders only the ~20 visible rows plus a 5-row overscan buffer.

| Metric        | Before   | After |
| ------------- | -------- | ----- |
| DOM rows      | 2,603    | ~20   |
| React hooks   | ~20,000  | ~160  |
| Initial mount | ~1,200ms | ~50ms |

### Bundle Splitting

Vite `manualChunks` splits the monolithic 1 MB bundle into cacheable chunks:

| Chunk                  | Size   | Gzip   |
| ---------------------- | ------ | ------ |
| vendor (React, Router) | 178 KB | 58 KB  |
| framer-motion          | 125 KB | 41 KB  |
| validation (Zod)       | 65 KB  | 18 KB  |
| app (code + data)      | 648 KB | 136 KB |

> The app chunk includes ~467 KB of static JSON (2,603 tournaments). In production, this data would come from an API, reducing the code bundle to ~180 KB gzipped.

## Scripts

| Command             | Description                   |
| ------------------- | ----------------------------- |
| `pnpm dev`          | Dev server with HMR           |
| `pnpm build`        | Type-check + production build |
| `pnpm preview`      | Preview production build      |
| `pnpm test`         | Vitest watch mode             |
| `pnpm test:run`     | Vitest single run (CI)        |
| `pnpm lint`         | ESLint check                  |
| `pnpm lint:fix`     | ESLint auto-fix               |
| `pnpm format`       | Prettier format               |
| `pnpm format:check` | Prettier check                |
| `pnpm type-check`   | TypeScript check              |

## Design Decisions

| Decision             | Rationale                                                            |
| -------------------- | -------------------------------------------------------------------- |
| **Mobile-first**     | Target: iPhone 12 Pro. Portrait-first, touch-optimized (44x44px)     |
| **Base UI**          | Stable v1.0, truly unstyled, built-in a11y --- pairs with Tailwind   |
| **Tailwind CSS 4**   | Native `@theme` for design tokens, no config file                    |
| **Semantic tokens**  | Role-based (`brand-accent`, `muted`) not color-based (`red`, `gray`) |
| **CVA Typography**   | 7 variants x 3 colors with polymorphic `as` prop                     |
| **Zod at boundary**  | JSON validated at import --- rest of app trusts typed data           |
| **Named exports**    | No `export default` --- explicit imports, consistent barrels         |
| **Virtual scroll**   | 2,603 rows -> ~20 DOM nodes with TanStack Virtual                    |
| **Bundle splitting** | Vendor chunks cached long-term, only app code reloads                |

## Accessibility

- Semantic HTML (`<nav>`, `<main>`, `<header>`, `<button>`) --- no `<div onClick>`
- Base UI handles focus management, keyboard navigation, and ARIA attributes
- Visible focus rings on all interactive elements
- `aria-live` regions for dynamic filter results
- `aria-label` on icon-only buttons
- Minimum 44x44px touch targets on mobile

## License

MIT
