/**
 * Builds every SEO artefact from src/data/clinic.ts:
 * <head> meta tags, Dentist JSON-LD, robots.txt and sitemap.xml.
 * Used by vite.config.ts at build time, so a clinic swap needs no HTML edits.
 */
import type { Clinic } from './clinic';

/** "10:00" → "10:00 AM" (IST wall-clock time, no timezone conversion). */
function to12h(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${suffix}`;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function structuredData(c: Clinic) {
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${c.siteUrl}/#clinic`,
    name: c.name,
    description: c.metaDescription,
    url: c.siteUrl,
    telephone: c.phone.tel,
    email: c.email,
    image: `${c.siteUrl}/og-image.jpg`,
    logo: `${c.siteUrl}/apple-touch-icon.png`,
    priceRange: '₹₹',
    medicalSpecialty: 'Dentistry',
    currenciesAccepted: 'INR',
    foundingDate: String(c.establishedYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${c.address.line1}, ${c.address.line2}`,
      addressLocality: c.city,
      addressRegion: c.state,
      postalCode: c.pincode,
      addressCountry: c.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: c.geo.lat, longitude: c.geo.lng },
    areaServed: c.city,
    openingHoursSpecification: c.schedule.map((row) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: row.days.map((d) => dayNames[d]),
      opens: row.opens,
      closes: row.closes,
    })),
    availableService: c.treatments.map((t) => ({ '@type': 'MedicalProcedure', name: t.name })),
    founder: c.team.doctors.map((d) => ({
      '@type': 'Person',
      name: d.name,
      jobTitle: d.role,
      description: `${d.qualifications}. ${d.focus.join(', ')}.`,
    })),
  };
}

export function seoHead(c: Clinic): string {
  const url = c.siteUrl;
  const image = `${url}/og-image.jpg`;
  const json = JSON.stringify(structuredData(c)).replace(/</g, '\\u003c');
  return `
    <title>${esc(c.metaTitle)}</title>
    <meta name="description" content="${esc(c.metaDescription)}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${esc(url)}/" />
    <meta name="author" content="${esc(c.name)}" />
    <meta name="geo.region" content="IN-MP" />
    <meta name="geo.placename" content="${esc(c.city)}" />
    <meta name="geo.position" content="${c.geo.lat};${c.geo.lng}" />
    <meta name="ICBM" content="${c.geo.lat}, ${c.geo.lng}" />
    <meta name="theme-color" content="#0E2A25" />

    <!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(c.name)}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${esc(url)}/" />
    <meta property="og:title" content="${esc(c.metaTitle)}" />
    <meta property="og:description" content="${esc(c.metaDescription)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(c.name)} — ${esc(c.hero.eyebrow)}" />

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(c.metaTitle)}" />
    <meta name="twitter:description" content="${esc(c.metaDescription)}" />
    <meta name="twitter:image" content="${esc(image)}" />

    <!-- Local search hints copied from clinic data (open hours in IST) -->
    <meta name="business:hours" content="${esc(
      c.schedule.map((r) => `${r.label} ${to12h(r.opens)}–${to12h(r.closes)}`).join('; ')
    )}" />

    <script type="application/ld+json">${json}</script>`;
}

export function robotsTxt(c: Clinic): string {
  return `# robots.txt — generated from src/data/clinic.ts
User-agent: *
Allow: /

Sitemap: ${c.siteUrl}/sitemap.xml
`;
}

export function sitemapXml(c: Clinic): string {
  const today = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${c.siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
}
