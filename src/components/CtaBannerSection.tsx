import {ArrowUpRight} from 'lucide-react';
import {GreenrayButton, RevealBlock} from './GreenrayPrimitives';
import {ResilientImage} from './ResilientImage';

interface CtaBannerSectionProps {
  onRequestWorkshop: () => void;
}

export function CtaBannerSection({onRequestWorkshop}: CtaBannerSectionProps) {
  return (
    <section className="relative min-h-[68vh] lg:min-h-[82vh] flex flex-col justify-between overflow-hidden bg-[#00140c] py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0">
        <ResilientImage
          src="/src/assets/images/about_team_chiloe_1795923213524.jpg"
          alt="Equipo de Ecocean Chile y voluntarios realizando jornada de conservación costera en Chiloé"
          fallbackTitle="Conservación participativa en Chiloé"
          width={1600}
          height={1000}
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#00140c]/60 via-[#00140c]/45 to-[#00140c]/85"
        />
      </div>

      {/* Top-Left headline + Bottom-Right description/CTA, exacto a Greenray section.cta */}
      <div className="relative z-10 max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between gap-16">
        <RevealBlock className="max-w-2xl">
          <h2
            style={{textWrap: 'balance'}}
            className="font-display text-3xl sm:text-4xl lg:text-[3.5rem] font-normal text-white leading-[1.08] tracking-[-0.015em]"
          >
            Lleva programas de océano, humedales y reciclaje creativo a tu comunidad en Chiloé.
          </h2>
        </RevealBlock>

        <RevealBlock delay={0.1} className="self-end max-w-md space-y-6">
          <p className="text-base sm:text-lg text-white/90 leading-relaxed">
            Articulamos talleres para colegios, co-ejecución de fondos FPA/FNDR junto a municipios
            y programas RSE trazables para empresas comprometidas con el territorio insular.
          </p>
          <GreenrayButton
            label="Solicitar propuesta territorial"
            onClick={onRequestWorkshop}
            variant="green-to-white"
            icon={<ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
          />
        </RevealBlock>
      </div>
    </section>
  );
}
