<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Portfolio Engineering Guardrails

1. **Framework & Type Discipline**:
   - Use Next.js App Router with TypeScript `strict: true` and zero `any` types across all application and data files.
   - Use `next/font/google` (`Newsreader`, `Inter`, `JetBrains_Mono`) and Tailwind CSS v4 tokens mapped in `src/app/globals.css`.

2. **Data Integrity & Zero Fabrication**:
   - Never fabricate metrics, benchmark numbers, competitive programming ratings, solved counts, or dates.
   - Leave unverified fields as `null` with clear inline comments (e.g., `cgpa`, competitive profile ratings/solved counts) until verified from authoritative records.
   - All architectural claims, metrics, and external links must live in clean, typed `src/data/` modules (`personal.ts`, `projects.ts`, `profiles.ts`, `capabilities.ts`) as the single source of truth.

3. **Visual Design System (Swiss Technical Spec-Sheet / Aerospace Blueprint)**:
   - Maintain 1px carbon-ink grid framing (`max-w-[1440px] mx-auto`), sharp `0px`/`2px` corners, and dual themes: `WARM PAPER` (light default) and `INDUSTRIAL CHARCOAL` (dark) with zero-flash `localStorage` initialization.
   - Forbidden patterns: rounded SaaS cards (`rounded-xl`/`rounded-2xl`), neon purple gradients, glassmorphism (`backdrop-blur`), custom cursors, WebGPU/Three.js scenes, or unused template boilerplate.

4. **Accessibility & Motion**:
   - Wrap the application in Framer Motion `<MotionConfig reducedMotion="user">` and honor `@media (prefers-reduced-motion: reduce)` in CSS.
   - Prevent horizontal overflow across mobile (`390px`) and desktop (`1440px`) viewports (`overflow-x: clip`).

5. **Phase Verification Ledger**:
   - Before marking any phase complete, verify `npm run lint`, `npx tsc --noEmit`, `npm run build`, and live headless Playwright checks (desktop + mobile, zero console/page errors, interactive controls verified).
   - Update `PHASE_LOG.md` immediately after each verified phase.
