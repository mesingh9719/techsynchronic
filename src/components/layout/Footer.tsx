import { ArrowUpRight } from 'lucide-react';
import { Brand } from '../common/Brand';
import { services } from '../../data/services';
import { ADDRESS_LINES, CONTACT_EMAILS, MAP_URL } from '../../lib/site';
import { servicePath } from '../../lib/pages';

export function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-grid">
      <div className="footer-brand"><Brand /><p>Thoughtful design. Practical software.<br />Built around your business.</p></div>
      <div><h2>Explore</h2><a href="/services/">Services</a><a href="/solutions/clinics-crm/">Clinic CRM</a><a href="/case-studies/synchronic-whatsapp-crm/">Case study</a><a href="/about/">About us</a><a href="/contact/">Contact</a></div>
      <div><h2>What we build</h2>{services.map(service => <a key={service.id} href={servicePath(service.id)}>{service.name}</a>)}<a href="/services/ecommerce-website-development/">E-commerce Websites</a><a href="/services/erp-software-development/">ERP Software</a></div>
      <div className="footer-contact"><h2>Let’s talk</h2>{CONTACT_EMAILS.map(email => <a className="email-link" key={email} href={`mailto:${email}`}>{email} <ArrowUpRight size={14} aria-hidden="true" /></a>)}<address className="footer-address"><a href={MAP_URL} target="_blank" rel="noopener">{ADDRESS_LINES.map(line => <span key={line}>{line}</span>)}</a></address><p>Have an idea? We’d like to hear it.</p></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} TechSynchronic. All rights reserved.</p><a href="/privacy/">Privacy policy</a></div>
  </div></footer>;
}
