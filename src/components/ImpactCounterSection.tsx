import {useState} from 'react';
import {Check, PencilLine, RotateCcw} from 'lucide-react';
import {FAN_GALLERY_PHOTOS, INITIAL_IMPACT_METRICS} from '../data/ecoceanData';
import {RevealBlock} from './GreenrayPrimitives';
import {ResilientImage} from './ResilientImage';

export function ImpactCounterSection() {
  const [isEditingMetrics, setIsEditingMetrics] = useState(false);
  const [metricValues, setMetricValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(INITIAL_IMPACT_METRICS.map((item) => [item.id, item.defaultValue]))
  );

  const handleMetricChange = (id: string, value: string) => {
    setMetricValues((prev) => ({...prev, [id]: value}));
  };

  const handleResetMetrics = () => {
    setMetricValues(
      Object.fromEntries(INITIAL_IMPACT_METRICS.map((item) => [item.id, item.defaultValue]))
    );
  };

  return (
    <section className="py-20 lg:py-28 bg-[#f2f2f2] overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Barra superior de control editable de cifras */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-8 border-b border-[#d8d8d8]">
          <div>
            <p className="text-sm font-medium text-[#00814c]">
              {'{ Impacto Territorial }'}
            </p>
            <p className="text-xs text-[#626262] mt-1">
              Indicadores institucionales editables para completar con cifras oficiales de Ecocean Chile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {isEditingMetrics && (
              <button
                type="button"
                onClick={handleResetMetrics}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#00140c] bg-white hover:bg-[#e5e5e5] border border-[#d8d8d8] rounded-full transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restaurar [+XX]</span>
              </button>
            )}
            <button
              type="button"
              aria-pressed={isEditingMetrics}
              onClick={() => setIsEditingMetrics((prev) => !prev)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-[#00140c] hover:bg-[#00814c] rounded-full transition-colors cursor-pointer"
            >
              {isEditingMetrics ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Guardar cifras</span>
                </>
              ) : (
                <>
                  <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Completar cifras oficiales</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Grilla de contadores grandes con divisores verticales 1px estilo Greenray counter-grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#d8d8d8] border-b border-[#d8d8d8]">
          {INITIAL_IMPACT_METRICS.map((metric, idx) => {
            const rawValue = metricValues[metric.id] ?? metric.defaultValue;
            return (
              <RevealBlock
                key={metric.id}
                delay={idx * 0.06}
                className="py-10 lg:py-14 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-5"
              >
                <div>
                  {isEditingMetrics ? (
                    <div className="mb-3">
                      <label
                        htmlFor={`counter-input-${metric.id}`}
                        className="block text-xs font-medium text-[#626262] mb-1.5"
                      >
                        Cifra oficial
                      </label>
                      <input
                        id={`counter-input-${metric.id}`}
                        type="text"
                        value={rawValue}
                        onChange={(e) => handleMetricChange(metric.id, e.target.value)}
                        className="w-full min-h-[46px] font-display tabular-nums text-3xl font-medium text-[#00140c] bg-white border border-[#00814c] rounded-[10px] px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00814c]"
                      />
                    </div>
                  ) : (
                    <p className="font-display tabular-nums text-5xl sm:text-6xl xl:text-[4.5rem] font-normal tracking-[-0.02em] text-[#00140c] leading-none">
                      [{rawValue}]
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-normal text-[#496358] leading-snug">
                    {metric.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#626262]">{metric.unitHint}</p>
                </div>
              </RevealBlock>
            );
          })}
        </div>

        {/* Declaración central en verde #00814c estilo Greenray .about-text-box */}
        <RevealBlock className="max-w-3xl mx-auto text-center py-16 lg:py-20">
          <p className="font-display text-2xl sm:text-3xl lg:text-[2.625rem] font-normal text-[#00814c] leading-[1.15] tracking-[-0.01em]">
            “Nuestro trabajo une educación ambiental, conservación de humedales y cultura comunitaria
            para generar un impacto real y verificable en Chiloé.”
          </p>
        </RevealBlock>

        {/* Tira fotográfica inclinada de 5 tarjetas estilo Greenray .about-image-box-wrapper */}
        <div className="pt-4 pb-6 flex items-center justify-center">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-2 items-center max-w-6xl w-full">
            {FAN_GALLERY_PHOTOS.map((photo, idx) => (
              <div
                key={photo.src + idx}
                className={`aspect-[4/5] rounded-[8px] overflow-hidden shadow-md border-4 border-white bg-white transition-transform duration-500 hover:rotate-0 hover:scale-105 hover:z-20 ${photo.rotateClass}`}
              >
                <ResilientImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackTitle={photo.alt}
                  width={600}
                  height={750}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
