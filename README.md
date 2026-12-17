# Melbourne Electrical Contractor — Website

A complete, prerendered marketing website for a licensed electrical contractor serving Melbourne's Northern and Eastern Suburbs.

**Stack:** React 18 · TypeScript · Tailwind CSS · React Router · Lucide icons · Vite. Each page is prerendered to static HTML so search engines get full content and meta tags.

## Quick start

```bash
npm install
npm run dev          # local development at http://localhost:5173
npm run build        # typecheck + prerender every page into /dist
npm run preview      # serve /dist locally (open routes with a trailing slash, e.g. /contact/)
```

Upload the contents of `/dist` to any static host: Netlify, Vercel, Cloudflare Pages, AWS S3 + CloudFront, or cPanel hosting. There's no server to run.

## Before launch — checklist

1. **`src/config/business.ts`**: business name, phone, email, ABN, REC licence number, hours, `siteUrl`, optional address, social links. Set `placeholderMode: false` to remove the yellow preview banner.
2. **Quote form**: set `form.endpoint` (see below). Until you do, the form clearly tells visitors it isn't connected and never shows a fake success message.
3. **Photos**: replace the generated placeholder artwork in `public/images/` with real photos, and update the paths and alt text in `src/config/images.ts`.
4. **Testimonials**: replace the placeholders in `src/data/testimonials.ts` with genuine reviews (with permission) and set `placeholder: false`.
5. **Projects**: replace `src/data/projects.ts` entries with real jobs.
6. **About page**: replace the placeholder story in `src/pages/About.tsx`.
7. **Legal**: have `Privacy Policy` and `Terms` (in `src/pages/Legal.tsx`) reviewed, and fill in the bracketed sections.
8. **Repairs FAQ**: confirm call-out pricing wording in `src/data/services.ts` (search for "[Business to confirm").
9. **Emergency**: set `emergency.offered`, `is24x7` and `availability` honestly. If `offered` is false, the emergency service and its page disappear from the site and sitemap.
10. Run `npm run build`, deploy, then submit `https://yourdomain/sitemap.xml` in Google Search Console.

## Connecting the quote form

The form sends `multipart/form-data` (including uploaded photos) to `business.form.endpoint`:

| Provider | Endpoint | Notes |
|---|---|---|
| Formspree | `https://formspree.io/f/<id>` | File uploads on paid plans |
| Getform / Basin | Your form URL | File uploads supported |
| Web3Forms | `https://api.web3forms.com/submit` | Add `extraFields: { access_key: '…' }` |
| Your own API | Any URL that accepts POST | Return a 2xx status for success |

**Spam protection:** a hidden honeypot field and a minimum time-on-page check. For more, add Cloudflare Turnstile or hCaptcha through your form provider.

Fields sent: `name, phone, email, suburb, service, propertyType, contactMethod, description, photos[]`, plus `_subject`.

## Project structure

```
src/
  config/business.ts     ← all business details (single source of truth)
  config/images.ts       ← every image slot + alt text
  data/services.ts       ← 12 services; 8 have full SEO detail pages
  data/suburbs.ts        ← 30 suburbs; 10 have unique landing pages
  data/projects.ts       ← gallery items (placeholders)
  data/testimonials.ts   ← reviews (placeholders, clearly labelled)
  components/            ← Header, Footer, QuoteForm, ServiceCard, Seo, Sections…
  pages/                 ← Home, Services, ServiceDetail, SuburbPage, About, Projects, ServiceAreas, Contact, Legal
  routes.tsx             ← route list used by router, prerenderer and sitemap
  lib/schema.ts          ← JSON-LD: Electrician (LocalBusiness), Service, FAQPage, BreadcrumbList
scripts/
  prerender.ts           ← renders every route to static HTML; writes sitemap.xml, robots.txt, 404.html
  generate-images.py     ← regenerates placeholder artwork + og-image.png
```

## Adding pages

- **New suburb page:** in `src/data/suburbs.ts`, give a suburb a `page: { … }` object with genuinely local content. The route (`/electrician-<suburb>`), sitemap entry, footer link and internal links are created automatically. Don't copy text between suburbs, because thin, duplicated pages hurt rankings.
- **New service detail page:** add a `detail: { … }` object to a service in `src/data/services.ts`. It appears at `/services/<path>`.

## SEO included

- Unique `<title>`, meta description and canonical URL per page
- Open Graph and Twitter cards (`public/images/og-image.png`)
- `Electrician` (LocalBusiness) schema with areaServed for every suburb. A street address is included only if you provide one.
- `Service`, `FAQPage` and `BreadcrumbList` schema where relevant
- Semantic HTML with one H1 per page, and descriptive image alt text
- `sitemap.xml` and `robots.txt` generated from `siteUrl`
- `en-AU` language and `geo.region` AU-VIC

## Accessibility and performance

- Mobile-first, sticky mobile call/quote bar, 44px+ touch targets, 16px form inputs
- Skip link, visible focus states, labelled form fields, live error and status messages
- Animations respect `prefers-reduced-motion`; content stays visible without JavaScript
- Fonts are self-hosted (no third-party requests); images lazy-load below the fold

## Deploying to GitHub Pages

1. Push this project to a GitHub repository (e.g. `electrician`) on the `main` branch.
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Set `siteUrl` in `src/config/business.ts` to `https://<username>.github.io/electrician` (or your custom domain).
4. Push. `.github/workflows/deploy.yml` builds and deploys automatically; the URL appears under the Actions run.

The workflow builds with base path `/<repo-name>/`. For a custom domain or a `<username>.github.io` repository, add a repository variable `BASE_PATH` = `/` (Settings → Secrets and variables → Actions → Variables).

GitHub Pages from a **private** repository needs a paid GitHub plan (Pro, Team or Enterprise), and the published site is public either way.

## Hosting notes

Each route is written as `route/index.html`. Netlify, Vercel, Cloudflare Pages and Apache serve `/contact` from `contact/index.html` automatically. `404.html` is generated for hosts that support custom 404s.

`npm run build:preview` builds a single-file, hash-routed version used only for click-through previews.
