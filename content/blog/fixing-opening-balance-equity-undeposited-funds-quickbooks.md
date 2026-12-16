---
title: "Fixing Opening Balance Equity and Undeposited Funds After a QuickBooks Desktop to Online Migration"
seoTitle: "Fix Opening Balance and Undeposited Funds | WOW BookSwitch"
description: "Resolve unexplained Opening Balance Equity balances and stuck Undeposited Funds after a QuickBooks Desktop to QuickBooks Online migration with this cleanup guide."
category: "QuickBooks Desktop → QuickBooks Online"
published: "2026-12-08"
updated: "2026-12-08"
reviewer: "Vincenzo Schembri, CPA"
readMinutes: 6
image: "https://wowbookswitch.com/images/fixing-opening-balance-equity-undeposited-funds-quickbooks.webp"
lead: "Resolve unexplained Opening Balance Equity balances and stuck Undeposited Funds after a QuickBooks Desktop to QuickBooks Online migration with this cleanup guide."
position: 8
---

<p><em>Published by WOW BookSwitch. Cleanup and validation guidelines reflect QuickBooks Desktop and QuickBooks Online workflows as of December 2026.</em></p>

<p>Two balance sheet accounts cause more post-conversion confusion than almost anything else after a DIY <a href="/quickbooks-desktop-to-quickbooks-online"><strong>QuickBooks Desktop to QuickBooks Online migration</strong></a>: a mysterious non-zero balance sitting in <strong>Opening Balance Equity</strong>, and inflated balances trapped in <strong>Undeposited Funds</strong>.</p>

<p>Neither error happens randomly. Both signal either pre-existing QuickBooks Desktop bookkeeping shortcuts that transferred faithfully, or mapping mismatches created when automated self-service tools tried converting inventory, customer/vendor opening balances, or uncleared deposits across platforms.</p>

<h2>1. Why Opening Balance Equity Appears After Conversion</h2>

<p>In clean accrual-basis books, <strong>Opening Balance Equity</strong> should equal <strong>$0.00</strong> once initial startup balances are closed to Retained Earnings or Owner's Capital. After a conversion, non-zero balances appear for three common reasons:</p>

<table>
<thead>
<tr>
<th>Root Cause</th>
<th>How It Shows Up</th>
<th>How Accountants Correct It</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Legacy Balance Carried From Desktop</strong></td>
<td>QuickBooks Desktop already held an old balance in Opening Balance Equity prior to conversion.</td>
<td>Verify against your Desktop Balance Sheet; trace historical origin and reclassify via properly approved Retained Earnings or Equity correcting entries.</td>
</tr>
<tr>
<td><strong>Bank Feed or Opening Inventory Plug</strong></td>
<td>Opening bank balances or starting SKU values were entered when creating accounts before running conversion.</td>
<td>Remove duplicate starting balances and tie cash &amp; Inventory Asset cleanly back to the Desktop Trial Balance.</td>
</tr>
<tr>
<td><strong>Dropped Historical Transactions</strong></td>
<td>An automated tool imported only partial years and dropped plug balances into Opening Balance Equity to keep debits equal to credits.</td>
<td>Run a full-history validated conversion instead of patching incomplete automated imports.</td>
</tr>
</tbody>
</table>

<h2>2. How to Diagnose and Fix Stuck Undeposited Funds</h2>

<p><strong>Undeposited Funds</strong> acts as a temporary clearing account holding customer payments recorded on invoices before they are batched onto a bank deposit. If deposits in QuickBooks Desktop were previously recorded directly into revenue instead of grouping customer payments through Bank Deposits, Undeposited Funds balloons year after year—carrying phantom cash balances into QuickBooks Online.</p>

<ol>
<li><strong>Compare Undeposited Funds on both Balance Sheets:</strong> First check whether the QuickBooks Online balance already existed inside QuickBooks Desktop before conversion. If it matches Desktop identically, the problem is historical workflow cleanup rather than conversion corruption.</li>
<li><strong>Inspect the Undeposited Funds detail (Bank Deposit screen):</strong> Open <em>+ New &gt; Bank Deposit</em> in QuickBooks Online to see every sitting customer payment by date and customer name.</li>
<li><strong>Resolve duplicated revenue vs. truly pending deposits:</strong> Legitimate payments received yesterday should simply wait for the real bank deposit match. Old payments dating back months or years where cash was already deposited directly to income require careful clearing entries against the overstated income account so Profit and Loss is not double-taxed.</li>
</ol>

<p>Read our <a href="/resources/blog/migration-horror-stories-what-diy-conversions-actually-cost"><strong>DIY conversion cost breakdown</strong></a> for real examples of how unvalidated self-service migrations create days of cleanup work.</p>

<h2>When to Reconcile vs. When to Re-Convert Cleanly</h2>

<p>If your converted QuickBooks Online file shows just one or two isolated pre-existing Undeposited Funds items, targeted correcting entries take under an hour. However, if Opening Balance Equity jumped by thousands of dollars that never existed on your QuickBooks Desktop Balance Sheet—or if Accounts Receivable and Accounts Payable aging no longer agree—patching around a flawed automated migration often creates audit risk later.</p>

<p>At <a href="/quickbooks-desktop-to-quickbooks-online"><strong>WOW BookSwitch</strong></a> ($399 USD flat per file covering current plus three prior fiscal years, delivered in 1–3 business days), AI comparison flags any Opening Balance Equity drift, Undeposited Funds discrepancy, or Trial Balance variance before delivery, and trained accountants post documented correcting entries so your books tie out cleanly on day one. Explore <a href="/resources/blog/convert-quickbooks-desktop-to-online-diy-vs-validated"><strong>DIY vs. validated conversion</strong></a> or <a href="/get-quote"><strong>get a quote</strong></a> for your file.</p>

<!-- FAQ: each "### question" below is followed by its answer -->

### 1. Should Opening Balance Equity ever hold a permanent balance on the Balance Sheet?
<p>No. Opening Balance Equity is a temporary setup clearing account and should be resolved to $0.00 cleanly after verifying startup or prior-period balances.</p>

### 2. Why did Undeposited Funds move from QuickBooks Desktop to QuickBooks Online?
<p>Because Undeposited Funds is a live balance sheet asset account. If customer payments in QuickBooks Desktop were never cleared through Bank Deposits, the exact historical clearing balance carries across into QuickBooks Online.</p>

### 3. Can I just journal zero out Opening Balance Equity to Retained Earnings?
<p>Never post a blind plug journal before verifying why the balance exists. Confirm first that the new balance was not caused by missing historical transactions, duplicated opening bank entries, or mismatched inventory values.</p>

### 4. How do I stop Undeposited Funds from growing inside QuickBooks Online after migration?
<p>Train staff to match bank-feed deposits against grouped payments queued in Bank Deposit rather than booking incoming bank deposits directly to Sales revenue accounts.</p>

### 5. Does WOW BookSwitch verify Opening Balance Equity and Undeposited Funds during conversion?
<p>Yes. Every $399 USD conversion undergoes automated AI checks and trained accountant review tying Trial Balance, Balance Sheet, and Profit and Loss figures to QuickBooks Desktop before handover.</p>
