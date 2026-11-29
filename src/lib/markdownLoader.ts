/**
 * Utility to load markdown content dynamically based on slug
 */

import { interpolate, splitHeader } from './markdownParse';

export interface MarkdownContent {
  content: string;
  /** Markdown with the leading `# Title`, lede paragraph and rule removed. */
  body: string;
  title?: string;
  /** First paragraph after the title (markdown, unrendered). */
  description?: string;
  data?: Record<string, unknown>;
}

// Keys only; the lazy loaders are never called here
const contentFiles = Object.keys(
  import.meta.glob('../../content/*/*/*.md', { query: '?raw' })
);

/**
 * Finds the canonical URL (`/{services|government}/{category}/{slug}`) for a
 * bare document slug, or undefined if no markdown file has that slug.
 */
export function findDocumentPath(documentSlug: string): string | undefined {
  const file = contentFiles.find(f => f.endsWith(`/${documentSlug}.md`));
  return file?.replace(/^.*\/content(\/[^/]+\/[^/]+\/[^/]+)\.md$/, '$1');
}

/**
 * Loads markdown content from the appropriate content directory.
 * Also attempts to load a companion JSON file (same slug) for template
 * variable substitution and structured data.
 * @param documentSlug - The document slug (filename without .md extension)
 * @param categorySlug - The category slug (parent directory)
 * @param categoryType - Whether this is a 'service' or 'government' document
 */
export async function loadMarkdownContent(
  documentSlug: string,
  categorySlug: string,
  categoryType: 'service' | 'government'
): Promise<MarkdownContent> {
  try {
    const dir = categoryType === 'government' ? 'government' : 'services';

    // Try to load companion JSON for template data
    let data: Record<string, unknown> = {};
    try {
      const jsonModule = await import(
        `../../content/${dir}/${categorySlug}/${documentSlug}.json`
      );
      data = jsonModule.default;
    } catch {
      // No companion JSON — that's fine
    }

    const module = await import(
      `../../content/${dir}/${categorySlug}/${documentSlug}.md?raw`
    );
    const content = interpolate(module.default, data, import.meta.env);

    const header = splitHeader(content);

    return {
      content,
      body: header.body,
      title: header.title,
      description: header.description,
      data,
    };
  } catch (error) {
    console.error(
      `Failed to load markdown content for document: ${documentSlug}`,
      error
    );
    throw new Error(`Document not found: ${documentSlug}`, { cause: error });
  }
}
