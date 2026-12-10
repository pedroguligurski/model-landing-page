/**
 * Configuração centralizada da Corretora Imobiliária ABC.
 *
 * Campos comerciais ainda não fornecidos permanecem como `null` para evitar
 * dados fictícios. Basta preencher estes campos para ativar automaticamente
 * links diretos de WhatsApp, telefone, Instagram, Google Maps, CRECI e
 * integração de formulário (webhook/CRM).
 */
export interface BusinessConfig {
  readonly name: string;
  readonly shortName: string;
  readonly segment: string;
  readonly city: string;
  readonly state: string;
  readonly stateAbbr: string;
  readonly regionLabel: string;
  /** Formato internacional somente dígitos, ex.: "5545999999999" */
  readonly whatsappNumber: string | null;
  /** Telefone comercial formatado, ex.: "(45) 3000-0000" */
  readonly phoneDisplay: string | null;
  /** E-mail comercial oficial */
  readonly email: string | null;
  /** Registro CRECI oficial (Pessoa Jurídica ou Corretor Responsável) */
  readonly creci: string | null;
  /** Endereço completo do escritório em Cascavel/PR */
  readonly streetAddress: string | null;
  /** Horário oficial de atendimento */
  readonly businessHours: string | null;
  /** URL completa do perfil no Instagram */
  readonly instagramUrl: string | null;
  /** URL do Google Maps / Perfil da Empresa no Google */
  readonly googleMapsUrl: string | null;
  /** Endpoint opcional (Formspree, n8n, RD Station, webhook próprio) */
  readonly formWebhookUrl: string | null;
  readonly defaultWhatsAppMessage: string;
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'Corretora Imobiliária ABC',
  shortName: 'ABC',
  segment: 'Consultoria & Intermediação Imobiliária',
  city: 'Cascavel',
  state: 'Paraná',
  stateAbbr: 'PR',
  regionLabel: 'Cascavel · Paraná',
  whatsappNumber: null,
  phoneDisplay: null,
  email: null,
  creci: null,
  streetAddress: null,
  businessHours: null,
  instagramUrl: null,
  googleMapsUrl: null,
  formWebhookUrl: null,
  defaultWhatsAppMessage:
    'Olá! Vim pelo site da Corretora Imobiliária ABC e gostaria de uma consultoria imobiliária em Cascavel/PR.',
};

/**
 * Monta um link oficial do WhatsApp (`wa.me`) somente quando o número real
 * estiver configurado em `BUSINESS_CONFIG.whatsappNumber`.
 */
export function buildWhatsAppUrl(customMessage?: string): string | null {
  if (!BUSINESS_CONFIG.whatsappNumber) {
    return null;
  }

  const sanitizedNumber = BUSINESS_CONFIG.whatsappNumber.replace(/\D/g, '');
  if (!sanitizedNumber) {
    return null;
  }

  const message = encodeURIComponent(
    customMessage?.trim() || BUSINESS_CONFIG.defaultWhatsAppMessage,
  );

  return `https://wa.me/${sanitizedNumber}?text=${message}`;
}

/**
 * Formata números brasileiros de telefone/WhatsApp durante a digitação.
 */
export function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);

  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
