import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

// Used at build time by scripts/prerender.mjs: returns the real HTML for a route plus its JSON-LD blocks.
export function render(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  globalThis.__SEO_LD = [];
  const html = renderToString(<StaticRouter location={base + path} basename={base}><App /></StaticRouter>);
  return { html, ld: globalThis.__SEO_LD };
}
