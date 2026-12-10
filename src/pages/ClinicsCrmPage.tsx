import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { Reveal } from '../components/animation/Reveal';
import { FaqSection } from '../components/common/FaqSection';
import { Process } from '../components/common/Process';
import { ProjectCTA } from '../components/common/ProjectCTA';
import { BUSINESS } from '../data/business';
import { clinicComparisonRows, clinicWorkflowFeatures, clinicsCrmFaqs } from '../data/clinicsCrm';
import { ADDRESS, SYNCHRONIC_URL } from '../lib/site';

export function ClinicsCrmPage() {
  return (
    <>
      <nav className="container breadcrumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/services/">Services</a>
          </li>
          <li aria-current="page">Clinic &amp; Healthcare CRM</li>
        </ol>
      </nav>

      <Reveal as="section" className="container page-intro case-intro" staggerChildren>
        <p className="eyebrow" data-reveal-item>
          <span className="blue-line" />
          CLINICS &amp; HEALTHCARE · WHATSAPP CRM
        </p>
        <div className="services-hero-split" data-reveal-item>
          <div>
            <h1>
              Turn patient enquiries
              <br />
              <span>into booked visits.</span>
            </h1>
            <p className="lead">
              Capture consultation enquiries from Meta Ads, Google Ads, and your clinic website into one pipeline, send instant WhatsApp appointment replies, and manage follow-ups from a shared reception inbox.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/contact/?service=custom-software">
                Discuss a clinic CRM <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="text-link" href={SYNCHRONIC_URL} target="_blank" rel="noopener">
                {BUSINESS.synchronicTrial.ctaText} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <p className="hero-note service-location">
              <MapPin size={14} aria-hidden="true" />
              Built by {BUSINESS.brand} in {ADDRESS.street}, {ADDRESS.city} for clinics across India and worldwide.
            </p>
          </div>
          <figure className="media-frame">
            <img
              src="/images/synchronic-inbox-mobile.jpg"
              alt="Shared WhatsApp Business inbox and mobile follow-up workflow designed for clinic reception and sales teams"
              width={1408}
              height={792}
              loading="eager"
              decoding="async"
            />
            <figcaption className="media-caption">
              <strong>Patient enquiry workflow</strong> — Shared WhatsApp Business inbox, instant replies, and daily follow-up tasks.
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <section className="section why-section" aria-labelledby="clinics-capabilities-title">
        <div className="container">
          <Reveal className="answer-heading">
            <div>
              <p className="eyebrow">CLINIC WORKFLOW CAPABILITIES</p>
              <h2 id="clinics-capabilities-title">What does a clinic WhatsApp CRM automate for your front desk?</h2>
            </div>
            <p className="answer-summary">
              A clinic WhatsApp CRM captures ad and website enquiries automatically, replies on WhatsApp within seconds using approved templates, assigns each patient enquiry to a coordinator, and tracks every follow-up in a shared inbox until the visit is booked.
            </p>
          </Reveal>

          <div className="case-modules">
            {clinicWorkflowFeatures.map((feature, index) => (
              <Reveal as="article" className="case-module" key={feature.title} delay={(index % 3) * 0.08}>
                <feature.icon size={24} strokeWidth={1.5} aria-hidden="true" />
                <h3>
                  {feature.title}
                  {feature.comingSoon ? <span className="coming-soon-badge">Coming soon</span> : null}
                </h3>
                <p>{feature.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="clinics-compare-title">
        <Reveal className="answer-heading">
          <div>
            <p className="eyebrow">SYNCHRONIC OR CUSTOM BUILD</p>
            <h2 id="clinics-compare-title">Should your clinic use Synchronic CRM or a custom clinic CRM?</h2>
          </div>
          <p className="answer-summary">
            Single-location and growing clinics that need WhatsApp follow-ups and Meta/Google lead capture immediately can start with Synchronic ({BUSINESS.synchronicTrial.answerText}). Multi-branch clinics needing custom slot workflows or system integrations can commission a custom build.
          </p>
        </Reveal>

        <Reveal className="table-wrap">
          <table className="comparison-table">
            <caption>Synchronic CRM vs Custom Clinic CRM Build</caption>
            <thead>
              <tr>
                <th scope="col">Factor</th>
                <th scope="col">Ready-made Synchronic CRM</th>
                <th scope="col">Custom Clinic CRM Build</th>
              </tr>
            </thead>
            <tbody>
              {clinicComparisonRows.map(row => (
                <tr key={row.aspect}>
                  <th scope="row">{row.aspect}</th>
                  <td>{row.readyMade}</td>
                  <td>{row.customBuild}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <div className="services-bottom">
          <p>Want to see the underlying WhatsApp CRM architecture in detail?</p>
          <div className="hero-actions" style={{ marginTop: 0 }}>
            <a className="text-link" href="/case-studies/synchronic-whatsapp-crm/">
              Read the Synchronic case study <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="text-link" href="/services/custom-software-development/">
              Custom software services <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="about-story section" aria-labelledby="clinics-benefits-title">
        <Reveal className="container story-grid">
          <p className="eyebrow">WHY TEAMS SWITCH</p>
          <div>
            <h2 id="clinics-benefits-title">Stop losing ad enquiries to personal phones and spreadsheets.</h2>
            <p>
              When clinic campaigns run on Facebook, Instagram, and Google Ads, prospective patients expect a quick response on WhatsApp. Routing those enquiries through personal phones makes it impossible to see which leads were contacted, rescheduled, or missed.
            </p>
            <ul className="featured-work-list">
              {[
                'One shared WhatsApp inbox with Mine and Unassigned queues',
                'Round-robin assignment and daily “My day” call & chat tasks',
                'Quotes, GST invoices, and Razorpay payment links where needed',
                'Role-based staff permissions, two-step sign-in, and audit log',
              ].map(item => (
                <li key={item}>
                  <Check size={15} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <Process />

      <FaqSection
        id="clinics-faq-title"
        eyebrow="CLINIC CRM QUESTIONS"
        title="Clinic & healthcare WhatsApp CRM FAQs"
        faqs={clinicsCrmFaqs}
      />

      <ProjectCTA />
    </>
  );
}
