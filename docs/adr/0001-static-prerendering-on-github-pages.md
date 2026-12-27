# Static prerendering with TanStack Start on GitHub Pages

The site needs full HTML per page for search engines and cacheable static
files, but stays on GitHub Pages, which can't run a server. So every route is
prerendered to HTML at build time with TanStack Start's static prerender mode,
and the app hydrates in the browser. Pages whose content can't be known at
build time (`/catalogo/random`, the 404 page) are `noindex` shells that
redirect in the browser.

## Considered Options

- **Request-time SSR on another host** (Cloudflare, Netlify, Vercel): adds
  nothing for SEO since all content is static data, and costs a host move.
- **A custom prerender script** on the plain Vite app: avoids a framework, but
  reimplements hydration, per-route head tags and the route list that Start
  already provides.

## Consequences

- Cache headers can't be customized: GitHub Pages serves everything with a
  fixed 10-minute `Cache-Control`, so hashed assets aren't `immutable`.
- AI crawler blocking is advisory only (meta tags, plus `robots.txt` in the
  `elc.github.io` root repo, since crawlers ignore it under `/cienciayfe/`).
  Enforcing it would need an edge layer like Cloudflare.
- Components can't read `window` while rendering, and layouts that depend on
  measured size (the Chronology timeline) render only in the browser.
