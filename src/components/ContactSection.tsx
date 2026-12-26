import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Send } from 'lucide-react';
import { CONTACT_SUBJECTS, SCENE_IMAGES } from '../data/siteData';
import {
  WHATSAPP_DISPLAY,
  buildContactWhatsAppUrl,
  formatPhoneInput,
  validateContactForm,
  type ContactFormData,
  type ContactFormErrors,
} from '../utils/whatsapp';
import { ParallaxSection } from './ParallaxSection';

interface ContactSectionProps {
  selectedSubject: string;
  prefilledMessage?: string;
  quotedCutCount?: number;
  onClearQuoteContext?: () => void;
}

export function ContactSection({
  selectedSubject,
  prefilledMessage = '',
  quotedCutCount = 0,
  onClearQuoteContext,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    subject: selectedSubject || '',
    message: prefilledMessage || '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedSubject) {
      setFormData((prev) => ({ ...prev, subject: selectedSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [selectedSubject]);

  useEffect(() => {
    if (prefilledMessage) {
      setFormData((prev) => ({ ...prev, message: prefilledMessage }));
      setErrors((prev) => ({ ...prev, message: undefined }));
      setSubmittedUrl(null);
    }
  }, [prefilledMessage]);

  const handleFieldChange = (field: keyof ContactFormData, value: string) => {
    const nextValue = field === 'phone' ? formatPhoneInput(value) : value;
    setFormData((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const url = buildContactWhatsAppUrl(formData);
    setSubmittedUrl(url);

    // Open WhatsApp safely in a new tab/window without relying on window.alert
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <ParallaxSection
      id="contato"
      backgroundImage={SCENE_IMAGES.heroNobleCuts}
      backgroundAlt="Cortes bovinos selecionados sobre ardósia escura"
      imageOpacity="opacity-48"
      panDirection="right"
      parallaxStrength={11}
      overlayClassName="bg-gradient-to-b from-[#0A0A0A]/76 via-[#0A0A0A]/54 to-[#050505]/92"
      className="py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct commercial info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="mb-3 text-sm font-medium tracking-[0.06em] text-[#C5A059]">
              Contato Direto B2B
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-[#F5F5F5]">
              Fale com nossa equipe comercial pelo WhatsApp
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A3A3A3]">
              Preencha o formulário para gerar sua solicitação estruturada diretamente no WhatsApp
              da ALZ Comércio de Carnes. Atendemos demandas de cotação, logística refrigerada,
              parcerias e rastreabilidade.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#C5A059]/20 pt-8 text-sm">
              <div className="flex items-start gap-3.5">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F5F5F5]">WhatsApp Comercial</p>
                  <a
                    href="https://wa.me/5591996156672"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block font-mono text-sm text-[#D4B475] transition-colors hover:text-[#F5F5F5]"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#F5F5F5]">Área de Cobertura</p>
                  <p className="mt-0.5 text-[#A3A3A3]">
                    Belém e Ananindeua · Estado do Pará
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass-luxury rounded-sm p-6 sm:p-9 lg:col-span-7"
          >
            {quotedCutCount > 0 && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#C5A059]/35 bg-[#5A1A26]/28 px-4 py-3 text-xs text-[#F5F5F5]">
                <span>
                  Cotação preenchida a partir do catálogo (
                  <strong className="font-mono text-[#C5A059]">{quotedCutCount}</strong>{' '}
                  {quotedCutCount === 1 ? 'corte selecionado' : 'cortes selecionados'}). Complete
                  seus dados para enviar.
                </span>
                {onClearQuoteContext && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearQuoteContext();
                      setFormData((prev) => ({ ...prev, message: '' }));
                    }}
                    className="font-medium text-[#D4B475] underline-offset-2 hover:underline"
                  >
                    Limpar
                  </button>
                )}
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-medium text-[#E5E5E5]"
                  >
                    Nome completo <span className="text-[#C5A059]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="Ex: João Almeida"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="w-full min-h-[46px] rounded-sm border border-[#C5A059]/25 bg-[#0A0A0A]/80 px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#737373] transition-colors focus:border-[#C5A059] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[#F87171]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-sm font-medium text-[#E5E5E5]"
                  >
                    Telefone / WhatsApp <span className="text-[#C5A059]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="(91) 99615-6672"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    className="w-full min-h-[46px] rounded-sm border border-[#C5A059]/25 bg-[#0A0A0A]/80 px-4 py-2.5 font-mono text-sm text-[#F5F5F5] placeholder-[#737373] transition-colors focus:border-[#C5A059] focus:outline-none"
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" role="alert" className="mt-1.5 text-xs text-[#F87171]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-medium text-[#E5E5E5]"
                  >
                    E-mail <span className="text-[#C5A059]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="contato@seuacougue.com.br"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="w-full min-h-[46px] rounded-sm border border-[#C5A059]/25 bg-[#0A0A0A]/80 px-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#737373] transition-colors focus:border-[#C5A059] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[#F87171]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-sm font-medium text-[#E5E5E5]"
                  >
                    Assunto <span className="text-[#C5A059]">*</span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className="w-full min-h-[46px] rounded-sm border border-[#C5A059]/25 bg-[#0A0A0A]/90 px-4 py-2.5 text-sm text-[#F5F5F5] transition-colors focus:border-[#C5A059] focus:outline-none"
                  >
                    <option value="">Selecione um assunto</option>
                    {CONTACT_SUBJECTS.map((subject) => (
                      <option key={subject} value={subject} className="bg-[#121212] text-[#F5F5F5]">
                        {subject}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-[#F87171]">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-medium text-[#E5E5E5]"
                >
                  Mensagem <span className="text-[#C5A059]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  placeholder="Informe o bairro (Belém ou Ananindeua), volume estimado ou dúvida específica..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="w-full rounded-sm border border-[#C5A059]/25 bg-[#0A0A0A]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#737373] transition-colors focus:border-[#C5A059] focus:outline-none resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-[#F87171]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-gold-sheen flex w-full min-h-[50px] items-center justify-center gap-2.5 rounded-sm px-6 py-3 text-sm font-semibold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F5F5]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Enviar pelo WhatsApp</span>
              </button>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-4 flex flex-col gap-3 rounded-sm border border-[#C5A059]/40 bg-[#5A1A26]/28 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                    <div className="text-sm">
                      <p className="font-semibold text-[#F5F5F5]">
                        Mensagem preparada com sucesso!
                      </p>
                      <p className="mt-0.5 text-xs text-[#D4D4D4]">
                        Caso o WhatsApp não tenha aberto automaticamente, clique no botão ao lado.
                      </p>
                    </div>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-sm border border-[#C5A059] bg-[#0A0A0A]/80 px-4 py-2 text-xs font-semibold text-[#D4B475] transition-colors hover:bg-[#C5A059] hover:text-[#0A0A0A] whitespace-nowrap"
                  >
                    <span>Abrir WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </ParallaxSection>
  );
}
