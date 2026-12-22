type Gtag = (command: 'event', name: string, params: Record<string, string>) => void;

// Never pass names, emails, phone numbers or message text to analytics.
function track(name: string, params: Record<string, string>) {
  const { gtag } = window as Window & { gtag?: Gtag };
  gtag?.('event', name, params);
}

export function trackFormLead(service: string) {
  track('generate_lead', { method: 'contact_form', service });
}

export function trackWhatsAppClick(placement: string) {
  track('whatsapp_click', { placement });
}
