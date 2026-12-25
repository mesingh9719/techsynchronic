import { Process } from '../components/common/Process';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { Reveal } from '../components/animation/Reveal';
import { PageIntro } from '../components/common/PageIntro';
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
      <PageIntro
        title="You talk to the person who builds it"
        lead="Synchronic is a founder-led software company in Noida. We help founders, growing teams and established businesses turn daily bottlenecks into software people like using."
        shape="bloom"
      >
        <div className="actions">
          <a className="button button-primary" href="#inquiry">Get a quote</a>
          <a className="text-link" href={MAP_URL} target="_blank" rel="noopener">{ADDRESS.street}, {ADDRESS.city}</a>
        </div>
      </PageIntro>

      <section className="about-story section" aria-labelledby="about-story-title">
        <Reveal className="container story-grid">
          <div>
            <h2 id="about-story-title">Who is Synchronic and how do we work?</h2>
            <p className="answer-summary">
              {BUSINESS.brand} ({BUSINESS.legalName}) is a founder-led software studio in {ADDRESS.city}. We build custom CRM, ERP, LMS, web, UI/UX, and mobile solutions for businesses in Noida, Delhi NCR, India, and worldwide—combining practical product design with maintainable code.
            </p>
            <p>Disconnected systems. Repetitive work. A good idea waiting for the right product. These are the kinds of challenges we help solve.</p>
            <p>
              Synchronic designs and develops custom business software, websites, web applications, and mobile apps. We start by understanding the people and processes behind a project, then choose a practical path forward.
            </p>
            <p>For us, a successful solution is one that feels clear to use, fits your daily work, and can keep improving alongside your business.</p>
            <p>
              We also build and run our own software.{' '}
              <a className="inline-link" href="/case-studies/synchronic-whatsapp-crm/">
                Synchronic CRM
              </a>
              , our WhatsApp lead management CRM for small sales teams, is live at{' '}
              <a className="inline-link" href="https://thesynchronic.tech/" target="_blank" rel="noopener">
                thesynchronic.tech
              </a>
              . We bring the same experience to custom systems for clients.
            </p>
            <a className="text-link" href="/services/">
              Explore what we do
            </a>
          </div>
        </Reveal>
      </section>

      <section className="container section principles" aria-labelledby="principles-title">
        <Reveal className="section-heading">
          <div>
            <h2 id="principles-title">
              Care in the details. Clarity in the approach.
            </h2>
          </div>
          <p>
            Principles that shape how we design, develop, and work with you.
          </p>
        </Reveal>
        <div className="principles-grid">
          {principles.map((item, index) => (
            <Reveal as="article" key={item.number} delay={index * 0.08}>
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
              <h2 id="commitments-title">How does Synchronic protect your code and delivery?</h2>
            </div>
            <p className="answer-summary">
              Every project includes 100% source code, design, cloud, and database ownership in your name, weekly working demos on a staging link, direct communication with the person building it, and phased rollouts with clear milestones.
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
