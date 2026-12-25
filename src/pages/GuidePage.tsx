import { FaqSection } from '../components/common/FaqSection';
import { PageIntro } from '../components/common/PageIntro';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { RichText } from '../components/common/RichText';
import { guides, type Guide, type GuideId } from '../data/guides';
import { formatDate, pages } from '../lib/pages';

export function GuidePage({ id }: { id: GuideId }) {
  const guide: Guide = guides[id];
  return (
    <>
      <PageIntro
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Guides', href: pages.guides.path }, { label: guide.label }]}
        title={guide.title}
        lead={guide.answer}
      >
        <p className="guide-byline">Written by Synchronic, Noida. Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time></p>
      </PageIntro>

      <article className="container guide-copy">
        {guide.sections.map(section => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.text?.map(text => <p key={text}><RichText text={text} /></p>)}
            {section.list ? <ul>{section.list.map(item => <li key={item}>{item}</li>)}</ul> : null}
            {section.table ? (
              <div className="table-wrap" role="region" aria-label={section.table.caption} tabIndex={0}>
                <table className="comparison-table">
                  <caption>{section.table.caption}</caption>
                  <thead><tr>{section.table.head.map(head => <th scope="col" key={head}>{head}</th>)}</tr></thead>
                  <tbody>
                    {section.table.rows.map(([label, ...cells]) => (
                      <tr key={label}><th scope="row">{label}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        ))}
        <section>
          <h2>{guide.sourcesTitle}</h2>
          <p>{guide.sourcesNote}</p>
          {guide.sources.length ? <ul>{guide.sources.map(source => <li key={source.href}><a className="inline-link" href={source.href} target="_blank" rel="noopener">{source.label}</a></li>)}</ul> : null}
        </section>
        <div className="services-bottom">
          <p>Read next</p>
          <div className="actions">{guide.related.map(link => <a className="text-link" href={link.href} key={link.href}>{link.label}</a>)}</div>
        </div>
      </article>

      <FaqSection id="guide-faq-title" title={guide.faqTitle} faqs={guide.faqs} />
      <ProjectCTA service={guide.service} />
    </>
  );
}
