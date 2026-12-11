import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import type { ArchitectureModalTab, ResolvedProjectItem } from '../../data/types';
import {
  OPEN_ARCHITECTURE_EVENT,
  consumePendingArchitectureRequest,
  findProjectById,
} from '../../utils/architectureEvents';
import { ProjectDiagram } from '../diagrams/ProjectDiagram';

const MODAL_TABS: readonly { readonly id: ArchitectureModalTab; readonly label: string }[] = [
  { id: 'overview', label: 'Visão Geral' },
  { id: 'diagram', label: 'Diagrama de Fluxo' },
  { id: 'decisions', label: 'Decisões & Desafios' },
];

export interface ArchitectureModalProps {
  readonly projects: readonly ResolvedProjectItem[];
}

export function ArchitectureModal({ projects }: ArchitectureModalProps) {
  const [activeProject, setActiveProject] = useState<ResolvedProjectItem | null>(null);
  const [activeTab, setActiveTab] = useState<ArchitectureModalTab>('overview');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isZoomOpen, setIsZoomOpen] = useState<boolean>(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const zoomTriggerRef = useRef<HTMLButtonElement | null>(null);
  const zoomCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const isZoomOpenRef = useRef<boolean>(false);

  const openProjectById = useCallback(
    (projectId: string, initialTab: ArchitectureModalTab = 'overview') => {
      const matched = findProjectById(projects, projectId);
      if (!matched) {
        return;
      }

      if (document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement;
      }

      isZoomOpenRef.current = false;
      setIsZoomOpen(false);
      setActiveTab(initialTab);
      setActiveImageIndex(0);
      setActiveProject(matched);
    },
    [projects],
  );

  const switchToAdjacentProject = useCallback((target: ResolvedProjectItem) => {
    isZoomOpenRef.current = false;
    setIsZoomOpen(false);
    setActiveImageIndex(0);
    setActiveProject(target);
  }, []);

  const closeModal = useCallback(() => {
    isZoomOpenRef.current = false;
    setIsZoomOpen(false);
    setActiveProject(null);
  }, []);

  const openZoom = useCallback(() => {
    isZoomOpenRef.current = true;
    setIsZoomOpen(true);
  }, []);

  const closeZoom = useCallback(() => {
    isZoomOpenRef.current = false;
    setIsZoomOpen(false);
    window.requestAnimationFrame(() => {
      zoomTriggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    const pendingRequest = consumePendingArchitectureRequest(window);
    if (pendingRequest) {
      openProjectById(pendingRequest.projectId, pendingRequest.initialTab ?? 'overview');
    }

    const handleOpenEvent: EventListener = (event) => {
      if (
        event instanceof CustomEvent &&
        event.detail &&
        typeof event.detail === 'object' &&
        'projectId' in event.detail &&
        typeof event.detail.projectId === 'string'
      ) {
        consumePendingArchitectureRequest(window);
        const rawTab = 'initialTab' in event.detail ? event.detail.initialTab : undefined;
        const initialTab: ArchitectureModalTab =
          rawTab === 'overview' || rawTab === 'diagram' || rawTab === 'decisions'
            ? rawTab
            : 'overview';
        openProjectById(event.detail.projectId, initialTab);
      }
    };

    window.addEventListener(OPEN_ARCHITECTURE_EVENT, handleOpenEvent);
    return () => {
      window.removeEventListener(OPEN_ARCHITECTURE_EVENT, handleOpenEvent);
    };
  }, [openProjectById]);

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeProject?.id, activeTab]);

  useEffect(() => {
    if (!isZoomOpen) {
      return;
    }
    const timer = window.requestAnimationFrame(() => {
      zoomCloseButtonRef.current?.focus();
    });
    return () => {
      window.cancelAnimationFrame(timer);
    };
  }, [isZoomOpen]);

  const isModalOpen = activeProject !== null;

  useEffect(() => {
    if (!isModalOpen) {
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
        if (isZoomOpenRef.current) {
          closeZoom();
          return;
        }
        closeModal();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      if (isZoomOpenRef.current) {
        event.preventDefault();
        zoomCloseButtonRef.current?.focus();
        return;
      }

      if (!dialogRef.current) {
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
  }, [isModalOpen, closeModal, closeZoom]);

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
  const currentProjectIndex = projects.findIndex((p) => p.id === activeProject.id);
  const safeProjectIndex = currentProjectIndex >= 0 ? currentProjectIndex : 0;
  const prevProject =
    projects[(safeProjectIndex - 1 + projects.length) % projects.length] ?? activeProject;
  const nextProject = projects[(safeProjectIndex + 1) % projects.length] ?? activeProject;

  return (
    <div
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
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
        className="animate-modal-dialog flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-2xl"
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

        <div ref={scrollBodyRef} className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {activeTab === 'overview' ? (
            <div
              key={`${activeProject.id}-overview`}
              id="arch-panel-overview"
              role="tabpanel"
              aria-labelledby="arch-tab-overview"
              className="animate-panel-fade space-y-5"
            >
              {activeImage ? (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-mono text-xs text-ink-subtle">Telas do projeto</h4>
                    {projectImages.length > 1 ? (
                      <div
                        className="flex flex-wrap items-center gap-1.5"
                        role="group"
                        aria-label="Selecionar tela"
                      >
                        <button
                          type="button"
                          aria-label="Tela anterior"
                          onClick={() =>
                            setActiveImageIndex(
                              (activeImageIndex - 1 + projectImages.length) % projectImages.length,
                            )
                          }
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-border bg-obsidian text-ink-muted transition-colors hover:border-crimson-soft hover:text-ink"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polyline points="15 18 9 12 15 6" />
                          </svg>
                        </button>
                        {projectImages.map((image, index) => {
                          const isCurrent = index === activeImageIndex;
                          const label = image.label ?? `Tela ${index + 1}`;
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
                              {label}
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          aria-label="Próxima tela"
                          onClick={() =>
                            setActiveImageIndex((activeImageIndex + 1) % projectImages.length)
                          }
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-border bg-obsidian text-ink-muted transition-colors hover:border-crimson-soft hover:text-ink"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </button>
                      </div>
                    ) : null}
                  </div>

                  <button
                    ref={zoomTriggerRef}
                    type="button"
                    onClick={openZoom}
                    aria-label={`Ampliar imagem: ${activeImage.label ?? activeProject.title}`}
                    className="group relative flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-lg border border-border bg-obsidian p-3 transition-colors hover:border-crimson-soft"
                  >
                    <img
                      key={activeImage.src}
                      src={activeImage.src}
                      alt={activeImage.alt}
                      width={activeImage.width}
                      height={activeImage.height}
                      decoding="async"
                      className="animate-panel-fade max-h-80 w-auto max-w-full rounded object-contain sm:max-h-[460px]"
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded border border-border bg-obsidian/90 px-2.5 py-1 font-mono text-[11px] text-ink-muted opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="11" y1="8" x2="11" y2="14" />
                        <line x1="8" y1="11" x2="14" y2="11" />
                      </svg>
                      <span>Clique para ampliar</span>
                    </span>
                  </button>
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
              key={`${activeProject.id}-diagram`}
              id="arch-panel-diagram"
              role="tabpanel"
              aria-labelledby="arch-tab-diagram"
              className="animate-panel-fade space-y-4"
            >
              <p className="font-mono text-xs text-ink-subtle">
                Passe o mouse ou foque um nó para destacar conexões · Caminho crítico em destaque
              </p>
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
              key={`${activeProject.id}-decisions`}
              id="arch-panel-decisions"
              role="tabpanel"
              aria-labelledby="arch-tab-decisions"
              className="animate-panel-fade space-y-6"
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

        {projects.length > 1 ? (
          <div className="flex items-center justify-between gap-3 border-t border-border bg-obsidian/60 px-5 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => switchToAdjacentProject(prevProject)}
              className="inline-flex min-w-0 cursor-pointer items-center gap-2 rounded border border-border bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-crimson-soft hover:text-ink"
            >
              <span aria-hidden="true">←</span>
              <span className="max-w-[140px] truncate sm:max-w-none">{prevProject.title}</span>
            </button>

            <span className="shrink-0 font-mono text-xs text-ink-subtle">
              {safeProjectIndex + 1} / {projects.length}
            </span>

            <button
              type="button"
              onClick={() => switchToAdjacentProject(nextProject)}
              className="inline-flex min-w-0 cursor-pointer items-center gap-2 rounded border border-border bg-surface px-3 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-crimson-soft hover:text-ink"
            >
              <span className="max-w-[140px] truncate sm:max-w-none">{nextProject.title}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        ) : null}
      </div>

      {isZoomOpen && activeImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeImage.label ?? activeProject.title}`}
          className="animate-modal-backdrop fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeZoom();
            }
          }}
        >
          <div className="mb-3 flex w-full max-w-6xl items-center justify-between gap-4">
            <span className="font-mono text-xs text-ink-muted">
              {activeProject.title} · {activeImage.label ?? `Tela ${activeImageIndex + 1}`}
            </span>
            <button
              ref={zoomCloseButtonRef}
              type="button"
              onClick={closeZoom}
              aria-label="Fechar ampliação da imagem"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-border bg-surface text-ink-muted transition-colors hover:border-crimson-soft hover:text-ink"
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
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            width={activeImage.width}
            height={activeImage.height}
            decoding="async"
            className="animate-modal-dialog max-h-[80vh] w-auto max-w-full rounded border border-border object-contain"
          />
          <p className="mt-3 max-w-3xl text-center text-xs leading-relaxed text-ink-muted">
            {activeImage.caption}
          </p>
        </div>
      ) : null}
    </div>
  );
}
