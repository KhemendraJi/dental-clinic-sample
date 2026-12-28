import { Info } from 'lucide-react';
import { clinic } from '../data/clinic';

/** Honest demo notice. Shown only while clinic.demo.enabled is true. */
export function DemoBar() {
  return (
    <aside aria-label="Site notice" className="bg-pine-deep text-mint">
      <p className="wrap flex items-center justify-center gap-2 py-2 text-center text-[0.78rem] leading-snug">
        <Info className="h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
        <span>{clinic.demo.notice}</span>
      </p>
    </aside>
  );
}
