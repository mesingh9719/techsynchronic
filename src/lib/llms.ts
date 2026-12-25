import { ADDRESS_LINES, BUSINESS } from '../data/business';
import { clinicComparisonRows, clinicWorkflowFeatures, clinicsCrmFaqs } from '../data/clinicsCrm';
import { engagementComparisonRows, homeFaqs, servicesFaqs } from '../data/faqs';
import { guideIds, guides, type Guide } from '../data/guides';
import { landingPages } from '../data/landingPages';
import { serviceDetails } from '../data/serviceDetails';
import { services } from '../data/services';
import { deliveryCommitments, engagementModels, projectSolutions } from '../data/solutions';
import {
  synchronicApproach,
  synchronicChallenges,
  synchronicComparisonRows,
  synchronicFacts,
  synchronicFaqs,
  synchronicIndustries,
  synchronicIntegrations,
  synchronicModules,
} from '../data/synchronic';
import { formatDate, guidePath, pages, servicePath } from './pages';

export function buildLlmsTxt(): string {
  const url = (path: string) => `${BUSINESS.siteUrl}${path}`;

  // TODO(owner): Add confirmed Restaurant POS product name & URL once finalized in src/data/business.ts.
  // TODO(owner): Add verified social/directory URLs from BUSINESS.sameAs once populated.

  return [
    `# ${BUSINESS.brand}`,
    '',
    `> ${BUSINESS.brand} (${BUSINESS.legalName}) is a software design and engineering studio based at ${ADDRESS_LINES.join(', ')}. We design and build custom business software (CRM, ERP, LMS, automation), websites, SaaS web applications, UI/UX design systems, and Android/iOS mobile apps for businesses across Noida, Delhi NCR, India, and worldwide remote clients.`,
    '',
    '## Core Services',
    ...services.map(
      service =>
        `- [${service.name}](${url(servicePath(service.id))}): ${service.description} Stack: ${service.stack.join(', ')}.`,
    ),
    '',
    '## Engagement Models',
    ...engagementModels.map(
      model => `- **${model.title}** (${model.bestFor}): ${model.description}`,
    ),
    '',
    '## Products & Industry Solutions',
    `- [Synchronic CRM](${BUSINESS.synchronicUrl}) ([Case Study](${url(pages.synchronic.path)})): SaaS lead management CRM built by ${BUSINESS.brand} with Meta/Google Ads lead capture, instant WhatsApp template replies, shared team inbox, pipelines, GST invoices, and Razorpay links (${BUSINESS.synchronicTrial.answerText}).`,
    `- [Clinic & Healthcare WhatsApp CRM](${url(pages['solutions-clinics-crm'].path)}): Patient enquiry capture, WhatsApp appointment follow-up, shared reception inbox, and follow-up pipelines for clinics (call recording & telephony logs marked coming soon).`,
    '- Restaurant POS with table QR menu: Point-of-sale and table QR menu capability (public product name and URL pending confirmation).',
    '',
    '## Specific Services',
    `- [E-commerce website development](${url(pages['landing-ecommerce'].path)}): ${pages['landing-ecommerce'].description}`,
    `- [CRM software development](${url(pages['landing-crm'].path)}): ${pages['landing-crm'].description}`,
    `- [Custom ERP software development](${url(pages['landing-erp'].path)}): ${pages['landing-erp'].description}`,
    `- Pricing: ${BUSINESS.websiteOffer.text}`,
    '',
    '## Price Guides',
    ...guideIds.map(id => `- [${guides[id].title}](${url(guidePath(id))}): ${guides[id].answer}`),
    '',
    '## Key Pages',
    `- [Home](${url(pages.home.path)})`,
    `- [Services Overview](${url(pages.services.path)})`,
    `- [About ${BUSINESS.brand}](${url(pages.about.path)})`,
    `- [Privacy Policy](${url(pages.privacy.path)})`,
    `- [Contact & Project Inquiry](${url(pages.contact.path)})`,
    `- [Full Markdown Reference (llms-full.txt)](${url('/llms-full.txt')})`,
    '',
    '## Contact & Ownership Guarantees',
    `- Address: ${ADDRESS_LINES.join(', ')}`,
    `- Phone / WhatsApp: ${BUSINESS.phone} (${BUSINESS.whatsappUrl})`,
    `- Email: ${BUSINESS.infoEmail} (sales), ${BUSINESS.contactEmail} (support)`,
    '- Delivery guarantees: 100% source code, design, cloud, and database ownership; weekly working staging demos; direct access to the builder; reply within 1 business day.',
    '',
  ].join('\n');
}

export function buildLlmsFullTxt(): string {
  const url = (path: string) => `${BUSINESS.siteUrl}${path}`;
  const lines: string[] = [
    `# ${BUSINESS.brand} — Full Site Reference`,
    '',
    `Legal entity: ${BUSINESS.legalName}`,
    `Website: ${BUSINESS.siteUrl}/`,
    `Address: ${ADDRESS_LINES.join(', ')}`,
    `Areas served: ${BUSINESS.areasServed.join(', ')}`,
    `Phone / WhatsApp: ${BUSINESS.phone} (${BUSINESS.whatsappUrl})`,
    `Email: ${BUSINESS.infoEmail}, ${BUSINESS.contactEmail}`,
    '',
    '## Delivery Commitments',
    ...deliveryCommitments.map(item => `- **${item.title}**: ${item.description}`),
    '',
    '## Project Solutions',
    ...projectSolutions.map(
      sol => `- **${sol.title}** (${sol.tag}): ${sol.description} Deliverables: ${sol.deliverables.join('; ')}.`,
    ),
    '',
    '## Engagement Models Comparison',
    '| Engagement Model | Best For | How Scope Works | Billing Approach | What You Get |',
    '|---|---|---|---|---|',
    ...engagementComparisonRows.map(
      row => `| ${row.model} | ${row.bestFor} | ${row.scope} | ${row.billing} | ${row.deliverables} |`,
    ),
    '',
  ];

  for (const service of services) {
    const detail = serviceDetails[service.id];
    lines.push(
      `## Service: ${service.name} (${url(servicePath(service.id))})`,
      '',
      detail.intro,
      '',
      `Stack: ${service.stack.join(', ')}`,
      '',
      '### Problems We Solve',
      ...detail.problems.map(p => `- **${p.title}**: ${p.description}`),
      '',
      '### Offerings',
      ...service.offerings.map(o => `- ${o}`),
      '',
      '### Who We Work With',
      ...detail.forWho.map(w => `- ${w}`),
      '',
      `### ${service.name} FAQs`,
      ...detail.faqs.flatMap(f => [`**Q: ${f.question}**`, f.answer, '']),
    );
  }

  lines.push(
    `## Industry Solution: Clinic & Healthcare WhatsApp CRM (${url(pages['solutions-clinics-crm'].path)})`,
    '',
    'Manage patient appointment enquiries with WhatsApp auto-replies, Meta and Google Ads lead capture, a shared reception inbox, and structured follow-up pipelines.',
    '',
    '### Capabilities',
    ...clinicWorkflowFeatures.map(
      f => `- **${f.title}**${f.comingSoon ? ' (Coming soon)' : ''}: ${f.description}`,
    ),
    '',
    '### Synchronic CRM vs. Custom Clinic CRM',
    '| Aspect | Ready-Made Synchronic CRM | Custom Clinic CRM Build |',
    '|---|---|---|',
    ...clinicComparisonRows.map(r => `| ${r.aspect} | ${r.readyMade} | ${r.customBuild} |`),
    '',
    '### Clinic CRM FAQs',
    ...clinicsCrmFaqs.flatMap(f => [`**Q: ${f.question}**`, f.answer, '']),
    `## Case Study: Synchronic CRM (${url(pages.synchronic.path)})`,
    '',
    ...synchronicFacts.map(f => `- **${f.label}**: ${f.value}`),
    '',
    '### Challenges Solved',
    ...synchronicChallenges.map(c => `- **${c.title}**: ${c.description}`),
    '',
    '### Modules Built',
    ...synchronicModules.map(m => `- **${m.title}**: ${m.description}`),
    '',
    `Integrations: ${synchronicIntegrations.join(', ')}`,
    '',
    '### Engineering Approach',
    ...synchronicApproach.map(a => `- **${a.number} ${a.title}**: ${a.description}`),
    '',
    '### Target Industries',
    ...synchronicIndustries.map(i => `- **${i.title}**: ${i.description}${i.stages ? ` (${i.stages})` : ''}`),
    '',
    '### Ready-Made Synchronic CRM vs. Custom CRM Build',
    '| Criterion | Synchronic CRM (Ready-Made SaaS CRM) | Custom CRM Build |',
    '|---|---|---|',
    ...synchronicComparisonRows.map(r => `| ${r.criterion} | ${r.synchronic} | ${r.customCrm} |`),
    '',
    '### Synchronic CRM & Custom CRM FAQs',
    ...synchronicFaqs.flatMap(f => [`**Q: ${f.question}**`, f.answer, '']),
    ...[pages['landing-crm'], pages['landing-ecommerce'], pages['landing-erp']].flatMap(page => {
      const landing = landingPages[page.landingId];
      return [
        `## ${landing.serviceType} (${url(page.path)})`,
        '',
        landing.intro,
        '',
        ...landing.includes.map(item => `- **${item.title}**: ${item.description}`),
        '',
        ...landing.faqs.flatMap(f => [`**Q: ${f.question}**`, f.answer, '']),
      ];
    }),
    ...guideIds.flatMap(id => {
      const guide: Guide = guides[id];
      const row = (cells: string[]) => `| ${cells.join(' | ')} |`;
      return [
        `## Guide: ${guide.title} (${url(guidePath(id))})`,
        '',
        guide.answer,
        '',
        `Updated ${formatDate(guide.updated)}. ${guide.sourcesNote}`,
        ...guide.sources.map(source => `- [${source.label}](${source.href})`),
        '',
        ...guide.sections.flatMap(section => [
          `### ${section.title}`,
          ...(section.text ?? []).map(text => text.replaceAll('](/', `](${BUSINESS.siteUrl}/`)),
          ...(section.list ?? []).map(item => `- ${item}`),
          ...(section.table ? [section.table.caption, '', row(section.table.head), row(section.table.head.map(() => '---')), ...section.table.rows.map(row)] : []),
          '',
        ]),
        ...guide.faqs.flatMap(f => [`**Q: ${f.question}**`, f.answer, '']),
      ];
    }),
    '## General FAQs (Home)',
    ...homeFaqs.flatMap(f => [`**Q: ${f.question}**`, f.answer, '']),
    '## Services Overview FAQs',
    ...servicesFaqs.flatMap(f => [`**Q: ${f.question}**`, f.answer, '']),
  );

  return lines.join('\n');
}
