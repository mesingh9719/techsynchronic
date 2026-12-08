import { pages, type PageId } from './pages';
import { SITE_URL, SYNCHRONIC_URL } from './site';
import { synchronicFaqs } from '../data/synchronic';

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
  if (id !== 'synchronic') {
    return [{ '@context': 'https://schema.org', '@graph': [webPage, breadcrumbs([{ name: 'Home', path: '/' }, { name: page.title.split(' | ')[0], path: page.path }])] }];
  }
  return [{
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', '@id': `${url}#article`, headline: 'Synchronic: building a WhatsApp lead management CRM for small sales teams', description: page.description, url, author: organization, publisher: organization, mainEntityOfPage: { '@id': `${url}#webpage` }, about: { '@id': `${SYNCHRONIC_URL}#software` } },
      { ...webPage, '@type': ['WebPage', 'FAQPage'], mainEntity: synchronicFaqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      { '@type': 'SoftwareApplication', '@id': `${SYNCHRONIC_URL}#software`, name: 'Synchronic', url: SYNCHRONIC_URL, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: 'Lead management CRM with WhatsApp auto-replies, lead capture from Meta and Google Ads, shared inbox, pipeline, and reports for small sales teams.', creator: organization },
      breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Custom software', path: '/services/' }, { name: 'Synchronic case study', path: page.path }]),
    ],
  }];
}
