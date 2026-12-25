import type { ReactNode } from 'react';
import type { ShapeName } from '../animation/shapes';

type PageIntroProps = {
  crumbs?: { label: string; href?: string }[];
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
  shape?: ShapeName;
  image?: { src: string; alt: string; width: number; height: number };
};

/** Dark opening section shared by every inner page. */
export function PageIntro({ crumbs, title, lead, children, shape, image }: PageIntroProps) {
  return (
    <section className="page-intro" data-tone="dark">
      <div className="container">
        {crumbs ? (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              {crumbs.map(crumb => (
                <li key={crumb.label} aria-current={crumb.href ? undefined : 'page'}>
                  {crumb.href ? <a href={crumb.href}>{crumb.label}</a> : crumb.label}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className={shape ? 'intro-split' : 'intro-stack'}>
          <div>
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {children}
          </div>
          {shape ? <div className="shape" data-shape={shape} aria-hidden="true" /> : null}
          {image ? <img className="intro-image" {...image} loading="eager" decoding="async" /> : null}
        </div>
      </div>
    </section>
  );
}
