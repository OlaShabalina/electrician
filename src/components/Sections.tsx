import { Link } from 'react-router-dom';
import { Star, ChevronDown, Search, Check, MapPin, Quote } from 'lucide-react';
import { useMemo, useState } from 'react';
import { business } from '../config/business';
import { testimonials } from '../data/testimonials';
import { northSuburbs, eastSuburbs, suburbs, suburbPath, type Suburb } from '../data/suburbs';
import type { FAQ } from '../data/services';
import { ButtonLink, CallButton, Container, Img, PlaceholderTag, SectionHeading, cx } from './ui';
import Reveal from './Reveal';

export function CTASection({ title = 'Need an Electrician in Melbourne?', text = 'Whether it’s a repair, installation, upgrade, or a new project, get in touch with our team for professional electrical services.' }: { title?: string; text?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="absolute inset-0 -z-10 opacity-60"><Img k="ctaBand" /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
      <Container>
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">{title}</h2>
          <p className="mt-5 text-lg text-steel-300">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/contact" arrow>Request a Free Quote</ButtonLink>
            <CallButton label={`Call Now · ${business.phone.display}`} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function FAQList({ faqs, className }: { faqs: FAQ[]; className?: string }) {
  return (
    <div className={cx('divide-y divide-ink/10 border-y border-ink/10', className)}>
      {faqs.map((f) => (
        <details key={f.q} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-lg font-semibold text-ink">
            {f.q}
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist transition group-open:rotate-180 group-open:bg-volt">
              <ChevronDown className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className="pb-5 pr-12 leading-relaxed text-steel-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function SuburbLink({ s, dark }: { s: Suburb; dark?: boolean }) {
  return (
    <li>
      <Link
        to={suburbPath(s)}
        className={cx(
          'flex min-h-[44px] items-center gap-2 rounded-md px-3 py-2 text-[15px] transition-colors',
          dark ? 'text-steel-300 hover:bg-white/5 hover:text-white' : 'text-steel-600 hover:bg-white hover:text-ink',
          s.page && (dark ? 'font-semibold text-white' : 'font-semibold text-ink'),
        )}
      >
        <MapPin className={cx('h-3.5 w-3.5 shrink-0', s.page ? 'text-volt' : 'opacity-40')} aria-hidden />
        {s.name}
      </Link>
    </li>
  );
}

export function SuburbGrid({ dark }: { dark?: boolean }) {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      {[
        { title: 'Northern Suburbs', list: northSuburbs },
        { title: 'Eastern Suburbs', list: eastSuburbs },
      ].map((g) => (
        <div key={g.title} className={cx('rounded-lg p-6 sm:p-8', dark ? 'bg-white/[.04] ring-1 ring-white/10' : 'bg-mist')}>
          <h3 className={cx('mb-4 font-display text-xl font-bold', dark ? 'text-white' : 'text-ink')}>{g.title}</h3>
          <ul className="grid grid-cols-2 gap-x-2 sm:grid-cols-3">
            {g.list.map((s) => <SuburbLink key={s.slug} s={s} dark={dark} />)}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** "Check if we service your area" — instant lookup against the suburb list. */
export function AreaChecker({ dark }: { dark?: boolean }) {
  const [q, setQ] = useState('');
  const match = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return null;
    return suburbs.filter((s) => s.name.toLowerCase().startsWith(t)).slice(0, 4);
  }, [q]);
  return (
    <div className={cx('rounded-lg p-6 sm:p-8', dark ? 'bg-volt text-ink' : 'bg-ink text-white')}>
      <label htmlFor="area-check" className="font-display text-xl font-bold">Check If We Service Your Area</label>
      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-steel-500" aria-hidden />
        <input
          id="area-check"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Start typing your suburb…"
          autoComplete="address-level2"
          className="field pl-12 text-ink"
        />
      </div>
      <div aria-live="polite" className="mt-4 min-h-[48px] text-[15px]">
        {match && match.length > 0 && (
          <ul className="space-y-2">
            {match.map((s) => (
              <li key={s.slug} className="flex flex-wrap items-center gap-2">
                <Check className="h-4 w-4" aria-hidden />
                <span>Yes — we service <strong>{s.name}</strong>.</span>
                <Link to={s.page ? suburbPath(s) : `/contact?suburb=${encodeURIComponent(s.name)}`} className="font-semibold underline underline-offset-4">
                  {s.page ? `Electrician ${s.name}` : 'Request a quote'}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {match && match.length === 0 && (
          <p>
            We don’t list that suburb yet, but we may still be able to help —{' '}
            <Link to={`/contact?suburb=${encodeURIComponent(q.trim())}`} className="font-semibold underline underline-offset-4">send us your job details</Link> and we’ll let you know.
          </p>
        )}
        {!match && <p className="opacity-70">We cover {suburbs.length}+ suburbs across Melbourne’s north and east.</p>}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-mist py-24 sm:py-32" aria-labelledby="reviews-h">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading label="Customer reviews" title={<span id="reviews-h">What Our Customers Say</span>} />
          {testimonials.some((t) => t.placeholder) && (
            <p className="max-w-sm text-sm text-steel-500">The cards below are layout placeholders. Replace them with genuine reviews in <code className="text-ink">src/data/testimonials.ts</code>.</p>
          )}
        </div>
        <ul className="mt-14 grid snap-x snap-mandatory auto-cols-[85%] grid-flow-col gap-5 overflow-x-auto pb-4 sm:auto-cols-[60%] md:grid-flow-row md:grid-cols-3 md:overflow-visible">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={i} delay={i * 90} className="snap-start">
              <figure className="flex h-full flex-col rounded-lg bg-white p-8 shadow-card ring-1 ring-ink/5">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className={cx('h-4 w-4', k < t.rating ? 'fill-volt text-volt' : 'text-steel-300')} aria-hidden />
                    ))}
                  </div>
                  {t.placeholder && <PlaceholderTag>Placeholder review</PlaceholderTag>}
                </div>
                <Quote className="mt-6 h-8 w-8 text-volt" aria-hidden />
                <blockquote className="mt-3 flex-1 text-[17px] leading-relaxed text-steel-600">{t.text}</blockquote>
                <figcaption className="mt-6 border-t border-ink/10 pt-5">
                  <span className="block font-display font-bold text-ink">{t.name}</span>
                  <span className="text-sm text-steel-500">{t.suburb} · {t.service}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
