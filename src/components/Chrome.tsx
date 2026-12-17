import { Link } from 'react-router-dom';
import { Phone, FileText, ChevronRight } from 'lucide-react';
import { business } from '../config/business';
import { breadcrumbSchema } from '../lib/schema';
import { Helmet } from 'react-helmet-async';
import { Container } from './ui';

/** Slim notice shown while business.placeholderMode is true. */
export function PlaceholderNotice() {
  if (!business.placeholderMode) return null;
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-[34px] items-center justify-center bg-volt px-4 text-center text-[12px] font-semibold text-ink sm:text-[13px]">
      Template preview — business details, reviews and project photos are placeholders. Edit src/config/business.ts.
    </div>
  );
}

/** Sticky call / quote bar on mobile. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-white/10 bg-ink/95 p-2.5 backdrop-blur-md lg:hidden" style={{ paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}>
      <a href={`tel:${business.phone.href}`} className="flex min-h-[50px] items-center justify-center gap-2 rounded-md border border-white/25 font-display font-semibold text-white">
        <Phone className="h-4 w-4 text-volt" aria-hidden /> Call now
      </a>
      <Link to="/contact" className="flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-volt font-display font-semibold text-ink">
        <FileText className="h-4 w-4" aria-hidden /> Free quote
      </Link>
    </div>
  );
}

export function Breadcrumbs({ items, light }: { items: { name: string; path: string }[]; light?: boolean }) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema(all))}</script>
      </Helmet>
      <nav aria-label="Breadcrumb" className={light ? 'text-steel-300' : 'text-steel-500'}>
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={light ? 'text-white' : 'text-ink'}>{it.name}</span>
              ) : (
                <Link to={it.path} className="hover:text-volt">{it.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** Dark hero band for inner pages. */
export function PageHero({ title, intro, crumbs, image, children }: { title: string; intro?: React.ReactNode; crumbs: { name: string; path: string }[]; image?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-16 pt-[150px] text-white sm:pb-20 sm:pt-[170px]">
      {image && (
        <div className="absolute inset-0 -z-10 opacity-45">
          {image}
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        </div>
      )}
      <div className="bolt-grid absolute inset-0 -z-10 opacity-40" aria-hidden />
      <Container>
        <Breadcrumbs items={crumbs} light />
        <h1 className="mt-6 max-w-4xl animate-rise font-display text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-steel-300 [animation-delay:120ms]">{intro}</p>}
        {children && <div className="mt-8 animate-rise [animation-delay:200ms]">{children}</div>}
      </Container>
    </section>
  );
}
