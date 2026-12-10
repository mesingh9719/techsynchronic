import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/animation/Reveal';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { insightArticles } from '../data/insights';

export function InsightsPage() {
  return (
    <>
      <nav className="container breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href="/">Home</a>
          </li>
          <li aria-current="page">Insights</li>
        </ol>
      </nav>

      <Reveal as="section" className="container page-intro" staggerChildren>
        <p className="eyebrow" data-reveal-item>
          <span className="blue-line" />
          INSIGHTS &amp; GUIDES
        </p>
        <h1 data-reveal-item>
          Practical notes on
          <br />
          <span>CRM &amp; custom software.</span>
        </h1>
        <p className="lead" data-reveal-item>
          Technical guides and architecture outlines from the TechSynchronic team on WhatsApp lead automation, custom software scoping, and building maintainable web products.
        </p>
      </Reveal>

      <section className="container section" aria-labelledby="insights-list-title" style={{ paddingTop: 0 }}>
        <Reveal className="answer-heading">
          <div>
            <p className="eyebrow">GUIDE DIRECTORY</p>
            <h2 id="insights-list-title">Structured guides currently in preparation</h2>
          </div>
          <p className="answer-summary">
            Below are our structured guide outlines for founders and sales teams evaluating Meta Lead Ads to WhatsApp workflows and custom CRM development in India. Draft shells remain marked noindex until full technical walkthroughs are finalized.
          </p>
        </Reveal>

        <div className="insights-grid">
          {insightArticles.map((article, index) => (
            <Reveal as="article" className="insight-card" key={article.slug} delay={index * 0.08}>
              <p className="eyebrow">{article.category}</p>
              <h2>
                <a href={article.path}>{article.title}</a>
              </h2>
              <p>{article.summary}</p>
              <a className="text-link" href={article.path}>
                View guide outline <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>

        <div className="services-bottom">
          <p>Explore our live WhatsApp CRM case study and clinic CRM capabilities while full guides are prepared.</p>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            <a className="text-link" href="/case-studies/synchronic-whatsapp-crm/">
              Synchronic case study <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="text-link" href="/solutions/clinics-crm/">
              Clinic &amp; healthcare CRM <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <ProjectCTA />
    </>
  );
}
