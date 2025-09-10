'use client';

import React, { ReactNode } from 'react';
import { sanitizeHTML } from '@/lib/sanitize';

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface FAQProps {
  title?: string | ReactNode;
  faqs: FAQItem[];
}

export default function FAQ({ title = "FAQs", faqs }: FAQProps) {
  return (
    <section className="faq-section">
      <div className="container-fluid p-0">
        <div className="faq-header d-flex justify-content-between align-items-center mb-5 px-7" data-aos="fade-up">
          <div className="faq-title">
            <h2>{title}</h2>
          </div>
        </div>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={faq.id} className="faq-item" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
              <div className="faq-number">{String(faq.id).padStart(2, '0')}</div>
              <div className="faq-content">
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                </div>
                <div className="faq-answer">
                  <div dangerouslySetInnerHTML={{ __html: sanitizeHTML(faq.answer) }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}