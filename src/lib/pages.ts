// Keep this file free of imports: vite.config.ts reads it to build the sitemap.
type Page = {
  id: string;
  path: string;
  title: string;
  description: string;
  serviceId?: string;
  landingId?: 'ecommerce' | 'erp';
  noindex?: boolean;
};

const servicePages = {
  'service-custom-software': {
    id: 'service-custom-software',
    serviceId: 'custom-software',
    path: '/services/custom-software-development/',
    title: 'Custom Software Development Company in Noida & Delhi NCR',
    description: 'Custom software development company in Sector 63, Noida. We build CRM, ERP, LMS, and automation software for businesses in Noida, Delhi, and across India.',
  },
  'service-web-development': {
    id: 'service-web-development',
    serviceId: 'web-development',
    path: '/services/web-development/',
    title: 'Website Development Company in Noida, From ₹4,500',
    description: 'Brand websites from ₹4,500 with domain and hosting for the first year. TechSynchronic also builds web apps, portals, and SaaS products in Noida and Delhi NCR.',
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
    title: 'Mobile App Development Company in Noida | TechSynchronic',
    description: 'Android, iOS, and cross-platform mobile apps with cloud APIs and CRM/ERP backend integrations built by TechSynchronic for businesses in India and worldwide.',
  },
} as const satisfies Record<string, Page>;

// TODO(owner): Add /products/restaurant-pos/ once Restaurant POS product name, live URL, and features are confirmed in src/data/business.ts.

export const pages = {
  home: {
    id: 'home',
    path: '/',
    title: 'TechSynchronic: Software, Website & App Company in Noida',
    description: 'TechSynchronic builds custom CRM and ERP software, websites, SaaS apps, and mobile apps for businesses in Noida, India, and worldwide. Reply in 1 business day.',
  },
  services: {
    id: 'services',
    path: '/services/',
    title: 'Custom Software, Web & Mobile Services | TechSynchronic',
    description: 'Custom software, CRM and ERP systems, web applications, UI/UX design, and Android/iOS mobile app development by TechSynchronic in Noida, India, and globally.',
  },
  ...servicePages,
  'landing-ecommerce': {
    id: 'landing-ecommerce',
    landingId: 'ecommerce',
    path: '/services/ecommerce-website-development/',
    title: 'E-commerce Website Development Company in Noida',
    description: 'Online stores with catalogue, checkout, Razorpay and UPI payments, stock, and GST invoices. Built by TechSynchronic in Noida for businesses across Delhi NCR.',
  },
  'landing-erp': {
    id: 'landing-erp',
    landingId: 'erp',
    path: '/services/erp-software-development/',
    title: 'Custom ERP Software Development Company in Noida',
    description: 'Custom ERP software for orders, stock, purchase, production, and GST billing. Start with one module. Built by TechSynchronic in Noida for Delhi NCR businesses.',
  },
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
  contact: {
    id: 'contact',
    path: '/contact/',
    title: 'Contact TechSynchronic Noida | Scope Your Project',
    description: 'Discuss your custom software, CRM, website, UI/UX, or mobile app project with TechSynchronic in Sector 63, Noida. Email, WhatsApp, or send a project brief.',
  },
  privacy: {
    id: 'privacy',
    path: '/privacy/',
    title: 'Privacy Policy | TechSynchronic',
    description: 'What personal details TechSynchronic collects through this website, why we collect them, which services process them, and how to contact us about your data.',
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
