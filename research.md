# Research notes — Bhopal dental clinic sample site

Checked on: 28 December 2026. This is a **generic demo site** for Khemendra to show to several dental clinic leads in Bhopal. There is no real client yet, so there are **no confirmed clinic facts**. Everything in `src/data/clinic.ts` is an example placeholder (see "Placeholder status" below).

## Phase 0 — Environment notes

| Item | Finding |
|---|---|
| Workspace | Empty chat workspace (`/workspace/chats/0f8594416375b71afac17553`). No starter files, no earlier lead folder. |
| Lead sheet | No Google Sheet ("possible website leads") is connected to this session. Not needed for a generic demo; nothing was changed. |
| Account skills | `lead-sample-website` (the workflow document, also attached as `end-to-end-website-workflow.md`). |
| Design skills | Project folder had none. Cloned into `.agents/skills/`: `awwwards-web-design` (owenisas), `awwwards-3d` (tsogjavklann), `threejs-skills` (CloudAI-X). `awwwards-web-design` and `awwwards-3d` guided the type, colour, motion and QA choices. `immersive-3d-web` and `cinematic-3d-website` were not available as installable skills; their techniques were not needed for a fast local-clinic landing page. |
| Tools | Node 24, npm 11, Python 3.12, Playwright (Chromium, Firefox, WebKit), Lighthouse, Sharp. Image generation available. |
| Deploy access | No Vercel / Netlify / GitHub tokens in this session. The site builds to a static `dist/` folder and runs on a local preview. Deployment needs Khemendra's account. |
| Project shape | One new project (`lake-city-dental-landing`), single landing page. |

## Phase 1 — Market research

### Competitor scan (dental clinics in Bhopal, public websites, checked 28 Dec 2026)

| Clinic | What they show | What they do well | What they miss (our opening) |
|---|---|---|---|
| [Smile Gallery, Arera Colony](https://smile-gallery.com/) | Implants, full-mouth rehab, veneers, root canal, braces and aligners, whitening, kids dentistry. "Come in worried. Leave smiling." | Calm, plain-English copy; explains costs and steps; FAQ style answers. | Long page; calls to action are spread thin. |
| [Smile Experts, Arera Colony](https://smileexpertsbhopal.com/) | 10 service tiles, "Call Now", address and hours in the footer. | Complete service list, phone number visible. | Dated card grid, weak hierarchy, little reason to choose them. |
| [Dental Precision](https://dentalprecisionbhopal.com/) | Microscopic dentistry, Invisalign, Digital Smile Design, implants. "Best Dental Clinic in Bhopal". | Strong treatment positioning. | Superlative claim ("Best") with no proof; heavy feel. |
| [Cure One Dental Clinic, Idgah Hills](https://www.cureonedentalclinic.com/) | "Painless" root canal, laser dentistry, guided implants, since 2012. | Modern treatment names, "since 2012" trust line. | "Painless" promise is a medical claim; lots of services per screen. |
| [Smile Avenue, MP Nagar](https://smileavenues.com/) | "Best Dentist in Bhopal", review count, years, call + WhatsApp buttons, Invisalign. | WhatsApp CTA on first screen; timings and location clear. | "Best" + review badges are borrowed trust; visually similar to other templates. |
| [Marwaha Dental](https://marwahadentalclinics.com/) | 30+ years, implants, aligners, braces, smile design. | Legacy and doctor name up front. | Older layout, slow to scan on a phone. |

### Local search terms patients use

- "dentist in Bhopal" / "best dentist in Bhopal"
- "dental clinic in Arera Colony" / "dental clinic near Bittan Market"
- "root canal treatment cost in Bhopal"
- "dental implants in Bhopal"
- "braces / clear aligners in Bhopal"
- "teeth whitening in Bhopal"
- "child dentist in Bhopal" / "kids dentistry Bhopal"
- "emergency dentist Bhopal" / "tooth pain treatment Bhopal"
- "dentist open on Sunday Bhopal"

### Typical fee benchmarks (for realistic demo numbers only)

- Consultation: about ₹200 – ₹550 for a basic check-up in Bhopal ([teeth.in](https://teeth.in/cost/dental-checkup/bhopal), [Doctar](https://doctar.in/dentist/bhopal/s)).
- Braces: from about ₹25,000; clear aligners from about ₹30,000 ([Orthosquare Bhopal](https://www.orthosquare.com/dentist-in-bhopal)).
- Single implant with crown: roughly ₹25,000 – ₹50,000 ([Orthosquare Bhopal](https://www.orthosquare.com/dentist-in-bhopal)).
- In-clinic whitening: roughly ₹3,600 – ₹13,500 ([teeth.in](https://teeth.in/cost/teeth-whitening/bhopal)).

These ranges only keep the demo fees believable. **They are not any clinic's fees.**

### What patients worry about (seen across competitor pages and listing Q&A)

1. "Will it hurt?" 2. "How much will it cost?" 3. "Can I be seen today?" 4. "Will you explain before starting?" 5. "Will the same dentist treat me?" 6. "Are the tools clean?" 7. "Where do I park / how do I reach?"

The copy in `clinic.ts` answers these directly.

## Placeholder status (confirmed / inferred / unknown)

| Label | Meaning | Where |
|---|---|---|
| **Placeholder** | Invented, realistic-looking demo value. Not confirmed. Must be replaced before showing a clinic. | Everything in `clinic.ts`: name "Lake City Dental Studio", Dr. Ananya Mehrotra, Dr. Kabir Sethi, phone `+91 755 400 1234`, WhatsApp `+91 98765 43210`, e-mail, address, coordinates, fees, registration numbers, year 2012, experience, timings, domain. |
| **Inferred** | Reasonable market pattern, not a fact about a clinic. | Treatment list, FAQ wording, first-visit steps, fee structure, timings format, Arera Colony as a dense clinic area. |
| **Confirmed** | Verified with a source. | Only general market facts in this file (competitor names, fee ranges, search terms). Nothing about a specific client. |

### Every page element that needs clinic approval

- All fees and "from" prices, and what each price covers.
- Treatment list and its descriptions (especially "1–2 visits", "12–24 months", "3–6 months").
- "Same-day slots kept for tooth pain" — approved only if the clinic truly holds urgent slots. Otherwise reword.
- Doctor names, qualifications, registration numbers, years in practice, focus areas and visiting days.
- "Open 7 days a week" and all timings.
- Sterilisation and "numbing first" statements.
- FAQ answers about root canal discomfort, instalments and children's age limits.
- Year established (2012) and "Since 2012".

## Medical content rules applied

- No guarantee of results, no "painless" or "100% relief" promise, no "best / No. 1" claims.
- No patient photos, no patient names, no reviews or testimonials, no patient counts, no awards or certifications.
- Root canal, whitening and extraction copy is factual and hedged ("most patients feel little", "usually", "often").
- Team section uses initials, not photos. The hero image is an abstract 3D illustration, not a doctor, patient or clinic room.

## Assets and licences

| Asset | Source | Licence / note |
|---|---|---|
| `public/hero-arch.webp` (880w) and `hero-arch-440.webp` | Generated for this project (AI image generation, abstract 3D still life of tooth forms and a sphere) | Owned by this project. Not a real clinic, person or patient. Replace with an approved clinic photo if the clinic prefers. |
| `public/og-image.jpg` | Built for this project from the hero illustration, brand fonts and a screenshot of the text card | Owned by this project. |
| `public/favicon.svg`, `apple-touch-icon.png` | Drawn for this project (smile-arch mark) | Owned by this project. |
| `public/fonts/zodiak-*.woff2` | [Fontshare](https://www.fontshare.com/fonts/zodiak) (Indian Type Foundry) | Free for personal and commercial use under the ITF Free Font Licence; self-hosting allowed. |
| `public/fonts/switzer-*.woff2` | [Fontshare](https://www.fontshare.com/fonts/switzer) (Indian Type Foundry) | Same licence. |
| Icons | [Lucide](https://lucide.dev) (ISC), WhatsApp glyph from Simple Icons (CC0) | Free for commercial use. |
| Map | Google Maps keyless embed (`output=embed`) | No API key, no secret in the page. |

No stock photography is used. Nothing needs attribution on the page.

## Copy notes

- Indian English: "appointment", "₹", "lakh" not used, "instalments", "two-wheeler parking", "STD code", "front desk".
- One Hindi word in the facts strip ("हिंदी") to signal language comfort; the rest is English, as requested.
- Sentence case headings, plain verbs, short sentences, no filler.
