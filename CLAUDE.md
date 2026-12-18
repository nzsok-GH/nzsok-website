# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start Astro dev server (HMR)
npm run check      # astro check (type-check .astro/.tsx)
npm run build      # astro build → static site in dist/ (prebuild runs astro check)
npm run preview    # preview the production build locally
```

## Architecture

This is an **Astro** static site deployed on **Vercel**. Astro renders every route to real HTML at build time (`output: "static"`), so there is no SPA redirect — each route is its own `.html` file. Client-side navigation and the cross-page fade are handled by Astro's View Transitions (`<ClientRouter />` in the layout).

**Routing** is file-based in `src/pages/`: `index.astro` (`/`), `about.astro`, `education.astro`, `enrol.astro`, `volunteer.astro`, `media.astro`, plus two error pages — `404.astro` (not-found) and `500.astro` (server/render error). Both render with the `bare` layout prop (no nav, no intro loader) and share the same `.error-main` / `.error-title` layout: a heading, a home-link `.btn-primary`, and a quick-nav list of the main pages.

**Layout** (`src/layouts/Layout.astro`): wraps every page. Holds the `<head>` (meta/OG tags, favicons, jsDelivr font preconnect, the Behold Instagram widget script, and an `EducationalOrganization` JSON-LD block), `<ClientRouter />`, the `<LoadingScreen>` + `<Navigation>` islands, and Vercel `<Analytics>`. Pages pass `title` / `description` / `canonical` / `transparentNav` / `bare` props. Site-wide prefetch (`prefetchAll`, hover strategy) is configured in `astro.config.mjs`.

**Scroll region.** The `<body>` itself does not scroll (`overflow: hidden`); the page `<slot>` is wrapped in `#page-scroll` (`.page-scroll`), a `position: fixed` element pinned `top: var(--nav-h)` (72px) → bottom with `overflow-y: auto`. This is so the scrollbar **starts below the fixed nav**, scoped to the page content + footer. Consequences: the scrolling element is `.page-scroll`, **not** `window` — `SectionTabs` scroll-spy listens on it (via `getElementById("page-scroll")`), and the sticky tab bar uses `top: 0` (the region already starts under the nav). `bare` pages (404/500) get `.page-scroll.bare` with `top: 0`. The hero sizes to `calc(100vh - var(--nav-h))` to fill exactly the visible region.

**Islands vs. static.** Astro renders React components to static HTML with **zero client JS unless given a `client:*` directive**. The pattern here:

- **Hydrated islands** (interactive): `LoadingScreen.tsx` (`client:load transition:persist`, intro logo reveal that plays once per full load, not on View Transition navigations), `Navigation.tsx` (`client:load`, mobile menu state), `SectionTabs.tsx` (`client:load`, scroll-spy on about/education/enrol), `ClassDojoSection.tsx` (`client:visible`, auto carousel on education), `CampusSection.tsx` (`client:visible`, auto-scrolling campus photo carousel on about).
- **Hero** (`HeroSection.tsx`, home only): a **CSS-only** full-bleed photo mosaic — horizontally panning rows of build-optimized WebP photos behind the copy. No directive is needed (the animation is pure CSS keyframes). The photo set is loaded and re-encoded at build time by `src/lib/heroPhotos.ts` (`getHeroPhotos`), which globs `src/assets/hero/hero-*.jpg` through `astro:assets`.
- **Static React content** (no directive → server-rendered, no JS shipped): `AboutSections.tsx` (exports `AboutIntroSong` = intro/교가 and `AboutBoardStaffCampus` = board/staff/campus intro), `HistorySection.tsx` (vertical 연혁 timeline), `EducationSections.tsx` (schedule/programs/annual), `EnrolContent.tsx` (grade/procedure/tuition/contact), `VolunteerContent.tsx` (도우미 recruitment/contact, links to the hub application form). These hold the page data as plain consts and render the markup; keep them directive-free.
- `Footer.astro` is a plain Astro component (links only).

Every hydrated island is wrapped in `ErrorBoundary.tsx` (a small React class component) so a client-side throw in one island can't blank the page — it logs a `console.warn` (tagged with the island `name`) and renders the optional `fallback` (nothing by default), leaving the surrounding static HTML intact. When adding a new `client:*` island, wrap its rendered tree the same way.

When editing a page's static content, edit the corresponding `*Sections.tsx` / `*Content.tsx` component, not the `.astro` page (the page just composes islands + static components + Footer inside `<main>`).

**Styling** (`src/styles/index.css`, imported by `Layout.astro`): Tailwind v4 via the `@tailwindcss/vite` plugin (wired in `astro.config.mjs`). Brand colors/fonts are declared in `@theme { }` (available as utilities) and mirrored in `:root { }` as `var(--…)` for use in the custom CSS rules below. Fonts are loaded from jsDelivr via `@font-face`. Per-page hover effects that can't be CSS live inside the relevant island.

Shared style **tokens applied via inline React styles** (not CSS) live in `src/lib/styles.ts`: the section-heading object `H2_STYLE` and the spacing constants `SECTION_GAP` (80), `HEADING_GAP` (32, baked into `H2_STYLE`), and `SCROLL_MARGIN_TOP` (76). The content components import these instead of hard-coding the numbers, so every section shares one heading→content gap and one between-section gap. See [`DESIGN.md`](DESIGN.md) → "Layout & spacing".

### Design system — follow [`DESIGN.md`](DESIGN.md)

Before writing or editing ANY UI (new sections, components, styling tweaks), read and follow
[`DESIGN.md`](DESIGN.md) — it is the source-of-truth design reference. Key rules that are easy
to violate:

- **Pastel palette only**, from the tokens in `@theme {}` / `:root {}`. Don't introduce
  off-palette or high-chroma colors; reach for an existing token first.
- **No `box-shadow` / `text-shadow`** anywhere. Create depth with color and 1px low-alpha
  borders.
- **SUIT for all UI text**; section `<h2>`s use the shared `H2_STYLE` values (SUIT,
  `clamp(24px,3vw,36px)`, 700, `#1c2b3a`).
- New scroll-target section ids need `scroll-margin-top: 76px`; content sits in the 1200px
  container with the standard page padding.
- A genuinely new design token must be added to **both** `@theme` and `:root`, and `DESIGN.md`
  updated to match.

**Media page** (`media.astro`): Instagram only — the `<behold-widget>` web component (script loaded in the layout head). There is no photo-album gallery or CMS.

### Copy — follow [`COPY.md`](COPY.md)

Before writing or editing any Korean copy (page text, headings, buttons, alt text, meta
`description`), read and follow [`COPY.md`](COPY.md). It mirrors the 문구 section of
nzsok-hub's `src/stories/Rules.mdx`; change both together. Open copy fixes are tracked in
[`docs/TODO.md`](docs/TODO.md).

One site-only exception: the website says **학부모**, not 보호자, even though COPY.md's 용어
table lists 학부모 as a term to avoid. Don't "fix" it back.

## Deployment

Vercel auto-detects Astro (`astro build` → `dist/`). No `vercel.json` rewrite is needed since routes are real HTML files. `public/` holds static assets (logo, favicons, `classdojo/`, `sherwood-school/`, `robots.txt`). The sitemap is generated automatically at build by `@astrojs/sitemap` (`sitemap-index.xml`) from the actual routes — no manual upkeep.
