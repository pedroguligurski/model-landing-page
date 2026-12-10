import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES, type ConsultationGoal } from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  onSelectService: (goal: ConsultationGoal) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES[0].id);
  const { ref, isVisible } = useReveal();

  const activeService =
    SERVICES.find((service) => service.id === activeServiceId) ?? SERVICES[0];

  return (
    <section id="servicos" className="bg-[#F7F4EE] py-20 lg:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#8C6534] uppercase">
            Soluções Imobiliárias
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium text-[#11221D] sm:text-5xl">
            Assessoria completa para cada decisão patrimonial
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#525B56] sm:text-base">
            Estruturamos nossa atuação para oferecer clareza em compra, venda,
            investimento e regularização documental em Cascavel.
          </p>
        </div>

        {/* Interactive Split Editorial Index */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Numbered Service Selector */}
          <div
            role="tablist"
            aria-label="Serviços da Corretora Imobiliária ABC"
            className="divide-y divide-[#DDD5C7] border-y border-[#DDD5C7] lg:col-span-6"
          >
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`group flex w-full cursor-pointer items-start gap-5 py-6 text-left transition-colors duration-200 ${
                    isSelected ? 'bg-[#EFEAE0]/70 px-4 sm:px-5' : 'px-2 hover:bg-[#EFEAE0]/35'
                  }`}
                >
                  <span
                    className={`font-display text-2xl font-medium transition-colors ${
                      isSelected ? 'text-[#8C6534]' : 'text-[#525B56]/60'
                    }`}
                  >
                    {service.number}
                  </span>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3
                        className={`font-display text-2xl font-medium transition-colors ${
                          isSelected
                            ? 'text-[#11221D]'
                            : 'text-[#1B1F1D]/80 group-hover:text-[#11221D]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      {service.tag && (
                        <span className="border border-[#B68A52]/50 bg-[#11221D] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#F7F4EE] uppercase">
                          {service.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#525B56]">
                      {service.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right column: Active Service Detail Panel */}
          <div className="lg:col-span-6">
            <div
              role="tabpanel"
              className="flex h-full flex-col justify-between rounded-sm border border-[#11221D]/15 bg-[#11221D] p-7 text-[#F7F4EE] sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#F7F4EE]/12 pb-5">
                  <span className="text-xs font-semibold tracking-[0.22em] text-[#B68A52] uppercase">
                    Serviço {activeService.number}
                  </span>
                  {activeService.tag && (
                    <span className="text-[11px] font-medium tracking-[0.14em] text-[#F7F4EE]/75 uppercase">
                      {activeService.tag}
                    </span>
                  )}
                </div>

                <h3 className="mt-6 font-display text-3xl leading-[1.15] font-medium text-[#F7F4EE] sm:text-4xl">
                  {activeService.title}
                </h3>

                <p className="mt-5 text-sm leading-relaxed text-[#F7F4EE]/80 sm:text-base">
                  {activeService.details}
                </p>

                <div className="mt-8 border-t border-[#F7F4EE]/12 pt-6">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B68A52] uppercase">
                    O que está incluso na condução
                  </p>
                  <ul className="mt-4 space-y-3.5">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#F7F4EE]/88"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectService(activeService.inquiryGoal)}
                  className="group inline-flex w-full cursor-pointer items-center justify-between rounded-sm bg-[#B68A52] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#0C1814] uppercase transition-colors duration-300 hover:bg-[#C99F68]"
                >
                  <span>Falar sobre este serviço</span>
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
