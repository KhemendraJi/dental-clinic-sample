import { registerScrollController } from './scroll';

/**
 * Motion, loaded on demand from App after the page has loaded (dynamic import),
 * so it stays off the critical path and out of the first-paint bundle.
 *
 *  - Hero intro + scroll settles: small Web Animations API tweens. Content is
 *    visible by default; the hidden start frame exists only while a tween runs.
 *  - Smooth wheel scrolling: Lenis, fine pointers only, loaded the first time a
 *    mouse or trackpad user scrolls. Touch devices keep native scrolling.
 *  - prefers-reduced-motion: nothing runs, nothing moves.
 *
 * Returns a cleanup function.
 */
const EASE = 'cubic-bezier(0.19, 1, 0.22, 1)';

function play(el: Element, frames: Keyframe[], options: KeyframeAnimationOptions): void {
  if (typeof el.animate !== 'function') return;
  el.animate(frames, options);
}

export function initMotion(): () => void {
  const cleanups: Array<() => void> = [];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return () => undefined;

  // Hero: one moment. Visual settles in, then the copy lines, in reading order.
  document.querySelectorAll<HTMLElement>('[data-hero-visual]').forEach((el) => {
    play(el, [{ opacity: 0, transform: 'translateY(28px) scale(0.985)' }, { opacity: 1, transform: 'none' }], {
      duration: 1000,
      easing: EASE,
      fill: 'backwards',
    });
  });
  document.querySelectorAll<HTMLElement>('[data-hero-intro] > *').forEach((el, i) => {
    play(el, [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], {
      duration: 800,
      delay: 80 + i * 70,
      easing: EASE,
      fill: 'backwards',
    });
  });

  // Section reveals: a small settle, created only when the element scrolls in.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          if (el.hasAttribute('data-reveal')) {
            play(el, [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], {
              duration: 800,
              easing: EASE,
              fill: 'backwards',
            });
          } else {
            Array.from(el.children).forEach((child, i) => {
              play(child, [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], {
                duration: 750,
                delay: i * 70,
                easing: EASE,
                fill: 'backwards',
              });
            });
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    document.querySelectorAll('[data-reveal], [data-reveal-group]').forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());
  }

  // Desktop-only smooth wheel scrolling. Loaded on the first wheel gesture.
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const onWheel = () => {
    window.removeEventListener('wheel', onWheel);
    if (!fine.matches || reduce.matches) return;
    import('lenis')
      .then(({ default: Lenis }) => {
        if (reduce.matches) return;
        const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
        registerScrollController(lenis);
        let raf = 0;
        const loop = (time: number) => {
          lenis.raf(time);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        cleanups.push(() => {
          cancelAnimationFrame(raf);
          registerScrollController(null);
          lenis.destroy();
        });
      })
      .catch(() => undefined);
  };
  window.addEventListener('wheel', onWheel, { passive: true });
  cleanups.push(() => window.removeEventListener('wheel', onWheel));

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
