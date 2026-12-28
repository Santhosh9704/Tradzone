import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import Reveal from './Reveal.jsx';

export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0);

  // Reset to the first item when the list changes (search / category filter).
  useEffect(() => {
    setOpen(0);
  }, [items]);

  return (
    <div className="mx-auto max-w-3xl space-y-3.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={item.q} delay={Math.min(i, 6) * 50}>
            <div
              className={`overflow-hidden rounded-2xl border transition ${
                isOpen ? 'border-orange/40 bg-orange-50/60 shadow-card' : 'border-line bg-cream-50 hover:border-teal-900/20'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
              >
                <span className={`font-display text-[15.5px] font-semibold sm:text-[16px] ${isOpen ? 'text-orange-700' : 'text-teal-900'}`}>
                  {item.q}
                </span>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 ${
                    isOpen ? 'rotate-45 bg-orange text-white' : 'bg-teal-900/5 text-teal-800'
                  }`}
                >
                  <Plus className="h-[18px] w-[18px]" />
                </span>
              </button>
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-button-${i}`}
                className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-6 text-[15px] leading-relaxed text-ink-600 sm:px-6">{item.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
