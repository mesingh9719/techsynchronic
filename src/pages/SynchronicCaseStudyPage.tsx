import { Reveal } from '../components/animation/Reveal';
import { PageIntro } from '../components/common/PageIntro';
import { FaqSection } from '../components/common/FaqSection';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { BUSINESS } from '../data/business';
import { SYNCHRONIC_URL } from '../lib/site';
import {
  synchronicApproach,
  synchronicChallenges,
  synchronicComparisonRows,
  synchronicFacts,
  synchronicFaqs,
  synchronicIndustries,
  synchronicIntegrations,
  synchronicModules,
} from '../data/synchronic';

const externalLink = { href: SYNCHRONIC_URL, target: '_blank', rel: 'noopener' } as const;

export function SynchronicCaseStudyPage() {
  return (
    <>
      

      <PageIntro
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Custom software', href: '/services/custom-software-development/' }, { label: 'Synchronic CRM case study' }]}
        title="Synchronic CRM: a WhatsApp CRM built for fast follow-up"
        lead="We designed and built a lead management CRM that helps small sales teams capture enquiries from ads and forms, reply automatically on WhatsApp, and give every lead an owner and a next step."
        image={{ src: '/images/synchronic-pipeline.webp', alt: 'Synchronic CRM sales pipeline with sample leads in New, Contacted, Site visit, Quote sent and Won stages', width: 1920, height: 1080 }}
      >
        <div className="actions">
          <a className="button button-primary" href="#inquiry">Discuss a similar project</a>
          <a className="text-link" {...externalLink}>Visit thesynchronic.tech</a>
        </div>
      </PageIntro>
      <dl className="container case-facts">
        {synchronicFacts.map(fact => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.label === 'Live at' ? <a {...externalLink}>{fact.value}</a> : fact.value}</dd>
          </div>
        ))}
      </dl>

      <section className="about-story section" aria-labelledby="case-story-title">
        <Reveal className="container story-grid">
          <div>
            <h2 id="case-story-title">
              Paid for the lead. Lost it to a slow reply.
            </h2>
            <p>
              Small businesses in India spend real money on Facebook, Instagram, and Google ads. Again and again we saw the same thing happen next: enquiries arrived in one place, conversations happened in personal WhatsApp chats, and follow-ups lived in someone’s memory or a spreadsheet.
            </p>
            <p>
              By the time a salesperson called back, the lead had often spoken to a competitor. Owners could see what they spent on ads, but not which leads were contacted, by whom, or why deals were lost.
            </p>
            <p>
              Most CRMs on the market were either built for large enterprises or treated WhatsApp as an afterthought. So we built the tool these teams actually needed: one that replies first, assigns the lead, and reminds the right person to follow up.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container section" aria-labelledby="case-challenge-title">
        <Reveal className="section-heading">
          <div>
            <h2 id="case-challenge-title">
              Three problems every sales team knew.
            </h2>
          </div>
          <p>The brief was simple to say and hard to build: no lead should wait, and no lead should be forgotten.</p>
        </Reveal>
        <div className="principles-grid">
          {synchronicChallenges.map((item, index) => (
            <Reveal as="article" key={item.title} delay={index * 0.08}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section why-section" aria-labelledby="case-solution-title">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <h2 id="case-solution-title">
                One system from first click to payment.
              </h2>
            </div>
            <p>Six connected modules, each one removing a manual step from the sales team’s day.</p>
          </Reveal>

          <Reveal className="case-module-showcase">
            <figure className="media-frame">
              <img
                src="/images/synchronic-inbox.webp"
                alt="Synchronic CRM shared inbox showing an automatic WhatsApp reply and a sample customer’s answer"
                width={1600}
                height={886}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="media-caption">
                <strong>Synchronic CRM product screen with sample data</strong> Automated WhatsApp replies, round-robin assignment, and one-tap mobile calling.
              </figcaption>
            </figure>
          </Reveal>

          <div className="case-modules">
            {synchronicModules.map((module, index) => (
              <Reveal as="article" className="case-module" key={module.title} delay={(index % 3) * 0.08}>
                <module.icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="case-integrations">
            <h3>Integrations</h3>
            <ul>
              {synchronicIntegrations.map(item => (
                <li key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section process-section" aria-labelledby="case-approach-title">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <h2 id="case-approach-title">
                The decisions behind the product.
              </h2>
            </div>
            <p>How we turned a common sales problem into software a small team can run every day.</p>
          </Reveal>
          <ol className="process-grid">
            {synchronicApproach.map((step, index) => (
              <Reveal as="li" key={step.number} delay={index * 0.09}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="container section case-industries-section" aria-labelledby="case-industries-title">
        <Reveal className="section-heading">
          <div>
            <h2 id="case-industries-title">
              Ready for the way different teams sell.
            </h2>
          </div>
          <p>Synchronic CRM ships with pipeline presets for the industries that rely most on ad leads and WhatsApp.</p>
        </Reveal>
        <div className="case-industries">
          {synchronicIndustries.map((industry, index) => (
            <Reveal as="article" key={industry.title} delay={(index % 3) * 0.08}>
              <h3>{industry.title}</h3>
              <p>{industry.description}</p>
              {industry.stages ? <p className="case-stages">{industry.stages}</p> : null}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-story section" aria-labelledby="case-learn-title">
        <Reveal className="container story-grid">
          <div>
            <h2 id="case-learn-title">
              We can build your system too.
            </h2>
            <p>
              Synchronic CRM is more than a product we run. It shows the kind of work we can do for you: understanding how a team really works, designing screens people use every day, and connecting the tools a business already depends on.
            </p>
            <p>
              Whether you need a custom CRM, a WhatsApp integration for your existing software, or a SaaS product of your own, we bring the same approach from first conversation to launch and beyond.
            </p>
            <div className="actions">
              <a className="button button-primary" href="#inquiry">
                Discuss your project
              </a>
              <a className="text-link" {...externalLink}>
                {BUSINESS.synchronicTrial.ctaText}
              </a>
              <a className="text-link" href="/solutions/clinics-crm/">
                Clinic &amp; healthcare CRM
              </a>
              <a className="text-link" href="/services/crm-software-development/">
                Custom CRM development
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container section" aria-labelledby="case-compare-title">
        <Reveal className="answer-heading">
          <div>
            <h2 id="case-compare-title">Ready-made Synchronic CRM vs Custom CRM build</h2>
          </div>
          <p className="answer-summary">
            Small sales teams needing immediate WhatsApp lead capture and follow-up can start with Synchronic CRM’s {BUSINESS.synchronicTrial.answerText}. Businesses with custom approvals, ERP connections, or proprietary workflows choose a custom CRM built around their operations.
          </p>
        </Reveal>
        <Reveal className="table-wrap">
          <table className="comparison-table">
            <caption>Ready-made Synchronic CRM vs Custom CRM build</caption>
            <thead>
              <tr>
                <th scope="col">Comparison factor</th>
                <th scope="col">Synchronic CRM (Ready-Made SaaS CRM)</th>
                <th scope="col">Custom CRM Build</th>
              </tr>
            </thead>
            <tbody>
              {synchronicComparisonRows.map(row => (
                <tr key={row.criterion}>
                  <th scope="row">{row.criterion}</th>
                  <td>{row.synchronic}</td>
                  <td>{row.customCrm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      <FaqSection
        id="case-faq-title"
        title="Custom CRM and WhatsApp software FAQs"
        faqs={synchronicFaqs}
      />

      <ProjectCTA service="custom-software" />
    </>
  );
}
