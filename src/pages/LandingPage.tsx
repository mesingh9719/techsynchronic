import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { Reveal } from '../components/animation/Reveal';
import { FaqSection } from '../components/common/FaqSection';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { landingPages } from '../data/landingPages';
import type { LandingId, LandingPageData } from '../data/landingPages';
import { ADDRESS } from '../lib/site';

export function LandingPage({ id }: { id: LandingId }) {
  const data: LandingPageData = landingPages[id];
  const contactHref = `/contact/?service=${data.formService}`;
  return (
    <>
      <nav className="container breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Home</a></li>
          <li><a href="/services/">Services</a></li>
          <li aria-current="page">{data.serviceType}</li>
        </ol>
      </nav>

      <Reveal as="section" className="container page-intro case-intro" staggerChildren>
        <p className="eyebrow" data-reveal-item><span className="blue-line" />{data.eyebrow}</p>
        <h1 data-reveal-item>{data.h1[0]}<br /><span>{data.h1[1]}</span></h1>
        <p className="lead" data-reveal-item>{data.intro}</p>
        <div className="hero-actions" data-reveal-item>
          <a className="button button-primary" href={contactHref}>Get a written quote <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className="text-link" href="#compare">Ready-made or custom? <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <p className="hero-note service-location" data-reveal-item>
          <MapPin size={14} aria-hidden="true" />{ADDRESS.street}, {ADDRESS.city}. Working across Delhi NCR and India.
        </p>
      </Reveal>

      <section className="section why-section" aria-labelledby="includes-title">
        <div className="container">
          <Reveal className="answer-heading">
            <h2 id="includes-title">{data.includesTitle}</h2>
            <p className="answer-summary">{data.includesSummary}</p>
          </Reveal>
          <div className="case-modules">
            {data.includes.map((item, index) => (
              <Reveal as="article" className="case-module" key={item.title} delay={(index % 3) * 0.08}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container section" id="compare" aria-labelledby="compare-title">
        <Reveal className="answer-heading">
          <h2 id="compare-title">{data.compareTitle}</h2>
          <p className="answer-summary">{data.compareSummary}</p>
        </Reveal>
        <Reveal className="table-wrap">
          <table className="comparison-table">
            <caption>{data.compareHeads[1]} vs {data.compareHeads[2].toLowerCase().replace('erp', 'ERP')}</caption>
            <thead><tr>{data.compareHeads.map(head => <th scope="col" key={head}>{head}</th>)}</tr></thead>
            <tbody>
              {data.compareRows.map(([label, ready, custom]) => (
                <tr key={label}><th scope="row">{label}</th><td>{ready}</td><td>{custom}</td></tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      <section className="section why-section" aria-labelledby="start-title">
        <Reveal className="container website-offer">
          <div>
            <h2 id="start-title">{data.startTitle}</h2>
            <p>{data.startSummary}</p>
            <a className="button button-primary" href={contactHref}>Tell us what you need <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <ul className="featured-work-list">
            {data.start.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}
          </ul>
        </Reveal>
      </section>

      <FaqSection id="landing-faq-title" title={`${data.serviceType} FAQs`} faqs={data.faqs} />

      <div className="container">
        <div className="services-bottom">
          <p>Related services</p>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            {data.related.map(link => <a className="text-link" href={link.href} key={link.href}>{link.label} <ArrowRight size={16} aria-hidden="true" /></a>)}
          </div>
        </div>
      </div>
      <ProjectCTA />
    </>
  );
}
