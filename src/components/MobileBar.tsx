import { CalendarPlus, Phone } from 'lucide-react';
import { clinic } from '../data/clinic';
import { telHref, waGeneral } from '../lib/links';
import { scrollToSection } from '../lib/scroll';
import { WhatsAppIcon } from './icons';

/** Sticky call / WhatsApp / book bar for phones and small tablets. */
export function MobileBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ground/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <li>
          <a href={telHref} className="btn btn-dark h-12 w-full px-3 text-[0.9rem]">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call now
          </a>
        </li>
        <li>
          <a
            href={waGeneral}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary h-12 w-full px-3 text-[0.9rem]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <button
            type="button"
            onClick={() => scrollToSection('#book')}
            className="btn btn-outline h-12 w-full px-3 text-[0.9rem]"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            Book
          </button>
        </li>
      </ul>
      <span className="sr-only">Call {clinic.phone.display} or message {clinic.whatsapp.display} on WhatsApp.</span>
    </nav>
  );
}
