# ArcOtters

Official website foundation for **ArcOtters** — 4,444 pixel-art otters on Arc.
Next.js (App Router) + TypeScript + Tailwind CSS. Frontend only: no backend,
no wallet connection, no blockchain logic. Everything that needs real data
is fed from `lib/data.ts` and typed in `types/index.ts` so it can be swapped
for live data without restructuring components.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project structure

```
app/
  layout.tsx        Root layout — fonts, metadata, persistent Navbar + Footer
  page.tsx           Landing page — imports and orders each section
  globals.css        Tailwind + design-system utility classes (glass, pixel-notch, waypoint)

components/
  layout/            Navbar, Footer — shared across every future route
  hero/               Hero section (pixel banner background)
  about/              About section
  collection/         Collection preview grid
  whitelist/          Whitelist application form (frontend-only)
  mint/               Mint stats + disabled mint button
  marketplace/        Marketplace preview (search + filters, local state)
  roadmap/            Roadmap + RoadmapItem
  faq/                FAQ accordion
  cards/              Reusable content cards (FeatureCard, OtterCard, MarketplaceCard)
  ui/                 Reusable primitives (Button, Card, Badge, Container, SectionTitle, Input, Textarea)

lib/
  data.ts             All placeholder copy and content, typed and centralized
  utils.ts            Small `cn()` classnames helper

types/
  index.ts            Shared types, including placeholder shapes for wallet
                       connection, mint status, and dashboards that don't
                       exist yet — so the UI can be built against a stable
                       contract ahead of the real integrations.
```

## Design system

- **Palette** — a dusk riverside theme (deep pine `ink`, `moss`, warm `amber`,
  `sand` text, `river` blue) rather than a generic dark-mode-plus-neon crypto
  look. Defined in `tailwind.config.ts`.
- **Type** — Space Grotesk for display, Inter for body copy, IBM Plex Mono
  for data/labels, Press Start 2P used sparingly for small pixel accents.
- **Signature elements** — the `.waypoint` pixel-diamond marker (used as a
  bullet, roadmap node, and badge icon) and `.pixel-notch` clipped corners
  (used on cards and panels) tie the premium UI back to the pixel-art
  identity without looking like a literal retro/arcade site.

## Where future features plug in

- **Wallet connection** — the "Connect Wallet" button in `Navbar.tsx` is
  disabled and labeled as a placeholder. Replace its `onClick`/`disabled`
  logic with a real provider once one is chosen; `WalletConnection` type is
  already defined in `types/index.ts`.
- **Mint** — `MintPreview.tsx` reads from `MINT_STATUS` in `lib/data.ts`.
  Once a contract exists, swap that constant for a live read and flip
  `isLive` to enable the mint button.
- **Marketplace** — `MarketplacePreview.tsx` filters `MARKETPLACE_PREVIEW`
  client-side. Swap that array for a fetch against an indexer; the
  search/filter UI doesn't need to change.
- **Whitelist backend** — `Whitelist.tsx` validates and "submits" locally.
  The `try` step in `handleSubmit` is the only place that needs to change
  to call a real endpoint.
- **User / Admin dashboards** — `UserDashboardData` and
  `AdminDashboardStats` are defined in `types/index.ts` ahead of the pages
  that will use them, so those routes can be added under `app/dashboard` and
  `app/admin` later using the same component patterns (Card, SectionTitle,
  Container, etc.) established here.
