import { DIFFERENTIATORS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function DifferentiatorsSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="diferenciais"
      className="bg-architectural-grid relative overflow-hidden bg-[#11221D] py-20 text-[#F7F4EE] lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Intro + Architectural Image */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#B68A52] uppercase">
              Diferenciais Competitivos
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium text-[#F7F4EE] sm:text-5xl">
              Por que clientes confiam na Corretora Imobiliária ABC
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#F7F4EE]/75 sm:text-base">
              Nosso compromisso não é fechar qualquer negócio rapidamente — é garantir
              que você faça uma escolha sólida, bem fundamentada e tranquila.
            </p>

            <div className="mt-9 overflow-hidden rounded-sm border border-[#B68A52]/25 bg-[#0C1814]">
              <img
                src="/images/apartment-living.jpg"
                alt="Interior arquitetônico contemporâneo iluminado por luz natural suave"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-[#F7F4EE]/10 px-5 py-4">
                <p className="text-xs tracking-[0.14em] text-[#B68A52] uppercase">
                  Critério Patrimonial
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/72">
                  Cada indicação considera valor de revenda, perfil da vizinhança,
                  insolação, planta e saúde documental.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Hairline-separated Substantive Pillars */}
          <div className="divide-y divide-[#B68A52]/25 border-y border-[#B68A52]/25 lg:col-span-7 lg:mt-4">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-2">
                  <span className="font-display text-3xl font-medium text-[#B68A52]">
                    {item.number}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-2xl font-medium text-[#F7F4EE] sm:text-[28px]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7F4EE]/75 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
