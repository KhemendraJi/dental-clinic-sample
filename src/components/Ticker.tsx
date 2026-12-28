import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { clinic } from '../data/clinic';
import { SmileArchMark } from './icons';

/**
 * Rolling strip of treatments. The animation only runs while the strip is on
 * screen (IntersectionObserver), so it costs nothing during page load or while
 * the visitor reads other sections. Pauses on hover, on button press, and for
 * reduced motion.
 */
export function Ticker() {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const items = [
    ...clinic.treatments.map((t) => t.name),
    `Since ${clinic.establishedYear}`,
    `Open 7 days · ${clinic.area}, ${clinic.city}`,
  ];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting);
      },
      { rootMargin: '0px', threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Treatments at a glance"
      className="on-dark border-y border-line-dark bg-pine text-mint"
    >
      <div className="flex items-center">
        <div className="marquee flex-1 py-4" data-paused={paused} data-running={inView && !paused}>
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {items.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex items-center gap-5 px-5 font-display text-[1.3rem] font-bold whitespace-nowrap md:text-[1.65rem]"
                  >
                    <span>{item}</span>
                    <SmileArchMark className="h-5 w-5 text-tangerine" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Resume scrolling treatments' : 'Pause scrolling treatments'}
          className="mr-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-mint/40 text-mint transition-colors hover:bg-mint hover:text-ink md:mr-6"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
