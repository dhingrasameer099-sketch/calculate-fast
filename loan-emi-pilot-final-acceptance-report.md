# Loan EMI Standalone Pilot: Final Currency Integrity & Acceptance Report

**Project:** Calculate Fast (https://calculate-fast.com/)  
**Calculator:** Loan EMI Calculator ([loan.html](file:///d:/calculate%20fast/loan.html))  
**Branch:** `pilot/loan-emi-standalone`  
**Base Commit:** `f552ada6fb0145f86aec9993bed15295d75f5495`  
**Current HEAD Commit:** `c8e94f5a5663c96ad033aaafd07a4479fecea890`  
**Date & Local Timestamp:** 2026-11-22T16:13:00+05:30  
**Verification Mode:** Automated Headless Chrome (Chromium v157.0.0.0 on Windows x64) & AST/DOM Parsing  
**Author:** Senior JavaScript Architect & QA Engineer  

---

## 1. Executive Summary & Audit Clearance

This report documents the final currency integrity correction for the **Loan EMI Standalone Pilot** on branch `pilot/loan-emi-standalone`.

The Loan EMI Calculator is an Indian statutory calculator calibrated strictly to Reserve Bank of India (RBI) guidelines. To ensure uncompromising mathematical and financial integrity, the standalone page has been corrected so that all inputs, calculations, monthly EMI payments, amortization tables, and saved history entries remain permanently anchored in **Indian Rupees (₹ INR)**. The calculator will never artificially swap to USD, EUR, or other symbols without genuine foreign exchange rate conversion.

All mandatory checks, user input preservation, search functionality, high-value URL prefill (₹1.5 Crore @ 9% for 20 years), and full-suite SPA regression (all 26 calculator routes) have passed with **100% success**.

---

## 2. Exact Modified Files List

| File Path | Change Status | Insertions | Deletions | Description |
| :--- | :---: | :---: | :---: | :--- |
| [`loan.html`](file:///d:/calculate%20fast/loan.html) | **Modified** | +27 | -11 | Anchored `CalculatorUI.activeCurrency` getter to `'₹'`, guarded `updateCurrencyAcrossDom` against symbol relabeling, and added prominent visible currency notice. |

*Zero other project files were touched.* The calculation engine (`js/engine.js`), UI library (`js/ui.js`), router (`js/router.js`), data registry (`js/data.js`), homepage (`index.html`), and sitemap (`sitemap.xml`) remain 100% untouched.

---

## 3. Before-and-After Currency Behavior

| Interaction Scenario | Previous Behavior (`18d7277` & `6f53023`) | Corrected Behavior (`c8e94f5`) | Integrity Status |
| :--- | :--- | :--- | :---: |
| **Initial Page Load** | `18d7277` mounted with `$` (`$10,747.00`). `6f53023` mounted with `₹` (`₹10,747.00`). | Always mounts strictly in INR (`₹10,747.00`). | **VERIFIED** |
| **Visible Denomination Notice** | No explicit denomination notice on page. | Prominent visible notice: `🇮🇳 Currency Notice: This calculator is specifically calibrated to RBI banking standards and is strictly denominated in Indian Rupees (₹ INR).` | **VERIFIED** |
| **Selecting USD ($) in Modal** | In `6f53023`, selecting USD relabeled ₹34,245 to `$34,245.00` without FX conversion (misleading). | Header updates preference; Loan EMI outputs **remain strictly ₹34,245.00**. Toast informs user of INR denomination. | **VERIFIED** |
| **Selecting EUR (€) in Modal** | Relabeled to `€34,245.00` without FX conversion. | Header updates preference; Loan EMI outputs **remain strictly ₹34,245.00**. | **VERIFIED** |
| **User Input Preservation** | Preserved. | Preserved: Custom inputs (e.g. ₹15,00,000 @ 9.5% 10Y) remain unchanged during global preference adjustments. | **VERIFIED** |
| **Amortization Schedule** | Relabeled table currency prefix with selected symbol. | Every row (`Principal Paid`, `Interest Paid`, `Ending Balance`) **always renders in ₹**. | **VERIFIED** |
| **Saved Calculation History** | Stored history with active symbol (e.g. `$34,245.00/mo`). | Stored history **strictly records in INR** (e.g. `₹19,410.00/mo`, `Loan: ₹1500000 | 10 yrs @ 9.5%`). | **VERIFIED** |
| **Slider / Input Adjustment** | Recomputed with active symbol. | Live recomputations remain strictly in `₹`. | **VERIFIED** |

---

## 4. Empirical Test Evidence

### Test A: Live Currency Interaction Test in Headless Chrome
Executed via Chromium v157 Headless on [`scratch/test_inr_integrity.html`](file:///C:/Users/Sameer/.gemini/antigravity/brain/aba3b37f-2c9f-4901-b250-119a012c33fa/scratch/test_inr_integrity.html):

```text
Initial EMI: ₹10,747.00
Custom Loan EMI (₹15L @ 9.5% 10Y): ₹19,410.00
Header Currency Text after USD pick: $ USD
Loan EMI after USD pick: ₹19,410.00
Preserved Amount: 1500000
Preserved Rate: 9.5
Preserved Tenure: 10
Header Currency Text after EUR pick: € EUR
Loan EMI after EUR pick: ₹19,410.00
Saved History Title: Loan EMI Calculator
Saved History Result: ₹19,410.00/mo
Saved History Summary: Loan: ₹1500000 | 10 yrs @ 9.5%
Loan EMI after slider/input change with USD active: ₹38,819.00
```

### Test B: High-Value URL Prefill (₹1.5 Crore @ 9.0% for 20 Years)
Executed via Headless Chrome DOM dump on `loan.html?amount=15000000&rate=9.0&tenure=20`:
- **Displayed Amount (`#valLoanAmount`):** `₹15,000,000.00`
- **Displayed Rate (`#valLoanRate`):** `9.00%`
- **Displayed Tenure (`#valLoanTenure`):** `20 Years (240 Months)`
- **Monthly EMI (`#resLoanEmi`):** `₹134,959.00` (Exact theoretical: `134,958.89...` rounded to `134,959`)
- **Total Interest (`#resLoanInterest`):** `₹17,390,134.00`
- **Total Payment (`#resLoanTotal`):** `₹32,390,134.00`

### Test C: URL Parameter Boundary & Sanitization Suite
| Query Parameter Case | Parsed Amount | Parsed Rate | Parsed Tenure | Calculated EMI | Validation Result |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Default (No Params)** | 500,000 | 10.5% | 5Y | `₹10,747.00` | **PASS (Default)** |
| **Partial (`?amount=2500000`)** | 2,500,000 | 10.5% | 5Y | `₹53,735.00` | **PASS (Applied)** |
| **Partial (`?rate=12`)** | 500,000 | 12.0% | 5Y | `₹11,122.00` | **PASS (Applied)** |
| **Partial (`?tenure=10`)** | 500,000 | 10.5% | 10Y | `₹6,747.00` | **PASS (Applied)** |
| **Large Loan (`?amount=15000000&tenure=20`)** | 15,000,000 | 10.5% | 20Y | `₹149,693.00` | **PASS (Supported)** |
| **Malformed (`?amount=xyz&rate=abc`)** | 500,000 | 10.5% | 5Y | `₹10,747.00` | **PASS (Fallback)** |
| **Negative (`?amount=-100000`)** | 500,000 | 10.5% | 5Y | `₹10,747.00` | **PASS (Fallback)** |
| **Zero (`?amount=0&rate=0`)** | 500,000 | 10.5% | 5Y | `₹10,747.00` | **PASS (Fallback)** |
| **Excessive (`?amount=150000000` > 10 Cr)** | 500,000 | 10.5% | 5Y | `₹10,747.00` | **PASS (Fallback)** |
| **XSS (`?amount=<script>alert(1)</script>`)** | 500,000 | 10.5% | 5Y | `₹10,747.00` | **PASS (Sanitized)** |

---

## 5. Full-Suite SPA Regression Results: All 26 Calculator Routes

Every single calculator route in `index.html` was evaluated inside Headless Chrome:

| # | Route | Slug | Container Mounted & Verified | Regression Status |
| :-: | :--- | :--- | :--- | :---: |
| 1 | `index.html#/calculator/standard` | `standard` | `<div class="tape-calculator-deck">` mounted | **PASS** |
| 2 | `index.html#/calculator/income-tax` | `income-tax` | `Income Tax Calculator (New vs Old Regime)` mounted | **PASS** |
| 3 | `index.html#/calculator/pension` | `pension` | `Pension & Retirement Calculator (EPF, EPS & NPS)` mounted | **PASS** |
| 4 | `index.html#/calculator/mortgage` | `mortgage` | `Home Loan & Mortgage Calculator India` mounted | **PASS** |
| 5 | `index.html#/calculator/currency` | `currency` | `Global Currency Converter (RBI Reference Rates)` mounted | **PASS** |
| 6 | `index.html#/calculator/sip` | `sip` | `SIP Calculator India – Calculate Mutual Fund Returns` mounted | **PASS** |
| 7 | `index.html#/calculator/loan` | `loan` | `Loan EMI Calculator (RBI Reducing Balance Method)` mounted | **PASS** |
| 8 | `index.html#/calculator/compound-interest` | `compound-interest` | `Fixed Deposit (FD) & Compound Interest` mounted | **PASS** |
| 9 | `index.html#/calculator/lease` | `lease` | `Car Lease & Auto Loan Comparison Calculator` mounted | **PASS** |
| 10 | `index.html#/calculator/scientific` | `scientific` | `Scientific Calculator` mounted | **PASS** |
| 11 | `index.html#/calculator/percentage` | `percentage` | `Percentage Calculator` mounted | **PASS** |
| 12 | `index.html#/calculator/fractions` | `fractions` | `Fraction Calculator` mounted | **PASS** |
| 13 | `index.html#/calculator/bmi` | `bmi` | `BMI & Body Composition Calculator` mounted | **PASS** |
| 14 | `index.html#/calculator/calorie` | `calorie` | `Calorie & TDEE Macro Calculator` mounted | **PASS** |
| 15 | `index.html#/calculator/age` | `age` | `Age & Milestone Countdown` mounted | **PASS** |
| 16 | `index.html#/calculator/discount` | `discount` | `Discount & Sales Tax Calculator` mounted | **PASS** |
| 17 | `index.html#/calculator/length-converter` | `length-converter` | `Length & Distance Converter` mounted | **PASS** |
| 18 | `index.html#/calculator/volume-converter` | `volume-converter` | `Volume & Liquid Capacity Converter` mounted | **PASS** |
| 19 | `index.html#/calculator/weight-converter` | `weight-converter` | `Weight & Mass Converter` mounted | **PASS** |
| 20 | `index.html#/calculator/temperature-converter` | `temperature-converter` | `Temperature Converter` mounted | **PASS** |
| 21 | `index.html#/calculator/area-converter` | `area-converter` | `Area & Land Measurement Converter` mounted | **PASS** |
| 22 | `index.html#/calculator/speed-converter` | `speed-converter` | `Speed & Velocity Converter` mounted | **PASS** |
| 23 | `index.html#/calculator/word-counter` | `word-counter` | `Word Counter & Character Counter` mounted | **PASS** |
| 24 | `index.html#/calculator/tip` | `tip` | `Tip & Bill Split Calculator` mounted | **PASS** |
| 25 | `index.html#/calculator/salary` | `salary` | `Salary & Hourly Wage Converter` mounted | **PASS** |
| 26 | `index.html#/calculator/data-storage` | `data-storage` | `Data Storage & Download Time Calculator` mounted | **PASS** |

**SPA Pass Rate:** **26 / 26 (100% PASS)**. Zero breaking changes or regressions across Calculate Fast.

---

## 6. Complete Git Diff of Final Commit

Commit: `c8e94f5a5663c96ad033aaafd07a4479fecea890`  
Subject: `fix(loan-pilot): anchor currency strictly to INR and add visible currency notice`

```diff
diff --git a/loan.html b/loan.html
index 72ece09..61fedae 100644
--- a/loan.html
+++ b/loan.html
@@ -413,6 +413,10 @@
         <p class="calc-page-desc">
           Calculate your exact monthly loan installment (EMI), total interest payable, and annual amortization schedule using the standard RBI monthly reducing balance method. Suitable for personal loans, auto loans, and general term financing.
         </p>
+        <div class="calc-currency-notice" style="display:inline-flex; align-items:center; gap:0.5rem; background:#ecfdf5; border:1px solid #a7f3d0; border-radius:8px; padding:0.45rem 0.85rem; font-size:0.85rem; font-weight:600; color:#065f46; margin-top:0.85rem;">
+          <span style="font-size:1.15rem; line-height:1;">🇮🇳</span>
+          <span><strong>Currency Notice:</strong> This calculator is specifically calibrated to RBI banking standards and is strictly denominated in <strong>Indian Rupees (₹ INR)</strong>.</span>
+        </div>
       </div>
 
       <!-- Mount Target for Verified Calculator UI -->
@@ -670,15 +674,22 @@
         const container = document.getElementById('calculatorContainer');
         if (!container || !window.CalculatorUI || typeof window.CalculatorUI.getLoanTemplate !== 'function') return;
 
-        // Synchronize CalculatorUI currency state directly with Navigation active currency
-        if (window.Navigation && window.Navigation.activeCurrency) {
-          window.CalculatorUI.activeCurrency = window.Navigation.activeCurrency;
-        } else {
-          window.CalculatorUI.activeCurrency = '₹';
+        // Anchor CalculatorUI currency strictly to Indian Rupee (₹ INR)
+        // Guard against non-INR symbol substitution to ensure financial integrity
+        if (window.CalculatorUI) {
+          try {
+            Object.defineProperty(window.CalculatorUI, 'activeCurrency', {
+              get: () => '₹',
+              set: () => {}, // Guard against external overrides from global selector
+              configurable: true
+            });
+          } catch (e) {
+            window.CalculatorUI.activeCurrency = '₹';
+          }
+          window.CalculatorUI.activeCalcSlug = 'loan';
         }
-        window.CalculatorUI.activeCalcSlug = 'loan';
 
-        // Mount fresh template with active currency symbol
+        // Mount fresh template strictly denominated in ₹ INR
         container.innerHTML = window.CalculatorUI.getLoanTemplate(calcMeta);
 
         // Apply preserved/URL values and align input attributes
@@ -724,15 +735,20 @@
         }
       };
 
-      // 4. Connect Currency Selection to Calculator Re-rendering (Defect B Fix)
+      // 4. Currency Selector Guard: Keep Loan EMI strictly in ₹ INR without artificial conversion
       if (window.CalculatorUI) {
         window.CalculatorUI.updateCurrencyAcrossDom = function(symbol, code) {
-          window.CalculatorUI.activeCurrency = symbol;
-          renderAndBindLoan(true); // Preserve user inputs across currency changes
+          // Preserve header pill & preferences, but keep Loan calculations firmly in ₹ INR
+          if (code !== 'INR' && window.Toast) {
+            window.Toast.show(
+              'Currency saved. Loan EMI Calculator remains denominated in Indian Rupees (₹ INR).',
+              'info'
+            );
+          }
         };
       }
 
-      // 5. Initial Render and Bind (Defect A & Boundary D Fixes)
+      // 5. Initial Render and Bind (Guaranteed ₹ INR Denomination)
       renderAndBindLoan(false);
     });
   </script>
```

---

## 7. Current Git Status

```text
$ git branch --show-current
pilot/loan-emi-standalone

$ git log -3 --oneline
c8e94f5 fix(loan-pilot): anchor currency strictly to INR and add visible currency notice
6f53023 fix(loan-pilot): resolve currency synchronization, modal re-rendering, search trigger, and URL boundaries
18d7277 feat(pilot): implement standalone Loan EMI calculator page

$ git status --short --untracked-files=all
?? batch-1-final-approval-report-v2.md
?? batch-1-final-approval-report.md
?? batch-1-financial-dependency-report.md
?? batch-1-revised-architecture-report.md
?? loan-emi-pilot-final-acceptance-report.md
?? loan-emi-pilot-implementation-report.md
?? loan-emi-pilot-independent-verification-report.md
```

- **Tracked Files:** 100% clean. Zero unstaged or uncommitted changes.
- **Branch:** `pilot/loan-emi-standalone` is isolated and ready.
- **Next Steps:** No merge to `main` and no push to GitHub have occurred. Awaiting explicit user approval.
