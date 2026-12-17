import { Helmet } from 'react-helmet-async';
import { business } from '../config/business';

type Props = {
  title: string;
  description: string;
  path: string;
  image?: string;
  schema?: object[];
  noindex?: boolean;
};

/** Per-page <head>: title, description, canonical, Open Graph, Twitter and JSON-LD. */
export default function Seo({ title, description, path, image = '/images/og-image.png', schema = [], noindex }: Props) {
  const fullTitle = title.includes(business.name) ? title : `${title} | ${business.name}`;
  const canonical = `${business.siteUrl}${path === '/' ? '/' : `${path.replace(/\/$/, '')}/`}`;
  const img = image.startsWith('http') ? image : `${business.siteUrl}${image}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex,follow" />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      <meta name="geo.region" content="AU-VIC" />
      <meta name="geo.placename" content="Melbourne" />
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(s)}</script>
      ))}
    </Helmet>
  );
}
