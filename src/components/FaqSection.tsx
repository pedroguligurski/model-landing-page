import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="duvidas"
      className="border-b border-[#DDD5C7] bg-[#F7F4EE] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#8C6534] uppercase">
              Dúvidas Frequentes
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium text-[#11221D] sm:text-5xl">
              Respostas claras antes de dar o próximo passo
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525B56]">
              Transparência desde o primeiro contato. Se a sua dúvida for mais
              específica, nossa equipe responde diretamente na solicitação de
              consultoria.
            </p>
          </div>

          <div className="divide-y divide-[#DDD5C7] border-y border-[#DDD5C7] lg:col-span-8">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#8C6534]"
                    >
                      <span className="font-display text-xl font-medium text-[#11221D] sm:text-2xl">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#8C6534] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] pb-6 opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl text-sm leading-relaxed text-[#525B56] sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
