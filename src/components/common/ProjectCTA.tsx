import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../animation/Reveal';

export function ProjectCTA() {
  return (
    <section className="project-cta" aria-labelledby="project-cta-title">
      <Reveal className="container cta-inner">
        <div>
          <p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p>
          <h2 id="project-cta-title">
            Ready to scope your
            <br />
            next software project?
          </h2>
          <p>
            Share a brief or an early idea. We’ll reply within one business day with practical next steps and a clear estimate.
          </p>
          <p className="cta-meta">Noida, Sector 63 · Working with startups &amp; businesses across India and globally</p>
        </div>
        <div className="cta-actions">
          <a className="button button-primary" href="/contact/">
            Discuss Your Project <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="/services/">
            Explore Services <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
