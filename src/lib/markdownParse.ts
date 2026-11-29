/**
 * Markdown parsing shared by the site (markdownLoader.ts) and the search
 * indexer (scripts/index-content.mjs), so search results match the pages.
 * Keep it free of Vite-only APIs (import.meta.env, import.meta.glob) and of
 * non-erasable TypeScript syntax: Node runs this file by stripping types.
 */

/**
 * Replaces {PLACEHOLDER} tokens using JSON data first, then `VITE_<KEY>` from
 * `env`. Unknown tokens are left unchanged.
 */
export function interpolate(
  content: string,
  data: Record<string, unknown> = {},
  env: Record<string, unknown> = {}
): string {
  return content.replace(/\{([A-Z0-9_]+)\}/g, (match, key) => {
    if (key in data) return String(data[key]);
    const value = env[`VITE_${key}`];
    return value !== undefined ? String(value) : match;
  });
}

/**
 * Splits a document into its title, lede paragraph and remaining body.
 * Only a `# Title` at the very top is lifted out; the lede is the paragraph
 * directly after it, unless that is a heading, list, table, code or rule.
 * When the file doesn't open with a `# Title`, the first `# Heading` anywhere
 * is used as the title and the body is the whole document.
 */
export function splitHeader(content: string): {
  title?: string;
  description?: string;
  body: string;
} {
  const heading = content.match(/^\s*#\s+(.+)\n*/);
  if (!heading) {
    return { title: content.match(/^#\s+(.+)$/m)?.[1], body: content };
  }

  let rest = content.slice(heading[0].length);
  let description: string | undefined;

  const lede = rest.match(
    /^(?!#|\||[-*+]\s|\d+\.\s|```|~~~|---|\*\*\*|___)(.+?)(?:\n{2,}|\n?$)/s
  );
  if (lede) {
    description = lede[1].replace(/^>\s?/gm, '').trim();
    rest = rest.slice(lede[0].length);
  }

  // A rule usually separates the lede from the first section
  rest = rest.replace(/^\s*(?:---|\*\*\*|___)\s*(?:\n|$)/, '');

  return { title: heading[1].trim(), description, body: rest };
}
