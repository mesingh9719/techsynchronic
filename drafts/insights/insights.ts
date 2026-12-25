export type InsightOutline = {
  slug: string;
  pageId: 'insight-meta-whatsapp' | 'insight-custom-vs-off-the-shelf-crm';
  path: string;
  title: string;
  category: string;
  summary: string;
  datePublished: string;
  dateModified: string;
  noindex: true;
  sections: {
    heading: string;
    todoNote: string;
  }[];
};

// Draft article shells (marked noindex until the owner fills in verified body copy).
// TODO(owner): Replace each section's todoNote with verified technical body copy and remove `noindex: true` from src/lib/pages.ts and here when ready to publish.

export const insightArticles: readonly InsightOutline[] = [
  {
    slug: 'meta-lead-ads-to-whatsapp-crm',
    pageId: 'insight-meta-whatsapp',
    path: '/insights/meta-lead-ads-to-whatsapp-crm/',
    title: 'How to send Meta Lead Ads straight to WhatsApp with a CRM',
    category: 'CRM & WHATSAPP AUTOMATION · DRAFT OUTLINE',
    summary:
      'Structured outline for guiding small sales teams on connecting Facebook and Instagram Lead Ads to a CRM for instant WhatsApp Business API replies and lead assignment.',
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    noindex: true,
    sections: [
      {
        heading: 'Why speed of first reply matters for Meta Lead Ads',
        todoNote: 'TODO(owner): Add real observations from sales teams (no fabricated conversion percentages unless measured and verified).',
      },
      {
        heading: 'Prerequisites: Meta Business Manager, Lead Form permissions & WhatsApp Business API',
        todoNote: 'TODO(owner): Document exact Meta webhook / Leadgen permissions and approved WhatsApp template requirements.',
      },
      {
        heading: 'Architecture: Webhook capture, deduplication, round-robin assignment & template triggers',
        todoNote: 'TODO(owner): Explain how your CRM webhook receives leadgen events, prevents duplicates, assigns an owner, and sends the WhatsApp template.',
      },
      {
        heading: 'Using a shared WhatsApp inbox and daily follow-up list after the auto-reply',
        todoNote: 'TODO(owner): Walk through handling replies in a shared inbox vs. personal phones, linking to /case-studies/synchronic-whatsapp-crm/.',
      },
    ],
  },
  {
    slug: 'custom-crm-vs-off-the-shelf-crm-india',
    pageId: 'insight-custom-vs-off-the-shelf-crm',
    path: '/insights/custom-crm-vs-off-the-shelf-crm-india/',
    title: 'Custom CRM vs off-the-shelf CRM for small businesses in India',
    category: 'SOFTWARE STRATEGY · DRAFT OUTLINE',
    summary:
      'Structured outline comparing ready-made SaaS CRMs against custom CRM development for Indian businesses evaluating workflows, integrations, ownership, and scaling.',
    datePublished: '2026-12-10',
    dateModified: '2026-12-10',
    noindex: true,
    sections: [
      {
        heading: 'When an off-the-shelf SaaS CRM is the better choice',
        todoNote: 'TODO(owner): Describe standard sales pipelines where ready-made SaaS tools (like Synchronic CRM for WhatsApp-first teams) are faster and more economical.',
      },
      {
        heading: 'Signs your business has outgrown spreadsheets and generic CRMs',
        todoNote: 'TODO(owner): Detail real workflow triggers (custom approvals, ERP/inventory sync, GST billing logic, multi-department portals).',
      },
      {
        heading: 'Comparing ownership, integrations, and phased rollout',
        todoNote: 'TODO(owner): Include a verified comparison covering code/data ownership, API flexibility, and phased MVP launch vs. subscription seats.',
      },
      {
        heading: 'How to scope a custom CRM before writing code',
        todoNote: 'TODO(owner): Outline your discovery-first checklist and link to /services/custom-software-development/.',
      },
    ],
  },
];
