import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_NUMBER,
  buildChatbotWhatsAppMessage,
  buildChatbotWhatsAppUrl,
  buildContactWhatsAppMessage,
  buildContactWhatsAppUrl,
  formatCatalogQuoteMessage,
  formatHourLabel,
  formatPhoneInput,
  getGreetingByHour,
  isValidBrazilPhone,
  isValidEmail,
  validateContactForm,
} from './whatsapp';

test('getGreetingByHour returns exact Portuguese greetings for all time bands', () => {
  assert.equal(getGreetingByHour(5), 'Bom dia!');
  assert.equal(getGreetingByHour(11), 'Bom dia!');
  assert.equal(getGreetingByHour(12), 'Boa tarde!');
  assert.equal(getGreetingByHour(17), 'Boa tarde!');
  assert.equal(getGreetingByHour(18), 'Boa noite!');
  assert.equal(getGreetingByHour(23), 'Boa noite!');
  assert.equal(getGreetingByHour(0), 'Boa noite!');
  assert.equal(getGreetingByHour(4), 'Boa noite!');
});

test('formatHourLabel pads hours and minutes with leading zeros', () => {
  const date = new Date(2026, 11, 26, 8, 5, 0);
  assert.equal(formatHourLabel(date), '08:05');
});

test('formatPhoneInput formats landline and mobile Brazilian numbers', () => {
  assert.equal(formatPhoneInput('91996156672'), '(91) 99615-6672');
  assert.equal(formatPhoneInput('9132245566'), '(91) 3224-5566');
  assert.equal(formatPhoneInput('91'), '(91');
  assert.equal(formatPhoneInput(''), '');
});

test('isValidEmail and isValidBrazilPhone validate correctly', () => {
  assert.equal(isValidEmail('compras@acouguebelem.com.br'), true);
  assert.equal(isValidEmail('email-invalido'), false);
  assert.equal(isValidBrazilPhone('(91) 99615-6672'), true);
  assert.equal(isValidBrazilPhone('919961566'), false);
});

test('validateContactForm flags missing or invalid fields and accepts valid data', () => {
  const emptyErrors = validateContactForm({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Carlos Eduardo',
    phone: '(91) 99615-6672',
    email: 'carlos@acouguepara.com.br',
    subject: 'Compra B2B / Cotação',
    message: 'Gostaria de receber a tabela de preços para entrega semanal em Belém.',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('buildContactWhatsAppUrl builds properly encoded wa.me link', () => {
  const data = {
    name: 'Marcos Silva',
    phone: '(91) 98888-1234',
    email: 'marcos@mercado.com.br',
    subject: 'Logística e Entregas',
    message: 'Preciso confirmar rota para Ananindeua.',
  };
  const message = buildContactWhatsAppMessage(data);
  assert.ok(message.includes('Marcos Silva'));
  assert.ok(message.includes('Logística e Entregas'));
  assert.ok(message.includes('\n'));

  const url = buildContactWhatsAppUrl(data);
  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);
});

test('buildChatbotWhatsAppUrl preserves greeting, name, subjects, and notes', () => {
  const data = {
    greeting: 'Boa tarde!',
    timestampLabel: '14:30',
    name: 'Fernanda',
    subjects: [
      'Cotação / Compra de Carnes (B2B)',
      'Rastreabilidade e Certificação',
    ],
    notes: 'Atendo 2 açougues no bairro Marco.',
  };
  const message = buildChatbotWhatsAppMessage(data);
  assert.ok(message.includes('Boa tarde! (14:30)'));
  assert.ok(message.includes('Fernanda'));
  assert.ok(message.includes('Cotação / Compra de Carnes (B2B)'));
  assert.ok(message.includes('Atendo 2 açougues no bairro Marco.'));

  const url = buildChatbotWhatsAppUrl(data);
  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
});

test('formatCatalogQuoteMessage formats empty, single, and multiple cuts cleanly', () => {
  assert.equal(formatCatalogQuoteMessage([]), '');

  const single = formatCatalogQuoteMessage([
    {
      code: 'NOB-01',
      name: 'Picanha Bovina Selecionada',
      categoryLabel: 'Cortes Nobres',
      grade: 'Grau A · Padrão Churrasco',
      packaging: 'Caixa ~18 kg',
    },
  ]);
  assert.ok(single.includes('Picanha Bovina Selecionada'));
  assert.ok(single.includes('NOB-01'));
  assert.ok(single.includes('Caixa ~18 kg'));

  const multiple = formatCatalogQuoteMessage([
    {
      code: 'NOB-01',
      name: 'Picanha Bovina Selecionada',
      categoryLabel: 'Cortes Nobres',
      grade: 'Grau A',
      packaging: 'Caixa ~18 kg',
    },
    {
      code: 'OSS-01',
      name: 'Costela Bovina Janela / Minga',
      categoryLabel: 'Carne com Osso',
      grade: 'Grau A',
      packaging: 'Caixa ~22 kg',
    },
  ]);
  assert.ok(multiple.includes('seguintes cortes'));
  assert.ok(multiple.includes('Picanha Bovina Selecionada'));
  assert.ok(multiple.includes('Costela Bovina Janela / Minga'));
});
