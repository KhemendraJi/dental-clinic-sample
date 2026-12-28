# Lake City Dental Studio — sample landing page (Bhopal)

A single-page, conversion-focused website for a dental clinic in Bhopal, built as a **demo that Khemendra can show to several dental clinic leads** and re-brand per clinic in minutes.

> **Demo notice.** Everything in `src/data/clinic.ts` is an example: the clinic name "Lake City Dental Studio", both doctor names, phone and WhatsApp numbers, address, fees, registration numbers, year 2012 and the domain `www.lakecitydental.in`. It is not a real clinic. **Replace every value and set `demo.enabled` to `false` before showing the site as a clinic's own.** While `demo.enabled` is `true`, the page shows an honest notice strip and a note in the footer.

---

## Quick start

```bash
npm install        # Node 20.19+ (tested on Node 24)
npm run dev        # local dev server → http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build → http://localhost:3000
npm run lint       # ESLint
```

`npm run build` passing is the release gate. The output is plain static files (`dist/`) that any static host can serve.

## Stack

| Layer | Choice | Why |
|---|---|---|
| Build | Vite 8 + React 19 + TypeScript | Fast, small config, static output |
| Styling | Tailwind CSS 4 (CSS-first `@theme` tokens in `src/index.css`) | One token file, no config sprawl |
| Icons | `lucide-react` + one inline WhatsApp glyph (`src/components/icons.tsx`) | Tree-shaken, no icon font |
| Type | Zodiak (display) + Switzer (text), self-hosted in `public/fonts/` | Free commercial licence from Fontshare, no external font request |
| Motion | Web Animations API + IntersectionObserver (`src/lib/motion.ts`), Lenis on desktop wheel only (loaded on first scroll) | Content is visible by default, no animation library on the critical path |
| Smooth anchors | `src/lib/scroll.ts` (Lenis if loaded, native smooth scroll otherwise) | One small helper, works with reduced motion |
| SEO | `src/data/seo.ts` + a tiny Vite plugin in `vite.config.ts` | Title, meta, JSON-LD, `robots.txt`, `sitemap.xml` all built from clinic data |
| Backend | None | Call, WhatsApp, and a form that opens WhatsApp with a ready message |

No cookies, no analytics, no third-party scripts, no API keys, no environment variables required.

## Project structure

```
├── src/
│   ├── data/
│   │   ├── clinic.ts        ★ ALL clinic-specific values live here (the only file to edit for a re-brand)
│   │   └── seo.ts           builds <head> tags, Dentist JSON-LD, robots.txt, sitemap.xml from clinic.ts
│   ├── lib/
│   │   ├── links.ts         tel:, wa.me, directions links, WhatsApp message templates, IST open/closed logic
│   │   ├── scroll.ts        scrollToSection(), setScrollLock() — no third-party imports
│   │   └── motion.ts        hero intro, scroll reveals, desktop Lenis (dynamic import, after load)
│   ├── components/          one file per page section (Header, Hero, Ticker, Treatments, WhyUs, Team,
│   │                        FirstVisit, Visit, Booking, Faq, FinalCta, Footer, MobileBar, DemoBar, icons)
│   ├── App.tsx              section order
│   ├── main.tsx             React entry
│   └── index.css            design tokens, fonts, base styles, button/field/card styles, ticker, reduced motion
├── public/
│   ├── fonts/               Zodiak + Switzer woff2 (self-hosted)
│   ├── hero-arch.webp       hero illustration, 880w (11 KB) and 440w (5 KB)
│   ├── og-image.jpg         social share image 1200×630
│   ├── favicon.svg, apple-touch-icon.png
├── scripts/
│   ├── make-og.mjs          regenerates og-image.jpg + apple-touch-icon.png (optional; needs Playwright + Sharp)
│   └── qa/
│       ├── e2e.mjs          functional + link + keyboard + axe-core checks (32 checks)
│       └── shots.mjs        section screenshots at 1440 / 768 / 390 + overflow and console checks
├── docs/pitch-message.md    short WhatsApp pitch to the clinic owner
├── research.md              market research, placeholder status, claims needing approval, asset licences
├── PLAN.md                  theme direction, conversion reasoning, sitemap, keywords, privacy plan
├── checks.md                every Phase 4 check with PASSED / FAILED / NOT TESTED and evidence
├── .agents/skills/          design skills used (awwwards-web-design, awwwards-3d, threejs-skills)
└── index.html               shell; SEO block is injected at build time from clinic.ts
```

★ = the file to open first.

## Swapping in a new clinic (about 15 minutes)

1. **Edit `src/data/clinic.ts`.** Replace every value. The file is commented section by section:
   - identity: `name`, `shortName`, `legalName`, `establishedYear`, `metaTitle`, `metaDescription`, `siteUrl`, `email`
   - location: `area`, `city`, `state`, `pincode`, `address`, `geo`, `maps.embed`, `maps.directions`, `parkingNote`
   - contact: `phone.display` / `phone.tel` (format `+91XXXXXXXXXX`), `whatsapp.display` / `whatsapp.number` (format `91XXXXXXXXXX`), `messages`
   - timings: `schedule` (24-hour IST, `days` use JavaScript numbers, 0 = Sunday), `timingsNote`
   - copy: `hero`, `facts`, `treatments` (prices optional — delete `priceFrom` to hide a price), `whyUs`, `team`, `firstVisit`, `booking`, `faqs`, `closing`, `footerNote`, `copyright`
   - `demo.enabled`: set to `false` **only** when the clinic has approved the content as its own.
2. **Use the clinic's Google Maps location.** Open Google Maps → the clinic pin → Share → Embed a map → copy the `src` URL into `maps.embed` (it works without an API key). Put the matching pin link into `maps.directions` (`https://www.google.com/maps/dir/?api=1&destination=<lat>,<lng>` or the address). Update `geo.lat` / `geo.lng` to match.
3. **Replace the imagery (optional).** Swap `public/hero-arch.webp` (880×1184, keep under ~80 KB) and `public/hero-arch-440.webp` with an approved clinic photo or a new illustration of the same 4:5 size. Keep the `alt` text in `src/components/Hero.tsx` accurate for the new image. Team photos can go where the initials tiles are in `src/components/Team.tsx`; only use pictures the clinic owns and has approved.
4. **Rebuild the share image.** Update the clinic name and headline in `scripts/make-og.mjs`, then run it (see QA scripts below) or replace `public/og-image.jpg` with a 1200×630 image of your own.
5. **Set `siteUrl`** to the live domain (no trailing slash) so canonical, Open Graph, JSON-LD, `robots.txt` and `sitemap.xml` all point to it.
6. **Run `npm run build` and `npm run preview`.** Check title, phone links, WhatsApp message text, map pin, timings and the "Open now" chip.
7. **Search Console (optional):** add the verification `<meta>` tag from Google Search Console in `index.html` where the comment says so, deploy, then submit `https://<domain>/sitemap.xml`.

What updates automatically from `clinic.ts`: every section's text, prices, doctor cards, FAQ, timings table, live open/closed status, all `tel:` and `wa.me` links and pre-filled messages, `<title>`, meta description, canonical, Open Graph/Twitter tags, geo meta, `Dentist` JSON-LD, `robots.txt` and `sitemap.xml`.

## The booking form (important)

`src/components/Booking.tsx` is a **contact form only**. It has no backend and stores nothing.

- Fields: name, phone, treatment (select), preferred time (select), optional short note, plus a hidden honeypot field for bots.
- On submit, the page validates, builds a message and opens `https://wa.me/<number>?text=<message>` in a new tab. The visitor sends it from their own WhatsApp. A success panel explains this and offers "Open WhatsApp again" and "Call instead".
- The page states this next to the button, and the footer repeats it.
- **If a clinic later wants a real form inbox** (e.g. Formspree, Web3Forms, Netlify Forms, or a Google Apps Script): replace the `window.open(...)` call in `handleSubmit` with the provider's endpoint, add the provider's spam protection (captcha / rate limit), store any key in the host's environment settings (never in `clinic.ts`), and update `booking.privacyNote` and `booking.successNote` in `clinic.ts` to describe where the data goes. Then test a real submission end to end.

No spam protection beyond the honeypot exists today because no data leaves the page.

## Deploy (free static hosting)

The build output is `dist/`. No redirects or SPA rewrites are needed (one HTML page).

**Vercel (recommended for demos)**

1. Push this folder to a GitHub repository (or use the Vercel CLI: `npx vercel`).
2. In Vercel: **Add New → Project → Import** the repository.
3. Settings: Framework preset **Vite**, Build command `npm run build`, Output directory `dist`. No environment variables.
4. Deploy. Every pull request gets a preview URL. Add the clinic's domain under **Settings → Domains** (HTTPS is automatic).

**Netlify**

1. **Add new site → Import an existing project**, or drag `dist/` into the Netlify dashboard after `npm run build`.
2. Build command `npm run build`, publish directory `dist`. No environment variables.

**Any other static host:** upload the contents of `dist/`.

**After deploy:** check the live URL for (1) title and share preview (`opengraph.xyz` or WhatsApp paste), (2) tap-to-call and WhatsApp on a real phone, (3) map pin, (4) Search Console verification + sitemap submission. No environment variables are required by this project.

**Analytics:** none is installed. If the clinic asks for GA4 later, add it through the host's tag integration or a consent-aware snippet, and test phone/WhatsApp click events before promising numbers.

## QA scripts (optional, developer use)

`scripts/qa/*.mjs` and `scripts/make-og.mjs` need Playwright (Chromium; Firefox optional) and, for axe/OG, `axe-core` + `sharp`. They are not project dependencies. Example:

```bash
mkdir -p /tmp/qa && cd /tmp/qa && npm init -y && npm i playwright axe-core sharp && npx playwright install chromium firefox
cd <project> && npm run build && npm run preview &        # serves http://localhost:3000
PW_DIR=/tmp/qa BROWSER=chromium node scripts/qa/e2e.mjs   # 32 checks: links, form, menu, keyboard, axe WCAG 2.2 AA
PW_DIR=/tmp/qa BROWSER=chromium WIDTHS=1440,768,390 node scripts/qa/shots.mjs
PW_DIR=/tmp/qa node scripts/make-og.mjs                   # only after editing the clinic card in it
```

Lighthouse: run Chrome DevTools → Lighthouse on the preview URL (mobile + desktop).

## Licences and credits

- Fonts: **Zodiak** and **Switzer** by Indian Type Foundry, via [Fontshare](https://www.fontshare.com) — free for personal and commercial use under the ITF Free Font Licence; self-hosting allowed. Files in `public/fonts/`.
- Icons: [Lucide](https://lucide.dev) (ISC licence). WhatsApp glyph from Simple Icons (CC0).
- `public/hero-arch.webp`: AI-generated abstract 3D illustration made for this project. It is not a real clinic, person or patient. Owned by this project; replace with an approved clinic photo if preferred.
- `public/og-image.jpg`, `public/favicon.svg`, `public/apple-touch-icon.png`: made for this project.
- Design skills in `.agents/skills/` are reference material (own licences in each folder); they are not part of the built site.
- No stock photography is used.

## Known limitations

- The page is client-rendered React. With JavaScript disabled, visitors only see a short notice with no phone number, and search engines must execute JS to see content (Google does; most others do). If organic search becomes a priority for a real clinic, add build-time prerendering or move to Astro.
- The demo uses a keyless Google Maps iframe. It can show a consent/region notice in some countries; if that matters, swap to an official Maps Embed API key stored in the host's environment settings.
- Lighthouse mobile performance under simulated Slow 4G fluctuates in shared sandboxes; see `checks.md` for numbers and next steps.
- Only tested on Chromium and Firefox in this environment; Safari/WebKit and real phones were not tested (see `checks.md` → NOT TESTED).
