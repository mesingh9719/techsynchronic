import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { buildLlmsFullTxt, buildLlmsTxt } from '../src/lib/llms';
import { pages } from '../src/lib/pages';
import { SITE_URL } from '../src/lib/site';
import { pageStructuredData } from '../src/lib/structuredData';

// Emit real HTML documents for static hosting, direct URLs, and search engines.
// Vite bundles this entry for Node as a temporary build artifact.
const template = await readFile('dist/index.html', 'utf8');
const escape = (text: string) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

for (const page of Object.values(pages)) {
  let html = template.replace('<div id="root"></div>', `<div id="root">${renderToString(<App pathname={page.path} />)}</div>`);
  html = html.replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`);
  for (const attribute of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    html = html.replace(new RegExp(`(<meta ${attribute} content=")[^"]*(")`), `$1${escape(page.description)}$2`);
  }
  for (const attribute of ['property="og:title"', 'name="twitter:title"']) {
    html = html.replace(new RegExp(`(<meta ${attribute} content=")[^"]*(")`), `$1${escape(page.title)}$2`);
  }

  const url = SITE_URL + page.path;
  if ('guideId' in page) html = html.replace('property="og:type" content="website"', 'property="og:type" content="article"');
  if (page.id === 'not-found') {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '');
  } else {
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`).replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  }

  const schema = pageStructuredData(page.id)
    .map(data => `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`)
    .join('\n  ');
  if (schema) html = html.replace('</head>', `  ${schema}\n</head>`);

  if ('noindex' in page && page.noindex) {
    html = html.replace('content="index, follow, max-image-preview:large"', 'content="noindex, follow"');
  }

  const output = page.id === 'not-found' ? 'dist/404.html' : join('dist', page.path, 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html);
  console.info(`Rendered ${page.path}`);
}

// Keep llms.txt and llms-full.txt synchronized with src/data/* on every build.
const llmsTxt = buildLlmsTxt();
const llmsFullTxt = buildLlmsFullTxt();
await writeFile('dist/llms.txt', llmsTxt);
await writeFile('dist/llms-full.txt', llmsFullTxt);
await writeFile('public/llms.txt', llmsTxt);
await writeFile('public/llms-full.txt', llmsFullTxt);
console.info('Generated llms.txt and llms-full.txt');
