import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import { PageHero } from '../components/Chrome';
import { CTASection } from '../components/Sections';
import { ButtonLink, Container, Img, cx } from '../components/ui';
import { visibleServices } from '../lib/visible';
import { serviceById, servicePath } from '../data/services';
import { serviceSchema } from '../lib/schema';
import { business } from '../config/business';

export default function Services() {
  const list = visibleServices();
  return (
    <>
      <Seo
        title="Electrical Services Melbourne | Residential & Commercial Electrician"
        description="Full range of electrical services across Melbourne’s north and east: repairs, lighting, switchboards, power points, smoke alarms, EV chargers, data cabling and more."
        path="/services"
        schema={list.map((s) => serviceSchema(s.title, s.summary, servicePath(s)))}
      />
      <PageHero
        title="Professional Electrical Services Across Melbourne"
        intro="Whatever your property needs — a quick repair, a new circuit, a lighting upgrade or a complete fit-out — our licensed electricians deliver safe, tidy, well-documented work for homes and businesses throughout Melbourne’s Northern and Eastern Suburbs."
        crumbs={[{ name: 'Services', path: '/services' }]}
        image={<Img k="switchboard" eager />}
      />

      {/* Jump nav */}
      <nav aria-label="Services on this page" className={cx('sticky z-30', business.placeholderMode ? 'top-[102px]' : 'top-[68px]', ' border-b border-ink/10 bg-white/95 backdrop-blur-md')}>
        <Container>
          <ul className="flex gap-1 overflow-x-auto py-3 text-sm [scrollbar-width:none]">
            {list.map((s) => (
              <li key={s.id} className="shrink-0">
                <Link to={`/services#${s.id}`} preventScrollReset className="inline-flex min-h-[40px] items-center rounded-full px-4 font-medium text-steel-600 hover:bg-mist hover:text-ink">{s.title}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <div className="bg-white">
        {list.map((s, i) => {
          const Icon = s.icon;
          const flip = i % 2 === 1;
          return (
            <section key={s.id} id={s.id} className={cx('scroll-mt-40 py-20 sm:py-24', i % 2 === 1 && 'bg-mist')} aria-labelledby={`${s.id}-h`}>
              <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <Reveal className={cx('img-zoom relative aspect-[4/3] overflow-hidden rounded-lg bg-charcoal shadow-card', flip && 'lg:order-2')}>
                  <Img k={s.image} />
                  <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-md bg-ink text-volt"><Icon className="h-6 w-6" aria-hidden /></span>
                </Reveal>
                <Reveal>
                  <h2 id={`${s.id}-h`} className="font-display text-[clamp(1.9rem,3.4vw,2.8rem)] font-extrabold leading-[1.05] tracking-tight text-ink">{s.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-steel-600">{s.description}</p>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <h3 className="font-display text-sm font-bold text-ink">Includes</h3>
                      <ul className="mt-3 space-y-2 text-[15px] text-steel-600">
                        {s.includes.map((x) => <li key={x} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-volt-dark" aria-hidden />{x}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-ink">Benefits</h3>
                      <ul className="mt-3 space-y-2 text-[15px] text-steel-600">
                        {s.benefits.map((x) => <li key={x} className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-volt-dark" aria-hidden />{x}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <ButtonLink to={`/contact?service=${encodeURIComponent(s.title)}`} arrow>Get a quote</ButtonLink>
                    {s.detail && (
                      <Link to={servicePath(s)} className="inline-flex min-h-[44px] items-center gap-1.5 font-display font-semibold text-ink underline-offset-4 hover:underline">
                        More about {s.title.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    )}
                  </div>
                  <p className="mt-6 text-sm text-steel-500">
                    Related:{' '}
                    {s.related.map((r, k) => {
                      const rs = serviceById(r);
                      return rs ? <span key={r}>{k > 0 && ' · '}<Link to={servicePath(rs)} className="underline-offset-4 hover:text-ink hover:underline">{rs.title}</Link></span> : null;
                    })}
                  </p>
                </Reveal>
              </Container>
            </section>
          );
        })}
      </div>
      <CTASection />
    </>
  );
}
