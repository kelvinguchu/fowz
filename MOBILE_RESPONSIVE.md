# Mobile Responsiveness — Worklist

Goal: make the whole Fowz site great on phones. The **hero** and **layout** components
(`components/home/hero.tsx`, `components/layout/header.tsx`, `components/layout/footer.tsx`) are
**already done — do not touch them**. This file covers everything else.

Read `AGENTS.md` first for the project conventions (no dark mode, brand tokens, `react-icons/fi`
outline icons, shadcn `components/ui`, `font-heading`, `py-8 md:py-10` sections).

## Global rules

1. **Mobile sections must use ≥94% of the width.** Total horizontal padding ≤ 6%. In every section
   container / `GUTTER` constant, change the **base** padding from `px-4` to **`px-[3%]`**. Keep the
   `sm:` and larger steps exactly as they are.
   - Marketing gutter: `w-full px-4 sm:px-6 lg:px-12 xl:px-20 2xl:px-28` → `w-full px-[3%] sm:px-6 lg:px-12 xl:px-20 2xl:px-28`
   - Listing gutter: `w-full px-4 sm:px-6 lg:px-8 xl:px-10` → `w-full px-[3%] sm:px-6 lg:px-8 xl:px-10`
2. **No horizontal scroll** at 360 / 390 / 414px widths. Verify nothing overflows.
3. **Headings scale down on mobile.** Pattern already in use: `text-3xl sm:text-4xl lg:text-5xl`.
   Don't let a heading start larger than `text-3xl`/`text-4xl` on mobile.
4. **Tap targets ≥ 40px** (h-10/h-11). Don't shrink interactive controls below that.
5. **Do NOT use the shadcn `Sheet`** for mobile UI — the user considers it a crime here. Get
   creative instead (see "Mobile filters" below). The mobile nav already uses a full-screen overlay
   in `header.tsx` — copy that pattern.
6. Two-column `lg:grid-cols-2` layouts already collapse to one column on mobile — just check spacing
   and image order (`order-first/last`).

## Files to update (just the gutter unless noted)

- `src/components/home/browse-by-room.tsx` — gutter base → `px-[3%]`. Bento grid already stacks.
- `src/components/home/featured-collections.tsx` — gutter base → `px-[3%]`.
- `src/components/home/featured-products.tsx` — gutter base → `px-[3%]`.
- `src/components/home/why-fowz.tsx` — gutter base → `px-[3%]`. Split grid already stacks.
- `src/app/(frontend)/collections/page.tsx` — gutter base → `px-[3%]`.
- `src/app/(frontend)/about/page.tsx` — gutter base → `px-[3%]` (every section uses the same const-like string; update each).
- `src/app/(frontend)/gallery/page.tsx` — gutter base → `px-[3%]`. Masonry is fine.
- `src/components/products/product-card.tsx` — card; no gutter. Verify text/badges fit at 2-up on
  360px. Should be fine.
- `src/components/collections/collection-card.tsx` — card; verify. Should be fine.
- `src/components/products/product-showcase.tsx` — two-column already stacks. Check the thumbnail
  strip (`grid-cols-5`) isn't too cramped on small phones; if needed, make it `grid-cols-4`.

### `src/app/(frontend)/products/page.tsx` and `src/app/(frontend)/collections/[slug]/page.tsx`

- Gutter base → `px-[3%]`.
- **Toolbar overflow fix.** The search + sort group is in a flex row; on a narrow phone the
  full-width search pushes the sort out. Make the search flex and the sort fixed:
  ```tsx
  <div className="flex items-center gap-3">
    <ProductsSearch initialValue={search} className="flex-1 sm:w-64 sm:flex-none" />
    <SortSelect value={sort} />
  </div>
  ```
- The collection hero band uses `pt-32 pb-12`; that's fine, but ensure the title is `text-3xl`-ish
  on mobile.

## Mobile filters (creative, no Sheet)

`src/components/products/mobile-filters.tsx` currently wraps the filters in a `Sheet`. Replace it
with a **full-screen filter overlay** mirroring the mobile menu in `header.tsx`:

- A "Filters" trigger button (keep `Button variant="outline"`, `FiSliders`).
- On open, a `fixed inset-0 z-[60]` panel (`bg-background text-foreground`) that fades/slides in,
  with a header row ("Filters" + a close `FiX` button), the existing `ProductFilters` in a
  scrollable area, and an "Apply / View results" button at the bottom that closes the overlay.
- Lock body scroll while open and close on Escape (copy the `useEffect` from `header.tsx`).
- Keep the existing behavior of closing when a filter link is followed.
- Do not change `ProductFilters` itself (server component) — only its mobile container.

## How to verify

Run the app and check `/`, `/products`, `/collections`, a collection detail, `/products/<slug>`,
`/contact`, `/about`, `/gallery` at 360px and 390px:
- content uses ~94% width, comfortable but not cramped;
- no horizontal scrollbar;
- the mobile menu and the new mobile filters are full-screen overlays (no Sheet);
- headings, cards and toolbars wrap cleanly.
