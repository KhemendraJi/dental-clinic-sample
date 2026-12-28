import { useEffect, useState } from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { clinic } from '../data/clinic';
import {
  directionsHref,
  getClinicStatus,
  getIstDay,
  telHref,
  time12h,
  waGeneral,
  type ClinicStatus,
} from '../lib/links';
import { WhatsAppIcon } from './icons';

export function Visit() {
  const [status, setStatus] = useState<ClinicStatus | null>(null);
  const [today, setToday] = useState<number | null>(null);

  // Computed on the client in IST, refreshed every minute. Falls back to plain labels before mount.
  useEffect(() => {
    const update = () => {
      setStatus(getClinicStatus());
      setToday(getIstDay());
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="visit" aria-labelledby="visit-title" className="border-y border-line bg-paper py-18 md:py-26">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-8">
            <p className="section-label">05 — Visit us</p>
            <h2
              id="visit-title"
              className="mt-5 max-w-[17ch] font-display text-section font-extrabold tracking-[-0.03em] text-ink"
            >
              Find us in the heart of {clinic.area}.
            </h2>
          </div>
          <p className="max-w-[36ch] text-[1.02rem] leading-relaxed text-ink-soft lg:col-span-4">
            Walk in or book ahead. Booking ahead means less waiting, and a slot that suits your day.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 lg:grid-cols-12">
          {/* ── Address + timings ─────────────────────────────────────────── */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5" data-reveal-group>
            <div className="card p-6 md:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-mint">
                <MapPin className="h-[22px] w-[22px]" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-[1.7rem] leading-none font-bold tracking-[-0.02em] text-ink">
                Address
              </h3>
              <address className="mt-4 text-[1rem] leading-relaxed text-ink not-italic">
                {clinic.address.line1}
                <br />
                {clinic.address.line2}, {clinic.city}
                <br />
                {clinic.state} {clinic.pincode}
              </address>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">Landmark:</span> {clinic.address.landmark}
              </p>
              <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ink-soft">{clinic.parkingNote}</p>

              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline mt-6"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </div>

            <div className="card p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-mint">
                  <Clock className="h-[22px] w-[22px]" aria-hidden="true" />
                </span>
                <p className="inline-flex items-center gap-2 rounded-full border border-line bg-ground px-3.5 py-2 text-[0.8rem] leading-none font-semibold text-ink">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2 w-2 rounded-full ${status?.open ? 'bg-[#178a54]' : 'bg-ink-soft'}`}
                  />
                  <span aria-live="polite">{status ? status.label : 'Timings in IST'}</span>
                </p>
              </div>
              <h3 className="mt-5 font-display text-[1.7rem] leading-none font-bold tracking-[-0.02em] text-ink">
                Clinic timings
              </h3>

              <ul className="mt-5">
                {clinic.schedule.map((row) => {
                  const isToday = today !== null && row.days.includes(today);
                  return (
                    <li
                      key={row.id}
                      className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line py-3.5 last:border-b-0 ${
                        isToday ? '-mx-3 rounded-xl border-b-0 bg-mint-soft px-3' : ''
                      }`}
                    >
                      <span className="text-[0.98rem] font-medium text-ink">
                        {row.label}
                        {isToday && (
                          <span className="ml-2 rounded-full bg-ink px-2 py-0.5 text-[0.66rem] font-semibold tracking-[0.1em] text-mint uppercase">
                            Today
                          </span>
                        )}
                      </span>
                      <span className="text-[0.95rem] font-semibold whitespace-nowrap text-ink">
                        {time12h(row.opens)} – {time12h(row.closes)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-4 text-[0.82rem] leading-relaxed text-ink-soft">{clinic.timingsNote}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={telHref} className="btn btn-dark flex-1">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call now
                </a>
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline flex-1"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* ── Map (keyless Google Maps embed, lazy loaded) ──────────────── */}
          <div className="lg:col-span-7" data-reveal>
            <div className="h-full overflow-hidden rounded-[1.75rem] border border-line bg-mint">
              <iframe
                title={`Google Map showing ${clinic.name} near ${clinic.address.landmark}, ${clinic.area}, ${clinic.city}`}
                src={clinic.maps.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[360px] w-full border-0 md:h-[460px] lg:h-full lg:min-h-[640px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
