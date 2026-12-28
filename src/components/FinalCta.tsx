import { Phone } from 'lucide-react';
import { clinic } from '../data/clinic';
import { telHref, waGeneral } from '../lib/links';
import { scrollToSection } from '../lib/scroll';
import { WhatsAppIcon } from './icons';

export function FinalCta() {
  return (
    <section
      aria-labelledby="closing-title"
      className="on-dark relative overflow-hidden rounded-t-[2.25rem] bg-pine py-20 text-ground md:rounded-t-[4rem] md:py-28"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 text-mint/[0.06]"
        viewBox="0 0 800 800"
        fill="none"
      >
        <path d="M60 780V400C60 212 212 60 400 60s340 152 340 340v380" stroke="currentColor" strokeWidth="3" />
        <path d="M170 780V410c0-127 103-230 230-230s230 103 230 230v370" stroke="currentColor" strokeWidth="3" />
      </svg>

      <div className="wrap relative text-center" data-reveal>
        <p className="font-display text-[clamp(2.1rem,5.2vw,4.7rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-ground">
          {clinic.closing.title}
        </p>
        <p className="mx-auto mt-6 max-w-[54ch] text-[1.05rem] leading-relaxed text-mint/85">{clinic.closing.text}</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href={telHref} className="btn btn-primary h-14 px-8 text-base">
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {clinic.phone.display}
          </a>
          <a
            href={waGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost-light h-14 px-8 text-base"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp us
          </a>
        </div>
        <button
          type="button"
          onClick={() => scrollToSection('#book')}
          className="mt-4 rounded-full px-4 py-3 text-[0.92rem] font-semibold text-mint underline decoration-tangerine decoration-2 underline-offset-[6px] transition-colors hover:text-ground"
        >
          Or request a slot with the short form
        </button>
      </div>
    </section>
  );
}
