import { ArrowUpRight, MapPin } from 'lucide-react';
import { CASCAVEL_REGIONS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface LocalPresenceSectionProps {
  onScheduleLocalVisit: () => void;
}

export function LocalPresenceSection({
  onScheduleLocalVisit,
}: LocalPresenceSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="regiao" className="bg-[#EFEAE0] py-20 lg:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Neighborhood Expertise */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#8C6534] uppercase">
                Presença Local · Oeste do Paraná
              </p>
              <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium text-[#11221D] sm:text-5xl">
                Atuação estratégica nos principais bairros de Cascavel
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#525B56] sm:text-base">
                Conhecer o valor real do metro quadrado, os novos eixos viários e o
                perfil de cada vizinhança em Cascavel faz diferença direta na qualidade
                da compra e na liquidez futura do imóvel.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CASCAVEL_REGIONS.map((region) => (
                <div
                  key={region.name}
                  className="rounded-sm border border-[#DDD5C7] bg-[#F7F4EE] p-6"
                >
                  <div className="flex items-center gap-2 text-[#8C6534]">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">
                      {region.focus}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#11221D]">
                    {region.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#525B56]">
                    {region.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Editorial Visual Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-sm border border-[#DDD5C7] bg-[#11221D] text-[#F7F4EE]">
              <div className="relative aspect-[4/3] overflow-hidden lg:flex-1">
                <img
                  src="/images/launch-tower.jpg"
                  alt="Empreendimento residencial contemporâneo em região arborizada"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11221D] via-transparent to-transparent" />
              </div>

              <div className="p-7 sm:p-9">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#B68A52] uppercase">
                  Cascavel · Paraná
                </p>
                <h3 className="mt-2 font-display text-3xl leading-snug font-medium text-[#F7F4EE]">
                  Visitas presenciais agendadas ou consultoria online
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F4EE]/75">
                  Organizamos roteiros de visitação sob medida em Cascavel ou conduzimos
                  reuniões online para compradores e investidores que residem em outras
                  cidades.
                </p>

                <button
                  type="button"
                  onClick={onScheduleLocalVisit}
                  className="group mt-7 inline-flex w-full cursor-pointer items-center justify-between rounded-sm bg-[#B68A52] px-5 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#0C1814] uppercase transition-colors duration-300 hover:bg-[#C99F68]"
                >
                  <span>Agendar atendimento em Cascavel</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
