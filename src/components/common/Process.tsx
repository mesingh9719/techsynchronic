import { Reveal } from '../animation/Reveal';

const steps = [
  { title: 'Discover', description: 'We listen first: your business, the people who will use it, and the problem you want solved.' },
  { title: 'Plan', description: 'We agree the scope, the order of work and the price, in writing, before anything is built.' },
  { title: 'Design and build', description: 'You check the work on a private test link and tell us what to change while it is still easy to change.' },
  { title: 'Launch and support', description: 'We put it live, hand over the accounts, and stay available for fixes and new features.' },
];

export function Process() {
  return (
    <section className="section process-section" id="process" aria-labelledby="process-title">
      <div className="container">
        <Reveal className="section-heading">
          <h2 id="process-title">Four steps from first call to launch</h2>
        </Reveal>
        <ol className="process-grid">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 0.09}>
              <span className="step-number" aria-hidden="true">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
