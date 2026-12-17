import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Check } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import { PageHero } from '../components/Chrome';
import { CTASection, FAQList } from '../components/Sections';
import ServiceCard from '../components/ServiceCard';
import { ButtonLink, CallButton, Container, Img, SectionHeading } from '../components/ui';
import { business } from '../config/business';
import { serviceById, servicePath, detailServices } from '../data/services';
import { suburbByName, suburbPath, suburbPages, type Suburb, type SuburbPage as SP } from '../data/suburbs';
import { faqSchema, serviceSchema } from '../lib/schema';
import { visibleServices } from '../lib/visible';

export default function SuburbPage({ suburb }: { suburb: Suburb & { page: SP } }) {
  const p = suburb.page;
  const path = suburbPath(suburb);
  const regionLabel = suburb.region === 'north' ? 'Northern Suburbs' : 'Eastern Suburbs';
  const focus = p.focusServices.map(serviceById).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const faqs = [
    ...p.faqs,
    { q: `Do you charge extra to travel to ${suburb.name}?`, a: `${suburb.name} is within our regular service area in Melbourne’s ${regionLabel.toLowerCase()}. Any charges are explained upfront in your quote.` },
    { q: 'Are you licensed electricians?', a: `Yes. ${business.name} is a licensed electrical contractor (${business.licence.label} ${business.licence.number}), and we issue a Certificate of Electrical Safety for prescribed work.` },
  ];
  const otherPages = suburbPages.filter((s) => s.slug !== suburb.slug && s.region === suburb.region).slice(0, 4);
  return (
    <>
      <Seo
        title={`Electrician ${suburb.name} | Licensed Local Electrician ${p.postcode}`}
        description={p.metaDescription}
        path={path}
        schema={[serviceSchema(`Electrician in ${suburb.name}`, p.metaDescription, path, suburb.name), faqSchema(faqs)]}
      />
      <PageHero
        title={`Electrician in ${suburb.name}`}
        intro={`Licensed residential and commercial electrical services for ${suburb.name} ${p.postcode} and surrounding suburbs.`}
        crumbs={[{ name: 'Service Areas', path: '/service-areas' }, { name: `Electrician ${suburb.name}`, path }]}
        image={<Img k={suburb.region === 'north' ? 'residential' : 'downlights'} eager />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={`/contact?suburb=${encodeURIComponent(suburb.name)}`} arrow>Get a Free Quote</ButtonLink>
          <CallButton />
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div className="prose-site">
            <p className="!text-xl !leading-relaxed !text-ink">{p.intro}</p>
            <h2>{p.localContext.heading}</h2>
            <p>{p.localContext.body}</p>
            <h2>Electrical services available in {suburb.name}</h2>
            <p>We offer our full range of electrical services in {suburb.name}, including:</p>
            <ul className="!list-none !pl-0 sm:columns-2">
              {visibleServices().map((s) => (
                <li key={s.id} className="flex gap-2 break-inside-avoid"><Check className="mt-1 h-4 w-4 shrink-0 text-volt-dark" aria-hidden /><Link to={servicePath(s)} className="hover:text-ink hover:underline">{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg bg-mist p-7">
              <h2 className="font-display text-lg font-bold text-ink">Service area details</h2>
              <dl className="mt-4 space-y-3 text-[15px]">
                <div className="flex justify-between gap-4"><dt className="text-steel-500">Suburb</dt><dd className="font-semibold text-ink">{suburb.name} VIC {p.postcode}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-steel-500">Council</dt><dd className="text-right font-semibold text-ink">{p.council}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-steel-500">Region</dt><dd className="font-semibold text-ink">Melbourne {regionLabel}</dd></div>
              </dl>
              <h3 className="mt-6 font-display text-sm font-bold text-ink">Also servicing nearby</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.nearby.map((n) => {
                  const s = suburbByName(n);
                  return (
                    <li key={n}>
                      {s ? (
                        <Link to={suburbPath(s)} className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-white px-3 text-sm font-medium text-ink ring-1 ring-ink/10 hover:ring-ink"><MapPin className="h-3 w-3 text-volt-dark" />{n}</Link>
                      ) : (
                        <span className="inline-flex min-h-[36px] items-center rounded-full bg-white px-3 text-sm text-steel-600 ring-1 ring-ink/10">{n}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="rounded-lg bg-ink p-7 text-white">
              <p className="font-display text-xl font-bold">Need an electrician in {suburb.name}?</p>
              <ButtonLink to={`/contact?suburb=${encodeURIComponent(suburb.name)}`} className="mt-5 w-full">Request a quote</ButtonLink>
              <CallButton className="mt-3 w-full" />
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading label={`Popular in ${suburb.name}`} title={`Most requested services in ${suburb.name}`} intro={p.focusNote} />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {focus.map((s, i) => <Reveal as="li" key={s.id} delay={i * 70}><ServiceCard s={s} /></Reveal>)}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading label="FAQs" title={`${suburb.name} electrician FAQs`} />
          <FAQList faqs={faqs} />
        </Container>
      </section>

      <section className="border-t border-ink/10 bg-white pb-20">
        <Container className="grid gap-10 pt-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-lg font-bold text-ink">Other {regionLabel.toLowerCase()} we service</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {otherPages.map((s) => <li key={s.slug}><Link className="inline-flex items-center gap-1 text-steel-600 hover:text-ink" to={suburbPath(s)}>Electrician {s.name} <ArrowRight className="h-3.5 w-3.5" /></Link></li>)}
              <li><Link className="font-semibold text-ink underline underline-offset-4" to="/service-areas">All service areas</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-ink">Our main services</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {detailServices.map((s) => <li key={s.id}><Link className="text-steel-600 hover:text-ink" to={servicePath(s)}>{s.title}</Link></li>)}
            </ul>
          </div>
        </Container>
      </section>
      <CTASection title={`Need an Electrician in ${suburb.name}?`} />
    </>
  );
}
