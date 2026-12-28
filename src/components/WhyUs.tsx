import { ArrowDown } from 'lucide-react';
import { clinic } from '../data/clinic';
import { telHref, waGeneral } from '../lib/links';
import { scrollToSection } from '../lib/scroll';
import { WhatsAppIcon } from './icons';

export function WhyUs() {
  const { whyUs } = clinic;

  return (
    <section
      id="why-us"
      aria-labelledby="why-us-title"
      className="on-dark relative overflow-hidden rounded-t-[2.25rem] bg-pine py-18 text-ground md:rounded-t-[4rem] md:py-28"
    >
      {/* Signature arch, quiet, behind the list */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-48 h-[640px] w-[640px] text-mint/[0.06]"
        viewBox="0 0 800 800"
        fill="none"
      >
        <path d="M60 780V400C60 212 212 60 400 60s340 152 340 340v380" stroke="currentColor" strokeWidth="3" />
        <circle cx="400" cy="640" r="58" fill="currentColor" />
      </svg>

      <div className="wrap relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5" data-reveal>
          <p className="section-label">02 — Why {clinic.shortName}</p>
          <h2
            id="why-us-title"
            className="mt-5 max-w-[12ch] font-display text-section font-extrabold tracking-[-0.03em] text-ground"
          >
            {whyUs.title}
          </h2>
          <p className="mt-6 max-w-[44ch] text-[1.05rem] leading-relaxed text-mint/85">{whyUs.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#book"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#book');
              }}
              className="btn btn-primary h-13 px-7 text-base"
            >
              Book appointment
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={telHref} className="btn btn-ghost-light h-13 px-7 text-base">
              Call {clinic.phone.display}
            </a>
          </div>
          <a
            href={waGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full py-2 font-semibold text-mint underline decoration-tangerine decoration-2 underline-offset-[6px] transition-colors hover:text-ground"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Or ask a question on WhatsApp
          </a>
        </div>

        <div className="lg:col-span-7" data-reveal-group>
          <ol className="border-t border-mint/20">
            {whyUs.points.map((point, i) => (
              <li key={point.title} className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-b border-mint/20 py-7 md:gap-x-8">
                <span aria-hidden="true" className="font-display text-[1.05rem] font-bold text-tangerine">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-[1.45rem] leading-tight font-bold tracking-[-0.02em] text-ground md:text-[1.7rem]">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 max-w-[52ch] text-[0.98rem] leading-relaxed text-mint/80">{point.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
