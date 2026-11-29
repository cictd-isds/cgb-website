/**
 * Indexes all markdown content into Meilisearch.
 *
 * Usage:
 *   MEILISEARCH_HOST=http://localhost:7700 \
 *   MEILISEARCH_ADMIN_KEY=your-admin-key \
 *   node scripts/index-content.mjs
 *
 * Reads MEILISEARCH_HOST and MEILISEARCH_ADMIN_KEY from the environment
 * (or from .env.local / .env via dotenv). The admin key does NOT use a VITE_
 * prefix, so it never reaches the browser bundle. VITE_ vars are read only to
 * fill {PLACEHOLDER} tokens, the same way the site does.
 *
 * Title, description and placeholder handling come from src/lib/markdownParse.ts
 * so search results match the rendered pages. Node strips its types at
 * runtime, which needs Node 22.18+.
 */

import { Meilisearch } from 'meilisearch';
import { existsSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import * as yaml from 'js-yaml';
import dotenv from 'dotenv';
import { interpolate, splitHeader } from '../src/lib/markdownParse.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
// Same files Vite reads; earlier paths win
dotenv.config({
  path: [join(ROOT, '.env.local'), join(ROOT, '.env')],
  quiet: true,
});
const INDEX_NAME = 'content';

const client = new Meilisearch({
  host: process.env.MEILISEARCH_HOST ?? 'http://localhost:7700',
  apiKey: process.env.MEILISEARCH_ADMIN_KEY,
});

function stripMarkdown(content) {
  return content
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.+?)\*\*/gs, '$1')
    .replace(/\*(.+?)\*/gs, '$1')
    .replace(/\[(.+?)\]\(.+?\)/g, '$1')
    .replace(/`(.+?)`/g, '$1')
    .replace(/\{[A-Z0-9_]+\}/g, '')
    .replace(/\|.+\|/g, '')
    .replace(/^[-*]\s+/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function loadMarkdownPages(dir, categorySlug, categoryName, type) {
  const documents = [];

  const indexPath = join(ROOT, `content/${dir}/${categorySlug}/index.yaml`);
  let pages = [];
  try {
    const indexYaml = readFileSync(indexPath, 'utf8');
    const indexData = yaml.load(indexYaml);
    pages = indexData.pages ?? [];
  } catch {
    return documents;
  }

  for (const page of pages) {
    const mdPath = join(ROOT, `content/${dir}/${categorySlug}/${page.slug}.md`);
    try {
      // Companion JSON fills placeholders first, as in markdownLoader.ts
      const jsonPath = join(ROOT, `content/${dir}/${categorySlug}/${page.slug}.json`);
      const data = existsSync(jsonPath) ? JSON.parse(readFileSync(jsonPath, 'utf8')) : {};
      const raw = interpolate(readFileSync(mdPath, 'utf8'), data, process.env);
      const header = splitHeader(raw);
      const title = header.title || page.name;
      const description = header.description || page.description || '';
      documents.push({
        id: `${type}-${categorySlug}-${page.slug}`,
        title,
        description,
        content: stripMarkdown(raw),
        type,
        category: categoryName,
        categorySlug,
        slug: page.slug,
        url: `/${dir === 'services' ? 'services' : 'government'}/${categorySlug}/${page.slug}`,
      });
    } catch {
      // Content file doesn't exist yet — skip
    }
  }

  return documents;
}

async function indexContent() {
  const documents = [];

  // Index services
  const servicesYaml = readFileSync(join(ROOT, 'src/data/services.yaml'), 'utf8');
  const servicesData = yaml.load(servicesYaml);
  for (const cat of servicesData.categories) {
    documents.push(...loadMarkdownPages('services', cat.slug, cat.category, 'service'));
  }

  // Index government
  const govYaml = readFileSync(join(ROOT, 'src/data/government.yaml'), 'utf8');
  const govData = yaml.load(govYaml);
  for (const cat of govData.categories) {
    // shortcut: pages inside nested listings (e.g. departments/legislative)
    // are not indexed because the site has no route for them yet; index them
    // once Document.tsx links and loads nested pages.
    documents.push(...loadMarkdownPages('government', cat.slug, cat.category, 'government'));
  }

  if (documents.length === 0) {
    console.warn('No documents found to index. Check content/ directory.');
    return;
  }

  console.log(`Configuring index "${INDEX_NAME}"...`);
  const index = client.index(INDEX_NAME);

  await index.updateSettings({
    searchableAttributes: ['title', 'description', 'content', 'category'],
    filterableAttributes: ['type', 'categorySlug'],
    displayedAttributes: ['id', 'title', 'description', 'type', 'category', 'categorySlug', 'slug', 'url'],
    rankingRules: ['words', 'typo', 'proximity', 'attribute', 'sort', 'exactness'],
  });

  console.log(`Indexing ${documents.length} documents...`);
  const task = await index.addDocuments(documents, { primaryKey: 'id' });
  console.log(`Done! Task ID: ${task.taskUid}. ${documents.length} documents queued for indexing.`);
}

indexContent().catch(err => {
  console.error('Indexing failed:', err.message);
  process.exit(1);
});
