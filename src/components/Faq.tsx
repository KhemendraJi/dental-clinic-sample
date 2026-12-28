import { Plus } from 'lucide-react';
import { clinic } from '../data/clinic';
import { waGeneral } from '../lib/links';
import { WhatsAppIcon } from './icons';

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ground py-18 md:py-26">
      <div className="wrap grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28" data-reveal>
            <p className="section-label">07 — Questions</p>
            <h2
              id="faq-title"
              className="mt-5 max-w-[13ch] font-display text-section font-extrabold tracking-[-0.03em] text-ink"
            >
              Asked before the first visit.
            </h2>
            <p className="mt-5 max-w-[36ch] text-[1.02rem] leading-relaxed text-ink-soft">
              If your question is not here, send it on WhatsApp. The front desk answers during clinic hours.
            </p>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline mt-7"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Ask on WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-8" data-reveal>
          <div className="border-t border-line">
            {clinic.faqs.map((faq, i) => (
              <details key={faq.q} name="clinic-faq" className="faq group border-b border-line" open={i === 0}>
                <summary className="flex items-start justify-between gap-6 py-5 md:py-6">
                  <h3 className="faq-q font-display text-[1.25rem] leading-snug font-bold tracking-[-0.015em] text-ink-soft transition-colors md:text-[1.5rem]">
                    {faq.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="faq-plus mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-ground transition-transform duration-300"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </summary>
                <p className="max-w-[68ch] pb-6 text-[1rem] leading-relaxed text-ink-soft md:pb-7">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
