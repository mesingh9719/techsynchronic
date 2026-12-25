import { BUSINESS } from './business';
import type { FaqItem } from './faqs';

// Guides that answer one real search question each, answer first.
// Every price here was read on the source page on the `updated` date. When a price changes, update the
// text and `updated` together. No invented clients, results or prices.
// Text supports [label](href) links and nothing else.

export type GuideTable = { caption: string; head: string[]; rows: string[][] };
export type GuideSection = { title: string; text?: string[]; list?: string[]; table?: GuideTable };
export type Guide = {
  title: string;
  /** Short name for menus, breadcrumbs and the guide list. */
  label: string;
  /** The complete short answer. Shown first, and quoted by search and AI answers. */
  answer: string;
  published: string;
  updated: string;
  service: 'web-development' | 'custom-software';
  sections: GuideSection[];
  faqTitle: string;
  faqs: FaqItem[];
  sourcesTitle: string;
  sourcesNote: string;
  sources: { label: string; href: string }[];
  related: { label: string; href: string }[];
};

const offer = BUSINESS.websiteOffer;
const hostinger = { label: 'Hostinger India: web hosting prices and renewals', href: 'https://www.hostinger.com/in/web-hosting' };
const hostingerDomains = { label: 'Hostinger India: domain prices and renewals', href: 'https://www.hostinger.com/in/domain-name-search' };
const metaPricing = { label: 'Meta: pricing on the WhatsApp Business Platform, with the INR rate card', href: 'https://developers.facebook.com/docs/whatsapp/pricing/' };

export const guides = {
  'website-cost': {
    title: 'How much does a website cost in India?',
    label: 'Website cost in India',
    answer: 'A small business website of up to 5 pages costs about ₹5,000 to ₹1,20,000 in India, based on prices web firms publish. A larger site your team can edit runs from ₹20,000 to ₹2,80,000, and an online store from ₹30,000 to ₹4,50,000. Domain and hosting renewals come on top every year.',
    published: '2026-12-25',
    updated: '2026-12-25',
    service: 'web-development',
    sections: [
      {
        title: 'Website prices by type',
        text: ['We read the public price pages of six web firms and freelancers, most of them quoting for Noida and Delhi. These are the lowest and highest prices they list for each type of website.'],
        table: {
          caption: 'Published website prices in India, checked 25 December 2026',
          head: ['Type of website', 'Lowest listed', 'Highest listed', 'What you get'],
          rows: [
            ['Small business site, up to 5 pages', '₹4,999', '₹1,20,000', 'About, services, contact form, WhatsApp button'],
            ['Business site you can edit yourself', '₹20,000', '₹2,80,000', 'More pages, blog, an admin area for content'],
            ['Online store', '₹30,000', '₹4,50,000', 'Catalogue, cart, payment gateway, order management'],
            ['Custom web application', '₹1,50,000', '₹15,00,000 and above', 'Logins, dashboards, bookings, your own workflow'],
          ],
        },
      },
      {
        title: 'Why do two quotes for the same website differ so much?',
        text: ['The number of pages explains only a small part of the price. These five things explain most of it.'],
        list: [
          'Design: a ready-made theme is cheap, while a design drawn for your business takes days of work.',
          'Content: writing the text and taking photos is often left out of a low quote.',
          'Features: payments, bookings, logins and connections to other software each add work.',
          'Who builds it: a freelancer has lower running costs than an agency with a team.',
          'What happens later: renewals, changes and support may or may not be included.',
        ],
      },
      {
        title: 'What does a ₹4,500 website include?',
        text: [
          `${offer.text} It suits a shop, clinic, consultant or local service that needs to be found online and get enquiries.`,
          'It does not include an online store, customer logins or custom features. If you need those, we agree the scope first and give you a written price.',
        ],
        list: [...offer.includes],
      },
      {
        title: 'What will you pay every year after launch?',
        text: ['A website is never a one-time cost. The domain and hosting renew every year, usually at a higher price than the first-year offer. On Hostinger India, for example, a .in domain renews at ₹899 a year and a .com at ₹1,499, and the smallest hosting plan renews at ₹289 a month.', 'Our guide to [website maintenance cost](/guides/website-maintenance-cost-india/) works out the yearly total.'],
      },
      {
        title: 'What to ask before you pay',
        list: [
          'Is the domain registered in my name, with my own login?',
          'What exactly will I pay next year, in rupees?',
          'How many rounds of changes are included?',
          'Who writes the text and supplies the photos?',
          'Do I get the code and hosting access if I leave?',
          'Is GST included in this price?',
        ],
      },
    ],
    faqTitle: 'Website cost FAQs',
    faqs: [
      { question: 'What is the cheapest way to get a business website?', answer: 'Building it yourself with a website builder costs the least money but takes your own time. If you want it done for you, basic packages from Indian firms start at around ₹4,500 to ₹5,000. Check that the price includes the domain, hosting and a contact form.' },
      { question: 'How much does a website cost in Noida?', answer: `Noida firms publish prices from about ₹5,000 for a basic 5-page site to ₹1,20,000 for a custom one. ${offer.text}` },
      { question: 'How long does it take to build a website?', answer: 'Firms that publish timelines quote about 1 to 3 weeks for a small business website and 2 to 6 weeks for an online store. The most common delay is waiting for text and photos from the business owner.' },
      { question: 'Can I get a website for free?', answer: 'Yes, on the free plan of a website builder. You usually do not get your own domain name, and the builder shows its own name or ads on your site. That is fine for learning, but a business is easier to remember and trust on its own domain.' },
      { question: 'Do I need a website if I have a Google Business Profile?', answer: 'They do different jobs. The free Google Business Profile shows you on Google Maps, and a website explains your services in full and collects enquiries. A local business does best with both.' },
      { question: 'Is a cheap website bad for Google?', answer: 'Not by itself. Google does not know what you paid. What matters is that pages load quickly on a phone, each service is explained clearly, and Google can read the content.' },
    ],
    sourcesTitle: 'Where these prices come from',
    sourcesNote: 'Price ranges come from the public price pages of six Indian web firms and freelancers, read on 25 December 2026. They are asking prices, not a survey of what customers paid. Renewal prices are from these pages:',
    sources: [hostinger, hostingerDomains],
    related: [{ label: 'Website development in Noida', href: '/services/web-development/' }, { label: 'E-commerce website development', href: '/services/ecommerce-website-development/' }, { label: 'Website maintenance cost', href: '/guides/website-maintenance-cost-india/' }],
  },
  'website-maintenance': {
    title: 'How much does website maintenance cost per year in India?',
    label: 'Website maintenance cost',
    answer: 'If you look after a small website yourself, expect about ₹4,400 to ₹6,900 a year for the domain and hosting. If a firm maintains it for you, published prices run from about ₹3,600 to ₹60,000 a year for a simple site and ₹55,000 to ₹4,80,000 for an online store.',
    published: '2026-12-25',
    updated: '2026-12-25',
    service: 'web-development',
    sections: [
      {
        title: 'The costs you cannot avoid: domain and hosting',
        text: ['These two renew every year whether or not anyone touches the website. First-year offers are low, so always look at the renewal price. This example uses Hostinger India’s listed renewal prices. The pages do not say whether GST is included.'],
        table: {
          caption: 'Yearly renewal for a small website, from prices checked 25 December 2026',
          head: ['Setup', 'Domain per year', 'Hosting per year', 'Total per year'],
          rows: [
            ['.in domain with the smallest hosting plan', '₹899', '₹3,468 (₹289 a month)', '₹4,367'],
            ['.com domain with the next hosting plan', '₹1,499', '₹5,388 (₹449 a month)', '₹6,887'],
          ],
        },
      },
      {
        title: 'What firms charge to maintain a website',
        text: ['A maintenance plan, often called an AMC, pays someone to keep the site updated, backed up and working. Published prices vary widely because the work included varies widely.'],
        table: {
          caption: 'Published yearly maintenance prices in India, checked 25 December 2026',
          head: ['Type of website', 'Lowest listed', 'Highest listed', 'Usual work'],
          rows: [
            ['Simple site that rarely changes', '₹3,600', '₹60,000', 'Renewals, uptime checks, backups, small edits'],
            ['Business site with a blog or admin area', '₹24,000', '₹2,40,000', 'Software updates, security scans, monthly edits'],
            ['Online store', '₹55,000', '₹4,80,000 and above', 'Checkout testing, daily backups, faster response'],
          ],
        },
      },
      {
        title: 'Do you need a maintenance plan?',
        text: ['It depends on how the site is built and how often it changes.'],
        list: [
          'A simple site without plugins or logins can often run on renewals alone, with a small payment when something needs changing.',
          'A WordPress site needs regular updates, because old plugins are a common way for sites to be hacked.',
          'An online store should have a plan. If the checkout stops working, you lose orders until someone notices.',
        ],
      },
      {
        title: 'What a good maintenance plan states in writing',
        list: ['How many hours or changes you get each month', 'How often backups run, and who can restore them', 'How quickly someone replies when the site is down', 'Whether domain, hosting and paid plugins are included', 'That the domain and hosting stay in your name', 'How to end the plan and take your site with you'],
      },
    ],
    faqTitle: 'Website maintenance FAQs',
    faqs: [
      { question: 'What happens if I do not renew my domain?', answer: 'Your website and any email on that domain stop working. After a grace period, someone else may be able to register the name. Keep the domain in your own account with automatic renewal switched on.' },
      { question: 'Is an SSL certificate an extra cost?', answer: 'Usually not. Most hosting plans include a free SSL certificate, which gives your site the https address. Ask before paying for one separately.' },
      { question: 'What does Synchronic charge after the first year?', answer: 'Our ₹4,500 brand website includes the domain and hosting for the first year. We give you the renewal cost in writing before work starts, so you can compare the full cost and not only the first bill.' },
      { question: 'Can I maintain my website myself?', answer: 'Yes, if it is a simple site. Renew the domain and hosting on time, keep a backup, and test the contact form once a month by sending yourself an enquiry.' },
    ],
    sourcesTitle: 'Where these prices come from',
    sourcesNote: 'Maintenance ranges come from three Indian guides that list prices by type of website, read on 25 December 2026. Monthly prices were multiplied by 12. Renewal prices are from these pages:',
    sources: [hostinger, hostingerDomains],
    related: [{ label: 'Website cost in India', href: '/guides/website-cost-india/' }, { label: 'Website development in Noida', href: '/services/web-development/' }],
  },
  'whatsapp-api-pricing': {
    title: 'WhatsApp Business API pricing in India, per message',
    label: 'WhatsApp API pricing',
    answer: 'Meta charges ₹0.8631 for each marketing message delivered in India, and ₹0.115 for each utility, authentication or service message, before tax. The first 1,000 service messages per phone number are free every month. Meta says these rupee rates stay the same for India on 1 January 2027.',
    published: '2026-12-25',
    updated: '2026-12-25',
    service: 'custom-software',
    sections: [
      {
        title: 'Meta’s rates for messages to India',
        text: ['Meta charges per delivered message. Messages your customers send to you are free, and so are messages that fail to deliver.'],
        table: {
          caption: 'Meta’s INR rate card for India, effective 1 October 2026',
          head: ['Message type', 'Price per message', 'Typical use'],
          rows: [
            ['Marketing', '₹0.8631', 'Offers, new products, festival greetings'],
            ['Utility', '₹0.115', 'Order updates, payment reminders, appointment confirmations'],
            ['Authentication', '₹0.115', 'One-time passwords'],
            ['Authentication, international', '₹2.4971', 'One-time passwords where Meta applies its international rate'],
            ['Service', 'First 1,000 a month free, then ₹0.115', 'Your replies in an open chat'],
          ],
        },
      },
      {
        title: 'What changed on 1 October 2026?',
        text: ['Until 30 September 2026, replies to customers were free without a limit. Now each business phone number gets 1,000 free service messages a month. Unused ones do not carry over.', 'If you have not added a payment method, Meta stops delivering your replies once the free 1,000 are used. Teams that answer many chats should check this first.', 'Older guides also say that order updates sent inside an open chat are free. Meta’s current page lists only two free cases: the monthly 1,000 service messages, and messages in a free entry point window.'],
      },
      {
        title: 'When are messages completely free?',
        text: ['When a customer messages you from an ad that opens WhatsApp and you reply within 24 hours, a free entry point window opens. Marketing, utility, authentication and service messages to that customer cost nothing while it stays open.', 'Meta’s developer page says the window may last up to 7 days, while its WhatsApp Business website still says 72 hours. Plan for 72 hours to be safe.'],
      },
      {
        title: 'Worked examples for a month',
        text: ['These totals are Meta’s charges only, before tax and before any software fee.'],
        table: {
          caption: 'Monthly WhatsApp message cost at Meta’s India rates',
          head: ['Business', 'Marketing', 'Utility', 'Replies', 'Meta’s charge'],
          rows: [
            ['Small shop', '1,000 (₹863.10)', '500 (₹57.50)', '900 (free)', '₹920.60'],
            ['Growing sales team', '5,000 (₹4,315.50)', '2,000 (₹230)', '3,000 (2,000 charged, ₹230)', '₹4,775.50'],
          ],
        },
      },
      {
        title: 'What else will you pay for?',
        list: [
          'Software: you need an inbox or CRM to use the API, because it has no app of its own. Providers usually charge a monthly fee.',
          'Markup: some providers add their own margin to every message. Ask for their per-message rate and compare it with the table above.',
          'Tax: ask whether GST is added to the quoted price.',
          'Setup: some companies charge once for verification and templates.',
        ],
      },
      {
        title: 'Do you need the API, or is the free app enough?',
        text: ['The free WhatsApp Business app is enough when one or two people answer a small number of chats. The API makes sense when several people share one number, when leads from ads need an instant reply, or when messages must be sent from your own software.', `We built [Synchronic CRM](/case-studies/synchronic-whatsapp-crm/) for that second case. Meta bills you directly for messages on your own account, and Synchronic CRM adds nothing on top.`],
      },
    ],
    faqTitle: 'WhatsApp API pricing FAQs',
    faqs: [
      { question: 'Is the WhatsApp Business API free?', answer: 'Not completely. Meta charges for most messages your business sends. Each phone number gets 1,000 free service messages a month, and messages in a free entry point window are free.' },
      { question: 'How much does it cost to send 10,000 WhatsApp marketing messages in India?', answer: 'At Meta’s rate of ₹0.8631, 10,000 delivered marketing messages cost ₹8,631 before tax. Your software provider may add its own fee or markup.' },
      { question: 'Will WhatsApp API prices change in January 2027?', answer: 'Not for rupee accounts messaging India. Meta says there is no change to INR rates for messages to India on 1 January 2027. Rates to all other markets on the INR card will increase.' },
      { question: 'Do I have to pay Meta in rupees?', answer: 'Eligible businesses in India must move their messaging accounts to rupee billing by 31 December 2026. From 1 January 2027, Meta says it will no longer deliver messages from those customers’ accounts in other currencies.' },
    ],
    sourcesTitle: 'Sources',
    sourcesNote: 'Rates were read from Meta’s own INR rate card and pricing page on 25 December 2026. Meta can change prices on the first day of any quarter, so check before you plan a large campaign.',
    sources: [metaPricing, { label: 'WhatsApp Business: platform pricing', href: 'https://whatsappbusiness.com/products/platform-pricing/' }],
    related: [{ label: 'CRM software development in Noida', href: '/services/crm-software-development/' }, { label: 'WhatsApp CRM for clinics', href: '/solutions/clinics-crm/' }],
  },
  'custom-software-cost': {
    title: 'How much does custom software cost in India?',
    label: 'Custom software cost in India',
    answer: 'Indian software firms publish prices of about ₹1.5 lakh to ₹8 lakh for a simple internal tool, ₹2 lakh to ₹15 lakh for a custom CRM or inventory system, and ₹8 lakh to ₹40 lakh for a custom ERP. The number of user roles, integrations and special rules decides where you fall.',
    published: '2026-12-25',
    updated: '2026-12-25',
    service: 'custom-software',
    sections: [
      {
        title: 'Custom software prices by project',
        text: ['We compared the public price pages of three Indian software firms. A fourth firm starts at ₹5 lakh even for a simple application, so treat the lower figures as a starting point.'],
        table: {
          caption: 'Published custom software prices in India, checked 25 December 2026',
          head: ['Project', 'Published price', 'Published timeline', 'Example'],
          rows: [
            ['Simple internal tool', '₹1.5 lakh to ₹8 lakh', '4 to 10 weeks', 'Attendance, approvals, basic lead tracking'],
            ['Custom CRM or inventory system', '₹2 lakh to ₹15 lakh', '6 weeks to 4 months', 'Sales pipeline, stock, service requests'],
            ['Custom ERP', '₹8 lakh to ₹40 lakh', '4 to 9 months', 'Orders, purchase, production and billing together'],
            ['Mobile app added to a system', '₹1.5 lakh to ₹6 lakh extra', '6 to 10 weeks extra', 'Field sales, delivery, customer app'],
          ],
        },
      },
      {
        title: 'What makes custom software cost more?',
        list: [
          'User roles: owner, manager, staff and customer each need their own screens and permissions.',
          'Integrations: WhatsApp, payment gateways, Tally and older systems each need building and testing.',
          'Exceptions: special prices, part deliveries and approval rules often take longer than the main feature.',
          'Old data: cleaning and importing years of Excel files is real work.',
          'Offline or mobile use: field staff may need an app that works without a signal.',
        ],
      },
      {
        title: 'How to spend less without getting less',
        text: ['Build the one process that wastes the most time, use it for a month, then decide what comes next. You will find that some features on the first list are not needed.'],
        list: ['Start with one module, not the whole system', 'Use a web app first, and add a mobile app if staff ask for it', 'Keep Tally or your current accounts software, and connect to it', 'Ask for a fixed price for each phase, paid on completed milestones'],
      },
      {
        title: 'When should you not build custom software?',
        text: ['If a ready-made product does most of what you need, buy it. A monthly subscription costs far less than building your own. Custom software is worth the money when staff keep going back to Excel because no product matches how you work.', 'We compare both options for [CRM](/services/crm-software-development/) and [ERP](/services/erp-software-development/).'],
      },
      {
        title: 'What will you pay after launch?',
        text: ['Plan for hosting, message or payment charges, and someone to fix problems and make changes. Ask for these as separate lines in the quote. Also get it in writing that the source code, database and hosting account belong to you.'],
      },
    ],
    faqTitle: 'Custom software cost FAQs',
    faqs: [
      { question: 'How much does a custom CRM cost in India?', answer: 'Published prices range from about ₹2 lakh to ₹15 lakh. A small CRM with leads, follow-ups and reports sits at the lower end. Many user roles, WhatsApp, billing and links to other software push the price up.' },
      { question: 'What does Synchronic charge for custom software?', answer: 'We do not have a fixed price, because every system is different. After a 30-minute call we send a written breakdown of phases, deliverables and pricing, and you decide before any work starts.' },
      { question: 'Is a fixed price better than paying by the hour?', answer: 'A fixed price is safer when the scope is clear, because you know the total before you start. Hourly or monthly work suits a product that will keep changing. Many projects use a fixed price for the first phase.' },
      { question: 'Who owns the source code?', answer: 'It depends on your contract, so get it in writing. At Synchronic, the code, design files, database and cloud accounts are yours.' },
    ],
    sourcesTitle: 'Where these prices come from',
    sourcesNote: 'Ranges come from the public price pages of Indian software firms, read on 25 December 2026. They are asking prices, not a survey of what customers paid.',
    sources: [],
    related: [{ label: 'Custom software development', href: '/services/custom-software-development/' }, { label: 'CRM software development', href: '/services/crm-software-development/' }, { label: 'ERP software development', href: '/services/erp-software-development/' }],
  },
} as const satisfies Record<string, Guide>;

export type GuideId = keyof typeof guides;
export const guideIds = Object.keys(guides) as GuideId[];
