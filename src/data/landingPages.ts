import type { FaqItem } from './faqs';

// Pages for one specific service each. Keep claims factual: no invented clients, results or prices.
// Do not add near-identical pages per city: Google treats those as doorway pages.

export type LandingPageData = {
  h1: [string, string];
  intro: string;
  formService: 'custom-software' | 'web-development';
  serviceType: string;
  includesTitle: string;
  includesSummary: string;
  includes: { title: string; description: string }[];
  compareTitle: string;
  compareSummary: string;
  compareHeads: [string, string, string];
  compareRows: [string, string, string][];
  startTitle: string;
  startSummary: string;
  start: string[];
  faqs: FaqItem[];
  related: { label: string; href: string }[];
};

export const landingPages = {
  ecommerce: {
    h1: ['E-commerce website', 'development in Noida.'],
    intro: 'Synchronic builds online stores for businesses in Noida, Delhi NCR, and across India: a clear catalogue, a short checkout, online payments, and an order system your staff can run every day.',
    formService: 'web-development',
    serviceType: 'E-commerce website development',
    includesTitle: 'What does an e-commerce website need?',
    includesSummary: 'A working online store needs six parts: a catalogue, a checkout, payments, order management, delivery rules, and customer messages. We scope each one with you, so you only pay for what your store will use.',
    includes: [
      { title: 'Catalogue and search', description: 'Categories, sizes and colours, stock status, filters, and product pages that load quickly on a phone.' },
      { title: 'Cart and checkout', description: 'A short checkout with coupons, delivery charges, and guest orders, so buyers are not forced to create an account.' },
      { title: 'Payments', description: 'UPI, cards, and net banking through a gateway such as Razorpay, with cash on delivery if you offer it.' },
      { title: 'Orders and stock', description: 'One screen for new orders, packing, dispatch, returns, and stock, with separate access for each staff role.' },
      { title: 'GST invoices', description: 'Tax invoices created from the order, with your GSTIN, HSN codes, and invoice number series.' },
      { title: 'WhatsApp and email updates', description: 'Order confirmation and dispatch messages, plus a WhatsApp button for questions before buying.' },
    ],
    compareTitle: 'Should you use Shopify or build a custom store?',
    compareSummary: 'If you sell a normal catalogue at fixed prices, a ready-made platform is usually the cheaper start. A custom store makes sense when your pricing, ordering, or stock process does not fit one.',
    compareHeads: ['Question', 'Ready-made platform', 'Custom store'],
    compareRows: [
      ['Best for', 'Standard catalogue and fixed prices', 'Dealer pricing, made-to-order items, or unusual delivery rules'],
      ['Ongoing cost', 'Platform subscription, plus paid apps', 'Hosting and support, with no platform subscription'],
      ['Changes', 'Limited to what the platform and its apps allow', 'Built around your process'],
      ['Ownership', 'The store runs on the platform’s system', 'You own the code, database, and hosting account'],
    ],
    startTitle: 'What to prepare before you ask for a quote',
    startSummary: 'These details let us give you a clear price instead of a rough guess.',
    start: ['Roughly how many products you sell, and how many have sizes or colours', 'Where you deliver, and who handles delivery', 'How you want to be paid, including cash on delivery', 'Whether stock is also sold from a shop or another marketplace', 'Two or three online stores you like'],
    faqs: [
      { question: 'How much does an e-commerce website cost in Noida?', answer: 'It depends on the number of products, payment and delivery rules, and whether stock must sync with another system. We agree the scope first and give you a written price before work starts. Our ₹4,500 brand website package does not include an online store.' },
      { question: 'Can you add Razorpay, UPI, and cash on delivery?', answer: 'Yes. We have already built Razorpay payment links into our own product, Synchronic CRM. A store can take UPI, cards, and net banking through a payment gateway, and offer cash on delivery with limits you choose. The gateway charges its own fees.' },
      { question: 'Can my staff add products without a developer?', answer: 'Yes. The store includes an admin area where your staff can add products, change prices and stock, and update orders.' },
      { question: 'Will I own the website?', answer: 'Yes. The code, design files, domain, hosting account, and customer data are in your name.' },
      { question: 'Do you work with businesses in Delhi and Greater Noida?', answer: 'Yes. We are based in Sector 63, Noida and work with businesses across Delhi NCR and the rest of India by call, WhatsApp, and weekly demos.' },
    ],
    related: [{ label: 'Website development', href: '/services/web-development/' }, { label: 'Website cost in India', href: '/guides/website-cost-india/' }],
  },
  crm: {
    h1: ['CRM software development', 'in Noida.'],
    intro: 'Synchronic builds custom CRM software for sales teams in Noida, Delhi NCR, and across India. We also built and run our own product, Synchronic CRM, so we know how a sales team uses one every day.',
    formService: 'custom-software',
    serviceType: 'CRM software development',
    includesTitle: 'What can a custom CRM do for your team?',
    includesSummary: 'A CRM keeps every enquiry, its owner, and the next step in one place. These are the parts most sales teams ask for. You can start with two or three and add the rest later.',
    includes: [
      { title: 'Leads from every source', description: 'Enquiries from Meta and Google ads, your website, and Excel files arrive in one list, with duplicates checked.' },
      { title: 'WhatsApp replies', description: 'An approved WhatsApp message goes out as soon as an enquiry arrives, and the whole team answers from one inbox.' },
      { title: 'Follow-up lists', description: 'Each salesperson sees whom to call today, so no enquiry waits because someone forgot.' },
      { title: 'Your own sales stages', description: 'Stages, fields, and approval steps named the way your team already works.' },
      { title: 'Quotes and GST invoices', description: 'Create a quote from the deal, turn it into an invoice, and send a payment link.' },
      { title: 'Reports and permissions', description: 'See which source brings sales and who is falling behind. Staff see only what their role needs.' },
    ],
    compareTitle: 'Should you buy a CRM or build your own?',
    compareSummary: 'Buy a ready-made CRM if your sales process is a normal one: enquiry, follow-up, quote, sale. Build your own when the CRM must follow rules or connect to systems that no product supports.',
    compareHeads: ['Question', 'Ready-made CRM', 'Custom CRM'],
    compareRows: [
      ['Best for', 'Standard sales follow-up', 'Your own approvals, pricing, or stock rules'],
      ['Time to start', 'The same day', 'Weeks or months, starting with one module'],
      ['Cost', 'A monthly plan', 'A project price, then hosting and support'],
      ['Changes', 'Settings the product offers', 'Anything your process needs'],
      ['Ownership', 'You rent the software', 'You own the code and database'],
    ],
    startTitle: 'What to have ready for the first call',
    startSummary: 'You do not need a written specification. These answers are enough for us to suggest a scope and a price.',
    start: ['Where your enquiries come from today', 'How many people will use the CRM, and in which roles', 'The steps from first enquiry to payment', 'The software it must connect to, such as Tally or your website', 'What goes wrong most often now'],
    faqs: [
      { question: 'How much does CRM software development cost?', answer: 'Indian firms publish prices from about ₹2 lakh to ₹15 lakh for a custom CRM or inventory system. Ours depends on the user roles, integrations, and reports you need. We agree the scope first and send a written price before work starts.' },
      { question: 'Do you have a ready-made CRM too?', answer: 'Yes. Synchronic CRM is our own product for small sales teams that sell on WhatsApp. It has a free plan, and paid plans start with a 14-day trial, no card needed. If it fits, you do not need a custom build, and we will tell you so.' },
      { question: 'Can you connect the CRM to WhatsApp?', answer: 'Yes, through the official WhatsApp Business API. We have already built automatic replies and a shared team inbox in Synchronic CRM. Meta charges for messages separately.' },
      { question: 'Can you move our data from Excel or another CRM?', answer: 'Yes, if you can export it to Excel or CSV. We check it with you for duplicates and missing details before importing.' },
      { question: 'Do you work with companies outside Noida?', answer: 'Yes. We are in Sector 63, Noida and work with businesses across Delhi NCR and India by call, WhatsApp, and weekly demos.' },
    ],
    related: [{ label: 'WhatsApp CRM for clinics', href: '/solutions/clinics-crm/' }, { label: 'Custom software cost in India', href: '/guides/custom-software-development-cost-india/' }, { label: 'WhatsApp API pricing', href: '/guides/whatsapp-business-api-pricing-india/' }],
  },
  erp: {
    h1: ['Custom ERP software', 'development in Noida.'],
    intro: 'Synchronic builds custom ERP software for small and mid-sized businesses in Noida and Delhi NCR that have outgrown Excel, paper registers, and WhatsApp groups. Orders, stock, purchases, and invoices move into one system.',
    formService: 'custom-software',
    serviceType: 'Custom ERP software development',
    includesTitle: 'What can a custom ERP manage?',
    includesSummary: 'A custom ERP joins the departments that now pass work around by phone and spreadsheet. Most businesses start with one or two of these modules and add the rest later.',
    includes: [
      { title: 'Sales orders', description: 'Quotations, orders, dispatch status, and customer history, so anyone can answer “where is my order?”' },
      { title: 'Stock and warehouse', description: 'Stock by location, low-stock alerts, transfers, and a record of who changed what.' },
      { title: 'Purchase and suppliers', description: 'Purchase orders, goods received, supplier rates, and pending deliveries.' },
      { title: 'Production and job work', description: 'Job cards, material used, stages, and work sent to outside vendors.' },
      { title: 'GST billing', description: 'GST invoices, credit notes, and payment follow-up, with exports your accountant can use.' },
      { title: 'Approvals and reports', description: 'Role-based access, approval steps, and daily reports for owners without calling every department.' },
    ],
    compareTitle: 'Should you buy a ready-made ERP or build your own?',
    compareSummary: 'Choose ready-made software when your process is standard. Build your own when staff keep going back to Excel because the software does not match how the work is really done.',
    compareHeads: ['Question', 'Ready-made ERP', 'Custom ERP'],
    compareRows: [
      ['Best for', 'Standard accounting, stock, and billing', 'Your own production, pricing, or approval process'],
      ['Time to start', 'Faster, because the software already exists', 'Longer, but one module can go live first'],
      ['Cost', 'Usually charged per user or per year', 'Agreed project price, then hosting and support'],
      ['Changes', 'You adapt to the software', 'The software adapts to your process'],
    ],
    startTitle: 'How to start without stopping your business',
    startSummary: 'Replacing everything in one go is risky. We suggest going one step at a time.',
    start: ['Pick the one process that wastes the most time', 'Map how it works today, including the exceptions', 'Build and test that module with the staff who will use it', 'Import your existing Excel data and run both systems side by side', 'Add the next module once the first is used daily'],
    faqs: [
      { question: 'How much does custom ERP software cost?', answer: 'It depends on the number of modules, users, and connections to other systems. We scope the first module with you and give a written price for it before work starts, so you do not have to commit to the whole ERP at once.' },
      { question: 'Can you import our existing Excel data?', answer: 'Yes. Customers, items, opening stock, and suppliers can be imported from Excel or CSV files. We check the data with you first, because duplicates and missing codes are common.' },
      { question: 'Can the ERP work with Tally?', answer: 'Often, yes. The usual approach is to export invoices and vouchers in a format your accountant can import into Tally. We confirm what your version supports before we quote.' },
      { question: 'Have you built business software before?', answer: 'Yes. We designed, built, and run Synchronic CRM, which has GST invoices, user roles, an audit log, reports, and Razorpay payment links. You can read the case study or try it yourself.' },
      { question: 'Do you visit businesses in Noida and Delhi?', answer: 'We are based in Sector 63, Noida, so a meeting in Noida or Delhi NCR can be arranged when seeing the work in person helps. Regular updates happen by call, WhatsApp, and weekly demos.' },
    ],
    related: [{ label: 'Custom software development', href: '/services/custom-software-development/' }, { label: 'CRM software development', href: '/services/crm-software-development/' }, { label: 'Custom software cost in India', href: '/guides/custom-software-development-cost-india/' }],
  },
} as const satisfies Record<string, LandingPageData>;

export type LandingId = keyof typeof landingPages;
