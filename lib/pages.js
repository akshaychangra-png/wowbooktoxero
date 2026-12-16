import { posts } from '@/lib/posts';

// Every page of the site in one list. It feeds the HTML site directory (/sitemap) and sitemap.xml,
// so a new page only needs adding here.
export const sections = [
  ['Main pages', [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Solutions', '/solutions'], ['Get a quote', '/get-quote'], ['Contact Us', '/contact']]],
  ['Migration services', [
    ['QuickBooks Desktop to Xero', '/quickbooks-desktop-to-xero'],
    ['QuickBooks Desktop to QuickBooks Online', '/quickbooks-desktop-to-quickbooks-online'],
    ['QuickBooks Online to Xero', '/quickbooks-online-to-xero'],
    ['Xero to QuickBooks Online', '/xero-to-quickbooks-online'],
  ]],
  ['Resources', [['Resource Hub', '/resources'], ['Blog', '/resources/blog'], ['News', '/resources/news']]],
  ['Legal', [['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Sitemap', '/sitemap']]],
];

export const allPaths = [
  ...sections.flatMap(([, links]) => links.map(([, path]) => ({ path }))),
  ...posts.map(post => ({ path: '/resources/blog/' + post.slug, lastModified: post.updated ?? post.published })),
];
