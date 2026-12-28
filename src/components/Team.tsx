import { Check, Languages } from 'lucide-react';
import { clinic } from '../data/clinic';

export function Team() {
  const { team } = clinic;

  return (
    <section id="doctors" aria-labelledby="doctors-title" className="bg-ground py-18 md:py-26">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <p className="section-label">03 — Your dentists</p>
            <h2
              id="doctors-title"
              className="mt-5 max-w-[15ch] font-display text-section font-extrabold tracking-[-0.03em] text-ink"
            >
              {team.title}
            </h2>
          </div>
          <p className="max-w-[42ch] text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-5">{team.intro}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2" data-reveal-group>
          {team.doctors.map((doc, i) => (
            <article key={doc.name} className="card flex min-w-0 flex-col p-6 md:p-9">
              <div className="flex items-start gap-4 md:gap-5">
                <span
                  aria-hidden="true"
                  className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.5rem] font-display text-[1.9rem] font-extrabold tracking-[-0.02em] text-ink md:h-24 md:w-24 md:text-[2.3rem] ${
                    i % 2 === 0 ? 'bg-tangerine' : 'bg-mint'
                  }`}
                >
                  {doc.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink-soft uppercase">{doc.role}</p>
                  <h3 className="mt-2 font-display text-[1.6rem] leading-none font-extrabold tracking-[-0.025em] break-words text-ink sm:text-[1.8rem] md:text-[2.1rem]">
                    {doc.name}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] font-medium text-ink-soft">{doc.qualifications}</p>
                </div>
              </div>

              <div className="mt-7 border-t border-line pt-6">
                <p className="text-[0.95rem] text-ink">
                  <span className="font-semibold">Experience:</span> {doc.experience}
                </p>

                <h4 className="mt-5 text-[0.72rem] font-semibold tracking-[0.14em] text-ink-soft uppercase">
                  Focus areas
                </h4>
                <ul className="mt-3 grid gap-2 text-[0.95rem] text-ink sm:grid-cols-2">
                  {doc.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-tangerine" strokeWidth={3} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 flex items-center gap-2 text-[0.9rem] text-ink-soft">
                  <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Speaks {doc.languages}
                </p>
                {doc.note && <p className="mt-2 text-[0.9rem] text-ink-soft">{doc.note}</p>}
                {doc.registration && (
                  <p className="mt-4 text-[0.78rem] leading-snug text-ink-soft">{doc.registration}</p>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[0.82rem] text-ink-soft" data-reveal>
          {team.photoNote}
        </p>
      </div>
    </section>
  );
}
