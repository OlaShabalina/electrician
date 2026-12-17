import { ShieldCheck, Sparkles, MessageSquare, Users, HardHat, Building2, MapPin, BadgeCheck } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import { PageHero } from '../components/Chrome';
import { CTASection } from '../components/Sections';
import { ButtonLink, CallButton, Container, Img, SectionHeading } from '../components/ui';
import { business } from '../config/business';
import { electricianSchema } from '../lib/schema';

const values = [
  { icon: ShieldCheck, t: 'Safety, always', b: 'We don’t cut corners. Every circuit we touch is tested, and we’ll tell you honestly about any hazards we find — even if they weren’t part of the job.' },
  { icon: Sparkles, t: 'Workmanship we’re proud of', b: 'Straight conduit, neat terminations, labelled switchboards and a clean site. The parts you can’t see are done as carefully as the parts you can.' },
  { icon: MessageSquare, t: 'Straight talk', b: 'Clear written quotes, plain-English explanations and options — not jargon or pressure.' },
  { icon: Users, t: 'Respect for your space', b: 'Shoe covers, drop sheets and tidy-ups are standard. We treat your home or business like our own.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Local Melbourne Electricians"
        description={`Meet ${business.name}, a licensed electrical contractor serving homes and businesses across Melbourne’s Northern and Eastern Suburbs. Safety-focused, quality workmanship.`}
        path="/about"
        schema={[electricianSchema()]}
      />
      <PageHero
        title="Your Local Electrical Professionals"
        intro={`${business.name} is a licensed electrical contractor looking after homes, landlords and businesses across Melbourne’s Northern and Eastern Suburbs.`}
        crumbs={[{ name: 'About', path: '/about' }]}
        image={<Img k="about" eager />}
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="img-zoom aspect-[4/3] overflow-hidden rounded-lg bg-charcoal shadow-lift"><Img k="about" /></div>
            <div className="absolute -bottom-8 right-6 hidden rounded-lg bg-volt p-6 text-ink shadow-lift sm:block">
              <BadgeCheck className="h-7 w-7" aria-hidden />
              <p className="mt-2 font-display font-bold">{business.licence.label} {business.licence.number}</p>
              <p className="text-sm">ABN {business.abn}</p>
            </div>
          </Reveal>
          <div className="prose-site">
            {/* PLACEHOLDER — replace with your own story: who you are, how you started, what you specialise in. Don't add years of experience or awards unless they're true. */}
            <h2 className="!mt-0">Who we are</h2>
            <p>We’re a team of licensed electricians who believe good electrical work should be safe, tidy and stress-free. We work across residential and commercial properties, from quick repairs and lighting upgrades to switchboards, EV chargers and full fit-outs.</p>
            <p>Our customers are homeowners, landlords, property managers, builders and business owners throughout Melbourne’s north and east. Whoever you are, you’ll get the same thing: a clear quote, an electrician who turns up when promised, and work done properly the first time.</p>
            <p className="rounded-md border border-dashed border-steel-300 bg-mist p-4 !text-[15px]">Placeholder: add your own story here — the people behind the business, how you work, and anything that sets you apart. Only include experience, qualifications or awards you can verify.</p>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <Container>
          <SectionHeading label="Our values" title="How we work" intro="Four things guide every job, whatever its size." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {values.map(({ icon: Icon, t, b }, i) => (
              <Reveal as="li" key={t} delay={(i % 2) * 80} className="flex gap-5 rounded-lg bg-white p-8 shadow-card ring-1 ring-ink/5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-ink text-volt"><Icon className="h-6 w-6" aria-hidden /></span>
                <div><h3 className="font-display text-xl font-bold text-ink">{t}</h3><p className="mt-2 leading-relaxed text-steel-600">{b}</p></div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-charcoal py-20 text-white sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-3">
          {[
            { icon: HardHat, t: 'Our commitment to safety', b: 'Electrical work is only “done” when it’s safe. We follow the Australian wiring rules, test our work before we leave, and issue a Certificate of Electrical Safety for prescribed work as required in Victoria.' },
            { icon: Building2, t: 'Residential & commercial expertise', b: 'Homes, rentals, offices, shops, cafés and light industrial sites. We understand the different demands of each — from family routines to trading hours.' },
            { icon: MapPin, t: 'Local to Melbourne’s north & east', b: 'We work across the Northern and Eastern Suburbs every day, so we know the housing stock, the councils and the common issues in your area.' },
          ].map(({ icon: Icon, t, b }) => (
            <Reveal key={t}>
              <Icon className="h-8 w-8 text-volt" aria-hidden />
              <h2 className="mt-5 font-display text-2xl font-bold">{t}</h2>
              <p className="mt-3 leading-relaxed text-steel-300">{b}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container className="flex flex-col items-start justify-between gap-8 rounded-lg bg-mist p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Customer service, start to finish</h2>
            <p className="mt-3 max-w-2xl text-lg text-steel-600">Have a question before you book? Want a second opinion on a quote? Our team is happy to talk it through.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact" arrow>Talk to Our Team</ButtonLink>
            <CallButton variant="outline-dark" />
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
