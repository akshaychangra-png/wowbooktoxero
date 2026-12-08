# WOW BookSwitch — QuickBooks Desktop to Xero

First draft of the existing service route, using Next.js App Router, React and plain CSS. Public page markup confirms App Router. The original source repository and exact dependency versions were unavailable.

Run with Node.js 20.9 or later:

    npm ci
    npm run dev

Open http://localhost:3000/quickbooks-desktop-to-xero. Use npm run build and npm start for a production build.

Route content (pricing, exclusions, security notes, FAQs, indexing switch) lives in `app/quickbooks-desktop-to-xero/content.js`. Copy that file and the route folder to start the QuickBooks Desktop → QuickBooks Online, QuickBooks Online → Xero and Xero → QuickBooks Online pages, then swap the values and videos.

The page is a review draft and stays `noindex`. Setting `route.indexable` to `true` in `content.js` switches the page to index/follow and outputs Service and FAQPage JSON-LD from the same FAQ list shown on the page.

The estimator follows the live service page: $399 USD per file including the current fiscal year and three prior years, $100 per extra prior year per file, up to 10 years in total, 15% off for 30 or more files, and a volume agreement for 100 or more. The quote button passes `route`, `files` and `years` (total years, including the current year) to the existing quote page, which does not read them yet. There is no inline lead submission.

Round 3 adds the "Migrate." scroll story (pinned horizontal card row on desktop, swipe row on mobile), word-by-word headline reveals (`reveal.js`), and the customer story carousel with text testimonials (`testimonials.js`, quotes in `content.js`). Reduced-motion users get static layouts.

See REVIEW-NOTES.md for items that need business confirmation before publishing.

### Search indexing
The review build defaults to noindex. On the production deployment of this route, set
`WOW_ENABLE_INDEXING=true` at build time to enable indexing, the canonical service
URL in the sitemap, and Service/FAQ structured data. The personalized planner stays
noindex in every environment.
