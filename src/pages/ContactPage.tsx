import { ArrowDownRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { ContactSection } from '../components/contact/ContactSection';
import { ADDRESS_LINES, CONTACT_EMAILS, MAP_URL, PHONE, WHATSAPP_URL } from '../lib/site';
import { trackWhatsAppClick } from '../lib/analytics';
import { contactTimeline } from '../data/solutions';
import { Reveal } from '../components/animation/Reveal';

export function ContactPage() {
  return (
    <section className="container contact-page" id="contact">
      <Reveal className="contact-intro">
        <p className="eyebrow">LET’S TALK · NOIDA, INDIA</p>
        <h1>
          What would you
          <br />
          like to <span>build?</span>
        </h1>
        <p className="lead">
          A clear brief or an early idea—either is a great place to start. Tell us about your business and what you want to improve, and we’ll come back with practical next steps.
        </p>

        <figure className="media-frame contact-studio-photo">
          <img
            src="/images/discovery-planning.jpg"
            alt="Illustration of an architecture diagram on a laptop beside a notebook of sketches"
            width={1408}
            height={792}
            loading="eager"
            decoding="async"
          />
          <figcaption className="media-caption">
            <strong>Discovery-first scoping</strong> — Every project starts with clear workflows before a quote is finalized.
          </figcaption>
        </figure>

        <div className="contact-direct">
          <p className="eyebrow">PREFER EMAIL OR WHATSAPP?</p>
          {CONTACT_EMAILS.map(email => (
            <a key={email} href={`mailto:${email}`}>
              {email} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('contact_page')}>
            <MessageCircle size={15} aria-hidden="true" /> Chat on WhatsApp ({PHONE}) <ArrowUpRight size={17} aria-hidden="true" />
          </a>

          <p className="eyebrow contact-visit">OUR ADDRESS</p>
          <address className="contact-address">
            <a href={MAP_URL} target="_blank" rel="noopener">
              {ADDRESS_LINES.map(line => (
                <span key={line}>{line}</span>
              ))}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </address>
        </div>

        <div className="what-next">
          <ArrowDownRight size={25} strokeWidth={1.5} aria-hidden="true" />
          <div>
            <h2>What happens after you send this?</h2>
            <ol className="contact-timeline">
              {contactTimeline.map(item => (
                <li key={item.step}>
                  <span>{item.step}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <ContactSection />
      </Reveal>
    </section>
  );
}
