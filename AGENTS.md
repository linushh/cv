# AGENTS.md

Personal CV website. Fun side project, not a product — keep changes simple and pragmatic.

Detailed rules live in [`.agent/wiki/rules/`](.agent/wiki/rules/) — read the relevant file before starting work.

## Commands

`npm run dev` (localhost:5173/cv/) · `npm run build` (verify after changes) · `npm run preview` · `npm run lint` · `npm test`
See [commands.md](.agent/wiki/rules/commands.md).

## Stack

Vue 3 · Vite 5 (base `/cv/`, `@` → `src/`) · Vue Router 4 · Pinia · vue-i18n 11 (legacy) · Font Awesome 6
See [stack.md](.agent/wiki/rules/stack.md).

## Structure

`src/views/` pages · `src/components/` shared · `src/locales/` translations · `src/service/` data · `src/stores/` Pinia · `src/assets/` css+images
See [structure.md](.agent/wiki/rules/structure.md).

## Conventions

Plain JS (no TS) · `@` alias for imports · match existing file style · no new deps without asking · no co-author trailers in git commits
See [conventions.md](.agent/wiki/rules/conventions.md).

## i18n

All user-facing strings in all 4 locales (en/sv/fr/de) · legacy mode: `$t('key', [value])` list interpolation only
See [i18n.md](.agent/wiki/rules/i18n.md).

## Code Quality

Small files, no dead code · reusable components in `src/components/` · `<style scoped>` everywhere · views compose, don't repeat markup
See [code-quality.md](.agent/wiki/rules/code-quality.md).

## Agent Artifacts

- `.agent/wiki/` — project knowledge base (committed)
- `.sdd/` — spec-driven development (managed by `sdd` skill, gitignored)
