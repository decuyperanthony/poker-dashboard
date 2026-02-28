# Winamax Technical Test - Poker Pack

**For TypeScript conventions, code style, and best practices, see:** `~/.claude/CLAUDE.md`

---

## Project Context

**Project:** Winamax Front-End Technical Test (Poker Pack)
**Type:** Mobile-first SPA — poker tournament listing with filtering & animations
**Target:** Chrome mobile emulation (iPhone 12 Pro), responsive mobile portrait
**Repo:** Private — must NOT be publicly visible

---

## Tech Stack

- **Build:** Vite 5
- **Framework:** React 18 + TypeScript 5
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Routing:** React Router (2 tabs: Home / Readme)
- **Testing:** Vitest + Testing Library
- **Linting:** ESLint 9 + Prettier
- **CI:** GitHub Actions (parallel: tsc, lint, test, build)

---

## Key Commands

```bash
pnpm dev          # Start dev server
pnpm build        # Production build (tsc + vite build)
pnpm lint         # ESLint check
pnpm lint:fix     # ESLint fix
pnpm format       # Prettier format
pnpm format:check # Prettier check
pnpm type-check   # TypeScript check only
pnpm test         # Vitest watch
pnpm test:run     # Vitest single run (CI)
pnpm preview      # Preview production build
```

---

## Project Structure

```
src/
├── app/                    # App shell (layout, routing)
│   ├── App.tsx
│   ├── layout/            # Header, BottomNav, Layout
│   └── router.tsx
├── features/
│   ├── tournaments/       # Tournament list (Home tab)
│   │   ├── components/    # TournamentCard, TournamentList, etc.
│   │   ├── hooks/         # useTournaments, useFilter
│   │   ├── utils/         # Filtering algorithm, formatters
│   │   ├── types.ts       # Tournament types
│   │   └── index.ts       # Public API
│   └── readme/            # Readme tab
│       └── components/
├── components/            # Shared UI components
│   └── ui/
├── data/                  # JSON data + types
├── assets/                # Images, icons from Pack_Poker
├── constants/             # App-wide constants, labels
├── lib/                   # Utilities (cn, etc.)
└── types/                 # Global types
```

---

## App Structure

### Layout
- **Header:** Fixed top, Winamax logo, sticky on scroll
- **Content:** Scrollable main area (tournament list or readme)
- **Bottom Nav:** Fixed bottom, 2 tabs: Home + Readme

### Home Tab
- Tournament list from JSON data
- Each row: flag, name, date, game type, players, buy-in, prize pool
- "TOP TOURNOI" sections highlighted
- "IN" badge for registered tournaments
- Click → registration animation (chips bouncing)

### Readme Tab
- Tech choices, architecture, design decisions
- Improvement ideas
- Rendered in-app (not just the README.md file)

### Filtering Feature
- Button to open filter interface
- Parameters: budget min (1–10,000) and budget max (1–10,000, min < max)
- Algorithm: find **triplets of tournaments** from first 350 where:
  - Total buy-in between X and Y
  - No 2 tournaments start within 1h of each other
  - **Algorithm must be optimized**
- Results sorted by total buy-in ascending

---

## Workflow

- **Main branch:** `main`
- **Branch per feature:** `feat/`, `fix/`, `chore/`, `docs/`
- **PR for each step** with description
- **Conventional commits**
- **Package manager:** pnpm (always use `pnpm`, never `npm` or `yarn`)
- **Pre-PR:** `pnpm lint:fix && pnpm format && pnpm type-check && pnpm test:run && pnpm build`

---

## Important Notes

- All UI text in French (tournament data is in French)
- Mobile-first (iPhone 12 Pro reference), responsive portrait
- Performance matters (rendering, algorithm optimization)
- No hardcoded strings — use constants file
- Assets provided in Pack_Poker.zip (images, JSON data)

---

## Accessibility (Non-Negotiable)

Every component must be accessible. This is a Tech Lead position — a11y is expected.

### Rules
- **Semantic HTML first:** `<nav>`, `<main>`, `<header>`, `<button>`, `<table>` — never `<div onClick>`
- **ARIA only when needed:** Semantic HTML > ARIA. Don't add `role="button"` to a `<button>`
- **Keyboard navigation:** All interactive elements focusable and operable via keyboard (Tab, Enter, Escape)
- **Focus management:** Visible focus ring on all interactive elements, trap focus in modals/dialogs
- **Color contrast:** WCAG AA minimum (4.5:1 text, 3:1 large text/UI elements)
- **Screen reader support:** Meaningful `aria-label` on icon-only buttons, `aria-live` for dynamic content updates (filter results)
- **Touch targets:** Minimum 44x44px for mobile (iOS HIG)

### Component Checklist
- [ ] Can I use this with keyboard only?
- [ ] Does the screen reader announce state changes?
- [ ] Is the color contrast sufficient?
- [ ] Are images/icons labeled for assistive tech?
- [ ] Is focus managed correctly on open/close (modals, filters)?

### Testing
- **Testing Library queries priority:** `getByRole` > `getByLabelText` > `getByText` > `getByTestId`
- Never use `getByTestId` as first resort — it means your markup is not accessible
- Test keyboard interactions (Tab, Enter, Escape)

---

## Multi-Agent Setup

This project supports a **dual-agent** workflow:

### Agent 1 — Coder (main terminal)
- Implements features, commits, pushes
- Follows `~/.claude/CLAUDE.md` elite TypeScript practices

### Agent 2 — Reviewer (second terminal)
- Profile: `agents/reviewer.md`
- Read-only: reviews code as if they were the Winamax interviewer
- Flags issues, scores code quality, suggests improvements
- Never modifies code, never commits

### Rule: No PR Without Review

**NEVER create a PR until the Reviewer agent has reviewed the code and approved it.**

Workflow:
1. Coder agent implements + commits + pushes branch
2. User triggers Reviewer agent to review the branch
3. Coder agent fixes any blockers flagged by Reviewer
4. Only after Reviewer gives 🟢 or 🟡 → Coder creates the PR

### Usage
```bash
# Terminal 1 — Code
cd ~/Codes/winamax-technical-test && claude

# Terminal 2 — Review (copy-paste the agents/reviewer.md content as first message)
cd ~/Codes/winamax-technical-test && claude
```
