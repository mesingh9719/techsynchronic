import {
  BriefcaseBusiness,
  Building2,
  ClipboardCheck,
  Code2,
  GraduationCap,
  Layers,
  MessageSquareCode,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';

// Grounded, factual capabilities and engagement models designed to help
// prospective clients understand what we build and how to start a project.

export const projectSolutions = [
  {
    icon: MessageSquareCode,
    tag: 'CRM & WHATSAPP',
    title: 'Lead & sales automation systems',
    description:
      'Capture enquiries from Meta, Google Ads, and your website into one pipeline with instant WhatsApp replies, team assignment, and follow-up tracking.',
    deliverables: ['Ad & form lead capture', 'WhatsApp Business API flows', 'Sales pipeline & GST billing'],
    serviceId: 'custom-software',
  },
  {
    icon: Workflow,
    tag: 'OPERATIONS & ERP',
    title: 'Internal tools & workflow portals',
    description:
      'Replace fragile spreadsheets and manual WhatsApp updates with a single web system for orders, inventory, approvals, and daily operations.',
    deliverables: ['Role-based team access', 'Automated PDF & Excel reports', 'Audit trails & notifications'],
    serviceId: 'custom-software',
  },
  {
    icon: Rocket,
    tag: 'SAAS & PORTALS',
    title: 'SaaS MVPs & customer portals',
    description:
      'Turn a product concept into a multi-user web application with onboarding, subscription billing, admin controls, and clean APIs.',
    deliverables: ['Interactive UI/UX prototype', 'Multi-tenant architecture', 'Razorpay / Stripe billing'],
    serviceId: 'web-development',
  },
  {
    icon: Sparkles,
    tag: 'WEB & REDESIGNS',
    title: 'Conversion-focused business websites',
    description:
      'Fast, responsive websites structured around what your buyers need to know, built with technical SEO and clear enquiry paths from day one.',
    deliverables: ['Responsive mobile-first UI', 'Technical SEO & fast load', 'CMS or static deployment'],
    serviceId: 'web-development',
  },
  {
    icon: Smartphone,
    tag: 'MOBILE & FIELD',
    title: 'Customer & field-team mobile apps',
    description:
      'Android and iOS apps for bookings, orders, tracking, or field staff updates—connected directly to your central database and dashboards.',
    deliverables: ['Android & iOS builds', 'Offline-friendly field sync', 'Push alerts & API backend'],
    serviceId: 'mobile-apps',
  },
  {
    icon: GraduationCap,
    tag: 'EDUCATION & B2B',
    title: 'LMS & training management platforms',
    description:
      'Manage batches, study material, student progress, counselling follow-ups, and fee schedules in one branded web and mobile experience.',
    deliverables: ['Student & batch portals', 'Counselling lead tracker', 'Attendance & fee records'],
    serviceId: 'custom-software',
  },
] as const;

export const deliveryCommitments = [
  {
    icon: Code2,
    title: '100% code & asset ownership',
    description:
      'Your repository, design files, cloud accounts, and database stay in your name—with clean documentation and zero vendor lock-in.',
  },
  {
    icon: ClipboardCheck,
    title: 'Weekly working demos',
    description:
      'Review real progress on a live staging link every week instead of waiting months to see what is being built.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct access to builders',
    description:
      'Speak directly with the designers and engineers working on your system—over call, WhatsApp, or at our Noida studio.',
  },
  {
    icon: Layers,
    title: 'Built to launch in phases',
    description:
      'We scope the essentials first so your team or customers can start using real software early, then iterate with feedback.',
  },
] as const;

export const engagementModels = [
  {
    number: '01',
    icon: BriefcaseBusiness,
    title: 'Fixed-Scope Project',
    bestFor: 'Websites, redesigns, & defined tools',
    description:
      'Ideal when requirements are clear. We agree on features, timeline, and milestone pricing upfront before writing a single line of code.',
    points: ['Written scope & milestone plan', 'Predictable budget & delivery schedule', 'Full QA & launch handover'],
  },
  {
    number: '02',
    icon: Rocket,
    iconLabel: 'Phased MVP',
    title: 'Phased Product & SaaS Build',
    bestFor: 'Startups, custom CRMs, & new platforms',
    description:
      'Start with a focused Phase 1 release to validate with real users, then expand modules and integrations in structured two-week sprints.',
    points: ['Clickable UI/UX prototype first', 'Core launch in structured sprints', 'Room to adapt as users respond'],
  },
  {
    number: '03',
    icon: Building2,
    title: 'Ongoing Support & Growth',
    bestFor: 'Live products & growing teams',
    description:
      'Keep your software fast, secure, and evolving after launch with feature additions, API integrations, monitoring, and technical support.',
    points: ['Post-launch updates & bug fixes', 'New integrations & workflow tweaks', 'Performance & reliability care'],
  },
] as const;

export const contactTimeline = [
  { step: '01', title: 'Reply within 1 business day', detail: 'We review your message and respond by email or WhatsApp—no automated sales spam.' },
  { step: '02', title: '30-minute discovery conversation', detail: 'We walk through your workflows, goals, and constraints to recommend a practical approach.' },
  { step: '03', title: 'Clear scope, timeline & estimate', detail: 'You receive a written breakdown of phases, deliverables, and pricing before deciding.' },
] as const;
