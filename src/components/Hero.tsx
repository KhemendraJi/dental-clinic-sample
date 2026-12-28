import { ArrowDown, Check, Phone } from 'lucide-react';
import { clinic } from '../data/clinic';
import { telHref, waGeneral } from '../lib/links';
import { scrollToSection } from '../lib/scroll';
import { WhatsAppIcon } from './icons';

export function Hero() {
  const { hero, team, establishedYear } = clinic;
  const leadDoctor = team.doctors[0];

  return (
    <section id="top" className="relative overflow-hidden bg-ground pt-9 pb-14 md:pt-14 md:pb-20 lg:pt-16">
      {/* Decorative smile-arch line work (the brand's signature shape). */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-4 -right-52 hidden h-[860px] w-[860px] text-ink/[0.06] lg:block"
        viewBox="0 0 800 800"
        fill="none"
      >
        <path d="M60 780V400C60 212 212 60 400 60s340 152 340 340v380" stroke="currentColor" strokeWidth="2" />
        <path d="M156 780V408c0-135 109-244 244-244s244 109 244 244v372" stroke="currentColor" strokeWidth="2" />
      </svg>

      <div className="wrap relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* ── Copy ─────────────────────────────────────────────────────── */}
          <div className="lg:col-span-7" data-hero-intro>
            <p className="eyebrow text-ink-soft">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-tangerine ring-4 ring-tangerine/25" />
              {hero.eyebrow}
            </p>

            <h1 className="mt-5 font-display text-hero font-extrabold leading-[0.94] tracking-[-0.03em] text-ink">
              {hero.headlineBefore}{' '}
              <span className="relative inline-block whitespace-nowrap">
                {hero.headlineHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.08em] left-[-2%] h-[0.24em] w-[104%] overflow-visible"
                >
                  <path
                    className="arc-draw"
                    pathLength={1}
                    d="M4 12 C 45 3, 110 2, 196 9"
                    fill="none"
                    stroke="#FF6B3D"
                    strokeWidth="7"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
              {hero.headlineAfter ? ` ${hero.headlineAfter}` : ''}
            </h1>

            <p className="mt-6 max-w-[54ch] text-lead leading-relaxed text-ink-soft">{hero.subhead}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3">
              <a
                href="#book"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#book');
                }}
                className="btn btn-primary h-13 px-7 text-base"
              >
                {hero.primaryCta}
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={telHref} className="btn btn-outline h-13 px-7 text-base">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {hero.callCta}
              </a>
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-3 py-3 font-semibold text-ink underline decoration-tangerine decoration-2 underline-offset-[6px] transition-colors hover:text-ink-soft"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {hero.whatsappCta}
              </a>
            </div>

            <ul className="mt-7 grid gap-2.5 text-[0.95rem] font-medium text-ink">
              {hero.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint text-ink"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.8rem] text-ink-soft">{hero.heroPointsNote}</p>
          </div>

          {/* ── Visual: arch-framed illustration (owned, non-clinical) ───── */}
          <div className="lg:col-span-5" data-hero-visual>
            <div className="relative mx-auto w-full max-w-[400px] sm:max-w-[430px] lg:max-w-[460px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden translate-x-4 translate-y-4 rounded-t-full rounded-b-[2.25rem] bg-tangerine sm:block"
              />
              <figure className="relative overflow-hidden rounded-t-full rounded-b-[2.25rem] border-[6px] border-ink bg-pine">
                <img
                  src="/hero-arch.webp"
                  srcSet="/hero-arch-440.webp 440w, /hero-arch.webp 880w"
                  sizes="(min-width: 1024px) 460px, (min-width: 640px) 430px, 90vw"
                  width={880}
                  height={1184}
                  alt="Illustration of glossy white tooth forms with a small tangerine sphere on a deep teal background."
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </figure>

              <p className="absolute top-7 right-1 z-10 rounded-full border border-ink/10 bg-ground px-4 py-2 text-[0.78rem] font-semibold text-ink shadow-[0_10px_24px_-14px_rgba(14,42,37,0.5)] sm:top-14 sm:-right-4">
                Since {establishedYear}
              </p>

              <div className="absolute bottom-5 left-0 z-10 flex max-w-[290px] items-center gap-3 rounded-2xl border border-ink/10 bg-ground p-3.5 pr-5 shadow-[0_18px_40px_-18px_rgba(14,42,37,0.55)] sm:-left-6 sm:bottom-10">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[1.05rem] font-bold text-mint"
                >
                  {leadDoctor.initials}
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.92rem] font-semibold text-ink">{leadDoctor.name}</span>
                  <span className="mt-0.5 text-[0.76rem] text-ink-soft">{leadDoctor.qualifications}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Facts strip: real, non-clinical trust signals from data ───── */}
        <dl
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-8 md:mt-20 lg:grid-cols-4"
          data-reveal-group
        >
          {clinic.facts.map((fact, i) => (
            <div key={fact.label} className={i > 0 ? 'lg:border-l lg:border-line lg:pl-6' : ''}>
              <dt className="font-display text-[1.7rem] leading-none font-extrabold tracking-[-0.02em] text-ink md:text-[2.2rem]">
                {fact.value}
              </dt>
              <dd className="mt-2.5 max-w-[24ch] text-sm leading-snug text-ink-soft">{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
