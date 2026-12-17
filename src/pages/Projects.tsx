import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import Seo from '../components/Seo';
import { PageHero } from '../components/Chrome';
import { CTASection } from '../components/Sections';
import { Container, Img, PlaceholderTag, cx } from '../components/ui';
import { projects, projectCategories, type ProjectCategory } from '../data/projects';

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All');
  const [open, setOpen] = useState<number | null>(null);
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, step]);

  const current = open !== null ? list[open] : null;
  return (
    <>
      <Seo title="Electrical Projects Melbourne | Our Work" description="Browse residential, commercial, lighting, switchboard, renovation and outdoor electrical projects across Melbourne’s northern and eastern suburbs." path="/projects" />
      <PageHero title="Our Projects" intro="A selection of electrical work across Melbourne’s north and east. Filter by category and tap any project to view it full size." crumbs={[{ name: 'Projects', path: '/projects' }]} image={<Img k="lighting" eager />} />

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
              {(['All', ...projectCategories] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={filter === c}
                  className={cx('min-h-[44px] rounded-full px-5 text-[15px] font-medium transition', filter === c ? 'bg-ink text-white' : 'bg-mist text-steel-600 hover:bg-steel-300/50 hover:text-ink')}
                >
                  {c}
                </button>
              ))}
            </div>
            {projects.some((p) => p.placeholder) && <PlaceholderTag>Placeholder projects &amp; imagery — replace in src/data/projects.ts</PlaceholderTag>}
          </div>
          <ul className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {list.map((p, i) => (
              <li key={p.id} className="mb-5 break-inside-avoid">
                <button type="button" onClick={() => setOpen(i)} className="group block w-full overflow-hidden rounded-lg bg-white text-left shadow-card ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-lift">
                  <div className={cx('img-zoom relative overflow-hidden bg-charcoal', i % 3 === 0 ? 'aspect-[4/5]' : i % 3 === 1 ? 'aspect-[4/3]' : 'aspect-square')}>
                    <Img k={p.image} />
                    <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ink/70 text-white opacity-0 transition group-hover:opacity-100"><Expand className="h-4 w-4" aria-hidden /></span>
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-volt-dark">{p.category} · {p.suburb}</span>
                    <h2 className="mt-1 font-display text-lg font-bold text-ink">{p.title}</h2>
                    <p className="mt-1 text-sm text-steel-500">{p.summary}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[70] flex flex-col bg-ink/95 p-4 backdrop-blur sm:p-8" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm text-steel-400">{(open ?? 0) + 1} / {list.length}</p>
            <button type="button" onClick={() => setOpen(null)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close" autoFocus><X className="h-5 w-5" /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center py-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} className="absolute left-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Previous project"><ChevronLeft /></button>
            <div className="h-full max-h-[75vh] w-full max-w-5xl overflow-hidden rounded-lg"><Img k={current.image} eager className="object-contain" /></div>
            <button type="button" onClick={() => step(1)} className="absolute right-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Next project"><ChevronRight /></button>
          </div>
          <div className="mx-auto max-w-3xl text-center text-white" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm text-volt">{current.category} · {current.suburb}</p>
            <h2 className="mt-1 font-display text-2xl font-bold">{current.title}</h2>
            <p className="mt-2 text-steel-300">{current.summary}</p>
          </div>
        </div>
      )}
      <CTASection />
    </>
  );
}
