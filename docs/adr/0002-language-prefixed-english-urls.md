# Language-prefixed English URLs for every language

Every page lives under a language prefix, and the rest of the path is in English
for all languages: `/es/catalog/isaac-newton` and `/en/catalog/isaac-newton`.
Switching language only swaps the prefix, paths stay ASCII and memorable, and
adding a language adds no routes. The site root is a `noindex` shell that
redirects in the browser (static hosting can't negotiate languages), and each
page declares its other languages with `hreflang`.

## Considered Options

- **Spanish unprefixed, other languages prefixed** (`/catalogo`,
  `/en/catalogo`): kept the existing URLs, but the default language would be a
  special case in routing, links and the switcher.
- **Translated paths per language** (`/es/catalogo`, `/en/catalog`): nicer to
  read in each language, but needs per-language route files or a segment
  mapping, and the switcher has to translate the path, not just the prefix.

## Consequences

- Spanish readers see English paths and slugs (`nicolaus-copernicus`).
- All pre-i18n URLs broke; acceptable because the site wasn't public yet, so no
  redirects were added.
