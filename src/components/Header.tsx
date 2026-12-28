import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { clinic } from '../data/clinic';
import { telHref, waGeneral } from '../lib/links';
import { scrollToSection, setScrollLock } from '../lib/scroll';
import { SmileArchMark, WhatsAppIcon } from './icons';

const NAV = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'Why us', href: '#why-us' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'First visit', href: '#first-visit' },
  { label: 'Visit us', href: '#visit' },
  { label: 'FAQ', href: '#faq' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Lock scroll, move focus into the panel, close on Escape, restore focus on close.
  useEffect(() => {
    if (!open) return;
    setScrollLock(true);
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        // Return focus to the menu button once the panel has closed.
        window.setTimeout(() => menuButtonRef.current?.focus(), 0);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      setScrollLock(false);
    };
  }, [open]);

  const closeMenu = (returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  };

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (open) {
      setOpen(false);
      // Let the panel close and the scroll lock release before scrolling.
      window.setTimeout(() => scrollToSection(href), 40);
    } else {
      scrollToSection(href);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-ground/92 backdrop-blur-md">
        <div className="wrap flex h-[72px] items-center justify-between gap-3">
          <a
            href="#top"
            onClick={(e) => go(e, '#top')}
            className="flex min-w-0 items-center gap-2.5"
            aria-label={`${clinic.name} — back to top`}
          >
            <SmileArchMark className="h-9 w-9 shrink-0 text-ink" />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate font-display text-[1.2rem] font-extrabold tracking-[-0.02em] text-ink sm:text-[1.3rem] md:text-[1.4rem]">
                {clinic.shortName}
              </span>
              <span className="mt-1.5 truncate text-[0.58rem] font-semibold tracking-[0.16em] text-ink-soft uppercase sm:text-[0.6rem] sm:tracking-[0.2em]">
                {clinic.area} · {clinic.city}
              </span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="text-[0.95rem] font-medium text-ink transition-colors duration-200 hover:text-ink-soft"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 md:gap-3">
            <a
              href={telHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.95rem] font-semibold text-ink transition-colors hover:text-ink-soft xl:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {clinic.phone.display}
            </a>
            <a
              href="#book"
              onClick={(e) => go(e, '#book')}
              className="btn btn-primary hidden sm:inline-flex"
            >
              Book appointment
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={telHref}
              aria-label={`Call ${clinic.name} at ${clinic.phone.display}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors hover:bg-ink hover:text-ground sm:hidden"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors hover:bg-ink hover:text-ground lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-ground px-5 pt-6 pb-8 lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {NAV.map((item, i) => (
                <li key={item.href} className="border-b border-line">
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="flex items-center justify-between py-4 font-display text-[1.9rem] font-bold leading-none tracking-[-0.02em] text-ink"
                  >
                    {item.label}
                    <ArrowUpRight className="h-6 w-6 text-tangerine" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a href={telHref} className="btn btn-dark h-13 w-full text-base">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {clinic.phone.display}
            </a>
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary h-13 w-full text-base"
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp us
            </a>
            <button
              type="button"
              onClick={() => closeMenu(true)}
              className="mt-1 self-center px-4 py-3 text-sm font-medium text-ink-soft"
            >
              Close menu
            </button>
          </div>
        </div>
      )}
    </>
  );
}
