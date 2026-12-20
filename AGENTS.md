# AGENTS.md

## Architecture

- `src/app/`: app shell only (router, layout host, catch-all redirect). No pages.
- `src/features/<name>/`: one folder per feature. `index.tsx` exports an `AppFeature`; register it in `src/features/index.tsx`.
- `src/shared/`: cross-feature code, imported only through the `@shared` barrel.
- Feature data (static content, seed lists, images) lives in a `data/` subfolder of its feature, not next to components.
- Feature components live in `components/<Name>/` (one folder per component with its `.tsx` and `.scss`), exported through `components/index.ts`. Feature hooks live in `hooks/`, exported through `hooks/index.ts`.
- Always import from a folder's barrel (`index.ts`) when one exists, never from a file inside it, including between sibling components (`from "../index.js"`). Every folder of modules (`components/`, `hooks/`, `data/`, ...) has a barrel.

## Components

- Keep logic out of the returned TSX: compute class names, conditionals and derived values in local variables before `return`.

## TypeScript

- Enums are `as const` objects with a same-named derived type; no `enum` keyword, no bare string-literal arrays:

  ```ts
  export const Status = { Pending: "PENDING", Active: "ACTIVE" } as const;
  export type Status = (typeof Status)[keyof typeof Status];
  ```

## Styling

- SCSS, one file next to each component, nested with `&`. Global styles live in `src/styles/` (alias `@styles`).
- Class names follow BEM (`block__element--modifier`); enforced by `npm run lint:css`.
- Use the design tokens in `src/styles/_tokens.scss`; no hard-coded colors or spacing.
- Layout is mobile first and desktop friendly using native CSS grid only: prefer `display: grid` with grid templates over flexbox, and never use media queries or container queries (container units like `cqi` are fine for sizing). Responsiveness comes from intrinsic grid sizing (`auto-fit`/`auto-fill`, `minmax()`, `min()`, `clamp()`).
- Never cause horizontal scroll: no `vw` widths or viewport breakouts, grids use `minmax(min(<size>, 100%), 1fr)`, large headings use `clamp()`.

## Dependencies

- Pin exact versions (no `^`/`~`); `.npmrc` sets `save-exact=true`.

## Commits

- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `refactor:`, `chore(deps):`, ...).
- Before committing, look at the total lines changed and split the changeset into multiple small, atomic, semantic commits (one logical change each, every commit builds).
- Changes to `package.json` and `package-lock.json` go in their own commit, separate from code changes, so other commits stay small in lines changed. Use `chore(deps): ...` for that commit.
