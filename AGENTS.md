# Agents

This project uses the Payload CMS skill at `.agents/skills/payload/`.
Start with `.agents/skills/payload/SKILL.md` for a quick reference, then see `.agents/skills/payload/reference/` for detailed docs.

## Project: Fowz Furniture & Finishing

A furniture & finishing marketing site built on Payload CMS 3 + Next.js (App Router).

### Frontend conventions

- **No dark mode.** The site is light-theme only. Do not add `.dark` variants or a theme toggle.
- **Brand colors** (defined as CSS variables in `src/app/(frontend)/styles.css`):
  - Primary: `#3a2a1b` (espresso) — `--primary` / `bg-primary text-primary-foreground`
  - Secondary: `#59432c` (walnut) — `--secondary` / `bg-secondary`
  - The rest of the palette (background, muted, accent, border, charts, sidebar) is a warm,
    woody set built around these. Always style with the semantic tokens (`bg-primary`,
    `text-muted-foreground`, `border-border`, …), never hardcoded hex in components.
- **Font:** **Sora** everywhere (loaded via `next/font/google` in
  `src/app/(frontend)/layout.tsx`). Both `font-heading` and `font-sans` map to it.
- **Section spacing:** every page section uses vertical padding `py-8 md:py-10` and nothing
  more — no larger `py-20`/`py-28` rhythm. Keep sections tight; avoid extra top/bottom margins.
- **Section width:** sections are **full-width** — do NOT cap with `max-w-*` / `mx-auto`
  containers. Use the standard responsive gutter `px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-28` so
  content fills the screen on common displays while extra-large screens gain breathing room.
  On ultra-wide (`2xl`), add a grid column so cards don't balloon.
- **Icons:** use **outline** icons from `react-icons` — prefer the Feather set (`react-icons/fi`,
  e.g. `FiArrowUpRight`, `FiMenu`). Do not use solid/filled icon variants.
- **UI primitives:** use **shadcn/ui** components from `@/components/ui` (built on `@base-ui/react`).
  Note base-ui composition uses the `render` prop (e.g. `<Button render={<Link href="…" />}>`),
  not `asChild`. When a `Button` renders a non-`<button>` (a `Link`/`<a>`), also pass
  `nativeButton={false}` to avoid the base-ui native-button warning. Add new primitives via the
  shadcn CLI rather than hand-writing them.

### Data layer

This is an **e-commerce catalog**, not a static landing page — homepage sections that show
catalog content are data-driven off Payload.

- `src/lib/payload.ts` — `getPayloadClient()`, a `cache()`-memoized Payload local-API client.
  Always go through it; never call `getPayload` directly in components.
- `src/lib/products.ts` — product queries (e.g. `getFeaturedProducts`). Add new catalog queries
  here, each wrapped in `cache()`, using `depth: 1` to populate relations (image/category) and
  `where: { _status: { equals: 'published' } }` + `overrideAccess: false` for public reads.
- `src/lib/format.ts` — `formatPrice()` (KES). `src/lib/media.ts` — `resolveMedia()` to turn an
  upload relation (id string | Media | null) into `{ url, alt, … }`.
- Data-driven sections are **async server components** that fetch via `src/lib` and return `null`
  when empty, so the homepage stays clean until content is seeded in the admin.
- Product/collection cards link to `/products/<slug>` and `/collections`. Media may load from
  `/api/media/file/**` (local) or UploadThing (`utfs.io`, `*.ufs.sh`) — both allowed in
  `next.config.ts` images config.

### Pages & routing

- The `Header` is `fixed`. It renders transparent/white **only over the homepage hero**; on every
  other route it is solid (route-aware via `usePathname`). So non-home pages must start their first
  section with top padding (`pt-28`) to clear the bar.
- Listing pages are **URL-driven**: filters/sort/pagination live in the query string. Read them in
  the server component via `getParam(searchParams, key)` and build links with `buildHref(...)` from
  `src/lib/query-string.ts`. `searchParams` is a Promise in Next 16 — `await` it.
- Filter UIs are server-rendered links (no client state); only the sort control (`SortSelect`) and
  the mobile filter `Sheet` (`MobileFilters`) are client components. The shop lives at
  `/products` and honors `?room=`, `?category=`, `?material=`, `?sort=`, `?page=`.

### Component organization

Group app components by area under `src/components/`:

- `src/components/layout/` — shared shell (e.g. `header.tsx`, `footer.tsx`).
- `src/components/home/` — homepage sections (e.g. `hero.tsx`).
- `src/components/<page>/` — sections for other pages, one folder per page/area.
- `src/components/ui/` — shadcn primitives (generated; avoid editing by hand).

Export components as named exports (`export function Hero() {}`). Frontend pages live under
`src/app/(frontend)/`; the layout there renders `<Header>` and `<Footer>` around all pages.

### Assets

- Logo: `public/logo.png` (wide wordmark + tree mark, transparent bg — place on light surfaces).
- Photography: `public/Images/*.webp`. Reference with a leading slash, e.g. `/Images/living-room1.webp`.
