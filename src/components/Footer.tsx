import { ArrowUp, MapPin, Phone } from 'lucide-react';
import { clinic } from '../data/clinic';
import { telHref, waGeneral } from '../lib/links';
import { scrollToSection } from '../lib/scroll';
import { SmileArchMark, WhatsAppIcon } from './icons';

const PAGE_LINKS = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'Why choose us', href: '#why-us' },
  { label: 'Our dentists', href: '#doctors' },
  { label: 'Your first visit', href: '#first-visit' },
  { label: 'Book an appointment', href: '#book' },
  { label: 'Questions', href: '#faq' },
];

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-pine-deep text-mint">
      <div className="wrap relative pt-16 md:pt-20">
        <div className="grid gap-10 pb-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <SmileArchMark className="h-9 w-9 text-ground" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[1.4rem] font-extrabold tracking-[-0.02em] text-ground">
                  {clinic.shortName}
                </span>
                <span className="mt-1.5 text-[0.62rem] font-semibold tracking-[0.2em] text-mint/70 uppercase">
                  {clinic.area} · {clinic.city}
                </span>
              </span>
            </div>
            {clinic.demo.enabled && (
              <p className="mt-6 max-w-[46ch] rounded-2xl border border-mint/25 p-4 text-[0.85rem] leading-relaxed text-mint/80">
                {clinic.footerNote}
              </p>
            )}
            <p className="mt-5 max-w-[42ch] text-[0.85rem] leading-relaxed text-mint/70">
              This website does not store personal data. The contact form only prepares a WhatsApp message on your
              device.
            </p>
          </div>

          {/* Page links */}
          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="text-[0.72rem] font-semibold tracking-[0.16em] text-tangerine uppercase">On this page</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              {PAGE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[0.95rem] text-mint/85 transition-colors hover:text-ground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-4">
            <h2 className="text-[0.72rem] font-semibold tracking-[0.16em] text-tangerine uppercase">Reach us</h2>
            <ul className="mt-5 flex flex-col gap-4 text-[0.95rem]">
              <li>
                <a href={telHref} className="flex items-start gap-3 text-mint/90 transition-colors hover:text-ground">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
                  <span>
                    {clinic.phone.display}
                    <span className="block text-[0.8rem] text-mint/60">Front desk · calls</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-mint/90 transition-colors hover:text-ground"
                >
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" />
                  <span>
                    {clinic.whatsapp.display}
                    <span className="block text-[0.8rem] text-mint/60">WhatsApp · messages</span>
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-mint/85">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
                <span>
                  {clinic.address.line1}, {clinic.address.line2}
                  <br />
                  {clinic.city}, {clinic.state} {clinic.pincode}
                </span>
              </li>
              <li>
                <a
                  href={`mailto:${clinic.email}`}
                  className="text-mint/85 transition-colors hover:text-ground"
                >
                  {clinic.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-mint/15 py-6 text-[0.8rem] text-mint/65 sm:flex-row sm:items-center">
          <p>{clinic.copyright}</p>
          <button
            type="button"
            onClick={() => scrollToSection('#top')}
            className="inline-flex items-center gap-2 rounded-full py-2 font-semibold text-mint transition-colors hover:text-ground"
          >
            Back to top
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-mint/40"
            >
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Signature footer wordmark, drawn as SVG so it stays decorative for screen readers
          and automated contrast checks. Anchored flush to the bottom edge, descender clipped. */}
      <div aria-hidden="true" className="pointer-events-none overflow-hidden select-none">
        <svg
          viewBox="0 0 1000 150"
          className="wrap block h-auto w-full max-w-[1320px]"
          role="presentation"
          focusable="false"
        >
          <text
            x="0"
            y="142"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontFamily="Zodiak, Georgia, serif"
            fontWeight={900}
            fontSize="152"
            fill="#BFE6D2"
            fillOpacity="0.14"
          >
            {clinic.shortName}
          </text>
        </svg>
      </div>

      {/* Space so the sticky mobile bar never covers footer content */}
      <div aria-hidden="true" className="h-[76px] md:hidden" />
    </footer>
  );
}
