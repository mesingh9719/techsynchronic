import { ContactSection } from '../components/contact/ContactSection';
import { ADDRESS_LINES, CONTACT_EMAILS, MAP_URL, PHONE, WHATSAPP_CHAT_URL } from '../lib/site';
import { trackWhatsAppClick } from '../lib/analytics';
import { contactTimeline } from '../data/solutions';

export function ContactPage() {
  return (
    <section className="contact-page" id="contact" data-tone="dark">
      <div className="container cta-grid">
        <div className="cta-copy">
          <h1>What would you like to build?</h1>
          <p className="lead">A clear brief or a rough idea both work. Tell us what you need and we’ll come back with next steps and a price.</p>
          <dl className="contact-ways">
            <div><dt>WhatsApp</dt><dd><a href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('contact_page')}>{PHONE}</a></dd></div>
            <div><dt>Call</dt><dd><a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a></dd></div>
            <div><dt>Email</dt><dd>{CONTACT_EMAILS.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}</dd></div>
            <div><dt>Office</dt><dd><a href={MAP_URL} target="_blank" rel="noopener">{ADDRESS_LINES.join(', ')}</a></dd></div>
          </dl>
          <h2>What happens next</h2>
          <ol className="next-steps">
            {contactTimeline.map(item => <li key={item.step}><strong>{item.title}</strong><span>{item.detail}</span></li>)}
          </ol>
        </div>
        <ContactSection />
      </div>
    </section>
  );
}
