import { Phone, Mail, Clock, MapPin, Siren } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { PageHero } from '../components/Chrome';
import QuoteForm from '../components/QuoteForm';
import { Container, Img } from '../components/ui';
import { business } from '../config/business';
import { electricianSchema } from '../lib/schema';

export default function Contact() {
  return (
    <>
      <Seo title="Get a Free Electrical Quote | Contact Us" description={`Request a free electrical quote from ${business.name}. Servicing homes and businesses across Melbourne’s Northern and Eastern Suburbs. Call ${business.phone.display}.`} path="/contact" schema={[electricianSchema()]} />
      <PageHero title="Get a Free Electrical Quote" intro="Tell us about your electrical project and our team will get back to you." crumbs={[{ name: 'Contact', path: '/contact' }]} image={<Img k="powerpoints" eager />} />

      <section className="bg-mist py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <QuoteForm />
          <aside className="space-y-5">
            <div className="rounded-lg bg-ink p-7 text-white">
              <h2 className="font-display text-xl font-bold">Prefer to talk?</h2>
              <a href={`tel:${business.phone.href}`} className="mt-5 flex items-center gap-3 font-display text-3xl font-extrabold hover:text-volt">
                <Phone className="h-6 w-6 text-volt" aria-hidden /> {business.phone.display}
              </a>
              <a href={`mailto:${business.email}`} className="mt-4 flex items-center gap-3 text-steel-300 hover:text-volt">
                <Mail className="h-5 w-5 text-volt" aria-hidden /> {business.email}
              </a>
            </div>
            <div className="rounded-lg bg-white p-7 shadow-card ring-1 ring-ink/5">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink"><Clock className="h-5 w-5 text-volt-dark" aria-hidden /> Business hours</h2>
              <dl className="mt-4 space-y-2 text-[15px]">
                {business.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4"><dt className="text-steel-500">{h.days}</dt><dd className="text-right font-semibold text-ink">{h.time}</dd></div>
                ))}
              </dl>
              {business.emergency.offered && (
                <p className="mt-5 flex gap-2 rounded-md bg-mist p-3 text-sm text-steel-600"><Siren className="h-5 w-5 shrink-0 text-red-600" aria-hidden />{business.emergency.availability}</p>
              )}
            </div>
            <div className="rounded-lg bg-white p-7 shadow-card ring-1 ring-ink/5">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink"><MapPin className="h-5 w-5 text-volt-dark" aria-hidden /> Service area</h2>
              <p className="mt-3 text-[15px] text-steel-600">We service Melbourne’s Northern and Eastern Suburbs. <Link to="/service-areas" className="font-semibold text-ink underline underline-offset-4">See all suburbs</Link>.</p>
              <div className="mt-5 aspect-[4/3] overflow-hidden rounded-md bg-mist">
                {business.mapEmbedUrl ? (
                  <iframe title={`Map of ${business.name} service area`} src={business.mapEmbedUrl} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                ) : (
                  <div className="bolt-grid relative grid h-full place-items-center bg-charcoal p-6 text-center text-sm text-steel-300">
                    <div>
                      <MapPin className="mx-auto h-8 w-8 text-volt" aria-hidden />
                      <p className="mt-2 font-semibold text-white">Google Map placeholder</p>
                      <p className="mt-1">Add your embed URL as <code>mapEmbedUrl</code> in the config.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
