import { Link } from 'react-router-dom';
import { Check, Phone, ArrowRight, CircleAlert, BadgeCheck, Clock, MessageSquare, HardHat } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import { PageHero } from '../components/Chrome';
import { CTASection, FAQList, SuburbGrid } from '../components/Sections';
import { ButtonLink, CallButton, Container, Img, SectionHeading } from '../components/ui';
import { business } from '../config/business';
import { detailServices, serviceById, servicePath, type Service, type ServiceDetail as SD } from '../data/services';
import { faqSchema, serviceSchema } from '../lib/schema';

const whyPoints = [
  { icon: BadgeCheck, t: 'Licensed electricians', b: 'Certificates of Electrical Safety issued for prescribed work.' },
  { icon: MessageSquare, t: 'Clear quotes', b: 'Written scope and price before any work begins.' },
  { icon: Clock, t: 'On time', b: 'We confirm arrival windows and keep you updated.' },
  { icon: HardHat, t: 'Safety first', b: 'Every job tested before we leave site.' },
];

export default function ServiceDetail({ service }: { service: Service & { detail: SD } }) {
  const d = service.detail;
  const path = servicePath(service);
  const others = detailServices.filter((s) => s.id !== service.id);
  return (
    <>
      <Seo title={d.seoTitle} description={d.metaDescription} path={path} schema={[serviceSchema(service.title, d.metaDescription, path), faqSchema(d.faqs)]} />
      <PageHero
        title={d.h1}
        intro={service.summary}
        crumbs={[{ name: 'Services', path: '/services' }, { name: service.title, path }]}
        image={<Img k={service.image} eager />}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink to={`/contact?service=${encodeURIComponent(service.title)}`} arrow>Get a Free Quote</ButtonLink>
          <CallButton />
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_340px]">
          <article className="prose-site max-w-3xl">
            {d.intro.map((p, i) => <p key={i} className={i === 0 ? '!text-xl !leading-relaxed !text-ink' : ''}>{p}</p>)}
            <div className="not-prose img-zoom my-10 aspect-[16/9] overflow-hidden rounded-lg bg-charcoal"><Img k={service.image} /></div>
            {d.sections.map((sec) => (
              <section key={sec.heading}>
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
                {sec.points && <ul>{sec.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
              </section>
            ))}
            <h2>Benefits</h2>
            <ul className="!list-none !pl-0">
              {service.benefits.map((b) => (
                <li key={b} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-volt-dark" aria-hidden />{b}</li>
              ))}
            </ul>
          </article>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg bg-ink p-7 text-white shadow-lift">
              <h2 className="font-display text-xl font-bold">Talk to an electrician</h2>
              <p className="mt-2 text-[15px] text-steel-300">Describe the job and we’ll give you a clear, written quote.</p>
              <a href={`tel:${business.phone.href}`} className="mt-6 flex items-center gap-3 font-display text-2xl font-bold hover:text-volt">
                <Phone className="h-5 w-5 text-volt" aria-hidden /> {business.phone.display}
              </a>
              <ButtonLink to={`/contact?service=${encodeURIComponent(service.title)}`} className="mt-6 w-full">Request a quote</ButtonLink>
              <ul className="mt-6 space-y-1.5 border-t border-white/10 pt-5 text-sm text-steel-400">
                {business.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}
              </ul>
            </div>
            <nav aria-label="Other services" className="mt-8">
              <h2 className="font-display text-sm font-bold text-ink">Other services</h2>
              <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
                {others.map((o) => (
                  <li key={o.id}>
                    <Link to={servicePath(o)} className="flex min-h-[48px] items-center justify-between py-2 text-[15px] text-steel-600 hover:text-ink">
                      {o.title} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </li>
                ))}
                <li><Link to="/services" className="flex min-h-[48px] items-center justify-between py-2 text-[15px] font-semibold text-ink">All services <ArrowRight className="h-4 w-4" /></Link></li>
              </ul>
            </nav>
          </aside>
        </Container>
      </section>

      {/* Common problems */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading label="Common problems we solve" title={`Sound familiar?`} intro={`These are some of the issues customers call us about for ${service.title.toLowerCase()}.`} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {d.problems.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 70} className="rounded-lg bg-white p-6 shadow-card ring-1 ring-ink/5">
                <CircleAlert className="h-6 w-6 text-volt-dark" aria-hidden />
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel-600">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why choose */}
      <section className="bg-charcoal py-20 text-white sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <SectionHeading light label="Why choose us" title={`Why choose ${business.name}?`} intro="Straightforward, professional electrical work from a local team." />
          <ul className="grid gap-6 sm:grid-cols-2">
            {whyPoints.map(({ icon: Icon, t, b }) => (
              <li key={t} className="flex gap-4 rounded-lg bg-white/[.04] p-6 ring-1 ring-white/10">
                <Icon className="h-6 w-6 shrink-0 text-volt" aria-hidden />
                <div><h3 className="font-display font-bold">{t}</h3><p className="mt-1 text-[15px] text-steel-300">{b}</p></div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQs */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading label="FAQs" title="Frequently asked questions" intro={<>Can’t find your answer? <Link to="/contact" className="font-semibold text-ink underline underline-offset-4">Ask us directly</Link>.</>} />
          <FAQList faqs={d.faqs} />
        </Container>
      </section>

      {/* Areas */}
      <section className="bg-mist py-20 sm:py-24">
        <Container>
          <SectionHeading label="Service areas" title={`${service.title} across Melbourne’s north and east`} />
          <div className="mt-10"><SuburbGrid /></div>
          <p className="mt-6 text-sm text-steel-500">
            Related services:{' '}
            {service.related.map((r, k) => { const rs = serviceById(r); return rs ? <span key={r}>{k > 0 && ' · '}<Link className="underline underline-offset-4 hover:text-ink" to={servicePath(rs)}>{rs.title}</Link></span> : null; })}
          </p>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
