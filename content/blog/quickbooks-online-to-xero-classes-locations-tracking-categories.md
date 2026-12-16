---
title: "QuickBooks Online to Xero: Mapping Classes, Locations, and Projects to Tracking Categories"
seoTitle: "QuickBooks Online Classes & Locations to Xero Tracking | WOW BookSwitch"
description: "Learn how QuickBooks Online Classes, Locations, and Projects map to Xero Tracking Categories without breaking departmental P&L reports or job profitability."
category: "QuickBooks Online → Xero"
published: "2026-12-01"
updated: "2026-12-01"
reviewer: "Vincenzo Schembri, CPA"
readMinutes: 6
image: "https://wowbookswitch.com/images/quickbooks-online-to-xero-classes-locations-tracking-categories.jpg"
lead: "Learn how QuickBooks Online Classes, Locations, and Projects map to Xero Tracking Categories without breaking departmental P&L reports or job profitability."
position: 14
---

<p><em>Published by WOW BookSwitch. Technical mapping guidelines reflect QuickBooks Online and Xero capabilities as of December 2026.</em></p>

<p>Most accounting teams planning a <a href="/quickbooks-online-to-xero"><strong>QuickBooks Online to Xero migration</strong></a> focus first on bank feeds, trial balance tie-outs, and open invoices. Then they hit a structural difference that catches multi-department businesses and service firms off guard: QuickBooks Online separates reporting dimensions into <strong>Classes</strong>, <strong>Locations</strong>, and <strong>Projects</strong>, while Xero centers departmental reporting around a maximum of <strong>two active Tracking Categories</strong> plus Xero Projects.</p>

<p>If your QuickBooks Online file relies heavily on divisional reporting, regional branches, or grant/project tracking, rushing through a basic conversion without planning dimension mapping will flatten historical departmental P&amp;Ls into unsegmented totals. This guide explains exactly how each QuickBooks Online dimension translates to Xero and how to preserve management reporting accuracy.</p>

<h2>How QuickBooks Online and Xero Structure Reporting Dimensions</h2>

<p>At first glance, QuickBooks Online tags and Xero Tracking Categories look interchangeable. In practice, they follow different rules inside the general ledger and subledgers.</p>

<table>
<thead>
<tr>
<th>Dimension in QuickBooks Online</th>
<th>Equivalent in Xero</th>
<th>Key Structural Constraint</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Classes</strong> (line-item or transaction level)</td>
<td><strong>Tracking Category 1</strong> (up to 100 active options)</td>
<td>Xero applies tracking per line item; hierarchical sub-classes flatten into clean category options.</td>
</tr>
<tr>
<td><strong>Locations</strong> (whole-transaction level)</td>
<td><strong>Tracking Category 2</strong> (up to 100 active options)</td>
<td>Works cleanly when you have only Classes + Locations, using both active Xero tracking slots.</td>
</tr>
<tr>
<td><strong>Projects</strong> (job costing &amp; time/expense)</td>
<td><strong>Xero Projects</strong> or combined COA / Tracking Category</td>
<td>Automated free tools typically do not migrate granular QuickBooks Online Project time/budget histories into Xero Projects.</td>
</tr>
<tr>
<td><strong>QuickBooks Online Tags</strong> (custom labels)</td>
<td><strong>No direct native equivalent</strong></td>
<td>Must be consolidated into one of the two Tracking Categories or exported for operational reference.</td>
</tr>
</tbody>
</table>

<h2>The 3-Dimension Problem: What Happens When You Use Classes, Locations, and Projects?</h2>

<p>Xero caps each organization at <strong>two active Tracking Categories</strong> (for example, <em>Department</em> and <em>Region</em>), with up to 100 active options inside each category. When a QuickBooks Online Plus or Advanced company uses only Classes and Locations, mapping is one-to-one.</p>

<p>When a business uses <strong>Classes + Locations + Projects</strong> (or custom QuickBooks Online Tags on top), you must decide before conversion which two dimensions belong on the financial statements and which should live in a dedicated sub-system:</p>

<ul>
<li><strong>Scenario A — Classes + Locations only:</strong> Map QuickBooks Online Classes to Tracking Category 1 and QuickBooks Online Locations to Tracking Category 2. Every historical P&amp;L line carries over cleanly.</li>
<li><strong>Scenario B — Classes + Projects (minimal Locations):</strong> Map Classes to Tracking Category 1, reserve Tracking Category 2 for active project/client codes (if under 100 active jobs), or set up open engagements inside Xero Projects at cutover.</li>
<li><strong>Scenario C — Sub-classes with 3+ hierarchy levels:</strong> Flatten parent:child QuickBooks Online sub-classes into concise naming pairs (e.g., <code>Retail - Toronto</code>) before conversion so Xero management reports stay readable without exceeding option limits.</li>
</ul>

<p>For a broader checklist of what migrates intact versus what needs manual setup, review <a href="/resources/blog/quickbooks-online-to-xero-conversion-what-transfers-and-what-doesnt"><strong>what transfers in a QuickBooks Online to Xero conversion</strong></a>.</p>

<h2>Pre-Migration Cleanup Checklist for Classes and Locations</h2>

<p>Automated conversion picks up whatever dimension hygiene exists inside QuickBooks Online. Cleaning these four items before export avoids broken departmental reports afterward:</p>

<ol>
<li><strong>Audit untagged prior-year transactions:</strong> Run a <em>Profit and Loss by Class</em> and <em>Profit and Loss by Location</em> in QuickBooks Online and inspect the <strong>Not Specified</strong> column so misclassified revenue does not persist into Xero.</li>
<li><strong>Merge duplicate or near-identical labels:</strong> Consolidate variations such as <code>North</code>, <code>North Region</code>, and <code>North - Old</code> inside QuickBooks Online first rather than importing duplicate tracking options.</li>
<li><strong>Watch the 100-option limit:</strong> Archive or merge dormant locations and one-off seasonal classes so active options inside each Xero Tracking Category stay well below 100.</li>
<li><strong>Align invoice-level versus line-level classes:</strong> If QuickBooks Online used whole-transaction Classes while line items mixed departments, normalize key recurring transactions prior to cutover.</li>
</ol>

<h2>Why Automated Tools Alone Often Miss Tracking Splits</h2>

<p>Standard free migration scripts frequently struggle when QuickBooks Online transactions split across multiple classes on the same invoice or bill, when credit notes reverse tagged revenue across fiscal periods, or when balance sheet accounts carry Location splits that Xero's Balance Sheet Tracking report expects cleanly coded on journals and AR/AP lines.</p>

<p>With <a href="/quickbooks-online-to-xero"><strong>WOW BookSwitch</strong></a> ($399 USD flat per file, delivered in 1–3 business days), every conversion undergoes AI comparison and human accountant validation—verifying not just headline Trial Balance totals, but departmental P&amp;L schedules by Class and Location against your QuickBooks Online source reports before handoff. Follow our complete <a href="/resources/blog/how-to-migrate-from-quickbooks-online-to-xero-step-by-step"><strong>QuickBooks Online to Xero step-by-step guide</strong></a> or <a href="/get-quote"><strong>request a free conversion quote</strong></a> to map your client's dimensions cleanly.</p>

<!-- FAQ: each "### question" below is followed by its answer -->

### 1. How many Tracking Categories does Xero support compared to QuickBooks Online?
<p>Xero supports up to two active Tracking Categories per organization, with up to 100 category options in each. QuickBooks Online supports separate Classes, Locations, and custom Tags simultaneously on higher tiers.</p>

### 2. Do QuickBooks Online sub-classes migrate intact into Xero?
<p>Xero Tracking Categories are flat lists rather than nested parent-child trees. Sub-classes must be flattened using clear naming prefixes (such as Division - Team) so comparative P&amp;L reports remain easy to group.</p>

### 3. What happens to QuickBooks Online Projects during a QuickBooks Online to Xero migration?
<p>General ledger revenue and cost transactions tied to projects transfer into Xero, but granular QuickBooks Online Project budgets, unbilled time logs, and project dashboards do not migrate natively and must be re-established in Xero Projects or an integrated job-costing app.</p>

### 4. Can we preserve both Balance Sheet and P&L tracking by Location in Xero?
<p>Yes, provided Tracking Categories are assigned consistently across bank, AR, AP, and journal entries at cutover. Accountant-guided review verifies that Balance Sheet opening positions match your QuickBooks Online Location reports.</p>

### 5. How much does WOW BookSwitch charge to migrate a multi-class QuickBooks Online file to Xero?
<p>WOW BookSwitch charges a flat $399 USD per file covering the current fiscal year plus three prior years, including Class/Location mapping checks, AI validation, accountant review, and 6 months of complimentary WOW Backup protection.</p>
