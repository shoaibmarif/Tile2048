'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS as DEFAULT_FAQS, FAQItem } from '../config/seo';

export type { FAQItem };
export { DEFAULT_FAQS as FAQS };

interface FaqSectionProps {
  customFaqs?: FAQItem[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ customFaqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const items = customFaqs || DEFAULT_FAQS;

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section aria-label="Frequently Asked Questions" className="w-full max-w-lg mx-auto mt-10 mb-12">
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle className="w-5 h-5 text-indigo-500" aria-hidden="true" />
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-2.5">
        {items.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const questionId = `faq-q-${idx}`;
          const answerId = `faq-a-${idx}`;

          return (
            <div
              key={idx}
              className="rounded-2xl bg-slate-100/70 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-700/40 overflow-hidden transition-colors"
            >
              <button
                id={questionId}
                onClick={() => toggle(idx)}
                aria-expanded={isOpen}
                aria-controls={answerId}
                className="w-full min-h-[44px] p-4 text-left flex items-center justify-between gap-3 text-sm font-bold text-slate-800 dark:text-slate-200 hover:text-amber-500 transition-colors focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-amber-500' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  className="px-4 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200/30 dark:border-slate-700/30 pt-3"
                >
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
