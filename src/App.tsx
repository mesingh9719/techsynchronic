import { useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { SynchronicCaseStudyPage } from './pages/SynchronicCaseStudyPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ClinicsCrmPage } from './pages/ClinicsCrmPage';
import { LandingPage } from './pages/LandingPage';
import { GuidePage } from './pages/GuidePage';
import { GuidesPage } from './pages/GuidesPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { SITE_URL } from './lib/site';
import { getPage } from './lib/pages';
import { AnimationProvider } from './components/animation/AnimationProvider';
import { SyncField } from './components/animation/SyncField';
import { PageIntro } from './components/common/PageIntro';
import { WhatsAppWidget } from './components/contact/WhatsAppWidget';

export default function App({ pathname = typeof window === 'undefined' ? '/' : window.location.pathname }: { pathname?: string }) {
  const page = getPage(pathname);
  // Pages without the closing enquiry form send visitors to the contact page.
  const quoteHref = page.id === 'privacy' || page.id === 'not-found' ? '/contact/' : '#inquiry';
  useEffect(() => {
    const legacyLinks: Record<string, string> = {
      '#estimator': '/contact/', '#pricing': '/contact/', '#portfolio': '/#why-us',
      '#testimonials': '/#why-us', '#tech-stack': '/services/',
      '#contact': '/contact/', '#about': '/about/',
    };
    const destination = page.id === 'home' && legacyLinks[window.location.hash];
    if (destination) window.location.replace(destination);
  }, [page.id]);
  useEffect(() => {
    document.title = page.title;
    const metadata = {
      'meta[name="description"]': page.description,
      'meta[property="og:title"]': page.title,
      'meta[property="og:description"]': page.description,
      'meta[name="twitter:title"]': page.title,
      'meta[name="twitter:description"]': page.description,
    };
    for (const [selector, content] of Object.entries(metadata)) {
      document.querySelector(selector)?.setAttribute('content', content);
    }
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + page.path);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', SITE_URL + page.path);
    const robotsContent = 'noindex' in page && page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large';
    document.querySelector('meta[name="robots"]')?.setAttribute('content', robotsContent);
  }, [page]);
  return <AnimationProvider>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SyncField />
    <Navbar currentPage={page.id} quoteHref={quoteHref} />
    <main id="main-content" tabIndex={-1}>
      {page.id === 'home' ? <HomePage /> : page.id === 'services' ? <ServicesPage /> : page.id === 'about' ? <AboutPage /> : page.id === 'contact' ? <ContactPage /> : page.id === 'synchronic' ? <SynchronicCaseStudyPage /> : page.id === 'solutions-clinics-crm' ? <ClinicsCrmPage /> : page.id === 'privacy' ? <PrivacyPage /> : page.id === 'guides' ? <GuidesPage /> : 'guideId' in page ? <GuidePage id={page.guideId} /> : 'landingId' in page ? <LandingPage id={page.landingId} /> : 'serviceId' in page ? <ServiceDetailPage serviceId={page.serviceId} /> : (
        <PageIntro title="This page isn’t here" lead="It may have moved. You can start again from the home page, or tell us what you were looking for." shape="bloom">
          <div className="actions"><a className="button button-primary" href="/">Go to the home page</a><a className="button button-ghost" href="/contact/">Contact us</a></div>
        </PageIntro>
      )}
    </main>
    <Footer /><WhatsAppWidget quoteHref={quoteHref} /><Analytics />
  </AnimationProvider>;
}
