import { useReveal } from '../hooks/useReveal';

export function ManifestoSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section className="border-b border-[#DDD5C7] bg-[#F7F4EE] py-20 lg:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#8C6534] uppercase">
              Posicionamento
            </p>
            <div className="mt-4 h-px w-16 bg-[#B68A52]" />
            <p className="mt-6 text-sm leading-relaxed text-[#525B56]">
              Corretora Imobiliária ABC · Intermediação e consultoria patrimonial em
              Cascavel, Paraná.
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl leading-[1.18] font-medium text-[#11221D] sm:text-4xl lg:text-[44px]">
              Escolher um imóvel não deveria significar navegar por dezenas de anúncios
              repetidos e visitas improdutivas.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#525B56]">
              Atuamos como parceiros técnicos na sua decisão patrimonial. Seja para comprar
              a casa da sua família, posicionar um imóvel à venda com o valor justo ou
              identificar lançamentos com potencial de valorização em Cascavel, conduzimos
              cada etapa com objetividade, discrição e respaldo documental.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
