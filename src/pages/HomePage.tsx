import { ArrowRight, ArrowUpRight, Check, MapPin, MoveDownRight } from 'lucide-react';
import { services } from '../data/services';
import { deliveryCommitments, engagementModels, projectSolutions } from '../data/solutions';
import { servicePath } from '../lib/pages';
import { BusinessDiagram } from '../components/hero/BusinessDiagram';
import { Process } from '../components/common/Process';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { Reveal } from '../components/animation/Reveal';

const benefits = [
  {
    title: 'Your requirements lead the way',
    description: 'We map your real workflows, bottlenecks, and team roles before recommending a stack. The technology follows the business problem.',
  },
  {
    title: 'Easy to use. Built to evolve.',
    description: 'Clear interfaces for everyday users, maintainable architecture for future features. Both matter from the first release.',
  },
  {
    title: 'A partner through the process',
    description: 'Weekly staging demos, shared decisions, and technical support beyond launch. You stay in control of the roadmap.',
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero container" id="home" aria-labelledby="hero-title">
        <Reveal className="hero-copy" staggerChildren>
          <p className="eyebrow" data-reveal-item>
            <span className="blue-line" />
            SOFTWARE STUDIO · NOIDA, INDIA
          </p>
          <h1 id="hero-title" data-reveal-item>
            Software built
            <br />
            around{' '}
            <span>
              your
              <br className="hero-break" /> business.
            </span>
          </h1>
          <p className="hero-description" data-reveal-item>
            We design and develop custom software, SaaS platforms, websites, and mobile apps that replace manual work and help your business win more customers.
          </p>
          <div className="hero-actions" data-reveal-item>
            <a className="button button-primary" href="/contact/">
              Discuss Your Project <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="text-link" href="#solutions">
              See what we build <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <ul className="hero-trust-list" data-reveal-item aria-label="Studio highlights">
            <li>
              <MapPin size={13} aria-hidden="true" />
              Sector 63, Noida · Delhi NCR &amp; Global
            </li>
            <li>
              <Check size={13} aria-hidden="true" />
              100% code &amp; IP ownership
            </li>
            <li>
              <Check size={13} aria-hidden="true" />
              Reply within 1 business day
            </li>
          </ul>
        </Reveal>
        <Reveal className="diagram-reveal" delay={0.18}>
          <BusinessDiagram />
        </Reveal>
      </section>

      <div className="container">
        <div className="capability-strip">
          <span>
            From the first idea.
            <br />
            <strong>Through what comes next.</strong>
          </span>
          <p>
            Strategy <span aria-hidden="true">/</span> UI/UX Design <span aria-hidden="true">/</span> Full-Stack Engineering <span aria-hidden="true">/</span> Ongoing Support
          </p>
          <MoveDownRight size={25} aria-hidden="true" />
        </div>
      </div>

      <section className="section services-section" id="services" aria-labelledby="services-title">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">CORE CAPABILITIES</p>
              <h2 id="services-title">
                The right expertise.
                <br />
                One development partner.
              </h2>
            </div>
            <p>
              Practical digital solutions tailored to the way your team operates.
              <br className="desktop-break" /> From a conversion-ready website to a business-wide system.
            </p>
          </Reveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal as="article" className="service-item" key={service.id} delay={(index % 2) * 0.08}>
                <a className="service-thumb" href={servicePath(service.id)} aria-label={`Explore ${service.name}`}>
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    width={1408}
                    height={792}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="service-thumb-badge">{service.number} · {service.name}</span>
                </a>
                <div className="service-card-body">
                  <div className="service-top">
                    <span className="service-icon-badge">
                      <service.icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="service-caption-pill">{service.imageCaption}</span>
                  </div>
                  <h3>
                    <a href={servicePath(service.id)}>
                      {service.name}
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </a>
                  </h3>
                  <p>{service.description}</p>
                  <ul className="service-examples">
                    {service.examples.map(example => (
                      <li key={example}>{example}</li>
                    ))}
                  </ul>
                  <div className="service-card-footer">
                    <a className="text-link service-learn" href={servicePath(service.id)}>
                      Explore {service.name.toLowerCase()} <ArrowRight size={15} aria-hidden="true" />
                    </a>
                    <a className="service-quote-link" href={`/contact/?service=${service.id}`}>
                      Request quote
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="services-bottom">
            <p>Not sure which service fits your goal? Tell us the problem and we’ll map the right path.</p>
            <a className="text-link" href="/services/">
              View detailed services <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section featured-work-section" id="work" aria-labelledby="work-title">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">PROOF OF EXECUTION</p>
              <h2 id="work-title">
                Software we’ve built
                <br />
                and run ourselves.
              </h2>
            </div>
            <p>See how we take a real business bottleneck from concept to a live, revenue-ready SaaS product.</p>
          </Reveal>

          <Reveal className="featured-work featured-work-showcase">
            <div className="featured-work-body">
              <p className="eyebrow">LIVE PRODUCT / SAAS CRM</p>
              <h3>Synchronic: a WhatsApp CRM for small sales teams</h3>
              <p>
                We designed, engineered, and launched a lead management CRM that captures enquiries from Meta, Instagram, Google Ads, and website forms, replies automatically on WhatsApp, and gives every lead an owner and a next step.
              </p>
              <ul className="featured-work-list">
                {[
                  'Lead capture from ads, forms, and spreadsheets',
                  'Instant WhatsApp template replies & round-robin assignment',
                  'Shared team inbox and mobile-first “My day” follow-up list',
                  'Sales pipelines, reports, quotes, and GST invoices with Razorpay',
                ].map(item => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="hero-actions">
                <a className="button button-primary" href="/case-studies/synchronic-whatsapp-crm/">
                  Read the case study <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a className="text-link" href="https://thesynchronic.tech/" target="_blank" rel="noopener">
                  Visit thesynchronic.tech <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
            <figure className="media-frame featured-work-media">
              <img
                src="/images/synchronic-crm-showcase.jpg"
                alt="Synchronic WhatsApp CRM desktop pipeline dashboard and mobile daily follow-up screen designed and built by TechSynchronic"
                width={1408}
                height={792}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="media-caption">
                <strong>Synchronic CRM</strong> — Desktop pipeline &amp; WhatsApp inbox paired with mobile “My Day” follow-ups.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section solutions-section" id="solutions" aria-labelledby="solutions-title">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">PROJECT SOLUTIONS</p>
              <h2 id="solutions-title">
                What businesses hire
                <br />
                TechSynchronic to build.
              </h2>
            </div>
            <p>
              Whether you’re replacing manual spreadsheets or launching a new digital product, here is where our team delivers the fastest impact.
            </p>
          </Reveal>
          <div className="solutions-grid">
            {projectSolutions.map((solution, index) => (
              <Reveal as="article" className="solution-card" key={solution.title} delay={(index % 3) * 0.07}>
                <div className="solution-card-head">
                  <span className="solution-tag">{solution.tag}</span>
                  <solution.icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
                <ul className="solution-deliverables">
                  {solution.deliverables.map(item => (
                    <li key={item}>
                      <Check size={14} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a className="text-link solution-cta" href={`/contact/?service=${solution.serviceId}`}>
                  Scope a similar project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section" id="why-us" aria-labelledby="why-title">
        <div className="container">
          <div className="why-grid">
            <Reveal className="why-intro">
              <p className="eyebrow">WHY TECHSYNCHRONIC</p>
              <h2 id="why-title">
                Built for your business.
                <br />
                <span>
                  With the bigger
                  <br />
                  picture in mind.
                </span>
              </h2>
              <p>
                Good software should make operations calmer and revenue easier to grow. We work directly from our Sector 63, Noida studio with founders and teams who want reliable execution without agency layers.
              </p>
              <figure className="media-frame why-studio-photo">
                <img
                  src="/images/studio-collaboration.jpg"
                  alt="TechSynchronic designers and software engineers reviewing product wireframes and code together in our Noida studio"
                  width={1408}
                  height={792}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="media-caption">
                  <strong>Our Noida studio</strong> — Designers and engineers collaborating closely from discovery to release.
                </figcaption>
              </figure>
              <a className="text-link" href="/about/">
                Get to know our team &amp; approach <ArrowRight size={17} aria-hidden="true" />
              </a>
            </Reveal>

            <div className="why-right">
              <div className="benefits">
                {benefits.map((benefit, index) => (
                  <Reveal className="benefit" key={benefit.title} delay={index * 0.08}>
                    <span className="check-icon">
                      <Check size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="commitments-grid" aria-label="How we protect your project">
                {deliveryCommitments.map((item, index) => (
                  <Reveal as="article" className="commitment-card" key={item.title} delay={index * 0.06}>
                    <item.icon size={19} strokeWidth={1.6} aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Process />

      <section className="section engagement-section" aria-labelledby="engagement-title">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">WAYS TO WORK TOGETHER</p>
              <h2 id="engagement-title">
                Flexible models matched
                <br />
                to your project stage.
              </h2>
            </div>
            <p>Start with a focused fixed-scope build or launch a new product in structured phases—always with clear deliverables.</p>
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
                  Ask about {model.title.toLowerCase()} <ArrowRight size={15} aria-hidden="true" />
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
