---
title: "QuickBooks Online to Xero Bank Feed & Uncleared Check Reconciliation Playbook"
seoTitle: "QuickBooks Online to Xero Bank Feed & Reconciliation Guide | WOW BookSwitch"
description: "Avoid duplicate bank statement lines and reconcile stale uncleared checks cleanly after your QuickBooks Online to Xero migration with this cutover playbook."
category: "QuickBooks Online → Xero"
published: "2026-12-01"
updated: "2026-12-01"
reviewer: "Vincenzo Schembri, CPA"
readMinutes: 6
image: "https://wowbookswitch.com/images/quickbooks-online-to-xero-bank-feed-uncleared-check-reconciliation.jpg"
lead: "Avoid duplicate bank statement lines and reconcile stale uncleared checks cleanly after your QuickBooks Online to Xero migration with this cutover playbook."
position: 10
---

<p><em>Published by WOW BookSwitch. Bank-feed cutover and reconciliation procedures reflect QuickBooks Online and Xero workflows as of December 2026.</em></p>

<p>Even when a <a href="/quickbooks-online-to-xero"><strong>QuickBooks Online to Xero migration</strong></a> finishes with an exact Trial Balance match, the first morning inside Xero's bank reconciliation screen often causes confusion. Historical transactions typically land in Xero as unreconciled account lines, prior uncleared checks look unpresented against the live bank balance, and picking the wrong bank-feed start date can pull duplicate transactions over the cutover week.</p>

<p>Follow this step-by-step bank-feed and uncleared-item playbook to turn on live feeds cleanly without throwing off cash balances in your first month-end close.</p>

<h2>Why Bank Balances Look Different on Day One in Xero</h2>

<p>In QuickBooks Online, each reconciled bank transaction carries a reconciled flag inside QuickBooks Online's register. When accounting data moves into Xero via API or conversion tools, Xero distinguishes sharply between two balances:</p>

<ul>
<li><strong>Statement Balance:</strong> Driven exclusively by imported bank feed lines (or manual CSV bank statements) and reconciled statement items.</li>
<li><strong>Balance in Xero (General Ledger):</strong> Driven by converted invoices, bills, spend money, receive money, and opening bank entries.</li>
</ul>

<p>Until you mark pre-cutover ledger entries or set your cutover statement baseline cleanly, Xero's <em>Statement Balance</em> starts at zero while your <em>Balance in Xero</em> holds the true reconciled cash position plus outstanding checks and deposits in transit.</p>

<h2>Pre-Cutover Preparation Inside QuickBooks Online</h2>

<p>Spend 30 minutes cleaning these four items in QuickBooks Online before your conversion backup runs:</p>

<ol>
<li><strong>Reconcile through the exact cutover date:</strong> Reconcile every checking, savings, and credit card account up to the last closed day before switch-over so zero old bank-feed queue items remain hanging in QuickBooks Online's <em>For Review</em> tab.</li>
<li><strong>Investigate checks older than 90–180 days:</strong> Void or write off genuinely stale uncleared checks or duplicate bank entries in QuickBooks Online rather than migrating dead clutter into Xero's reconciliation queue.</li>
<li><strong>Export your Final Reconciliation Summary &amp; Uncleared List:</strong> Save PDF copies of QuickBooks Online's last Reconciliation Report showing the exact closing bank statement balance alongside every legitimately outstanding check and deposit in transit.</li>
<li><strong>Pause QuickBooks Online automatic bank rules cleanly:</strong> Once the cutover lock is announced, stop accepting new QuickBooks Online feed matches past the cutoff timestamp.</li>
</ol>

<h2>Step-by-Step Cutover: Connecting Bank Feeds Without Duplicates</h2>

<p>Do not connect live bank feeds immediately before verifying the converted Trial Balance. Follow this exact sequence:</p>

<table>
<thead>
<tr>
<th>Cutover Step</th>
<th>What to Do in Xero</th>
<th>Why It Prevents Errors</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>1. Verify Converted Cash GL</strong></td>
<td>Match Xero Balance Sheet cash balances as of cutover against QuickBooks Online's final Trial Balance.</td>
<td>Confirms converted book cash matches QuickBooks Online before introducing live bank statement lines.</td>
</tr>
<tr>
<td><strong>2. Connect Direct Bank Feed</strong></td>
<td>Choose the bank-feed import start date strictly as <strong>Cutover Date + 1 Day</strong>.</td>
<td>Prevents importing statement lines already converted from QuickBooks Online history, eliminating duplicate cash rows.</td>
</tr>
<tr>
<td><strong>3. Handle Overlap Lines (If Any)</strong></td>
<td>If a bank auto-pushes 2–3 overlap days, select and <em>Delete Statement Line</em> (never delete the ledger entry).</td>
<td>Aligns Xero's Statement Balance to your QuickBooks Online closing statement balance immediately.</td>
</tr>
<tr>
<td><strong>4. Match Uncleared Checks When They Clear</strong></td>
<td>Wait for the outstanding check to hit the Xero bank feed, then click <em>Match</em> against the migrated QuickBooks Online bill payment or spend-money entry.</td>
<td>Preserves original expense dates in prior periods while clearing the outstanding item naturally.</td>
</tr>
</tbody>
</table>

<h2>What If Historical Migrated Transactions Show as "Unreconciled"?</h2>

<p>Depending on the conversion method used, historical QuickBooks Online entries inside Xero's Account Transactions tab may carry an <strong>Unreconciled</strong> status even though the ending GL balance is completely accurate. Do <strong>not</strong> re-import years of CSV bank statements to force green badges unless an engagement specifically requires line-level statement history inside Xero—doing so risks duplicating already-converted entries.</p>

<p>Instead, verify that each bank account's General Ledger balance ties to the penny against QuickBooks Online on the conversion date, connect your live bank feed starting on day one post-cutover, and reconcile cleanly moving forward using your exported QuickBooks Online PDF reconciliations as permanent prior-period proof.</p>

<p>With <a href="/quickbooks-online-to-xero"><strong>WOW BookSwitch</strong></a> ($399 USD flat per file, 1–3 business days), trained accountants tie out every cash register, undeposited funds clearing account, and credit card balance prior to delivery. Review our <a href="/resources/blog/how-to-migrate-from-quickbooks-online-to-xero-step-by-step"><strong>step-by-step QuickBooks Online to Xero guide</strong></a> or <a href="/get-quote"><strong>request a quote</strong></a> before scheduling your bank-feed switch-over.</p>

<!-- FAQ: each "### question" below is followed by its answer -->

### 1. Why do duplicate bank transactions appear after connecting a Xero bank feed?
<p>Duplicates happen when the Xero bank feed imports transactions dated on or before the conversion cutover date that already migrated as general ledger transactions from QuickBooks Online. Always start your live feed from the day after cutover.</p>

### 2. Do uncleared checks from QuickBooks Online match automatically in Xero?
<p>Yes, provided those uncleared checks migrated as open/unreconciled spend-money or bill-payment entries. When the check clears your bank after go-live, Xero's Find &amp; Match screen lets you link the bank line directly to the converted transaction.</p>

### 3. Does historical QuickBooks Online reconciliation status carry over to Xero automatically?
<p>Usually no. While balances and transactions transfer, Xero's bank statement audit log tracks only statement lines imported into Xero. Always export your QuickBooks Online Reconciliation Reports to PDF before closing QuickBooks Online.</p>

### 4. Should we manually upload old bank CSVs into Xero after migration?
<p>Only if pre-cutover bank lines are missing from your ledger or you intentionally opted for an opening-balances cutover. Uploading CSVs over an already-converted multi-year ledger will create duplicate transactions.</p>

### 5. How does WOW BookSwitch verify cash and credit card balances during QuickBooks Online to Xero migration?
<p>Every $399 USD conversion undergoes AI comparison plus human accountant review verifying that every bank, credit card, and undeposited funds balance ties out against your QuickBooks Online Trial Balance before go-live.</p>
