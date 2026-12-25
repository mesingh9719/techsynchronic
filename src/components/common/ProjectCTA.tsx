import { ContactSection } from '../contact/ContactSection';
import { contactTimeline } from '../../data/solutions';
import { PHONE, WHATSAPP_CHAT_URL } from '../../lib/site';
import { trackWhatsAppClick } from '../../lib/analytics';

/** The enquiry form closes every page, so nobody has to go looking for it. */
export function ProjectCTA({ service }: { service?: string }) {
  return (
    <section className="project-cta" id="quote" data-tone="dark" aria-labelledby="project-cta-title">
      <div className="container cta-grid">
        <div className="cta-copy">
          <div className="shape cta-shape" data-shape="bloom" aria-hidden="true" />
          <h2 id="project-cta-title">Tell us what you need. We’ll tell you what it costs.</h2>
          <p>One line is enough to start. If you would rather talk, message or call {PHONE}.</p>
          <div className="actions">
            <a className="button button-ghost" href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('project_cta')}>WhatsApp us</a>
            <a className="button button-ghost" href={`tel:${PHONE.replace(/\s/g, '')}`}>Call us</a>
          </div>
          <ol className="next-steps" aria-label="What happens after you send it">
            {contactTimeline.map(item => <li key={item.step}><strong>{item.title}</strong><span>{item.detail}</span></li>)}
          </ol>
        </div>
        <ContactSection defaultService={service} />
      </div>
    </section>
  );
}
