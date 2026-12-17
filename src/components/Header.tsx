import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { business } from '../config/business';
import Logo from './Logo';
import { ButtonLink, Container, cx } from './ui';

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/service-areas', label: 'Service Areas' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === '/' && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={cx(
        'fixed inset-x-0 z-50 transition-all duration-300',
        business.placeholderMode ? 'top-[34px]' : 'top-0',
        overHero ? 'bg-transparent' : 'bg-ink/95 shadow-[0_1px_0_rgba(255,255,255,.06)] backdrop-blur-md',
      )}
    >
      <Container className={cx('flex items-center justify-between gap-6 transition-all duration-300', scrolled ? 'h-[68px]' : 'h-[84px]')}>
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end={n.to === '/'}
                  className={({ isActive }) =>
                    cx('relative rounded px-3 py-2 text-[15px] font-medium transition-colors', isActive ? 'text-volt' : 'text-white/80 hover:text-white')
                  }
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={`tel:${business.phone.href}`} className="flex items-center gap-2 font-display text-[15px] font-semibold text-white hover:text-volt">
            <Phone className="h-4 w-4 text-volt" aria-hidden />
            {business.phone.display}
          </a>
          <ButtonLink to="/contact" className="min-h-[44px] px-5">Get a Free Quote</ButtonLink>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <a href={`tel:${business.phone.href}`} className="grid h-11 w-11 place-items-center rounded-md bg-volt text-ink" aria-label={`Call ${business.phone.display}`}>
            <Phone className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-md border border-white/20 text-white"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        className={cx(
          'fixed inset-x-0 bottom-0 bg-ink transition-all duration-300 lg:hidden',
          business.placeholderMode ? 'top-[118px]' : 'top-[84px]',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <Container className="flex h-full flex-col overflow-y-auto pb-10 pt-4">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {navItems.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="flex items-center justify-between py-4 font-display text-2xl font-bold text-white">
                    {n.label}
                    <ArrowRight className="h-5 w-5 text-volt" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3">
            <ButtonLink to="/contact">Get a Free Quote</ButtonLink>
            <a href={`tel:${business.phone.href}`} className="flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/25 font-display font-semibold text-white">
              <Phone className="h-4 w-4" /> Call {business.phone.display}
            </a>
          </div>
          <p className="mt-8 text-sm text-steel-400">{business.hours[0].days}: {business.hours[0].time}</p>
        </Container>
      </div>
    </header>
  );
}
