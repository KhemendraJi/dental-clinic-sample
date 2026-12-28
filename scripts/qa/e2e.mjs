// QA helper: functional, link, keyboard and axe accessibility checks.
// Usage: PW_DIR=/path/to/playwright-node-modules node scripts/qa/e2e.mjs
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(process.env.PW_DIR ? path.join(process.env.PW_DIR, 'package.json') : import.meta.url);
const pw = require('playwright');
const SITE_URL = process.env.SITE_URL || 'http://127.0.0.1:3000/';
const only = process.env.BROWSER || 'chromium';
const browser = await pw[only].launch();
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
};

// ── 1. Desktop: content, links, headings, images ───────────────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(SITE_URL, { waitUntil: 'load' });
  await page.waitForTimeout(900);

  const data = await page.evaluate(() => {
    const links = [...document.querySelectorAll('a[href]')].map((a) => ({
      href: a.getAttribute('href'),
      abs: a.href,
      target: a.target,
      rel: a.rel,
      text: (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 60),
    }));
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => ({
      level: Number(h.tagName[1]),
      text: h.innerText.trim().slice(0, 50),
    }));
    const images = [...document.querySelectorAll('img')].map((i) => ({
      src: i.getAttribute('src'),
      alt: i.getAttribute('alt'),
      w: i.naturalWidth,
      loading: i.getAttribute('loading'),
      fetchpriority: i.getAttribute('fetchpriority'),
    }));
    const anchors = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href'));
    const missingTargets = anchors.filter((h) => h !== '#' && !document.querySelector(h));
    const phoneLinks = [...document.querySelectorAll('a[href^="tel:"]')].map((a) => a.getAttribute('href'));
    const waLinks = [...document.querySelectorAll('a[href*="wa.me"]')].map((a) => ({
      href: a.getAttribute('href'),
      target: a.target,
      rel: a.rel,
    }));
    const sections = [...document.querySelectorAll('main > section, main > div')].length;
    return { links, headings, images, missingTargets, phoneLinks, waLinks, sections };
  });

  // headings: one h1, no skipped levels
  const h1s = data.headings.filter((h) => h.level === 1);
  check('Exactly one h1', h1s.length === 1, `found ${h1s.length}`);
  let skipped = null;
  let prev = 0;
  for (const h of data.headings) {
    if (prev && h.level > prev + 1) skipped = `${prev}→${h.level} at "${h.text}"`;
    prev = h.level;
  }
  check('Heading levels do not skip', !skipped, skipped || `${data.headings.length} headings in order`);

  // anchor targets
  check('All in-page anchors resolve', data.missingTargets.length === 0, data.missingTargets.join(', '));

  // phone links
  const badPhone = data.phoneLinks.filter((h) => !/^tel:\+91\d{10}$/.test(h));
  check('All tel: links use +91 format', data.phoneLinks.length >= 5 && badPhone.length === 0, `${data.phoneLinks.length} links, unique: ${[...new Set(data.phoneLinks)].join(' ')}`);

  // whatsapp links
  const badWa = data.waLinks.filter((l) => {
    const u = new URL(l.href.replace(/&amp;/g, '&'));
    return u.hostname !== 'wa.me' || !/^91\d{10}$/.test(u.pathname.slice(1)) || !u.searchParams.get('text');
  });
  check('All WhatsApp links: wa.me, 91XXXXXXXXXX, pre-filled text', data.waLinks.length >= 8 && badWa.length === 0, `${data.waLinks.length} links`);
  const waTargets = data.waLinks.filter((l) => l.target !== '_blank' || !l.rel.includes('noopener'));
  check('WhatsApp links open safely in a new tab', waTargets.length === 0);

  // external links sanity
  const externals = data.links.filter((l) => /^https?:/.test(l.abs) && !l.abs.startsWith(new URL(SITE_URL).origin));
  const otherExternals = externals.filter((l) => !l.abs.includes('wa.me') && !l.abs.includes('google.com/maps'));
  check('Only expected external hosts (wa.me, Google Maps)', otherExternals.length === 0, otherExternals.map((l) => l.abs).join(' '));
  const brokenTargets = externals.filter((l) => l.target === '_blank' && !l.rel.includes('noopener'));
  check('External links use rel=noopener', brokenTargets.length === 0);

  // images
  const brokenImgs = data.images.filter((i) => i.w === 0);
  check('All images load', brokenImgs.length === 0, data.images.map((i) => `${i.src} (${i.w}px, alt ${i.alt ? 'ok' : 'MISSING'})`).join('; '));
  check('Images have alt text and dimensions info', data.images.every((i) => typeof i.alt === 'string' && i.alt.length > 0));

  // placeholders / lorem leftovers in visible text
  const bodyText = await page.locator('body').innerText();
  const leftovers = ['lorem', 'ipsum', 'todo', 'example.com', 'undefined', 'NaN', '[object'].filter((w) => bodyText.toLowerCase().includes(w));
  check('No lorem / TODO / example.com in visible text', leftovers.length === 0, leftovers.join(', '));

  // FAQ accordion
  const faqCount = await page.locator('details.faq').count();
  const firstOpen = await page.locator('details.faq').first().evaluate((d) => d.open);
  await page.locator('details.faq summary').nth(1).click();
  await page.waitForTimeout(150);
  const secondOpen = await page.locator('details.faq').nth(1).evaluate((d) => d.open);
  check('FAQ accordion opens on click', faqCount >= 6 && firstOpen && secondOpen, `${faqCount} questions`);

  // ticker pause
  const pauseBtn = page.locator('button[aria-label*="scrolling treatments"]');
  await pauseBtn.scrollIntoViewIfNeeded();
  await pauseBtn.click();
  const paused = await page.locator('.marquee').getAttribute('data-paused');
  check('Ticker pause control works', paused === 'true' && (await pauseBtn.getAttribute('aria-pressed')) === 'true');
  await pauseBtn.click();

  // form: empty submit → errors
  await page.locator('#book').scrollIntoViewIfNeeded();
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(200);
  const errState = await page.evaluate(() => ({
    alert: document.querySelector('[role="alert"]')?.innerText.trim(),
    nameErr: document.querySelector('#bk-name-error')?.innerText.trim(),
    phoneErr: document.querySelector('#bk-phone-error')?.innerText.trim(),
    nameInvalid: document.querySelector('#bk-name')?.getAttribute('aria-invalid'),
    focused: document.activeElement?.id,
    describedBy: document.querySelector('#bk-name')?.getAttribute('aria-describedby'),
  }));
  check('Empty form shows errors next to fields and announces them', Boolean(errState.alert && errState.nameErr && errState.phoneErr && errState.nameInvalid === 'true'), JSON.stringify(errState));
  check('Focus moves to first invalid field', errState.focused === 'bk-name', errState.focused);

  // bad phone
  await page.fill('#bk-name', 'Priya Sharma');
  await page.fill('#bk-phone', '12345');
  await page.locator('button[type="submit"]').click();
  await page.waitForTimeout(150);
  const badPhoneErr = await page.locator('#bk-phone-error').innerText().catch(() => '');
  check('Invalid phone number is rejected', badPhoneErr.includes('10-digit mobile'), badPhoneErr.trim());

  // honeypot: filled → silently nothing happens
  await page.fill('#bk-company', 'bot');
  await page.fill('#bk-phone', '98765 43210');
  const popupPromise1 = page.waitForEvent('popup', { timeout: 1500 }).catch(() => null);
  await page.locator('button[type="submit"]').click();
  const popup1 = await popupPromise1;
  const resultAfterHoneypot = await page.locator('#book [aria-live="polite"]').innerText();
  check('Honeypot blocks bots silently', popup1 === null && resultAfterHoneypot.trim() === '');
  await page.fill('#bk-company', '');

  // valid submit opens WhatsApp with the right message
  await page.selectOption('#bk-treatment', { label: 'Root Canal Treatment' });
  await page.selectOption('#bk-time', { index: 2 });
  await page.fill('#bk-note', 'Pain in lower left tooth');
  const popupPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
  await page.locator('button[type="submit"]').click();
  const popup = await popupPromise;
  let waUrl = '';
  if (popup) {
    waUrl = popup.url();
    await popup.close().catch(() => {});
  }
  const successText = await page.locator('#book [aria-live="polite"]').innerText();
  const msg = waUrl ? new URL(waUrl).searchParams.get('text') || '' : '';
  const popupOk = /^https:\/\/wa\.me\/919876543210\?text=/.test(waUrl) || /^https:\/\/api\.whatsapp\.com\/send\/\?phone=919876543210/.test(waUrl);
  check('Valid form opens WhatsApp with the clinic number in a new tab', popupOk, waUrl.slice(0, 80));
  check('WhatsApp message carries name, phone, treatment, time, note', ['Priya Sharma', '98765 43210', 'Root Canal Treatment', 'Evening', 'Pain in lower left tooth'].every((s) => msg.includes(s)), msg.replace(/\n/g, ' | '));
  check('Success panel explains next step and offers fallback', successText.includes('WhatsApp') && successText.includes('Open WhatsApp again') && successText.includes('Call instead'), successText.replace(/\s+/g, ' ').slice(0, 120));

  // no storage / network posts
  const storage = await page.evaluate(() => ({ ls: localStorage.length, ss: sessionStorage.length, cookies: document.cookie }));
  check('Form stores nothing (no localStorage, sessionStorage, cookies)', storage.ls === 0 && storage.ss === 0 && storage.cookies === '', JSON.stringify(storage));

  check('No console or page errors on desktop', errors.length === 0, errors.slice(0, 3).join(' | '));

  // axe scan
  let axe;
  try {
    axe = require('axe-core');
  } catch {
    axe = null;
  }
  if (axe) {
    await page.addScriptTag({ content: axe.source });
    const scan = await page.evaluate(async () => await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
    const serious = scan.violations.filter((v) => ['serious', 'critical', 'moderate'].includes(v.impact));
    check('axe-core WCAG 2.2 AA scan (desktop)', serious.length === 0, serious.map((v) => `${v.id}(${v.impact}) x${v.nodes.length}: ${v.nodes[0]?.target?.join(' ')}`).join(' ; ') || `0 violations, ${scan.passes.length} rule groups pass`);
  } else {
    check('axe-core scan', false, 'axe-core not installed');
  }
  await ctx.close();
}

// ── 2. Mobile: menu, sticky bar, overflow ──────────────────────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: only !== 'firefox' });
  const page = await ctx.newPage();
  await page.goto(SITE_URL, { waitUntil: 'load' });
  await page.waitForTimeout(800);

  const bar = await page.locator('nav[aria-label="Quick contact"]').boundingBox();
  check('Mobile sticky bar is visible at the bottom', bar && bar.y + bar.height > 800 && bar.height >= 56, JSON.stringify(bar));
  const heroCta = await page.locator('#top a[href="#book"]').first().boundingBox();
  check('Primary CTA visible on first mobile screen', heroCta && heroCta.y < 844, JSON.stringify(heroCta));

  // open menu
  const menuBtn = page.locator('button[aria-controls="mobile-menu"]');
  await menuBtn.click();
  await page.waitForTimeout(200);
  const opened = await page.evaluate(() => ({
    expanded: document.querySelector('button[aria-controls="mobile-menu"]')?.getAttribute('aria-expanded'),
    dialog: Boolean(document.querySelector('#mobile-menu')),
    focused: document.activeElement?.textContent?.trim().slice(0, 20),
    overflow: document.documentElement.style.overflow,
  }));
  check('Mobile menu opens, sets aria-expanded, moves focus', opened.expanded === 'true' && opened.dialog && opened.focused === 'Treatments' && opened.overflow === 'hidden', JSON.stringify(opened));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  const closed = await page.evaluate(() => ({
    dialog: Boolean(document.querySelector('#mobile-menu')),
    focusedLabel: document.activeElement?.getAttribute('aria-label'),
    overflow: document.documentElement.style.overflow,
  }));
  check('Escape closes menu and returns focus to button', !closed.dialog && closed.focusedLabel === 'Open menu' && closed.overflow === '', JSON.stringify(closed));

  // menu link navigates and closes
  await menuBtn.click();
  await page.waitForTimeout(150);
  await page.locator('#mobile-menu a[href="#faq"]').click();
  await page.waitForTimeout(2200);
  const afterNav = await page.evaluate(() => ({
    dialog: Boolean(document.querySelector('#mobile-menu')),
    hash: location.hash,
    faqTop: Math.round(document.querySelector('#faq').getBoundingClientRect().top),
  }));
  check('Menu link scrolls to section and closes the menu', !afterNav.dialog && afterNav.hash === '#faq' && afterNav.faqTop < 140 && afterNav.faqTop > -60, JSON.stringify(afterNav));

  // mobile axe
  let axe;
  try {
    axe = require('axe-core');
  } catch {
    axe = null;
  }
  if (axe) {
    await page.addScriptTag({ content: axe.source });
    const scan = await page.evaluate(async () => await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] }));
    const serious = scan.violations.filter((v) => ['serious', 'critical', 'moderate'].includes(v.impact));
    check('axe-core WCAG 2.2 AA scan (mobile, menu closed)', serious.length === 0, serious.map((v) => `${v.id}(${v.impact}) x${v.nodes.length}`).join(' ; ') || `0 violations`);
  }
  await ctx.close();
}

// ── 3. Keyboard: skip link + tab order, reduced motion ─────────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(SITE_URL, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  await page.keyboard.press('Tab');
  await page.waitForTimeout(300);
  const skip = await page.evaluate(() => {
    const a = document.activeElement;
    const r = a.getBoundingClientRect();
    return { text: a.textContent.trim(), href: a.getAttribute('href'), top: Math.round(r.top), visible: r.top >= 0 && r.bottom > 0 };
  });
  check('First Tab lands on a visible skip link', skip.text === 'Skip to main content' && skip.visible, JSON.stringify(skip));

  const rm = await page.evaluate(() => {
    const track = document.querySelector('.marquee-track');
    const hidden = [...document.querySelectorAll('main [data-reveal], main [data-reveal-group], [data-hero-intro] > *')].filter((el) => {
      const cs = getComputedStyle(el);
      return cs.opacity === '0' || cs.visibility === 'hidden';
    }).length;
    return { marqueeAnimation: getComputedStyle(track).animationName, hiddenRevealEls: hidden, lenisClass: document.documentElement.className };
  });
  check('Reduced motion: marquee static, no Lenis, nothing hidden', rm.marqueeAnimation === 'none' && rm.hiddenRevealEls === 0 && !rm.lenisClass.includes('lenis'), JSON.stringify(rm));

  // normal motion sanity: reveal elements become visible after scrolling
  await ctx.close();
}
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(SITE_URL, { waitUntil: 'load' });
  await page.waitForTimeout(700);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.45));
  await page.waitForTimeout(1600);
  // First wheel gesture loads Lenis on desktop (fine pointer), then it smooth-scrolls.
  await page.mouse.move(640, 400);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(500);
  await page.mouse.wheel(0, 1800);
  await page.waitForTimeout(2500);
  const motion = await page.evaluate(() => ({
    hidden: [...document.querySelectorAll('[data-reveal]')].filter((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.top < innerHeight && r.bottom > 0 && (Number(cs.opacity) < 0.9);
    }).length,
    lenis: document.documentElement.classList.contains('lenis'),
    scrollY: Math.round(window.scrollY),
    trackAnim: getComputedStyle(document.querySelector('.marquee-track')).animationName,
  }));
  await page.waitForTimeout(900);
  const settled = await page.evaluate(() => ({
    hidden: [...document.querySelectorAll('[data-reveal]')].filter((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.top < innerHeight && r.bottom > 0 && (Number(cs.opacity) < 0.9);
    }).length,
  }));
  check('Normal motion: Lenis loads on first wheel, ticker runs, in-view reveals visible', motion.lenis && motion.scrollY > 50 && motion.trackAnim === 'marquee' && settled.hidden === 0, JSON.stringify({ ...motion, settled }));
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed on ${only}`);
if (failed.length) process.exitCode = 1;
