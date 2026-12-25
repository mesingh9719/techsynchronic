import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Check, LoaderCircle } from 'lucide-react';
import { trackFormLead, trackWhatsAppClick } from '../../lib/analytics';
import { submitLead } from '../../lib/leadSubmission';
import { services } from '../../data/services';
import { INFO_EMAIL, WHATSAPP_CHAT_URL, WHATSAPP_URL } from '../../lib/site';

type Fields = { name: string; email: string; phone: string; service: string; description: string };
type Errors = Partial<Record<keyof Fields, string>>;
const choices = [
  { id: 'web-development', label: 'Website' },
  { id: 'custom-software', label: 'Business software' },
  { id: 'mobile-apps', label: 'Mobile app' },
  { id: 'ui-ux-design', label: 'Design only' },
  { id: 'not-sure', label: 'Not sure yet' },
];
const emptyFields: Fields = { name: '', email: '', phone: '', service: '', description: '' };
const subscribeToSearch = () => () => {};
function readRequestedService() {
  const id = new URLSearchParams(window.location.search).get('service');
  return services.some(service => service.id === id) ? id! : '';
}

export function ContactSection({ defaultService = 'not-sure' }: { defaultService?: string }) {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const submitting = useRef(false);
  const requestedService = useSyncExternalStore(subscribeToSearch, readRequestedService, () => '');
  const selectedService = fields.service || requestedService || defaultService;
  const serviceName = services.find(service => service.id === selectedService)?.name ?? 'Not sure yet';
  useEffect(() => { if (status === 'success' || status === 'error') feedbackRef.current?.focus(); }, [status]);

  function update(name: keyof Fields, value: string) {
    setFields(current => ({ ...current, [name]: value }));
    // Either a phone or an email is enough, so filling one also settles the other's error.
    setErrors(current => ({ ...current, [name]: undefined, ...(name === 'email' ? { phone: undefined } : {}) }));
    if (status === 'error') setStatus('idle');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const nextErrors: Errors = {};
    if (!fields.name.trim()) nextErrors.name = 'Enter your name.';
    const email = fields.email.trim();
    const phone = fields.phone.trim();
    if (!phone && !email) nextErrors.phone = 'Add a phone number or an email so we can reply.';
    if (phone && phone.replace(/\D/g, '').length < 7) nextErrors.phone = 'This phone number looks too short.';
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'This email address looks incomplete.';
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }
    submitting.current = true;
    setErrors({});
    setStatus('sending');
    try {
      await submitLead('New Project Inquiry — Synchronic', {
        name: fields.name.trim(), ...(email ? { email } : {}), phone: phone || 'Not provided',
        projectType: serviceName,
        projectDescription: fields.description.trim() || 'Not provided',
      });
      trackFormLead(selectedService);
      setStatus('success');
      setFields(emptyFields);
    } catch { setStatus('error'); }
    finally { submitting.current = false; }
  }
  const fieldProps = (name: keyof Fields) => ({
    id: name, name, value: fields[name],
    'aria-invalid': errors[name] ? true as const : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(name, event.target.value),
  });
  const error = (name: keyof Fields) => errors[name] ? <p className="field-error" id={`${name}-error`}>{errors[name]}</p> : null;
  const chatText = [
    `Hi Synchronic, ${fields.name.trim() ? `this is ${fields.name.trim()}. ` : ''}I’d like to discuss a project.`,
    selectedService === 'not-sure' ? '' : `Service: ${serviceName}`,
    fields.description.trim(),
  ].filter(Boolean).join('\n');

  if (status === 'success') return (
    <div className="inquiry-panel form-success" id="inquiry" ref={feedbackRef} tabIndex={-1} role="status">
      <span className="success-icon"><Check size={28} aria-hidden="true" /></span>
      <h2>Your enquiry is with us</h2>
      <p>We’ll reply within one business day. Want to talk sooner? <a className="inline-link" href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('enquiry_sent')}>Message us on WhatsApp</a>.</p>
      <button className="button button-secondary" type="button" onClick={() => setStatus('idle')}>Send another enquiry</button>
    </div>
  );

  return (
    <form className="inquiry-panel" id="inquiry" ref={formRef} noValidate onSubmit={handleSubmit} aria-labelledby="inquiry-title" aria-busy={status === 'sending'}>
      <h2 id="inquiry-title">Get a quote</h2>
      <fieldset disabled={status === 'sending'}><legend className="sr-only">Project enquiry details</legend>
        <fieldset className="field service-choices">
          <legend>What do you need?</legend>
          <div>
            {choices.map(option => (
              <label key={option.id}>
                <input type="radio" name="service" value={option.id} checked={selectedService === option.id} onChange={() => update('service', option.id)} />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="field"><label htmlFor="name">Your name</label><input {...fieldProps('name')} autoComplete="name" maxLength={100} required />{error('name')}</div>
        <div className="form-row">
          <div className="field"><label htmlFor="phone">Phone or WhatsApp</label><input {...fieldProps('phone')} type="tel" autoComplete="tel" maxLength={30} />{error('phone')}</div>
          <div className="field"><label htmlFor="email">Email <span className="optional">if you prefer it</span></label><input {...fieldProps('email')} type="email" autoComplete="email" maxLength={254} />{error('email')}</div>
        </div>
        <div className="field"><label htmlFor="description">About the project <span className="optional">optional</span></label><textarea {...fieldProps('description')} rows={3} maxLength={6000} placeholder="For example: a website for my interior design business" /></div>
      </fieldset>
      {status === 'error' ? <div className="submit-error" role="alert" tabIndex={-1} ref={feedbackRef}><strong>Your enquiry didn’t send.</strong> Try again, send it on WhatsApp below, or email <a href={`mailto:${INFO_EMAIL}`}>{INFO_EMAIL}</a>. Your details are still here.</div> : null}
      <button className="button button-primary submit-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? <>Sending <LoaderCircle className="loading-icon" size={18} aria-hidden="true" /></> : 'Send enquiry'}</button>
      <a className="button button-secondary submit-button" href={`${WHATSAPP_URL}?text=${encodeURIComponent(chatText)}`} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('enquiry_form')}>Send on WhatsApp instead</a>
      <p className="form-note">We use these details only to reply to you. <a className="inline-link" href="/privacy/">Privacy policy</a></p>
    </form>
  );
}
