---
title: "Mapping Unified Xero Contacts and Tracking Categories to QuickBooks Online Classes and Locations"
seoTitle: "Xero Contacts, Tracking to QuickBooks Online | WOW BookSwitch"
description: "Learn how unified Xero Contacts split into Customers and Vendors and how Xero Tracking Categories map cleanly to QuickBooks Online Classes and Locations."
category: "Xero → QuickBooks Online"
published: "2026-12-08"
updated: "2026-12-08"
reviewer: "Vincenzo Schembri, CPA"
readMinutes: 6
image: "https://wowbookswitch.com/images/xero-contacts-tracking-categories-to-quickbooks-online.webp"
lead: "Learn how unified Xero Contacts split into Customers and Vendors and how Xero Tracking Categories map cleanly to QuickBooks Online Classes and Locations."
position: 6
---

<p><em>Published by WOW BookSwitch. Functional mapping reflects Xero and QuickBooks Online structures as of December 2026.</em></p>

<p>Most accounting firms evaluating a <a href="/xero-to-quickbooks-online"><strong>Xero to QuickBooks Online conversion</strong></a> focus first on bank balances and historical invoices. Right behind the Trial Balance, two structural database differences frequently cause conversion errors: Xero stores every external party inside a single unified <strong>Contacts</strong> directory, while QuickBooks Online enforces separate <strong>Customer</strong> and <strong>Vendor</strong> lists—and Xero limits segmentation to two <strong>Tracking Categories</strong> that map differently to QuickBooks Online <strong>Classes</strong> and <strong>Locations</strong>.</p>

<p>Understanding how these two structures translate prevents duplicate vendor names, broken Aging Summaries, and distorted departmental Profit and Loss reports after cutover.</p>

<h2>Structural Comparison: Xero vs. QuickBooks Online</h2>

<table>
<thead>
<tr>
<th>Dimension</th>
<th>Xero Structure</th>
<th>QuickBooks Online Structure</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Counterparties</strong></td>
<td>Single unified <strong>Contacts</strong> list (one record can carry both sales invoices and purchase bills)</td>
<td>Strictly separated <strong>Customers</strong> and <strong>Vendors</strong> (duplicate display names across lists are disallowed)</td>
</tr>
<tr>
<td><strong>Department / Division Reporting</strong></td>
<td><strong>Tracking Category 1</strong> &amp; <strong>Tracking Category 2</strong> (line-item level, up to 100 active options each)</td>
<td><strong>Classes</strong> (line-item or whole-transaction) and <strong>Locations</strong> (whole-transaction level) on Plus &amp; Advanced</td>
</tr>
<tr>
<td><strong>Tracking on Balance Sheet Transfers</strong></td>
<td>Two tracking options allowed on every journal, bill, and invoice line</td>
<td>Locations balance cleanly across Balance Sheet entries; Classes excel for Profit and Loss segmentation</td>
</tr>
</tbody>
</table>

<h2>Solving the Unified Contact Split Problem</h2>

<p>In Xero, a subcontractor or supplier that you also invoice for shared workspace—for instance, "Northbridge Contracting"—exists as one unified Contact holding both Accounts Receivable and Accounts Payable history. QuickBooks Online blocks creating a Customer and a Vendor with the identical display name.</p>

<p>If an automated script tries importing both histories under the same name, either the Vendor record rejects or transactions drop during extraction. Proper conversion logic resolves this cleanly prior to import:</p>

<ul>
<li><strong>Split dual-role contacts cleanly:</strong> Append clear suffixes such as <code>(Vendor)</code> or <code>(Supplier)</code> to the secondary Vendor profile while keeping the legal entity display name intact for customer invoicing.</li>
<li><strong>Consolidate near-duplicate contacts first:</strong> Merge typos like <code>Acme Supply</code> and <code>Acme Supply Inc.</code> inside Xero before conversion so customer and vendor subledgers remain clean.</li>
<li><strong>Watch Employee and Other Names collisions:</strong> QuickBooks Online also checks uniqueness across employee names and active Customer/Vendor display names.</li>
</ul>

<h2>Mapping Xero Tracking Categories to QuickBooks Online Classes and Locations</h2>

<p>QuickBooks Online offers two built-in dimensional reporting tools on QuickBooks Online Plus and Advanced, though they behave differently from Xero's paired Tracking Categories:</p>

<ol>
<li><strong>Map company-wide branches or entities to Locations:</strong> Because QuickBooks Online Locations tag the entire transaction header (including Accounts Receivable, Accounts Payable, and tax lines), branch-style Xero Tracking Categories belong in <strong>Locations</strong> when you need Balance Sheet segmentation by branch.</li>
<li><strong>Map departments, cost centers, or product lines to Classes:</strong> Because QuickBooks Online Classes operate at the individual invoice or bill line level, operational or Profit and Loss Xero Tracking Categories map naturally to <strong>Classes</strong>.</li>
<li><strong>Confirm plan tier before migrating:</strong> QuickBooks Online Simple Start and Essentials do not include Classes or Locations—upgrading the destination organization to <strong>Plus or Advanced</strong> before conversion prevents losing historical tracking splits.</li>
</ol>

<p>Review what other platform elements transfer intact in our <a href="/resources/blog/what-data-does-not-transfer-xero-to-quickbooks-online"><strong>Xero to QuickBooks Online data guide</strong></a> and our <a href="/resources/blog/how-to-convert-xero-to-quickbooks-online-without-data-loss"><strong>step-by-step Xero conversion guide</strong></a>.</p>

<h2>Validation Before Handover</h2>

<p>At <a href="/xero-to-quickbooks-online"><strong>WOW BookSwitch</strong></a> ($399 USD flat per file covering the current fiscal year plus three prior years, delivered in 1–3 business days), every Xero to QuickBooks Online conversion undergoes AI validation followed by trained accountant review. Rather than stopping at headline Trial Balance totals, our review checks Accounts Receivable Aging, Accounts Payable Aging, and departmental Profit and Loss schedules by Class and Location against Xero source reports—posting documented correcting entries where edge cases appear and including six months of complimentary WOW Backup and Restore.</p>

<p>Ready to move your Xero organization cleanly? Check <a href="/resources/blog/cost-and-time-to-move-xero-to-quickbooks-online"><strong>Xero to QuickBooks Online cost and timelines</strong></a> or <a href="/get-quote"><strong>request a conversion quote</strong></a>.</p>

<!-- FAQ: each "### question" below is followed by its answer -->

### 1. Can a single record act as both a Customer and a Vendor in QuickBooks Online?
<p>No. Unlike Xero's unified Contacts list, QuickBooks Online separates Customers and Vendors and enforces unique display names across lists. Dual-role contacts require distinct labels, such as adding a (Vendor) suffix to the supplier record.</p>

### 2. Do Xero Tracking Categories transfer automatically into QuickBooks Online Classes?
<p>Yes, provided the destination QuickBooks Online subscription is on the Plus or Advanced plan where Classes and Locations are enabled. Lower QuickBooks Online tiers do not support Class or Location fields.</p>

### 3. Should Xero Tracking Categories become Classes or Locations in QuickBooks Online?
<p>Use Locations for physical branches, stores, or entities where Balance Sheet balances matter at the header level, and use Classes for departments, service lines, or line-item Profit and Loss segmentation.</p>

### 4. What happens if Xero contacts have conflicting Customer and Vendor names before conversion?
<p>Managed conversions detect name collisions and standardize Customer/Vendor suffixes cleanly during mapping so open invoices, bills, and payment histories transfer without import rejections.</p>

### 5. How does WOW BookSwitch validate Contact and Tracking accuracy after conversion?
<p>Trained accountants compare the converted QuickBooks Online Trial Balance, Balance Sheet, Profit and Loss, and segmented aging and departmental schedules against Xero source exports before final handover.</p>
