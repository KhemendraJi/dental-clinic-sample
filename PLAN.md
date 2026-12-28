# Plan — Lake City Dental Studio (sample site)

## One goal

Turn a visitor searching for a dentist in Bhopal into a **call, a WhatsApp message or a WhatsApp booking request**. Everything else on the page serves that one step.

## Audience

- Adults (25–55) in Bhopal, mainly Arera Colony, Bittan Market, New Market, Shahpura and MP Nagar, who search on a phone.
- Two minds: someone in pain who needs help today, and someone planning braces, aligners, implants or a smile makeover.
- They worry about pain, cost and being rushed. They read English and Hindi; they want short, clear answers and a price idea before they call.
- Secondary audience: parents booking for children, and people looking for a clinic open on Sunday.

## Tone

Calm, direct, honest. Like a good dentist explaining things: short sentences, no hype, no "best", no "painless", no fear-selling. Indian English with Indian context (₹, instalments, two-wheeler parking, IST timings).

## Theme direction

**"Editorial clinic calm with a tangerine pop."** A clinical-fresh porcelain ground, deep pine ink for authority, one owned hue (tangerine) used as a field for the booking block and as the arc accent. The type does the talking: a warm, chunky editorial serif for display (Zodiak) against a neutral, compact grotesk for reading (Switzer). No stock smiling-model photos, no blue-and-white template look, no gradient cards.

**Signature: the smile arch.** A rounded dental arch with a tangerine sphere resting under it. It appears as the logo mark, as the arch-cropped hero illustration, as background line work in the hero, why-us, booking, closing and FAQ-free sections, as the separator in the scrolling treatment strip, and as the giant footer wordmark anchored to the bottom edge. It survives with motion off.

| Token | Value | Use |
|---|---|---|
| Ground | `#F1F4EE` porcelain mint | page background, text on dark |
| Paper | `#FAFBF7` | cards |
| Ink / Pine | `#0E2A25` | text, dark sections, buttons |
| Ink soft | `#3D5750` | secondary text |
| Mint | `#BFE6D2` + `#D9EFE2` | text and highlights on pine |
| Tangerine | `#FF6B3D` | owned hue: booking field, primary CTA, arc underline, numbers |
| Error | `#A8240D` | form errors |

Type: Zodiak 700/800/900 for display (hero `clamp(2.55rem, 6.4vw, 6rem)`, sections `clamp(2rem, 4.3vw, 3.9rem)`), Switzer 400/500/600 for body at 16px. Both self-hosted from Fontshare.

Motion: one ease family (`cubic-bezier(0.19, 1, 0.22, 1)`), one ladder (0.75–1.0s). Hero intro and scroll reveals use small Web Animations API tweens driven by IntersectionObserver; Lenis smooth wheel scrolling runs on desktop pointers only and loads on the first wheel gesture. Content is visible by default; reduced motion turns everything static. GSAP was evaluated and removed from the critical path after Lighthouse showed it cost about 50 KB (gzip) and 1.8 s of main-thread work during load. No WebGL/Three.js: the hero illustration plus CSS/SVG is lighter and keeps the page fast on a 4G phone.

References: editorial clinic sites (type-led, generous white space, ruled lists), Fontshare specimen pages for pairing, Indian dental sites for content structure (Smile Gallery's plain-English answers).

## Sitemap — one page, sections in this order

1. **Demo notice** (thin strip, removable by one flag)
2. **Header** — logo, six anchor links, phone (desktop), "Book appointment" button, menu button (mobile)
3. **Hero** — who/where in first screen, one clear headline, "Book appointment" + "Call now" + WhatsApp link, three reassurance points, arch illustration, doctor chip, facts strip
4. **Treatment strip** — scrolling ticker with pause button
5. **Treatments** — 8 cards with plain description, "from" fee, what it covers and typical visits; every card links to WhatsApp with that treatment pre-filled
6. **Why choose us** — 4 reasons + CTA
7. **Doctors** — 2 profiles with qualifications, focus, languages, registration placeholder
8. **First visit** — 4 steps with timings
9. **Visit us** — address, landmark, parking, timings table with live open/closed status (IST), call/WhatsApp buttons, keyless Google Map
10. **Book an appointment** — tangerine field: call tile, WhatsApp tile, short form that opens WhatsApp with a ready message (no backend, stores nothing)
11. **FAQ** — 8 questions, native `<details>` accordion
12. **Closing CTA** — "Tooth pain will not wait. Neither should you." with call + WhatsApp
13. **Footer** — links, contact, privacy line, demo note, giant wordmark
14. **Sticky mobile bar** — Call now · WhatsApp · Book (always one tap away)

## Local keywords (used naturally, never stuffed)

Dentist in Arera Colony, Bhopal · dental clinic in Bhopal · root canal treatment · braces and clear aligners · dental implants · teeth whitening · kids dentistry · dentures · scaling and gum care · Sunday dentist in Bhopal (timings) · tooth pain appointment.

Title: "Dentist in Arera Colony, Bhopal | Lake City Dental Studio". One `<h1>`. One page.

## Main call to action

- **Primary:** "Book appointment" → jumps to the booking form / WhatsApp message.
- **Immediate:** "Call now" (`tel:`) and WhatsApp (`wa.me`) — on the first screen, in the header, in treatments, why-us, visit block, booking block, closing block and the sticky mobile bar.
- Every WhatsApp link carries a pre-filled message. Every treatment card pre-fills that treatment's name.

## Forms and privacy

- No backend, no database, no analytics, no cookies, no third-party scripts.
- The form collects only: name, phone, treatment (select), preferred time (select), optional short note.
- On submit it validates on the page, builds a WhatsApp message and opens `wa.me` in a new tab. The visitor sends it from their own WhatsApp. Nothing is posted or stored by the site.
- The page says this next to the button and repeats it in the footer. Honeypot field blocks simple bots. Validation errors are shown next to the field and announced.
- Success state explains what happens next and offers a fallback "Open WhatsApp again" / "Call instead".

## SEO and measurement

- Title, description, canonical, Open Graph + Twitter card, `og-image.jpg`, `Dentist` JSON-LD (address, geo, phone, hours, services, founder) and geo meta all generated from `clinic.ts` through a small Vite plugin.
- `robots.txt` and `sitemap.xml` generated at build time from the same file.
- A placeholder comment marks where the Search Console verification tag goes.
- No analytics installed: not requested, and a demo should not carry tracking. (See README for adding GA4 later.)

## Success check for the page

A patient on a phone at night can tell in one screen what the clinic does and where it is, and can call or WhatsApp in one tap. A clinic owner can see their name, fees and location swapped in minutes by editing one file.
