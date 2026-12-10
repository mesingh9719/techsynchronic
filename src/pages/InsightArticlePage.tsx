import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/animation/Reveal';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { BUSINESS } from '../data/business';
import { insightArticles } from '../data/insights';

export function InsightArticlePage({ slug }: { slug: string }) {
  const article = insightArticles.find(item => item.slug === slug)!;

  return (
    <>
      <nav className="container breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/insights/">Insights</a>
          </li>
          <li aria-current="page">{article.title}</li>
        </ol>
      </nav>

      <article className="container page-intro insight-article">
        <Reveal staggerChildren>
          <p className="eyebrow" data-reveal-item>
            <span className="blue-line" />
            {article.category}
          </p>
          <h1 data-reveal-item>{article.title}</h1>
          <p className="lead" data-reveal-item>
            {article.summary}
          </p>
          <div className="insight-article-meta" data-reveal-item>
            <span>Author: {BUSINESS.brand}</span>
            <span>Published: {article.datePublished}</span>
            <span>Updated: {article.dateModified}</span>
            <span>Status: Draft outline (noindex)</span>
          </div>
        </Reveal>

        <div style={{ marginTop: 40 }}>
          {article.sections.map(section => (
            <section className="insight-outline-section" key={section.heading}>
              <h2>{section.heading}</h2>
              <p className="insight-todo">{section.todoNote}</p>
            </section>
          ))}
        </div>

        <div className="hero-actions" style={{ marginTop: 32 }}>
          <a className="text-link" href="/insights/">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Insights
          </a>
          <a className="button button-primary" href="/contact/">
            Discuss this topic with our team <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </article>

      <ProjectCTA />
    </>
  );
}
