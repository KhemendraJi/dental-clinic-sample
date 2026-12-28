import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { clinic } from '../data/clinic';
import { fill, telHref, waHref } from '../lib/links';
import { WhatsAppIcon } from './icons';

interface FormErrors {
  name?: string;
  phone?: string;
}

interface FormResult {
  href: string;
}

/** Accepts a 10-digit Indian mobile (with optional 91 / 0 prefix) or a landline with STD code. */
function validatePhone(raw: string): string | undefined {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 0) return 'Enter your phone number so we can confirm your slot.';
  if (/^(91)?[6-9]\d{9}$/.test(digits)) return undefined;
  if (/^0\d{2,4}\d{6,8}$/.test(digits) && digits.length >= 10 && digits.length <= 12) return undefined;
  return 'Enter a 10-digit mobile number, or a landline number with its STD code.';
}

export function Booking() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState('General check-up / Not sure');
  const [preferred, setPreferred] = useState(clinic.booking.preferredTimes[0]);
  const [note, setNote] = useState('');
  const [company, setCompany] = useState(''); // honeypot: people never see or fill this
  const [errors, setErrors] = useState<FormErrors>({});
  const [result, setResult] = useState<FormResult | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot: a filled hidden field means a bot. Do nothing visible, open nothing.
    if (company.trim() !== '') return;

    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    nextErrors.phone = validatePhone(phone);

    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) {
      setResult(null);
      (nextErrors.name ? nameRef : phoneRef).current?.focus();
      return;
    }

    const lines = [
      fill(clinic.messages.bookingIntro, { clinic: clinic.name }),
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Treatment: ${treatment}`,
      `Preferred time: ${preferred}`,
      ...(note.trim() ? [`Note: ${note.trim()}`] : []),
      clinic.messages.callbackNote,
    ];
    const href = waHref(lines.join('\n'));

    setResult({ href });
    // Opens WhatsApp with the message ready to send from the visitor's own number.
    // Nothing is stored, posted or sent to any server from this page.
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="book" aria-labelledby="book-title" className="relative overflow-hidden bg-tangerine py-18 text-ink md:py-26">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-56 h-[620px] w-[620px] text-ink/[0.07]"
        viewBox="0 0 800 800"
        fill="none"
      >
        <path d="M60 780V400C60 212 212 60 400 60s340 152 340 340v380" stroke="currentColor" strokeWidth="3" />
        <circle cx="400" cy="640" r="58" fill="currentColor" />
      </svg>

      <div className="wrap relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="section-label text-ink">06 — Book an appointment</p>
          <h2
            id="book-title"
            className="mt-5 max-w-[13ch] font-display text-section font-extrabold tracking-[-0.03em] text-ink"
          >
            {clinic.booking.title}
          </h2>
          <p className="mt-6 max-w-[44ch] text-[1.05rem] leading-relaxed text-ink">{clinic.booking.intro}</p>

          <div className="mt-9 flex flex-col gap-3">
            <a
              href={telHref}
              className="group flex items-center gap-4 rounded-2xl bg-ink p-4 text-ground transition-colors duration-200 hover:bg-ground hover:text-ink md:p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tangerine text-ink">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-[0.78rem] font-semibold tracking-[0.1em] text-mint uppercase group-hover:text-ink-soft">
                  Call the front desk
                </span>
                <span className="font-display text-[1.45rem] leading-tight font-bold tracking-[-0.01em]">
                  {clinic.phone.display}
                </span>
              </span>
            </a>
            <a
              href={waHref(clinic.messages.general.replace('{clinic}', clinic.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl bg-ground p-4 text-ink transition-colors duration-200 hover:bg-ink hover:text-ground md:p-5"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-ink">
                <WhatsAppIcon className="h-6 w-6" />
              </span>
              <span className="flex flex-col">
                <span className="text-[0.78rem] font-semibold tracking-[0.1em] text-ink-soft uppercase group-hover:text-mint">
                  Message us on WhatsApp
                </span>
                <span className="font-display text-[1.45rem] leading-tight font-bold tracking-[-0.01em]">
                  {clinic.whatsapp.display}
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* ── Contact form: prepares a WhatsApp message; stores nothing ──── */}
        <div className="lg:col-span-7" data-reveal>
          <form
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby="book-form-title"
            className="rounded-[1.75rem] border border-ink/10 bg-ground p-6 md:p-9"
          >
            <h3 id="book-form-title" className="font-display text-[1.6rem] leading-none font-bold tracking-[-0.02em] text-ink">
              Request a slot
            </h3>
            <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
              All fields marked <span aria-hidden="true">*</span>
              <span className="sr-only">with an asterisk</span> are needed. Your message opens in WhatsApp for you to
              send.
            </p>

            {errors.name || errors.phone ? (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-2xl border border-error/30 bg-tangerine-soft px-4 py-3 text-[0.9rem] font-medium text-error"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                Please check the highlighted fields below.
              </div>
            ) : null}

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="bk-name" className="field-label">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="bk-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  aria-required="true"
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? 'bk-name-error' : undefined}
                  placeholder="e.g. Priya Sharma"
                  className="field"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && (
                  <p id="bk-name-error" className="mt-1.5 flex items-start gap-1.5 text-[0.85rem] font-medium text-error">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="bk-phone" className="field-label">
                  Phone or WhatsApp number <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={phoneRef}
                  id="bk-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  aria-required="true"
                  aria-invalid={errors.phone ? 'true' : undefined}
                  aria-describedby={errors.phone ? 'bk-phone-error' : undefined}
                  placeholder="e.g. 98765 43210"
                  className="field"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && (
                  <p id="bk-phone-error" className="mt-1.5 flex items-start gap-1.5 text-[0.85rem] font-medium text-error">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="bk-treatment" className="field-label">
                  What do you need?
                </label>
                <select
                  id="bk-treatment"
                  name="treatment"
                  className="field"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                >
                  <option>General check-up / Not sure</option>
                  {clinic.treatments.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bk-time" className="field-label">
                  Preferred time
                </label>
                <select
                  id="bk-time"
                  name="preferredTime"
                  className="field"
                  value={preferred}
                  onChange={(e) => setPreferred(e.target.value)}
                >
                  {clinic.booking.preferredTimes.map((slot) => (
                    <option key={slot}>{slot}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bk-note" className="field-label">
                  Anything we should know? <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <textarea
                  id="bk-note"
                  name="note"
                  rows={3}
                  maxLength={200}
                  className="field resize-y"
                  placeholder="e.g. Pain in the lower left tooth since two days"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  aria-describedby="bk-note-hint"
                />
                <p id="bk-note-hint" className="mt-1.5 text-[0.8rem] text-ink-soft">
                  Keep it short. Please do not share medical reports or sensitive details here.
                </p>
              </div>

              {/* Honeypot for bots: hidden from people and assistive tech */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="bk-company">Company</label>
                <input
                  id="bk-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-dark mt-6 h-13 w-full text-base">
              <WhatsAppIcon className="h-5 w-5" />
              Send on WhatsApp
            </button>

            <p className="mt-4 flex items-start gap-2 text-[0.82rem] leading-relaxed text-ink-soft">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {clinic.booking.privacyNote}
            </p>

            <div aria-live="polite">
              {result && (
                <div className="mt-5 rounded-2xl border border-ink/15 bg-mint-soft p-5">
                  <p className="flex items-start gap-2 text-[0.95rem] font-medium text-ink">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#178a54]" aria-hidden="true" />
                    {clinic.booking.successNote}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a href={result.href} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                      <WhatsAppIcon className="h-5 w-5" />
                      Open WhatsApp again
                    </a>
                    <a href={telHref} className="btn btn-outline">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call instead
                    </a>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
