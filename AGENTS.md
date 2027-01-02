# AGENTS.md

## Architecture

- `src/app/`: app shell only. It owns every URL: the TanStack Router file-based
  routes (`src/app/routes/`, one file per URL, e.g. `$lang/catalog/$slug.tsx`;
  the Vite plugin generates `routeTree.gen.ts`, which is committed and never
  edited by hand), the layout that places the widgets and orders the nav links,
  and the catch-all redirect. No pages and no loading: a route file is wiring,
  `createFileRoute(id)({ ...homeRoute, component: HomePage })`. Components stay
  named in the route file so the router can split them into their own chunk.
- `src/features/<name>/`: one folder per feature (one routed page each).
  `index.ts` exports its page component and what its `route.ts` exports;
  re-export the page from `src/features/index.ts` and add a route file for it in
  `src/app/routes/`. Routes import a feature through its own alias
  (`@features/catalog`), never the `src/features/index.ts` barrel, so each
  route's chunk holds only its feature.
- Every feature has `page.tsx` and `page.scss` at its root: the page that
  composes the feature's components. The feature's `index.ts` imports only root
  files (`./page.js`), never from subfolders. Both are enforced by ESLint
  (`local/require-files` and `no-restricted-imports`).
- A feature's `route.ts` owns its page's data: `<feature>Route` (`loader`,
  loading through `@content` only what the page shows, in its language, and
  `head`, through `@seo`) and, if the page is in the site nav, `<feature>Nav`
  (its link; the label is the `nav` in its text). Its components read the
  loader's data through one hook, `use<Feature>Page()`.
- `src/widgets/<name>/`: pieces of the shell with real behavior but no page
  (`language`: the picker and suggestion; `navigation`: the site nav). They
  follow the feature rules, except they have no `page.tsx` and their `index.ts`
  exports only from `./components/index.js`. Only `src/app/` imports them,
  through their own alias (`@widgets/navigation`); widgets and features never
  import each other. A widget that hosts another takes it as `children`,
  composed by the shell.
- `src/domain/<entity>/`: the domain model, one alias per entity (`@scientist`,
  `@church`, `@reference`): schemas, types and the behavior on them, in plain
  TypeScript with no React hooks and no content. Entities may import each other
  and `@shared`, never `@content`.
- `src/content/` (`@content`): everything written, in TypeScript files:
  scientists (`scientists/<slug>/facts.ts` plus one `<language>.ts` each),
  church events, enum labels (`labels/`) and each feature's interface text
  (`ui/<feature>/`, with its schema in `types.ts`), including its page `meta`
  and nav labels (`nav`). The `nav-labels` Vite plugin projects every feature's
  `nav` into `ui/navigation/*.gen.ts` (one file per language, plus `ids.gen.ts`
  typing the link ids), committed and never edited by hand, like the route tree.
  Folders are discovered with `import.meta.glob` and loaded per language on
  demand; the barrel exports only loaders and types. Adding a scientist is
  adding a folder. The `virtual:scientist-index` Vite plugin (`vite/`) builds
  the summaries lists show and checks all content at build time. `all.ts` files
  load everything at once, for that plugin and `scripts/` only.
- `src/shared/`: generic cross-feature code, imported only through the `@shared`
  barrel, except language code (`src/shared/i18n/`), which has its own `@i18n`
  barrel so language-related imports stand apart, and page heads
  (`src/shared/seo/`, `@seo`): title, canonical URL, language alternates and
  social previews, from a page's meta and its route match.
- Non-text feature data (seed lists, derived structures) lives in a `data/`
  subfolder of its feature, not next to components. Text goes in `@content`.
- Feature components live in `components/<Name>/` (one folder per component with
  its `.tsx` and `.scss`), exported through `components/index.ts`. Feature hooks
  live in `hooks/`, exported through `hooks/index.ts`.
- Always import from a folder's barrel (`index.ts`) when one exists, never from
  a file inside it, including between sibling components (`from "../index.js"`).
  Every folder under `src/` has a barrel, including each component folder. A
  barrel only imports files in its own folder or the barrel of a direct
  subfolder (`./<folder>/index.js`), never deeper (enforced by
  `no-restricted-imports`).
- Features never import from other features (neither relative paths nor
  `@features`, which is only for `src/app/`). Anything two features need lives
  in the domain, `@content` or `@shared`. Link to other pages by typed path
  (`<Link to="/$lang/catalog/$slug/" params={{ lang, slug }}>`):
  `src/router.d.ts` registers the router, so an unknown path or missing param
  fails `tsc`.
- Import boundaries are enforced by ESLint (`eslint-plugin-boundaries`,
  configured in `eslint/rules/architecture-boundaries.js`, run with
  `npm run lint`); barrel presence by the local `local/require-barrel` rule in
  `eslint/rules/custom/`. Lint runs as part of `npm run build`.

## Formatting

- Comments wrap at 80 columns (`max-len` on comment lines); Prettier doesn't
  rewrap comments, so wrap them by hand.
- Markdown prose wraps at 80 columns: Prettier rewraps it (`proseWrap: "always"`
  in `.prettierrc.json`), so `npm run format` fixes it and `format:check` fails
  on unwrapped files. Headings and bare URLs can't wrap and may run longer.
- Prettier formats everything (`npm run format`); `npm run build` fails on
  unformatted files (`format:check`). Don't hand-format around it, e.g. one
  object property per line.

## Components

- Code files have at most 150 lines (`max-lines`); split by responsibility.
  Content (`src/content/` and `data/` folders) is exempt.
- At most one exported React component per `.tsx` file (enforced by
  `local/single-component-export`); a second one gets its own component folder.
- A component's private custom hooks live in a `hooks.ts` next to it, not in the
  `.tsx`; hooks shared across the feature go in the feature's `hooks/` folder.
- Keep logic out of the returned TSX: compute class names, conditionals and
  derived values in local variables before `return`. JSX braces (and spread
  props) hold only (`local/jsx-plain-expressions`):
  - variables and member access, including a plain index (`{labels.nav}`,
    `{fragments[index]}`), and literals;
  - a call on those with plain arguments (`{list.keyOf(item)}`,
    `{isShown(index)}`), so name the helper for what it answers;
  - `{flag && <Element />}`, where `flag` is a named boolean (never a number:
    `0 &&` renders `0`).

  No ternaries, templates, arithmetic, nested calls, inline handlers or object
  literals. A list row that needs its own handler becomes its own component.

- A `.map` that renders elements returns one element straight from an arrow with
  no body (`local/jsx-map-component`): a plain tag is fine, but a row with logic
  becomes a component. Don't wrap a single HTML tag in a component just to
  satisfy this.
- Never pick elements with a ternary (`local/jsx-no-ternary`): show or hide one
  element with `flag && <Element />`, and choose between two with a component
  that picks its output with early `if` returns.
- Don't add a type or a component only to get under a limit: group parameters or
  props when they form a real concept, and split a function where a piece
  deserves its own name.

## TypeScript

- Enums are `as const` objects with a same-named derived type; no `enum`
  keyword, no bare string-literal arrays:

  ```ts
  export const Status = { Pending: "PENDING", Active: "ACTIVE" } as const;
  export type Status = (typeof Status)[keyof typeof Status];
  ```

- No `interface` (lint error) except in `*.d.ts` ambient declarations, which
  need declaration merging. Data shapes are Zod schemas with `z.infer` types;
  other object types (component props, callbacks) are named `type` aliases,
  never inline object types.
- Zod schemas (and the types inferred from them) live in the folder's
  `types.ts`, at most one per folder. Only `types.ts` files may import `zod`
  (enforced by `boundaries/dependencies`). Object schemas are always
  `z.strictObject` (`z.object`, `z.looseObject`, `.loose()`, `.passthrough()`
  are lint errors) with at most 8 fields; group related fields into named nested
  schemas rather than mixing many flat fields with nested ones. Never make
  schema fields nullable (`.nullable()`/`.nullish()` are lint errors): model
  each alternative as its own named schema and join them with `z.union`.
  Consumers either take the specific variant (e.g. `VerifiedReference`) or
  narrow with a schema-backed type guard (e.g. `isVerifiedReference`), never
  with `"field" in value`.
- Document schemas and their fields with `.describe()` or `.meta()`, never
  comments (enforced by `local/describe-schemas` in `types.ts` files).
- Prefer discriminated unions over boolean flags when the flag changes what else
  is true about the value (e.g. a `verified: true` variant that carries its
  sources, and an unverified one that doesn't). This is a guideline, not a lint
  rule: a plain boolean is fine when nothing else depends on it.

## Styling

- SCSS, one file next to each component, nested with `&`. Global styles live in
  `src/styles/` (alias `@styles`).
- Class names follow BEM (`block__element--modifier`); enforced by
  `npm run lint:css`.
- Select elements only by class and pseudo-class: no tag or id selectors
  (`selector-max-type`/`selector-max-id`). Give the element a BEM class instead.
  The only exception is `src/styles/_reset.scss`.
- Use the design tokens in `src/styles/_tokens.scss`; no hard-coded colors or
  spacing.
- Layout is mobile first and desktop friendly using native CSS grid only: prefer
  `display: grid` with grid templates over flexbox, and never use media queries
  or container queries (container units like `cqi` are fine for sizing).
  Responsiveness comes from intrinsic grid sizing (`auto-fit`/`auto-fill`,
  `minmax()`, `min()`, `clamp()`).
- Never cause horizontal scroll: no `vw` widths or viewport breakouts, grids use
  `minmax(min(<size>, 100%), 1fr)`, large headings use `clamp()`.

## Dependencies

- Pin exact versions (no `^`/`~`); `.npmrc` sets `save-exact=true`.

## Commits

- Never commit unless told to. Leave changes uncommitted for review; the split
  into commits is planned as a draft and done only when asked.
- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`,
  `fix:`, `refactor:`, `chore(deps):`, ...).
- Before committing, look at the total lines changed and split the changeset
  into multiple small, atomic, semantic commits (one logical change each, every
  commit builds).
- Changes to `package.json` and `package-lock.json` go in their own commit,
  separate from code changes, so other commits stay small in lines changed. Use
  `chore(deps): ...` for that commit.
- Keep history linear (no merge commits). Push to `origin` once the commits are
  made.
