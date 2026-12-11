# Portfolio v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir a v1 da one-page de portfólio do Matheus Henrique em Astro 7.5 + TypeScript strict + Tailwind CSS v4 + React 19 (apenas 2 ilhas), com estética Obsidiana + Crimson, 5 diagramas arquiteturais em SVG, Spotlight Filter não-destrutivo e modal de arquitetura acessível com abas.

**Architecture:** HTML/CSS estático em Astro para todas as 5 seções e os 5 cards do Bento Grid; dados 100% isolados e tipados em `src/data/`; um `<script>` nativo mínimo para o Spotlight Filter e fila de cliques pré-hidratação; apenas 2 ilhas React 19 (`ArchitectureModal` com `client:idle` e `CopyEmailButton` com `client:visible`); testes automatizados via `vitest` restritos a utilitários puros e validações de integridade de dados.

**Tech Stack:** Astro 7.5 (Fonts API nativa com `fontProviders.fontsource()`), React 19, Tailwind CSS v4 (`@tailwindcss/vite` + `@theme`), TypeScript strict (`astro/tsconfigs/strict`), Vitest, `pnpm`.

**Spec:** `docs/superpowers/specs/2026-12-11-portfolio-v1-design.md`

## Global Constraints
- Zero `any` types and zero lint/type suppression comments (`@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`).
- All file names, symbols, types, comments, and git commit messages in English; all visible UI text in Brazilian Portuguese (`lang="pt-BR"`).
- Exact palette: `#0A0C10`, `#12161F`, `#171C28`, `#1E2433`, `#E11D48`, `#F43F5E`, `#FB7185`, `#F1F5F9`, `#94A3B8`, `#7C8BA1`, `#22C55E` (exclusively on Hero availability dot).
- Typography: `Sora` (display), `IBM Plex Sans` (body), `IBM Plex Mono` (mono) via Astro 7 `fonts` + Tailwind v4 `@theme inline`.
- React 19 islands strictly limited to `ArchitectureModal` (`client:idle`) and `CopyEmailButton` (`client:visible`).
- Automated tests (`vitest`) strictly limited to pure utilities (`src/utils/*`) and data integrity validation (`src/data/*`).
- CV pointing to `/cv-matheus-henrique.pdf` with `download="CV-Matheus-Henrique.pdf"`; Scan Clean without external links; timeline `#experiencia` with the 4 approved items.

## Review Focus
1. Pre-hydration click on `"Ver arquitetura"` before `client:idle` mounts `ArchitectureModal` -> handled via `queueArchitectureOpen` / `consumePendingArchitectureOpen`.
2. Invalid or unsafe URLs in `src/data/` -> blocked by `validatePortfolioData`.
3. Duplicate IDs or incomplete diagram/decision/challenge data in projects -> blocked by `validatePortfolioData`.
4. Clipboard API unavailable or rejected -> handled cleanly by `copyTextToClipboard` returning `'error'`.
5. Unexpected values or multi-domain projects in Spotlight Filter -> handled by `parseProjectFilter` and `isProjectHighlighted`.

---

## Tasks
- [x] **Step 0:** Save design spec and implementation plan, commit initial files, and publish `portfolio-matheus` to GitHub.
- [x] **Task 1:** Configure Astro 7 fonts, Tailwind CSS v4 tokens, `vitest.config.ts`, `favicon.svg`, and remove template boilerplate.
- [x] **Task 2:** Implement strict TypeScript types (`src/data/types.ts`), `src/utils/dataValidation.ts` (TDD), and all typed data modules (`profile.ts`, `projects.ts`, `experience.ts`, `stack.ts`).
- [x] **Task 3:** Implement pure client utilities (`projectFilter.ts`, `architectureEvents.ts`, `clipboard.ts`) with TDD unit tests.
- [x] **Task 4:** Build `Layout.astro`, `Header.astro`, `HeroBlueprint.astro`, and `HeroSection.astro`.
- [x] **Task 5:** Build `ProjectDiagram.tsx`, `ProjectCard.astro`, and `ProjectsSection.astro` (Bento Grid + Spotlight Filter).
- [x] **Task 6:** Build React 19 islands `ArchitectureModal.tsx` (`client:idle`) and `CopyEmailButton.tsx` (`client:visible`).
- [x] **Task 7:** Build `ExperienceSection.astro`, `StackSection.astro`, `ContactSection.astro`, assemble `index.astro`, run `pnpm test`, `pnpm typecheck`, `pnpm build`, code audit, Playwright visual/functional verification, and push to GitHub.
