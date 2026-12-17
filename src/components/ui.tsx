import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import type { ReactNode, ComponentProps } from 'react';
import { business } from '../config/business';
import { images, type ImageKey } from '../config/images';
import { asset } from '../lib/asset';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('mx-auto w-full max-w-site px-5 sm:px-8', className)}>{children}</div>;
}

type BtnVariant = 'volt' | 'dark' | 'outline-light' | 'outline-dark' | 'ghost-light';
const btnBase =
  'group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md px-6 py-3 font-display text-[15px] font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt';
const btnVariants: Record<BtnVariant, string> = {
  volt: 'bg-volt text-ink hover:bg-[#ffd21f] hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(245,196,0,.7)]',
  dark: 'bg-ink text-white hover:bg-charcoal hover:-translate-y-0.5',
  'outline-light': 'border border-white/30 text-white hover:border-white hover:bg-white/5',
  'outline-dark': 'border border-ink/20 text-ink hover:border-ink hover:bg-ink/[.03]',
  'ghost-light': 'text-white hover:text-volt px-2',
};

export function ButtonLink({ to, variant = 'volt', className, children, arrow }: { to: string; variant?: BtnVariant; className?: string; children: ReactNode; arrow?: boolean }) {
  return (
    <Link to={to} className={cx(btnBase, btnVariants[variant], className)}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />}
    </Link>
  );
}

export function CallButton({ variant = 'outline-light', className, label }: { variant?: BtnVariant; className?: string; label?: string }) {
  return (
    <a href={`tel:${business.phone.href}`} className={cx(btnBase, btnVariants[variant], className)}>
      <Phone className="h-4 w-4" aria-hidden />
      {label ?? business.phone.display}
    </a>
  );
}

export function Label({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={cx('mb-4 inline-flex items-center gap-2 font-display text-sm font-semibold', light ? 'text-volt' : 'text-steel-600')}>
      <span className="inline-block h-2 w-2 rotate-45 bg-volt" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeading({ label, title, intro, light, center, as: As = 'h2' }: { label?: string; title: ReactNode; intro?: ReactNode; light?: boolean; center?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <div className={cx('max-w-3xl', center && 'mx-auto text-center')}>
      {label && <Label light={light}>{label}</Label>}
      <As className={cx('font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.025em]', light ? 'text-white' : 'text-ink')}>{title}</As>
      {intro && <p className={cx('mt-5 text-lg leading-relaxed', light ? 'text-steel-300' : 'text-steel-600')}>{intro}</p>}
    </div>
  );
}

export function Img({ k, className, eager, sizes, ...rest }: { k: ImageKey; className?: string; eager?: boolean; sizes?: string } & Omit<ComponentProps<'img'>, 'src' | 'alt'>) {
  const im = images[k];
  return (
    <img
      src={asset(im.src)}
      alt={im.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      width={1600}
      height={1000}
      sizes={sizes}
      className={cx('h-full w-full object-cover', className)}
      {...rest}
    />
  );
}

export function PlaceholderTag({ children = 'Sample — replace before launch' }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm bg-volt/90 px-2 py-0.5 text-[11px] font-semibold text-ink">{children}</span>
  );
}
