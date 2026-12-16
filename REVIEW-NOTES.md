# QuickBooks Desktop → Xero review draft: items to confirm

Checked against the live service page and quote page on 8 December 2026.

1. **History allowance.** The live service page says $399 includes the current fiscal year plus three prior years (four years in total). The live quote calculator says "First 3 years included", counting the current year as one of the three. The draft follows the service page. Change `pricing.includedPriorYears` in `lib/site.js` if the calculator is right.
2. **Volume terms.** The live FAQ offers 15% off for 30+ files and a volume agreement for 100+. The live calculator goes to 500 files and says "500+ contact us", with no visible discount. The draft follows the FAQ.
3. **Accuracy guarantee.** Wording now matches the live page: 95% accuracy or a full refund, measured against trial balance, balance sheet and P&L. Confirm how the 95% is calculated (for example, per account balance or per report total) and whether the refund is the full fee including extra years.
4. **Keeping QuickBooks open during migration.** The live FAQ says no. The draft now says to lock the period and record new activity in Xero after handover.
5. **Data residency.** The live comparison table says "AWS in-country" and the ticker says "Data stays in your jurisdiction". The draft only says "processed in AWS" until regions are confirmed.
6. **Enquiry journey.** Quote buttons go to /get-quote with `?route=…&files=…&years=…`. The live quote page ignores these today, so the visitor re-enters values. Test the full journey (quote form, booking link, phone) before launch.
7. **Indexing.** Keep `route.indexable` false while this is a draft. If the page replaces the live URL, set it to true, confirm the canonical URL, and validate the Service and FAQPage JSON-LD.
8. **Hero artwork.** The large generated laptop artwork still contains generated branding. Replace it, or confirm it is acceptable, before launch.
9. **Videos.** Walkthrough, testimonial and guarantee videos need reviewed captions. The Backup & Restore video is not used on this route.
10. **Customer story.** Name spelling (Joni) and permission to quote are confirmed. Quotes come word for word from the on-screen captions of the 44-second customer story video (see TESTIMONIAL-CAPTIONS.md). The full 2.5-minute call is not yet transcribed. No star rating is shown because there is no verified rating source to cite.
11. **Backup & Restore videos.** These are not used. They promote "1 month free per org + 1 free restore", which conflicts with the "6 months of WOW Backup" included on this page.
