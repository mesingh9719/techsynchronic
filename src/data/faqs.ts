import { BUSINESS } from './business';

export type FaqItem = {
  question: string;
  answer: string;
};

// Keep strictly factual: every Q&A here is rendered visibly on the page and mirrored in FAQPage JSON-LD.
// TODO(owner): Add a timeline/pricing FAQ item once typical project timelines or starting budget tiers are confirmed in business.ts.

export const homeFaqs: readonly FaqItem[] = [
  {
    question: 'What software and digital products does TechSynchronic build?',
    answer:
      'TechSynchronic builds custom CRM, ERP, LMS, and business automation software, fast business websites and SaaS web applications, UI/UX design systems and prototypes, and Android, iOS, and cross-platform mobile apps with cloud APIs.',
  },
  {
    question: 'Who does TechSynchronic work with?',
    answer: `We work from ${BUSINESS.address.street}, ${BUSINESS.address.city} with startups, growing sales and operations teams, clinics, training institutes, and B2B companies across Noida, Delhi NCR, India, and worldwide remote teams.`,
  },
  {
    question: 'How does your engagement process work from idea to launch?',
    answer:
      'Every project follows four stages: Discover (understanding your users, workflows, and bottlenecks), Plan (agreeing scope, priorities, and technical direction), Design & build (weekly staging demos and direct access to builders), and Launch & support.',
  },
  {
    question: 'What engagement models does TechSynchronic offer?',
    answer:
      'You can work with us on a Fixed-Scope Project (milestone pricing agreed upfront for defined websites or tools), a Phased Product & SaaS Build (focused Phase 1 launch followed by structured two-week sprints), or Ongoing Support & Growth after launch.',
  },
  {
    question: 'Do clients get full source code and IP ownership?',
    answer:
      'Yes. You retain 100% ownership of your code repository, Figma design files, cloud accounts, and database in your own name, with clean documentation and no vendor lock-in.',
  },
  {
    question: 'How do you handle pricing estimates and post-launch support?',
    answer:
      'Because every build varies by features, integrations, and user roles, we scope the essentials in a 30-minute discovery call first and send a written breakdown of phases, deliverables, and pricing before you decide. After launch, we offer ongoing updates, integrations, and reliability support.',
  },
];

export const servicesFaqs: readonly FaqItem[] = [
  {
    question: 'What services are included under one roof at TechSynchronic?',
    answer:
      'We combine four core capabilities: Custom Software Development (CRM, ERP, LMS, automation), Web Development (websites, portals, dashboards, SaaS products), UI/UX Design (user journeys, Figma design systems, prototypes, redesigns), and Mobile App Development (Android, iOS, cross-platform apps, and API backends).',
  },
  {
    question: 'What technology stack do you use for web and custom software?',
    answer:
      'Our web and custom software stack includes React, TypeScript, Node.js, PostgreSQL, REST APIs and webhooks, WhatsApp Business API, Razorpay payment links, Figma for UI/UX, and technical SEO foundations with static HTML prerendering.',
  },
  {
    question: 'Can you connect WhatsApp, Meta Ads, Google Ads, or payment gateways?',
    answer:
      'Yes. In our own SaaS CRM, Synchronic, we built lead capture from Meta, Instagram, and Google Ads, automatic WhatsApp template replies, a shared team inbox, GST invoicing, and Razorpay payment links—and we build similar integrations into client systems.',
  },
  {
    question: 'How do Fixed-Scope Projects differ from Phased Product & SaaS Builds?',
    answer:
      'Fixed-Scope Projects suit clearly defined websites, redesigns, and focused tools with upfront milestone pricing. Phased Product & SaaS Builds suit new platforms and custom CRMs: we design a clickable prototype, launch core features first, and iterate in two-week sprints.',
  },
  {
    question: 'Who owns the code, designs, and cloud infrastructure?',
    answer:
      'You do. Every client receives 100% ownership of the repository, design assets, cloud accounts, and database, along with weekly working staging demos throughout delivery.',
  },
  {
    question: 'Do you support teams outside Noida and Delhi NCR?',
    answer:
      'Yes. While our studio is at B-85, Sector 63, Noida, we work seamlessly with teams across India and international remote clients via scheduled discovery calls, weekly staging reviews, email, and WhatsApp.',
  },
];

export const engagementComparisonRows = [
  {
    model: 'Fixed-Scope Project',
    bestFor: 'Business websites, website redesigns, and clearly defined tools',
    scope: 'Features, deliverables, and timeline are agreed upfront before development starts',
    billing: 'Milestone pricing agreed in writing prior to kickoff',
    deliverables: 'Written scope, QA, launch handover, and 100% code & asset ownership',
  },
  {
    model: 'Phased Product & SaaS Build',
    bestFor: 'Startups, custom CRMs, internal portals, and new SaaS platforms',
    scope: 'Core Phase 1 essentials launch early, then expand in structured two-week sprints',
    billing: 'Phased estimate by release scope so essentials launch before optional modules',
    deliverables: 'Clickable UI/UX prototype, weekly staging demos, full source & cloud ownership',
  },
  {
    model: 'Ongoing Support & Growth',
    bestFor: 'Live websites, SaaS products, and growing operational teams',
    scope: 'Continuous feature additions, new API integrations, workflow tweaks, and fixes',
    billing: 'Agreed post-launch support and maintenance scope based on team needs',
    deliverables: 'Updates, bug fixes, new integrations, and ongoing performance & reliability care',
  },
] as const;
