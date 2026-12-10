import { ArrowUpRight, MapPin } from 'lucide-react';
import { Process } from '../components/common/Process';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { Reveal } from '../components/animation/Reveal';
import { BUSINESS } from '../data/business';
import { deliveryCommitments } from '../data/solutions';
import { ADDRESS, MAP_URL } from '../lib/site';

const principles = [
  {
    number: '01',
    title: 'Start with understanding',
    description: 'We ask questions, listen to your team, and define the real operational bottleneck before choosing the tools.',
  },
  {
    number: '02',
    title: 'Design for people',
    description: 'Usability is part of quality. We aim for clear interfaces and experiences your staff and customers can use with confidence.',
  },
  {
    number: '03',
    title: 'Build for the long term',
    description: 'We prioritize maintainable code, considered architecture, and room for your requirements to evolve without costly rewrites.',
  },
];

export function AboutPage() {
  return (
    <>
      <Reveal as="section" className="container page-intro about-intro" staggerChildren>
        <p className="eyebrow" data-reveal-item>
          ABOUT TECHSYNCHRONIC · NOIDA
        </p>
        <h1 data-reveal-item>
          Technology is the tool.
          <br />
          <span>Your business is the point.</span>
        </h1>
        <div className="about-hero-split" data-reveal-item>
          <div>
            <p className="lead">
              We’re a software design and engineering company based in Sector 63, Noida—helping founders, growing teams, and established businesses turn everyday operational bottlenecks into reliable digital products.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/contact/">
                Discuss Your Project <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="text-link" href={MAP_URL} target="_blank" rel="noopener">
                <MapPin size={15} aria-hidden="true" /> {ADDRESS.street}, {ADDRESS.city}
              </a>
            </div>
          </div>
          <figure className="media-frame">
            <img
              src="/images/about-office-team.jpg"
              alt="TechSynchronic engineering studio in Noida with glass meeting room, architecture whiteboard, and active product team"
              width={1408}
              height={792}
              loading="eager"
              decoding="async"
            />
            <figcaption className="media-caption">
              <strong>TechSynchronic Noida Studio</strong> — Architecture planning, UI/UX design, and full-stack software delivery.
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="about-story section" aria-labelledby="about-story-title">
        <Reveal className="container story-grid">
          <p className="eyebrow">WHAT WE’RE HERE TO DO</p>
          <div>
            <h2 id="about-story-title">Who is TechSynchronic and how do we work?</h2>
            <p className="answer-summary">
              {BUSINESS.brand} ({BUSINESS.legalName}) is a software design and engineering studio at {ADDRESS.street}, {ADDRESS.city}. We build custom CRM, ERP, LMS, web, UI/UX, and mobile solutions for businesses in Noida, Delhi NCR, India, and worldwide—combining practical product design with maintainable code.
            </p>
            <p>Disconnected systems. Repetitive work. A good idea waiting for the right product. These are the kinds of challenges we help solve.</p>
            <p>
              TechSynchronic designs and develops custom business software, websites, web applications, and mobile apps. We start by understanding the people and processes behind a project, then choose a practical path forward.
            </p>
            <p>For us, a successful solution is one that feels clear to use, fits your daily work, and can keep improving alongside your business.</p>
            <p>
              We also build and run our own software.{' '}
              <a className="inline-link" href="/case-studies/synchronic-whatsapp-crm/">
                Synchronic
              </a>
              , our WhatsApp lead management CRM for small sales teams, is live at{' '}
              <a className="inline-link" href="https://thesynchronic.tech/" target="_blank" rel="noopener">
                thesynchronic.tech
              </a>
              , and the same team builds custom systems for our clients.
            </p>
            <a className="text-link" href="/services/">
              Explore what we do <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </section>

      <section className="container section principles" aria-labelledby="principles-title">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">WHAT GUIDES OUR WORK</p>
            <h2 id="principles-title">
              Care in the details.
              <br />
              Clarity in the approach.
            </h2>
          </div>
          <p>
            Principles that shape how we design,
            <br className="desktop-break" /> develop, and work with you.
          </p>
        </Reveal>
        <div className="principles-grid">
          {principles.map((item, index) => (
            <Reveal as="article" key={item.number} delay={index * 0.08}>
              <span className="eyebrow">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section why-section" aria-labelledby="commitments-title">
        <div className="container">
          <Reveal className="answer-heading">
            <div>
              <p className="eyebrow">CLIENT COMMITMENTS</p>
              <h2 id="commitments-title">How does TechSynchronic protect your code and delivery?</h2>
            </div>
            <p className="answer-summary">
              Every project includes 100% source code, design, cloud, and database ownership in your name, weekly working demos on a staging link, direct communication with engineers and designers, and phased rollouts with clear milestones.
            </p>
          </Reveal>
          <div className="commitments-grid commitments-grid-wide">
            {deliveryCommitments.map((item, index) => (
              <Reveal as="article" className="commitment-card" key={item.title} delay={index * 0.07}>
                <item.icon size={21} strokeWidth={1.6} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <ProjectCTA />
    </>
  );
}
