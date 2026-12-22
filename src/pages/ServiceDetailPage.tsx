import { BUSINESS } from '../data/business';
import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { Reveal } from '../components/animation/Reveal';
import { FaqSection } from '../components/common/FaqSection';
import { Process } from '../components/common/Process';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { services } from '../data/services';
import { serviceDetails } from '../data/serviceDetails';
import { deliveryCommitments } from '../data/solutions';
import { pages, servicePath } from '../lib/pages';
import { ADDRESS } from '../lib/site';

export function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const service = services.find(item => item.id === serviceId)!;
  const detail = serviceDetails[serviceId];
  const others = services.filter(item => item.id !== serviceId);
  const contactHref = `/contact/?service=${service.id}`;

  return (
    <>
      <nav className="container breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/services/">Services</a>
          </li>
          <li aria-current="page">{service.name}</li>
        </ol>
      </nav>

      <Reveal as="section" className="container page-intro case-intro" staggerChildren>
        <p className="eyebrow" data-reveal-item>
          <span className="blue-line" />
          {detail.eyebrow}
        </p>
        <div className="services-hero-split" data-reveal-item>
          <div>
            <h1>
              {detail.h1[0]}
              <br />
              <span>{detail.h1[1]}</span>
            </h1>
            <p className="lead">{detail.intro}</p>
            {service.id === 'web-development' ? <p className="price-note">{BUSINESS.websiteOffer.text}</p> : null}
            <div className="hero-actions">
              <a className="button button-primary" href={contactHref}>
                Discuss your project <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="text-link" href="#what-we-build">
                What we build <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="hero-note service-location">
              <MapPin size={14} aria-hidden="true" />
              Based in {ADDRESS.street}, {ADDRESS.city}. Working with businesses across Delhi NCR and India.
            </p>
          </div>
          <figure className="media-frame">
            <img
              src={service.image}
              alt={service.imageAlt}
              width={1408}
              height={792}
              loading="eager"
              decoding="async"
            />
            <figcaption className="media-caption">
              <strong>{service.name}</strong> — {service.imageCaption}
            </figcaption>
          </figure>
        </div>
      </Reveal>

      {service.id === 'web-development' ? (
        <section className="section why-section" id="brand-website" aria-labelledby="brand-website-title">
          <Reveal className="container website-offer">
            <div>
              <p className="eyebrow">SIMPLE BRAND WEBSITE</p>
              <h2 id="brand-website-title">Your business online from ₹{BUSINESS.websiteOffer.price.toLocaleString('en-IN')}</h2>
              <p>Domain and hosting renewals after the first year are charged separately. You get the full cost in writing before work starts.</p>
              <a className="button button-primary" href={contactHref}>
                Get my website <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <ul className="featured-work-list" aria-label="What’s included">
              {BUSINESS.websiteOffer.includes.map(item => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      ) : null}

      <section className="container section" aria-labelledby="service-problems-title">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">THE PROBLEMS WE SOLVE</p>
            <h2 id="service-problems-title">Sound familiar?</h2>
          </div>
          <p>{service.fit}</p>
        </Reveal>
        <div className="principles-grid">
          {detail.problems.map((item, index) => (
            <Reveal as="article" key={item.title} delay={index * 0.08}>
              <span className="eyebrow">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section why-section" id="what-we-build" aria-labelledby="service-build-title">
        <div className="container service-detail service-detail-page">
          <Reveal className="service-detail-intro">
            <div className="detail-label">
              <service.icon size={23} strokeWidth={1.5} aria-hidden="true" />
              <span>WHAT WE BUILD</span>
            </div>
            <h2 id="service-build-title">{service.title}</h2>
            <p>{service.detail}</p>
            <ul className="service-stack-list" aria-label={`${service.name} focus areas`}>
              {service.stack.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="service-detail-actions">
              <a className="button button-primary" href={contactHref}>
                Tell us what you need <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
          <Reveal className="service-detail-offerings" delay={0.08}>
            <h3>Services include</h3>
            <ul>
              {service.offerings.map(offering => (
                <li key={offering}>
                  <Check size={15} aria-hidden="true" />
                  {offering}
                </li>
              ))}
            </ul>
            <div className="fit-note">
              <h3>Who we work with</h3>
              <ul className="fit-list">
                {detail.forWho.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {detail.caseStudy ? (
        <section className="container section featured-work-section service-case" aria-labelledby="service-case-title">
          <Reveal className="featured-work featured-work-showcase">
            <div className="featured-work-body">
              <p className="eyebrow">CASE STUDY</p>
              <h2 id="service-case-title">Synchronic: a WhatsApp CRM for small sales teams</h2>
              <p>{detail.caseStudy}</p>
              <ul className="featured-work-list">
                {[
                  'Lead capture from ads, forms, and spreadsheets',
                  'Instant WhatsApp replies and auto-assignment',
                  'Shared inbox and daily follow-up lists',
                  'Pipelines, reports, quotes, and GST invoices',
                ].map(item => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="hero-actions">
                <a className="button button-primary" href={pages.synchronic.path}>
                  Read the case study <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className="text-link" href={pages['solutions-clinics-crm'].path}>
                  Clinic &amp; healthcare CRM <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <figure className="media-frame featured-work-media">
              <img
                src="/images/synchronic-inbox.webp"
                alt="Synchronic shared inbox showing an automatic WhatsApp reply and a sample customer’s answer"
                width={1600}
                height={886}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="media-caption">
                <strong>Synchronic product screen with sample data</strong> — WhatsApp team inbox &amp; lead routing.
              </figcaption>
            </figure>
          </Reveal>
        </section>
      ) : null}

      <section className="container section commitments-strip-section" aria-label="Delivery guarantees">
        <div className="commitments-grid commitments-grid-wide">
          {deliveryCommitments.map((item, index) => (
            <Reveal as="article" className="commitment-card" key={item.title} delay={index * 0.06}>
              <item.icon size={19} strokeWidth={1.6} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Process />

      <FaqSection id="service-faq-title" title={`${service.name} FAQs`} faqs={detail.faqs} />

      <section className="container section related-services" aria-labelledby="related-title">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">MORE SERVICES</p>
            <h2 id="related-title">
              One partner for
              <br />
              the whole project.
            </h2>
          </div>
        </Reveal>
        <div className="case-industries">
          {others.map(item => (
            <Reveal as="article" className="related-service-card" key={item.id}>
              <a className="related-service-thumb" href={servicePath(item.id)}>
                <img src={item.image} alt={item.imageAlt} width={1408} height={792} loading="lazy" decoding="async" />
              </a>
              <h3>
                <a href={servicePath(item.id)}>
                  {item.name} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
        <div className="services-bottom">
          <p>Looking for something specific?</p>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            <a className="text-link" href={pages['landing-ecommerce'].path}>
              E-commerce websites <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="text-link" href={pages['landing-erp'].path}>
              ERP software <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="text-link" href={pages['solutions-clinics-crm'].path}>
              Clinic &amp; healthcare CRM <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ProjectCTA />
    </>
  );
}
