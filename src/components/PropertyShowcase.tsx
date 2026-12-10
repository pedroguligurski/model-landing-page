import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  PROPERTY_CATEGORIES,
  PROPERTY_PROFILES,
  type PropertyCategory,
} from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface PropertyShowcaseProps {
  onSelectProfile: (profileLabel: string) => void;
}

export function PropertyShowcase({ onSelectProfile }: PropertyShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<PropertyCategory>('todos');
  const { ref, isVisible } = useReveal();

  const filteredProfiles =
    activeCategory === 'todos'
      ? PROPERTY_PROFILES
      : PROPERTY_PROFILES.filter((item) => item.category === activeCategory);

  return (
    <section id="curadoria" className="bg-[#EFEAE0] py-20 lg:py-28">
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Section Header + Category Filters */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#DDD5C7] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#8C6534] uppercase">
              Curadoria Imobiliária
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium text-[#11221D] sm:text-5xl">
              Perfis de imóveis que selecionamos em Cascavel
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525B56] sm:text-base">
              Selecione a categoria do seu interesse para conhecer como atuamos em cada
              tipologia e solicitar opções atualizadas alinhadas ao seu perfil.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar perfis de imóveis"
            className="flex flex-wrap gap-2"
          >
            {PROPERTY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`cursor-pointer rounded-sm px-4 py-2.5 text-xs font-medium tracking-[0.08em] uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-[#11221D] text-[#F7F4EE]'
                      : 'border border-[#DDD5C7] bg-[#F7F4EE] text-[#1B1F1D] hover:border-[#8C6534] hover:text-[#8C6534]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProfiles.map((profile, index) => {
            const isHeroFeature =
              filteredProfiles.length === 1 ||
              (activeCategory === 'todos' && index === 0);

            return (
              <article
                key={profile.id}
                className={`group flex flex-col overflow-hidden rounded-sm border border-[#DDD5C7] bg-[#F7F4EE] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(17,34,29,0.08)] ${
                  isHeroFeature ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Photograph */}
                <div
                  className={`relative overflow-hidden bg-[#11221D] ${
                    isHeroFeature
                      ? 'aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={profile.image}
                    alt={profile.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1814]/55 via-transparent to-transparent" />
                  <span className="absolute top-5 left-5 bg-[#0C1814]/82 px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-[#F7F4EE] uppercase backdrop-blur-sm">
                    {profile.categoryLabel}
                  </span>
                </div>

                {/* Editorial Details */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isHeroFeature ? 'lg:col-span-5 lg:p-10' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#8C6534] uppercase">
                      {profile.subtitle}
                    </p>
                    <h3 className="mt-2.5 font-display text-2xl leading-[1.18] font-medium text-[#11221D] sm:text-3xl">
                      {profile.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#525B56]">
                      {profile.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#DDD5C7]/80 pt-5">
                      {profile.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1B1F1D]/85 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6534]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectProfile(profile.inquiryProfile)}
                      className="inline-flex w-full cursor-pointer items-center justify-between border border-[#11221D] bg-transparent px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#11221D] uppercase transition-all duration-300 hover:bg-[#11221D] hover:text-[#F7F4EE]"
                    >
                      <span>Solicitar opções neste perfil</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
