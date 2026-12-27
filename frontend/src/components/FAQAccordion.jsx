import { useState } from 'react';
import { Plus } from 'lucide-react';
import Reveal from './Reveal.jsx';

export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={item.q} delay={i * 60}>
            <div className={`overflow-hidden rounded-2xl border transition ${isOpen ? 'border-gold/40 bg-gold/5 shadow-card' : 'border-emerald-100 bg-white'}`}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className={`font-display text-[16px] font-semibold ${isOpen ? 'text-gold-dark' : 'text-ink-900'}`}>{item.q}</span>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${isOpen ? 'rotate-45 bg-gold text-emerald-900' : 'bg-emerald-50 text-emerald-700'}`}>
                  <Plus className="h-4.5 w-4.5" size={18} />
                </span>
              </button>
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-button-${i}`}
                className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-500">{item.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
