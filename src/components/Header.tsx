import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onRequestConsultation: () => void;
}

export function Header({ onRequestConsultation }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleMobileCta = () => {
    setMobileMenuOpen(false);
    onRequestConsultation();
  };

  const showLightHeader = scrolled && !mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          showLightHeader
            ? 'border-b border-[#DDD5C7]/80 bg-[#F7F4EE]/95 py-3 shadow-[0_6px_28px_rgba(17,34,29,0.06)] backdrop-blur-md'
            : 'border-b border-[#F7F4EE]/10 bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a
            href="#inicio"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Corretora Imobiliária ABC - Voltar ao início"
            className="rounded-sm"
          >
            <BrandLogo variant={showLightHeader ? 'dark' : 'light'} />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs font-medium tracking-[0.14em] uppercase transition-colors duration-200 ${
                  showLightHeader
                    ? 'text-[#1B1F1D]/80 hover:text-[#8C6534]'
                    : 'text-[#F7F4EE]/85 hover:text-[#B68A52]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={onRequestConsultation}
              className={`group inline-flex cursor-pointer items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-all duration-300 ${
                showLightHeader
                  ? 'bg-[#11221D] text-[#F7F4EE] hover:bg-[#1C362E]'
                  : 'border border-[#B68A52]/65 bg-[#B68A52] text-[#0C1814] hover:bg-[#C69B63]'
              }`}
            >
              <span>Agendar Consultoria</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border transition-colors lg:hidden ${
              showLightHeader
                ? 'border-[#11221D]/15 text-[#11221D] hover:bg-[#EFEAE0]'
                : 'border-[#F7F4EE]/25 text-[#F7F4EE] hover:bg-[#F7F4EE]/10'
            }`}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-40 bg-[#0C1814] transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
          <nav aria-label="Navegação mobile" className="flex flex-col">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-[#F7F4EE]/10 py-4 text-[#F7F4EE] transition-colors hover:text-[#B68A52]"
              >
                <span className="font-display text-3xl font-medium">
                  {link.label}
                </span>
                <span className="text-xs tracking-[0.2em] text-[#B68A52]">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-[#F7F4EE]/65">
              Atendimento consultivo para compra, venda e investimento imobiliário em
              Cascavel, Paraná.
            </p>
            <button
              type="button"
              onClick={handleMobileCta}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#B68A52] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#0C1814] uppercase transition-colors hover:bg-[#C69B63]"
            >
              <span>Solicitar Curadoria Personalizada</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
