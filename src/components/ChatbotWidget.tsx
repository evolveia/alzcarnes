import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  MessageSquareText,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { BRAND_ASSETS, CHATBOT_SUBJECTS } from '../data/siteData';
import {
  buildChatbotWhatsAppUrl,
  formatHourLabel,
  getGreetingByHour,
} from '../utils/whatsapp';

type ChatStep = 'name' | 'subjects' | 'details' | 'summary';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<ChatStep>('name');
  const [greeting, setGreeting] = useState(() => getGreetingByHour(new Date().getHours()));
  const [startedAt, setStartedAt] = useState(() => formatHourLabel(new Date()));
  const [clientName, setClientName] = useState('');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  const initConversation = () => {
    const now = new Date();
    const dynamicGreeting = getGreetingByHour(now.getHours());
    const timeLabel = formatHourLabel(now);
    setGreeting(dynamicGreeting);
    setStartedAt(timeLabel);
    setStep('name');
    setClientName('');
    setSelectedSubjects([]);
    setAdditionalNotes('');
    setInputValue('');
    setInputError('');
    setMessages([
      {
        id: `bot-init-${now.getTime()}`,
        sender: 'bot',
        text: `${dynamicGreeting} Sou o atendente virtual da ALZ Comércio de Carnes. Para começarmos seu atendimento personalizado, qual é o seu nome?`,
        time: timeLabel,
      },
    ]);
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      initConversation();
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, step]);

  const appendMessage = (sender: 'bot' | 'user', text: string) => {
    const id = `${sender}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setMessages((prev) => [
      ...prev,
      { id, sender, text, time: formatHourLabel(new Date()) },
    ]);
  };

  const handleNameSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = inputValue.trim();
    if (cleaned.length < 2) {
      setInputError('Por favor, informe seu nome para continuarmos.');
      return;
    }

    setInputError('');
    setClientName(cleaned);
    appendMessage('user', cleaned);
    setInputValue('');
    setStep('subjects');

    window.setTimeout(() => {
      appendMessage(
        'bot',
        `Prazer em falar com você, ${cleaned}! Selecione abaixo um ou mais assuntos sobre os quais deseja conversar:`
      );
    }, 180);
  };

  const toggleSubject = (subject: string) => {
    setInputError('');
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((item) => item !== subject)
        : [...prev, subject]
    );
  };

  const handleConfirmSubjects = () => {
    if (selectedSubjects.length === 0) {
      setInputError(`${clientName}, escolha pelo menos um assunto para prosseguir.`);
      return;
    }

    setInputError('');
    appendMessage('user', selectedSubjects.join(' · '));
    setStep('details');

    window.setTimeout(() => {
      appendMessage(
        'bot',
        `Ótimo, ${clientName}! Deseja escrever mais algum detalhe, bairro de entrega ou falar sobre outro assunto?`
      );
    }, 180);
  };

  const handleDetailsSubmit = (e?: FormEvent, skip = false) => {
    if (e) e.preventDefault();
    const cleaned = skip ? '' : inputValue.trim();

    setAdditionalNotes(cleaned);
    appendMessage('user', cleaned || 'Sem observações adicionais.');
    setInputValue('');
    setInputError('');
    setStep('summary');

    window.setTimeout(() => {
      appendMessage(
        'bot',
        `Perfeito, ${clientName}! Preparei o resumo do seu atendimento abaixo. Basta clicar em "Enviar" para encaminhar diretamente ao nosso WhatsApp.`
      );
    }, 180);
  };

  const whatsappSummaryUrl = buildChatbotWhatsAppUrl({
    greeting,
    timestampLabel: startedAt,
    name: clientName || 'Cliente',
    subjects: selectedSubjects,
    notes: additionalNotes,
  });

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="Atendente Virtual ALZ Comércio de Carnes"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex h-[540px] max-h-[calc(100vh-110px)] w-[calc(100vw-32px)] max-w-[380px] flex-col overflow-hidden rounded-sm border border-[#C5A059]/35 bg-[#0F0E0E]/96 shadow-[0_24px_64px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C5A059]/25 bg-gradient-to-r from-[#1A1113] to-[#121212] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 rounded-full border border-[#C5A059]/45 bg-[#0A0A0A] p-1">
                  <img
                    src={BRAND_ASSETS.emblemIcon}
                    alt="Avatar ALZ"
                    className="h-full w-full object-contain"
                  />
                  <span
                    aria-label="Online"
                    className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border border-[#0A0A0A] bg-[#22C55E]"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F5F5]">
                    Atendente Virtual ALZ
                  </h3>
                  <p className="text-[11px] text-[#C5A059]">
                    Online · WhatsApp Comercial
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={initConversation}
                  aria-label="Reiniciar conversa"
                  title="Reiniciar conversa"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#A3A3A3] transition-colors hover:bg-[#C5A059]/15 hover:text-[#C5A059]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Fechar atendimento virtual"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#A3A3A3] transition-colors hover:bg-[#C5A059]/15 hover:text-[#F5F5F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Message Thread */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-sm px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#5A1A26] text-[#F5F5F5] border border-[#C5A059]/25'
                        : 'bg-[#1A1A1A] text-[#E5E5E5] border border-[#F5F5F5]/8'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-0.5 font-mono text-[10px] text-[#737373]">
                    {msg.time}
                  </span>
                </div>
              ))}

              {/* Step 3: Multi-select Subjects */}
              {step === 'subjects' && (
                <div className="space-y-2 pt-1">
                  {CHATBOT_SUBJECTS.map((subject) => {
                    const checked = selectedSubjects.includes(subject);
                    return (
                      <button
                        key={subject}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleSubject(subject)}
                        className={`flex w-full items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${
                          checked
                            ? 'border-[#C5A059] bg-[#C5A059]/18 text-[#F5F5F5]'
                            : 'border-[#C5A059]/20 bg-[#141414] text-[#D4D4D4] hover:border-[#C5A059]/55'
                        }`}
                      >
                        <span>{subject}</span>
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                            checked
                              ? 'border-[#C5A059] bg-[#C5A059] text-[#0A0A0A]'
                              : 'border-[#737373]'
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleConfirmSubjects}
                    className="btn-gold-sheen mt-2 flex w-full min-h-[42px] items-center justify-center rounded-sm px-4 py-2 text-xs font-semibold tracking-wide"
                  >
                    Confirmar assuntos ({selectedSubjects.length})
                  </button>
                </div>
              )}

              {/* Step 5: Final Summary Card */}
              {step === 'summary' && (
                <div className="mt-2 rounded-sm border border-[#C5A059]/40 bg-[#141112] p-4">
                  <p className="text-xs font-semibold tracking-[0.05em] text-[#C5A059]">
                    Resumo da Conversa
                  </p>
                  <dl className="mt-3 space-y-2 text-xs text-[#D4D4D4]">
                    <div>
                      <dt className="text-[#A3A3A3]">Saudação / Horário</dt>
                      <dd className="font-medium text-[#F5F5F5]">
                        {greeting} · {startedAt}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#A3A3A3]">Nome do cliente</dt>
                      <dd className="font-medium text-[#F5F5F5]">{clientName}</dd>
                    </div>
                    <div>
                      <dt className="text-[#A3A3A3]">Assuntos marcados</dt>
                      <dd className="mt-0.5 space-y-1">
                        {selectedSubjects.map((subject) => (
                          <p key={subject} className="font-medium text-[#D4B475]">
                            • {subject}
                          </p>
                        ))}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#A3A3A3]">Observações</dt>
                      <dd className="text-[#F5F5F5]">
                        {additionalNotes || 'Nenhuma observação adicional.'}
                      </dd>
                    </div>
                  </dl>

                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-sheen mt-4 flex w-full min-h-[44px] items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold tracking-wide"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Enviar</span>
                  </a>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Footer Input Bar for Name & Additional Details steps */}
            {(step === 'name' || step === 'details') && (
              <div className="border-t border-[#C5A059]/20 bg-[#121212] p-3">
                {inputError && (
                  <p role="alert" className="mb-2 text-xs text-[#F87171]">
                    {inputError}
                  </p>
                )}
                <form
                  onSubmit={
                    step === 'name'
                      ? handleNameSubmit
                      : (e) => handleDetailsSubmit(e, false)
                  }
                  className="flex items-center gap-2"
                >
                  <label htmlFor="chatbot-input" className="sr-only">
                    {step === 'name'
                      ? 'Digite seu nome'
                      : 'Digite observações adicionais'}
                  </label>
                  <input
                    id="chatbot-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value);
                      if (inputError) setInputError('');
                    }}
                    placeholder={
                      step === 'name'
                        ? 'Digite seu nome...'
                        : 'Escreva detalhes adicionais...'
                    }
                    className="min-h-[42px] flex-1 rounded-sm border border-[#C5A059]/25 bg-[#0A0A0A] px-3.5 text-sm text-[#F5F5F5] placeholder-[#737373] focus:border-[#C5A059] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Enviar resposta"
                    className="btn-gold-sheen inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-sm"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>

                {step === 'details' && (
                  <button
                    type="button"
                    onClick={() => handleDetailsSubmit(undefined, true)}
                    className="mt-2 w-full py-1 text-center text-[11px] font-medium text-[#A3A3A3] transition-colors hover:text-[#C5A059]"
                  >
                    Pular e ver resumo final
                  </button>
                )}
              </div>
            )}

            {step === 'subjects' && inputError && (
              <div className="border-t border-[#C5A059]/20 bg-[#121212] px-4 py-2.5">
                <p role="alert" className="text-xs text-[#F87171]">
                  {inputError}
                </p>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Botão flutuante de atendimento */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? 'Fechar atendente virtual ALZ'
              : 'Abrir atendente virtual ALZ'
          }
          className="group relative inline-flex h-15 w-15 items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#121212]/95 p-2 shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4B475] hover:shadow-[0_14px_40px_rgba(197,160,89,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
        >
          {isOpen ? (
            <X className="h-6 w-6 text-[#C5A059]" />
          ) : (
            <img
              src={BRAND_ASSETS.emblemIcon}
              alt="Atendente Virtual ALZ"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          )}
          <span
            aria-label="Atendente online"
            className="absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#0A0A0A] bg-[#22C55E]"
          />
          {!isOpen && (
            <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden items-center gap-2 rounded-sm border border-[#C5A059]/30 bg-[#121212]/92 px-3 py-1.5 text-xs font-medium text-[#F5F5F5] shadow-lg backdrop-blur-md whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 sm:flex">
              <MessageSquareText className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
              Falar com a ALZ
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
