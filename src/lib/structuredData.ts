import { landingPages } from '../data/landingPages';
import { BUSINESS } from '../data/business';
import { clinicsCrmFaqs } from '../data/clinicsCrm';
import { guideIds, guides, type Guide } from '../data/guides';
import { homeFaqs, servicesFaqs, type FaqItem } from '../data/faqs';
import { serviceDetails } from '../data/serviceDetails';
import { services } from '../data/services';
import { synchronicFaqs, synchronicModules } from '../data/synchronic';
import { guidePath, pages, servicePath, type PageId } from './pages';

const organizationRef = { '@id': `${BUSINESS.siteUrl}/#organization` };
const websiteRef = { '@id': `${BUSINESS.siteUrl}/#website` };

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: BUSINESS.siteUrl + item.path,
    })),
  };
}

function areaServedEntities() {
  return [
    { '@type': 'City', name: 'Noida' },
    { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Place', name: 'Worldwide (remote)' },
  ];
}

function faqEntities(faqs: readonly FaqItem[]) {
  return faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  }));
}

export function organizationSchemaNode() {
  const node: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    '@id': `${BUSINESS.siteUrl}/#organization`,
    name: BUSINESS.brand,
    alternateName: BUSINESS.formerBrand,
    legalName: BUSINESS.legalName,
    url: `${BUSINESS.siteUrl}/`,
    email: BUSINESS.infoEmail,
    telephone: BUSINESS.phone,
    description:
      'Custom business software, CRM and ERP systems, websites, SaaS web applications, UI/UX design, and mobile app development from Sector 63, Noida for clients in India and worldwide.',
    logo: {
      '@type': 'ImageObject',
      url: BUSINESS.siteUrl + BUSINESS.logoPath,
    },
    image: BUSINESS.siteUrl + BUSINESS.ogImage.path,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: BUSINESS.infoEmail,
        telephone: BUSINESS.phone,
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: BUSINESS.contactEmail,
        telephone: BUSINESS.phone,
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    areaServed: areaServedEntities(),
    serviceType: services.map(service => service.name),
    knowsAbout: [...BUSINESS.knowsAbout],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${BUSINESS.brand} Services`,
      itemListElement: services.map(service => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          url: BUSINESS.siteUrl + servicePath(service.id),
        },
      })),
    },
  };

  if (BUSINESS.foundingDate) node.foundingDate = BUSINESS.foundingDate;
  if (BUSINESS.founder.name) {
    node.founder = {
      '@type': 'Person',
      name: BUSINESS.founder.name,
      ...(BUSINESS.founder.role ? { jobTitle: BUSINESS.founder.role } : {}),
    };
  }
  if (BUSINESS.sameAs.length) node.sameAs = [...BUSINESS.sameAs];

  return node;
}

export function websiteSchemaNode() {
  return {
    '@type': 'WebSite',
    '@id': `${BUSINESS.siteUrl}/#website`,
    url: `${BUSINESS.siteUrl}/`,
    name: BUSINESS.brand,
    publisher: organizationRef,
  };
}

export function pageStructuredData(id: PageId): object[] {
  const page = pages[id];
  if (id === 'not-found') return [];

  const url = BUSINESS.siteUrl + page.path;
  const baseNodes: object[] = [organizationSchemaNode(), websiteSchemaNode()];

  const baseWebPage = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    isPartOf: websiteRef,
    publisher: organizationRef,
  };

  if (id === 'home') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            ...baseWebPage,
            '@type': ['WebPage', 'FAQPage'],
            about: organizationRef,
            mainEntity: faqEntities(homeFaqs),
          },
        ],
      },
    ];
  }

  if (id === 'services') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            ...baseWebPage,
            '@type': ['CollectionPage', 'FAQPage'],
            mainEntity: faqEntities(servicesFaqs),
          },
          {
            '@type': 'ItemList',
            '@id': `${url}#service-list`,
            name: 'Synchronic Software, Web, UI/UX & Mobile Services',
            itemListElement: services.map((service, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Service',
                '@id': `${BUSINESS.siteUrl}${servicePath(service.id)}#service`,
                name: service.name,
                serviceType: service.name,
                description: service.description,
                url: BUSINESS.siteUrl + servicePath(service.id),
                provider: organizationRef,
              },
            })),
          },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
          ]),
        ],
      },
    ];
  }

  if ('serviceId' in page) {
    const service = services.find(item => item.id === page.serviceId)!;
    const detail = serviceDetails[page.serviceId];
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: service.title,
            serviceType: service.name,
            description: page.description,
            url,
            provider: organizationRef,
            areaServed: areaServedEntities(),
            ...(service.id === 'web-development'
              ? {
                  offers: {
                    '@type': 'Offer',
                    description: BUSINESS.websiteOffer.text,
                    priceSpecification: { '@type': 'PriceSpecification', minPrice: BUSINESS.websiteOffer.price, priceCurrency: 'INR' },
                  },
                }
              : {}),
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: service.title,
              itemListElement: service.offerings.map(offering => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: offering },
              })),
            },
          },
          {
            ...baseWebPage,
            '@type': ['WebPage', 'FAQPage'],
            mainEntity: faqEntities(detail.faqs),
          },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
            { name: service.name, path: page.path },
          ]),
        ],
      },
    ];
  }

  if ('landingId' in page) {
    const landing = landingPages[page.landingId];
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: landing.serviceType,
            serviceType: landing.serviceType,
            description: page.description,
            url,
            provider: organizationRef,
            areaServed: areaServedEntities(),
          },
          { ...baseWebPage, '@type': ['WebPage', 'FAQPage'], mainEntity: faqEntities(landing.faqs) },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
            { name: landing.serviceType, path: page.path },
          ]),
        ],
      },
    ];
  }

  if (id === 'guides') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            ...baseWebPage,
            '@type': 'CollectionPage',
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: guideIds.map((guideId, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: guides[guideId].title,
                url: BUSINESS.siteUrl + guidePath(guideId),
              })),
            },
          },
          breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Guides', path: page.path }]),
        ],
      },
    ];
  }

  if ('guideId' in page) {
    const guide: Guide = guides[page.guideId];
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            '@type': 'Article',
            '@id': `${url}#article`,
            headline: guide.title,
            description: page.description,
            abstract: guide.answer,
            url,
            image: BUSINESS.siteUrl + BUSINESS.ogImage.path,
            inLanguage: 'en-IN',
            datePublished: guide.published,
            dateModified: guide.updated,
            author: organizationRef,
            publisher: organizationRef,
            mainEntityOfPage: { '@id': `${url}#webpage` },
            ...(guide.sources.length ? { citation: guide.sources.map(source => source.href) } : {}),
          },
          { ...baseWebPage, '@type': ['WebPage', 'FAQPage'], mainEntity: faqEntities(guide.faqs) },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Guides', path: pages.guides.path },
            { name: guide.label, path: page.path },
          ]),
        ],
      },
    ];
  }

  if (id === 'solutions-clinics-crm') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            '@type': 'Service',
            '@id': `${url}#service`,
            name: 'Clinic & Healthcare WhatsApp CRM',
            serviceType: 'Healthcare CRM & Patient Enquiry Automation',
            description: page.description,
            url,
            provider: organizationRef,
            areaServed: areaServedEntities(),
          },
          {
            ...baseWebPage,
            '@type': ['WebPage', 'FAQPage'],
            mainEntity: faqEntities(clinicsCrmFaqs),
          },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services/' },
            { name: 'Clinic & Healthcare CRM', path: page.path },
          ]),
        ],
      },
    ];
  }

  if (id === 'about') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            ...baseWebPage,
            '@type': 'AboutPage',
            mainEntity: organizationRef,
          },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'About', path: page.path },
          ]),
        ],
      },
    ];
  }

  if (id === 'contact') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            ...baseWebPage,
            '@type': 'ContactPage',
            mainEntity: organizationRef,
          },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: page.path },
          ]),
        ],
      },
    ];
  }

  if (id === 'synchronic') {
    return [
      {
        '@context': 'https://schema.org',
        '@graph': [
          ...baseNodes,
          {
            '@type': 'Article',
            '@id': `${url}#article`,
            headline: 'Synchronic CRM: building a WhatsApp lead management CRM for small sales teams',
            description: page.description,
            url,
            image: `${BUSINESS.siteUrl}/images/synchronic-pipeline.webp`,
            datePublished: '2026-12-08',
            dateModified: '2026-12-10',
            author: organizationRef,
            publisher: organizationRef,
            mainEntityOfPage: { '@id': `${url}#webpage` },
            about: { '@id': `${BUSINESS.synchronicUrl}#software` },
          },
          {
            ...baseWebPage,
            '@type': ['WebPage', 'FAQPage'],
            mainEntity: faqEntities(synchronicFaqs),
          },
          {
            '@type': 'SoftwareApplication',
            '@id': `${BUSINESS.synchronicUrl}#software`,
            name: 'Synchronic CRM',
            url: BUSINESS.synchronicUrl,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            description:
              'Lead management CRM with WhatsApp auto-replies, lead capture from Meta and Google Ads, shared inbox, pipeline, and reports for small sales teams.',
            featureList: synchronicModules.map(module => module.title),
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
              description: BUSINESS.synchronicTrial.schemaDescription,
            },
            creator: organizationRef,
          },
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Custom software', path: pages['service-custom-software'].path },
            { name: 'Synchronic CRM case study', path: page.path },
          ]),
        ],
      },
    ];
  }

  return [
    {
      '@context': 'https://schema.org',
      '@graph': [...baseNodes, baseWebPage],
    },
  ];
}
