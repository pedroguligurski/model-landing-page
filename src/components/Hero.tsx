import { ArrowDownRight, ArrowUpRight, Compass, MapPin, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onPrimaryCta: () => void;
}

export function Hero({ onPrimaryCta }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#11221D] text-[#F7F4EE]"
    >
      {/* Full-bleed architectural photography with multi-layered editorial scrim */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero-residence.jpg"
          alt="Residência contemporânea de alto padrão com arquitetura em concreto, madeira e vidro"
          className="h-full w-full object-cover object-center scale-[1.01]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C1814]/92 via-[#11221D]/76 to-[#0C1814]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C1814] via-transparent to-[#0C1814]/50" />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-32 pb-16 sm:px-8 lg:px-10 lg:pt-36 lg:pb-20">
        <div className="max-w-3xl">
          {/* Geographic & Positioning Eyebrow */}
          <div className="mb-7 inline-flex items-center gap-2.5 border border-[#B68A52]/40 bg-[#0C1814]/55 px-3.5 py-1.5 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#B68A52]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.22em] text-[#F7F4EE]/90 uppercase">
              Cascavel · Paraná · Consultoria Imobiliária
            </span>
          </div>

          <h1 className="font-display text-4xl leading-[1.06] font-medium tracking-[-0.01em] text-[#F7F4EE] sm:text-6xl lg:text-[68px]">
            O imóvel certo em Cascavel começa com{' '}
            <span className="italic text-[#D8B480]">critério, clareza</span> e segurança.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed font-light text-[#F7F4EE]/82 sm:text-lg">
            A Corretora Imobiliária ABC conecta compradores, proprietários e investidores às
            melhores oportunidades residenciais e comerciais de Cascavel — com curadoria
            sob medida e acompanhamento completo até a escritura.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onPrimaryCta}
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#B68A52] px-7 py-4 text-xs font-semibold tracking-[0.14em] text-[#0C1814] uppercase transition-all duration-300 hover:bg-[#C99F68]"
            >
              <span>Solicitar Curadoria Gratuita</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="#curadoria"
              className="group inline-flex items-center justify-center gap-2.5 rounded-sm border border-[#F7F4EE]/30 bg-[#0C1814]/35 px-7 py-4 text-xs font-medium tracking-[0.14em] text-[#F7F4EE] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#B68A52] hover:bg-[#0C1814]/65"
            >
              <span>Explorar Perfis de Imóveis</span>
              <ArrowDownRight className="h-4 w-4 text-[#B68A52] transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Pillar Strip (factual positioning, no fabricated numbers) */}
      <div className="relative z-10 border-t border-[#F7F4EE]/12 bg-[#0C1814]/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#F7F4EE]/10 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-10">
          <div className="flex items-start gap-3.5 py-5 md:pr-6">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#F7F4EE] uppercase">
                Curadoria Sob Medida
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/68">
                Seleção alinhada ao seu momento de vida, bairro desejado e orçamento.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5 md:px-6">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#F7F4EE] uppercase">
                Segurança Documental
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/68">
                Acompanhamento rigoroso da proposta até a escritura e o registro.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 py-5 md:pl-6">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#F7F4EE] uppercase">
                Especialistas em Cascavel
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/68">
                Atendimento presencial agendado e consultoria online para todo o PR.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
