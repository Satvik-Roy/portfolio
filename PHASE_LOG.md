# Engineering Portfolio — Phase Log & System Snapshot

## Live System Snapshot

- **Owner**: Satvik Roy (`SATVIK ROY` — Distributed Systems & AI Infrastructure)
- **Framework**: Next.js 16.5.1 (App Router, TypeScript `strict: true`, zero `any` types)
- **Styling & Motion**: Tailwind CSS v4 (`@tailwindcss/turbopack`), Framer Motion (`MotionConfig reducedMotion="user"`), `lucide-react`, `cmdk`
- **Design System**: Swiss Technical Spec-Sheet / Aerospace Blueprint (`max-w-[1440px]`, 1px hairline grid framing, `0px`/`2px` sharp corners, drafting micro-grid)
- **Dual Theme**:
  - `WARM PAPER` (Default Light): `--bg #F5F3EE`, `--surface #EBE7DF`, `--ink #141413`, `--muted #5A5751`, `--border #1E1D1A`, `--accent #E84C1E`
  - `INDUSTRIAL CHARCOAL` (Dark): `--bg #111214`, `--surface #191B1F`, `--ink #ECEAE4`, `--muted #9A9891`, `--border #2E3138`, `--accent #FF5A26`
- **Routes**:
  - `/` — Landing specification sheet (`Header`, `Hero`, `SelectedProjects`, `EngineeringWorkbench`, `CommandPalette`, `Footer`)
  - `/work/crucible` — Prerendered static case study placeholder route (Phase 2 deep-dive scheduled)
  - `/work/swifttrack` — Prerendered static case study placeholder route (Phase 2 deep-dive scheduled)
- **Data Modules (`src/data/`)**:
  - `personal.ts` — Identity, `CHENNAI [13.0827° N]`, contact links, SRMIST KTR B.Tech CSE (AI & ML) 2024–2028 (`cgpa: null` pending 3-sem verification), Lens Lumina AI 1st Prize, availability status
  - `projects.ts` — Flagships (`Crucible`, `SwiftTrack`) with verified Phase 4/5 & Phase 13.5 metrics + compact archive (`aws-serverless-url-shortener`)
  - `profiles.ts` — Verified handles for Codolio, LeetCode, CodeChef, CodeForces, HackerRank, AtCoder (`rating`/`solvedCount`/`maxRating`/`rankTier` set to `null`)
  - `capabilities.ts` — Capability matrix cross-linked to verified Crucible & SwiftTrack evidence
- **Current Phase**: Phase 1 — Foundation, Design System & Landing Architecture (Verified & Complete)

---

## Phase 1 — Foundation, Design System & Landing Architecture

- **Status**: Verified Complete
- **Implemented Artifacts**:
  - Root config & governance: `.gitignore`, `AGENTS.md`, `PHASE_LOG.md`, `src/lib/theme.ts`
  - Typed data sources (`src/data/`): `personal.ts`, `projects.ts`, `profiles.ts`, `capabilities.ts`
  - App Router & theme system: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/PortfolioProvider.tsx`
  - Swiss blueprint UI: `Header.tsx`, `Hero.tsx`, `SelectedProjects.tsx`, `EngineeringWorkbench.tsx`, `CommandPalette.tsx`, `Footer.tsx`
- **Verification Gates (Passed)**:
  - `npm run lint`: exited 0 (0 errors, 0 warnings)
  - `npx tsc --noEmit`: exited 0 (0 TypeScript errors under `strict: true`, 0 `any` usages across `src/`)
  - `npm run build`: exited 0 (`/` static, `/_not-found` static, `/work/crucible` & `/work/swifttrack` static prerendered via `generateStaticParams`)
  - Headless Playwright (`next start` on Desktop `1440x900` & Mobile `390x844`):
    - 0 console errors, 0 page errors
    - Zero-flash `localStorage` theme persistence (`WARM PAPER` `#F5F3EE` ↔ `INDUSTRIAL CHARCOAL` `#111214`)
    - Hero SVG blueprint switcher (`Crucible` ↔ `SwiftTrack`) verified
    - All 4 Workbench tabs (`capabilities`, `benchmarks`, `profiles`, `background`) switched cleanly with zero horizontal overflow (`scrollWidth <= innerWidth`)
    - Command Palette (`⌘K`) open/escape, footer email clipboard toast, and `/work/crucible` + `/work/swifttrack` HTTP 200 checks verified
