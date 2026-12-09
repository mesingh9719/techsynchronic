import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { services } from '../data/services';
import { engagementModels } from '../data/solutions';
import { servicePath } from '../lib/pages';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { Reveal } from '../components/animation/Reveal';

export function ServicesPage() {
  return (
    <>
      <Reveal as="section" className="container page-intro" staggerChildren>
        <p className="eyebrow" data-reveal-item>
          OUR SERVICES · NOIDA &amp; REMOTE
        </p>
        <div className="services-hero-split" data-reveal-item>
          <div>
            <h1>
              Different challenges.
              <br />
              <span>The right solution.</span>
            </h1>
            <p className="lead">
              A new product. A better customer experience. A simpler way to run daily operations. We bring UI/UX design and full-stack engineering together so your project moves cleanly from scope to launch.
            </p>
            <nav className="service-jump-links" aria-label="Service categories">
              {services.map(service => (
                <a href={`#${service.id}`} key={service.id}>
                  {service.name}
                  <ArrowDown size={15} aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>
          <figure className="media-frame">
            <img
              src="/images/web-mobile-solutions.jpg"
              alt="Responsive web application dashboard and companion mobile app designed and built by TechSynchronic"
              width={1408}
              height={792}
              loading="eager"
              decoding="async"
            />
            <figcaption className="media-caption">
              <strong>End-to-end execution</strong> — UI/UX design, web apps, mobile apps, and custom business software under one roof.
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <div className="container service-details">
        {services.map(service => (
          <Reveal as="section" className="service-detail" id={service.id} key={service.id} aria-labelledby={`${service.id}-title`}>
            <div className="service-detail-intro">
              <div className="detail-label">
                <service.icon size={23} strokeWidth={1.5} aria-hidden="true" />
                <span>SERVICE / {service.number}</span>
              </div>
              <h2 id={`${service.id}-title`}>
                <a href={servicePath(service.id)}>{service.title}</a>
              </h2>
              <p>{service.detail}</p>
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
                      <Check size={15} aria-hidden="true" />
                      {offering}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="service-detail-actions">
                <a className="button button-primary" href={`/contact/?service=${service.id}`}>
                  Discuss your{' '}
                  {service.id === 'ui-ux-design'
                    ? 'design'
                    : service.id === 'mobile-apps'
                      ? 'mobile app'
                      : service.id === 'web-development'
                        ? 'web'
                        : 'software'}{' '}
                  project <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a className="text-link" href={servicePath(service.id)}>
                  Explore details &amp; FAQs <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="service-detail-visual">
              <figure className="media-frame">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  width={1408}
                  height={792}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="media-caption">
                  <strong>{service.name}</strong> — {service.imageCaption}
                </figcaption>
              </figure>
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
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">HOW WE ENGAGE</p>
              <h2 id="services-engagement-title">
                Clear scope before
                <br />
                development begins.
              </h2>
            </div>
            <p>Choose the engagement model that matches your clarity of requirements and product timeline.</p>
          </Reveal>
          <div className="engagement-grid">
            {engagementModels.map((model, index) => (
              <Reveal as="article" className="engagement-card" key={model.title} delay={index * 0.08}>
                <div className="engagement-top">
                  <span className="step-number">{model.number}</span>
                  <span className="engagement-best-for">{model.bestFor}</span>
                </div>
                <h3>{model.title}</h3>
                <p>{model.description}</p>
                <ul>
                  {model.points.map(point => (
                    <li key={point}>
                      <Check size={14} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a className="text-link" href="/contact/">
                  Request an estimate <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectCTA />
    </>
  );
}
