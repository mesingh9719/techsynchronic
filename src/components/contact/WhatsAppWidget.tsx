import { trackWhatsAppClick } from '../../lib/analytics';
import { WHATSAPP_URL } from '../../lib/site';

const chatUrl = `${WHATSAPP_URL}?text=${encodeURIComponent('Hi TechSynchronic, I’d like to discuss a project.')}`;

function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M27 15.5a11 11 0 0 1-16.4 9.6L5 27l1.8-5.6A11 11 0 1 1 27 15.5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="m12.1 9.8 1.5 3-1.3 1.5c1 2 2.4 3.4 4.4 4.3l1.5-1.4 3 1.5c-.2 1.8-1.2 2.7-2.9 2.3-4.9-1.2-8.2-4.5-9.2-8.9-.4-1.5.8-2.4 3-2.3Z" fill="currentColor" />
  </svg>;
}

export function WhatsAppWidget() {
  return <div className="whatsapp-widget">
    <a className="whatsapp-trigger" href={chatUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" onClick={() => trackWhatsAppClick('floating_button')}>
      <WhatsAppIcon size={29} /><span>WhatsApp</span>
    </a>
  </div>;
}
