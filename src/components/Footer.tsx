import { ArrowUp, Instagram, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { NAV_LINKS } from '../data/content';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F7F4EE]/10 bg-[#0C1814] text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F7F4EE]/68">
              Consultoria e intermediação imobiliária em Cascavel, Paraná. Curadoria
              personalizada para compra, venda e investimento com segurança documental e
              critério patrimonial.
            </p>
            {BUSINESS_CONFIG.creci && (
              <p className="mt-4 text-xs tracking-[0.14em] text-[#B68A52] uppercase">
                {BUSINESS_CONFIG.creci}
              </p>
            )}
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B68A52] uppercase">
              Navegação
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F7F4EE]/72 transition-colors hover:text-[#F7F4EE]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contato"
                  className="text-sm text-[#F7F4EE]/72 transition-colors hover:text-[#F7F4EE]"
                >
                  Contato e Consultoria
                </a>
              </li>
            </ul>
          </div>

          {/* Local Info Column */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B68A52] uppercase">
              Localização & Canais
            </p>
            <div className="mt-5 space-y-3 text-sm text-[#F7F4EE]/72">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]"
                  aria-hidden="true"
                />
                <span>
                  {BUSINESS_CONFIG.streetAddress
                    ? `${BUSINESS_CONFIG.streetAddress} — ${BUSINESS_CONFIG.city}/${BUSINESS_CONFIG.stateAbbr}`
                    : `${BUSINESS_CONFIG.city} / ${BUSINESS_CONFIG.state} — Atendimento sob agendamento`}
                </span>
              </p>

              {BUSINESS_CONFIG.businessHours && (
                <p className="text-xs text-[#F7F4EE]/60">
                  Horário: {BUSINESS_CONFIG.businessHours}
                </p>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                {BUSINESS_CONFIG.instagramUrl && (
                  <a
                    href={BUSINESS_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#F7F4EE]/20 px-3.5 py-2 text-xs text-[#F7F4EE]/80 transition-colors hover:border-[#B68A52] hover:text-[#F7F4EE]"
                  >
                    <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}

                {BUSINESS_CONFIG.googleMapsUrl && (
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#F7F4EE]/20 px-3.5 py-2 text-xs text-[#F7F4EE]/80 transition-colors hover:border-[#B68A52] hover:text-[#F7F4EE]"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Google Maps</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F7F4EE]/10 pt-8 text-xs text-[#F7F4EE]/55 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BUSINESS_CONFIG.name}. Todos os direitos reservados.
          </p>

          <a
            href="#inicio"
            className="inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[#F7F4EE]/72 uppercase transition-colors hover:text-[#B68A52]"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
