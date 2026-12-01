import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, X} from 'lucide-react';
import {
  PARTNER_MARQUEE_ITEMS,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/ecoceanData';
import {RevealBlock} from './GreenrayPrimitives';
import {ResilientImage} from './ResilientImage';

interface PortfolioSectionProps {
  activeFilter: ProjectCategory;
  onFilterChange: (category: ProjectCategory) => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function PortfolioSection({
  activeFilter,
  onFilterChange,
  onRequestSimilar,
}: PortfolioSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const openerButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const filteredProjects =
    activeFilter === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.categories.includes(activeFilter));

  const getCategoryCount = (category: ProjectCategory) => {
    if (category === 'Todos') return PORTFOLIO_PROJECTS.length;
    return PORTFOLIO_PROJECTS.filter((project) => project.categories.includes(category)).length;
  };

  const openProjectModal = (project: ProjectItem, triggerButton: HTMLButtonElement) => {
    openerButtonRef.current = triggerButton;
    setSelectedProject(project);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      openerButtonRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeProjectModal();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="proyectos" className="py-16 lg:py-28 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Marquee de contrapartes institucionales estilo Greenray */}
        <div className="pb-16 lg:pb-24">
          <p className="font-display text-lg font-normal text-[#00140c]">
            Contrapartes y redes territoriales :
          </p>

          <div className="gr-marquee-wrapper relative mt-8 overflow-hidden py-3 border-y border-[#e5e5e5]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10"
            />

            <div className="gr-marquee-track items-center gap-12">
              {[...PARTNER_MARQUEE_ITEMS, ...PARTNER_MARQUEE_ITEMS].map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="flex items-center gap-12 shrink-0 text-base sm:text-lg font-medium text-[#496358] hover:text-[#00814c] transition-colors"
                >
                  <span className="whitespace-nowrap">{item}</span>
                  <span aria-hidden="true" className="text-[#d8d8d8]">
                    /
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Título + Filtros interactivos estilo Greenray */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-10">
          <RevealBlock className="max-w-xl">
            <h2
              style={{textWrap: 'balance'}}
              className="font-display text-3xl sm:text-4xl lg:text-[3.5rem] font-normal text-[#00140c] leading-[1.08] tracking-[-0.015em]"
            >
              Proyectos que dan forma al territorio
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.08} className="flex flex-col lg:items-end gap-4">
            <p className="text-sm sm:text-base font-medium text-[#00814c]">
              {'{ Nuestros Proyectos }'}
            </p>

            <div
              role="tablist"
              aria-label="Filtrar proyectos por categoría"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#f2f2f2] rounded-full"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                const count = getCategoryCount(category);
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onFilterChange(category)}
                    className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00814c] ${
                      isActive
                        ? 'bg-[#00814c] text-white'
                        : 'text-[#00140c] hover:bg-white/80'
                    }`}
                  >
                    <span>{category}</span>{' '}
                    <span
                      className={`font-mono tabular-nums text-[11px] ${
                        isActive ? 'text-white/85' : 'text-[#626262]'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </RevealBlock>
        </div>

        <p className="sr-only" aria-live="polite">
          Mostrando {filteredProjects.length} proyectos en la categoría {activeFilter}.
        </p>

        {/* Grilla asimétrica estilo Greenray project-grid (805px / 572px ritmo 7/5 columnas) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => {
            // Alterna anchos asimétricos cuando hay múltiples tarjetas, replicando Greenray
            const isWideCard =
              filteredProjects.length > 1 && (index % 4 === 0 || index % 4 === 3);
            const colSpanClass =
              filteredProjects.length === 1
                ? 'lg:col-span-8'
                : isWideCard
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5';

            return (
              <RevealBlock key={project.id} delay={index * 0.06} className={colSpanClass}>
                <article className="group flex flex-col justify-between h-full">
                  <div>
                    <button
                      type="button"
                      onClick={(e) => openProjectModal(project, e.currentTarget)}
                      aria-label={`Abrir ficha de ${project.title}`}
                      className="block w-full aspect-[4/3] rounded-[10px] overflow-hidden bg-[#f2f2f2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00814c]"
                    >
                      <ResilientImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        width={1200}
                        height={900}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </button>

                    <div className="mt-5 flex flex-col gap-2">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-display text-2xl font-normal text-[#00140c] group-hover:text-[#00814c] transition-colors">
                          {project.title}
                        </h3>
                        <span className="text-sm font-medium text-[#00814c]">
                          {project.primaryCategory}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#626262]">
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.reachLabel}</span>
                      </div>

                      <p className="mt-1 text-sm sm:text-base text-[#626262] leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#e5e5e5] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={(e) => openProjectModal(project, e.currentTarget)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-sm font-medium text-[#00140c] hover:text-[#00814c] transition-colors cursor-pointer"
                    >
                      <span>Ver ficha del proyecto</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>

      {/* Modal de ficha técnica con focus trap */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          aria-describedby="project-modal-summary"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#00140c]/80 backdrop-blur-xs"
          onClick={closeProjectModal}
        >
          <div
            ref={modalRef}
            className="bg-white rounded-[10px] max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#d8d8d8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/9] overflow-hidden bg-[#f2f2f2] relative">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                width={1200}
                height={675}
                className="w-full h-full object-cover"
              />
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeProjectModal}
                aria-label="Cerrar ficha del proyecto"
                className="absolute top-3 right-3 w-11 h-11 rounded-full bg-white text-[#00140c] hover:bg-[#f2f2f2] flex items-center justify-center shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00814c]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#626262]">
                <span className="text-[#00814c] font-semibold">
                  {selectedProject.categories.join(' / ')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.location}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-normal text-[#00140c]"
              >
                {selectedProject.title}
              </h3>

              <p
                id="project-modal-summary"
                className="mt-4 text-sm sm:text-base text-[#496358] leading-relaxed"
              >
                {selectedProject.summary}
              </p>

              <dl className="mt-6 pt-5 border-t border-[#e5e5e5] space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-[#00140c]">Metodología en terreno</dt>
                  <dd className="mt-1 text-[#626262] leading-relaxed">
                    {selectedProject.methodology}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#00140c]">Contrapartes habituales</dt>
                  <dd className="mt-1 text-[#626262]">{selectedProject.partners}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#00140c]">Resultados y entregables</dt>
                  <dd className="mt-2">
                    <ul className="space-y-1.5 text-[#496358]">
                      {selectedProject.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00814c] shrink-0"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <div className="mt-7 pt-5 border-t border-[#e5e5e5] flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeProjectModal}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#00140c] bg-[#f2f2f2] hover:bg-[#e5e5e5] rounded-full transition-colors cursor-pointer"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    onRequestSimilar(title);
                  }}
                  className="min-h-[44px] px-6 py-2.5 text-sm font-medium text-white bg-[#00814c] hover:bg-[#00140c] rounded-full transition-colors cursor-pointer"
                >
                  Solicitar iniciativa similar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
