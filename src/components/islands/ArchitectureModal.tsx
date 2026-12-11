import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import type { ProjectItem } from '../../data/types';
import {
  OPEN_ARCHITECTURE_EVENT,
  consumePendingArchitectureOpen,
  findProjectById,
} from '../../utils/architectureEvents';
import { ProjectDiagram } from '../diagrams/ProjectDiagram';

type ModalTab = 'overview' | 'diagram' | 'decisions';

const MODAL_TABS: readonly { readonly id: ModalTab; readonly label: string }[] = [
  { id: 'overview', label: 'Visão Geral' },
  { id: 'diagram', label: 'Diagrama de Fluxo' },
  { id: 'decisions', label: 'Decisões & Desafios' },
];

export interface ArchitectureModalProps {
  readonly projects: readonly ProjectItem[];
}

export function ArchitectureModal({ projects }: ArchitectureModalProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openProjectById = useCallback(
    (projectId: string) => {
      const matched = findProjectById(projects, projectId);
      if (!matched) {
        return;
      }

      if (document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement;
      }

      setActiveTab('overview');
      setActiveImageIndex(0);
      setActiveProject(matched);
    },
    [projects],
  );

  const closeModal = useCallback(() => {
    setActiveProject(null);
  }, []);

  useEffect(() => {
    const pendingId = consumePendingArchitectureOpen(window);
    if (pendingId) {
      openProjectById(pendingId);
    }

    const handleOpenEvent: EventListener = (event) => {
      if (
        event instanceof CustomEvent &&
        event.detail &&
        typeof event.detail === 'object' &&
        'projectId' in event.detail &&
        typeof event.detail.projectId === 'string'
      ) {
        consumePendingArchitectureOpen(window);
        openProjectById(event.detail.projectId);
      }
    };

    window.addEventListener(OPEN_ARCHITECTURE_EVENT, handleOpenEvent);
    return () => {
      window.removeEventListener(OPEN_ARCHITECTURE_EVENT, handleOpenEvent);
    };
  }, [openProjectById]);

  useEffect(() => {
    if (!activeProject) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [activeProject, closeModal]);

  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }

    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (currentIndex + delta + MODAL_TABS.length) % MODAL_TABS.length;
    const nextTab = MODAL_TABS[nextIndex];
    setActiveTab(nextTab.id);

    const nextButton = dialogRef.current?.querySelector<HTMLButtonElement>(
      `#arch-tab-${nextTab.id}`,
    );
    nextButton?.focus();
  };

  if (!activeProject) {
    return null;
  }

  const projectImages = activeProject.images ?? [];
  const activeImage = projectImages[activeImageIndex] ?? projectImages[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="arch-modal-title"
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-crimson-soft">{activeProject.tag}</span>
              {activeProject.statusBadge ? (
                <span className="rounded border border-crimson/50 bg-crimson/10 px-2 py-0.5 font-mono text-[11px] text-crimson-soft">
                  {activeProject.statusBadge}
                </span>
              ) : null}
            </div>
            <h3
              id="arch-modal-title"
              className="mt-1 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
            >
              {activeProject.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeModal}
            aria-label="Fechar detalhes do projeto"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-border bg-obsidian text-ink-muted transition-colors hover:border-crimson-soft hover:text-ink"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Seções de detalhes do projeto"
          className="flex flex-wrap gap-2 border-b border-border bg-obsidian/60 px-5 py-3 sm:px-6"
        >
          {MODAL_TABS.map((tab, index) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`arch-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`arch-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`cursor-pointer rounded border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? 'border-crimson bg-crimson text-white'
                    : 'border-border bg-surface text-ink-muted hover:border-crimson-soft hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {activeTab === 'overview' ? (
            <div
              id="arch-panel-overview"
              role="tabpanel"
              aria-labelledby="arch-tab-overview"
              className="space-y-5"
            >
              {activeImage ? (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-mono text-xs text-ink-subtle">Telas do projeto</h4>
                    {projectImages.length > 1 ? (
                      <div className="flex items-center gap-1.5" role="group" aria-label="Selecionar tela">
                        {projectImages.map((image, index) => {
                          const isCurrent = index === activeImageIndex;
                          return (
                            <button
                              key={image.src}
                              type="button"
                              onClick={() => setActiveImageIndex(index)}
                              aria-pressed={isCurrent}
                              className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                                isCurrent
                                  ? 'border-crimson bg-crimson text-white'
                                  : 'border-border bg-obsidian text-ink-muted hover:border-crimson-soft hover:text-ink'
                              }`}
                            >
                              Tela {index + 1}
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>

                  <div className="flex items-center justify-center overflow-hidden rounded-lg border border-border bg-obsidian p-3">
                    <img
                      src={activeImage.src}
                      alt={activeImage.alt}
                      className="max-h-80 w-auto max-w-full rounded object-contain"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-ink-muted">{activeImage.caption}</p>
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <div className="rounded border border-border bg-obsidian p-4">
                  <h4 className="font-mono text-xs text-ink-subtle">Contexto</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {activeProject.overview.context}
                  </p>
                </div>
                <div className="rounded border border-border bg-obsidian p-4">
                  <h4 className="font-mono text-xs text-ink-subtle">Atuação</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                    {activeProject.overview.role}
                  </p>
                </div>
                <div className="rounded border border-border bg-obsidian p-4">
                  <h4 className="font-mono text-xs text-ink-subtle">Impacto</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">
                    {activeProject.overview.impact}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs text-ink-subtle">Métricas e Pilares</h4>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-crimson/40 bg-crimson/10 px-3 py-1 font-mono text-xs text-crimson-soft"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs text-ink-subtle">Stack Completa</h4>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-ink-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {activeProject.repoUrl || activeProject.demoUrl ? (
                <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                  {activeProject.repoUrl ? (
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded border border-border bg-obsidian px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-crimson-soft"
                    >
                      Abrir repositório no GitHub
                    </a>
                  ) : null}
                  {activeProject.demoUrl ? (
                    <a
                      href={activeProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded bg-crimson px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-crimson-hover"
                    >
                      Acessar demo online
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}

          {activeTab === 'diagram' ? (
            <div
              id="arch-panel-diagram"
              role="tabpanel"
              aria-labelledby="arch-tab-diagram"
              className="space-y-4"
            >
              <div className="rounded-lg border border-border bg-obsidian p-4 sm:p-5">
                <ProjectDiagram spec={activeProject.diagram} variant="expanded" />
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">
                {activeProject.diagram.caption}
              </p>
            </div>
          ) : null}

          {activeTab === 'decisions' ? (
            <div
              id="arch-panel-decisions"
              role="tabpanel"
              aria-labelledby="arch-tab-decisions"
              className="space-y-6"
            >
              <div>
                <h4 className="font-display text-base font-semibold text-ink">
                  Decisões Técnicas
                </h4>
                <div className="mt-3 space-y-3">
                  {activeProject.decisions.map((decision) => (
                    <div
                      key={decision.title}
                      className="rounded border border-border bg-obsidian p-4"
                    >
                      <h5 className="font-mono text-xs font-medium text-crimson-soft">
                        {decision.title}
                      </h5>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {decision.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-ink">
                  Desafios Resolvidos
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.challenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson"
                        aria-hidden="true"
                      />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
