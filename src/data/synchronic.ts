import { BarChart3, Inbox, ListChecks, MessageCircle, ReceiptText, Target } from 'lucide-react';
import { BUSINESS } from './business';

// Everything here describes Synchronic CRM as it is live at thesynchronic.tech.
// Keep it factual: no invented clients, metrics, or prices.

export const synchronicFacts = [
  { label: 'Product', value: 'Synchronic CRM, for lead management' },
  { label: 'Built for', value: 'Small sales teams that run ads and sell on WhatsApp' },
  { label: 'Our role', value: 'Product strategy, UI/UX, web app, integrations, launch' },
  { label: 'Live at', value: 'thesynchronic.tech' },
] as const;

export const synchronicChallenges = [
  { title: 'Leads went cold before anyone replied', description: 'An enquiry from a Facebook, Instagram, or Google ad is most interested in the first few minutes. Teams replying hours later were paying for leads they never really spoke to.' },
  { title: 'Leads lived in too many places', description: 'Ad platforms, website forms, spreadsheets, and personal WhatsApp chats each held part of the picture. Duplicates slipped in, and nobody could see the whole pipeline.' },
  { title: 'No clear owner, no clear next step', description: 'Without assignment and follow-up reminders, leads were either contacted twice or not at all, and managers had no way to tell which.' },
] as const;

export const synchronicModules = [
  { icon: Target, title: 'Lead capture from every source', description: 'Meta and Instagram lead ads, Google Ads lead forms, website forms, and CSV or Excel imports land in one list, with duplicate checks.' },
  { icon: MessageCircle, title: 'Automatic WhatsApp replies', description: 'New leads get an approved WhatsApp template reply straight away, are assigned to an owner by round robin, and create a call task.' },
  { icon: Inbox, title: 'Shared team inbox', description: 'WhatsApp conversations and Instagram DMs in one inbox, filtered to “Mine” or “Unassigned” so nothing waits without an owner.' },
  { icon: ListChecks, title: '“My day” follow-ups', description: 'Each salesperson opens a daily list with one-tap Call and Chat buttons, on desktop and as a mobile web app.' },
  { icon: BarChart3, title: 'Pipeline and reports', description: 'Deal stages, values, and probabilities, lost reasons, cost per lead by source, first-response times, exports, and a weekly email.' },
  { icon: ReceiptText, title: 'Quotes, invoices, and payments', description: 'GST invoices and quotes with Razorpay payment links, plus team permissions, two-step sign-in, an audit log, and an API with webhooks.' },
] as const;

export const synchronicApproach = [
  { number: '01', title: 'Follow the lead, not the feature list', description: 'We mapped the path a single enquiry takes — from ad click to first reply, follow-up, quote, and payment — and designed the product around shortening each step.' },
  { number: '02', title: 'Speed of first reply comes first', description: 'Instant WhatsApp replies and automatic assignment were built before anything else, because a fast first response is what turns paid traffic into conversations.' },
  { number: '03', title: 'Designed for the salesperson’s phone', description: 'Sales teams work on the move, so the daily follow-up list, inbox, and call buttons were designed for small screens first and work as a mobile web app.' },
  { number: '04', title: 'Built to be trusted with customer data', description: 'Role-based permissions, two-step sign-in, an audit log, and data stored in India, so growing teams can hand the system to more people with confidence.' },
] as const;

export const synchronicIndustries = [
  { title: 'Real estate', description: 'Track every buyer from enquiry to site visit and negotiation.', stages: 'Contacted → Site visit → Negotiation' },
  { title: 'Education and coaching', description: 'Reply to course enquiries quickly and follow up on counselling calls.', stages: null },
  { title: 'Clinics and healthcare', description: 'Turn appointment enquiries into booked visits without missed calls.', stages: null },
  { title: 'Manufacturing and B2B', description: 'Manage longer deals with quotes, values, and stage probabilities.', stages: null },
  { title: 'Marketing agencies', description: 'Capture campaign leads for clients and report on cost per lead.', stages: null },
] as const;

export const synchronicIntegrations = ['Meta lead ads', 'Instagram', 'Google Ads lead forms', 'WhatsApp Business', 'Razorpay', 'CSV & Excel', 'Webhooks & API'] as const;

export const synchronicFaqs = [
  { question: 'Can Synchronic build a custom CRM for my business?', answer: 'Yes. Synchronic CRM shows the kind of CRM work we do: lead capture, pipelines, automation, team permissions, and reporting. For a custom build we start from your sales process and build only what your team needs.' },
  { question: 'Can you integrate WhatsApp into our existing software?', answer: 'Yes. We have built WhatsApp template replies, a shared WhatsApp inbox, and automated follow-up workflows, and we can connect the same features to your website, CRM, or internal tools.' },
  { question: 'Should I use Synchronic CRM or build a custom CRM?', answer: `If you are a small sales team that needs WhatsApp follow-up and lead management now, start with Synchronic CRM. Its paid plans begin with a ${BUSINESS.synchronicTrial.answerText}. If your process needs custom workflows, ERP links, or features no ready-made tool offers, a custom build is the better fit.` },
  { question: 'How much does a custom CRM or SaaS product cost?', answer: 'It depends on the features, integrations, and number of user roles. We agree the scope with you first, then give a clear estimate and a phased plan, so you can launch the essentials before adding more.' },
  { question: 'Do you build SaaS products from scratch?', answer: 'Yes. Synchronic CRM is a full SaaS product with subscription plans, a payments wallet, multi-user teams, and an API. We can take your product from idea and design through development, launch, and ongoing improvement.' },
] as const;

export const synchronicComparisonRows = [
  {
    criterion: 'Cost model',
    synchronic: `SaaS subscription plans starting with a ${BUSINESS.synchronicTrial.answerText}.`,
    customCrm: 'Scoped project estimate agreed upfront based on features, integrations, and user roles.',
  },
  {
    criterion: 'Time to start',
    synchronic: 'Start immediately with ready-made lead capture, WhatsApp inbox, and pipeline presets.',
    customCrm: 'Begins with discovery, workflow scoping, UI/UX design, and phased engineering.',
  },
  {
    criterion: 'Customization',
    synchronic: 'Configurable stages, templates, team roles, and API/webhooks within the Synchronic CRM platform.',
    customCrm: 'Built specifically around your internal workflows, approvals, ERP links, and custom reporting.',
  },
  {
    criterion: 'Ownership',
    synchronic: 'Hosted and maintained SaaS product operated by Synchronic at thesynchronic.tech.',
    customCrm: '100% ownership of source code, design files, cloud accounts, and database in your name.',
  },
  {
    criterion: 'Best for',
    synchronic: 'Small sales teams running Meta or Google ads that need fast WhatsApp follow-up now.',
    customCrm: 'Growing businesses replacing disconnected tools or requiring custom ERP, LMS, or portal workflows.',
  },
] as const;
