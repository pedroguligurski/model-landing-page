interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Geometric Architectural Monogram */}
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors duration-300 ${
          isLight
            ? 'border-[#B68A52]/45 bg-[#11221D]/70 text-[#F7F4EE]'
            : 'border-[#11221D]/15 bg-[#11221D] text-[#F7F4EE]'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none">
          <path
            d="M7 27L14.5 9H17.2L24.7 27H21.6L19.8 22.2H11.9L10.1 27H7ZM12.9 19.6H18.8L15.85 11.7L12.9 19.6Z"
            fill="currentColor"
          />
          <rect x="26.5" y="9" width="2.6" height="18" fill="#B68A52" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-semibold tracking-[0.04em] sm:text-xl ${
            isLight ? 'text-[#F7F4EE]' : 'text-[#11221D]'
          }`}
        >
          Corretora ABC
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.22em] uppercase ${
              isLight ? 'text-[#B68A52]' : 'text-[#8C6534]'
            }`}
          >
            Imobiliária · Cascavel PR
          </span>
        )}
      </span>
    </span>
  );
}
