import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppRoutes } from '@/App.jsx';

// Used only at build time (scripts/prerender.mjs).
export function render(url) {
  return renderToString(<StaticRouter location={url}><AppRoutes /></StaticRouter>);
}
