# Features own their route data; the shell is wiring

Each feature's `route.ts` exports its loader and head (and its nav link), and
its text holds its page meta and nav label. Route files in `src/app/routes/`
only bind a URL to a feature: `{ ...scientistRoute, component, notFound }`. The
nav labels reach every page through files the `nav-labels` Vite plugin generates
and commits (`src/content/ui/navigation/*.gen.ts`).

The goal: a feature's data, words and head live in one folder, so changing what
a page shows is one place, and `src/app` keeps no page knowledge.

## Considered Options

- **Loaders in route files** (the previous rule): one place for every URL's
  data, but each page's data shape was decided in the shell and read back
  through a hook per field.
- **Features export whole route options, components included**: shortest route
  files, but the router only code-splits components named in the route file, so
  every page would land in the main chunk.
- **Nav labels in each feature's text, all loaded by the layout**: no generator,
  but every page would download every feature's text.
- **A virtual module for the labels**, like `virtual:scientist-index`: nothing
  to go stale, but invisible in review; the committed files show label changes
  and type the link ids for `tsc`.

## Consequences

- Route files only name components; loaders, heads and nav links are imported.
- The shell still orders the nav: `AppLayout` lists the features' links.
- The generated nav files must be regenerated (any dev or build run) after a
  feature's `nav` changes; they're ignored by Prettier and ESLint.
