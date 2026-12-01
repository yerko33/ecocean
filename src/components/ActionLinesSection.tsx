import {ArrowUpRight, BookOpen, Palette, Recycle, Trees} from 'lucide-react';
import {ACTION_LINES, type ProjectCategory} from '../data/ecoceanData';
import {GreenrayButton, RevealBlock} from './GreenrayPrimitives';

interface ActionLinesSectionProps {
  onSelectProjectFilter: (category: Exclude<ProjectCategory, 'Todos'>) => void;
  onRequestProgram: (programTitle: string) => void;
}

const LINE_ICONS = [BookOpen, Trees, Recycle, Palette];

export function ActionLinesSection({
  onSelectProjectFilter,
  onRequestProgram,
}: ActionLinesSectionProps) {
  return (
    <section id="lineas-accion" className="py-20 lg:py-28 bg-white border-t border-[#d8d8d8]/60">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header split estilo Greenray home-solution-tittle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 lg:pb-16">
          <RevealBlock className="max-w-lg">
            <p className="text-sm sm:text-base font-medium text-[#00814c]">
              {'{ Líneas de Acción y Programas }'}
            </p>
            <h2
              style={{textWrap: 'balance'}}
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[3.5rem] font-normal text-[#00140c] leading-[1.08] tracking-[-0.015em]"
            >
              Cuatro pilares para la acción territorial
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.1} className="max-w-md space-y-5">
            <p className="text-base text-[#626262] leading-relaxed">
              Cada programa se adapta a la realidad de la comunidad escolar, municipio o alianza
              institucional, combinando formación práctica en terreno con resultados verificables.
            </p>
            <GreenrayButton
              label="Ver portafolio de proyectos"
              href="#proyectos"
              variant="green"
              icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
            />
          </RevealBlock>
        </div>

        {/* 4 Tarjetas estilo Greenray solution-single-card con barrido verde al pasar el cursor */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ACTION_LINES.map((line, idx) => {
            const IconComponent = LINE_ICONS[idx % LINE_ICONS.length];
            return (
              <RevealBlock key={line.id} delay={idx * 0.06} className="flex">
                <article className="gr-solution-card w-full rounded-[10px] p-6 sm:p-7 flex flex-col justify-between min-h-[430px] group border border-[#e5e5e5]">
                  {/* Capa deslizante verde de Greenray */}
                  <div className="gr-solution-sweep" aria-hidden="true" />

                  {/* Contenido superior: ícono + etiqueta { 01 } blanca en esquina */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center text-[#00814c] transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                      <IconComponent className="w-6 h-6" aria-hidden="true" />
                    </div>

                    <span className="px-4 py-1.5 rounded-[5px] bg-white text-[#00814c] font-display text-base font-medium tracking-tight transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                      {`{ ${line.number} }`}
                    </span>
                  </div>

                  {/* Contenido medio y pie de tarjeta */}
                  <div className="relative z-10 mt-12 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#626262] transition-colors duration-300 group-hover:text-white/80">
                        {line.audience}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-normal text-[#00140c] leading-snug transition-colors duration-300 group-hover:text-white">
                        {line.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[#00814c] transition-colors duration-300 group-hover:text-[#f5ad11]">
                        {line.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-[#626262] leading-relaxed transition-colors duration-300 group-hover:text-white/90">
                        {line.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-[#475569] transition-colors duration-300 group-hover:text-white/85">
                        {line.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 w-1 h-1 rounded-full bg-[#00814c] group-hover:bg-[#f5ad11] shrink-0 transition-colors duration-300"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#d8d8d8] group-hover:border-white/20 flex flex-wrap items-center justify-between gap-2 transition-colors duration-300">
                      <button
                        type="button"
                        onClick={() => onSelectProjectFilter(line.filterTarget)}
                        className="text-xs font-semibold text-[#00140c] group-hover:text-white underline underline-offset-4 cursor-pointer min-h-[36px]"
                      >
                        Ver proyectos
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestProgram(line.title)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#00814c] group-hover:text-[#f5ad11] cursor-pointer min-h-[36px]"
                      >
                        <span>Solicitar</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
