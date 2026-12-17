import Seo from '../components/Seo';
import { PageHero } from '../components/Chrome';
import { Container } from '../components/ui';
import { business } from '../config/business';

const Note = () => (
  <p className="rounded-md border border-dashed border-steel-300 bg-mist p-4 !text-[15px]">
    Template only — this is a starting point, not legal advice. Have it reviewed so it reflects how your business actually collects and uses information and your actual terms of trade.
  </p>
);

export function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy" description={`How ${business.name} collects, uses and protects your personal information.`} path="/privacy-policy" />
      <PageHero title="Privacy Policy" crumbs={[{ name: 'Privacy Policy', path: '/privacy-policy' }]} />
      <section className="bg-white py-16 sm:py-20">
        <Container className="prose-site max-w-3xl">
          <Note />
          <h2>Who we are</h2>
          <p>{business.legalName} (ABN {business.abn}), trading as {business.name}, provides electrical services in Melbourne, Victoria. This policy explains how we handle personal information in line with the Australian Privacy Principles where they apply to us.</p>
          <h2>What we collect</h2>
          <p>When you request a quote or contact us, we collect the details you provide — such as your name, phone number, email address, suburb or site address, information about the job, and any photos you upload.</p>
          <h2>How we use it</h2>
          <ul><li>To respond to your enquiry and prepare quotes</li><li>To schedule and carry out work</li><li>To issue invoices, certificates and compliance records</li><li>To meet our legal and regulatory obligations</li></ul>
          <h2>Who we share it with</h2>
          <p>We don’t sell your information. We may share it with service providers that help us run the business (such as our form, email, accounting and scheduling providers), and with regulators where the law requires — for example, when lodging a Certificate of Electrical Safety.</p>
          <h2>Website data</h2>
          <p>[Describe any analytics, cookies or advertising tools the website uses, or state that none are used.]</p>
          <h2>Access and correction</h2>
          <p>You can ask to access or correct the personal information we hold about you by contacting us at {business.email} or {business.phone.display}.</p>
          <h2>Complaints</h2>
          <p>If you have a concern about how we’ve handled your information, please contact us first. If you’re not satisfied with our response, you can contact the Office of the Australian Information Commissioner (OAIC).</p>
          <p className="text-sm">Last updated: [date]</p>
        </Container>
      </section>
    </>
  );
}

export function Terms() {
  return (
    <>
      <Seo title="Terms & Conditions" description={`Website terms and conditions for ${business.name}.`} path="/terms" />
      <PageHero title="Terms & Conditions" crumbs={[{ name: 'Terms & Conditions', path: '/terms' }]} />
      <section className="bg-white py-16 sm:py-20">
        <Container className="prose-site max-w-3xl">
          <Note />
          <h2>Website use</h2>
          <p>The information on this website is general in nature and provided for convenience. It isn’t a substitute for advice about your specific property from a licensed electrician.</p>
          <h2>Quotes</h2>
          <p>Quotes are based on the information available at the time and are valid for [number] days unless stated otherwise. Variations may apply if the scope changes or unforeseen conditions are found on site; we’ll discuss any variation with you before proceeding.</p>
          <h2>Payment</h2>
          <p>[Set out your payment terms, deposits and accepted payment methods.]</p>
          <h2>Workmanship</h2>
          <p>[Describe any workmanship warranty you genuinely offer.] Nothing in these terms excludes your rights under the Australian Consumer Law.</p>
          <h2>Electrical safety</h2>
          <p>Electrical work in Victoria must be carried out by licensed electricians. A Certificate of Electrical Safety is issued for prescribed electrical work as required by Energy Safe Victoria.</p>
          <h2>Contact</h2>
          <p>{business.name} · {business.phone.display} · {business.email} · ABN {business.abn} · {business.licence.label} {business.licence.number}</p>
          <p className="text-sm">Last updated: [date]</p>
        </Container>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you were looking for could not be found." path="/404" noindex />
      <PageHero title="Page not found" intro="Sorry — that page doesn’t exist or has moved. Try one of the links below, or call us." crumbs={[{ name: '404', path: '/404' }]}>
        <div className="flex flex-wrap gap-3">
          <a href={import.meta.env.BASE_URL} className="inline-flex min-h-[48px] items-center rounded-md bg-volt px-6 font-display font-semibold text-ink">Back to home</a>
        </div>
      </PageHero>
    </>
  );
}
