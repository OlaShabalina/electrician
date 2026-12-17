import { business, hasAddress } from '../config/business';
import { suburbs } from '../data/suburbs';
import type { FAQ } from '../data/services';

const url = (path = '/') => `${business.siteUrl}${path === '/' ? '/' : `${path.replace(/\/$/, '')}/`}`;

/** LocalBusiness → Electrician structured data. Only includes details that exist in config. */
export function electricianSchema() {
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    '@id': `${business.siteUrl}/#business`,
    name: business.name,
    description: business.description,
    url: url('/'),
    telephone: business.phone.href,
    email: business.email,
    image: `${business.siteUrl}/images/og-image.png`,
    priceRange: '$$',
    areaServed: [
      { '@type': 'City', name: 'Melbourne', containedInPlace: { '@type': 'State', name: 'Victoria' } },
      ...suburbs.map((s) => ({ '@type': 'Place', name: `${s.name}, VIC` })),
    ],
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.latitude, longitude: business.geo.longitude },
    address: {
      '@type': 'PostalAddress',
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
      ...(hasAddress ? { streetAddress: business.address.street, postalCode: business.address.postcode } : {}),
    },
  };
  const hours = business.hours.map((h) => h.schema).filter(Boolean);
  if (hours.length) data.openingHours = hours;
  const sameAs = Object.values(business.social).filter(Boolean);
  if (sameAs.length) data.sameAs = sameAs;
  return data;
}

export const faqSchema = (faqs: FAQ[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: url(it.path) })),
});

export const serviceSchema = (name: string, description: string, path: string, area = 'Melbourne') => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: name,
  name,
  description,
  url: url(path),
  provider: { '@id': `${business.siteUrl}/#business` },
  areaServed: { '@type': 'Place', name: `${area}, VIC` },
});
