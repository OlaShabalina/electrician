import { Link } from 'react-router-dom';
import { ShieldCheck, BadgeCheck, Building2, MapPin, Clock, HardHat, MessageSquare, Sparkles, Users, Zap, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import ServiceCard from '../components/ServiceCard';
import { CTASection, SuburbGrid, AreaChecker, Testimonials } from '../components/Sections';
import { ButtonLink, CallButton, Container, Img, Label, PlaceholderTag, SectionHeading } from '../components/ui';
import { business } from '../config/business';
import { visibleServices } from '../lib/visible';
import { projects } from '../data/projects';
import { electricianSchema } from '../lib/schema';

const heroWords = 'Melbourne’s Trusted Electrical Experts.'.split(' ');

const trust = [
  { icon: BadgeCheck, label: 'Licensed Electrical Services' },
  { icon: Building2, label: 'Residential & Commercial' },
  { icon: ShieldCheck, label: 'Reliable & Professional' },
  { icon: MapPin, label: 'Local Melbourne Service' },
];

const why = [
  { icon: BadgeCheck, title: 'Professional, qualified electricians', body: 'Licensed work, done to the Australian wiring rules, with certificates issued where required.' },
  { icon: Clock, title: 'Reliable and punctual', body: 'We confirm times, turn up when we say, and keep you posted if anything changes.' },
  { icon: Sparkles, title: 'High-quality workmanship', body: 'Neat cable runs, square fittings, labelled circuits — work you’ll never have to think about again.' },
  { icon: HardHat, title: 'Safety-focused approach', body: 'Every job is tested before we leave. If we spot a hazard, we’ll tell you about it.' },
  { icon: MessageSquare, title: 'Transparent communication', body: 'Clear written quotes, plain-English explanations and no surprises on the invoice.' },
  { icon: Building2, title: 'Residential and commercial', body: 'From a single power point at home to a full tenancy fit-out.' },
  { icon: MapPin, title: 'Local to the north and east', body: 'We work across Melbourne’s Northern and Eastern Suburbs every day.' },
  { icon: Users, title: 'Customer-focused solutions', body: 'We recommend what you actually need — not the most expensive option.' },
];

export default function Home() {
  const featured = projects.slice(0, 6);
  return (
    <>
      <Seo
        title={`Electrician Melbourne | Northern & Eastern Suburbs | ${business.name}`}
        description="Licensed local electricians for homes and businesses across Melbourne’s Northern and Eastern Suburbs. Repairs, switchboards, lighting, EV chargers and more. Get a free quote."
        path="/"
        schema={[electricianSchema()]}
      />

      {/* HERO */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink pb-16 pt-40 text-white sm:pb-24">
        <div className="absolute inset-0 -z-20">
          <Img k="hero" eager className="scale-105 animate-[rise_1.6s_ease-out_both] object-[70%_center]" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/50" />
        <Container className="grid items-end gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <Label light>Licensed electricians · Melbourne North &amp; East</Label>
            <h1 className="font-display text-[clamp(2.9rem,8vw,6.4rem)] font-extrabold leading-[.95] tracking-[-0.035em]">
              {heroWords.map((w, i) => (
                <span key={i} className="inline-block animate-rise" style={{ animationDelay: `${120 + i * 90}ms` }}>
                  {w.endsWith('.') ? <>{w.slice(0, -1)}<span className="text-volt">.</span></> : <>{w}&nbsp;</>}
                </span>
              ))}
            </h1>
            <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-steel-300 [animation-delay:520ms] sm:text-xl">
              Reliable electrical solutions for homes and businesses across Melbourne’s Northern and Eastern Suburbs. Quality workmanship, professional service, and electrical solutions you can trust.
            </p>
            <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:640ms] sm:flex-row">
              <ButtonLink to="/contact" arrow className="min-h-[56px] px-8 text-base">Get a Free Quote</ButtonLink>
              <CallButton label="Call Our Team" className="min-h-[56px] px-8 text-base" />
            </div>
          </div>
          <ul className="grid animate-rise grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 ring-1 ring-white/10 backdrop-blur-md [animation-delay:760ms]">
            {['Licensed & Qualified Electricians', 'Quality Workmanship', 'Residential & Commercial', 'Serving Melbourne’s North & East'].map((t) => (
              <li key={t} className="flex items-start gap-3 bg-ink/50 p-5 text-[15px] font-medium leading-snug">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-volt text-ink"><Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /></span>
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* TRUST BAR */}
      <section aria-label="Why customers trust us" className="border-b border-white/5 bg-charcoal text-white">
        <Container>
          <ul className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 px-2 py-6 lg:justify-center lg:px-6">
                <Icon className="h-6 w-6 shrink-0 text-volt" aria-hidden />
                <span className="font-display text-[15px] font-semibold leading-tight sm:text-base">{label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* SERVICES */}
      <section className="bg-mist py-24 sm:py-32" id="services">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              label="What we do"
              title="Electrical Services You Can Rely On"
              intro="From everyday electrical repairs to complete electrical installations, we provide professional solutions for homes and businesses throughout Melbourne."
            />
            <ButtonLink to="/services" variant="outline-dark" arrow className="shrink-0">All services</ButtonLink>
          </div>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleServices().map((s, i) => (
              <Reveal as="li" key={s.id} delay={(i % 4) * 70}>
                <ServiceCard s={s} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* WHY CHOOSE US */}
      <section className="overflow-hidden bg-white py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="absolute -bottom-6 -left-6 h-2/3 w-2/3 rounded-lg bg-volt" aria-hidden />
            <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-lg bg-charcoal shadow-lift sm:aspect-[5/5]">
              <Img k="whyUs" />
            </div>
            <div className="absolute -right-2 bottom-10 max-w-[240px] rounded-lg bg-ink p-6 text-white shadow-lift sm:-right-6">
              <Zap className="h-6 w-6 text-volt" aria-hidden />
              <p className="mt-3 font-display text-lg font-bold leading-snug">Every job tested and certified where required.</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading label="Why choose us" title="Why Melbourne Homeowners Choose Us" intro="Good electrical work is invisible — it just works, safely, for years. Here’s how we make sure of it." />
            <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {why.map(({ icon: Icon, title, body }, i) => (
                <Reveal as="li" key={title} delay={(i % 2) * 80} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-ink text-volt"><Icon className="h-5 w-5" aria-hidden /></span>
                  <div>
                    <h3 className="font-display text-[17px] font-bold text-ink">{title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-steel-600">{body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-ink py-24 text-white sm:py-32">
        <Container>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading light label="Recent work" title="Quality Electrical Work. Every Time." intro="A look at the kind of projects we deliver across Melbourne — from lighting and switchboards to full home and commercial fit-outs." />
            <ButtonLink to="/projects" variant="outline-light" arrow className="shrink-0">View All Projects</ButtonLink>
          </div>
          <ul className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 md:auto-rows-[260px] md:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal
                as="li"
                key={p.id}
                delay={i * 60}
                className={i === 0 ? 'col-span-2 row-span-2' : i >= 3 ? 'col-span-2' : ''}
              >
                <Link to="/projects" className="group relative block h-full overflow-hidden rounded-lg bg-charcoal">
                  <div className="img-zoom absolute inset-0"><Img k={p.image} /></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <span className="text-xs font-semibold text-volt">{p.category}</span>
                      <h3 className="mt-1 font-display text-lg font-bold leading-tight">{p.title}</h3>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 opacity-0 transition group-hover:opacity-100" aria-hidden />
                  </div>
                  {p.placeholder && i === 0 && <span className="absolute left-4 top-4"><PlaceholderTag>Placeholder imagery</PlaceholderTag></span>}
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* SERVICE AREAS */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_420px] lg:items-end">
            <SectionHeading label="Service areas" title="Servicing Melbourne’s Northern & Eastern Suburbs" intro="Providing professional electrical services to homeowners, businesses, and property managers throughout Melbourne’s Northern and Eastern Suburbs." />
            <AreaChecker />
          </div>
          <div className="mt-12"><SuburbGrid /></div>
          <p className="mt-6 text-[15px] text-steel-500">
            Don’t see your suburb? <Link to="/contact" className="font-semibold text-ink underline underline-offset-4">Get in touch</Link> — we may still be able to help. <Link to="/service-areas" className="inline-flex items-center gap-1 font-semibold text-ink underline underline-offset-4">All service areas <ArrowRight className="h-3.5 w-3.5" /></Link>
          </p>
        </Container>
      </section>

      <Testimonials />
      <CTASection />
    </>
  );
}
