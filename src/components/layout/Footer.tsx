import { Brand } from '../common/Brand';
import { services } from '../../data/services';
import { ADDRESS_LINES, CONTACT_EMAILS, MAP_URL, PHONE } from '../../lib/site';
import { servicePath } from '../../lib/pages';

export function Footer() {
  return (
    <footer className="site-footer" data-tone="dark">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>Websites, business software and mobile apps, designed and built in Noida.</p>
          </div>
          <div>
            <h2>What we build</h2>
            {services.map(service => <a key={service.id} href={servicePath(service.id)}>{service.name}</a>)}
            <a href="/services/crm-software-development/">CRM software</a>
            <a href="/services/ecommerce-website-development/">E-commerce websites</a>
            <a href="/services/erp-software-development/">ERP software</a>
          </div>
          <div>
            <h2>Company</h2>
            <a href="/services/">All services</a>
            <a href="/case-studies/synchronic-whatsapp-crm/">Synchronic CRM case study</a>
            <a href="/solutions/clinics-crm/">Clinic CRM</a>
            <a href="/guides/">Price guides</a>
            <a href="/about/">About us</a>
            <a href="/contact/">Contact</a>
          </div>
          <div>
            <h2>Talk to us</h2>
            <a href={`tel:${PHONE.replace(/\s/g, '')}`}>{PHONE}</a>
            {CONTACT_EMAILS.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}
            <address><a href={MAP_URL} target="_blank" rel="noopener">{ADDRESS_LINES.join(', ')}</a></address>
          </div>
        </div>
        <div className="footer-bottom"><p>© Synchronic. All rights reserved.</p><a href="/privacy/">Privacy policy</a></div>
      </div>
    </footer>
  );
}
