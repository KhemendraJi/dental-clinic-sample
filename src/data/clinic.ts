/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CLINIC DATA — the single place to re-brand this site for a real clinic.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every clinic-specific value on the page, in the <head> SEO tags, the
 *  structured data (JSON-LD), robots.txt and sitemap.xml comes from this file.
 *
 *  ALL VALUES BELOW ARE PLACEHOLDERS FOR A DEMO. They describe a fictional
 *  clinic ("Lake City Dental Studio"). Replace every field with details the
 *  real clinic has confirmed and approved before you show the site as theirs.
 *  See README.md → "Swapping in a new clinic".
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type IconKey =
  | 'root-canal'
  | 'braces'
  | 'implant'
  | 'whitening'
  | 'kids'
  | 'denture'
  | 'gum'
  | 'filling';

export interface Treatment {
  id: string;
  name: string;
  /** Plain-language line shown on the card. Keep it factual, no promises. */
  description: string;
  icon: IconKey;
  /** Demo starting price in INR, e.g. "₹3,500". Remove if the clinic does not publish prices. */
  priceFrom?: string;
  /** What the starting price covers, so the number is not misleading. */
  priceCovers?: string;
  /** Typical visit count or duration. Avoid outcome promises. */
  duration?: string;
  /** The featured card spans two columns on desktop. */
  featured?: boolean;
}

export interface Doctor {
  name: string;
  initials: string;
  role: string;
  qualifications: string;
  /** Demo registration number. Replace with the real state council number. */
  registration?: string;
  experience: string;
  focus: string[];
  languages: string;
  note?: string;
}

export interface ScheduleRow {
  id: string;
  /** Text shown in the timings table. */
  label: string;
  /** Days as JavaScript getDay() numbers: 0 = Sunday … 6 = Saturday. */
  days: number[];
  /** 24-hour IST times, "HH:MM". */
  opens: string;
  closes: string;
}

export const clinic = {
  /* ── Demo switch ────────────────────────────────────────────────────────── */
  demo: {
    // Keep true for a sample/demo. The site then shows an honest demo notice.
    // Set to false only when the clinic has approved the content as its own.
    enabled: true,
    notice: 'Sample website for demonstration. Clinic details, names and fees are example data.',
  },

  /* ── Identity ───────────────────────────────────────────────────────────── */
  name: 'Lake City Dental Studio',
  shortName: 'Lake City Dental',
  legalName: 'Lake City Dental Studio',
  establishedYear: 2012,
  /** Used for <title>, Open Graph and schema. Keep it under ~60 characters. */
  metaTitle: 'Dentist in Arera Colony, Bhopal | Lake City Dental Studio',
  metaDescription:
    'Dentist in Arera Colony, Bhopal for root canals, braces, dental implants, teeth whitening and kids dentistry. Clear plans, written costs. Call or WhatsApp to book.',
  /** Live domain, no trailing slash. PLACEHOLDER — set the real domain before launch. */
  siteUrl: 'https://www.lakecitydental.in',
  /** Public e-mail. PLACEHOLDER. */
  email: 'hello@lakecitydental.in',

  /* ── Location ───────────────────────────────────────────────────────────── */
  area: 'Arera Colony',
  city: 'Bhopal',
  state: 'Madhya Pradesh',
  pincode: '462016',
  country: 'IN',
  address: {
    line1: 'Plot 12, Bittan Market Road',
    line2: 'Arera Colony',
    landmark: 'Near Bittan Market, opposite the main bus stop',
    full: 'Plot 12, Bittan Market Road, Arera Colony, Bhopal, Madhya Pradesh 462016',
  },
  /** Approximate map coordinates for Arera Colony, Bhopal. PLACEHOLDER. */
  geo: { lat: 23.2297, lng: 77.4317 },
  /** Google Maps embed URL that works without an API key. */
  maps: {
    embed:
      'https://www.google.com/maps?q=Bittan%20Market%2C%20Arera%20Colony%2C%20Bhopal%2C%20Madhya%20Pradesh%20462016&z=15&output=embed',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Bittan%20Market%2C%20Arera%20Colony%2C%20Bhopal%2C%20Madhya%20Pradesh%20462016',
  },
  parkingNote: 'Two-wheeler parking is available in front of the clinic. Cars can park along the service lane.',

  /* ── Contact ────────────────────────────────────────────────────────────── */
  phone: {
    display: '+91 755 400 1234', // shown on the page
    tel: '+917554001234', // used in tel: links (country code + number, no spaces)
  },
  whatsapp: {
    display: '+91 98765 43210', // shown on the page
    number: '919876543210', // wa.me number: country code + number, digits only
  },
  /** Pre-filled WhatsApp messages. {clinic} and {treatment} are filled in automatically. */
  messages: {
    general: 'Hello {clinic}, I found your website and would like to book a dental appointment.',
    treatment: 'Hello {clinic}, I would like to book an appointment for {treatment}.',
    bookingIntro: 'Hello {clinic}, I would like to book an appointment.',
    callbackNote: 'Please call or message me back to confirm the slot.',
  },

  /* ── Timings (24-hour IST) ──────────────────────────────────────────────── */
  schedule: [
    { id: 'mon-sat', label: 'Monday – Saturday', days: [1, 2, 3, 4, 5, 6], opens: '10:00', closes: '20:30' },
    { id: 'sun', label: 'Sunday', days: [0], opens: '10:00', closes: '13:00' },
  ] as ScheduleRow[],
  timingsNote: 'Lunch-hour timings can change on busy days. Call before you travel.',

  /* ── Hero copy ──────────────────────────────────────────────────────────── */
  hero: {
    eyebrow: 'Dentist in Arera Colony, Bhopal',
    /** The headline is split around the highlighted word: before + <em>highlight</em> + after */
    headlineBefore: 'A dental visit that feels',
    headlineHighlight: 'lighter.',
    headlineAfter: '',
    subhead:
      'Root canals, braces, dental implants and everyday check-ups for families across Bhopal. You get a clear plan, the cost in writing, and a dentist who does not rush.',
    primaryCta: 'Book appointment',
    callCta: 'Call now',
    whatsappCta: 'WhatsApp us',
    points: [
      'Same-day slots kept for tooth pain',
      'Written cost before treatment starts',
      'Open 7 days a week in Arera Colony',
    ],
    heroPointsNote: 'Same-day slots depend on the day’s schedule. Call to check availability.',
  },

  /* ── Trust strip under the hero ─────────────────────────────────────────── */
  facts: [
    { value: 'Since 2012', label: 'Caring for Bhopal families' },
    { value: '7 days', label: 'Open every day of the week' },
    { value: '2 dentists', label: 'General, implants and orthodontics' },
    { value: 'Hindi & English', label: 'We explain in the language you prefer' },
  ],

  /* ── Treatments ─────────────────────────────────────────────────────────── */
  priceDisclaimer:
    'Indicative demo fees. Your exact cost is confirmed in writing after the check-up. Treatment is advised only when it is needed.',
  treatments: [
    {
      id: 'root-canal',
      name: 'Root Canal Treatment',
      description:
        'A deep cavity or infected tooth does not always mean removal. We clean and seal the inside of the tooth, then protect it with a crown so you can chew comfortably again.',
      icon: 'root-canal',
      priceFrom: '₹3,500',
      priceCovers: 'single-tooth root canal; crown priced separately',
      duration: '1–2 visits · 45–90 min each',
      featured: true,
    },
    {
      id: 'braces-aligners',
      name: 'Braces & Clear Aligners',
      description:
        'Metal, ceramic or nearly invisible aligners to straighten crowded or gapped teeth. We show you the expected movement before you commit.',
      icon: 'braces',
      priceFrom: '₹25,000',
      priceCovers: 'metal braces; aligners and ceramic braces cost more',
      duration: '12–24 months, monthly reviews',
    },
    {
      id: 'implants',
      name: 'Dental Implants',
      description:
        'A fixed replacement for a missing tooth. A titanium root is placed in the jaw and topped with a crown that matches the teeth beside it.',
      icon: 'implant',
      priceFrom: '₹28,000',
      priceCovers: 'implant fixture only; crown and bone graft, if needed, are extra',
      duration: '3–6 months including healing',
    },
    {
      id: 'whitening',
      name: 'Teeth Whitening & Smile Design',
      description:
        'In-clinic whitening for tea, coffee and tobacco stains, plus veneers and bonding when reshaping is needed. We check your gums and enamel first.',
      icon: 'whitening',
      priceFrom: '₹6,000',
      priceCovers: 'one in-clinic whitening sitting; veneers are quoted per tooth',
      duration: '1 visit · about 60 min',
    },
    {
      id: 'kids',
      name: 'Kids Dentistry',
      description:
        'Gentle check-ups, fluoride varnish, sealants and fillings for children. We go at your child’s pace and a parent stays in the room.',
      icon: 'kids',
      priceFrom: '₹500',
      priceCovers: 'check-up; fluoride, sealants and fillings are extra',
      duration: '20–40 min per visit',
    },
    {
      id: 'dentures',
      name: 'Crowns, Bridges & Dentures',
      description:
        'Caps for weak or root-treated teeth, bridges for gaps, and full or partial dentures when several teeth are missing. Shade-matched to your smile.',
      icon: 'denture',
      priceFrom: '₹4,500',
      priceCovers: 'metal-ceramic crown; bridges and dentures quoted after examination',
      duration: '2–4 visits · about 1 week',
    },
    {
      id: 'gum-care',
      name: 'Scaling & Gum Care',
      description:
        'Ultrasonic cleaning to remove tartar, treat bleeding gums and freshen breath, followed by polishing. Advice on brushing and flossing that fits your routine.',
      icon: 'gum',
      priceFrom: '₹900',
      priceCovers: 'full-mouth scaling and polishing',
      duration: '1 visit · 30–45 min',
    },
    {
      id: 'fillings',
      name: 'Fillings & Wisdom Tooth Removal',
      description:
        'Tooth-coloured composite fillings for cavities and safe removal of painful or impacted wisdom teeth under local anaesthesia.',
      icon: 'filling',
      priceFrom: '₹800',
      priceCovers: 'one tooth-coloured filling; extraction quoted after X-ray',
      duration: '30–60 min per sitting',
    },
  ] as Treatment[],

  /* ── Why choose us ──────────────────────────────────────────────────────── */
  whyUs: {
    title: 'Care that is calm, clear and on time.',
    intro:
      'Most people who come to us have put off a dental visit for months. We work the other way: explain first, show the cost, then treat only what you agree to.',
    points: [
      {
        title: 'One dentist follows your case',
        description:
          'Your dentist plans your treatment and reviews it at every visit. You do not repeat your story to a new face each time.',
      },
      {
        title: 'The cost is agreed before we start',
        description:
          'After the check-up you get a written plan with options, cost and number of visits. Nothing is added without telling you first.',
      },
      {
        title: 'Numbing first, then work',
        description:
          'We use local anaesthesia before uncomfortable procedures, explain each step as we go and schedule enough time for nervous patients.',
      },
      {
        title: 'Sterile tools, opened in front of you',
        description:
          'Instruments are cleaned and autoclave-sterilised in sealed pouches. Needles and gloves are single-use, every time.',
      },
    ],
  },

  /* ── Team ───────────────────────────────────────────────────────────────── */
  team: {
    title: 'You will know exactly who is treating you.',
    intro:
      'A small team, so your records and your dentist stay in one place. Both dentists speak English and Hindi.',
    doctors: [
      {
        name: 'Dr. Ananya Mehrotra',
        initials: 'AM',
        role: 'Founder & Chief Dental Surgeon',
        qualifications: 'BDS, MDS (Prosthodontics & Implantology)',
        registration: 'MP State Dental Council Reg. No. 12345 (demo)',
        experience: 'Into her 14th year of practice',
        focus: ['Dental implants', 'Crowns, bridges & dentures', 'Root canal treatment', 'Smile makeovers'],
        languages: 'English, Hindi',
      },
      {
        name: 'Dr. Kabir Sethi',
        initials: 'KS',
        role: 'Consulting Orthodontist',
        qualifications: 'BDS, MDS (Orthodontics)',
        registration: 'MP State Dental Council Reg. No. 23456 (demo)',
        experience: '10 years in braces and aligners',
        focus: ['Metal & ceramic braces', 'Clear aligners', 'Early orthodontic checks for children'],
        languages: 'English, Hindi',
        note: 'Available on Tuesday, Thursday and Saturday evenings.',
      },
    ] as Doctor[],
    photoNote: 'Team and clinic photographs will be added here when the clinic shares approved pictures.',
  },

  /* ── First visit ────────────────────────────────────────────────────────── */
  firstVisit: {
    title: 'Your first visit, in four simple steps.',
    intro: 'A first check-up usually takes about 30 minutes. Here is what happens, so nothing feels sudden.',
    steps: [
      {
        title: 'Call or message us',
        description:
          'Share your name, the problem and a time that suits you. The front desk replies during clinic hours and confirms your slot.',
        meta: '5 minutes',
      },
      {
        title: 'Check-up and X-ray',
        description:
          'The dentist listens, examines your teeth and gums, and takes a digital X-ray only if it is needed to see the cause.',
        meta: 'At the clinic · about 30 min',
      },
      {
        title: 'Your plan, in writing',
        description:
          'You leave with options, the cost of each and how many visits it will take. Take your time to decide.',
        meta: 'Before any treatment',
      },
      {
        title: 'Start when you are ready',
        description:
          'Pick a slot that fits your week. Scaling, fillings and most simple procedures begin on the same or next visit.',
        meta: 'Same day or later',
      },
    ],
  },

  /* ── Booking form (opens WhatsApp; stores nothing) ──────────────────────── */
  booking: {
    title: 'Tell us what you need. We will find a slot.',
    intro:
      'Fill the short form and tap “Send on WhatsApp”. Your message opens in WhatsApp, ready to send from your own number. Nothing is saved on this website.',
    preferredTimes: ['Morning (10 AM – 1 PM)', 'Afternoon (1 PM – 4 PM)', 'Evening (4 PM – 8:30 PM)', 'Any time suits me'],
    privacyNote:
      'This form does not store or send your details to any server. It only prepares a WhatsApp message on your device. Please do not share medical reports or sensitive details in the message.',
    successNote:
      'WhatsApp should now open in a new tab with your message ready. Tap send there to complete your request. If it did not open, use the button below.',
  },

  /* ── FAQ ────────────────────────────────────────────────────────────────── */
  faqs: [
    {
      q: 'I have severe tooth pain. Can I be seen today?',
      a: 'Call us first thing in the morning or send a WhatsApp message. We keep a few slots free each day for urgent dental pain. The front desk will tell you the earliest time available on that day.',
    },
    {
      q: 'How much does a root canal cost in Bhopal?',
      a: 'As per this demo fee list, a root canal on a single tooth starts at ₹3,500. A crown is often needed afterwards and is priced separately. After examining you and seeing the X-ray, we give the exact cost in writing.',
    },
    {
      q: 'Will a root canal hurt?',
      a: 'We numb the tooth and the area around it before starting, so most patients feel little during the procedure. Mild tenderness for a day or two afterwards is common and usually settles with simple pain relief. Tell us if you are anxious, and we will go slowly.',
    },
    {
      q: 'Do you offer braces and clear aligners?',
      a: 'Yes. Metal braces, ceramic braces and clear aligners are all available. Our orthodontist reviews your case on Tuesday, Thursday and Saturday evenings and explains which option suits your teeth and budget.',
    },
    {
      q: 'Do you treat children?',
      a: 'Yes. Children from about two to three years of age can be seen for check-ups, fluoride application, sealants and treatment of early cavities. A parent or guardian stays with the child during the visit.',
    },
    {
      q: 'Can I pay for braces or implants in instalments?',
      a: 'For larger treatment plans such as braces and implants, the front desk can usually arrange monthly instalments. Ask us for the current options before you begin; the plan and the schedule are put in writing.',
    },
    {
      q: 'Where is the clinic and where do I park?',
      a: 'The clinic is at Bittan Market Road, Arera Colony, Bhopal 462016. Two-wheeler parking is available in front, and cars can use the service lane beside the market.',
    },
    {
      q: 'How do I book an appointment?',
      a: 'Tap “Call now” to speak to the front desk, tap “WhatsApp” to message us, or fill the short form on this page. The form opens WhatsApp with your message ready to send; it does not store your details.',
    },
  ],

  /* ── Footer & misc ──────────────────────────────────────────────────────── */
  closing: {
    title: 'Tooth pain will not wait. Neither should you.',
    text: 'Call the clinic or send a WhatsApp message now. If we are closed, leave your name and the problem, and we will reply when we open.',
  },
  footerNote:
    'This is a sample website built to show how a dental clinic website could look. It is not the official website of any real clinic. Names, fees, registration numbers and addresses are examples.',
  copyright: `© ${new Date().getFullYear()} Lake City Dental Studio (demo). All rights reserved.`,
};

export type Clinic = typeof clinic;
