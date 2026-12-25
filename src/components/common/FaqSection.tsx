import { Reveal } from '../animation/Reveal';
import type { FaqItem } from '../../data/faqs';

type FaqSectionProps = {
  id: string;
  title: string;
  description?: string;
  faqs: readonly FaqItem[];
};

export function FaqSection({ id, title, description, faqs }: FaqSectionProps) {
  return (
    <section className="section faq-section" aria-labelledby={id}>
      <div className="container faq-grid">
        <Reveal>
          <h2 id={id}>{title}</h2>
          {description ? <p>{description}</p> : null}
        </Reveal>
        <div className="faq-list">
          {faqs.map(faq => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
