import { Reveal } from '../animation/Reveal';
import type { FaqItem } from '../../data/faqs';

type FaqSectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  faqs: readonly FaqItem[];
  className?: string;
};

export function FaqSection({
  id,
  eyebrow = 'QUESTIONS',
  title,
  description,
  faqs,
  className = 'container section case-faq',
}: FaqSectionProps) {
  return (
    <section className={className} aria-labelledby={id}>
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={id}>{title}</h2>
        </div>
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
    </section>
  );
}
