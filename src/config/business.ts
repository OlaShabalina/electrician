/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CENTRAL BUSINESS CONFIGURATION
 *  Edit this one file to rebrand the whole website. Every page, the footer,
 *  structured data (schema.org), meta tags, sitemap and robots.txt read from it.
 *
 *  Values in [square brackets] or marked "PLACEHOLDER" must be replaced with
 *  real, verifiable details before the site goes live. Never publish a licence
 *  number, ABN, address or review that isn't genuine.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const business = {
  /** Set to false once every placeholder below has been replaced. While true,
   *  a slim notice is shown at the top of every page. */
  placeholderMode: true,

  name: 'Your Business Name', // PLACEHOLDER e.g. "Smith & Co Electrical"
  shortName: 'Your Business', // used in tight spaces (mobile header)
  legalName: '[Registered business / company name]', // PLACEHOLDER
  tagline: 'Licensed electricians for Melbourne’s north and east',
  description:
    'Licensed electrical contractor providing residential and commercial electrical services across Melbourne’s Northern and Eastern Suburbs.',

  /** Production URL including any sub-folder, no trailing slash. Used for canonical URLs, sitemap and Open Graph.
   *  GitHub Pages project site: 'https://<username>.github.io/electrician'. Custom domain: 'https://www.yourdomain.com.au'. */
  siteUrl: 'https://olashabalina.github.io/electrician', // change to your custom domain if you add one

  phone: {
    display: '0400 000 000', // PLACEHOLDER
    href: '+61400000000', // PLACEHOLDER (E.164, used for tel: links)
  },
  email: 'hello@example.com.au', // PLACEHOLDER

  abn: 'XX XXX XXX XXX', // PLACEHOLDER
  /** Victorian electrical licence / Registered Electrical Contractor (REC) number. */
  licence: {
    label: 'REC No.',
    number: '[Licence number]', // PLACEHOLDER — must be your real Energy Safe Victoria REC number
  },

  /**
   * Physical address. Leave `street` empty if you work from a home base and
   * don't want an address published — the site and schema will then describe
   * a service-area business without a street address.
   */
  address: {
    street: '', // PLACEHOLDER (optional)
    locality: 'Melbourne',
    region: 'VIC',
    postcode: '', // PLACEHOLDER (optional)
    country: 'AU',
  },

  /** Opening hours. `schema` uses schema.org openingHours format. */
  hours: [
    { days: 'Monday – Friday', time: '7:00am – 5:00pm', schema: 'Mo-Fr 07:00-17:00' }, // PLACEHOLDER
    { days: 'Saturday', time: 'By appointment', schema: '' }, // PLACEHOLDER
    { days: 'Sunday & public holidays', time: 'Closed', schema: '' }, // PLACEHOLDER
  ],

  /**
   * Emergency work. Only switch `offered` on if you genuinely take urgent
   * call-outs, and describe availability honestly. The site never claims 24/7
   * service unless `is24x7` is true.
   */
  emergency: {
    offered: true,
    is24x7: false,
    availability: 'Urgent call-outs subject to availability — call to check', // PLACEHOLDER
  },

  /** Approximate service centre for schema geo data (Melbourne CBD by default). */
  geo: { latitude: -37.8136, longitude: 144.9631 },

  social: {
    facebook: '', // optional full URLs — leave blank to hide
    instagram: '',
    linkedin: '',
    googleBusinessProfile: '', // only your real, verified profile URL
  },

  /** Google Maps embed URL (Share → Embed a map → copy the src). Blank shows a placeholder panel. */
  mapEmbedUrl: '',

  /**
   * Quote form delivery. The form POSTs multipart/form-data to `endpoint`
   * (works with Formspree, Getform, Basin, Web3Forms or your own API).
   * While `endpoint` is blank the form clearly says it isn't connected and
   * never shows a fake success message.
   */
  form: {
    endpoint: '', // e.g. 'https://formspree.io/f/xxxxxxx'
    /** Extra hidden fields some providers require, e.g. { access_key: '…' } for Web3Forms. */
    extraFields: {} as Record<string, string>,
    maxFiles: 5,
    maxFileMB: 8,
  },

  foundedYear: null as number | null, // only set if true — used in About copy if present
} as const;

export type Business = typeof business;

export const hasAddress = Boolean(business.address.street);
export const formConfigured = Boolean(business.form.endpoint);
