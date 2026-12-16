---
title: "Migrating Inventory & COGS From QuickBooks Online to Xero Without Margin Errors"
seoTitle: "QuickBooks Online to Xero Inventory & COGS Migration Guide | WOW BookSwitch"
description: "Understand QuickBooks Online FIFO vs Xero tracked inventory limits (4,000 items), opening valuation journals, and SKU cleanup before migrating inventory to Xero."
category: "QuickBooks Online → Xero"
published: "2026-12-01"
updated: "2026-12-01"
reviewer: "Vincenzo Schembri, CPA"
readMinutes: 6
image: "https://wowbookswitch.com/images/migrating-inventory-cogs-quickbooks-online-to-xero.jpg"
lead: "Understand QuickBooks Online FIFO vs Xero tracked inventory limits (4,000 items), opening valuation journals, and SKU cleanup before migrating inventory to Xero."
position: 11
---

<p><em>Published by WOW BookSwitch. Inventory migration architecture reflects QuickBooks Online Plus/Advanced and Xero native inventory limits as of December 2026.</em></p>

<p>Moving service-business books from QuickBooks Online to Xero is relatively predictable. Moving product, wholesale, or ecommerce books carrying perpetual inventory is a different story. QuickBooks Online and Xero calculate unit cost differently, enforce different SKU ceilings, and restrict direct adjustments to the Inventory Asset control account—making inventory one of the fastest ways a <a href="/quickbooks-online-to-xero"><strong>QuickBooks Online to Xero conversion</strong></a> can distort gross margins if handled carelessly.</p>

<h2>FIFO vs. Weighted Average Cost: The Core Accounting Shift</h2>

<p>Understanding how each platform values stock on hand avoids unpleasant Cost of Goods Sold (COGS) surprises after cutover:</p>

<table>
<thead>
<tr>
<th>Feature</th>
<th>QuickBooks Online (Plus / Advanced)</th>
<th>Xero Native Tracked Inventory</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Costing Method</strong></td>
<td><strong>FIFO</strong> (First-In, First-Out)</td>
<td><strong>Average Cost</strong> (weighted moving average)</td>
</tr>
<tr>
<td><strong>Practical SKU Limit</strong></td>
<td>Supports large item catalogs cleanly on Advanced</td>
<td>Recommended ceiling of <strong>4,000 tracked items</strong></td>
</tr>
<tr>
<td><strong>Negative Stock Quantities</strong></td>
<td>Allowed temporarily (triggers FIFO cost recalculations later)</td>
<td><strong>Blocked</strong> on tracked invoices unless stock is on hand</td>
</tr>
<tr>
<td><strong>Manual Journal Entries to Inventory</strong></td>
<td>Possible via Inventory Qty Adjustment or journals</td>
<td><strong>Restricted</strong> on system Inventory Asset accounts for tracked items</td>
</tr>
</tbody>
</table>

<h2>The 3 Biggest Inventory Traps in a QuickBooks Online to Xero Conversion</h2>

<h3>1. Negative Quantities at Cutover</h3>
<p>QuickBooks Online allows staff to invoice out inventory before entering vendor bills, creating temporary negative SKU quantities. Xero's tracked inventory engine strictly forbids selling below zero quantity on tracked items. If negative inventory is not cleaned up prior to export, automated scripts either skip those invoice lines or convert items as untracked, breaking stock counts.</p>

<h3>2. Exceeding Xero's 4,000 Tracked Item Threshold</h3>
<p>Businesses with thousands of obsolete SKUs, seasonal variants, or assemblies often cross Xero's 4,000-tracked-item ceiling. Before converting, determine whether inactive SKUs should remain untracked for historical line reporting or whether the business needs a dedicated inventory add-on (such as Cin7 Core, Unleashed, or Katana) connected to Xero for multi-warehouse or manufacturing workflows.</p>

<h3>3. Discrepancies Between Inventory Valuation Summary and Balance Sheet</h3>
<p>Whenever accountants previously posted manual journal entries directly into QuickBooks Online's Inventory Asset account instead of using item adjustments, the subledger Valuation Summary diverges from the Balance Sheet GL total. That variance must be reconciled before migrating so Xero's opening stock valuation ties to the Inventory Asset control balance cleanly.</p>

<h2>Best-Practice Inventory Migration Sequence</h2>

<ol>
<li><strong>Resolve negative quantities in QuickBooks Online:</strong> Enter missing vendor bills or post dated Inventory Quantity Adjustments prior to cutover so every active SKU holds a zero or positive balance.</li>
<li><strong>Archive dead SKUs &amp; standardize item codes:</strong> Xero requires unique item codes (maximum 30 characters). Rename duplicates and mark obsolete items inactive before extraction.</li>
<li><strong>Tie Valuation Summary to Balance Sheet:</strong> Export QuickBooks Online's <em>Inventory Valuation Summary</em> as of the cutover date and confirm total cost matches the Balance Sheet Inventory Asset account.</li>
<li><strong>Reconnect ecommerce or inventory apps after validation:</strong> Keep Shopify, Amazon, WooCommerce, or Cin7 integrations paused until Xero opening stock values and COGS accounts match QuickBooks Online reports (see <a href="/resources/blog/quickbooks-online-to-xero-conversion-what-transfers-and-what-doesnt"><strong>what transfers from QuickBooks Online to Xero</strong></a>).</li>
</ol>

<p>With <a href="/quickbooks-online-to-xero"><strong>WOW BookSwitch</strong></a> ($399 USD flat per file, 1–3 business days), trained accountants verify Inventory Asset balances, Cost of Goods Sold totals, and SKU opening positions against QuickBooks Online source reports before delivery. Check our <a href="/resources/blog/how-much-does-quickbooks-online-to-xero-migration-cost"><strong>QuickBooks Online to Xero cost &amp; timeline breakdown</strong></a> or <a href="/get-quote"><strong>request a migration quote</strong></a> for your inventory file.</p>

<!-- FAQ: each "### question" below is followed by its answer -->

### 1. Why does Inventory Asset sometimes fail to match after a QuickBooks Online to Xero migration?
<p>Mismatches happen because QuickBooks Online uses FIFO while Xero uses weighted average cost, or because historical negative quantities and manual journals caused QuickBooks Online's subledger valuation to differ from its Balance Sheet control account.</p>

### 2. Does Xero support FIFO inventory costing natively?
<p>No. Xero's built-in tracked inventory uses weighted average cost. Companies strictly requiring FIFO valuation, serial/lot tracking, or multi-warehouse assemblies pair Xero with specialized cloud inventory apps like Cin7 Core or Unleashed.</p>

### 3. What should we do if we have more than 4,000 SKUs in QuickBooks Online?
<p>Archive discontinued items as untracked or connect a dedicated Xero inventory management integration rather than overloading Xero's native tracked-item table beyond its recommended 4,000-item limit.</p>

### 4. Will my QuickBooks Online Product & Service categories and pricing migrate into Xero?
<p>Active item codes, descriptions, unit prices, and linked income/COGS/asset accounts transfer cleanly when SKU codes are unique and within Xero's 30-character item code limit.</p>

### 5. How does WOW BookSwitch validate inventory and COGS accuracy?
<p>Our AI validation and accountant review reconcile your Balance Sheet Inventory Asset balance, Profit and Loss COGS totals, and cutover Trial Balance against QuickBooks Online before handoff.</p>
