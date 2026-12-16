# WOW BookSwitch website

The wowbookswitch.com site: Next.js App Router, React and plain CSS. Every page is pre-rendered at build time.

Run with Node.js 20.9 or later:

    npm ci
    npm run dev          # http://localhost:3000

Production build and checks:

    npm run build
    npm start            # serves the build on http://localhost:3000
    npm run check        # in a second terminal: crawls the running site (see "Site check")

## Where things live

    app/          Routes only: one folder per URL, plus layout, sitemap.xml, robots.txt, manifest and icons.
                  A page file imports its content and components and sets its metadata; nothing else.
    components/
      layout/     Site header, footer, brand logos, smooth scrolling (used on every page)
      motion/     Scroll reveals and the homepage motion
      home/       Homepage sections (phone stage, laptop, process deck, screens)
      service/    The shared template for the four migration service pages, the quote estimator and chat
      site/       Shell for the other pages (About, Contact, Resources, legal…), forms, blog cards
    content/
      home.js                 Homepage copy
      services/*.js           Copy for each service page (one file per route) and the shared journey steps
      blog/<slug>.md          One file per blog article (see below)
      legal/*.json            Privacy policy and terms, copied verbatim from the live site
    lib/
      site.js     Site-wide facts: domain, pricing, phone, email, booking link, and the search launch switch
      seo.js      Metadata and structured data helpers for the site pages
      posts.js    Reads the blog articles from content/blog
      pages.js    The list of every page; feeds the /sitemap page and sitemap.xml
    styles/
      globals.css   Shared by every page: base reset, header, footer, shared tokens
      home.css      The homepage design system (.hp), also the base of the site pages
      site.css      Site pages (.sp) on top of home.css
      service.css   Service pages only (loaded by the service template)
      book-switch-chat.css
    public/       Images, videos, logos, team photos, the 3D phone model
    scripts/      check-site.mjs and the list of live URLs it guards

Imports use `@/` for the project root, for example `import { pricing } from '@/lib/site'`.

## Changing things

- **Prices, phone, email, booking link:** `lib/site.js`. Every page reads them from there.
- **A service page's copy:** `content/services/<route>.js`.
- **A new page:** add `app/<url>/page.js` (copy a similar page), then add it to `lib/pages.js` so it appears in the site directory and sitemap.

## Blog articles

Each article is one file, `content/blog/<slug>.md`; the file name is the URL (`/resources/blog/<slug>`).
The file starts with a front matter block, one `key: value` per line with JSON values, then the article HTML,
then optional FAQs:

    ---
    title: "Xero vs QuickBooks Online: A Comprehensive Comparison for 2026"
    seoTitle: "Xero vs QuickBooks Online Comparison 2026 | WOW BookSwitch"
    description: "…"
    category: "QuickBooks Desktop → Xero"
    published: "2026-10-15"
    updated: "2026-10-15"
    reviewer: "Vincenzo Schembri, CPA"
    readMinutes: 6
    image: "https://wowbookswitch.com/images/wow-og-card.png"
    lead: "…"
    position: 83
    ---

    <h2>…</h2><p>…</p>

    <!-- FAQ: each "### question" below is followed by its answer -->

    ### What does the migration include?
    <p>…</p>

`category` must be one of the four route names in `lib/posts.js`. `position` keeps the order of the live
blog listing; a new article without one is listed first, newest first.

## Search visibility (launch switch)

The site is pre-launch: every page is `noindex` and sitemap.xml is empty. One switch opens it:

    WOW_ENABLE_INDEXING=true npm run build

set in the production environment. It is read in `lib/site.js`.

One exception is kept from the original project until the owner decides: when the switch is not set at all,
the QuickBooks Desktop → Xero page is indexable on production builds (`QBD_XERO_INDEXABLE` in `lib/site.js`).
Set `WOW_ENABLE_INDEXING=false` to make it noindex too.

## Site check

`npm run check` crawls a running copy of the site (default http://localhost:3000, or pass a URL) and fails if:

- any page or old live URL (`scripts/live-urls.txt`) stops answering 200 or redirecting to a page that does
- any image, video, script or stylesheet fails to load, or a `#anchor` link has no target
- a page lacks one H1, a title, a description, a self-canonical, an Open Graph image or a Twitter card,
  or two pages share a title
- a page's search visibility disagrees with the launch switch

`npm run check:links` also checks external links. Title and description lengths are reported as warnings.

## Redirects

`next.config.mjs` keeps the live site's old URLs working (/blog, /news, /privacy-policy, /terms-and-conditions,
old team photo paths, the old planner URL).

See REVIEW-NOTES.md for items that need business confirmation before publishing.
