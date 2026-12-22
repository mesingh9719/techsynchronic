import { BUSINESS } from './business';

// Extra content for each service's own page. Keep claims factual:
// no invented clients, numbers, prices, or technology commitments.

type ServiceDetail = {
  eyebrow: string;
  h1: [string, string];
  intro: string;
  problems: { title: string; description: string }[];
  forWho: string[];
  faqs: { question: string; answer: string }[];
  caseStudy?: string;
};

export const serviceDetails: Record<string, ServiceDetail> = {
  'custom-software': {
    eyebrow: 'CUSTOM SOFTWARE DEVELOPMENT · NOIDA',
    h1: ['Custom software development', 'in Noida and Delhi NCR.'],
    intro: 'When spreadsheets, WhatsApp groups, and disconnected tools start slowing your team down, a system built around your own workflow makes everyday work simpler. We design and develop custom CRM, ERP, LMS, and automation software for businesses in Noida, Delhi NCR, and across India.',
    problems: [
      { title: 'Work lives in too many places', description: 'Customer details, orders, and tasks are spread across spreadsheets, chats, and inboxes, so nobody sees the full picture.' },
      { title: 'Repetitive manual steps', description: 'Your team re-types the same data, chases the same follow-ups, and builds the same reports by hand every week.' },
      { title: 'Off-the-shelf tools don’t fit', description: 'Ready-made software forces you to change how you work, or charges for features you never use while missing the ones you need.' },
    ],
    forWho: ['Sales teams that need a CRM with WhatsApp follow-up', 'Businesses replacing spreadsheets with one system', 'Training institutes that need an LMS', 'Companies connecting accounts, inventory, and operations'],
    faqs: [
      { question: 'What kind of custom software do you build?', answer: 'CRM systems, ERP and operations software, learning management systems, e-commerce and business management platforms, and automation that connects the tools you already use.' },
      { question: 'Should I buy ready-made software or build custom?', answer: 'If a ready-made tool fits your process, start there. Custom software makes sense when your workflow is specific, you are paying for several tools that do not talk to each other, or you need features no product offers. We will tell you honestly which fits.' },
      { question: 'Can you integrate WhatsApp, payment gateways, or our existing tools?', answer: 'Yes. We have built WhatsApp messaging, lead capture from Meta and Google Ads, and Razorpay payment links into our own CRM, Synchronic, and can connect the same kinds of integrations to your system.' },
      { question: 'How much does custom software cost?', answer: 'It depends on the features, integrations, and number of user roles. We agree the scope with you first, then give a clear estimate and a phased plan so you can launch the essentials before adding more.' },
    ],
    caseStudy: 'Synchronic is a lead management CRM we designed and built, with WhatsApp auto-replies, lead capture from ads, pipelines, and GST invoicing.',
  },
  'web-development': {
    eyebrow: 'WEB DEVELOPMENT · NOIDA',
    h1: ['Website development', 'company in Noida.'],
    intro: 'From a fast, clear business website to a customer portal or a full SaaS product, we build for the web with your customers and your team in mind. TechSynchronic develops websites and web applications for businesses in Noida, Delhi NCR, and across India.',
    problems: [
      { title: 'Your website doesn’t bring enquiries', description: 'It looks dated, loads slowly on phones, or doesn’t explain what you do clearly enough for visitors to get in touch.' },
      { title: 'Customers need to do more online', description: 'Bookings, orders, account details, or support requests still happen by phone and email when they could happen in a portal.' },
      { title: 'A product idea needs building', description: 'You have a SaaS or platform idea and need a team to take it from design to a working, launched product.' },
    ],
    forWho: ['Businesses launching or replacing a website', 'Startups building a SaaS product', 'Companies that need a customer or partner portal', 'Teams that need dashboards and admin panels'],
    faqs: [
      { question: 'How much does a website cost?', answer: `${BUSINESS.websiteOffer.text} That covers up to 5 pages, 2 rounds of changes, a floating WhatsApp button, and a contact form that sends enquiries straight to your email. Larger websites, online stores, and web applications are quoted after we agree the scope. You get the full price and any renewal costs in writing before work starts.` },
      { question: 'Do you build both websites and web applications?', answer: 'Yes. We build business websites and landing pages, and also custom web applications such as customer portals, dashboards, admin panels, and SaaS products.' },
      { question: 'Will my website work well on mobile and in Google search?', answer: 'Every site we build is responsive, and we set up the technical basics search engines need, such as page titles, descriptions, a sitemap, and pages that load as real HTML.' },
      { question: 'Can I update the website content myself?', answer: 'Yes. Where you need to edit content regularly, we can include a content management system so your team can update pages without a developer.' },
      { question: 'Do you build SaaS products?', answer: 'Yes. Our own product, Synchronic, is a SaaS CRM with subscription plans, team accounts, a payments wallet, and an API, and we can take your product through the same journey.' },
    ],
    caseStudy: 'Synchronic is a SaaS web application we designed and built, with team accounts, subscription plans, reports, and a mobile web app.',
  },
  'ui-ux-design': {
    eyebrow: 'UI/UX DESIGN · NOIDA',
    h1: ['UI/UX design that makes', 'complex things simple.'],
    intro: 'Good design helps people find what they need and take the next step with confidence. We work through user journeys, structure, and interaction details before building a consistent visual system for your website or product.',
    problems: [
      { title: 'Visitors leave without acting', description: 'People can’t quickly tell what you offer or how to get in touch, so they leave before enquiring.' },
      { title: 'Users struggle with your product', description: 'Screens are cluttered, tasks take too many steps, and support spends time explaining how things work.' },
      { title: 'An idea needs shaping before code', description: 'You want to test the flow and look of a product with real screens before investing in development.' },
    ],
    forWho: ['Businesses redesigning a dated website', 'Product teams improving an existing app', 'Founders who need prototypes before development', 'Teams that need a consistent design system'],
    faqs: [
      { question: 'What does your UI/UX design process include?', answer: 'Understanding your users and goals, mapping user journeys, wireframes, clickable prototypes, and final responsive designs for desktop and mobile, ready for development.' },
      { question: 'Can you redesign our existing website?', answer: 'Yes. We review what works and what doesn’t, restructure content around what visitors need, and modernise the design, keeping your search visibility in mind.' },
      { question: 'Do you also develop the designs you create?', answer: 'Yes. Because we design and develop, the designs are built as intended. We can also hand designs over to your own developers.' },
    ],
    caseStudy: 'For Synchronic we designed a CRM for salespeople on the move, with a one-tap daily follow-up list that works on small screens first.',
  },
  'mobile-apps': {
    eyebrow: 'MOBILE APP DEVELOPMENT · NOIDA',
    h1: ['Android and iOS apps', 'with the backend to match.'],
    intro: 'Put your business in your customers’ hands, or give your field team the tools they need away from a desk. We design and build Android, iOS, and cross-platform apps, plus the backend and APIs that connect them to the rest of your business.',
    problems: [
      { title: 'Customers expect an app', description: 'Your customers want to book, order, track, or get support from their phone without calling you.' },
      { title: 'Your team works in the field', description: 'Sales, delivery, or service staff need to update records and see tasks on the move, not at the end of the day.' },
      { title: 'An app needs to talk to your systems', description: 'A mobile app is only useful if it connects reliably to your CRM, ERP, payments, and data.' },
    ],
    forWho: ['Businesses launching a customer app', 'Companies with sales or service teams in the field', 'Startups building a mobile-first product', 'Teams that need an app connected to existing systems'],
    faqs: [
      { question: 'Do you build native or cross-platform apps?', answer: 'Both. Cross-platform apps let one codebase serve Android and iOS, which often suits a first release. Native development makes sense when you need deep device features or platform-specific performance. We recommend what fits your app.' },
      { question: 'Do you build the backend and APIs too?', answer: 'Yes. We build the server, database, admin panel, and APIs your app needs, and connect them to your existing business systems.' },
      { question: 'Will you help publish the app to the Play Store and App Store?', answer: 'Yes. We help prepare store listings and handle the submission process, and we support the app after launch.' },
    ],
  },
};
