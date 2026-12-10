// Keep this file free of imports: vite.config.ts reads it to build the sitemap.
type Page = {
  id: string;
  path: string;
  title: string;
  description: string;
  serviceId?: string;
  insightSlug?: string;
  noindex?: boolean;
};

const servicePages = {
  'service-custom-software': {
    id: 'service-custom-software',
    serviceId: 'custom-software',
    path: '/services/custom-software-development/',
    title: 'Custom Software & CRM Development Noida | TechSynchronic',
    description: 'Custom CRM, ERP, LMS, and WhatsApp workflow automation built around your business processes by TechSynchronic in Noida, Delhi NCR, India, and worldwide.',
  },
  'service-web-development': {
    id: 'service-web-development',
    serviceId: 'web-development',
    path: '/services/web-development/',
    title: 'Web & SaaS Application Development | TechSynchronic',
    description: 'Fast business websites, SaaS MVPs, customer portals, and dashboards built with React, TypeScript, Node.js, and PostgreSQL by TechSynchronic in Noida, India.',
  },
  'service-ui-ux-design': {
    id: 'service-ui-ux-design',
    serviceId: 'ui-ux-design',
    path: '/services/ui-ux-design/',
    title: 'UI/UX Design & Website Redesign Noida | TechSynchronic',
    description: 'User journeys, Figma design systems, clickable prototypes, and responsive website redesigns for web and mobile products by TechSynchronic in Noida, India.',
  },
  'service-mobile-apps': {
    id: 'service-mobile-apps',
    serviceId: 'mobile-apps',
    path: '/services/mobile-app-development/',
    title: 'Android & iOS Mobile App Development | TechSynchronic',
    description: 'Android, iOS, and cross-platform mobile apps with cloud APIs and CRM/ERP backend integrations built by TechSynchronic for businesses in India and worldwide.',
  },
} as const satisfies Record<string, Page>;

const insightShellPages = {
  'insight-meta-whatsapp': {
    id: 'insight-meta-whatsapp',
    insightSlug: 'meta-lead-ads-to-whatsapp-crm',
    path: '/insights/meta-lead-ads-to-whatsapp-crm/',
    title: 'Send Meta Lead Ads to WhatsApp CRM | TechSynchronic',
    description: 'Guide outline on capturing Facebook and Instagram Lead Ads into a CRM and triggering instant WhatsApp Business API auto-replies and team assignment.',
    noindex: true,
  },
  'insight-custom-vs-off-the-shelf-crm': {
    id: 'insight-custom-vs-off-the-shelf-crm',
    insightSlug: 'custom-crm-vs-off-the-shelf-crm-india',
    path: '/insights/custom-crm-vs-off-the-shelf-crm-india/',
    title: 'Custom CRM vs Off-the-Shelf CRM India | TechSynchronic',
    description: 'Guide outline comparing custom CRM development against off-the-shelf SaaS CRMs for small and growing businesses in India across workflows and ownership.',
    noindex: true,
  },
} as const satisfies Record<string, Page>;

// TODO(owner): Add /products/restaurant-pos/ once Restaurant POS product name, live URL, and features are confirmed in src/data/business.ts.

export const pages = {
  home: {
    id: 'home',
    path: '/',
    title: 'Custom Software & App Development Noida | TechSynchronic',
    description: 'TechSynchronic builds custom CRM and ERP software, websites, SaaS apps, and mobile apps for businesses in Noida, India, and worldwide. Reply in 1 business day.',
  },
  services: {
    id: 'services',
    path: '/services/',
    title: 'Custom Software, Web & Mobile Services | TechSynchronic',
    description: 'Custom software, CRM and ERP systems, web applications, UI/UX design, and Android/iOS mobile app development by TechSynchronic in Noida, India, and globally.',
  },
  ...servicePages,
  'solutions-clinics-crm': {
    id: 'solutions-clinics-crm',
    path: '/solutions/clinics-crm/',
    title: 'Clinic & Healthcare WhatsApp CRM | TechSynchronic',
    description: 'Manage patient appointment enquiries with WhatsApp auto-replies, Meta and Google Ads lead capture, shared team inbox, and follow-up pipelines for clinics.',
  },
  about: {
    id: 'about',
    path: '/about/',
    title: 'About TechSynchronic | Software Studio Noida',
    description: 'TechSynchronic (Techsynchronic (OPC) Private Limited) is a Noida software studio building custom CRM, web, UI/UX, and mobile solutions with 100% IP ownership.',
  },
  synchronic: {
    id: 'synchronic',
    path: '/case-studies/synchronic-whatsapp-crm/',
    title: 'Synchronic WhatsApp CRM Case Study | TechSynchronic',
    description: 'How TechSynchronic built Synchronic, a WhatsApp lead management CRM with Meta and Google ad capture, shared inbox, pipelines, GST invoices, and Razorpay links.',
  },
  insights: {
    id: 'insights',
    path: '/insights/',
    title: 'Software & CRM Guides & Insights | TechSynchronic',
    description: 'Practical guides from TechSynchronic on WhatsApp lead automation, custom CRM vs off-the-shelf software, and building business web and mobile applications.',
  },
  ...insightShellPages,
  contact: {
    id: 'contact',
    path: '/contact/',
    title: 'Contact TechSynchronic Noida | Scope Your Project',
    description: 'Discuss your custom software, CRM, website, UI/UX, or mobile app project with TechSynchronic in Sector 63, Noida. Email, WhatsApp, or send a project brief.',
  },
  'not-found': {
    id: 'not-found',
    path: '/404.html',
    title: 'Page Not Found | TechSynchronic',
    description: 'Find your way back to TechSynchronic’s software development services and case studies.',
    noindex: true,
  },
} as const satisfies Record<string, Page>;

export type PageId = keyof typeof pages;
export type AnyPage = (typeof pages)[PageId];

export function getPage(pathname: string): AnyPage {
  const path = pathname.replace(/\/+$/, '') || '/';
  return Object.values(pages).find(page => (page.path.replace(/\/+$/, '') || '/') === path) ?? pages['not-found'];
}

export function servicePath(serviceId: string) {
  return Object.values(pages).find(page => 'serviceId' in page && page.serviceId === serviceId)?.path ?? '/services/';
}
