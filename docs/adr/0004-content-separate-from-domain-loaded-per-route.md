# Content separate from the domain, loaded per route and language

All written content (scientists, church events, enum labels and every feature's
interface text) lives in `src/content/` as TypeScript, apart from the domain
model in `src/domain/` (`@scientist`, `@church`, `@reference`). Content folders
are discovered with `import.meta.glob`, and each route's loader imports only
what its page shows, in the page's language. A Vite plugin builds a small
scientist index (what lists show) from the content at build time, so lists don't
load every scientist's facts.

The goal: content grows (scientists, languages) without the domain or features
growing, and a page never downloads another language or another page's content.

## Considered Options

- **Keep content in `@shared` next to the domain**: no work, but `@shared` was
  ~90% content, and every page bundled every scientist in every language.
- **JSON/YAML or Markdown content**: friendlier for prose and translators, but
  loses type checking while writing; TypeScript was preferred.
- **A committed, generated index** instead of the virtual module: visible in
  review, but can go stale; the plugin rebuilds it from the content every time.

## Consequences

- Features get data from route loaders, not hooks into global data; the
  chronology still loads every scientist (in one language), since it shows them
  all.
- Each language file lists its own translated Quotes, so citation links look
  them up in the page's own content; there is no global Quote lookup.
- A not-found scientist page gets its text through `notFound({ data })`.
- The build fails on invalid content (`ScientistListSchema` runs in the plugin),
  and so does dev when content breaks.
