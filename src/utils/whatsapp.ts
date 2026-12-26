export const WHATSAPP_NUMBER = '5591996156672';
export const WHATSAPP_DISPLAY = '(91) 99615-6672';

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export interface ChatbotSummaryData {
  greeting: string;
  timestampLabel: string;
  name: string;
  subjects: string[];
  notes: string;
}

/**
 * Returns the Portuguese greeting based on the local hour (0-23).
 * 05:00 - 11:59 -> "Bom dia!"
 * 12:00 - 17:59 -> "Boa tarde!"
 * 18:00 - 04:59 -> "Boa noite!"
 */
export function getGreetingByHour(hour: number): string {
  const normalized = ((Math.floor(hour) % 24) + 24) % 24;
  if (normalized >= 5 && normalized < 12) {
    return 'Bom dia!';
  }
  if (normalized >= 12 && normalized < 18) {
    return 'Boa tarde!';
  }
  return 'Boa noite!';
}

export function formatHourLabel(date: Date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function formatPhoneInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidBrazilPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim() || data.name.trim().length < 3) {
    errors.name = 'Informe seu nome completo (mínimo 3 caracteres).';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Informe seu telefone ou WhatsApp.';
  } else if (!isValidBrazilPhone(data.phone)) {
    errors.phone = 'Informe um telefone válido com DDD (10 ou 11 dígitos).';
  }

  if (!data.email.trim()) {
    errors.email = 'Informe seu e-mail.';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  if (!data.subject.trim()) {
    errors.subject = 'Selecione o assunto do seu contato.';
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.';
  }

  return errors;
}

export function buildContactWhatsAppMessage(data: ContactFormData): string {
  return [
    'Olá, equipe ALZ Comércio de Carnes!',
    '',
    '*Novo Contato pelo Site*',
    `• *Nome:* ${data.name.trim()}`,
    `• *Telefone/WhatsApp:* ${data.phone.trim()}`,
    `• *E-mail:* ${data.email.trim()}`,
    `• *Assunto:* ${data.subject.trim()}`,
    '',
    '*Mensagem:*',
    data.message.trim(),
  ].join('\n');
}

export function buildContactWhatsAppUrl(data: ContactFormData): string {
  const message = buildContactWhatsAppMessage(data);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildChatbotWhatsAppMessage(data: ChatbotSummaryData): string {
  const subjectLines =
    data.subjects.length > 0
      ? data.subjects.map((subject) => `  - ${subject}`).join('\n')
      : '  - Não especificado';

  const notesText = data.notes.trim() || 'Nenhuma observação adicional.';

  return [
    `${data.greeting} (${data.timestampLabel})`,
    'Atendimento iniciado pelo Assistente Virtual da ALZ Comércio de Carnes.',
    '',
    '*Resumo da Conversa*',
    `• *Cliente:* ${data.name.trim()}`,
    '• *Assuntos selecionados:*',
    subjectLines,
    '',
    `*Observações adicionais:*\n${notesText}`,
  ].join('\n');
}

export function buildChatbotWhatsAppUrl(data: ChatbotSummaryData): string {
  const message = buildChatbotWhatsAppMessage(data);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface CatalogQuoteItem {
  code: string;
  name: string;
  categoryLabel: string;
  grade: string;
  packaging: string;
}

export function formatCatalogQuoteMessage(items: CatalogQuoteItem[]): string {
  if (items.length === 0) {
    return '';
  }

  if (items.length === 1) {
    const cut = items[0];
    return [
      `Olá! Gostaria de solicitar uma cotação B2B para o corte abaixo:`,
      `- ${cut.name} (${cut.code} · ${cut.categoryLabel})`,
      `Classificação: ${cut.grade} | Embalagem: ${cut.packaging}`,
      `Volume estimado e bairro de entrega (Belém/Ananindeua): `,
    ].join('\n');
  }

  const lines = items.map(
    (cut) => `- ${cut.name} (${cut.code} · ${cut.grade})`
  );

  return [
    `Olá! Gostaria de solicitar uma cotação B2B para os seguintes cortes do catálogo:`,
    ...lines,
    '',
    `Volume estimado e bairro de entrega (Belém/Ananindeua): `,
  ].join('\n');
}
