# JSD Paints — Website Security Audit & Hardening Report

**Site:** https://jsdpaints.com
**Stack:** Next.js 15.5.29 (App Router), React 19, TypeScript, Tailwind CSS
**Hosting:** Hostinger (Node.js + Hostinger CDN)
**Audit type:** Read-only source review + safe hardening (no hosting/DNS/CDN changes applied)
**Checkpoint before changes:** git HEAD `450f059`; backups + patch in
`C:\Users\Asraf\AppData\Local\Temp\opencode\jsd-security-backup`
**Date:** 2026-12-09

---

## 1. Executive summary

The application is **already well hardened**. It has no database, no file uploads, no
user-supplied redirects, no dynamic HTML injection, and no committed secrets.
Server-side validation, honeypot + timing checks, Origin/CSRF checks, rate limiting,
duplicate protection, an HMAC-signed HttpOnly admin session, CSV formula-injection
protection, and a clean dependency tree are all present.

**Confirmed critical/high vulnerabilities found: none.**

The audit identified one meaningful gap (no Content-Security-Policy at all) and a
handful of medium/low hardening opportunities. Four safe, low-risk fixes were
implemented and verified without changing business functionality, SEO, or performance:

1. Added a **Content-Security-Policy in Report-Only mode** (cannot break the site).
2. Added a **byte-capped streaming body reader** (prevents memory-exhaustion via
   oversized/chunked POST bodies).
3. Escaped `<` in the root-layout JSON-LD (defense-in-depth) and routed it through the
   existing `JsonLd` helper.
4. Git-ignored the lead data directory (`/data/`, `*.jsonl`) to prevent accidental
   commit of customer PII, and added `noindex` to `/api/*`.

A few items require **your decision or hosting access** (CSP enforcement, trusting
proxy IP headers, shared rate-limit store, Hostinger settings). Those are listed
separately and **were not applied**.

Production build: **successful (53 pages)**. All security runtime checks: **21/21 pass**.
SEO: **unchanged and intact** (robots, sitemap, canonicals, public pages, Search Console
verification unaffected).

---

## 2. Scope and method

Inspected the full project: app routes, API route handlers, admin pages, forms,
validation schema, server libraries (auth, rate-limit, dedupe, storage, request
helpers), analytics/consent, SEO files (`robots.ts`, `sitemap.ts`, metadata, JSON-LD),
configuration (`next.config.ts`), environment handling, `.gitignore`, `package.json`,
and git history.

Scans performed:
- `npm audit` (JSON) — dependency CVE assessment.
- Secret scan of working tree and full git history (private keys, cloud keys, tokens,
  hardcoded password/secret/api-key assignments).
- Public-folder scan for exposed `.map`, `.env*`, backups, archives, SQL dumps.
- Pattern scan for `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`,
  `process.env` usage, and `NEXT_PUBLIC_*` exposure.
- Checkpoint backup + diff captured before any edit.

No destructive or denial-of-service testing was performed. Testing was limited to the
local production build on `http://localhost:3100`.

---

## 3. Architecture (security-relevant)

| Area | Implementation |
| --- | --- |
| Data storage | **No database.** Leads saved to append-only JSONL file (`LEAD_STORAGE_DIR`, mode `0600`) and/or forwarded to an env-configured HTTPS webhook. |
| File uploads | **None.** |
| Public API | `POST /api/enquiry` (lead intake) only. |
| Admin API | `/api/admin/login`, `/api/admin/logout`, `/api/admin/leads.csv`. |
| Auth | Single-password gate; HMAC-signed expiry cookie (`HttpOnly`, `SameSite=Strict`, `Secure` in prod, 8h). Constant-time password + signature comparison. Admin disabled unless `ADMIN_PASSWORD` is set. |
| Middleware | **None.** Admin pages each verify the session token server-side before rendering. |
| Third parties | GTM, GA4, Meta Pixel, Google Ads — all loaded **only after consent**, IDs validated against strict regexes. |
| Forms | Shared `validateEnquiry` runs in browser and **re-validated on the server**; honeypot field + minimum-fill timing + max form age. |

---

## 4. Findings

Severity legend: Critical / High / Medium / Low / Informational.
All findings below are **confirmed from source**, unless marked "Potential risk".

### 4.1 Critical
None.

### 4.2 High
None confirmed.

### 4.3 Medium

**M1 — No Content-Security-Policy (XSS mitigation missing) — FIXED (report-only)**
- Impact: A cross-site-scripting flaw would have no CSP backstop; third-party script
  origins were unconstrained.
- Location: `next.config.ts` (no CSP header previously).
- Fix applied: Added `Content-Security-Policy-Report-Only` with `default-src 'self'`,
  `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'self'`, `form-action 'self'`,
  explicit allow-lists for the analytics providers, and `upgrade-insecure-requests`.
  Report-Only **does not block anything**, so it cannot break the site.
- Follow-up (manual, needs decision): After reviewing violation reports in production,
  rename the header to `Content-Security-Policy` to enforce. To then remove
  `'unsafe-inline'` from `script-src`, wire a per-request nonce through middleware (Next
  emits inline hydration scripts; nonce work is a separate, testable change).

**M2 — Client-controllable IP headers used for rate limiting — Potential risk (needs hosting confirmation)**
- Impact: If Hostinger does not strip client-supplied `CF-Connecting-IP` / `X-Real-IP`
  headers, an attacker could rotate them to bypass per-IP rate limits and brute-force
  windows (enquiry spam; admin login attempts).
- Location: `src/lib/server/request.ts:10` (`getClientIp`).
- Mitigation: The last `X-Forwarded-For` hop is used as a fallback, which is the safest
  generic choice. Do **not** change blindly.
- Required action: Confirm with Hostinger that the CDN/proxy **overwrites** (not passes
  through) these headers. If not guaranteed, prefer the last `X-Forwarded-For` hop, or
  gate trusted headers behind a `TRUST_PROXY_HEADERS` env flag. **Not changed** because
  the correct behaviour depends on the live proxy.

**M3 — In-memory rate limiter and dedupe are per-instance — Accepted risk (single instance)**
- Impact: With multiple Node instances or after a restart, limits reset and are not
  shared, weakening abuse protection at scale.
- Location: `src/lib/server/rate-limit.ts`, `src/lib/server/dedupe.ts` (documented in
  code comments).
- Mitigation: Fine for a single-instance deployment. If Hostinger scales to multiple
  workers/instances, move both to a shared store (Redis/Upstash/Cloud Memorystore).
  **Not changed** (no shared store configured).

### 4.4 Low / Informational

- **L1 — JSON-LD `<` escaping (FIXED).** `src/app/layout.tsx` emitted JSON-LD via raw
  `JSON.stringify` inside `dangerouslySetInnerHTML`. Payload was static site data (not
  user input), so this was not exploitable, but it lacked the `<` escaping the reusable
  `JsonLd` component performs. Now routed through `JsonLd`.
- **L2 — Lead data could be committed (FIXED).** Default lead file path is `./data/leads`
  but `/data` was not ignored. Added `/data/` and `*.jsonl` to `.gitignore`. (No leads
  file was ever committed; git history is clean.)
- **L3 — API responses not marked noindex (FIXED).** Added `X-Robots-Tag: noindex,
  nofollow` (and `Cache-Control: no-store`) for `/api/:path*` in `next.config.ts`.
- **L4 — No `preload` on HSTS (informational).** HSTS is present with
  `max-age=63072000; includeSubDomains`. Adding `preload` is optional and requires
  submission to the preload list; not changed.
- **L5 — Stale documentation (informational).** `README.md`/`.env.example` still mention
  `NEXT_PUBLIC_ENQUIRY_ENDPOINT` and "no backend", which no longer match the built-in
  `/api/enquiry` + admin dashboard. No security impact. `.env.example` holds a
  placeholder URL only (not a secret).
- **L6 — No COOP/CORP headers (informational).** Cross-Origin-Opener/Resource-Policy not
  set. Not required for this site's functionality; omitted to avoid side effects.
- **L7 — Source maps (verified safe).** `productionBrowserSourceMaps` is not enabled, so
  browser source maps are not published. No `.map`/`.env`/backup files exist under
  `public/`.

### 4.5 Confirmed good controls (no action)
- Server-side re-validation of every field; explicit normalized output (no mass
  assignment); allowed-value checks for enums, product and plan slugs.
- Honeypot + minimum-fill-time + max-form-age spam checks with generic responses.
- Origin / `Sec-Fetch-Site` CSRF check on all state-changing routes (enquiry, login,
  logout); admin session cookie `SameSite=Strict`.
- Rate limiting on enquiry (10 / 10 min / IP) and admin login (5 / 15 min / IP).
- Duplicate protection by `submissionId` and by content fingerprint.
- Admin session: HMAC-SHA256, expiry-checked, `timingSafeEqual`; constant-time password
  compare on digests.
- CSV export: spreadsheet formula-injection neutralised; `no-store`.
- SSRF-safe: webhook URL comes from environment only (not user input), with 8s timeout
  and `redirect: "manual"`.
- No open redirects (only fixed internal redirects); `wa.me` links built with
  `encodeURIComponent`.
- No path traversal surface (no user-controlled filesystem paths).
- Errors return generic messages; logs record only error names / short IDs (no PII,
  stack traces, or config).
- `X-Powered-By` disabled; `X-Content-Type-Options: nosniff`; sensitive responses
  `no-store`; admin `noindex`.
- Admin disabled by default when `ADMIN_PASSWORD` is unset.

---

## 5. Fixes implemented (this session)

| # | File | Change | Risk |
| --- | --- | --- | --- |
| 1 | `next.config.ts` | Added `Content-Security-Policy-Report-Only` (non-blocking) with strict defaults + analytics allow-lists | None (report-only) |
| 2 | `next.config.ts` | Added `X-Robots-Tag: noindex, nofollow` + `Cache-Control: no-store` for `/api/:path*` | None |
| 3 | `src/lib/server/request.ts` | `readJsonBody` now reads the request stream and aborts at the byte cap instead of buffering the whole body first | Low (re-tested: valid 201, oversize 400) |
| 4 | `src/app/layout.tsx` | Replaced raw JSON-LD `dangerouslySetInnerHTML` with `<JsonLd>` (escapes `<`) | None |
| 5 | `.gitignore` | Ignore `/data/` and `*.jsonl` (lead PII) | None |
| 6 | `next.config.ts` | Added Google Maps embed origins (`maps.google.com`, `www.google.com`) to CSP `frame-src` so future enforcement can never break the contact-page map | None (report-only) |

All changes are additive and preserve behaviour. No existing feature was removed.

---

## 6. Fixes requiring manual action / your decision

1. **Enforce CSP.** After collecting Report-Only violations for a few days, switch the
   header key to `Content-Security-Policy`. Decide whether to invest in nonce-based
   `script-src` (removes `'unsafe-inline'`) — requires middleware; I can implement and
   test on request.
2. **Confirm Hostinger proxy IP handling (M2).** Ask Hostinger whether incoming
   `CF-Connecting-IP` / `X-Real-IP` are stripped/overwritten. If not, I will adjust
   `getClientIp` (prefer last `X-Forwarded-For`, or add `TRUST_PROXY_HEADERS`).
3. **Shared rate-limit store (M3)** only if you run more than one instance.
4. **Set production environment variables** (see §7). Never commit them.

---

## 7. Production environment variables (secrets — do not commit)

- `ADMIN_PASSWORD` — required to enable the lead dashboard (disabled if unset).
- `ADMIN_SESSION_SECRET` — **strongly recommended**; if unset, the signing key is derived
  from `ADMIN_PASSWORD` (weaker operational separation).
- `NEXT_PUBLIC_SITE_URL` — canonical URL (also used for Origin checks and sitemap).
- `LEAD_STORAGE_DIR` (file store path or `off`) and/or `LEAD_WEBHOOK_URL` +
  `LEAD_WEBHOOK_SECRET` (CRM/webhook delivery).
- Optional analytics IDs (public, validated): `NEXT_PUBLIC_GTM_ID`,
  `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`,
  `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL`.

---

## 8. Hostinger configuration checklist (recommendations only — NOT applied)

Each item is explained with its impact. Nothing here was changed automatically.

- **SSL / HTTPS:** Keep the Let's Encrypt/AutoSSL certificate active and enable "Force
  HTTPS". Impact: prevents mixed-content and downgrade; the app already sends HSTS.
- **HSTS:** The app already sends `Strict-Transport-Security`. Only add `preload` if you
  are prepared to serve HTTPS-only for all subdomains permanently.
- **CDN security level / WAF:** Use the standard (not "Under Attack") level. Turn on
  "Under Attack" **only during an active flood**, then turn it off — leaving it on can
  challenge crawlers and hurt SEO.
- **Bot protection:** Enable managed bot protection if your plan offers it. Do **not**
  block Googlebot/Bingbot; do not rely on User-Agent strings.
- **IP / country blocking:** Avoid broad country blocks (risk to customers, Googlebot,
  and Search Console). Use targeted IP blocks only with evidence from logs.
- **Rate/size limits at the edge:** Where available, cap request body size and POST rate
  to `/api/*` at the proxy in addition to app-level limits.
- **Proxy header integrity:** Ensure the CDN overwrites `X-Real-IP`/`CF-Connecting-IP`
  and appends (not trusts) `X-Forwarded-For` (ties to M2).
- **Backups:** Enable automatic backups, store off-site, and treat backups as containing
  PII (leads). Restrict access; set a retention period.
- **DNS security:** Enable DNSSEC if supported; lock the registrar account; use
  role-scoped access and MFA. Keep an SPF/DMARC record if/when email is added.
- **Administrative accounts:** Use a unique strong password + 2FA on the Hostinger panel;
  limit who has access; review active sessions/API tokens periodically.
- **Logging/monitoring:** Centralise access/error logs, alert on spikes to `/api/enquiry`
  and `/api/admin/login` (rate-limit hits), and review WAF blocks weekly.

---

## 9. Dependency audit results

`npm audit` → **0 vulnerabilities** (critical 0, high 0, moderate 0, low 0, info 0).
Runtime deps are minimal (`next`, `react`, `react-dom`, `clsx`, `tailwind-merge`,
`lucide-react`). `postcss` is pinned to `8.5.34` via a scoped override.

No unused, obviously fragile packages were found. `npm audit fix --force` was **not**
run (no advisories to fix). Continue to monitor Next.js advisories and patch within the
15.x line; re-run `npm audit` in CI or on each dependency change.

---

## 10. Security testing results

Commands/checks run against the local production build (`next build` + `next start`):

| Check | Result |
| --- | --- |
| `tsc --noEmit` (typecheck) | Pass |
| `next build` | Pass — 53 pages |
| Security headers on `/` (CSP-RO, HSTS, nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy, no X-Powered-By) | 8/8 pass |
| `robots.txt` allows site, disallows `/admin`, references sitemap | 3/3 pass |
| `sitemap.xml` includes product/blog/plan URLs | 2/2 pass |
| `/admin` login page 200 + `noindex` | 2/2 pass |
| `/admin/leads` unauth redirect | pass (307) |
| `/api/admin/leads.csv` unauth `401` + `noindex` | 2/2 pass |
| Valid enquiry → `201 stored` | pass |
| Oversized body (>16 KB) → `400` (no crash) | pass |
| Cross-origin enquiry → `403` | pass |
| **Total runtime checks** | **21/21 pass** |

Earlier full API suite (pre-change, same code paths): enquiry **10/10 pass** (validation,
consent, phone, slug, message, duplicate submissionId, duplicate fingerprint, dealer,
business, XSS-name sanitisation) and admin flow **6/6 pass** (wrong/correct password,
authed page, CSV, logout). These paths were not modified.

No broken images, scripts, or integrations were observed; the build and static
generation completed cleanly.

---

## 11. SEO and Google compatibility

- `robots.txt`: still allows `/`, disallows only `/admin` and `/api/`. **Sitemap still
  referenced.** No crawler is blocked.
- `sitemap.xml`: still generated from live data (home, products, blog, business plans,
  contact, about, gallery, privacy). Reachable at `/sitemap.xml`.
- Public pages keep `index, follow`, canonicals, Open Graph, and JSON-LD (no `noindex`
  added to any public page).
- Admin/API remain `noindex`; Search Console verification and sitemap fetching are
  unaffected.
- The new CSP is **Report-Only**, so it cannot return 403s or block crawler/asset loads.
- No canonical, metadata, or structured-data changes were made beyond escaping JSON-LD
  `<` (visually identical output for valid data).

**Conclusion:** SEO is preserved; nothing blocks Google indexing or Search Console.

---

## 12. Remaining risks (accepted / to monitor)

1. CSP is report-only; there is no enforcing CSP until the follow-up decision (M1).
2. Rate limiting can be bypassed via spoofed IP headers **if** the Hostinger proxy does
   not sanitise them (M2) — pending confirmation.
3. Rate limiting/dedupe are in-memory (single instance) (M3).
4. No application-level WAF; protection is code + whatever the CDN/WAF provides.
5. Lead data at rest is protected by file permissions (`0600`) only; encryption-at-rest
   and backup security are hosting-level responsibilities.
6. No intrusion/alerting pipeline; add log monitoring + rate-limit alarms.
7. Operational secrets must be set and rotated in the hosting environment.

---

## 13. Final security checklist

- [x] Inspected architecture, APIs, auth, forms, storage, deps, headers, SEO
- [x] Ranked findings; separated confirmed issues from potential risks
- [x] Created git checkpoint + file backups + diff before editing
- [x] `npm audit` — 0 vulnerabilities
- [x] Secret scan (tree + history) — none found
- [x] No exposed source maps / env / backups in `public/`
- [x] Server-side validation, CSRF/Origin, rate limit, dedupe, honeypot confirmed present
- [x] Added CSP (Report-Only), API `noindex`, capped body reader, escaped JSON-LD, ignored lead data
- [x] Production build succeeds; 21/21 runtime security checks pass
- [x] robots.txt / sitemap.xml / canonicals / public indexing preserved
- [ ] Enforce CSP (after validation) — needs your go-ahead / nonce decision
- [ ] Confirm Hostinger proxy IP-header sanitisation (M2)
- [ ] Shared rate-limit store if multi-instance (M3)
- [ ] Apply Hostinger hardening items (§8) — requires your approval; not changed
- [ ] Set/rotate production secrets (§7)

---

## 14. Bottom line

- **What was vulnerable?** No critical or high issues. Main gap: no Content-Security-
  Policy. Secondary: unbounded body buffering, unescaped (static) JSON-LD, and lead-data
  path not git-ignored. Potential (hosting-dependent) rate-limit bypass via IP headers.
- **What was fixed?** Report-only CSP, streaming byte-capped body reader, escaped
  JSON-LD via `JsonLd`, `.gitignore` for lead PII, and `noindex` for API responses.
- **What still needs attention?** Enforce CSP (and optionally nonce), confirm proxy
  header handling, use a shared rate-limit store if scaling, and apply the Hostinger
  hardening checklist with your approval. Set production secrets.
- **Is the production build successful?** Yes — `next build` compiles and generates all
  53 routes; typecheck passes.
- **Is the website still SEO-friendly?** Yes — robots, sitemap, canonicals, JSON-LD,
  public indexing, and Search Console compatibility are unchanged; CSP is report-only and
  cannot interfere with crawlers.

---

## 15. Urgent fix mode — re-verification (2026-12-09)

A second pass was run in "urgent fix mode". The confirmed high-risk issues were already
remediated in §5; this pass re-inspected for anything missed and re-verified everything.

Additional inspection performed:
- **Server Actions:** none exist. Grep for `"use server"` / server-action usage found only
  React slot props named `action`. All mutations go through validated route handlers.
- **Third-party / embed surface:** the only embed is a Google Maps `<iframe>` on
  `/contact` (`maps.google.com/...&output=embed`, already `loading="lazy"` +
  `referrerPolicy="no-referrer-when-downgrade"`). The report-only CSP `frame-src` was
  updated to allow `https://maps.google.com` and `https://www.google.com`, so CSP can
  later be enforced without breaking the map.
- **Production dependency audit:** `npm audit --production` → **0 vulnerabilities**.

Re-verification results (local production build, `next start`):

- `tsc --noEmit` — pass.
- `next build` — pass, 53 routes.
- **31/31 runtime checks pass**, including: all public routes (home, products,
  business-opportunities, blog, contact, about, gallery, privacy, robots, sitemap) and
  sampled dynamic product/plan/blog pages return `200`; unknown route returns `404`;
  security headers present; `/admin` 200 + `noindex`; `/admin/leads` redirects unauth;
  CSV `401` + `noindex`; `GET /api/enquiry` returns `405`; valid enquiry `201`;
  duplicate `200`; oversized body `400`; cross-origin `403`; missing fields `400`.

No new confirmed vulnerabilities were found. No hosting/DNS/CDN/firewall settings were
touched. No secrets were displayed or committed.

## 16. Production deployment checklist

Code-level (repo):
- [x] Fixes committed to working tree; review diff and commit on your side (nothing was
      auto-committed).
- [x] `next build` green; typecheck green; `npm audit` clean.
- [ ] Confirm no `.env`/secret files are tracked (`git ls-files | Select-String '\.env'`
      should show only `.env.example`).

Hostinger environment (set before/at deploy — never commit):
- [ ] `NEXT_PUBLIC_SITE_URL=https://jsdpaints.com`
- [ ] `ADMIN_PASSWORD` (strong, unique) — enables the admin dashboard
- [ ] `ADMIN_SESSION_SECRET` (strong random) — recommended
- [ ] `LEAD_STORAGE_DIR` and/or `LEAD_WEBHOOK_URL` + `LEAD_WEBHOOK_SECRET`

Post-deploy verification (live):
- [ ] `curl -I https://jsdpaints.com` shows HSTS, `X-Content-Type-Options`,
      `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `CSP-Report-Only`, and
      no `X-Powered-By`.
- [ ] `/robots.txt` and `/sitemap.xml` load; Google Search Console still shows the sitemap
      processed (41 URLs) and no new coverage errors.
- [ ] `/admin` shows the sign-in page and is not indexed; `/admin/leads` redirects when
      signed out.
- [ ] Submit a real test enquiry → success screen with reference; confirm it appears in
      the dashboard / webhook.
- [ ] Contact page Google Map still renders (iframe).
- [ ] Analytics fire only after consent (check with consent "Essential only" = no tags).
- [ ] Review CSP-Report-Only violations in the browser console for a few days, then
      decide to enforce (optionally with a nonce via middleware).

Do not enable Hostinger "Under Attack" mode or country blocking persistently — they can
challenge Googlebot and hurt SEO. Keep the current Medium security level and open country
set unless there is an active, targeted attack.
