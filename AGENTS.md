# AGENTS.md

## Architecture

- `src/app/`: app shell only (router, layout host, catch-all redirect). No pages.
- `src/features/<name>/`: one folder per feature. `index.tsx` exports an `AppFeature`; register it in `src/features/index.tsx`.
- `src/shared/`: cross-feature code, imported only through the `@shared` barrel.

## Styling

- SCSS, one file next to each component, nested with `&`. Global styles live in `src/styles/` (alias `@styles`).
- Class names follow BEM (`block__element--modifier`); enforced by `npm run lint:css`.
- Use the design tokens in `src/styles/_tokens.scss`; no hard-coded colors or spacing.

## Dependencies

- Pin exact versions (no `^`/`~`); `.npmrc` sets `save-exact=true`.

## Commits

- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `refactor:`, `chore(deps):`, ...).
- Before committing, look at the total lines changed and split the changeset into multiple small, atomic, semantic commits (one logical change each, every commit builds).
- Changes to `package.json` and `package-lock.json` go in their own commit, separate from code changes, so other commits stay small in lines changed. Use `chore(deps): ...` for that commit.
