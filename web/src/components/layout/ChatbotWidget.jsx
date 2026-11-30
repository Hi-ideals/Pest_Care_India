import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircleMore, X, RotateCcw, Bot } from 'lucide-react';
import { useSiteSettings } from '../../hooks/useSite.js';

// A small guided decision-tree "chatbot" — no AI backend needed, just a
// conversational way to route new visitors to the right page/action.
const NODES = {
  start: {
    bot: "Hi there! 👋 I'm the Pest Care India assistant. What can I help you with?",
    options: [
      { label: 'I have a pest problem', next: 'pest' },
      { label: 'Book a free survey', action: { type: 'link', to: '/book-a-survey' } },
      { label: 'Get pricing / a quote', next: 'quote' },
      { label: 'Residential services', action: { type: 'link', to: '/services/residential' } },
      { label: 'Commercial services', action: { type: 'link', to: '/services/commercial' } },
      { label: 'Find a location near me', action: { type: 'link', to: '/locations' } },
      { label: 'Talk to a human', next: 'human' },
    ],
  },
  pest: {
    bot: 'No worries — we treat all kinds of pests, from cockroaches and termites to mosquitoes and bed bugs. Want to browse our pest library or book a free inspection?',
    options: [
      { label: 'Browse pests we treat', action: { type: 'link', to: '/pests' } },
      { label: 'Book a free inspection', action: { type: 'link', to: '/book-a-survey' } },
      { label: '⬅ Back to menu', next: 'start' },
    ],
  },
  quote: {
    bot: 'Pricing depends on your property type and the pest issue. The fastest way to get an accurate quote is a free survey — our team inspects and shares a custom quote, no obligation.',
    options: [
      { label: 'Book a free survey', action: { type: 'link', to: '/book-a-survey' } },
      { label: 'Chat on WhatsApp instead', action: { type: 'whatsapp' } },
      { label: '⬅ Back to menu', next: 'start' },
    ],
  },
  human: {
    bot: 'Sure thing! You can reach our team directly:',
    options: [
      { label: 'Call us', action: { type: 'call' } },
      { label: 'WhatsApp us', action: { type: 'whatsapp' } },
      { label: 'Go to Contact page', action: { type: 'link', to: '/contact' } },
      { label: '⬅ Back to menu', next: 'start' },
    ],
  },
};

function initialMessages() {
  return [{ from: 'bot', text: NODES.start.bot }];
}

export function ChatbotWidget() {
  const { data: settings } = useSiteSettings();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [currentKey, setCurrentKey] = useState('start');
  const [messages, setMessages] = useState(initialMessages);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open]);

  function reset() {
    setCurrentKey('start');
    setMessages(initialMessages());
  }

  function handleOption(option) {
    setMessages((m) => [...m, { from: 'user', text: option.label }]);

    const action = option.action;
    if (action?.type === 'link') {
      setOpen(false);
      navigate(action.to);
      return;
    }
    if (action?.type === 'whatsapp') {
      if (settings?.whatsappNumber) {
        window.open(`https://wa.me/${settings.whatsappNumber}`, '_blank', 'noreferrer');
      }
      setMessages((m) => [...m, { from: 'bot', text: 'Opening WhatsApp for you — talk soon! 💬' }]);
      return;
    }
    if (action?.type === 'call') {
      if (settings?.phonePrimary) window.location.href = `tel:${settings.phonePrimary}`;
      setMessages((m) => [...m, { from: 'bot', text: `Call us anytime at ${settings?.phonePrimary || 'our helpline'}.` }]);
      return;
    }
    if (option.next) {
      const node = NODES[option.next];
      setCurrentKey(option.next);
      setMessages((m) => [...m, { from: 'bot', text: node.bot }]);
    }
  }

  const options = NODES[currentKey]?.options || [];

  return (
    <>
      {open && (
        <div className="fixed inset-x-4 bottom-24 z-50 flex h-[28rem] max-h-[70vh] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:inset-x-auto sm:right-5 sm:w-96">
          <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-brand-blue to-brand-blue-dark px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <Bot className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <p className="font-heading text-sm font-bold">Pest Care Assistant</p>
                <p className="text-xs text-blue-100">Usually replies instantly</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={reset}
                aria-label="Restart conversation"
                className="rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm shadow-sm ${
                    msg.from === 'user'
                      ? 'rounded-br-sm bg-brand-blue text-white'
                      : 'rounded-bl-sm border border-slate-100 bg-white text-slate-700'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {options.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-white p-3">
              {options.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => handleOption(option)}
                  className="rounded-full border border-brand-blue/30 bg-brand-blue-light px-3.5 py-1.5 text-xs font-semibold text-brand-blue-dark transition-colors hover:bg-brand-blue hover:text-white"
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        className="fixed bottom-24 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-blue to-brand-blue-dark text-white shadow-lg transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircleMore className="h-6 w-6" />}
      </button>
    </>
  );
}
