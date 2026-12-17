import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '../data/services';
import { servicePath } from '../data/services';
import { Img } from './ui';

export default function ServiceCard({ s }: { s: Service }) {
  const Icon = s.icon;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-card ring-1 ring-ink/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="img-zoom relative aspect-[16/10] overflow-hidden bg-charcoal">
        <Img k={s.image} />
        <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-md bg-ink/85 text-volt backdrop-blur">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold tracking-tight text-ink">
          <Link to={servicePath(s)} className="after:absolute after:inset-0 after:content-['']">{s.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-steel-600">{s.summary}</p>
        <div className="relative z-10 mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-sm font-semibold">
          <span className="inline-flex items-center gap-1 text-ink transition-colors group-hover:text-volt-dark">
            Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
          <Link to={`/contact?service=${encodeURIComponent(s.title)}`} className="rounded px-2 py-1 text-steel-600 underline-offset-4 hover:text-ink hover:underline">
            Request a quote
          </Link>
        </div>
      </div>
    </article>
  );
}
