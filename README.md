# Synchronic

The company website, built with React, TypeScript, and Vite. Every page is listed in `src/lib/pages.ts`. Shared content and components live in `src/data` and `src/components`; page compositions live in `src/pages`.

## Local development

- `npm install` installs dependencies.
- `npm run dev` starts Vite.
- `npm run build` type-checks, builds the client, and generates HTML for every page in `dist/`.
- `npm run preview` serves the production build.
- `npm run lint` and `npm run typecheck` are available for manual checks.

Deploy the contents of `dist/` to a static host supporting directory index files. `scripts/prerender.tsx` generates page-specific HTML, titles, descriptions, social metadata, and `404.html`. Preserve directory URLs when configuring hosting. Existing homepage section destinations for services, process, and why-us remain available; former contact, estimator and pricing destinations lead to the contact page.

## Names

The company is **Synchronic** and its product is **Synchronic CRM**; always write the product name in full so the two are not confused. The website was called TechSynchronic until December 2026, and `formerBrand` in `src/data/business.ts` keeps that name in the structured data for search engines. The registered name is SYNCHRONIC (OPC) PRIVATE LIMITED. The domain and email addresses have not changed. Update them in `src/data/business.ts` (and the domain in `index.html` and `public/robots.txt`) if they do.

## Contact paths

- The enquiry form closes every page (`ProjectCTA`) and is the main part of `/contact/`. It needs a service, a name, and either a phone number or an email. `src/lib/leadSubmission.ts` delivers it through Web3Forms.
- "Send on WhatsApp instead" opens a chat containing what the visitor has already typed.
- `WhatsAppWidget` is a floating button on desktop and a Call / WhatsApp / Get a quote bar on phones. It hides while the form is on screen.
- `/contact/?service=<id>` preselects a service.

## Design

- Colours: indigo `#17134F`, marigold `#FFB31F`, link indigo `#3A31C4`, mist `#F1F1FA`. Type: Anek Latin, using its width axis.
- `SyncField` is one canvas behind every page. An element with `data-shape` is an anchor: the dots assemble into that drawing (`shapes.ts`) as it reaches the middle of the screen, then morph into the next. Add `data-pin` to hold the drawing in view between neighbouring anchors. Between anchors the dots rest in a grid that scrolling stirs.
- Mark dark sections with `data-tone="dark"` so dots and text switch colour. Do not give a section `position` or `z-index`: its background would cover the canvas.
- The other scroll effects are CSS view timelines at the end of `src/index.css`. Browsers without them show the finished state.
- With reduced motion on, drawings appear in place and nothing animates. Content is never hidden in the HTML.
- Do not add unverified case studies, statistics or testimonials.
