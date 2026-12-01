import {ArrowDown, ArrowUpRight} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import {GreenrayButton} from './GreenrayPrimitives';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onRequestWorkshop: () => void;
}

export function HeroSection({onRequestWorkshop}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-end overflow-hidden bg-[#00140c]"
    >
      {/* Fondo fotográfico a pantalla completa con zoom ambiental */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="w-full h-full gr-hero-media">
          <ResilientImage
            src="/src/assets/images/hero_chiloe_wetland_1795923212476.jpg"
            alt="Humedal costero y mar interior en el Archipiélago de Chiloé al amanecer"
            fallbackTitle="Humedales y costas de Chiloé"
            priority
            width={1600}
            height={900}
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Scrim de contraste estilo Greenray */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#00140c]/92 via-[#00140c]/55 to-[#00140c]/45"
        />
      </div>

      {/* Contenido inferior alineado al grid de 1320px de Greenray */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
          {/* Bloque izquierdo: Eyebrow dorado { ... }, gran H1 Inter Tight, bajada y 2 CTAs */}
          <motion.div
            initial={prefersReduced ? false : {opacity: 0, y: 28}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-4xl"
          >
            <p className="text-sm sm:text-base font-medium text-[#f5ad11] mb-4 tracking-normal">
              {'{ Educación Ambiental y Conservación en Chiloé }'}
            </p>

            <h1
              style={{textWrap: 'balance'}}
              className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] xl:text-[4.75rem] font-normal tracking-[-0.02em] text-white leading-[1.06]"
            >
              Conectamos comunidades, escuelas y territorios con el cuidado del océano y los humedales
            </h1>

            <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              Desarrollamos talleres educativos, programas de reciclaje creativo y conservación
              participativa junto a colegios, municipios y organizaciones locales.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <GreenrayButton
                label="Solicitar un taller"
                onClick={onRequestWorkshop}
                variant="green-to-white"
                icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
              />

              <GreenrayButton
                label="Conocer nuestros proyectos"
                href="#proyectos"
                variant="light"
              />
            </div>
          </motion.div>

          {/* Bloque derecho inferior: Control "Desplazar ↓" característico de Greenray */}
          <motion.div
            initial={prefersReduced ? false : {opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1]}}
            className="shrink-0 self-start lg:self-end"
          >
            <a
              href="#quienes-somos"
              className="group inline-flex items-center gap-3 text-sm font-medium text-white hover:text-[#f5ad11] transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5ad11] rounded-full"
            >
              <span className="gr-roll-link">
                <span className="gr-roll-link-inner">
                  <span>Desplazar</span>
                  <span aria-hidden="true" className="text-[#f5ad11]">
                    Desplazar
                  </span>
                </span>
              </span>
              <span className="w-9 h-9 rounded-full border border-white/35 group-hover:border-[#f5ad11] flex items-center justify-center transition-colors">
                <ArrowDown
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
