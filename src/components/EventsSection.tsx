import {ArrowUpRight, MapPin} from 'lucide-react';
import {LOCAL_EVENTS, type InstitutionType} from '../data/ecoceanData';
import {GreenrayButton, RevealBlock} from './GreenrayPrimitives';
import {ResilientImage} from './ResilientImage';

interface EventsSectionProps {
  onInquireEvent: (eventTitle: string, institutionType: InstitutionType) => void;
}

export function EventsSection({onInquireEvent}: EventsSectionProps) {
  return (
    <section id="eventos" className="py-20 lg:py-28 bg-white border-t border-[#e5e5e5]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado split estilo Greenray blog-feature-tittle-box */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 lg:pb-14">
          <RevealBlock className="max-w-2xl">
            <p className="text-sm sm:text-base font-medium text-[#00814c]">
              {'{ Agenda y Noticias Locales }'}
            </p>
            <h2
              style={{textWrap: 'balance'}}
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-[3.5rem] font-normal text-[#00140c] leading-[1.08] tracking-[-0.015em]"
            >
              Próximas ferias, talleres abiertos y festivales en Chiloé
            </h2>
          </RevealBlock>

          <RevealBlock delay={0.08} className="shrink-0">
            <GreenrayButton
              label="Consultar por actividades"
              onClick={() => onInquireEvent('Agenda y actividades abiertas en Chiloé', 'Comunidad')}
              variant="green"
              icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
            />
          </RevealBlock>
        </div>

        {/* Grilla de 3 tarjetas estilo Greenray blog-grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {LOCAL_EVENTS.map((eventItem, idx) => (
            <RevealBlock key={eventItem.id} delay={idx * 0.06} className="flex">
              <article className="group w-full h-full p-5 pb-6 rounded-[10px] bg-[#f2f2f2] border-[1.5px] border-[#f2f2f2] hover:border-[#00814c] transition-colors duration-300 flex flex-col justify-between gap-6">
                <div>
                  <div className="aspect-[4/3] rounded-[6px] overflow-hidden bg-white relative">
                    <ResilientImage
                      src={eventItem.image}
                      alt={eventItem.imageAlt}
                      fallbackTitle={eventItem.title}
                      width={900}
                      height={675}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#626262]">
                    <span className="text-[#00814c] font-semibold">{eventItem.category}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={eventItem.isoDate} className="text-[#00140c]">
                      {eventItem.dateLabel}
                    </time>
                  </div>

                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-normal text-[#00140c] leading-snug group-hover:text-[#00814c] transition-colors">
                    {eventItem.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#626262] leading-relaxed">
                    {eventItem.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#d8d8d8] space-y-3">
                  <div className="flex items-start gap-2 text-xs text-[#496358]">
                    <MapPin className="w-4 h-4 text-[#00814c] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#00140c]">{eventItem.comuna}</p>
                      <p>{eventItem.venue}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs text-[#626262]">{eventItem.accessLabel}</span>
                    <button
                      type="button"
                      onClick={() => onInquireEvent(eventItem.title, eventItem.institutionContext)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#00140c] hover:text-[#00814c] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                    >
                      <span>Inscribirse</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
