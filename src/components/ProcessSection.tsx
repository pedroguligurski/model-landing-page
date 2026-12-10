import { PROCESS_STEPS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export function ProcessSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="processo"
      className="border-b border-[#DDD5C7] bg-[#F7F4EE] py-20 lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#8C6534] uppercase">
              Método de Trabalho
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium text-[#11221D] sm:text-5xl">
              Do primeiro contato à assinatura, com clareza em cada etapa
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#525B56]">
            Um processo estruturado elimina ruídos, economiza o seu tempo e protege seu
            poder de negociação.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="relative flex flex-col border-t-2 border-[#11221D]/20 pt-7 transition-colors duration-300 hover:border-[#B68A52]"
            >
              <span className="font-display text-4xl font-medium text-[#8C6534]">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-2xl leading-snug font-medium text-[#11221D]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#525B56]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
