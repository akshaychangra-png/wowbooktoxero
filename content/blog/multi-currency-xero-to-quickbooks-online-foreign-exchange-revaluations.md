---
cover: "xero-multi-currency-invoices"
coverAlt: "Dollar and euro coins surround an invoice during a multi-currency move from Xero to QuickBooks Online."
title: "Multi-Currency Xero to QuickBooks Online Conversion: Revaluations, Foreign Exchange Gains, and Open Invoices"
seoTitle: "Multi-Currency Xero to QuickBooks FX Guide | WOW BookSwitch"
description: "Manage multi-currency revaluations, realized and unrealized foreign exchange gains, and open foreign invoices when converting Xero to QuickBooks Online."
category: "Xero → QuickBooks Online"
published: "2026-12-11"
updated: "2026-12-11"
reviewer: "Vincenzo Schembri, CPA"
readMinutes: 6
image: "https://wowbookswitch.com/images/multi-currency-xero-to-quickbooks-online-foreign-exchange-revaluations.webp"
lead: "Manage multi-currency revaluations, realized and unrealized foreign exchange gains, and open foreign invoices when converting Xero to QuickBooks Online."
position: 3
---

<p><em>Published by WOW BookSwitch. Multi-currency handling reflects Xero Established and QuickBooks Online Essentials, Plus, and Advanced workflows as of December 2026.</em></p>

<p>Converting single-currency Xero organizations follows predictable mapping paths. Converting multi-currency businesses—companies billing customers or paying suppliers in USD, CAD, EUR, GBP, or AUD alongside a different home currency—exposes one of the sharpest technical gaps in cloud accounting: how Xero and QuickBooks Online handle <strong>foreign exchange revaluations</strong> and <strong>open foreign-currency subledgers</strong>.</p>

<p>If multi-currency settings are rushed during a <a href="/xero-to-quickbooks-online"><strong>Xero to QuickBooks Online conversion</strong></a>, home-currency Balance Sheet totals drift while open foreign invoices lose their historical exchange rates upon collection.</p>

<h2>How Xero and QuickBooks Online Track Foreign Exchange Differently</h2>

<p>Xero calculates dynamic, automated period-end currency revaluations in reporting without posting permanent monthly revaluation journals unless manually recorded, whereas QuickBooks Online requires explicit home-currency exchange rates per transaction plus periodic <strong>Home Currency Adjustments</strong> for open foreign AR, AP, and bank balances.</p>

<table>
<thead>
<tr>
<th>Multi-Currency Element</th>
<th>Xero Handling</th>
<th>QuickBooks Online Requirement</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Home Currency Lock</strong></td>
<td>Set permanently inside Xero Financial Settings at creation.</td>
<td>Must enable Multi-Currency and verify identical Home Currency in QuickBooks Online <strong>before importing any transaction</strong> (irreversible once active).</td>
</tr>
<tr>
<td><strong>Open Foreign Invoices &amp; Bills</strong></td>
<td>Retains original currency amount plus invoice-date XE spot rate.</td>
<td>Requires matching foreign currency contact profile, original invoice FX rate, and verified base-currency AR/AP total.</td>
</tr>
<tr>
<td><strong>Realized FX Gains &amp; Losses</strong></td>
<td>Posted automatically upon matching invoice payment at settlement rate.</td>
<td>Converted payment entries must tie cleanly to historical Exchange Gain or Loss GL accounts.</td>
</tr>
<tr>
<td><strong>Unrealized Revaluations</strong></td>
<td>Calculated dynamically inside Balance Sheet &amp; Unrealized Gains report views.</td>
<td>Requires clean Home Currency Adjustment verification so year-end financial statements tie to prior filings.</td>
</tr>
</tbody>
</table>

<h2>4 Multi-Currency Pitfalls to Check Before Cutover</h2>

<ul>
<li><strong>Multi-currency disabled on destination file:</strong> Turning on multi-currency inside QuickBooks Online after posting any single entry permanently alters system behavior—and Simple Start does not support multi-currency at all (Essentials, Plus, or Advanced is required).</li>
<li><strong>Foreign currency bank accounts mapped as home-currency GL accounts:</strong> Every USD, EUR, or GBP bank account or credit card in Xero must carry the identical foreign currency assignment inside QuickBooks Online prior to importing bank histories.</li>
<li><strong>Dual-role foreign contacts:</strong> Because QuickBooks Online forbids identical Customer and Vendor display names, foreign counterparties serving both roles must split cleanly with matching currency tags intact on each split profile.</li>
<li><strong>Unreconciled inter-currency transfers:</strong> Funds transferred directly between a CAD checking account and a USD bank account inside Xero require explicit dual-rate verification so realized spreads do not distort cash balances.</li>
</ul>

<h2>Clean Conversion Sequence for Multi-Currency Xero Files</h2>

<ol>
<li><strong>Confirm destination subscription and Home Currency:</strong> Provision QuickBooks Online Essentials, Plus, or Advanced, verify Home Currency matches Xero identically, and activate every foreign currency needed.</li>
<li><strong>Export Xero Aged Receivables and Payables in both currencies:</strong> Export reports showing <em>both transaction currency totals and home-currency equivalents</em> as of cutover for full validation parity.</li>
<li><strong>Verify realized vs. unrealized FX accounts:</strong> Align historical Exchange Gain/Loss accounts on the Profit and Loss and confirm prior-year unrealized revaluation adjustments match filed financial statements.</li>
<li><strong>Validate foreign cash &amp; subledgers prior to go-live:</strong> Check that every foreign bank balance, open AR invoice, and open AP bill inside QuickBooks Online agrees in both foreign currency and home currency against Xero.</li>
</ol>

<p>Explore structural contact considerations in <a href="/resources/blog/xero-contacts-tracking-categories-to-quickbooks-online"><strong>mapping Xero Contacts to QuickBooks Online</strong></a> and check <a href="/resources/blog/xero-to-quickbooks-online-pre-cutover-trial-balance-validation-checklist"><strong>our Trial Balance validation checklist</strong></a>.</p>

<h2>Managed Multi-Currency Validation With WOW BookSwitch</h2>

<p>Multi-currency conversions require more than flat CSV imports. <a href="/xero-to-quickbooks-online"><strong>WOW BookSwitch</strong></a> converts multi-currency Xero organizations to QuickBooks Online for a flat <strong>$399 USD per file</strong> (covering current plus three prior fiscal years in 1–3 business days, with 15% volume discounts at 30+ files)—combining AI verification with trained accountant review to validate foreign subledgers, Exchange Gain/Loss accounts, and Trial Balance parity before handover, plus six months of complimentary WOW Backup protection. <a href="/get-quote"><strong>Request a quote</strong></a> for your multi-currency file.</p>

<!-- FAQ: each "### question" below is followed by its answer -->

### 1. Can I turn on Multi-Currency in QuickBooks Online after importing data from Xero?
<p>No. QuickBooks Online's Home Currency and Multi-Currency feature must be enabled and verified before any conversion data loads, and cannot be disabled once turned on.</p>

### 2. Which QuickBooks Online plans support multi-currency conversion from Xero?
<p>Multi-currency is supported on QuickBooks Online Essentials, Plus, and Advanced. QuickBooks Online Simple Start does not support multi-currency accounting.</p>

### 3. Do open foreign-currency invoices keep their original currency and exchange rates?
<p>When converted properly through validated multi-currency pipelines, open AR invoices and AP bills retain both original foreign-currency balances and transaction exchange rates so subsequent payments compute realized gains accurately.</p>

### 4. Why does home-currency Trial Balance sometimes drift on automated multi-currency conversions?
<p>Drift occurs when scripts convert only transaction currency figures without preserving original spot rates, inter-currency bank transfers, or Xero unrealized FX revaluation balances.</p>

### 5. Does WOW BookSwitch charge extra for multi-currency Xero to QuickBooks Online conversions?
<p>No. Multi-currency handling, AI comparison, and trained accountant validation are included inside the flat $399 USD per-file rate.</p>
