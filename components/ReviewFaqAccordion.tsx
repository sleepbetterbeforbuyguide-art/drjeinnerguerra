'use client';

import { useState } from 'react';
import type { ReviewFaq } from '@/lib/reviews';

export default function ReviewFaqAccordion({ faqs }: { faqs: ReviewFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="d-flex flex-column gap-3">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="bg-light rounded-1 overflow-hidden border">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-100 text-start border-0 bg-transparent p-3 p-md-4 d-flex justify-content-between align-items-center gap-3 fw-bold text-dark"
              style={{ cursor: 'pointer' }}
            >
              <span>{item.question}</span>
              <span className="id-color fs-20 flex-shrink-0">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="px-3 px-md-4 pb-3 pb-md-4 text-dark op-8">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
