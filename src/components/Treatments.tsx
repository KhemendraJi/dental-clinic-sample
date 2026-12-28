import {
  Anchor,
  ArrowUpRight,
  Baby,
  Braces,
  HeartPulse,
  ShieldPlus,
  Smile,
  Sparkles,
  Syringe,
  type LucideIcon,
} from 'lucide-react';
import { clinic, type IconKey, type Treatment } from '../data/clinic';
import { waForTreatment } from '../lib/links';
import { WhatsAppIcon } from './icons';

const ICONS: Record<IconKey, LucideIcon> = {
  'root-canal': Syringe,
  braces: Braces,
  implant: Anchor,
  whitening: Sparkles,
  kids: Baby,
  denture: Smile,
  gum: HeartPulse,
  filling: ShieldPlus,
};

function TreatmentCard({ t, index }: { t: Treatment; index: number }) {
  const Icon = ICONS[t.icon] ?? Smile;
  const number = String(index + 1).padStart(2, '0');
  const link = waForTreatment(t.name);

  if (t.featured) {
    return (
      <article
        className={`group on-dark relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-pine p-7 text-ground md:col-span-2 md:p-9 ${
          index === 0 ? 'lg:row-span-2' : ''
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-20 font-display text-[15rem] leading-none font-black text-mint/[0.07] select-none"
        >
          {number}
        </span>
        <div className="relative">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-tangerine text-ink">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="rounded-full border border-mint/30 px-3 py-1.5 text-[0.64rem] font-semibold tracking-[0.1em] whitespace-nowrap text-mint uppercase sm:px-3.5 sm:text-[0.72rem] sm:tracking-[0.12em]">
              Start here for tooth pain
            </span>
          </div>
          <h3 className="mt-7 font-display text-[2rem] leading-[1.02] font-extrabold tracking-[-0.025em] text-ground md:text-[2.6rem]">
            {t.name}
          </h3>
          <p className="mt-4 max-w-[46ch] text-[1.02rem] leading-relaxed text-mint/85">{t.description}</p>
        </div>

        <div className="relative mt-8">
          {t.priceFrom && (
            <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-[0.72rem] font-semibold tracking-[0.12em] text-mint/75 uppercase">From</span>
              <span className="font-display text-[2.1rem] leading-none font-extrabold text-tangerine">
                {t.priceFrom}
              </span>
              {t.priceCovers && <span className="text-[0.85rem] text-mint/75">{t.priceCovers}</span>}
            </p>
          )}
          {t.duration && (
            <p className="mt-3 text-[0.82rem] font-medium tracking-wide text-mint/75 uppercase">{t.duration}</p>
          )}
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book ${t.name} on WhatsApp`}
            className="btn btn-primary mt-6"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Book this on WhatsApp
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article
      id={`treatment-${t.id}`}
      className="group flex min-w-0 flex-col rounded-[1.75rem] border border-line bg-paper p-6 transition-colors duration-300 hover:bg-mint-soft md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-mint transition-colors duration-300 group-hover:bg-tangerine group-hover:text-ink">
          <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
        </span>
        <span aria-hidden="true" className="font-display text-[0.95rem] font-bold text-ink-soft">
          {number}
        </span>
      </div>

      <h3 className="mt-6 font-display text-[1.45rem] leading-[1.08] font-bold tracking-[-0.02em] text-ink">
        {t.name}
      </h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{t.description}</p>

      <div className="mt-auto pt-6">
        {t.priceFrom && (
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-ink-soft uppercase">From</span>
            <span className="font-display text-[1.55rem] leading-none font-extrabold text-ink">{t.priceFrom}</span>
          </p>
        )}
        {t.priceCovers && <p className="mt-1.5 text-[0.8rem] leading-snug text-ink-soft">{t.priceCovers}</p>}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          {t.duration ? (
            <span className="text-[0.78rem] leading-snug text-ink-soft">{t.duration}</span>
          ) : (
            <span />
          )}
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book ${t.name} on WhatsApp`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full py-2 text-[0.9rem] font-semibold text-ink transition-colors hover:text-ink-soft"
          >
            Book
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-ground transition-colors duration-300 group-hover:bg-tangerine group-hover:text-ink"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function Treatments() {
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="border-b border-line bg-paper py-18 md:py-26">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-8">
            <p className="section-label">01 — Treatments</p>
            <h2
              id="treatments-title"
              className="mt-5 max-w-[16ch] font-display text-section font-extrabold tracking-[-0.03em] text-ink"
            >
              Everything your teeth need, under one roof.
            </h2>
          </div>
          <p className="max-w-[40ch] text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-4">
            From an urgent toothache to a planned smile makeover. Tap any treatment to ask about it on WhatsApp, or
            call the front desk and we will guide you.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3" data-reveal-group>
          {clinic.treatments.map((t, i) => (
            <TreatmentCard key={t.id} t={t} index={i} />
          ))}
        </div>

        <p className="mt-6 max-w-[92ch] text-[0.82rem] leading-relaxed text-ink-soft" data-reveal>
          Fees shown are indicative. {clinic.priceDisclaimer}
        </p>
      </div>
    </section>
  );
}
