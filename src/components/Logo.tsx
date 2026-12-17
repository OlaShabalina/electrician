import { Link } from 'react-router-dom';
import { business } from '../config/business';
import { cx } from './ui';

/** Text wordmark generated from the business name. Replace with an <img> of your logo if you have one:
 *  <img src={asset('images/logo.svg')} alt={business.name} className="h-9 w-auto" /> */
export default function Logo({ light = true, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cx('group flex items-center gap-2.5', className)} aria-label={`${business.name} — home`}>
      <span className="grid h-10 w-10 place-items-center rounded-md bg-volt transition-transform duration-300 group-hover:-rotate-6">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path d="M13.5 2 5 13.5h6L9.5 22 19 10h-6l.5-8z" fill="#0D0F11" />
        </svg>
      </span>
      <span className={cx('font-display text-[17px] font-extrabold leading-none tracking-tight', light ? 'text-white' : 'text-ink')}>
        {business.name}
        <span className={cx('mt-1 block text-[11px] font-medium tracking-normal', light ? 'text-steel-400' : 'text-steel-500')}>Electrical Contractor · Melbourne</span>
      </span>
    </Link>
  );
}
