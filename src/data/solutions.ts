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
    icon: Sparkles,
    tag: 'WEB & REDESIGNS',
    title: 'Business websites',
    description:
      'A fast website that works well on phones, explains what you do, and makes it easy for people to contact you.',
    deliverables: ['Responsive mobile-first UI', 'Technical SEO & fast load', 'CMS or static deployment'],
    serviceId: 'web-development',
  },
  {
    icon: MessageSquareCode,
    tag: 'CRM & WHATSAPP',
    title: 'Enquiry and WhatsApp follow-up systems',
    description:
      'Capture enquiries from Meta, Google Ads, and your website into one pipeline with instant WhatsApp replies, team assignment, and follow-up tracking.',
    deliverables: ['Ad & form lead capture', 'WhatsApp Business API flows', 'Sales pipeline & GST billing'],
    serviceId: 'custom-software',
  },
  {
    icon: Workflow,
    tag: 'OPERATIONS & ERP',
    title: 'Software for orders, stock and approvals',
    description:
      'Replace fragile spreadsheets and manual WhatsApp updates with a single web system for orders, inventory, approvals, and daily operations.',
    deliverables: ['Role-based team access', 'Automated PDF & Excel reports', 'Audit trails & notifications'],
    serviceId: 'custom-software',
  },
  {
    icon: Rocket,
    tag: 'SAAS & PORTALS',
    title: 'Online products and customer login areas',
    description:
      'Turn a product idea into a working web app with user accounts, subscription payments, and an admin area.',
    deliverables: ['Interactive UI/UX prototype', 'Multi-tenant architecture', 'Razorpay / Stripe billing'],
    serviceId: 'web-development',
  },
  {
    icon: Smartphone,
    tag: 'MOBILE & FIELD',
    title: 'Apps for customers and field staff',
    description:
      'Android and iOS apps for bookings, orders, tracking, or field staff updates, connected to the same data your office uses.',
    deliverables: ['Android & iOS builds', 'Offline-friendly field sync', 'Push alerts & API backend'],
    serviceId: 'mobile-apps',
  },
  {
    icon: GraduationCap,
    tag: 'EDUCATION & B2B',
    title: 'Software for training institutes',
    description:
      'Manage batches, study material, student progress, counselling follow-ups, and fee schedules in one branded web and mobile experience.',
    deliverables: ['Student & batch portals', 'Counselling lead tracker', 'Attendance & fee records'],
    serviceId: 'custom-software',
  },
] as const;

export const deliveryCommitments = [
  {
    icon: Code2,
    title: 'You own everything',
    description:
      'The code, design files, accounts, and data are in your name. You are free to move to another developer.',
  },
  {
    icon: ClipboardCheck,
    title: 'A working demo every week',
    description:
      'Review real progress on a private test link every week instead of waiting months to see what is being built.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct access to the builder',
    description:
      'Speak directly with the person building your system, by call or WhatsApp.',
  },
  {
    icon: Layers,
    title: 'Launch early, then grow',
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
  { step: '01', title: 'We reply within one business day', detail: 'We review your message and respond by email or WhatsApp.' },
  { step: '02', title: 'We talk for 30 minutes', detail: 'We ask about your business and what you need, then suggest a practical way to do it.' },
  { step: '03', title: 'You get a written scope and price', detail: 'You receive a written breakdown of phases, deliverables, and pricing before deciding.' },
] as const;
