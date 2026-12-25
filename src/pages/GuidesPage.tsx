import { PageIntro } from '../components/common/PageIntro';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { guideIds, guides, type Guide } from '../data/guides';
import { guidePath } from '../lib/pages';

export function GuidesPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Guides' }]}
        title="What websites and software really cost"
        lead="Clear answers to the price questions business owners ask us, with the figures, the dates we checked them and where they come from."
      />
      <section className="container section" aria-label="All guides">
        <div className="guide-list">
          {guideIds.map(id => {
            const guide: Guide = guides[id];
            return (
              <article key={id}>
                <h2><a href={guidePath(id)}>{guide.title}</a></h2>
                <p>{guide.answer}</p>
              </article>
            );
          })}
        </div>
      </section>
      <ProjectCTA />
    </>
  );
}
