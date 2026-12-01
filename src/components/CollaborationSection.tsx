import {ArrowUpRight} from 'lucide-react';
import {COLLABORATION_PILLARS, type InstitutionType} from '../data/ecoceanData';
import {GreenrayButton, RevealBlock} from './GreenrayPrimitives';
import {ResilientImage} from './ResilientImage';

interface CollaborationSectionProps {
  onSelectInstitution: (institutionType: InstitutionType) => void;
}

export function CollaborationSection({onSelectInstitution}: CollaborationSectionProps) {
  const [colegios, municipios, empresas] = COLLABORATION_PILLARS;

  return (
    <section id="alianzas" className="py-20 lg:py-28 bg-[#f2f2f2] border-t border-[#d8d8d8]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado split estilo Greenray choose-tittle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 lg:pb-16">
          <RevealBlock className="max-w-2xl">
            <h2
              style={{textWrap: 'balance'}}
              className="font-display text-3xl sm:text-4xl lg:text-[3.5rem] font-normal text-[#00140c] leading-[1.08] tracking-[-0.015em]"
            >
              Trabaja con Nosotros: Colegios, Municipios y Empresas (RSE)
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.08} className="shrink-0">
            <p className="text-sm sm:text-base font-medium text-[#00814c]">
              {'{ Alianzas y Fondos }'}
            </p>
          </RevealBlock>
        </div>

        {/* Grilla Bento de 3 columnas escalonadas estilo Greenray choose-card-wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* Columna 1: Tarjeta Colegios + Métrica destacada de comunas + Tarjeta respaldo */}
          <div className="flex flex-col justify-between gap-5">
            <RevealBlock className="bg-white rounded-[10px] p-7 sm:p-8 flex flex-col justify-between gap-8 flex-1">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00814c]">
                  {colegios.kicker}
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-normal text-[#00140c] leading-snug">
                  {colegios.title}
                </h3>
                <p className="mt-3 text-sm text-[#626262] leading-relaxed">{colegios.summary}</p>
                <ul className="mt-5 space-y-2 text-sm text-[#496358]">
                  {colegios.mechanisms.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00814c] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectInstitution(colegios.institutionType)}
                className="inline-flex items-center justify-between gap-2 w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#00140c] bg-[#f2f2f2] hover:bg-[#00814c] hover:text-white rounded-full transition-colors cursor-pointer"
              >
                <span>{colegios.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </RevealBlock>

            {/* Destacado numérico estilo Greenray 97% */}
            <RevealBlock delay={0.08} className="px-2 py-4">
              <p className="font-display text-5xl sm:text-6xl font-normal text-[#00140c] tracking-[-0.02em]">
                100%
              </p>
              <p className="mt-2 text-base font-normal text-[#496358]">
                Alineación territorial con comunas de Chiloé, certificación SNCAE y rendición técnica
                FPA / FNDR
              </p>
            </RevealBlock>
          </div>

          {/* Columna 2: Bajada editorial + Tarjeta Municipios + Tarjeta Empresas RSE */}
          <div className="flex flex-col justify-between gap-5">
            <RevealBlock className="px-1 pb-2">
              <p className="text-base text-[#626262] leading-relaxed">
                Estructuramos modalidades claras de contratación, co-ejecución de fondos públicos y
                vinculación empresarial para multiplicar el impacto ambiental en el archipiélago.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.06} className="bg-white rounded-[10px] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00814c]">
                  {municipios.kicker}
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-normal text-[#00140c] leading-snug">
                  {municipios.title}
                </h3>
                <p className="mt-3 text-sm text-[#626262] leading-relaxed">
                  {municipios.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#496358]">
                  {municipios.mechanisms.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00814c] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectInstitution(municipios.institutionType)}
                className="inline-flex items-center justify-between gap-2 w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#00140c] bg-[#f2f2f2] hover:bg-[#00814c] hover:text-white rounded-full transition-colors cursor-pointer"
              >
                <span>{municipios.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </RevealBlock>

            <RevealBlock delay={0.12} className="bg-white rounded-[10px] p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00814c]">
                  {empresas.kicker}
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-normal text-[#00140c] leading-snug">
                  {empresas.title}
                </h3>
                <p className="mt-3 text-sm text-[#626262] leading-relaxed">{empresas.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => onSelectInstitution(empresas.institutionType)}
                className="inline-flex items-center justify-between gap-2 w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#00140c] bg-[#f2f2f2] hover:bg-[#00814c] hover:text-white rounded-full transition-colors cursor-pointer"
              >
                <span>{empresas.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </RevealBlock>
          </div>

          {/* Columna 3: Tarjeta fotográfica oscura estilo choose-vedio-box + Detalles RSE + Botón verde */}
          <div className="flex flex-col justify-between gap-5">
            <RevealBlock delay={0.08} className="relative h-[260px] rounded-[10px] overflow-hidden">
              <ResilientImage
                src="/src/assets/images/project_exploradores_humedal_1795923212858.jpg"
                alt="Educadora ambiental y estudiantes en humedal costero de Chiloé"
                fallbackTitle="Educación ambiental en terreno"
                width={900}
                height={600}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#00140c]/85 via-[#00140c]/30 to-transparent"
              />
              <div className="absolute inset-0 p-6 flex items-end">
                <p className="font-display text-lg font-normal text-white leading-snug max-w-xs">
                  Experiencias en terreno con registro verificable y pertinencia cultural en Chiloé
                </p>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.14} className="bg-white rounded-[10px] p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00814c]">
                  Entregables RSE y Fondos Públicos
                </p>
                <h3 className="mt-2 font-display text-xl font-normal text-[#00140c]">
                  Transparencia y respaldo documental
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#496358]">
                  {empresas.mechanisms.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00814c] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <GreenrayButton
                  label="Cotizar alianza institucional"
                  onClick={() => onSelectInstitution('Empresa RSE')}
                  variant="green"
                  className="w-full"
                  icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                />
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
