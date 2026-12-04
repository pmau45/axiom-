'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { buildFaqPageSchema, type FaqEntry } from '@/app/lib/schema';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  items: FAQItem[];
  title?: string;
}

export function FAQSection({ items, title = 'Frequently Asked Questions' }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="space-y-6" aria-labelledby="faq-heading">
      {title && <h2 id="faq-heading" className="font-oswald text-4xl font-bold uppercase tracking-tight text-brand-olive mb-8 text-center">{title}</h2>}

      <div className="space-y-4">
        {items.map((item, index) => (
          <details
            key={item.question}
            className={`faq-item group bg-brand-panel ${openIndex === index ? 'is-open' : ''}`}
            open={openIndex === index}
            onClick={(e) => {
              e.preventDefault();
              handleToggle(index);
            }}
          >
            <summary className="faq-summary">
              <span>{item.question}</span>
              <ChevronDown className="w-5 h-5 text-brand-orange transition-transform group-open:rotate-180 shrink-0" />
            </summary>
            <div className="faq-body">{item.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

/** JSON-LD FAQPage schema — accepts {question,answer} or {q,a} entries */
export function FAQSchema({ items }: { items: FaqEntry[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageSchema(items)) }}
    />
  );
}
