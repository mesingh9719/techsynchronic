import { useState } from 'react';
import { homeFaqs } from '../data/faqs';
import { deliveryCommitments, projectSolutions } from '../data/solutions';
import { servicePath } from '../lib/pages';
import { BUSINESS } from '../data/business';
import { SYNCHRONIC_URL, WHATSAPP_CHAT_URL } from '../lib/site';
import { trackWhatsAppClick } from '../lib/analytics';
import type { ShapeName } from '../components/animation/shapes';
import { FaqSection } from '../components/common/FaqSection';
import { Process } from '../components/common/Process';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { Reveal } from '../components/animation/Reveal';

const offers: { id: string; shape: ShapeName; title: string; text: string; points: string[]; link: string }[] = [
  {
    id: 'web-development',
    shape: 'website',
    title: 'Websites that bring you enquiries',
    text: 'A visitor should know what you do, trust you, and reach you within seconds. We design for that, on a phone first.',
    points: ['Business websites and landing pages', 'Online stores with UPI and card payments', 'Customer portals and web apps'],
    link: 'See website services',
  },
  {
    id: 'custom-software',
    shape: 'dashboard',
    title: 'Software that replaces the spreadsheets',
    text: 'Orders, stock, leads, invoices and approvals in one system that follows the way your team already works.',
    points: ['CRM and WhatsApp follow-up', 'ERP, inventory and GST billing', 'Student and training management'],
    link: 'See software services',
  },
  {
    id: 'mobile-apps',
    shape: 'phone',
    title: 'Apps for customers and field teams',
    text: 'Android and iOS apps for bookings, orders and field work, connected to the same data as your website and office.',
    points: ['Customer booking and ordering apps', 'Field staff and delivery apps', 'Backend and integrations built too'],
    link: 'See mobile app services',
  },
];

export function HomePage() {
  const { websiteOffer } = BUSINESS;
  const [service, setService] = useState<string>();
  return (
    <>
      <section className="hero" id="home" data-tone="dark" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">Websites and software that keep your business in sync</h1>
            <p className="lead">
              Synchronic designs and builds websites, business software and mobile apps in Noida. You talk directly to the person building yours.
            </p>
            <div className="actions">
              <a className="button button-primary" href="#inquiry">Get a quote</a>
              <a className="button button-ghost" href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('hero')}>WhatsApp us</a>
            </div>
            <p className="hero-note">Websites start at ₹{websiteOffer.price.toLocaleString('en-IN')}. We reply within one business day.</p>
          </div>
          <div className="shape hero-shape" data-shape="bloom" data-pin="" aria-hidden="true" />
        </div>
      </section>

      <div className="story" id="services" data-tone="dark">
        {offers.map(offer => (
          <section className="story-step" key={offer.id} aria-labelledby={`${offer.id}-title`}>
            <div className="container story-inner">
              <div className="shape story-shape" data-shape={offer.shape} data-pin="" aria-hidden="true" />
              <div className="story-copy">
                <h2 id={`${offer.id}-title`}>{offer.title}</h2>
                <p>{offer.text}</p>
                <ul>{offer.points.map(point => <li key={point}>{point}</li>)}</ul>
                <a className="text-link" href={servicePath(offer.id)}>{offer.link}</a>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="section offer-section" id="website-offer" aria-labelledby="offer-title">
        <div className="container offer-grid">
          <div>
            <h2 id="offer-title">Your business website, from</h2>
            <p className="offer-price">₹{websiteOffer.price.toLocaleString('en-IN')}</p>
            <p className="offer-terms">For a simple business website. Online stores and larger websites are quoted separately. Renewal of domain and hosting after the first year is charged separately. You get the full cost in writing before work starts.</p>
            <p className="offer-terms"><a className="inline-link" href="/guides/website-cost-india/">Compare website prices in India</a></p>
          </div>
          <div>
            <ul className="offer-list">{websiteOffer.includes.map(item => <li key={item}>{item}</li>)}</ul>
            <a className="button button-dark" href="#inquiry" onClick={() => setService('web-development')}>Get my website</a>
          </div>
        </div>
      </section>

      <section className="section work-section" id="work" aria-labelledby="work-title">
        <div className="container">
          <Reveal className="section-heading split-heading">
            <h2 id="work-title">We build software for ourselves too</h2>
            <div>
              <p>
                Synchronic CRM is our own product. It captures leads from Meta, Instagram and Google ads, replies on WhatsApp straight away, and gives every lead an owner. It is live, and you can try it today.
              </p>
              <div className="actions">
                <a className="button button-secondary" href="/case-studies/synchronic-whatsapp-crm/">Read the case study</a>
                <a className="text-link" href={SYNCHRONIC_URL} target="_blank" rel="noopener">{BUSINESS.synchronicTrial.ctaText}</a>
              </div>
            </div>
          </Reveal>
          <figure className="work-screens">
            <img className="work-screen-main" src="/images/synchronic-pipeline.webp" alt="Synchronic CRM sales pipeline with sample leads in New, Contacted, Site visit, Quote sent and Won stages" width={1920} height={1080} loading="lazy" decoding="async" />
            <img className="work-screen-over" src="/images/synchronic-inbox.webp" alt="Synchronic CRM shared inbox showing an automatic WhatsApp reply and a sample customer’s answer" width={1600} height={886} loading="lazy" decoding="async" />
            <figcaption>Real product screens, shown with sample data.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="solutions" aria-labelledby="solutions-title">
        <div className="container">
          <Reveal className="section-heading"><h2 id="solutions-title">What we can build for you</h2></Reveal>
          <div className="solution-rows">
            {projectSolutions.map(solution => (
              <a className="solution-row" href={`/contact/?service=${solution.serviceId}`} key={solution.title}>
                <solution.icon size={26} strokeWidth={1.7} aria-hidden="true" />
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
                <span>Get a quote</span>
              </a>
            ))}
          </div>
          <p className="more-links">
            Also see <a className="inline-link" href="/services/ecommerce-website-development/">e-commerce websites</a>, <a className="inline-link" href="/services/erp-software-development/">ERP software</a>, <a className="inline-link" href="/solutions/clinics-crm/">clinic CRM</a> and <a className="inline-link" href={servicePath('ui-ux-design')}>UI/UX design</a>.
          </p>
        </div>
      </section>

      <Process />

      <section className="section promise-section" id="why-us" aria-labelledby="why-title">
        <div className="container promise-grid">
          <Reveal>
            <h2 id="why-title">What you can hold us to</h2>
            <p>Synchronic is founder-led. There is no account manager between you and the work.</p>
            <a className="text-link" href="/about/">More about us</a>
          </Reveal>
          <div className="promise-list">
            {deliveryCommitments.map((item, index) => (
              <Reveal as="article" key={item.title} delay={(index % 2) * 0.12}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqSection id="home-faq-title" title="Questions people ask before starting" faqs={homeFaqs} />

      <ProjectCTA service={service} />
    </>
  );
}
