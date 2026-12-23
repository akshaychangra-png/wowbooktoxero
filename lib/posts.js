// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Blog articles live one per file in content/blog/<slug>.md (copied from the live blog, Dec 2026).
// Each file: a front matter block of `key: value` lines (values are JSON), then the article HTML,
// then optional FAQs after the `<!-- FAQ ... -->` line, each written as `### Question` followed by its answer.
// The slug is the file name. `position` keeps the live listing order; a post without one is listed first, newest first.
// Read at build time only: every blog page is pre-rendered.
/**
 * @typedef {object} Post
 * @property {string} slug         file name without .md; the URL is /resources/blog/<slug>
 * @property {string} title
 * @property {string} seoTitle     the <title> tag
 * @property {string} description  meta description and card summary
 * @property {string} category     one of the names in `categories`
 * @property {string} published    YYYY-MM-DD
 * @property {string} [updated]    YYYY-MM-DD
 * @property {string} [reviewer]
 * @property {number} readMinutes
 * @property {string} image        Open Graph image URL
 * @property {string} [cover] WebP cover basename in /images/blog
 * @property {string} [coverAlt]
 * @property {string} lead
 * @property {number} [position]   order on the listing (1 = first)
 * @property {[string, string][]} faqs  [question, answer HTML]
 * @property {string} body         article HTML
 */
const dir = join(process.cwd(), 'content/blog');
const FAQ = /\n<!-- FAQ[^\n]*-->\n/;

/** @param {string} file @returns {Post} */
function parse(file) {
  const text = readFileSync(join(dir, file), 'utf8');
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`content/blog/${file}: missing the --- front matter block`);
  const [, head, rest] = match;
  const meta = Object.fromEntries(head.split('\n').map(line => {
    const at = line.indexOf(': ');
    return [line.slice(0, at), JSON.parse(line.slice(at + 2))];
  }));
  const [body, faqText = ''] = rest.split(FAQ);
  const faqs = faqText.split(/\n### /).slice(1).map(block => {
    const at = block.indexOf('\n');
    return [block.slice(0, at), block.slice(at + 1).trim()];
  });
  return /** @type {Post} */ ({ slug: file.replace(/\.md$/, ''), ...meta, faqs, body: body.trim() });
}

export const posts = readdirSync(dir).filter(file => file.endsWith('.md')).map(parse)
  .sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || b.published.localeCompare(a.published));

export const categories = [
  ['QuickBooks Desktop → Xero', 'qbd-xero'],
  ['QuickBooks Desktop → QuickBooks Online', 'qbd-qbo'],
  ['Xero → QuickBooks Online', 'xero-qbo'],
  ['QuickBooks Online → Xero', 'qbo-xero'],
];
export const toneFor = category => 'tone-' + (categories.find(([name]) => name === category)?.[1] ?? 'qbd-xero');
export const servicePathFor = category => ({ 'qbd-xero': '/quickbooks-desktop-to-xero', 'qbd-qbo': '/quickbooks-desktop-to-quickbooks-online', 'xero-qbo': '/xero-to-quickbooks-online', 'qbo-xero': '/quickbooks-online-to-xero' })[toneFor(category).slice(5)];
/** @param {string} slug */
export const findPost = slug => posts.find(post => post.slug === slug);
