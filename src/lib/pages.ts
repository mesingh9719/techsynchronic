// Keep this file free of imports: vite.config.ts reads it to build the sitemap.
type Page = {
  id: string;
  path: string;
  title: string;
  description: string;
  serviceId?: string;
  landingId?: 'ecommerce' | 'erp' | 'crm';
  guideId?: 'website-cost' | 'website-maintenance' | 'whatsapp-api-pricing' | 'custom-software-cost';
  /** Date the content last changed. Sent to search engines in the sitemap, so only change it with the content. */
  updated?: string;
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
    description: 'Brand websites from ₹4,500 with domain and hosting for the first year. Synchronic also builds web apps, portals, and SaaS products in Noida and Delhi NCR.',
  },
  'service-ui-ux-design': {
    id: 'service-ui-ux-design',
    serviceId: 'ui-ux-design',
    path: '/services/ui-ux-design/',
    title: 'UI/UX Design & Website Redesign Noida | Synchronic',
    description: 'User journeys, Figma design systems, clickable prototypes, and responsive website redesigns for web and mobile products by Synchronic in Noida, India.',
  },
  'service-mobile-apps': {
    id: 'service-mobile-apps',
    serviceId: 'mobile-apps',
    path: '/services/mobile-app-development/',
    title: 'Mobile App Development Company in Noida: Android & iOS',
    description: 'Android and iOS app development company in Sector 63, Noida. Customer, booking, and field staff apps, with the backend and CRM or ERP connections built too.',
  },
} as const satisfies Record<string, Page>;

// TODO(owner): Add /products/restaurant-pos/ once Restaurant POS product name, live URL, and features are confirmed in src/data/business.ts.

export const pages = {
  home: {
    id: 'home',
    path: '/',
    title: 'Synchronic: Software, Website & App Company in Noida',
    description: 'Synchronic builds custom CRM and ERP software, websites, SaaS apps, and mobile apps for businesses in Noida, India, and worldwide. Reply in 1 business day.',
  },
  services: {
    id: 'services',
    path: '/services/',
    title: 'Custom Software, Web & Mobile Services | Synchronic',
    description: 'Custom software, CRM and ERP systems, web applications, UI/UX design, and Android/iOS mobile app development by Synchronic in Noida, India, and globally.',
  },
  ...servicePages,
  'landing-ecommerce': {
    id: 'landing-ecommerce',
    landingId: 'ecommerce',
    path: '/services/ecommerce-website-development/',
    title: 'E-commerce Website Development Company in Noida',
    description: 'Online stores with catalogue, checkout, Razorpay and UPI payments, stock, and GST invoices. Built by Synchronic in Noida for businesses across Delhi NCR.',
  },
  'landing-erp': {
    id: 'landing-erp',
    landingId: 'erp',
    path: '/services/erp-software-development/',
    title: 'Custom ERP Software Development Company in Noida',
    description: 'Custom ERP software for orders, stock, purchase, production, and GST billing. Start with one module. Built by Synchronic in Noida for Delhi NCR businesses.',
  },
  'landing-crm': {
    id: 'landing-crm',
    landingId: 'crm',
    path: '/services/crm-software-development/',
    title: 'CRM Software Development Company in Noida | Synchronic',
    description: 'Custom CRM software with WhatsApp replies, ad lead capture, follow-ups, and GST quotes. Built in Noida by the team behind Synchronic CRM.',
    updated: '2026-12-25',
  },
  guides: {
    id: 'guides',
    path: '/guides/',
    title: 'Website & Software Cost Guides for India | Synchronic',
    description: 'Straight answers on what websites, maintenance, custom software, and WhatsApp API messages cost in India, with prices, sources, and the date we checked.',
    updated: '2026-12-25',
  },
  'guide-website-cost': {
    id: 'guide-website-cost',
    guideId: 'website-cost',
    path: '/guides/website-cost-india/',
    title: 'Website Development Cost in India: 2027 Price Guide',
    description: 'A 5-page business website costs ₹5,000 to ₹1,20,000 in India. See published prices by website type, yearly renewal costs, and what to ask before you pay.',
    updated: '2026-12-25',
  },
  'guide-website-maintenance': {
    id: 'guide-website-maintenance',
    guideId: 'website-maintenance',
    path: '/guides/website-maintenance-cost-india/',
    title: 'Website Maintenance Cost in India Per Year (2027)',
    description: 'Domain and hosting renewals start near ₹4,400 a year. See what firms charge for website maintenance in India, and when you do not need a plan.',
    updated: '2026-12-25',
  },
  'guide-whatsapp-api-pricing': {
    id: 'guide-whatsapp-api-pricing',
    guideId: 'whatsapp-api-pricing',
    path: '/guides/whatsapp-business-api-pricing-india/',
    title: 'WhatsApp Business API Pricing in India (2027 Rates)',
    description: 'Meta’s India rates: ₹0.8631 per marketing message, ₹0.115 for utility, OTP, and service. What changed in October 2026, what is free, and worked examples.',
    updated: '2026-12-25',
  },
  'guide-custom-software-cost': {
    id: 'guide-custom-software-cost',
    guideId: 'custom-software-cost',
    path: '/guides/custom-software-development-cost-india/',
    title: 'Custom Software Development Cost in India (2027)',
    description: 'Published prices for custom CRM, ERP, and internal tools in India, from ₹1.5 lakh to ₹40 lakh, with timelines and ways to spend less.',
    updated: '2026-12-25',
  },
  'solutions-clinics-crm': {
    id: 'solutions-clinics-crm',
    path: '/solutions/clinics-crm/',
    title: 'Clinic & Healthcare WhatsApp CRM | Synchronic',
    description: 'Manage patient appointment enquiries with WhatsApp auto-replies, Meta and Google Ads lead capture, shared team inbox, and follow-up pipelines for clinics.',
  },
  about: {
    id: 'about',
    path: '/about/',
    title: 'About Synchronic | Software Company in Noida',
    description: 'Synchronic (SYNCHRONIC (OPC) PRIVATE LIMITED) is a Noida software studio building custom CRM, web, UI/UX, and mobile solutions with 100% IP ownership.',
  },
  synchronic: {
    id: 'synchronic',
    path: '/case-studies/synchronic-whatsapp-crm/',
    title: 'WhatsApp CRM Case Study: Synchronic CRM',
    description: 'How Synchronic built Synchronic CRM, a WhatsApp lead management CRM with Meta and Google ad capture, shared inbox, pipelines, GST invoices, and Razorpay links.',
  },
  contact: {
    id: 'contact',
    path: '/contact/',
    title: 'Contact Synchronic Noida | Scope Your Project',
    description: 'Discuss your custom software, CRM, website, UI/UX, or mobile app project with Synchronic in Sector 63, Noida. Email, WhatsApp, or send a project brief.',
  },
  privacy: {
    id: 'privacy',
    path: '/privacy/',
    title: 'Privacy Policy | Synchronic',
    description: 'What personal details Synchronic collects through this website, why we collect them, which services process them, and how to contact us about your data.',
  },
  'not-found': {
    id: 'not-found',
    path: '/404.html',
    title: 'Page Not Found | Synchronic',
    description: 'Find your way back to Synchronic’s software development services and case studies.',
    noindex: true,
  },
} as const satisfies Record<string, Page>;

export type PageId = keyof typeof pages;
export type AnyPage = (typeof pages)[PageId];

export function getPage(pathname: string): AnyPage {
  const path = pathname.replace(/\/+$/, '') || '/';
  return Object.values(pages).find(page => (page.path.replace(/\/+$/, '') || '/') === path) ?? pages['not-found'];
}

export function guidePath(guideId: string) {
  return Object.values(pages).find(page => 'guideId' in page && page.guideId === guideId)?.path ?? '/guides/';
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function servicePath(serviceId: string) {
  return Object.values(pages).find(page => 'serviceId' in page && page.serviceId === serviceId)?.path ?? '/services/';
}
