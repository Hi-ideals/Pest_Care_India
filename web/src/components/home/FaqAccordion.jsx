import { useState } from 'react';
import { Plus } from 'lucide-react';

export function FaqAccordion({ faqs = [] }) {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50"
            >
              <span className="font-heading font-semibold text-brand-blue-dark">{faq.question}</span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-blue-light text-brand-blue transition-transform ${
                  isOpen ? 'rotate-45 bg-brand-orange text-white' : ''
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>
            {isOpen && <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{faq.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
