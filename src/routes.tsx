import type { ReactElement } from 'react';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import About from './pages/About';
import Projects from './pages/Projects';
import ServiceAreas from './pages/ServiceAreas';
import SuburbPage from './pages/SuburbPage';
import Contact from './pages/Contact';
import { Privacy, Terms } from './pages/Legal';
import { detailServices, servicePath } from './data/services';
import { suburbPages, suburbPath } from './data/suburbs';
import { business } from './config/business';

export type RouteDef = { path: string; element: ReactElement; priority: number; changefreq: 'weekly' | 'monthly' | 'yearly' };

/** Single source of truth for pages — used by the router, the prerenderer and the sitemap. */
export const routes: RouteDef[] = [
  { path: '/', element: <Home />, priority: 1.0, changefreq: 'weekly' },
  { path: '/services', element: <Services />, priority: 0.9, changefreq: 'monthly' },
  ...detailServices
    .filter((s) => s.id !== 'emergency' || business.emergency.offered)
    .map((s) => ({ path: servicePath(s), element: <ServiceDetail service={s} />, priority: 0.9, changefreq: 'monthly' as const })),
  { path: '/about', element: <About />, priority: 0.6, changefreq: 'yearly' },
  { path: '/projects', element: <Projects />, priority: 0.7, changefreq: 'monthly' },
  { path: '/service-areas', element: <ServiceAreas />, priority: 0.8, changefreq: 'monthly' },
  ...suburbPages.map((s) => ({ path: suburbPath(s), element: <SuburbPage suburb={s} />, priority: 0.8, changefreq: 'monthly' as const })),
  { path: '/contact', element: <Contact />, priority: 0.9, changefreq: 'yearly' },
  { path: '/privacy-policy', element: <Privacy />, priority: 0.2, changefreq: 'yearly' },
  { path: '/terms', element: <Terms />, priority: 0.2, changefreq: 'yearly' },
];
