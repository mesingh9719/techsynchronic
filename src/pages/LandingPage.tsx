import { Reveal } from '../components/animation/Reveal';
import { PageIntro } from '../components/common/PageIntro';
import { FaqSection } from '../components/common/FaqSection';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { landingPages } from '../data/landingPages';
import type { LandingId, LandingPageData } from '../data/landingPages';

export function LandingPage({ id }: { id: LandingId }) {
  const data: LandingPageData = landingPages[id];
  return (
    <>
      

      <PageIntro
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }, { label: data.serviceType }]}
        title={<>{data.h1[0]} {data.h1[1].replace(/\.$/, '')}</>}
        lead={data.intro}
        shape={id === 'erp' ? 'dashboard' : 'website'}
      >
        <div className="actions">
          <a className="button button-primary" href="#inquiry">Get a written quote</a>
          <a className="text-link" href="#compare">Ready-made or custom?</a>
        </div>
      </PageIntro>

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
            <a className="button button-primary" href="#inquiry">Tell us what you need</a>
          </div>
          <ul className="featured-work-list">
            {data.start.map(item => <li key={item}>{item}</li>)}
          </ul>
        </Reveal>
      </section>

      <FaqSection id="landing-faq-title" title={`${data.serviceType} FAQs`} faqs={data.faqs} />

      <div className="container">
        <div className="services-bottom">
          <p>Related services</p>
          <div className="actions">
            {data.related.map(link => <a className="text-link" href={link.href} key={link.href}>{link.label}</a>)}
          </div>
        </div>
      </div>
      <ProjectCTA service={data.formService} />
    </>
  );
}
