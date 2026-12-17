import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import App from './App';
import { routes } from './routes';
import { business } from './config/business';

export { routes, business };

/** `url` is the route path (e.g. /contact); the base path is added here. */
export function render(route: string) {
  const url = import.meta.env.BASE_URL.replace(/\/$/, '') + route;
  const ctx: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={ctx}>
      <StaticRouter location={url} basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  const h = ctx.helmet!;
  const head = [h.title.toString(), h.meta.toString(), h.link.toString(), h.script.toString()].join('\n    ');
  return { html, head };
}
