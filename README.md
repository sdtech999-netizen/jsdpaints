# JSD Paints & Technologies — Corporate Website

A complete, responsive corporate website for **JSD Paints**, the decorative paint brand of **Jaskan SD Technologies India Pvt Ltd**, Chennai.

Built with:

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide icons**
- Local, optimised images (no external image dependency at runtime)

---

## Run the website locally

```bash
cd "C:\Jaskan sd Technology\Website"
npm install
npm run dev
```

Open **http://localhost:3000**.

> If PowerShell blocks `npm.ps1` on this machine, run `npm.cmd run dev` instead, or allow local scripts with:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

Production build:

```bash
npm run build
npm start
```

Type check:

```bash
npm run typecheck
```

There is no lint script configured because the project does not include an ESLint config. The production build performs TypeScript and Next.js validation.

---

## Pages included

| Route | Purpose |
| --- | --- |
| `/` | Homepage — hero, company intro, categories, ranges, why choose, business plans, manufacturing, testimonials, blog, final CTA |
| `/about` | Company story, verified facts, values, timeline, leadership, contact |
| `/products` | Full catalogue with search and filters (category, range, type, pack size) |
| `/products/[slug]` | 24 product detail pages with prices, packs, application and enquiry form |
| `/business-opportunities` | Plan comparison, process, FAQ, franchise enquiry form |
| `/business-opportunities/[slug]` | Four detailed plan pages (A, B, C, D) with inclusions, support, breakdowns and FAQs |
| `/gallery` | Filterable gallery with accessible lightbox and genuine JSD company photographs |
| `/blog` | Six SEO-oriented paint guides |
| `/blog/[slug]` | Article pages with related reading |
| `/contact` | Contact cards, map, checklist and contact form |
| `/sitemap.xml` | Generated sitemap |
| `/robots.txt` | Generated robots file |

---

## Where to edit content

Everything is centralised so management can update the site without hunting through components.

### 1. Contact details, address, phones, WhatsApp

**`src/data/site.ts`**

Update:

- `phones` — display text and `tel:` value
- `whatsapp.number` — digits only, with country code (e.g. `917305090651`)
- `address` — lines, city, pincode, landmark and map query
- `gst`, `cin`, `priceListDate`
- `social` — add verified official profile URLs when available
- `email` — currently `null` because no verified company email was supplied
- `enquiryEndpoint` — optional form endpoint (see below)

The phone numbers, address and branding were taken from the supplied price list, plan brochures and the company's current sales video material. **Confirm the address and phone list with management before launch** — the public IndiaMART listing still shows an older E H Road address.

### 2. Products, prices and categories

**`src/data/products.ts`**

- `productCategories` — the eight category cards and navigation
- `products` — every product, range, pack size, listed price, summary and benefits
- Products with `priceOnRequest: true` show “On request”
- The price note uses `site.priceListDate`

To add a product, copy an existing object, give it a unique `slug`, add it to the right category/categories, and add its pack prices. Product cards, detail pages, filters and the sitemap update automatically.

Product images:

- Products with an `image` use a real photograph.
- Products without an `image` use the generated vector paint-bucket visual (`src/components/ui/ProductVisual.tsx`). This is deliberate: it avoids using a stock photo and pretending it is a specific JSD pack.

### 3. Business plans

**`src/data/plans.ts`**

- Headline investments
- Inclusions, support, suitable profiles
- Setup steps and FAQs
- Plan A breakdown (shown transparently alongside the headline)

**Important:** The Plan A brochure headline is ₹10,99,000 while its itemised breakdown totals ₹11,59,377. Both figures are displayed. Do not silently change one to match the other. The same principle applies to any brochure totals that differ.

### 4. Blog content

**`src/data/blog.ts`** — six articles, each with sections, bullets and metadata.

### 5. Gallery and testimonials

- `src/data/gallery.ts` — genuine JSD company photographs, captions and categories. The gallery is not padded with stock images.
- `src/data/testimonials.ts` — **placeholder** testimonials, clearly labelled in the UI. Replace with consented, verified customer feedback before launch.

---

## Enquiry forms and CRM integration

The site does **not** pretend to store submissions. No database is included.

By default, every form:

1. Validates the fields in the browser.
2. Builds a structured WhatsApp message.
3. Opens WhatsApp with the message pre-filled so the lead reaches the JSD team immediately.
4. Shows a clear confirmation screen explaining that WhatsApp is the delivery channel.

This works without any backend. The floating WhatsApp button and click-to-call links also work without a backend.

### Connect a backend or CRM (optional)

Set one environment variable:

```bash
# .env.local
NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://your-endpoint.example.com/enquiries
```

The form will `POST` JSON to that URL before opening WhatsApp. A typical payload:

```json
{
  "variant": "product",
  "productName": "Royal Matte Finish (Ceiling) Paint – Latex",
  "name": "Customer name",
  "phone": "9876543210",
  "city": "Chennai",
  "category": "Ceiling Paints",
  "plan": "",
  "investment": "",
  "experience": "",
  "subject": "",
  "message": "Requirement details",
  "consent": true,
  "submittedAt": "2026-12-07T10:00:00.000Z"
}
```

Good endpoint options:

- Formspree / Getform / Basin
- Zapier or Make webhook
- Google Apps Script web app
- Your own CRM API
- A Next.js route handler that forwards to a CRM

If you use a Next.js route handler, keep the CRM API key server-side. Example outline:

```ts
// src/app/api/enquiry/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  // Validate the payload server-side.
  // Forward to your CRM using a server-only API key, e.g. process.env.CRM_API_KEY.
  const response = await fetch(process.env.CRM_WEBHOOK_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
```

Then set:

```bash
NEXT_PUBLIC_ENQUIRY_ENDPOINT=/api/enquiry
```

Notes:

- Direct browser-to-CRM requests can be blocked by CORS. A server-side route handler avoids that.
- The WhatsApp hand-off always remains available as a fallback.
- The consent checkbox is required and covers follow-up communication.

---

## Contact and pricing accuracy

This project follows the supplied material:

- Product names and prices: supplied JSD price list dated **09-05-2026**
- Business plan headline prices: current JSD plan brochures
- Address and phones: supplied brochures and current company sales video
- GST and CIN: company public listing
- Company history: public company website

The following should be verified with management before a public launch:

1. Current street address (the public listing shows an older E H Road address).
2. Current phone numbers and WhatsApp number.
3. Product-wise 5-year warranty terms.
4. Current GST, freight and minimum-order conditions.
5. Any product specification, coverage or drying-time claim not already on the pack.
6. Official social media profile URLs (none were verified, so no social links are shown).
7. A verified company email address (none was supplied, so no email is displayed).

The website deliberately does **not** claim:

- ISO or other certifications
- Guaranteed profit, ROI or payback
- Specific coverage, drying times or application instructions that were not supplied
- That stock photos are JSD factories

---

## Images and credits

### Central image system

All website image paths are defined in **`src/data/siteImages.ts`** and grouped by section:

- `hero`, `welcome`, `categories`, `ranges`
- `manufacturing`, `business` (Plans A–D)
- `about`, `cta`, `products`
- `blog`, `gallery`

Components and data files import from this configuration. To replace an image, update its `src` in `siteImages.ts` only; do not scatter paths through React components.

The homepage hero is approved. Change `siteImages.hero` only with design sign-off.

The configuration also stores:

- descriptive `alt` text
- photographer/source `credit`
- licence
- `companyPhoto: true` for genuine JSD material
- `replaceWithCompanyPhoto: true` where a genuine JSD photograph would be preferable in future

### Genuine JSD material

Used only where it genuinely represents the company:

- `jsd-royal-matte.jpg`, `jsd-royal-glossy.jpg`, `jsd-hydrolock.jpg`, `jsd-damp-proof.jpg`
- `jsd-manufacturing.jpg`, `jsd-team.jpg`, `jsd-shop.jpg`, `jsd-shop-sign.jpg`, `jsd-splash.jpg`

### Stock photography

General marketing sections use distinct royalty-free photographs from Pexels and Unsplash. Each category, plan, blog article and section has its own relevant image.

- The gallery uses **genuine JSD photographs only**. It is not padded with repeated or stock images.
- Stock images are illustrative and are not presented as JSD products or facilities.
- Source, photographer and licence details are maintained in **`public/images/CREDITS.md`**.

### Image quality and fallbacks

- Images are stored locally in `public/images/`; there is no runtime dependency on external image hosts.
- `next/image` provides responsive sizing, lazy loading below the fold and modern format optimisation.
- The shared `SafeImage` component (`src/components/ui/SafeImage.tsx`) shows a branded fallback if an asset fails to load.
- Images use consistent aspect ratios and `object-fit: cover`, with optional `objectPosition` for unusually cropped subjects.

If management supplies higher-resolution product and facility photos, add them to `public/images/`, update the matching entry in `siteImages.ts`, and update `CREDITS.md`.

---

## Project structure

```
src/
  app/
    layout.tsx                 Root layout, fonts, metadata, JSON-LD
    page.tsx                   Homepage
    globals.css                Tailwind + design tokens
    about/page.tsx
    products/page.tsx
    products/[slug]/page.tsx
    business-opportunities/page.tsx
    business-opportunities/[slug]/page.tsx
    gallery/page.tsx
    blog/page.tsx
    blog/[slug]/page.tsx
    contact/page.tsx
    not-found.tsx
    sitemap.ts
    robots.ts
  components/
    layout/                    Header, Footer, FloatingContact
    ui/                        Button, Section, Container, Logo, Breadcrumbs, FaqAccordion, ProductVisual, SafeImage
    home/                      Homepage sections
    products/                  ProductCard, CategoryCard, ProductFilters
    business/                  PlanCard
    forms/                     EnquiryForm (client-side validation + WhatsApp hand-off)
    gallery/                   GalleryGrid (filters + lightbox)
  data/
    site.ts                    Contact/settings
    products.ts                Catalogue and prices
    plans.ts                   Business plans
    blog.ts                    Articles
    gallery.ts                 Gallery items
    siteImages.ts             Central image paths, alt text, credits and company-photo flags
    testimonials.ts            Placeholder testimonials
  lib/
    utils.ts                   cn, INR formatting, WhatsApp links, dates
public/
  images/                      Optimised local images
  images/CREDITS.md            Stock-photo source and licence attribution
  icon.svg
```

---

## SEO and accessibility

- Per-page metadata, canonical URLs and Open Graph tags
- JSON-LD for LocalBusiness, WebSite, Product, Article and FAQ
- Generated `sitemap.xml` and `robots.txt`
- Semantic landmarks (`header`, `nav`, `main`, `footer`)
- Skip-to-content link
- Visible focus states
- Keyboard-accessible dropdown navigation, FAQ accordions and gallery lightbox
- Form labels, `aria-invalid`, error descriptions and live status messages
- Reduced-motion support
- Mobile-first responsive layouts

Set the production domain before deploying:

```bash
NEXT_PUBLIC_SITE_URL=https://www.sd-techs.com
```

---

## Deployment

The site is a standard Next.js app and can be deployed to:

- Vercel (recommended)
- Any Node.js host that can run `next build` and `next start`
- A Docker container

Remember to set `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_ENQUIRY_ENDPOINT`) in the hosting environment.

---

## Content status

| Item | Status |
| --- | --- |
| Product catalogue and listed prices | Complete, based on supplied price list |
| Business plan pages | Complete, with headline/breakdown transparency |
| Forms | Working (validation + WhatsApp hand-off) |
| Backend storage | Not included — documented above |
| Testimonials | Clearly marked placeholders |
| Official social links | Not included — no verified profiles supplied |
| Company email | Not included — no verified address supplied |
| Product technical data | Marked “refer to pack label / confirm with JSD” where unverified |
| Company facility photos | Authentic JSD material used where available |
| Image management | Centralised in `src/data/siteImages.ts`; credits in `public/images/CREDITS.md` |
| Image repetition | Unique, section-specific images; gallery is JSD-only |
