// Keep this file free of imports: vite.config.ts reads it to build the sitemap.
type Page = { id: string; path: string; title: string; description: string; serviceId?: string };

const servicePages = {
  'service-custom-software': { id: 'service-custom-software', serviceId: 'custom-software', path: '/services/custom-software-development/', title: 'Custom Software & CRM Development Company in Noida | TechSynchronic', description: 'Custom CRM, ERP, LMS, and business automation software built around your workflows. TechSynchronic is a software development company in Noida, India.' },
  'service-web-development': { id: 'service-web-development', serviceId: 'web-development', path: '/services/web-development/', title: 'Website & Web Application Development Company in Noida | TechSynchronic', description: 'Business websites, web applications, customer portals, dashboards, and SaaS products. Web development by TechSynchronic in Noida, India.' },
  'service-ui-ux-design': { id: 'service-ui-ux-design', serviceId: 'ui-ux-design', path: '/services/ui-ux-design/', title: 'UI/UX Design & Website Redesign Services in Noida | TechSynchronic', description: 'User journeys, wireframes, prototypes, and responsive interface design for websites and products. UI/UX design services by TechSynchronic, Noida.' },
  'service-mobile-apps': { id: 'service-mobile-apps', serviceId: 'mobile-apps', path: '/services/mobile-app-development/', title: 'Android & iOS App Development Company in Noida | TechSynchronic', description: 'Android, iOS, and cross-platform mobile apps with the backend and APIs to support them. Mobile app development by TechSynchronic in Noida, India.' },
} as const satisfies Record<string, Page>;

export const pages = {
  home: { id: 'home', path: '/', title: 'TechSynchronic | Custom Software, Web & Mobile App Development in Noida', description: 'Custom software built around your business. TechSynchronic, based in Noida, designs and develops business software, websites, web applications, and mobile apps.' },
  services: { id: 'services', path: '/services/', title: 'Software, Web, UI/UX & Mobile Development Services | TechSynchronic', description: 'Explore custom CRM and ERP software, websites, SaaS applications, UI/UX design, and Android and iOS development from TechSynchronic in Noida, India.' },
  ...servicePages,
  about: { id: 'about', path: '/about/', title: 'About TechSynchronic | Software Built Around Your Business', description: 'Meet TechSynchronic: a software development company in Noida focused on practical solutions, thoughtful design, maintainable code, and clear communication.' },
  synchronic: { id: 'synchronic', path: '/case-studies/synchronic-whatsapp-crm/', title: 'Case Study: Building Synchronic, a WhatsApp Lead Management CRM | TechSynchronic', description: 'How TechSynchronic designed and built Synchronic, a lead management CRM with WhatsApp auto-replies, Meta and Google lead capture, pipelines, and reports for small sales teams.' },
  contact: { id: 'contact', path: '/contact/', title: 'Contact TechSynchronic, Noida | Discuss Your Project', description: 'Tell TechSynchronic about your software, website, design, or mobile app project. Visit us at B-85, Sector 63, Noida, or email info@techsynchronic.com.' },
  'not-found': { id: 'not-found', path: '/404.html', title: 'Page Not Found | TechSynchronic', description: 'Find your way back to TechSynchronic’s software development services.' },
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
