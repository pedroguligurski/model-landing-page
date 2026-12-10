import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';

/**
 * Botão flutuante do WhatsApp ativado automaticamente assim que um número real
 * for configurado em `src/config/business.ts`.
 */
export function FloatingWhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl();

  if (!whatsappUrl) {
    return null;
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Corretora Imobiliária ABC pelo WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#B68A52]/50 bg-[#11221D] px-4 py-3 text-xs font-semibold tracking-[0.1em] text-[#F7F4EE] uppercase shadow-[0_12px_32px_rgba(12,24,20,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1A312A]"
    >
      <MessageCircle className="h-4 w-4 text-[#B68A52]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
