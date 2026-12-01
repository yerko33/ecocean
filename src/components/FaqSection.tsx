import {useState} from 'react';
import {ArrowUpRight, Plus} from 'lucide-react';
import {FAQ_ITEMS} from '../data/ecoceanData';
import {GreenrayButton, RevealBlock} from './GreenrayPrimitives';

interface FaqSectionProps {
  onRequestWorkshop: () => void;
}

export function FaqSection({onRequestWorkshop}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="preguntas" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Columna izquierda estilo Greenray faq-left */}
          <RevealBlock className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="text-sm sm:text-base font-medium text-[#00814c]">
                {'{ Preguntas Frecuentes }'}
              </p>
              <h2
                style={{textWrap: 'balance'}}
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-[3.25rem] font-normal text-[#00140c] leading-[1.08] tracking-[-0.015em]"
              >
                Todo lo que necesitas saber para colaborar
              </h2>
            </div>

            <p className="text-base text-[#626262] leading-relaxed max-w-md">
              Resolvemos las dudas habituales de establecimientos educacionales, municipios, fondos
              concursables y equipos de sostenibilidad sobre nuestros talleres y alianzas.
            </p>

            <div>
              <GreenrayButton
                label="Solicitar propuesta"
                onClick={onRequestWorkshop}
                variant="green"
                icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
              />
            </div>
          </RevealBlock>

          {/* Columna derecha: Acordeón suave con icono + rotatorio */}
          <RevealBlock delay={0.08} className="lg:col-span-7 space-y-4">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const btnId = `faq-trigger-${item.id}`;

              return (
                <div
                  key={item.id}
                  data-open={isOpen}
                  className={`gr-faq-card rounded-[6px] bg-[#f2f2f2] px-5 sm:px-6 pt-5 ${
                    isOpen ? 'pb-5' : 'pb-5'
                  }`}
                >
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00814c] rounded-sm"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-[#00140c] leading-snug">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 min-w-[36px] rounded-full border border-[#bfbfbf] flex items-center justify-center text-[#00140c] transition-transform duration-500 ${
                        isOpen ? '-rotate-45 bg-white border-[#00814c] text-[#00814c]' : 'rotate-0'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="overflow-hidden"
                  >
                    <p className="pt-4 text-sm sm:text-base text-[#626262] leading-relaxed max-w-xl">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
