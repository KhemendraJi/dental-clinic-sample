import { clinic } from '../data/clinic';

export function FirstVisit() {
  const { firstVisit } = clinic;
  const total = String(firstVisit.steps.length).padStart(2, '0');

  return (
    <section id="first-visit" aria-labelledby="first-visit-title" className="bg-ground pt-2 pb-18 md:pb-26">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <p className="section-label">04 — Your first visit</p>
            <h2
              id="first-visit-title"
              className="mt-5 max-w-[15ch] font-display text-section font-extrabold tracking-[-0.03em] text-ink"
            >
              {firstVisit.title}
            </h2>
          </div>
          <p className="max-w-[40ch] text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-5">
            {firstVisit.intro}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-4" data-reveal-group>
          {firstVisit.steps.map((step, i) => (
            <li key={step.title} className="card relative flex min-w-0 flex-col p-6 md:p-7">
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="font-display text-[3.2rem] leading-none font-extrabold tracking-[-0.04em] text-tangerine"
                >
                  {i + 1}
                </span>
                <span className="text-[0.72rem] font-semibold tracking-[0.12em] text-ink-soft uppercase">
                  Step {String(i + 1).padStart(2, '0')} / {total}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[1.5rem] leading-[1.08] font-bold tracking-[-0.02em] text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{step.description}</p>
              <p className="mt-5 border-t border-line pt-4 text-[0.8rem] font-semibold text-ink">{step.meta}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
