import { clinic } from '../data/clinic';

/** Replace {tokens} in a message template from clinic.ts. */
export function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');
}

export const telHref = `tel:${clinic.phone.tel}`;

/** Build a wa.me link with a pre-filled message. Works on phones and WhatsApp Web. */
export function waHref(message: string): string {
  return `https://wa.me/${clinic.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const waGeneral = waHref(fill(clinic.messages.general, { clinic: clinic.name }));

export function waForTreatment(treatmentName: string): string {
  return waHref(fill(clinic.messages.treatment, { clinic: clinic.name, treatment: treatmentName }));
}

export const directionsHref = clinic.maps.directions;

/** Human-friendly "10:00" → "10:00 AM" for headings and messages (IST wall clock). */
export function time12h(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** Today's weekday in India Standard Time (0 = Sunday … 6 = Saturday). */
export function getIstDay(): number {
  const short = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short' }).format(new Date());
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(short);
}

export interface ClinicStatus {
  open: boolean;
  /** e.g. "Open now · Closes 8:30 PM" or "Closed now · Opens tomorrow at 10 AM" */
  label: string;
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/**
 * Works out "open now" from the schedule in clinic.ts, always using India
 * Standard Time so a visitor in another time zone sees the clinic's real status.
 */
export function getClinicStatus(): ClinicStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const weekdayShort = get('weekday');
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const today = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(weekdayShort);

  const toMin = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };

  for (const row of clinic.schedule) {
    if (row.days.includes(today) && minutes >= toMin(row.opens) && minutes < toMin(row.closes)) {
      return { open: true, label: `Open now · Closes ${time12h(row.closes)}` };
    }
  }

  // Closed: find the next opening within the coming week.
  for (let offset = 0; offset <= 7; offset++) {
    const day = (today + offset + 7) % 7;
    const row = clinic.schedule.find((r) => r.days.includes(day));
    if (row) {
      const openMin = toMin(row.opens);
      if (offset === 0 && minutes >= openMin) continue; // opening time already passed today
      const when = offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : DAY_NAMES[day];
      return { open: false, label: `Closed now · Opens ${when} at ${time12h(row.opens)}` };
    }
  }
  return { open: false, label: 'Closed now' };
}
