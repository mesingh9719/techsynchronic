import { CalendarCheck2, Inbox, Mic, ShieldCheck, Target, Users } from 'lucide-react';
import { BUSINESS } from './business';
import type { FaqItem } from './faqs';

// Grounded clinic & healthcare CRM capabilities based on Synchronic CRM + custom build capabilities.
// Any roadmap item not yet live in Synchronic CRM MUST carry comingSoon: true.

export const clinicWorkflowFeatures = [
  {
    icon: Target,
    title: 'Meta & Google Ads patient lead capture',
    description:
      'Automatically capture patient enquiries from Facebook, Instagram lead ads, Google Ads lead forms, and clinic website forms into one organized list with duplicate checks.',
    comingSoon: false,
  },
  {
    icon: CalendarCheck2,
    title: 'Instant WhatsApp appointment follow-ups',
    description:
      'Send approved WhatsApp template replies the moment a patient submits an enquiry, share clinic location or consultation details, and trigger a front-desk follow-up task.',
    comingSoon: false,
  },
  {
    icon: Inbox,
    title: 'Shared reception & counsellor inbox',
    description:
      'Manage WhatsApp conversations and Instagram DMs in one shared inbox filtered by Mine or Unassigned, so no patient message waits unanswered across personal phones.',
    comingSoon: false,
  },
  {
    icon: Users,
    title: 'Patient enquiry pipeline & daily task list',
    description:
      'Track enquiries across stages from initial contact to booked visit and consultation, with round-robin assignment and a mobile-friendly “My day” follow-up list.',
    comingSoon: false,
  },
  {
    icon: ShieldCheck,
    title: 'Role-based access, audit logs & billing links',
    description:
      'Control staff permissions with two-step sign-in, track every lead update in an audit log, store data in India, and generate quotes, GST invoices, and Razorpay payment links.',
    comingSoon: false,
  },
  {
    icon: Mic,
    title: 'Call recording & telephony logs',
    description:
      'Attach recorded clinic follow-up calls and telephony history directly to each patient enquiry timeline for front-desk quality review.',
    comingSoon: true,
  },
] as const;

export const clinicComparisonRows = [
  {
    aspect: 'Starting point',
    readyMade: `Start with Synchronic CRM (${BUSINESS.synchronicTrial.answerText}) at thesynchronic.tech.`,
    customBuild: 'Custom clinic CRM or patient portal scoped around your exact reception and doctor workflows.',
  },
  {
    aspect: 'Lead & WhatsApp flow',
    readyMade: 'Meta/Google Ads capture, instant WhatsApp template replies, shared inbox, and round-robin assignment.',
    customBuild: 'All WhatsApp and ad integrations plus custom appointment slots, multi-branch routing, or EMR/HMS links.',
  },
  {
    aspect: 'Data & permissions',
    readyMade: 'Role-based team access, two-step sign-in, audit log, and data stored in India.',
    customBuild: '100% ownership of source code, database, and cloud account hosted in your clinic’s name.',
  },
] as const;

export const clinicsCrmFaqs: readonly FaqItem[] = [
  {
    question: 'How can a clinic use WhatsApp CRM for appointment enquiries?',
    answer:
      'When a prospective patient submits a Facebook, Instagram, Google Ads, or website form, the CRM captures the enquiry automatically, sends an instant approved WhatsApp template reply, assigns a front-desk coordinator, and schedules a follow-up task so enquiries turn into booked visits.',
  },
  {
    question: 'Can multiple receptionists or counsellors share one WhatsApp inbox?',
    answer:
      'Yes. Instead of answering patients on personal phones, your team works inside a shared WhatsApp Business inbox with Mine and Unassigned views, round-robin lead routing, and role-based permissions.',
  },
  {
    question: 'Is call recording included in the clinic CRM?',
    answer:
      'One-tap calling and call follow-up tasks are available today in Synchronic CRM, while integrated call recording and telephony logs are marked as coming soon. If your clinic requires custom telephony integration now, we can scope it in a custom CRM build.',
  },
  {
    question: 'Should our clinic start with Synchronic CRM or commission a custom CRM?',
    answer: `Small clinics and multi-specialist practices that want fast WhatsApp lead follow-up right away can start on Synchronic CRM with a ${BUSINESS.synchronicTrial.answerText}. Clinics needing custom multi-branch workflows, patient portals, or existing system integrations can commission a custom build.`,
  },
  {
    question: 'Can you build a custom healthcare web or mobile portal alongside the CRM?',
    answer:
      'Yes. Synchronic designs and develops custom web portals, booking flows, admin dashboards, and Android/iOS apps connected to your CRM via APIs and webhooks.',
  },
];
