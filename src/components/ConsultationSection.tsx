import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  formatBrazilianPhone,
} from '../config/business';
import {
  CONSULTATION_GOALS,
  PROPERTY_PROFILE_OPTIONS,
  type ConsultationGoal,
} from '../data/content';
import { useReveal } from '../hooks/useReveal';

interface ConsultationSectionProps {
  selectedGoal: ConsultationGoal;
  selectedProfile: string;
  onGoalChange: (goal: ConsultationGoal) => void;
  onProfileChange: (profile: string) => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

interface SubmittedBriefing {
  summaryText: string;
  whatsappUrl: string | null;
  dispatchedToWebhook: boolean;
}

export function ConsultationSection({
  selectedGoal,
  selectedProfile,
  onGoalChange,
  onProfileChange,
}: ConsultationSectionProps) {
  const { ref, isVisible } = useReveal();
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedBriefing | null>(null);
  const [copied, setCopied] = useState(false);

  // If the user picks a new profile/goal from another section after submitting,
  // allow them to immediately send a fresh inquiry.
  useEffect(() => {
    setSubmitted(null);
  }, [selectedGoal, selectedProfile]);

  const directWhatsAppUrl = buildWhatsAppUrl();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = values.name.trim();
    const phoneDigits = values.phone.replace(/\D/g, '');
    const trimmedEmail = values.email.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Informe seu nome para personalizarmos o atendimento.';
    }

    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um número de WhatsApp ou telefone com DDD.';
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Verifique o formato do e-mail informado.';
    }

    if (values.message.trim().length > 0 && values.message.trim().length < 10) {
      nextErrors.message =
        'Se desejar detalhar, escreva pelo menos 10 caracteres sobre o que procura.';
    }

    return nextErrors;
  };

  const buildBriefingMessage = (): string => {
    const lines = [
      `Olá, equipe da ${BUSINESS_CONFIG.name}!`,
      '',
      'Gostaria de solicitar uma consultoria imobiliária em Cascavel/PR:',
      `• Nome: ${values.name.trim()}`,
      `• WhatsApp/Telefone: ${values.phone.trim()}`,
    ];

    if (values.email.trim()) {
      lines.push(`• E-mail: ${values.email.trim()}`);
    }

    lines.push(`• Objetivo: ${selectedGoal}`);
    lines.push(`• Perfil de interesse: ${selectedProfile}`);

    if (values.message.trim()) {
      lines.push(`• Detalhes adicionais: ${values.message.trim()}`);
    }

    return lines.join('\n');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    const summaryText = buildBriefingMessage();
    const whatsappUrl = buildWhatsAppUrl(summaryText);
    let dispatchedToWebhook = false;

    try {
      if (BUSINESS_CONFIG.formWebhookUrl) {
        const response = await fetch(BUSINESS_CONFIG.formWebhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            business: BUSINESS_CONFIG.name,
            city: `${BUSINESS_CONFIG.city}/${BUSINESS_CONFIG.stateAbbr}`,
            name: values.name.trim(),
            phone: values.phone.trim(),
            email: values.email.trim() || null,
            goal: selectedGoal,
            propertyProfile: selectedProfile,
            message: values.message.trim() || null,
            submittedAt: new Date().toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error('Não foi possível registrar no endpoint configurado.');
        }

        dispatchedToWebhook = true;
      }

      setSubmitted({
        summaryText,
        whatsappUrl,
        dispatchedToWebhook,
      });
    } catch {
      setSubmitError(
        'Não foi possível concluir o envio automático agora. Você pode copiar o resumo do seu pedido ou tentar novamente.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submitted) return;

    try {
      await navigator.clipboard.writeText(submitted.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setValues({ name: '', phone: '', email: '', message: '' });
    setErrors({});
    setSubmitError(null);
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#11221D] py-20 text-[#F7F4EE] lg:py-28"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Conversion Proposition & Verified Local Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#B68A52] uppercase">
                Atendimento Personalizado
              </p>
              <h2 className="mt-3 font-display text-3xl leading-[1.12] font-medium text-[#F7F4EE] sm:text-5xl">
                Inicie sua consultoria imobiliária em Cascavel
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#F7F4EE]/78 sm:text-base">
                Compartilhe o que você busca — seja comprar, vender ou investir. Nosso
                atendimento começa com escuta qualificada para entregar recomendações
                objetivas e seguras.
              </p>

              {/* Verified Business Info Block */}
              <div className="mt-10 space-y-5 border-t border-[#F7F4EE]/12 pt-8">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase">
                      Área de Atuação
                    </p>
                    <p className="mt-1 text-sm text-[#F7F4EE]/75">
                      {BUSINESS_CONFIG.streetAddress
                        ? `${BUSINESS_CONFIG.streetAddress} — ${BUSINESS_CONFIG.city}/${BUSINESS_CONFIG.stateAbbr}`
                        : `${BUSINESS_CONFIG.city}, ${BUSINESS_CONFIG.state} · Atendimento presencial agendado e consultoria online`}
                    </p>
                  </div>
                </div>

                {BUSINESS_CONFIG.phoneDisplay && (
                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase">
                        Telefone Comercial
                      </p>
                      <p className="mt-1 text-sm text-[#F7F4EE]/75">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </div>
                )}

                {BUSINESS_CONFIG.email && (
                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase">
                        E-mail
                      </p>
                      <a
                        href={`mailto:${BUSINESS_CONFIG.email}`}
                        className="mt-1 inline-block text-sm text-[#F7F4EE]/75 underline-offset-4 hover:text-[#B68A52] hover:underline"
                      >
                        {BUSINESS_CONFIG.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3.5">
                  <Building2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase">
                      Atendimento Direcionado
                    </p>
                    <p className="mt-1 text-sm text-[#F7F4EE]/75">
                      Compra assistida, venda estratégica, lançamentos e imóveis
                      comerciais em Cascavel e região.
                    </p>
                  </div>
                </div>
              </div>

              {directWhatsAppUrl && (
                <div className="mt-8">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-sm border border-[#B68A52] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#B68A52] hover:text-[#0C1814]"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>Conversar pelo WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div className="mt-10 rounded-sm border border-[#B68A52]/25 bg-[#0C1814]/65 p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B68A52]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-relaxed text-[#F7F4EE]/72">
                  Seus dados são utilizados exclusivamente para preparar o seu
                  atendimento imobiliário, em conformidade com a LGPD e sem envio de
                  spam.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#DDD5C7]/20 bg-[#F7F4EE] p-6 text-[#1B1F1D] shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-10">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6 py-2"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="mt-1 h-6 w-6 shrink-0 text-[#11221D]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6534] uppercase">
                        Briefing Preparado com Sucesso
                      </p>
                      <h3 className="mt-1.5 font-display text-3xl font-medium text-[#11221D]">
                        Seu pedido de consultoria está pronto
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525B56]">
                        {submitted.dispatchedToWebhook
                          ? 'Recebemos seus dados com sucesso. Nossa equipe analisará o perfil informado para retornar o contato.'
                          : 'Este projeto está em modo demonstrativo (sem número de WhatsApp ou CRM configurado ainda). O resumo abaixo já está estruturado e pronto para envio assim que os canais comerciais forem conectados.'}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-sm border border-[#DDD5C7] bg-[#EFEAE0] p-5">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C6534] uppercase">
                      Resumo estruturado do atendimento
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1B1F1D] sm:text-sm">
                      {submitted.summaryText}
                    </pre>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    {submitted.whatsappUrl && (
                      <a
                        href={submitted.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#11221D] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#1A312A]"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        <span>Enviar pelo WhatsApp</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#11221D] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                        submitted.whatsappUrl
                          ? 'bg-transparent text-[#11221D] hover:bg-[#11221D] hover:text-[#F7F4EE]'
                          : 'bg-[#11221D] text-[#F7F4EE] hover:bg-[#1A312A]'
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#B68A52]" aria-hidden="true" />
                          <span>Resumo copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copiar mensagem de atendimento</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex cursor-pointer items-center justify-center rounded-sm border border-[#DDD5C7] px-5 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#1B1F1D] uppercase transition-colors hover:border-[#11221D]"
                    >
                      Nova solicitação
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-[#DDD5C7] pb-5">
                    <h3 className="font-display text-3xl font-medium text-[#11221D]">
                      Solicitar consultoria personalizada
                    </h3>
                    <p className="mt-1.5 text-sm text-[#525B56]">
                      Preencha os campos abaixo para estruturarmos as melhores opções em
                      Cascavel.
                    </p>
                  </div>

                  {/* Goal Selector Chips */}
                  <fieldset>
                    <legend className="text-xs font-semibold tracking-[0.14em] text-[#11221D] uppercase">
                      Qual é o seu objetivo?
                    </legend>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {CONSULTATION_GOALS.map((goal) => {
                        const active = selectedGoal === goal;
                        return (
                          <button
                            key={goal}
                            type="button"
                            onClick={() => onGoalChange(goal)}
                            aria-pressed={active}
                            className={`cursor-pointer rounded-sm border px-4 py-3 text-left text-xs font-medium transition-all duration-200 ${
                              active
                                ? 'border-[#11221D] bg-[#11221D] text-[#F7F4EE]'
                                : 'border-[#DDD5C7] bg-white/75 text-[#1B1F1D] hover:border-[#8C6534]'
                            }`}
                          >
                            {goal}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Property Profile Select */}
                  <div>
                    <label
                      htmlFor="property-profile"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#11221D] uppercase"
                    >
                      Perfil de imóvel
                    </label>
                    <select
                      id="property-profile"
                      value={selectedProfile}
                      onChange={(event) => onProfileChange(event.target.value)}
                      className="mt-2 w-full rounded-sm border border-[#DDD5C7] bg-white px-4 py-3.5 text-sm text-[#1B1F1D] transition-colors focus:border-[#11221D] focus:outline-none"
                    >
                      {PROPERTY_PROFILE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="client-name"
                        className="block text-xs font-semibold tracking-[0.14em] text-[#11221D] uppercase"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="client-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Como podemos chamar você?"
                        value={values.name}
                        onChange={(event) => {
                          setValues((prev) => ({ ...prev, name: event.target.value }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'client-name-error' : undefined}
                        className={`mt-2 w-full rounded-sm border bg-white px-4 py-3.5 text-sm text-[#1B1F1D] placeholder:text-[#525B56]/60 focus:outline-none ${
                          errors.name
                            ? 'border-red-700'
                            : 'border-[#DDD5C7] focus:border-[#11221D]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="client-name-error"
                          className="mt-1.5 text-xs text-red-700"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-phone"
                        className="block text-xs font-semibold tracking-[0.14em] text-[#11221D] uppercase"
                      >
                        WhatsApp / Telefone *
                      </label>
                      <input
                        id="client-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        placeholder="(45) 99999-9999"
                        value={values.phone}
                        onChange={(event) => {
                          const formatted = formatBrazilianPhone(event.target.value);
                          setValues((prev) => ({ ...prev, phone: formatted }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'client-phone-error' : undefined
                        }
                        className={`mt-2 w-full rounded-sm border bg-white px-4 py-3.5 text-sm text-[#1B1F1D] placeholder:text-[#525B56]/60 focus:outline-none ${
                          errors.phone
                            ? 'border-red-700'
                            : 'border-[#DDD5C7] focus:border-[#11221D]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="client-phone-error"
                          className="mt-1.5 text-xs text-red-700"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional Email */}
                  <div>
                    <label
                      htmlFor="client-email"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#11221D] uppercase"
                    >
                      E-mail <span className="font-normal text-[#525B56]">(opcional)</span>
                    </label>
                    <input
                      id="client-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="voce@exemplo.com.br"
                      value={values.email}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, email: event.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'client-email-error' : undefined}
                      className={`mt-2 w-full rounded-sm border bg-white px-4 py-3.5 text-sm text-[#1B1F1D] placeholder:text-[#525B56]/60 focus:outline-none ${
                        errors.email
                          ? 'border-red-700'
                          : 'border-[#DDD5C7] focus:border-[#11221D]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="client-email-error"
                        className="mt-1.5 text-xs text-red-700"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="client-message"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#11221D] uppercase"
                    >
                      Bairros de interesse, faixa de valor ou observações{' '}
                      <span className="font-normal text-[#525B56]">(opcional)</span>
                    </label>
                    <textarea
                      id="client-message"
                      name="message"
                      rows={3}
                      placeholder="Ex.: Busco apartamento com 3 quartos próximo ao Centro ou Região do Lago, ou desejo avaliar minha casa para venda."
                      value={values.message}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, message: event.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'client-message-error' : undefined
                      }
                      className={`mt-2 w-full resize-none rounded-sm border bg-white px-4 py-3.5 text-sm text-[#1B1F1D] placeholder:text-[#525B56]/60 focus:outline-none ${
                        errors.message
                          ? 'border-red-700'
                          : 'border-[#DDD5C7] focus:border-[#11221D]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="client-message-error"
                        className="mt-1.5 text-xs text-red-700"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
                    >
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#11221D] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#F7F4EE] uppercase transition-all duration-300 hover:bg-[#1C362E] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>
                      {isSubmitting
                        ? 'Preparando solicitação...'
                        : 'Solicitar Atendimento Consultivo'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#B68A52] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
