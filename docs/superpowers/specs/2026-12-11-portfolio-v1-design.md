# Design Doc — Portfólio v1 (Matheus Henrique)

## 1. Objetivo, Público e Anti-Objetivos
- **Por quê:** Converter **tech recruiters de empresas médio/grande porte** e **contratantes de freelance** nos primeiros 30 segundos, unindo impacto visual imediato a prova concreta de engenharia (arquitetura real, métricas e segurança) que leve direto aos projetos e ao contato.
- **Objetivos:**
  - Site one-page estático ultra-rápido em **Astro 7.5**, **TypeScript strict**, **Tailwind CSS v4** e **React 19** apenas em ilhas pontuais.
  - Visual Dark Mode técnico de alto contraste com identidade própria em **Obsidiana + Crimson**, sem cara de template genérico de IA.
  - Todos os dados textuais isolados em `src/data/` com interfaces estritas e validados por testes automatizados.
- **Não-objetivos (v1):** Blog/CMS, multi-idioma (i18n), formulário de contato com back-end, animações pesadas de scroll-reveal, testes de componentes puramente visuais.
- **Anti-objetivos:** Gradientes roxos/blur decorativos, barras de porcentagem de skills, cards idênticos estilo SaaS, eyebrows ALL-CAPS repetitivos acima de todo título, links quebrados ou `any`/supressões de lint.

## 2. Abordagens Consideradas e Escolha
1. **Abordagem A (Blueprint Técnico Assimétrico):** Hero 2 colunas + Bento estático + 2 ilhas React (`ArchitectureModal` e `CopyEmailButton`). Simples e rápido, mas sem filtro de domínio nem organização por abas no modal.
2. **Abordagem B (Manifesto Tipográfico):** Hero 1 coluna tipográfica puxando o Bento acima da dobra. Mais silencioso, porém com menor impacto visual imediato no Hero.
3. **Abordagem C (Showcase Interativo):** Filtro destrutivo no Bento + abas no modal. O filtro tradicional quebraria a assimetria com 5 cards.
- **Escolhida — Híbrido A + C Polida:** Mantém o Hero 2 colunas e os 5 cards **100% estáticos fixos no Bento Grid**, adicionando um **Spotlight Filter** não-destrutivo (destaca em Crimson os cards do domínio escolhido e atenua os demais sem alterar o grid) e **abas no modal de arquitetura** (`Visão Geral` aberta por padrão, `Diagrama de Fluxo` e `Decisões & Desafios`).

## 3. Sistema Visual (Design Tokens)
Configurado em `src/styles/global.css` com `@theme` / `@theme inline` do Tailwind CSS v4:

- **Paleta:**
  - `--color-obsidian: #0A0C10` (fundo base)
  - `--color-surface: #12161F` (cards, modal, blueprint)
  - `--color-surface-elevated: #171C28` (hover de superfície / abas inativas)
  - `--color-border: #1E2433` (bordas estruturais `1px`)
  - `--color-crimson: #E11D48` (CTAs primários, borda ativa do Spotlight, caminho crítico nos SVGs)
  - `--color-crimson-hover: #F43F5E` (hover de CTAs primários)
  - `--color-crimson-soft: #FB7185` (texto/links/tags de destaque no dark — contraste ~6.7:1)
  - `--color-ink: #F1F5F9` (texto principal)
  - `--color-ink-muted: #94A3B8` (texto secundário)
  - `--color-ink-subtle: #7C8BA1` (datas/legendas — contraste WCAG AA >= 5.2:1 sobre `#12161F`)
  - `--color-status-live: #22C55E` (**uso exclusivo** na bolinha pulsante do badge de disponibilidade no Hero)
- **Tipografia** (via API nativa `fonts` do Astro 7 com `fontProviders.fontsource()`, woff2 self-hosted, zero CLS):
  - **Display:** `Sora` (600, 700, 800) — títulos H1/H2/H3, tracking `-0.025em`.
  - **Corpo:** `IBM Plex Sans` (400, 500, 600) — leitura técnica confortável (`max-w-[65ch]`).
  - **Monoespaçada:** `IBM Plex Mono` (400, 500) — tags, métricas (`95% Jest`, `+3.000 clientes`, `LGPD/HIPAA`), datas e rótulos dos diagramas SVG.
- **Geometria e Movimento:** Bordas nítidas `1px`, cantos técnicos (`rounded-lg` nos containers, `rounded` em botões/tags), zero sombras difusas. Movimento restrito à bolinha `#22C55E` (respeitando `prefers-reduced-motion`), transição do Spotlight (`200ms`), abertura/abas do modal e confirmação do copiar e-mail.

## 4. Estrutura das 5 Seções & Layout
- **Header fixo (`Header.astro`):** `sticky top-0`, fundo `#0A0C10/90` com `backdrop-blur-md`, borda inferior `1px #1E2433`, âncoras `#projetos`, `#experiencia`, `#stack`, `#contato`. No mobile, navegação enxuta sem menu hambúrguer JS.
- **Hero (`HeroSection.astro`):** Badge com bolinha `#22C55E` pulsante, H1 `Matheus Henrique — Desenvolvedor Full Stack`, subtítulo do brief, CTAs `Ver Projetos` (`#projetos`), `Baixar CV (PDF)` (`/cv-matheus-henrique.pdf` com atributo `download`), links GitHub (`github.com/matheus-hi-dias`) e LinkedIn (`linkedin.com/in/matheus-hi-dias/`), mais painel estático de blueprint à direita no desktop.
- **Bento Grid & Spotlight Filter (`ProjectsSection.astro`):**
  - 5 cards estáticos em Astro com `data-domains` (`homeotag`: backend+frontend; `app-smiles`: mobile; `multiclinica`: backend+frontend; `master-sheet`: backend+frontend; `scan-clean`: frontend).
  - Mini-diagramas SVG estáticos nos 2 cards de destaque (Homeotag e App Smiles).
  - `Scan Clean` sem link externo por enquanto (`repoUrl?` e `demoUrl?` opcionais no tipo `ProjectItem`).
  - `Master-Sheet` com badge `Em desenvolvimento` e link para `github.com/matheus-hi-dias/master-sheet`.
  - Spotlight Filter controlado por um `<script>` enxuto que atualiza `data-active-domain` e `aria-pressed`, mantendo os 5 cards 100% estáticos sem layout shift.
- **Ilha React 1 (`ArchitectureModal.tsx`, `client:idle`):**
  - Escuta cliques nos botões estáticos `[data-open-architecture]` via evento tipado + fila pré-hidratação.
  - Acessibilidade completa: `role="dialog"`, `aria-modal="true"`, trap de foco, `Esc` e clique no backdrop fecham e devolvem foco ao botão de origem, travamento de scroll do `body`.
  - 3 abas (`role="tablist"`): **Visão Geral** (padrão ao abrir: contexto, resumo, métricas-chave, stack), **Diagrama de Fluxo** (SVG arquitetural completo específico de cada um dos 5 projetos), **Decisões & Desafios** (decisões técnicas estruturadas e desafios resolvidos).
- **Ilha React 2 (`CopyEmailButton.tsx`, `client:visible`):**
  - Copia `matheushidias.dev@gmail.com` com 1 clique, alterna estado visual e `aria-live="polite"` para *"E-mail copiado"* por 2,5s, com fallback seguro caso `navigator.clipboard` não esteja disponível.
- **Experiência & Formação (`ExperienceSection.astro`):** Timeline vertical com exatamente os 4 itens aprovados (Freelancer `2024 – Atual`, Multiclínica Mais Saúde `Out/2024 – 2025`, Rethink Tecnologia `2023 – 2024`, Bacharelado em Engenharia de Software — Unileste `2021 – 2025`).
- **Stack & Contato (`StackSection.astro`, `ContactSection.astro`):** Stack agrupada em 4 domínios (Front-End & Mobile, Back-End & Arquitetura, Bancos de Dados, DevOps & Testes) + contato final com cópia de e-mail em 1 clique e links sociais.

## 5. Arquitetura de Arquivos, Dados e Testes
- `src/data/types.ts` — interfaces TypeScript estritas (`ProjectItem`, `ArchitectureDiagramSpec`, `ExperienceEntry`, `StackGroup`, `ProfileData`, `ProjectDomain`). Proibido `any` e supressões de lint.
- `src/data/profile.ts`, `src/data/projects.ts`, `src/data/experience.ts`, `src/data/stack.ts` — todo o conteúdo PT-BR isolado e tipado.
- `src/utils/dataValidation.ts` — validação de integridade dos dados.
- `src/utils/projectFilter.ts` — lógica pura do Spotlight Filter.
- `src/utils/architectureEvents.ts` — fila pré-hidratação e lookup de projetos.
- `src/utils/clipboard.ts` — helper puro de cópia para clipboard.
- `src/components/diagrams/ProjectDiagram.tsx` — renderizador SVG limpo cobrindo os 5 fluxos arquiteturais reais.
- **Testes (`vitest`):** restritos exclusivamente a `tests/` validando utilitários puros e integridade dos dados em `src/data/`.
