# Tagbilaran City Tourism Platform

Official digital tourism platform for Tagbilaran City, Bohol — "The City of Peace and Friendship." Fuses the city's historic identity with a modern, premium aesthetic worthy of global inspection.

## Run & Operate

- `pnpm --filter @workspace/tagbilaran-tourism run dev` — run the tourism frontend (port 23282)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite (react-vite artifact) with Tailwind CSS v4 + Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Fonts: Plus Jakarta Sans (editorial headers) + Inter (UI/data)
- Routing: wouter

## Where things live

- `artifacts/tagbilaran-tourism/src/` — tourism web frontend
  - `components/layout/` — Navbar (glassmorphism, scroll-aware) + Footer
  - `components/home/` — HeroSection, BentoGrid, CreativeCityWidget, HeritageGatewayModule, LocalUtilityCard, TagBeatsWidget, ExploreSection
  - `pages/` — Home, Heritage (stub), TagBeats (stub), not-found
  - `index.css` — design tokens (Eco-Heritage Green palette, CSS vars)
- `artifacts/api-server/src/` — Express API server
- `lib/api-spec/openapi.yaml` — OpenAPI contract
- `lib/db/src/schema/` — Drizzle DB schema

## Architecture decisions

- Presentation-first Part 1: No backend routes needed for the homepage — all content is static/hardcoded for the first build phase.
- GPU compositing: `will-change: transform` + `transform: translateZ(0)` on all animated elements to keep animations off the CPU main thread.
- Passive scroll listeners throughout (Navbar scroll handler, Hero parallax) to prevent layout thrashing.
- Framer Motion used for all entrance animations (stagger letter-by-letter hero, viewport-triggered bento cards, progress bar).
- CSS gradient-only imagery — no external image services or placeholder APIs in Part 1.

## Product

**Part 1 (complete):** Brand Identity & Homepage Layout
- Cinematic hero section with deep forest/teal/golden gradient, GPU-accelerated parallax, staggered letter animations, CTA buttons, stat chips
- Glassmorphism sticky navbar: transparent → blurred on scroll, exactly 3 nav links (Home, Heritage, TagBeats)
- Bento grid dashboard: Creative City UNESCO pulse widget, Heritage Gateway map module, Live local time/weather card, TagBeats ambient widget
- Explore section: horizontal-scroll destination cards for Baclayon Church, Chocolate Hills, Manga Mangrove, Cathedral
- 3-column footer with city branding, quick links, contact info

**Part 2 (planned):** Heritage interactive map (MapLibre GL JS / WebGL vector tiles)
**Part 3 (planned):** TagBeats music platform integration

## User preferences

- Premium, modern aesthetic — Eco-Heritage Green accent, crisp white/grey palette, deep charcoal type
- Plus Jakarta Sans for editorial headers, Inter for UI data
- No emojis in UI
- Hardware-accelerated animations, passive scroll listeners
- Three navbar links only: Home, Heritage, TagBeats

## Gotchas

- Google Font @import lines in index.css MUST be the very first lines — before `@import "tailwindcss"`. PostCSS fails silently if any `@import url(...)` appears after other CSS rules.
- CSS custom properties use space-separated HSL values (no `hsl()` wrapper): `--primary: 149 55% 38%`
- `will-change` on hero parallax div — remember to remove if component is destroyed.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
