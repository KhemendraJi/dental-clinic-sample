/**
 * Tiny scroll helpers shared by components. Kept free of GSAP/Lenis imports so
 * the animation library can load in a separate chunk after first paint.
 * src/lib/motion.ts registers the real Lenis controller when it starts.
 */
interface ScrollController {
  scrollTo: (target: HTMLElement | number, options?: { offset?: number; duration?: number; force?: boolean }) => void;
  start: () => void;
  stop: () => void;
}

let controller: ScrollController | null = null;
let locked = false;

export function registerScrollController(next: ScrollController | null): void {
  controller = next;
  if (next && locked) next.stop();
}

export function isScrollLocked(): boolean {
  return locked;
}

/** Smooth-scroll to a section id, using Lenis when motion is allowed. */
export function scrollToSection(hash: string): void {
  const id = hash.replace('#', '');
  const el = document.getElementById(id);
  if (!el) return;
  if (controller) {
    // scroll-margin-top on [id] already offsets the sticky header, so no extra offset here.
    controller.start();
    controller.scrollTo(el, { offset: 0, duration: 1.1, force: true });
  } else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, '', `#${id}`);
  }
}

/** Lock or release page scroll (used while the mobile menu is open). */
export function setScrollLock(next: boolean): void {
  locked = next;
  document.documentElement.style.overflow = next ? 'hidden' : '';
  if (next) controller?.stop();
  else controller?.start();
}
