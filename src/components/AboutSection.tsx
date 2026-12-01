import {ArrowUpRight} from 'lucide-react';
import {GreenrayButton, RevealBlock} from './GreenrayPrimitives';
import {ResilientImage} from './ResilientImage';

interface AboutSectionProps {
  onRequestWorkshop: () => void;
}

export function AboutSection({onRequestWorkshop}: AboutSectionProps) {
  return (
    <section id="quienes-somos" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Parte superior 2 columnas estilo Greenray home-about-upper */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-12">
          <RevealBlock className="lg:w-1/4 shrink-0">
            <p className="text-sm sm:text-base font-medium text-[#00814c]">
              {'{ Quiénes Somos }'}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="lg:w-3/4 max-w-4xl">
            <h2
              style={{textWrap: 'balance'}}
              className="font-display text-2xl sm:text-3xl lg:text-[2.625rem] font-normal text-[#00140c] leading-[1.14] tracking-[-0.01em]"
            >
              Respaldo educativo, rigor técnico y presencia real en el Archipiélago de Chiloé junto a
              escuelas rurales, jardines infantiles y comunidades costeras.
            </h2>

            <p className="mt-6 text-base text-[#626262] leading-relaxed max-w-2xl">
              Ecocean Chile traduce el conocimiento ecológico sobre océanos, humedales y residuos en
              experiencias educativas medibles y culturalmente pertinentes. Operamos como contraparte
              confiable para establecimientos educacionales, convenios municipales, programas RSE y
              fondos públicos (FPA y FNDR).
            </p>
          </RevealBlock>
        </div>

        {/* Grilla inferior de 3 tarjetas estilo Greenray home-about-grid */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Tarjeta 1: Fotografía con overlay */}
          <RevealBlock delay={0.05} className="relative min-h-[360px] lg:min-h-[420px] rounded-[10px] overflow-hidden group">
            <ResilientImage
              src="/src/assets/images/about_team_chiloe_1795923213524.jpg"
              alt="Educadores ambientales y voluntarios locales clasificando residuos plásticos recuperados en una playa de Chiloé"
              fallbackTitle="Trabajo territorial en bordes costeros de Chiloé"
              width={1200}
              height={900}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#00140c]/65 via-[#00140c]/30 to-[#00140c]/80"
            />
            <div className="absolute inset-0 p-7 flex flex-col justify-between">
              <h3 className="font-display text-2xl font-normal text-white tracking-[-0.01em]">
                Cobertura Insular
              </h3>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Trabajo articulado en comunas urbanas, sectores rurales e islas del Archipiélago de
                Chiloé, integrando ciencia ciudadana y saberes locales.
              </p>
            </div>
          </RevealBlock>

          {/* Tarjeta 2: Fotografía con overlay */}
          <RevealBlock delay={0.12} className="relative min-h-[360px] lg:min-h-[420px] rounded-[10px] overflow-hidden group">
            <ResilientImage
              src="/src/assets/images/project_parque_escuelas_1795923212906.jpg"
              alt="Estudiantes y educadores realizando plantación de flora nativa y educación ambiental en Chiloé"
              fallbackTitle="Trazabilidad institucional y educación práctica"
              width={1200}
              height={900}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#00140c]/65 via-[#00140c]/30 to-[#00140c]/80"
            />
            <div className="absolute inset-0 p-7 flex flex-col justify-between">
              <h3 className="font-display text-2xl font-normal text-white tracking-[-0.01em]">
                Trazabilidad Institucional
              </h3>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Bitácoras, listas de asistencia, alineación con certificación SNCAE, Ley 21.202 de
                Humedales e informes técnicos para contrapartes FPA y FNDR.
              </p>
            </div>
          </RevealBlock>

          {/* Tarjeta 3: Tarjeta verde sólida característica de Greenray (.home-about-card._03) */}
          <RevealBlock
            delay={0.18}
            className="md:col-span-2 lg:col-span-1 min-h-[360px] lg:min-h-[420px] rounded-[10px] bg-[#00814c] p-7 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <GreenrayButton
                label="Solicitar Taller"
                onClick={onRequestWorkshop}
                variant="amber"
                icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
              />
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-2xl sm:text-[1.65rem] font-normal text-white leading-snug tracking-[-0.01em]">
                ¿Listo para llevar educación ambiental y conservación participativa a tu escuela,
                municipio o empresa?
              </h3>
              <p className="text-xs text-white/85">
                SNCAE · Ley 21.202 · Co-ejecución FPA y FNDR 8%
              </p>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
