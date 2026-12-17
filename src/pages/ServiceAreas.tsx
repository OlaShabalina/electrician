import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import { PageHero } from '../components/Chrome';
import { AreaChecker, CTASection, FAQList, SuburbGrid } from '../components/Sections';
import { Container, Img, SectionHeading } from '../components/ui';
import { suburbPages, suburbPath, northSuburbs, eastSuburbs } from '../data/suburbs';
import { faqSchema } from '../lib/schema';
import { business } from '../config/business';

const faqs = [
  { q: 'Which areas of Melbourne do you service?', a: 'We service Melbourne’s Northern and Eastern Suburbs, including the suburbs listed on this page. If yours isn’t listed, contact us — we may still be able to help.' },
  { q: 'Do you charge for travel?', a: 'Travel within our listed service areas is covered in our standard pricing. Any extra charges for jobs outside these areas are explained before you book.' },
  { q: 'Do you work for landlords and property managers across these suburbs?', a: 'Yes. We work with landlords and property managers on repairs, smoke alarms and electrical safety checks throughout our service area.' },
];

export default function ServiceAreas() {
  return (
    <>
      <Seo
        title="Service Areas | Electrician Northern & Eastern Suburbs Melbourne"
        description="Electrical services across Melbourne’s Northern and Eastern Suburbs — Preston, Reservoir, Epping, Coburg, Doncaster, Box Hill, Ringwood, Glen Waverley and more."
        path="/service-areas"
        schema={[faqSchema(faqs)]}
      />
      <PageHero
        title="Servicing Melbourne’s Northern & Eastern Suburbs"
        intro="Providing professional electrical services to homeowners, businesses, and property managers throughout Melbourne’s Northern and Eastern Suburbs."
        crumbs={[{ name: 'Service Areas', path: '/service-areas' }]}
        image={<Img k="residential" eager />}
      />

      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_420px] lg:items-start">
          <div className="prose-site">
            <h2 className="!mt-0">Local electricians for the north and east</h2>
            <p>{business.name} works across {northSuburbs.length} northern and {eastSuburbs.length} eastern suburbs, from inner-north streets like Brunswick and Northcote out to Craigieburn and Epping, and from Balwyn and Camberwell through to Ringwood and Bayswater.</p>
            <p>The housing stock varies enormously across this area — Victorian terraces, interwar bungalows, post-war brick veneers, 1970s family homes, new estates, townhouses and apartments — and so do the electrical needs. We’re used to all of it, and we’ll tailor our advice to your property.</p>
          </div>
          <AreaChecker />
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading label="Suburb guides" title="Featured suburbs" intro="Local information and the most requested services in each area." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {suburbPages.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 5) * 50}>
                <Link to={suburbPath(s)} className="group flex h-full flex-col justify-between rounded-lg bg-white p-6 shadow-card ring-1 ring-ink/5 transition hover:-translate-y-1 hover:bg-ink hover:text-white">
                  <span className="text-xs font-semibold text-steel-500 group-hover:text-volt">{s.region === 'north' ? 'North' : 'East'} · {s.page.postcode}</span>
                  <span className="mt-6 flex items-end justify-between gap-2 font-display text-xl font-bold">Electrician {s.name}<ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1 group-hover:text-volt" aria-hidden /></span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24" id="all-suburbs">
        <Container>
          <SectionHeading title="All suburbs we service" />
          <div className="mt-10"><SuburbGrid /></div>
          {/* anchors for suburbs without dedicated pages */}
          <div className="sr-only">{[...northSuburbs, ...eastSuburbs].filter((s) => !s.page).map((s) => <span key={s.slug} id={s.slug}>{s.name}</span>)}</div>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading label="FAQs" title="Service area questions" />
          <FAQList faqs={faqs} />
        </Container>
      </section>
      <CTASection />
    </>
  );
}
