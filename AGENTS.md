## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Engineering Workflow (Superpowers)

Follow the Superpowers skills on every task in this repository:
- New features or structural changes: start with `brainstorming` -> write a plan with `writing-plans` -> implement with `executing-plans` or `subagent-driven-development`.
- Bug fixes: use `systematic-debugging` before editing.
- Logic/utilities/data validation: follow `test-driven-development`.
- Before finishing any task: run `verification-before-completion` (`pnpm test`, `pnpm typecheck`, `pnpm build`).
- Baseline design spec & plans live in `docs/superpowers/specs/2026-12-11-portfolio-v1-design.md` and `docs/superpowers/plans/`.

## Project Conventions

- **Stack:** Astro 7.5, TypeScript (strict), Tailwind CSS v4, React 19, `pnpm`, Vitest.
- **Type safety:** `any` and lint/type suppression comments (`@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`) are strictly forbidden.
- **Languages:** All file names, symbols, types, comments, and commit messages in **English**; all visible UI text in **Brazilian Portuguese (`pt-BR`)**.
- **Data isolation:** Keep all portfolio content (profile, projects, experience, stack) strictly typed in `src/data/` and validated in `src/utils/dataValidation.ts`.
- **Architecture & Testing:** Prefer static Astro HTML/CSS; restrict React 19 islands (`client:idle` / `client:visible`) to client-stateful UI (`ArchitectureModal`, `CopyEmailButton`). Write Vitest tests only for pure utilities and data integrity (`src/utils/`, `src/data/`), not purely visual components.
- **Visual identity (`Matheus Dias` / `MD`):** Technical high-contrast Dark Mode — Obsidian base `#0A0C10`, surfaces `#12161F` / `#171C28`, `1px` borders `#1E2433`, Crimson accent `#E11D48` (`#F43F5E` hover, `#FB7185` accessible text), and `#22C55E` **exclusively** on the Hero availability badge dot. No generic AI purple gradients or skill percentage bars.
