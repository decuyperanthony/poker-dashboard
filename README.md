# Winamax Poker Pack

A mobile-first SPA for browsing poker tournaments, registering with chip animations, and filtering optimal triplet combinations within a budget — built as a front-end technical test for Winamax.

> **A note on engineering choices:** This is a technical test, not a production application. Some decisions here — feature-based architecture, CVA component variants, semantic design tokens, Zod runtime validation, a precomputed compatibility matrix — are deliberately more rigorous than a simple POC warrants. The goal was to demonstrate how I approach real-world codebases: maintainable structure, type safety at boundaries, accessible UI, and performance-conscious algorithms. In a production context, these patterns pay off at scale; here, they serve to show the reasoning behind my choices.

## Tech Stack

| Category   | Technology                 | Why                                                                               |
| ---------- | -------------------------- | --------------------------------------------------------------------------------- |
| Build      | Vite 5                     | Fast HMR, native ESM, zero-config                                                 |
| UI         | React 18 + TypeScript 5    | Component model + type safety                                                     |
| Styling    | Tailwind CSS 4             | Utility-first, `@theme` design tokens, no config file                             |
| Components | Base UI 1.2                | Headless, accessible primitives (Drawer, Slider, Button) — by MUI + ex-Radix team |
| Animation  | Framer Motion 12           | Declarative animations (chip registration bounce)                                 |
| Virtual    | TanStack Virtual 3         | List virtualisation — only ~20 visible rows rendered out of 2,603                 |
| Validation | Zod 4                      | Runtime schema validation for tournament JSON data                                |
| Variants   | CVA                        | Type-safe component variants (Typography, Button)                                 |
| Testing    | Vitest 4 + Testing Library | Fast unit tests, behavior-driven queries                                          |
| Linting    | ESLint 9 + Prettier        | Consistent code style                                                             |
| CI         | GitHub Actions             | Parallel checks: tsc, lint, test, build                                           |

## Getting Started

```bash
pnpm install      # Install dependencies
pnpm dev          # Start dev server (http://localhost:5173)
pnpm test         # Run tests in watch mode
pnpm build        # Production build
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
│   │   ├── components/          # TournamentList, TournamentRow, FilterDrawer, ...
│   │   ├── hooks/               # use-triplet-filter, use-registration, ...
│   │   ├── utils/               # find-triplets algorithm, formatters
│   │   └── index.ts             # Public barrel export
│   └── readme/                  # Readme tab
├── components/ui/               # Shared design system (Typography, Button)
├── constants/                   # UI strings, routes, centralized assets
├── data/                        # Tournament JSON + Zod schemas
└── lib/                         # Utilities (cn)
```

Each component/hook lives in its own folder (`Component/Component.tsx` + `Component.test.tsx` + `index.ts`), keeping source and tests colocated.

## Triplet Algorithm

The filter finds **triplets of 3 tournaments** from the first 350 where:

- Total buy-in falls within a user-defined budget range `[min, max]`
- No two tournaments start within 1 hour of each other
- Results are sorted by total buy-in (ascending), capped at 200

### Approach

1. **Precompute a time-compatibility matrix** — O(n²) pairwise check stored in a flat `Uint8Array` for cache-friendly access
2. **Sort tournament indices by buy-in** — enables early exit when partial sums exceed the budget ceiling
3. **Triple nested loop with aggressive pruning:**
   - Outer loop breaks when the 3 cheapest remaining tournaments exceed `max`
   - Middle loop breaks when cheapest remaining pair exceeds `max`
   - Inner loop breaks on budget overshoot (sorted order guarantees monotonic sums)
   - Time compatibility checked before budget to skip incompatible pairs early
4. **Early termination** — stops as soon as 200 results are collected

**Complexity:** O(n²) precomputation + O(n³) worst-case search, but pruning reduces real-world execution to <10ms for 350 tournaments.

The algorithm is covered by 16 unit tests — boundary conditions, time constraints, budget edges, sort order, and limit enforcement.

## Performance

### Virtual Scroll

With 2,603 tournaments, rendering every row creates ~20,000 React hooks and a >1s mount time. TanStack Virtual solves this by only rendering the ~20 visible rows plus a 5-row overscan buffer.

| Metric        | Before    | After  |
| ------------- | --------- | ------ |
| DOM rows      | 2,603     | ~20    |
| React hooks   | ~20,000   | ~160   |
| Initial mount | ~1,200 ms | ~50 ms |

The existing `<main>` element serves as the scroll container — no layout restructuring needed. Each row uses `measureElement` for dynamic height measurement (TOP TOURNOI rows are taller).

### Bundle Splitting

Vite `manualChunks` splits the monolithic 1 MB bundle into cacheable chunks:

| Chunk                  | Size   | Gzip   | Cache     |
| ---------------------- | ------ | ------ | --------- |
| vendor (React, Router) | 178 KB | 58 KB  | Long-term |
| framer-motion          | 125 KB | 41 KB  | Long-term |
| validation (Zod)       | 65 KB  | 18 KB  | Long-term |
| app (code + data)      | 648 KB | 136 KB | Per deploy |

Vendor chunks are cached long-term by the browser — only the app chunk reloads on each deploy. The app chunk contains ~467 KB of static JSON data (2,603 tournaments); in production this would come from an API, reducing the actual code bundle to ~180 KB.

## Available Scripts

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `pnpm dev`          | Start dev server with HMR        |
| `pnpm build`        | Type-check + production build    |
| `pnpm preview`      | Preview production build locally |
| `pnpm test`         | Vitest in watch mode             |
| `pnpm test:run`     | Vitest single run (CI)           |
| `pnpm lint`         | ESLint check                     |
| `pnpm lint:fix`     | ESLint auto-fix                  |
| `pnpm format`       | Prettier format                  |
| `pnpm format:check` | Prettier check                   |
| `pnpm type-check`   | TypeScript check (no emit)       |

## Design Decisions

| Decision                           | Rationale                                                                                            |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Mobile-first**                   | Target is iPhone 12 Pro (390×844). All layouts are portrait-first, touch-optimized (44×44px targets) |
| **Base UI over Radix/Headless UI** | Stable v1.0 (Dec 2025), truly unstyled, built-in a11y — pairs naturally with Tailwind                |
| **Tailwind CSS 4**                 | Native `@theme` block for design tokens, no `tailwind.config.js` needed                              |
| **Semantic design tokens**         | Role-based naming (`wina-accent`, `muted`) instead of color-based (`red`, `gray`) — easy theming     |
| **CVA Typography**                 | 7 variants × 3 colors with an `as` prop for semantic HTML (`h1`, `span`, `label`)                    |
| **Centralized constants**          | Every UI string, route path, and asset import lives in `src/constants/` — zero hardcoded values      |
| **`satisfies` pattern**            | Type validation without widening: preserves literal types for routes, assets, and config objects     |
| **Folder colocation**              | Tests sit next to source files. No hunting across `__tests__/` directories                           |
| **Zod at the boundary**            | Tournament JSON is validated at import time — the rest of the app trusts typed data                  |
| **Intl singletons**                | `Intl.DateTimeFormat` and `Intl.NumberFormat` instances created once, reused everywhere              |
| **Named exports only**             | No `export default` anywhere — explicit imports, better refactoring, consistent barrel exports       |
| **Virtual scroll**                 | 2,603 rows → ~20 DOM nodes. TanStack Virtual with `memo()` ensures only clicked rows re-render      |
| **Bundle splitting**               | Vendor chunks cached long-term; only app code (136 KB gz) reloads per deploy                        |

## Accessibility

- Semantic HTML (`<nav>`, `<main>`, `<header>`, `<button>`) — no `<div onClick>`
- Base UI handles focus management, keyboard navigation, and ARIA attributes
- Visible focus rings on all interactive elements
- `aria-live` regions for dynamic filter results
- `aria-label` on icon-only buttons
- Minimum 44×44px touch targets on mobile
