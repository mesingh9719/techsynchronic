import { BUSINESS } from '../data/business';
import { Reveal } from '../components/animation/Reveal';
import { serviceShapes } from '../components/animation/shapes';
import { PageIntro } from '../components/common/PageIntro';
import { FaqSection } from '../components/common/FaqSection';
import { Process } from '../components/common/Process';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { guides } from '../data/guides';
import { services } from '../data/services';
import { serviceDetails } from '../data/serviceDetails';
import { deliveryCommitments } from '../data/solutions';
import { guidePath, pages, servicePath } from '../lib/pages';

export function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const service = services.find(item => item.id === serviceId)!;
  const detail = serviceDetails[serviceId];
  const others = services.filter(item => item.id !== serviceId);

  return (
    <>
      

      <PageIntro
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: service.name }]}
        title={<>{detail.h1[0]} {detail.h1[1].replace(/\.$/, '')}</>}
        lead={detail.intro}
        shape={serviceShapes[service.id]}
      >
        {service.id === 'web-development' ? <p className="price-note">{BUSINESS.websiteOffer.text}</p> : null}
        <div className="actions">
          <a className="button button-primary" href="#inquiry">Get a quote</a>
          <a className="text-link" href={service.id === 'web-development' ? '#brand-website' : '#what-we-build'}>See what’s included</a>
        </div>
      </PageIntro>

      {service.id === 'web-development' ? (
        <section className="section why-section" id="brand-website" aria-labelledby="brand-website-title">
          <Reveal className="container website-offer">
            <div>
              <h2 id="brand-website-title">Your business online from ₹{BUSINESS.websiteOffer.price.toLocaleString('en-IN')}</h2>
              <p>Domain and hosting renewals after the first year are charged separately. You get the full cost in writing before work starts.</p>
              <a className="button button-primary" href="#inquiry">
                Get my website
              </a>
            </div>
            <ul className="featured-work-list" aria-label="What’s included">
              {BUSINESS.websiteOffer.includes.map(item => (
                <li key={item}>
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
            <h2 id="service-problems-title">Sound familiar?</h2>
          </div>
          <p>{service.fit}</p>
        </Reveal>
        <div className="principles-grid">
          {detail.problems.map((item, index) => (
            <Reveal as="article" key={item.title} delay={index * 0.08}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section why-section" id="what-we-build" aria-labelledby="service-build-title">
        <div className="container service-detail service-detail-page">
          <Reveal className="service-detail-intro">
            <h2 id="service-build-title">{service.title}</h2>
            <p>{service.detail}</p>
            <ul className="service-stack-list" aria-label={`${service.name} focus areas`}>
              {service.stack.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="service-detail-actions">
              <a className="button button-primary" href="#inquiry">
                Tell us what you need
              </a>
            </div>
          </Reveal>
          <Reveal className="service-detail-offerings" delay={0.08}>
            <h3>Services include</h3>
            <ul>
              {service.offerings.map(offering => (
                <li key={offering}>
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
              <h2 id="service-case-title">Synchronic CRM: a WhatsApp CRM for small sales teams</h2>
              <p>{detail.caseStudy}</p>
              <ul className="featured-work-list">
                {[
                  'Lead capture from ads, forms, and spreadsheets',
                  'Instant WhatsApp replies and auto-assignment',
                  'Shared inbox and daily follow-up lists',
                  'Pipelines, reports, quotes, and GST invoices',
                ].map(item => (
                  <li key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="actions">
                <a className="button button-primary" href={pages.synchronic.path}>
                  Read the case study
                </a>
                <a className="text-link" href={pages['solutions-clinics-crm'].path}>
                  Clinic &amp; healthcare CRM
                </a>
              </div>
            </div>
            <figure className="media-frame featured-work-media">
              <img
                src="/images/synchronic-inbox.webp"
                alt="Synchronic CRM shared inbox showing an automatic WhatsApp reply and a sample customer’s answer"
                width={1600}
                height={886}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="media-caption">
                <strong>Synchronic CRM product screen with sample data</strong> WhatsApp team inbox &amp; lead routing.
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
            <h2 id="related-title">
              One partner for the whole project.
            </h2>
          </div>
        </Reveal>
        <div className="case-industries">
          {others.map(item => (
            <Reveal as="article" className="related-service-card" key={item.id}>
              <h3>
                <a href={servicePath(item.id)}>
                  {item.name}
                </a>
              </h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
        <div className="services-bottom">
          <p>Looking for something specific?</p>
          <div className="actions">
            <a className="text-link" href={pages['landing-ecommerce'].path}>
              E-commerce websites
            </a>
            <a className="text-link" href={pages['landing-crm'].path}>
              CRM software
            </a>
            <a className="text-link" href={pages['landing-erp'].path}>
              ERP software
            </a>
            <a className="text-link" href={pages['solutions-clinics-crm'].path}>
              Clinic &amp; healthcare CRM
            </a>
          </div>
        </div>
        <div className="services-bottom">
          <p>Working out a budget?</p>
          <div className="actions">
            {(service.id === 'web-development' || service.id === 'ui-ux-design' ? (['website-cost', 'website-maintenance'] as const) : (['custom-software-cost'] as const)).map(id => (
              <a className="text-link" href={guidePath(id)} key={id}>{guides[id].label}</a>
            ))}
          </div>
        </div>
      </section>

      <ProjectCTA service={service.id} />
    </>
  );
}
