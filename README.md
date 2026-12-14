# Satvik Roy — Engineering Portfolio

Live specification dossier: **https://satvik-roy.vercel.app/**

## Architecture
- **Framework**: Next.js 16 (App Router, Cache Components), React 19, TypeScript (`strict: true`, zero `any`)
- **UI & Motion**: Tailwind CSS v4, Framer Motion (`MotionConfig reducedMotion="user"`), `lucide-react`, `cmdk`
- **Design System**: Swiss Technical Spec-Sheet (`1px` hairline grid, `0px`/`2px` sharp geometry) defaulting to **Industrial Charcoal** (`#111214`) with zero-flash `localStorage` toggle to **Warm Paper** (`#F5F3EE`)
- **Routes & SEO**: Static/SSG `/`, `/work/crucible`, `/work/swifttrack`, custom `ERR 404` boundary, `Person` JSON-LD, `sitemap.xml`, `robots.txt`, and `next/og` OpenGraph PNG cards
- **Interactive Modules**: Mechanical `SplitFlapFocus`, scroll-velocity `TelemetryRibbon`, `CrucibleChaosSim` (epoch-fenced DAG + `SIGKILL` lab), and `SpatialGridSim` (`9×9` spatial probe)

## Local Development & Verification
```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```
