import { pages, type PageId } from './pages';
import { SITE_URL, SYNCHRONIC_URL } from './site';
import { synchronicFaqs } from '../data/synchronic';
import { services } from '../data/services';
import { serviceDetails } from '../data/serviceDetails';

const organization = { '@id': `${SITE_URL}/#organization` };

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: SITE_URL + item.path })),
  };
}

// Page-level JSON-LD; the organization itself is declared once in index.html.
export function pageStructuredData(id: PageId): object[] {
  const page = pages[id];
  const url = SITE_URL + page.path;
  const webPage = { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description, isPartOf: { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'TechSynchronic', publisher: organization }, publisher: organization };
  if (id === 'not-found') return [];
  if (id === 'home') return [{ '@context': 'https://schema.org', ...webPage }];
  if ('serviceId' in page) {
    const service = services.find(item => item.id === page.serviceId)!;
    const detail = serviceDetails[page.serviceId];
    return [{
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Service', '@id': `${url}#service`, name: service.title, serviceType: service.name, description: page.description, url, provider: organization, areaServed: [{ '@type': 'City', name: 'Noida' }, { '@type': 'AdministrativeArea', name: 'Delhi NCR' }, { '@type': 'Country', name: 'India' }], hasOfferCatalog: { '@type': 'OfferCatalog', name: service.title, itemListElement: service.offerings.map(offering => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: offering } })) } },
        { ...webPage, '@type': ['WebPage', 'FAQPage'], mainEntity: detail.faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
        breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services/' }, { name: service.name, path: page.path }]),
      ],
    }];
  }
  if (id !== 'synchronic') {
    return [{ '@context': 'https://schema.org', '@graph': [webPage, breadcrumbs([{ name: 'Home', path: '/' }, { name: page.title.split(' | ')[0], path: page.path }])] }];
  }
  return [{
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', '@id': `${url}#article`, headline: 'Synchronic: building a WhatsApp lead management CRM for small sales teams', description: page.description, url, author: organization, publisher: organization, mainEntityOfPage: { '@id': `${url}#webpage` }, about: { '@id': `${SYNCHRONIC_URL}#software` } },
      { ...webPage, '@type': ['WebPage', 'FAQPage'], mainEntity: synchronicFaqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      { '@type': 'SoftwareApplication', '@id': `${SYNCHRONIC_URL}#software`, name: 'Synchronic', url: SYNCHRONIC_URL, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: 'Lead management CRM with WhatsApp auto-replies, lead capture from Meta and Google Ads, shared inbox, pipeline, and reports for small sales teams.', creator: organization },
      breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Custom software', path: pages['service-custom-software'].path }, { name: 'Synchronic case study', path: page.path }]),
    ],
  }];
}
