import { useEffect } from 'react';
import { clinic } from './data/clinic';
import { Booking } from './components/Booking';
import { DemoBar } from './components/DemoBar';
import { Faq } from './components/Faq';
import { FinalCta } from './components/FinalCta';
import { FirstVisit } from './components/FirstVisit';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileBar } from './components/MobileBar';
import { Team } from './components/Team';
import { Ticker } from './components/Ticker';
import { Treatments } from './components/Treatments';
import { Visit } from './components/Visit';
import { WhyUs } from './components/WhyUs';

export default function App() {
  // Smooth scroll + reveals load after the page has loaded, in their own chunk.
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const start = () => {
      import('./lib/motion').then((m) => {
        if (!cancelled) cleanup = m.initMotion();
      });
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
    const schedule = () => {
      if (typeof w.requestIdleCallback === 'function') {
        w.requestIdleCallback(start, { timeout: 1500 });
      } else {
        window.setTimeout(start, 300);
      }
    };
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', schedule);
      cleanup?.();
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      {clinic.demo.enabled && <DemoBar />}
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ticker />
        <Treatments />
        <WhyUs />
        <Team />
        <FirstVisit />
        <Visit />
        <Booking />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
