import { BUSINESS } from '../data/business';
import { engagementComparisonRows, servicesFaqs } from '../data/faqs';
import { services } from '../data/services';
import { engagementModels } from '../data/solutions';
import { servicePath } from '../lib/pages';
import { FaqSection } from '../components/common/FaqSection';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { Reveal } from '../components/animation/Reveal';
import { serviceShapes } from '../components/animation/shapes';
import { PageIntro } from '../components/common/PageIntro';

export function ServicesPage() {
  return (
    <>
      <PageIntro
        title="Design and engineering, from one team"
        lead="A new product, a better website, or a simpler way to run the day. Pick a starting point, or tell us the problem and we’ll suggest one."
        shape="dashboard"
      >
        <nav className="jump-links" aria-label="Service categories">
          {services.map(service => <a href={`#${service.id}`} key={service.id}>{service.name}</a>)}
        </nav>
      </PageIntro>

      <div className="container service-details">
        <Reveal className="answer-heading">
          <div>
            <h2>What software, web, UI/UX, and mobile services does Synchronic provide?</h2>
          </div>
          <p className="answer-summary">
            Synchronic delivers four integrated services from our Sector 63, Noida studio: custom business software (CRM, ERP, LMS, automation), websites and SaaS web applications, Figma-based UI/UX design, and Android/iOS mobile apps with cloud APIs—for clients in Noida, Delhi NCR, India, and globally.
          </p>
        </Reveal>
        {services.map(service => (
          <Reveal as="section" className="service-detail" id={service.id} key={service.id} aria-labelledby={`${service.id}-title`}>
            <div className="service-detail-intro">
              <h2 id={`${service.id}-title`}>
                <a href={servicePath(service.id)}>{service.title}</a>
              </h2>
              <p>{service.detail}</p>
              {service.id === 'web-development' ? <p className="price-note">{BUSINESS.websiteOffer.text}</p> : null}
              <ul className="service-stack-list" aria-label={`${service.name} capabilities`}>
                {service.stack.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="service-detail-offerings service-detail-offerings-inline">
                <h3>What we can build together</h3>
                <ul>
                  {service.offerings.map(offering => (
                    <li key={offering}>
                      {offering}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="service-detail-actions">
                <a className="button button-primary" href={`/contact/?service=${service.id}`}>Get a quote</a>
                <a className="text-link" href={servicePath(service.id)}>
                  Explore details &amp; FAQs
                </a>
              </div>
            </div>
            <div className="service-detail-visual">
              <div className="shape" data-shape={serviceShapes[service.id]} aria-hidden="true" />
              <div className="fit-note">
                <h3>A good fit if…</h3>
                <p>{service.fit}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <section className="section why-section engagement-section" aria-labelledby="services-engagement-title">
        <div className="container">
          <Reveal className="answer-heading">
            <div>
              <h2 id="services-engagement-title">How does Synchronic scope and bill software projects?</h2>
            </div>
            <p className="answer-summary">
              We begin with a 30-minute discovery conversation and written scope before any code is written. Depending on requirement clarity, clients choose Fixed-Scope milestone delivery, Phased Product &amp; SaaS Builds in two-week sprints, or Ongoing Support &amp; Growth after launch.
            </p>
          </Reveal>
          <div className="engagement-grid">
            {engagementModels.map((model, index) => (
              <Reveal as="article" className="engagement-card" key={model.title} delay={index * 0.08}>
                <div className="engagement-top">
                  <span className="engagement-best-for">{model.bestFor}</span>
                </div>
                <h3>{model.title}</h3>
                <p>{model.description}</p>
                <ul>
                  {model.points.map(point => (
                    <li key={point}>
                      {point}
                    </li>
                  ))}
                </ul>
                <a className="text-link" href="/contact/">
                  Request an estimate
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="table-section-block">
            <div className="table-wrap">
              <table className="comparison-table">
                <caption>Engagement models: Fixed-scope vs Phased build vs Ongoing support</caption>
                <thead>
                  <tr>
                    <th scope="col">Engagement model</th>
                    <th scope="col">Best for</th>
                    <th scope="col">How scope works</th>
                    <th scope="col">Billing approach</th>
                    <th scope="col">What you get</th>
                  </tr>
                </thead>
                <tbody>
                  {engagementComparisonRows.map(row => (
                    <tr key={row.model}>
                      <th scope="row">{row.model}</th>
                      <td>{row.bestFor}</td>
                      <td>{row.scope}</td>
                      <td>{row.billing}</td>
                      <td>{row.deliverables}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection
        id="services-faq-title"
        title="Software, web, UI/UX, and mobile development FAQs"
        description="Straightforward answers on technology stacks, integrations, engagement models, and project ownership."
        faqs={servicesFaqs}
      />

      <ProjectCTA />
    </>
  );
}
