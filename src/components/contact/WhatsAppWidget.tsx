import { useEffect, useState } from 'react';
import { trackWhatsAppClick } from '../../lib/analytics';
import { PHONE, WHATSAPP_CHAT_URL } from '../../lib/site';

function WhatsAppIcon() {
  return <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M27 15.5a11 11 0 0 1-16.4 9.6L5 27l1.8-5.6A11 11 0 1 1 27 15.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="m12.1 9.8 1.5 3-1.3 1.5c1 2 2.4 3.4 4.4 4.3l1.5-1.4 3 1.5c-.2 1.8-1.2 2.7-2.9 2.3-4.9-1.2-8.2-4.5-9.2-8.9-.4-1.5.8-2.4 3-2.3Z" fill="currentColor" />
  </svg>;
}

/** A floating button on desktop, and a bottom bar with every way to reach us on phones. */
export function WhatsAppWidget({ quoteHref }: { quoteHref: string }) {
  // Step aside while the enquiry form is on screen: it has its own WhatsApp button.
  const [formVisible, setFormVisible] = useState(false);
  useEffect(() => {
    const form = document.getElementById('inquiry');
    if (!form) return;
    const observer = new IntersectionObserver(entries => setFormVisible(entries[entries.length - 1].isIntersecting), { rootMargin: '0px 0px -25% 0px' });
    observer.observe(form.parentElement!);
    return () => observer.disconnect();
  }, []);
  return <div className="contact-bar" data-hidden={formVisible}>
    <a className="contact-bar-call" href={`tel:${PHONE.replace(/\s/g, '')}`}>Call</a>
    <a className="contact-bar-whatsapp" href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" onClick={() => trackWhatsAppClick('floating_button')}>
      <WhatsAppIcon /><span>WhatsApp</span>
    </a>
    <a className="contact-bar-quote" href={quoteHref}>Get a quote</a>
  </div>;
}
