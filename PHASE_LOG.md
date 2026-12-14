# Engineering Portfolio — Phase Log & System Snapshot

## Live System Snapshot

- **Owner**: Satvik Roy (`SATVIK ROY` — Distributed Systems & AI Infrastructure)
- **Production URL**: `https://satvik-roy.vercel.app` (`metadataBase` configured)
- **Framework**: Next.js 16.5.1 (App Router, TypeScript `strict: true`, zero `any` types)
- **Styling & Motion**: Tailwind CSS v4 (`@tailwindcss/turbopack`), Framer Motion (`MotionConfig reducedMotion="user"`), `lucide-react`, `cmdk`
- **Design System**: Swiss Technical Spec-Sheet / Aerospace Blueprint (`max-w-[1440px]`, 1px hairline grid framing, `0px`/`2px` sharp corners, drafting micro-grid)
- **Dual Theme**:
  - `WARM PAPER` (Default Light): `--bg #F5F3EE`, `--surface #EBE7DF`, `--ink #141413`, `--muted #5A5751`, `--border #1E1D1A`, `--accent #E84C1E`
  - `INDUSTRIAL CHARCOAL` (Dark): `--bg #111214`, `--surface #191B1F`, `--ink #ECEAE4`, `--muted #9A9891`, `--border #2E3138`, `--accent #FF5A26`
  - Protected with `<meta name="darkreader-lock" />` in `<head>` to prevent Dark Reader extension mutation / hydration drift
- **Routes**:
  - `/` — Landing specification sheet (`Header`, `Hero`, `SelectedProjects`, `EngineeringWorkbench`, `CommandPalette`, `Footer`)
  - `/work/crucible` — Full interactive case study (`CaseStudyView`: 5-stage pipeline stepper, animated benchmark bars, chaos recovery telemetry, threat model & 100x scaling)
  - `/work/swifttrack` — Full interactive case study (`CaseStudyView`: live `swifttrack-demo.gif` capture, 5-stage pipeline stepper, SpatialGrid & C++ broker/WS bars, trade-offs & 100x scaling)
  - `/icon.svg` — Geometric `SR` Swiss monogram favicon
  - `/opengraph-image`, `/work/crucible/opengraph-image`, `/work/swifttrack/opengraph-image` — Static/SSG `next/og` `1200x630` editorial OpenGraph cards
  - `/sitemap.xml`, `/robots.txt`, `/_not-found` — Technical SEO manifest, crawler directives, and Swiss editorial `ERR 404 // ROUTE_NOT_FOUND` fallback (`src/app/not-found.tsx`) + `Person` JSON-LD in `src/app/layout.tsx`
- **Data Modules (`src/data/`)**:
  - `personal.ts` — Identity, `Chennai, IN` (`Chennai, IN [13.0827° N]` in Header), contact links, SRMIST KTR B.Tech CSE (AI & ML) 2024–2028 (`cgpa: "8.6 / 10"` 3-sem cumulative average), Lens Lumina AI 1st Prize, availability status
  - `projects.ts` — Flagships (`Crucible`, `SwiftTrack`) with public verification badges (`GO 1.26 // CHAOS + E2E VERIFIED`, `C++17 // BENCHMARKED`) + compact archive (`aws-serverless-url-shortener`)
  - `caseStudies.ts` — Full 5-stage pipelines, `SPECIFICATION SUMMARY` tables, mathematically scoped benchmark comparison series (`active orders` SpatialGrid metrics), supplementary telemetry, and candid trade-off / 100x scaling analyses for `Crucible` and `SwiftTrack`
  - `profiles.ts` — Verified Codolio aggregate telemetry (`514` solved, `176` active days, `135`-day max streak, `1754` submissions, `29` contests) and 6 platform records (`Codolio`, `LeetCode`, `CodeChef`, `CodeForces`, `HackerRank`, `AtCoder`)
  - `capabilities.ts` — Capability matrix cross-linked to verified `Crucible` & `SwiftTrack` evidence
- **Media Assets (`public/projects/`)**:
  - `swifttrack-demo.gif` (`1200x675` animated runtime capture wired into `Hero`, `SelectedProjects`, and `/work/swifttrack` via `src/lib/projectMedia.ts` + unoptimized `next/image`)
- **Current Phase**: Phase 6 — Final Production Craftsmanship (Verified & Complete)

---

## Phase 1 — Foundation, Design System & Landing Architecture

- **Status**: Verified Complete
- **Implemented Artifacts**:
  - Root config & governance: `.gitignore`, `AGENTS.md`, `PHASE_LOG.md`, `src/lib/theme.ts`
  - Typed data sources (`src/data/`): `personal.ts`, `projects.ts`, `profiles.ts`, `capabilities.ts`
  - App Router & theme system: `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/PortfolioProvider.tsx`
  - Swiss blueprint UI: `Header.tsx`, `Hero.tsx`, `SelectedProjects.tsx`, `EngineeringWorkbench.tsx`, `CommandPalette.tsx`, `Footer.tsx`
- **Verification Gates (Passed)**:
  - `npm run lint`, `npx tsc --noEmit`, `npm run build`, and Playwright Desktop (`1440x900`) & Mobile (`390x844`) passed with 0 errors.

---

## Phase 2 — Verified Telemetry, Deep-Dive Case Studies, Live Media & Metadata

- **Status**: Verified Complete
- **Implemented Artifacts**:
  - Populated verified Codolio & platform telemetry in `src/data/profiles.ts` and updated Workbench Tab 03 in `src/components/EngineeringWorkbench.tsx` with the 3-cell headline strip (`514 QUESTIONS SOLVED`, `135-DAY MAX STREAK`, `29 CONTESTS ATTENDED`) and 6-platform ledger.
  - Created structured deep-dive data in `src/data/caseStudies.ts` and server-side media availability helper `src/lib/projectMedia.ts`.
  - Extracted shared schematic SVGs into `src/components/ProjectSchematics.tsx`, created `src/components/ProjectCardMedia.tsx` and `src/components/CaseStudyView.tsx`, and wired `/work/[slug]/page.tsx` with per-route `generateMetadata`.
  - Integrated `/projects/swifttrack-demo.gif` cleanly via unoptimized `next/image` across `Hero.tsx`, `SelectedProjects.tsx`, and `CaseStudyView.tsx`.
  - Added `src/app/icon.svg`, `src/app/opengraph-image.tsx`, and `metadataBase: new URL("https://satvik-roy.vercel.app")` in `src/app/layout.tsx`.
- **Verification Gates (Passed)**:
  - `npm run lint`, `npx tsc --noEmit`, `npm run build`, and Playwright Desktop (`1440x900`) & Mobile (`390x844`) passed with 0 console/page errors, 0 broken images, and 0 horizontal overflow.

---

## Phase 3 — Visual De-Clutter, Copy Hygiene & Dark Reader Lock

- **Status**: Verified Complete
- **Implemented Artifacts**:
  - Added `<meta name="darkreader-lock" />` inside `<head>` in `src/app/layout.tsx` to lock Warm Paper / Industrial Charcoal themes against Dark Reader extension DOM injection.
  - Removed leaked internal phase strings across `src/data/projects.ts` and `src/components/EngineeringWorkbench.tsx`, replacing badges with `GO 1.26 // CHAOS + E2E VERIFIED` and `C++17 // BENCHMARKED` and renaming `phase` to `verificationScope`.
  - Tightened Crucible OCI Cold-Start benchmark labels in `src/data/caseStudies.ts`: `alpine:3.20 Cold-Start (c=1 p50)` (`194.8 ms`, `Peak 17.6 containers/s at c=8 (0 leftovers)`) and `python:3.12-alpine Cold-Start (c=1 p50)` (`274.3 ms`, `Peak 13.5 containers/s at c=8 (0 leftovers)`).
  - De-cluttered `src/components/SelectedProjects.tsx` & `src/components/ProjectCardMedia.tsx` by removing the 4 `N01..N04` stage sub-cards from homepage cards so the Blueprint SVG (`Crucible`) and live GIF (`SwiftTrack`) occupy spacious frames.
  - Raised typography readability floor across `Header.tsx`, `Hero.tsx`, `SelectedProjects.tsx`, `EngineeringWorkbench.tsx`, `CaseStudyView.tsx`, `CommandPalette.tsx`, and `Footer.tsx` (`>= 11px` mono labels, `14px–15px` body copy, zero sub-11px UI text).
- **Verification Gates (Passed)**:
  - `npm run lint`: exited 0 (0 errors, 0 warnings)
  - `npx tsc --noEmit`: exited 0 (0 TypeScript errors under `strict: true`, 0 `any` types in `src/`)
  - `npm run build`: exited 0 (compiled static routes `/`, `/_not-found`, `/icon.svg`, `/opengraph-image`, `/work/crucible`, `/work/swifttrack`)
  - Headless Playwright (`next start` on Desktop `1440x900` & Mobile `390x844`):
    - 0 console errors, 0 page errors, 0 broken images, 0 horizontal overflow across `/`, `/work/crucible`, `/work/swifttrack`, and all interactive tabs
    - `<meta name="darkreader-lock">` verified in `<head>`
    - Zero leaked internal phase strings (`PHASE 4/5`, `Phase N`, or `13.5` phase tags) across rendered routes

---

## Phase 3.5 — Final Pre-Deploy Polish

- **Status**: Verified Complete
- **Implemented Artifacts**:
  - Created `src/components/SocialIcons.tsx` (16px geometric SVG icons for GitHub, LinkedIn, X, and Codolio) and updated `src/components/Header.tsx` and `src/components/Footer.tsx` to use clean icon buttons with accessible `aria-label` and `title` attributes instead of repetitive text links.
  - Simplified `Footer.tsx` labels (`03 / CONTACT`, `EMAIL`, `© 2026 SATVIK ROY`) and removed duplicate location (`Chennai, IN`) and availability lines from `Footer.tsx` and Tab 04 so location lives once in `Header.tsx` and availability lives once in `Hero.tsx`.
  - Removed placeholder `PENDING 3-SEMESTER OFFICIAL AVERAGE` CGPA text from `src/data/personal.ts` and `src/components/EngineeringWorkbench.tsx` Tab 04 (`DEGREE & FOCUS` expands cleanly when `cgpa === null`).
  - Updated SwiftTrack SpatialGrid benchmark labels in `src/data/caseStudies.ts` from `"active riders"` to `"active orders"` across `N=50`, `N=500`, `N=2,500`, and `N=10,000`.
  - Wrapped `await params` resolution inside `<Suspense fallback={null}>` (`CaseStudyContent`) in `src/app/work/[slug]/page.tsx` for Next.js 16 Cache Components compliance.
- **Verification Gates (Passed)**:
  - `npm run lint`: exited 0 (0 errors, 0 warnings)
  - `npx tsc --noEmit`: exited 0 (0 TypeScript errors under `strict: true`, 0 `any` types in `src/`)
  - `npm run build`: exited 0 (static routes `/`, `/_not-found`, `/icon.svg`, `/opengraph-image`, `/work/crucible`, `/work/swifttrack`)
  - Headless Playwright (`next start` on Desktop `1440x900` & Mobile `390x844`):
    - 0 console errors, 0 page errors, 0 horizontal overflow across `/`, `/work/crucible`, and `/work/swifttrack`
    - Header icon buttons, simplified Footer, clean Tab 04 (no `PENDING` text or duplicate location/availability), and SwiftTrack `active orders` SpatialGrid labels verified

---

## Phase 4 — CGPA Injection, Grid Alignment, Case-Study Balance & Tactile Motion

- **Status**: Verified Complete
- **Implemented Artifacts**:
  - Injected verified 3-semester cumulative average `cgpa: "8.6 / 10"` in `src/data/personal.ts`, rendered `8.6 / 10` inside `CGPA (3-SEM AVG)` in `src/components/EngineeringWorkbench.tsx` Tab 04, and removed the redundant email/GitHub CTA row inside Tab 04.
  - Aligned all 6 rows in Tab 03 (`01 CODOLIO` .. `06 ATCODER`) onto crisp single-line desktop grid baselines with `shrink-0 whitespace-nowrap` `[OPEN ↗]` actions.
  - Added 3-row `SPECIFICATION SUMMARY` (`RUNTIME`, `VERIFICATION`, `DEPLOYMENT`) data in `src/data/caseStudies.ts` and table UI in `src/components/CaseStudyView.tsx` to balance the top-left hero column on `/work/crucible` and `/work/swifttrack`.
  - Added GPU-composited sticky scroll progress hairline (`useScroll()` + `useSpring()` `scaleX`) in `src/components/Header.tsx`.
  - Made Blueprint SVG nodes (`N01..N05`) interactive on hover/focus/click in `src/components/ProjectSchematics.tsx` and `src/components/Hero.tsx` (highlighting border in Signal Orange and dynamically updating the Hero `INVARIANT` inset readout), paired with `.blueprint-signal-line` pulse animation in `src/app/globals.css`.
  - Added `src/components/CountUpMetric.tsx` (`useInView` ~600ms tabular-nums roll-in, instant under `prefers-reduced-motion`) for Hero telemetry (`39.2k`, `1.69s`, `847/s`) and Tab 03 headline counters (`514`, `135-DAY`, `29`), plus `whileInView` `scaleX: 0 -> 1` benchmark bar entrances in `CaseStudyView.tsx`.
- **Verification Gates (Passed)**:
  - `npm run lint`: exited 0 (0 errors, 0 warnings)
  - `npx tsc --noEmit`: exited 0 (0 TypeScript errors under `strict: true`, 0 `any` types in `src/`)
  - `npm run build`: exited 0 (static routes `/`, `/_not-found`, `/icon.svg`, `/opengraph-image`, `/work/crucible`, `/work/swifttrack`)
  - Headless Playwright (`next start` on Desktop `1440x900` & Mobile `390x844`):
    - 0 console errors, 0 page errors, 0 broken images, 0 horizontal overflow across `/`, `/work/crucible`, and `/work/swifttrack`
    - Verified `scroll-progress-bar` scroll response, interactive Hero blueprint node hover (`N02` Crucible & `N04` SwiftTrack), Tab 03 single-line row heights, Tab 04 `8.6 / 10` CGPA & removed duplicate CTA row, and `SPECIFICATION SUMMARY` tables on both case study routes

---

## Phase 4.5 — Target-Focus Highlight & Active Section Scroll-Spy

- **Status**: Verified Complete
- **Implemented Artifacts**:
  - Added `@keyframes specFocusFlash` and `.spec-focus-flash` overlay animation (disabled under `prefers-reduced-motion: reduce`) in `src/app/globals.css` with theme-aware Signal Orange wash tokens (`--accent-wash`).
  - Created typed `portfolio:focus-section` dispatcher `src/lib/focusEvents.ts` and shared re-triggerable hook `src/lib/useFocusFlash.ts`.
  - Updated `src/components/Header.tsx` with `IntersectionObserver` + bottom-of-page scroll-spy highlighting (`01 / SYSTEMS`, `02 / DOSSIER`, `03 / CONTACT` with active Signal Orange indicator dot), and wired `Header.tsx`, `Hero.tsx`, `PortfolioProvider.tsx`, and `CommandPalette.tsx` to dispatch `portfolio:focus-section` (with `03 / CONTACT` scrolling smoothly in-place on `/`, `/work/crucible`, and `/work/swifttrack`).
  - Wired `Footer.tsx` (`#contact` + `roysatvik2507@gmail.com` copy button), `EngineeringWorkbench.tsx` (`ENGINEERING WORKBENCH // TECHNICAL DOSSIER` strip + `tabId` switching), and `SystemsHeaderStrip.tsx` (`SELECTED SYSTEMS & DEPLOYMENTS`) to re-trigger `.spec-focus-flash` cleanly on focus events, with sticky-header `scroll-mt-[116px]` offsets.
- **Verification Gates (Passed)**:
  - `npm run lint`: exited 0 (0 errors, 0 warnings)
  - `npx tsc --noEmit`: exited 0 (0 TypeScript errors under `strict: true`, 0 `any` types in `src/`)
  - `npm run build`: exited 0 (static routes `/`, `/_not-found`, `/icon.svg`, `/opengraph-image`, `/work/crucible`, `/work/swifttrack`)
  - Headless Playwright (`next start` on Desktop `1440x900` & Mobile `390x844`):
    - 0 console errors, 0 page errors, 0 horizontal overflow
    - Verified Hero `BENCHMARK LEDGER ↓` switches Workbench to Tab 02 and flashes `workbench-header-strip`
    - Verified sticky Header scroll-spy highlights `01 / SYSTEMS`, `02 / DOSSIER`, and `03 / CONTACT` accurately
    - Verified `03 / CONTACT` flashes both `#contact` and the copy email button (including repeated clicks at bottom of page), and stays in-place on `/work/crucible` from both Header and Command Palette

### Phase 5 — Interactive Case-Study Algorithm Visualizers (`CrucibleChaosSim` & `SpatialGridSim`)
- **Status**: Complete
- **Verification**:
  - `npm run lint`: Passed (`0` errors, `0` warnings)
  - `npx tsc --noEmit`: Passed (`0` errors, `strict: true`, `0` `any` types across `src/`)
  - `npm run build`: Passed cleanly (static `/` + `/work/crucible` + `/work/swifttrack` + `/icon.svg` + `/opengraph-image`)
  - Playwright E2E (`Desktop 1440x900` & `Mobile 390x844`):
    - Embedded `CrucibleChaosSim` (`src/components/CrucibleChaosSim.tsx`) inside `/work/crucible` right above the pipeline stepper: interactive 4-node diamond DAG, `[ ▶ RUN DIAMOND DAG ]`, `[ ⚡ SIGKILL WORKER-1 ]`, and `[ ↻ RESET ]`, draining the `1500ms` lease bar, advancing `ep:0` → `ep:1` → `ep:2`, displaying `REJECTED // ErrLeaseLost (stale ep:1 != active ep:2)`, and completing `4/4 SUCCEEDED · 0 DUPLICATE COMMITS`.
    - Embedded `SpatialGridSim` (`src/components/SpatialGridSim.tsx`) inside `/work/swifttrack` right above the pipeline stepper: interactive `9x9` deterministic order grid with density selector (`N=50`, `N=500`, `N=2,500`), live 3×3 neighborhood window probe, updated `(col, row)` readout, and benchmarked speedups (`2.72x`, `5.73x`, `6.61x`).
    - Verified `0` console errors, `0` page errors, and `0` horizontal overflow across both viewports after all interactive transitions.

### Phase 6 — Final Production Craftsmanship (404 Page, Per-Project OG Cards, SEO & Keyboard Polish)
- **Status**: Complete
- **Implemented Artifacts**:
  - `src/app/not-found.tsx` — Custom Swiss Spec-Sheet `ERR 404 // ROUTE_NOT_FOUND` Server Component (`Requested path could not be resolved against static build routes`, `[ ← RETURN TO INDEX ]`, `[ 01 // CRUCIBLE ]`, `[ 02 // SWIFTTRACK ]`)
  - `src/app/work/[slug]/opengraph-image.tsx` — Dedicated `1200x630` Warm Paper / Carbon Ink / Signal Orange `next/og` `ImageResponse` cards for `crucible` (`SYS-01 // CRUCIBLE`, `847.6 tasks/s · 1.69s SIGKILL Recovery · 19MB Image`, `Go 1.26 · PostgreSQL 16 · Docker SDK`) and `swifttrack` (`SYS-02 // SWIFTTRACK`, `39.2k ops/s · 1.93ms p99 · 8.96MB RSS`, `C++17 · Python asyncio · Node.js · Docker`) with `generateStaticParams`
  - `src/app/sitemap.ts` & `src/app/robots.ts` — Static XML sitemap (`/`, `/work/crucible`, `/work/swifttrack`) and crawler directives referencing `https://satvik-roy.vercel.app/sitemap.xml`
  - `src/app/layout.tsx` — Structured `Person` JSON-LD schema (`Satvik Roy`, `SRM Institute of Science and Technology`, GitHub, LinkedIn, X, Codolio)
  - `src/components/Footer.tsx` — Inline `1.6s` `Copy` → Signal Orange `Check` + `COPIED` button swap alongside the clipboard toast
  - `src/components/CommandPalette.tsx` — Keyboard-looped dialog with search reset on close/navigation, explicit `[E] Copy Email` and `[T] Toggle Theme` actions, `Escape` close, and `Enter` dispatch
- **Verification**:
  - `npm run lint`: Passed (`0` errors, `0` warnings)
  - `npx tsc --noEmit`: Passed (`0` errors, `strict: true`, `0` `any` types across `src/`)
  - `npm run build`: Passed cleanly (12/12 static routes including `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/work/crucible/opengraph-image`, `/work/swifttrack/opengraph-image`, and `/_not-found`)
  - Playwright E2E (`Desktop 1440x900` & `Mobile 390x844`):
    - Verified `200 OK` + valid content on `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/work/crucible/opengraph-image`, `/work/swifttrack/opengraph-image`
    - Verified `Person` JSON-LD metadata on `/` and per-slug `og:image` tags on `/work/crucible` and `/work/swifttrack`
    - Verified HTTP `404` and custom Swiss `ERR 404` layout + return link on `/does-not-exist`
    - Verified Footer inline `COPIED` state swap & `1.6s` revert alongside toast, plus `CommandPalette` keyboard flow (`Ctrl+K`, `Escape`, `[T] Toggle Theme` via `Enter`, `[E] Copy Email` via `Enter`) with `0` console/page errors on valid routes and `0` horizontal overflow across both viewports.
