import { Link } from 'react-router-dom';
import { Mail, Phone, Clock, MapPin } from 'lucide-react';
import { business } from '../config/business';
import { visibleServices } from '../lib/visible';
import { northSuburbs, eastSuburbs, suburbPath } from '../data/suburbs';
import { servicePath } from '../data/services';
import Logo from './Logo';
import { Container } from './ui';
import { navItems } from './Header';

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 font-display text-sm font-bold text-white">{title}</h2>
      <ul className="space-y-2.5 text-[15px] text-steel-400">{children}</ul>
    </div>
  );
}
const linkCls = 'transition-colors hover:text-volt';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink pb-28 pt-20 text-steel-400 lg:pb-10">
      <Container>
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed">{business.description}</p>
            <ul className="mt-8 space-y-3 text-[15px]">
              <li>
                <a href={`tel:${business.phone.href}`} className="flex items-center gap-3 font-display text-xl font-bold text-white hover:text-volt">
                  <Phone className="h-5 w-5 text-volt" aria-hidden /> {business.phone.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="flex items-center gap-3 hover:text-volt">
                  <Mail className="h-4 w-4 text-volt" aria-hidden /> {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-volt" aria-hidden />
                <span>{business.address.street ? `${business.address.street}, ${business.address.locality} ${business.address.region} ${business.address.postcode}` : 'Servicing Melbourne’s Northern & Eastern Suburbs'}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-volt" aria-hidden />
                <span>
                  {business.hours.map((h) => (
                    <span key={h.days} className="block">{h.days}: {h.time}</span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            <Col title="Quick links">
              {navItems.map((n) => <li key={n.to}><Link className={linkCls} to={n.to}>{n.label}</Link></li>)}
              <li><Link className={linkCls} to="/contact">Get a Free Quote</Link></li>
            </Col>
            <Col title="Services">
              {visibleServices().map((s) => <li key={s.id}><Link className={linkCls} to={servicePath(s)}>{s.title}</Link></li>)}
            </Col>
            <Col title="Northern Suburbs">
              {northSuburbs.map((s) => <li key={s.slug}><Link className={linkCls} to={suburbPath(s)}>{s.name}</Link></li>)}
            </Col>
            <Col title="Eastern Suburbs">
              {eastSuburbs.map((s) => <li key={s.slug}><Link className={linkCls} to={suburbPath(s)}>{s.name}</Link></li>)}
            </Col>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {business.legalName}. ABN {business.abn}. {business.licence.label} {business.licence.number}.
          </p>
          <ul className="flex gap-6">
            <li><Link className={linkCls} to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className={linkCls} to="/terms">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
