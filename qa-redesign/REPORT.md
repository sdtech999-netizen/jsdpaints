# JSD Paints Next.js Redesign — Review & QA Report

Date: 17 December 2026
Target: `C:\SharedFolder\JSD Paints\Website` (Next.js 15 / React 19 / TypeScript / Tailwind / Prisma CMS)
Status: Local implementation complete. No deployment, DNS, production database or WordPress changes were made.

## Design Direction

**Aesthetic name:** *The Colour Atelier — Editorial Paint Journal*
**Hybrid direction:** Colourful Editorial + Premium Lifestyle Photography.

If the logo were removed, the site is recognisable by its oversized Plus Jakarta Sans headlines, cobalt/cream canvas, warm paper neutrals, golden-yellow paint accents, multi-colour editorial stripe, asymmetric photography collages, actual JSD packaging used only as secondary detail, and a full-width yellow marquee band.

### Design System Snapshot

- **Typography:** Existing self-hosted `Plus Jakarta Sans` for display headings and `Inter` for body copy (no new font dependencies). Headlines use tight tracking and compressed leading; body copy stays readable at 1.6–1.85 line-height.
- **Core colours:** warm paper `#FCF9F3`, cream `#F7F2E8`, ink `#102536`, navy `#0B2A45`, cobalt `#0E5A96`, ocean `#1673B9`, golden yellow `#F6B943`, terracotta coral `#E2725B`, teal `#2E8B8B` (buttons use accessible `#237575`), plum `#7B4E8C`, sage `#7FA98E`.
- **Spacing rhythm:** fluid section padding (`clamp(4rem, 8vw, 7.25rem)`), 24–40px page gutters, 1.5rem card radii and asymmetric 12/16/20px layout gaps.
- **Motion:** CSS-first scroll reveals, one hero marquee, subtle rAF hero/section parallax, hover zoom and lift states. All motion is disabled or neutralised under `prefers-reduced-motion`.
- **Imagery rule:** Product cards and product detail heroes lead with real-world application photography; authentic JSD packs are layered as a small corner overlay. Pack-only primary images were removed from product cards.

## Scope Delivered

- New global shell: utility bar, sticky editorial header, real JSD logo lockup, Products mega-menu, Business Opportunities dropdown, Blog navigation, mobile accordion menu, colour-stripe footer, floating contact pill and mobile action bar.
- Fully redesigned homepage: cobalt hero collage with ticker, two journey paths, asymmetric category mosaic, product highlights, dark range showcase, about story collage, manufacturing editorial, business plan cards, company gallery strip, FAQ, journal preview and dark enquiry CTA.
- Redesigned inner pages: About, Products catalogue, Product detail, Business Opportunities, Plan detail (A/B/C/D), Gallery, Blog, Blog article, Contact, Privacy notice, managed CMS pages, error state and 404.
- Reworked shared UI: `Button`, `Container`, `SectionHeading`, `Eyebrow`, `Badge`, `Logo`, `Breadcrumbs`, `FaqAccordion`, `ProductCard`, `ProductFilters`, `CategoryCard`, `PlanCard`, `GalleryGrid`, `EnquiryForm` styling, `PageBlocks`.
- Added `ScrollReveal` client component for server-rendered section reveals and parallax.
- Added `src/data/productImagery.ts` to map all 24 product slugs to application imagery and authentic pack overlays.
- Extended `siteImages.ts` with editorial application photography, brand logo and damp-proof pack entries.

## Reuse From the Previous WordPress Redesign

Only concepts and licensed photography assets were reused — no WordPress PHP, CSS, JavaScript or template implementation was copied.

- Reused the approved visual direction, palette roles, colour-block/editorial page grammar, product-card application-image rule and the idea of packaging as a secondary detail.
- Reused 20 Pexels-licensed WebP application photographs from the WordPress asset library, copied into `public/images/editorial/` and credited in `public/images/CREDITS.md`.
- Reused supplied company brand artwork for the header/footer logo (`jsd-logo.webp`) and damp-proof pack overlay (`pack-damp-proof.webp`).
- The WordPress folder was not edited, deployed or deleted during this phase. Pre-correction WordPress work remains on disk untouched from the correction onward.

## Product Imagery Coverage

- 24 product detail routes checked; all 24 return 200 with an H1.
- Every catalogue card uses a mapped application image; product cards no longer show the vector bucket as the hero image.
- Authentic JSD pack overlays are shown for Royal Matte, Royal Glossy, HydroLock and the Damp Proof range where company pack material exists; CMS-managed images are preserved as secondary overlays.
- Application images are labelled as illustrative; pack overlays explicitly note authentic company material and that the pack label governs.

## Verification Results

### Build & Static Checks

- `npm run typecheck`: pass.
- `npm run build`: pass (Next.js 15.5.29 production build).
- First Load JS: shared 103 kB; homepage 136 kB; products 127 kB; product detail 136 kB; contact 130 kB; gallery 124 kB. No new runtime dependencies added.
- `next.config.ts`: removed the browser-ignored `upgrade-insecure-requests` directive from the report-only CSP to remove a console error; HSTS remains configured. No security headers were weakened.

### Functional QA (production server, no real leads created)

Automated Playwright QA: **27/27 passed**.

- Responsive route matrix: 8 widths (1920, 1440, 1280, 1024, 768, 390, 360, 320) x 14 routes; no horizontal overflow, one H1, header/footer present, no missing image alt.
- SEO: unique titles across all 14 tested routes, descriptions, canonicals, JSON-LD present, 404 noindex, `sitemap.xml` and `robots.txt` 200.
- Desktop Products mega-menu and Business Opportunities dropdown open on hover within the viewport.
- Mobile menu open, scroll lock, Products accordion, Escape close and scroll unlock.
- Products: 24 initial cards, category/range/text filters, empty state, clear filters, URL category state on reload.
- Gallery: category filter 8 -> 4, lightbox focus/scroll lock, ArrowRight navigation, Escape close and focus return.
- Reduced motion: reveals visible, ticker stopped, parallax off, smooth scrolling disabled. Normal motion: ticker and subtle parallax active.
- FAQ accordion opens.
- Forms: client validation focuses the first invalid field; general, product, business-plan and dealer submissions all show success references; payloads include consent snapshot. All `/api/enquiry` calls were intercepted in Playwright so **no real lead was written**.

Additional checks:

- Internal/sitemap link crawl: **58 links checked, 0 failures**.
- All 24 product detail slugs: **24 checked, 0 failures**.
- Final screenshot capture: 14 routes x desktop/mobile top + full-page = 56 images; **0 broken images, 0 missing alts, 0 overflow, 0 console errors** (expected 404 status on `/not-a-real-page`).
- Final screenshots and interaction states are saved under `qa-redesign/screenshots/`.

### Lighthouse Audits (local production server)

Saved under `qa-redesign/lighthouse/`.

| Audit | Performance | Accessibility | Best Practices | SEO | Key metrics |
| --- | --- | --- | --- | --- | --- |
| Home — mobile | 85 | 100 | 100 | 100 | LCP 1.3s, CLS 0, TBT 570ms |
| Product detail — mobile | 90 | 100 | 100 | 100 | LCP 2.3s, CLS 0, TBT 360ms |
| Home — desktop | 56 | 100 | 100 | 100 | LCP 2.2s, CLS 0.003, TBT 530ms |

Additional mobile audits (Accessibility / Best Practices / SEO) all scored **100 / 100 / 100** for Home, Products, Business Opportunities, Plan A, Blog, Contact, About, Gallery, Blog article and Privacy.

Desktop performance in the local single-run headless audit was materially lower than mobile and should be treated as an environment-sensitive baseline rather than a production guarantee. Main observed opportunity: render-blocking CSS/font payload and main-thread style/layout work on the long homepage. No third-party scripts were added; imagery uses `next/image`, local WebP sources and above-the-fold `priority` loading.

## Known Notes

- The local environment had no database connection (`PrismaClientInitializationError`); the existing `safeDbRead` fallback served the static catalogue and blog content. The Prisma schema, CMS APIs, lead storage and analytics changes that were already in the working tree were preserved. No production database was read or modified.
- Existing uncommitted changes in `.env.example`, lead schema/store, analytics helpers and `EnquiryForm` were left intact; only the visual class constants within `EnquiryForm` were updated.
- The local production server is running on `http://127.0.0.1:3000` for preview.
- Deployment, DNS, Hostinger and production environment remain untouched.

## Key Files

- `src/app/globals.css`: editorial design system, components, motion and responsive rules.
- `tailwind.config.ts`: new colour tokens, opacity values and shadow/motion tokens.
- `src/components/layout/Header.tsx`, `Footer.tsx`, `FloatingContact.tsx`, `MobileActionBar.tsx`: new global shell.
- `src/components/home/*`: redesigned homepage sections.
- `src/app/(site)/**/page.tsx`: redesigned public routes.
- `src/components/products/ProductCard.tsx`, `ProductFilters.tsx`, `CategoryCard.tsx`: catalogue UI.
- `src/components/gallery/GalleryGrid.tsx`: filterable gallery and lightbox.
- `src/components/forms/EnquiryForm.tsx`: preserved logic; new form styling hooks.
- `src/data/productImagery.ts`: application image and pack overlay mapping.
- `src/components/ui/ScrollReveal.tsx`: reveal and parallax controller.
- `public/images/editorial/`, `public/images/jsd-logo.webp`, `public/images/pack-damp-proof.webp`: reused licensed/company assets.
- `public/images/CREDITS.md`: updated credits for new assets.
- `qa-redesign/`: final report, screenshots and Lighthouse reports.
