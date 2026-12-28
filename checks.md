# Checks — Lake City Dental Studio sample site

Checked: 28 December 2026. Every check is marked **PASSED**, **FAILED** or **NOT TESTED**.
Where a check could not be run here, the reason and what would resolve it are written next to it.

## How this was tested

| Tool | What it did |
|---|---|
| `npm run build` (`tsc -b && vite build`), `npm run lint` | Type-check, production build, ESLint |
| Playwright Chromium (Chrome for Testing 161) + Firefox, driven by `scripts/qa/e2e.mjs` | 32 functional, link, keyboard and accessibility (axe-core 4.x, WCAG 2A/AA, 2.1 AA, 2.2 AA, best-practice) checks at desktop 1440×900 and mobile 390×844 |
| Playwright `scripts/qa/shots.mjs` | Section screenshots at 1440, 768 and 390 px in Chromium; 1440 and 390 px in Firefox; horizontal-overflow and console-error checks |
| Lighthouse 13 (desktop preset, mobile preset, mobile without throttling) | Performance, accessibility, best practices, SEO; LCP, CLS, TBT |
| `curl` against the production preview | HTTP status and content type of every static asset, `robots.txt`, `sitemap.xml`, JSON-LD parsing |

Test site: the production build served by `vite preview` at `http://127.0.0.1:3000`.

**Environment note.** The sandbox has a shared, software-rendered CPU and no root access. Chromium's system libraries and fonts were extracted locally for these tests. This makes Lighthouse's mobile CPU simulation slower than a normal laptop; numbers below must be read with that in mind (desktop and unthrottled runs show the real work).

---

## Round log (what failed, what was fixed, what passed)

### Round 1 — first build and first look

| Check | Result | Detail |
|---|---|---|
| `npm run build` | FAILED → fixed | `IconKey 'gum-care'` did not match the data (`gum`). Fixed the icon map. Build exits 0. |
| `npm run lint` | PASSED | 0 errors, 0 warnings |
| First screenshots at 1440 / 768 / 390 (Chromium) | PASSED with fixes | Hero, treatments, why-us, doctors, first visit, visit, booking, FAQ, closing, footer all readable; no horizontal overflow (`scrollWidth === clientWidth` at all three widths). |
| Floating "Since 2012" badge on the hero image | FAILED → fixed | It sat behind the illustration figure on mobile. Added `z-10` and adjusted position. |
| Featured treatment tag wrapped to two lines at 390 px | FAILED → fixed | Smaller, single-line tag on phones. |
| Google Map in the "Visit us" section | PASSED | Looked blank in the first quick screenshot (lazy iframe + slow tiles). A dedicated probe showed the keyless embed loads (`google.com/maps/embed…`) and renders Bittan Market, Arera Colony, Bhopal. |
| Skip link and sticky header showing in the middle of section screenshots | NOT A BUG | Artifact of stitched element screenshots of fixed/sticky elements. Verified with `getBoundingClientRect`: skip link sits at `top: -93px` until focused. |

### Round 2 — functional, links, form, accessibility

`scripts/qa/e2e.mjs`, first run: **25/32 passed**.

| Failure | Cause | Fix | Recheck |
|---|---|---|---|
| WhatsApp link check failed | The footer WhatsApp link had no pre-filled message (`wa.me/<number>` only) | Footer now uses the shared `waGeneral` link with the pre-filled text | PASSED: 16 WhatsApp links, all `wa.me/91XXXXXXXXXX?text=…` |
| Form success check failed | Test expected `wa.me/…`; the browser shows the redirected `api.whatsapp.com/send/?phone=…` page | Test now accepts both forms of the same WhatsApp URL | PASSED |
| axe contrast, 8 nodes (desktop) | Treatment card numbers used `text-ink-soft/70`; booking intro used `text-ink/85` on tangerine | Changed to full-opacity `text-ink-soft` and `text-ink` | PASSED: 0 axe violations on desktop and mobile |
| axe `region` (moderate) | Demo notice strip sat outside any landmark | `DemoBar` is now `<aside aria-label="Site notice">` | PASSED |
| Escape did not return focus to the menu button | Focus fell to `<body>` when the panel unmounted | Escape handler returns focus to the menu button after close | PASSED |
| Mobile menu link left the FAQ heading 252 px below the top | `html { scroll-padding-top }` and `[id] { scroll-margin-top }` stacked on top of the Lenis offset | Removed `scroll-padding-top`; one `scroll-margin-top: 5.5rem` offsets the 72 px sticky header; Lenis offset set to 0 | PASSED: FAQ lands at 88 px |
| Skip link not visible on first Tab | Test measured during the 150 ms slide-in transition | Wait added in the test | PASSED: skip link is the first Tab stop and is fully visible |

### Round 3 — cross-browser (Firefox)

Firefox e2e: **32/32 passed** (same script, `BROWSER=firefox`), axe 0 violations.
Firefox screenshots caught layout problems that did not appear in Chromium:

| Failure | Cause | Fix | Recheck |
|---|---|---|---|
| Header overflowed at 390 px (510 px wide) during font load | Logo + two buttons exceeded 390 px with fallback font metrics | Logo text truncates inside a `min-w-0` flex child, smaller mobile size, tighter right-hand gaps | PASSED |
| Doctor cards were 375 px wide at 390 px viewport while fonts were swapping | Grid items sized by max-content | Explicit `grid-cols-1` on every responsive grid, `min-w-0` on cards and flex text columns, slightly smaller doctor name on phones | PASSED |
| Chandigarh-style garbled glyphs for "हिंदी" in the facts strip (sandbox lacks a Devanagari font; display serif has no Devanagari) | Devanagari inside the display font | Fact value changed to "Hindi & English" | PASSED: no overflow, no tofu in Chromium or Firefox |

### Round 4 — performance

First Lighthouse mobile run: Performance **78**, LCP 0.8 s, CLS 0, TBT 1,020 ms, accessibility 100, best practices 100, SEO 100.

What was changed, each followed by a Lighthouse re-run:

1. Loaded motion code after `load` in its own chunk → TBT 850–1,610 ms (unchanged/variable; motion chunk still cost ~1.8 s of main-thread work under the simulator).
2. Replaced GSAP + ScrollTrigger with Web Animations API + IntersectionObserver; Lenis now loads only on the first desktop wheel gesture (touch keeps native scroll); `gsap` removed from dependencies → bundle 138 KB gz → 88 KB gz main + 0.9 KB motion + 6.9 KB Lenis; mobile score 81–84.
3. Tried `content-visibility: auto` on sections → broke native anchor scrolling to the FAQ (landed 2,764 px short). Reverted.
4. Tried `React.lazy` for below-the-fold sections → made TBT worse (75, 1,310 ms) because each chunk render became its own long task. Reverted.
5. Ticker marquee now animates only while on screen (IntersectionObserver), so nothing animates during load on a phone → final runs 77 and 79.

Final Lighthouse runs on the shipped build:

| Run | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Mobile, simulated Slow 4G (run 1) | **77** | 100 | 100 | 100 | 0.8 s | 0.8 s | 1,090 ms | 0 |
| Mobile, simulated Slow 4G (run 2) | **79** | 100 | 100 | 100 | 0.8 s | 0.8 s | 960 ms | 0 |
| Desktop preset | **100** | 100 | 100 | 100 | 0.2 s | 0.5 s | 30 ms | 0.002 |
| Mobile viewport, no network/CPU throttling | **100** | – | – | – | – | 0.5 s | 0 ms | 0 |

Across eight mobile runs after the motion changes the score was 73–84 with the same code path; the spread is CPU contention in this shared VM. The one weighted audit below 1.0 is **total-blocking-time**. It comes from React's first client render (~300 ms on this VM's CPU, multiplied about 4× by Lighthouse's simulated Slow-4G CPU slowdown). LCP (0.8 s), CLS (0) and FCP (0.8 s) are in the good range; with no throttling the same page scores 100 with 0 ms TBT. Desktop is 100.

**Verdict for the "mobile Lighthouse performance ≥ 90" target: FAILED in this sandbox** (77–79 simulated; 100 desktop and unthrottled). Not hidden, not marked as passed. Next steps if a 90+ simulated mobile score is required: prerender the page to static HTML at build time (for example with Astro, or a Vite SSR build step + `hydrateRoot`) so React does not build the DOM on load; or alias React to Preact (`@preact/preset-vite`) to cut about 40 KB gz of script. Both change the stack and were left out of this run.

---

## Final results by category

### 1. Commercial effectiveness

| Check | Status | Evidence |
|---|---|---|
| Main service and audience clear in the first screen | PASSED | Eyebrow "Dentist in Arera Colony, Bhopal"; h1 "A dental visit that feels lighter."; subhead lists root canals, braces, implants, check-ups. Screenshot 1440 and 390. |
| Main CTA visible without scrolling | PASSED | "Book appointment" + "Call now" + "WhatsApp us" at 390×844 (`y = 447 px`), 768 and 1440. |
| Phone and WhatsApp one tap away on every screen size | PASSED | Header phone (≥ sm) and icon call button (< sm); hero; why-us; visit card; booking tiles; closing CTA; footer; sticky mobile bar (Call now · WhatsApp · Book) fixed at the bottom on phones. 9 `tel:` links, 16 WhatsApp links. |
| CTAs repeat at natural points | PASSED | After hero, after why-us, in visit block, booking block, closing block, mobile bar. |
| Trust signals are real, not invented | PASSED (as demo placeholders) | Doctor names, qualifications, registration numbers, experience, timings, address and fees are shown **and clearly labelled as example data** in the demo strip and footer. No reviews, no patient counts, no awards, no certifications. |
| No filler sections | PASSED | Every section answers a patient question or offers a next step (treatments, reasons, dentists, first visit, location/timings, booking, FAQ, closing). |
| Page ends with a next step | PASSED | Closing CTA + footer contact + mobile bar. |
| Conversion tracking | NOT TESTED | Not requested. No analytics installed (none should run on a demo). Documented in README how to add GA4 later. |
| Fresh-eyes phone test (night, in pain) | PASSED by inspection | First screen says what and where, gives Call now and WhatsApp in one tap, sticky bar stays on screen. |

### 2. SEO and local discoverability

| Check | Status | Evidence |
|---|---|---|
| Unique title + meta description with service and city | PASSED | `<title>Dentist in Arera Colony, Bhopal \| Lake City Dental Studio</title>`; description 156 chars with services and city. Generated from `clinic.ts`. |
| One `h1`, headings in order | PASSED | 1 `h1`; 41 headings, no skipped level (e2e). |
| Local keywords used naturally | PASSED | dentist in Arera Colony/Bhopal, root canal, braces, clear aligners, dental implants, teeth whitening, kids dentistry, dentures, scaling, Bittan Market, Sunday timings, instalments. |
| `robots.txt` and `sitemap.xml` correct and served | PASSED | Both generated at build time from `clinic.ts`; HTTP 200 with `text/plain` and `text/xml`; sitemap has the single page URL with `lastmod` 2026-12-28. |
| Canonical URL | PASSED | `<link rel="canonical" href="https://www.lakecitydental.in/">` (placeholder domain, set in `clinic.ts`). |
| Open Graph + Twitter card + share image | PASSED | `og:title`, `og:description`, `og:image` (1200×630, 45 KB, `public/og-image.jpg`, viewed), `og:url`, `og:locale en_IN`, `twitter:card summary_large_image`. |
| Images sized, compressed, descriptive alt text | PASSED | One content image: 11 KB WebP (5 KB at 440w), `width`/`height`, `srcset`/`sizes`, `fetchpriority="high"`, accurate alt; decorative SVG marked `aria-hidden`. Map iframe `loading="lazy"`, descriptive `title`. |
| `Dentist` structured data with address, phone, hours, geo | PASSED (parsed) / NOT TESTED (external validator) | JSON-LD parsed from `dist/index.html`: type `Dentist`, telephone `+917554001234`, 2 opening-hours specs, 8 services, geo `23.2297,77.4317`, postal code 462016, founders; no `aggregateRating`. Google Rich Results Test was not run because there is no public URL yet. |
| Search Console readiness | NOT TESTED | No domain or Search Console account. A comment marks where the verification meta tag goes; sitemap path is ready (`/sitemap.xml`). |
| Indexable, no `noindex` | PASSED | `meta robots: index, follow, max-image-preview:large`. |
| Content without JavaScript | NOT TESTED / limitation | Client-rendered React. With JS off, only a short notice appears (no phone number). Documented in README → Known limitations. |

### 3. Accessibility and performance

| Check | Status | Evidence |
|---|---|---|
| Semantic landmarks, one `h1`, skip link | PASSED | `header`, `nav`, `main#main`, `section[aria-labelledby]`, `aside` notice, `footer`, `nav[aria-label="Quick contact"]`; skip link is first Tab stop and visible (e2e). |
| Keyboard: menu, buttons, accordion, form | PASSED | Mobile menu opens with button, moves focus to first link, closes on Escape and returns focus, locks and releases scroll; links scroll and close the menu; FAQ is native `<details>`; ticker pause button is a real button with `aria-pressed`. |
| Visible focus | PASSED | 3 px outline, ink on light and tangerine fields, mint on dark (`.on-dark`). |
| Target sizes | PASSED | Primary buttons and icon buttons are ≥ 44 px; mobile bar buttons 48 px high. |
| Colour contrast AA | PASSED | axe-core: 0 contrast violations at desktop and mobile. Fixed: card numerals, booking intro, footer wordmark redrawn as decorative SVG, demo strip. |
| Reduced motion respected | PASSED | `prefers-reduced-motion: reduce`: marquee static, no Lenis, no reveal tweens, no arc draw, nothing hidden (`hiddenRevealEls: 0`, `lenis` class absent); transitions cut to 0.01 ms. |
| Form labels, errors next to fields, announced | PASSED | Every field has a `<label for>`; error summary `role="alert"`; field errors linked by `aria-describedby`; `aria-invalid="true"`; focus moves to the first invalid field; success panel in `aria-live="polite"`. |
| LCP / CLS | PASSED | LCP 0.8 s simulated mobile (0.5 s desktop), CLS 0–0.002. |
| Lighthouse accessibility / best practices / SEO | PASSED | 100 / 100 / 100 on mobile and desktop. |
| Lighthouse mobile performance ≥ 90 | **FAILED** (in sandbox) | 77–79 simulated Slow 4G; 100 desktop, 100 unthrottled. Cause and next steps in Round 4 above. |
| INP (field) | NOT TESTED | Needs real traffic (CrUX) or the Chrome UX Report; lab proxy is TBT. |
| Throttled mobile load and readability | PASSED | Lighthouse mobile runs use simulated Slow 4G; FCP/LCP 0.8 s, first screen readable in 390 px screenshots. |
| Chromium | PASSED | 32/32 e2e, screenshots at 1440/768/390, no console errors. |
| Firefox | PASSED | 32/32 e2e, screenshots at 1440/390, no overflow, no console errors. |
| WebKit / Safari | NOT TESTED | Playwright WebKit could not launch: the host is missing system libraries (`libjxl.so.0.8`, `libbacktrace.so.0`, newer GStreamer) and has no root to install them. Resolve by running the same `scripts/qa/e2e.mjs` with `BROWSER=webkit` on a Mac or a machine with WebKit dependencies. |
| Real Android / iPhone devices | NOT TESTED | No devices in this environment. |

### 4. Security, privacy and functional

| Check | Status | Evidence |
|---|---|---|
| No secrets or keys in source, build or repo | PASSED | Grep for key/token patterns: none. No `.env` files. Map embed is the keyless `output=embed` form. No third-party scripts. |
| No patient data, no patient photos, no reviews | PASSED | No patient names, photos, reviews, counts or testimonials anywhere; hero image is an abstract illustration. |
| Form: no backend, nothing stored | PASSED | `localStorage.length = 0`, `sessionStorage.length = 0`, `document.cookie = ""` after a successful submit. No network request carries form data; it opens WhatsApp with the text. |
| Form validation (empty, bad phone) | PASSED | Empty submit: summary + both field errors + `aria-invalid` + focus on name. `12345` rejected with "Enter a 10-digit mobile number, or a landline number with its STD code." Valid Indian mobile with spaces accepted. |
| Form happy path | PASSED | Valid submit opens a new tab to WhatsApp with number `919876543210` and message containing name, phone, treatment, preferred time and note. Success panel shows "Open WhatsApp again" and "Call instead". |
| Spam protection | PASSED (honeypot) | Hidden `company` field filled → no popup, no success panel, nothing happens. No server-side rate limit exists because there is no server. |
| Privacy note and consent | PASSED | Next to the submit button: form does not store or send data, only prepares a WhatsApp message; advises against sharing medical reports; repeated in footer. |
| Do submissions reach the business? | PASSED (link) / NOT TESTED (delivery) | Link target is the WhatsApp number from `clinic.ts` with the right message. Actual delivery on WhatsApp could not be tested because it is a placeholder number and no phone is available. Replace the number and send one real test message. |
| All `tel:` links | PASSED | 9 links, all `tel:+917554001234`. Real call not placed (placeholder number). |
| All WhatsApp links | PASSED | 16 links, `wa.me/919876543210?text=…`, all with pre-filled text, `target="_blank"`, `rel="noopener noreferrer"`; each treatment card pre-fills that treatment. |
| In-page anchors | PASSED | All resolve; tested from header, mobile menu and footer (`#book`, `#faq`). |
| Static assets and links | PASSED | `/`, `/robots.txt`, `/sitemap.xml`, `/og-image.jpg`, `/apple-touch-icon.png`, `/favicon.svg`, `/hero-arch.webp`, `/fonts/zodiak-800.woff2` → HTTP 200 with correct types. External hosts limited to `wa.me` and `google.com/maps`. No 404 assets. |
| Unknown paths | PASSED with note | `vite preview` returns the page (HTTP 200) for unknown paths as an SPA fallback. On Vercel/Netlify static hosting without rewrites, unknown paths return 404. There are no internal links to unknown paths. |
| Error and success states | PASSED | Errors explain what to fix; success explains what happens next and gives fallbacks. |
| Map embed, mixed content, HTTPS | PASSED / NOT TESTED | Embed is HTTPS, no key, loads in test. `siteUrl` is HTTPS. Real HTTPS only starts when deployed (see NOT TESTED: deploy). |

### 5. Maintainability and handover

| Check | Status | Evidence |
|---|---|---|
| Clean, understandable structure | PASSED | One component per section, `src/data/clinic.ts` for all clinic values, `src/data/seo.ts` for generated SEO, two small `lib` helpers, `lib/motion.ts` isolated. |
| Minimal dependencies | PASSED | Runtime deps: `react`, `react-dom`, `lucide-react`, `lenis`. GSAP was removed. |
| One data file for a clinic swap | PASSED | Name, doctors, phone, WhatsApp, address, geo, map URLs, timings, treatments, fees, year, domain, FAQ, copy and `demo.enabled` are all in `src/data/clinic.ts`; `<head>`, JSON-LD, `robots.txt`, `sitemap.xml` are generated from it. |
| README | PASSED | Setup, structure, re-brand steps, form behaviour, Vercel/Netlify deploy, Search Console, analytics note, QA scripts, licences, limitations. |
| `PLAN.md`, `research.md`, `docs/pitch-message.md` | PASSED | Present. `research.md` holds competitor sources, keywords, placeholder status, claims needing approval and asset licences. |
| External services and env vars documented | PASSED | None required; Google Maps keyless embed and optional Search Console tag explained. |
| Demo limit respected | PASSED | Demo strip on every page view, footer disclaimer, "(demo)" on registration numbers and copyright, `Demo sample site` on the share image. Nothing claims real results. |
| Leftover text scan | PASSED | No `lorem`, `ipsum`, `TODO`, `FIXME`, `example.com` or unfinished labels in `src/` or `dist/index.html`. "placeholder" appears only as HTML input hints, CSS, and data-file comments that warn the values are placeholders. |

---

## NOT TESTED and external blockers

| Item | Why not tested | What resolves it |
|---|---|---|
| WebKit / Safari | Host missing system libraries, no root | Run `BROWSER=webkit node scripts/qa/e2e.mjs` on a Mac or a CI image with Playwright WebKit deps |
| Real Android / iPhone browsers | No devices here | Open the preview on both, tap Call, WhatsApp, menu, form |
| Real WhatsApp delivery and real phone call | Placeholder numbers, no phone | Set the clinic's numbers in `clinic.ts`, send one test message and one test call |
| Deploy to a public URL | No Vercel / Netlify / GitHub account or token in this session; not asked to use Khemendra's logins | Khemendra connects Vercel or Netlify (steps in README) or gives a token saved as a project secret |
| Google Search Console verification and Rich Results Test | No public URL, no Google account | After deploy: add the verification meta tag in `index.html`, submit `sitemap.xml`, run the Rich Results Test on the Dentist schema |
| Field Core Web Vitals (INP) | Needs real traffic | Check Search Console → Core Web Vitals after 28 days |
| Content with JavaScript disabled | React single-page app | Add prerendering if required (see README → Known limitations) |
| Google review rich results | No reviews exist for a demo clinic, and reviews must not be invented | Collect genuine reviews with permission, then add `Review` structured data honestly |

## Fresh-eyes pass and pitch readiness

- Phone, night, in pain: first screen says "Dentist in Arera Colony, Bhopal", "A dental visit that feels lighter", gives **Book appointment**, **Call now** and **WhatsApp us**, and the sticky bar keeps Call and WhatsApp one tap away.
- Nothing on the page presents a fake clinic result, fake doctor credential without a demo label, or fake review.
- The demo strip, footer note and share image say it is a sample site. Khemendra can send the preview link as-is; it will not be mistaken for a real clinic's live site.
- Before showing it as a specific clinic's site: replace every value in `src/data/clinic.ts`, set `demo.enabled: false`, add approved photos, and confirm the claims listed in `research.md` → "Every page element that needs clinic approval".
