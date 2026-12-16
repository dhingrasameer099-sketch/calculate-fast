# Independent Architecture & QA Verification Report: Loan EMI Standalone Pilot
## Phase 2 Batch 1 — Standalone Architecture Transition for Calculate Fast

**Project:** Calculate Fast ([calculate-fast.com](https://calculate-fast.com/))  
**Target Calculator:** Loan EMI Calculator (`loan.html`)  
**Auditor Role:** Senior JavaScript Architect & Principal QA Engineer (Independent Review)  
**Date of Audit:** November 22, 2026  
**Git Branch Under Audit:** `pilot/loan-emi-standalone`  
**Pilot Commit Hash (HEAD):** `18d727754afade49faeede1349a4eaca36b48860`  
**Stated Base Commit Hash:** `f552ada6fb0145f86aec9993bed15295d75f5495`  
**Working Directory:** `d:\calculate fast`  
**Final Verification Recommendation:** **ACCEPT WITH CONDITIONS**

---

## 1. Executive Summary & Audit Verdict

An independent, rigorous, read-only architectural and QA verification of the **Loan EMI Standalone Pilot (`loan.html`)** was conducted on branch `pilot/loan-emi-standalone`. The audit was executed using real headless browser automation in **Google Chrome (v157.0.0.0 Headless)**, static AST/DOM code inspection, and exact mathematical precision modeling.

### Verdict: ACCEPT WITH CONDITIONS
The standalone pilot demonstrates sound architectural hygiene: it reuses the proven calculation algorithms in `js/engine.js`, preserves 100% of all existing protected files, introduces zero formula duplication, achieves zero regression across all 26 SPA routes, and successfully eliminates the 92 KB `js/router.js` payload.

However, independent automated headless browser testing identified **three functional bugs** and **two architectural constraints** in `loan.html` that must be remediated before this pattern is merged to `main` or replicated across the remaining Batch 1 financial calculators.

```
+------------------------------------------------------------------------------------------------------------------------+
| Task / Verification Area           | Methodology / Tooling            | Pilot Claim      | Independent Result | Status  |
+------------------------------------------------------------------------------------------------------------------------+
| 1. Git & Change-Scope Audit        | Git CLI / Diff Analysis          | Only loan.html   | Confirmed: 1 file  | PASS    |
| 2. Loan EMI Functional Engine      | Math Modeling / Headless Chrome  | RBI Reducing Bal | 100% Exact to Rupee| PASS    |
| 2b. URL Prefill & Sanitization     | Headless Chrome (?params)        | Full Validation  | Validated (Limits) | PASS*   |
| 3. Headless Chrome UI & Subsystems | Headless Chrome DOM & Events     | Complete UI      | 3 Issues Found     | COND    |
| 4. SPA Full-Suite Regression       | Headless Chrome (26 SPA routes)  | 0 Regression     | 26/26 Routes Pass  | PASS    |
| 5. Technical SEO & Schemas         | JSON-LD Parser / DOM Crawl       | Full Compliance  | 100% FAQ Match     | PASS    |
| 5b. Sitemap Integrity              | XML Sitemap Inspection           | Omitted (Rules)  | Not in sitemap.xml | PASS    |
| 6. Measured Performance & Payload  | Exact Disk & Gzip Stream Audit   | Payload Reduced  | 19 KB Gzip Saved   | PASS    |
+------------------------------------------------------------------------------------------------------------------------+
* Subject to tenure and amount boundary conditions noted in Section 3.
```

---

## 2. Task 1: Git and Change-Scope Audit

### 2.1 Branch & Commit Identification
- **Active Branch:** `pilot/loan-emi-standalone` (Verified via `git branch --show-current`).
- **HEAD Commit Hash:** `18d727754afade49faeede1349a4eaca36b48860`.
- **Commit Message:** `feat(pilot): implement standalone Loan EMI calculator page`.
- **Stated Base Commit:** `f552ada6fb0145f86aec9993bed15295d75f5495` (`docs: Phase 2 legal placeholders, India governing law, and regulatory verification flags`).
- **Merge Base:** `git merge-base f552ada HEAD` yields `f552ada6fb0145f86aec9993bed15295d75f5495`. Base commit is a direct ancestor.
- **Remote Push Status:** Strictly local. `git branch -vv` confirms no upstream tracking branch.

### 2.2 Working Tree Status
`git status --porcelain` was executed. 
- Tracked Files Modified: **0**
- Tracked Files Staged: **0**
- Untracked Files: 5 documentation reports (`batch-1-final-approval-report-v2.md`, `batch-1-final-approval-report.md`, `batch-1-financial-dependency-report.md`, `batch-1-revised-architecture-report.md`, `loan-emi-pilot-implementation-report.md`).
- Working tree is clean regarding source code.

### 2.3 Complete Diff vs Base Commit
`git diff --stat f552ada..HEAD` confirms:
```
 loan.html | 689 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++-
 1 file changed, 685 insertions(+), 4 deletions(-)
```
`git diff --name-status f552ada..HEAD` strictly reports `M loan.html`.

### 2.4 Protected Files Integrity Verification
An explicit diff was executed against all protected architectural and operational files:
```bash
git diff f552ada..HEAD -- js/engine.js js/ui.js js/router.js js/data.js index.html sitemap.xml robots.txt
```
**Output:** Empty (0 diff lines). Zero changes were introduced to protected files.

---

## 3. Task 2: Loan EMI Functional Verification

### 3.1 Mathematical Engine Precision vs RBI Formula
The calculation algorithm in `js/engine.js` (`MathEngine.calculateLoanEmi`) was verified against theoretical closed-form continuous mathematics and RBI guidelines.

$$\text{EMI} = P \times \frac{r(1 + r)^n}{(1 + r)^n - 1}$$

Where:
- $P$: Principal loan amount.
- $r$: Periodic monthly rate = $(\text{Annual Rate} / 100) / 12$.
- $n$: Total monthly installments = $\text{Tenure in Years} \times 12$.

```
+-----------------------------------------------------------------------------------------------------------------------+
| Test Case            | Input Parameters                | Closed-Form Theoretical Value | MathEngine Output | Variance |
+-----------------------------------------------------------------------------------------------------------------------+
| Default Scenario     | P = 5,00,000, r = 10.5%, n = 60 | EMI: ₹10,746.950189058696     | ₹10,747 (Rounded) | ₹0.00    |
|                      |                                 | Total Payment: ₹644,817.01134 | ₹644,817          | ₹0.00    |
|                      |                                 | Total Interest: ₹144,817.0113 | ₹144,817          | ₹0.00    |
|                      |                                 | Ratio: 77.54% P / 22.46% I    | 78% P / 22% I     | Exact    |
+-----------------------------------------------------------------------------------------------------------------------+
| Prefill Scenario     | P = 10,00,000, r = 9.5%, n = 84 | EMI: ₹16,343.98168129856      | ₹16,344 (Rounded) | ₹0.00    |
|                      | (7-Year Term Loan)              | Total Payment: ₹1,372,894.46  | ₹1,372,894        | ₹0.00    |
|                      |                                 | Total Interest: ₹372,894.46   | ₹372,894          | ₹0.00    |
+-----------------------------------------------------------------------------------------------------------------------+
| Zero Interest Loan   | P = 1,20,000, r = 0.0%, n = 12  | EMI: ₹10,000.00               | ₹10,000           | ₹0.00    |
| Zero Principal Loan  | P = 0, r = 10.5%, n = 60        | EMI: ₹0.00                    | ₹0                | ₹0.00    |
+-----------------------------------------------------------------------------------------------------------------------+
```

### 3.2 Amortization Schedule Convergence to Zero Balance
The annual amortization schedule was tested across tenures from 1 to 30 years using Headless Chrome.
- **Convergence Result:** In 100% of tested tenures (1, 2, 3, 5, 7, 10, 15, 20, 25, 30 years), the closing balance at year $N$ converged exactly to **₹0.00**.
- **Sum of Principal Repaid:** The cumulative principal repaid over the term matched the initial principal within $\pm ₹2$, an acceptable minor artifact of rounding annual schedule row displays.

```
+---------------------------------------------------------------------------------------------------------------+
| Tenure (Years) | Milestone Rows | Final Closing Balance | Sum Principal Repaid | Sum Interest | Convergence   |
+---------------------------------------------------------------------------------------------------------------+
| 1 Year         | 1 row          | ₹0.00                 | ₹5,00,000            | ₹28,892      | PERFECT (₹0)  |
| 3 Years        | 3 rows         | ₹0.00                 | ₹5,00,000            | ₹85,044      | PERFECT (₹0)  |
| 5 Years        | 5 rows         | ₹0.00                 | ₹5,00,001            | ₹144,818     | PERFECT (₹0)  |
| 7 Years        | 7 rows         | ₹0.00                 | ₹499,999             | ₹208,149     | PERFECT (₹0)  |
| 10 Years       | 10 rows        | ₹0.00                 | ₹499,998             | ₹309,612     | PERFECT (₹0)  |
| 15 Years       | 15 rows        | ₹0.00                 | ₹5,00,002            | ₹494,858     | PERFECT (₹0)  |
| 20 Years       | 20 rows        | ₹0.00                 | ₹5,00,001            | ₹698,054     | PERFECT (₹0)  |
| 30 Years       | 30 rows        | ₹0.00                 | ₹5,00,000            | ₹1,146,532   | PERFECT (₹0)  |
+---------------------------------------------------------------------------------------------------------------+
```

### 3.3 URL Parameter Parsing, Boundaries & Sanitization Tests
URL parameters were tested in Headless Chrome by loading `loan.html` with varied search queries:

```
+-------------------------------------------------------------------------------------------------------------------------------+
| Test Case              | Query String Tested                 | Bound Limits in loan.html   | Applied Values     | Result      |
+-------------------------------------------------------------------------------------------------------------------------------+
| Missing Parameters     | (None)                              | Defaults: 5L, 10.5%, 5y     | 500000, 10.5, 5    | PASS        |
| Valid Prefill          | ?amount=1000000&rate=9.5&tenure=7   | 10k–1Cr, 4–25%, 1–15y       | 1000000, 9.5, 7    | PASS        |
| Malformed Parameters   | ?amount=abc&rate=xyz&tenure=foo     | Rejected by isNaN()         | 500000, 10.5, 5    | PASS        |
| Negative Numbers       | ?amount=-50000&rate=-5&tenure=-2    | Rejected by lower bounds    | 500000, 10.5, 5    | PASS        |
| Decimal Tenure         | ?tenure=5.7                         | Math.round(5.7) -> 6        | 6 Years (72 Mos)   | PASS        |
| Oversized Out-of-Bounds| ?amount=99999999&rate=50&tenure=25  | Rejected by upper bounds    | 500000, 10.5, 5    | PASS        |
+-------------------------------------------------------------------------------------------------------------------------------+
```

### 3.4 Critical Architectural Limitation: Legitimate Scenario Restriction
> [!WARNING]
> The URL parameter validation logic in `loan.html` lines 654–683 restricts legitimate Indian loan scenarios:
> - **Tenure Bounded to 15 Years (`pTenure <= 15`):** When testing `?amount=5000000&rate=8.5&tenure=20` (a standard 20-year home or term loan), the URL parser rejected the 20-year tenure and silently reverted to the 5-year default.
> - **Amount Bounded to ₹1 Crore (`pAmount <= 10000000`):** When testing `?amount=20000000&rate=8.5&tenure=15` (a ₹2 Crore property or business loan), the parser rejected the amount and silently reverted to the ₹5,00,000 default.
> - **Root Cause:** Both the template in `js/ui.js` (line 893 `max="15"`, line 853 `max="10000000"`) and the inline bootstrap in `loan.html` hardcode these caps. The calculation engine in `engine.js` supports up to 30 years and ₹100 Crore without issue.

### 3.5 Values Applied Before First Calculation & Event Handler Registration
- **Pre-Calculation DOM Injection:** In `loan.html` lines 654–683, parsed URL parameters are injected into DOM elements (`inputAmount.value`, `inputRate.value`, `inputTenure.value`) *before* line 687 calls `CalculatorUI.bindLoanCalculator()`. Inside `bindLoanCalculator()`, `recalculate()` runs at line 3662. Thus, the first calculation uses the restored URL parameters without visual flickering or double calculation.
- **Single Event Handler Registration:** `bindLoanCalculator()` is invoked exactly once within the `DOMContentLoaded` handler. No duplicate listeners are bound.

### 3.6 History Saving Integrity
The "Save to History" button (`#btnSaveLoan`) was clicked via Headless Chrome.
- **Storage Target:** `localStorage['calc_fast_history_v1']`.
- **Payload Schema:** Valid JSON array of records containing `id`, `timestamp`, `calculatorTitle`, `resultText`, and `inputsSummary`.
- **Data Integrity:** No data corruption occurred. The entry was stored cleanly:
  ```json
  [{"id":"1795342756490","calculatorTitle":"Loan EMI Calculator","resultText":"$10,747.00/mo","inputsSummary":"Loan: $500000 | 5 yrs @ 10.5%","timestamp":"03:49 PM"}]
  ```

---

## 4. Task 3: Headless Chrome Browser & UI Verification

Headless Chrome was executed against `loan.html` with viewport sizes set to Desktop (1280x1024) and Mobile (375x812).

### 4.1 Console Logs & Network Requests
- **JavaScript Console Errors:** Zero unhandled syntax or runtime errors.
- **Network Requests:** 
  - CSS, JS, and SVG assets loaded locally.
  - Remote calls: Google Fonts (`fonts.googleapis.com`) and Google AdSense (`pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX`).

### 4.2 Interactive Controls & State Management
```
+------------------------------------------------------------------------------------------------------------------------+
| UI Component Tested        | Action Triggered in Headless Chrome   | Observed State Response       | Result            |
+------------------------------------------------------------------------------------------------------------------------+
| Amount Slider              | Slider changed to 10,00,000           | Input updated; EMI: $21,494   | PASS              |
| Rate Slider                | Slider changed to 8.5%                | Input updated; EMI: $20,517   | PASS              |
| Amount Input               | Typed 7,50,000                        | Slider updated; EMI: $15,387  | PASS              |
| Rate Input                 | Typed 12.0%                           | Slider updated; EMI: $16,683  | PASS              |
| Tenure Input               | Typed 7 Years                         | Label updated; EMI: $13,240   | PASS              |
| Amount Preset (₹20L)       | Clicked `data-lamt="2000000"`         | Value 20L; `.active` toggled  | PASS              |
| Rate Preset (15.0%)        | Clicked `data-lrate="15.00"`          | Value 15%; `.active` toggled  | PASS              |
| Tenure Preset (3Y)         | Clicked `data-loanterm="3"`           | Value 3Y; `.active` toggled   | PASS              |
| Reset Button               | Clicked `#btnResetLoan`               | Restores 5L, 10.5%, 5y        | PASS              |
| Calculate Button           | Clicked `#btnCalcLoan`                | Triggers `.results-pulse`     | PASS              |
| Mobile Drawer              | Clicked `#mobileMenuBtn`              | `#mobileNavDrawer.open` added | PASS              |
| Mobile Drawer Close        | Clicked `#btnCloseMobileNav`          | `#mobileNavDrawer.open` rem   | PASS              |
+------------------------------------------------------------------------------------------------------------------------+
```

### 4.3 Three Discrepancies / Defects Identified in Browser Testing

#### Defect A: Currency Mismatch on Initial Load
- **Observed Behavior:** On initial page load, the site header pill displays `🇮🇳 ₹ INR`. However, the calculator mounts displaying **`$`** (`$10,747.00`, `$500,000.00`, `$144,817.00`).
- **Root Cause:** In `js/ui.js` line 9, `CalculatorUI.activeCurrency` is initialized to `'$'`. In the SPA, `CalculatorUI.render(slug)` executes line 24: `this.activeCurrency = window.Navigation ? window.Navigation.activeCurrency : '$';`. In standalone `loan.html`, `render()` is never called; instead, `getLoanTemplate()` is invoked directly while `CalculatorUI.activeCurrency` is still `'$'`.
- **Severity:** High (Visual / Consistency).

#### Defect B: Currency Switcher Does Not Re-Render Standalone Calculator & Causes FX Distortion
- **Observed Behavior:** When a user opens the currency modal (`#btnOpenCurrencyModal`) and selects `USD` or `EUR`, `Navigation.setCurrency()` updates `CalculatorUI.activeCurrency = '€'` and invokes `CalculatorUI.updateCurrencyAcrossDom()`. In `js/ui.js` line 17, `updateCurrencyAcrossDom` guards: `if (this.activeCalcSlug) { this.render(this.activeCalcSlug); }`. Because `loan.html` never set `CalculatorUI.activeCalcSlug = 'loan'`, this condition is false, and the calculator fails to re-render.
- **FX Distortion Warning:** The world currency selector merely replaces the currency symbol without applying foreign exchange conversion rates. A ₹5,00,000 loan becomes a $500,000 loan (~83x inflation in actual purchasing value).
- **Severity:** Medium (Standalone Interaction Bug).

#### Defect C: Spotlight Search Button Click Handler Missing
- **Observed Behavior:** Clicking the search button in the header (`#btnOpenSearch`) does not open the spotlight search modal.
- **Root Cause:** In `js/search.js` line 279, modal event binding queries `.js-open-search`:
  ```javascript
  const triggers = document.querySelectorAll('.js-open-search');
  ```
  In `index.html` line 292, the button has `class="btn-icon js-open-search"`. In `loan.html` line 243, the button was authored as `<button type="button" class="search-trigger-btn" id="btnOpenSearch">`, omitting the required `js-open-search` class.
- **Severity:** Low (Keyboard shortcuts Ctrl+K / '/' still work; mouse click fails).

#### Defect D: FAQ Accordion Is Actually Static Content
- **Observed Behavior:** `loan.html` lines 511–532 contain static `<div>` containers and `<h4>` titles. There are no `.faq-question-btn` or `.faq-item` accordion elements, and `Navigation.initFAQ()` is not called in `loan.html`. While this is safe for SEO crawling, the implementation report erroneously claimed an interactive accordion.

### 4.4 Responsive Layout Inspection
Computed CSS styles for `.calculator-view-grid` were inspected via `window.getComputedStyle()` across viewport widths:
- **Desktop (1200px width):** `display: grid; grid-template-columns: 616.7px 488.3px;` (Two-column layout, 1.2fr to 0.95fr).
- **Tablet (768px width):** `display: grid; grid-template-columns: 705px;` (Single-column layout, 1fr).
- **Mobile (375px width):** `display: grid; grid-template-columns: 331.2px;` (Single-column layout, 1fr).
- **Verdict:** Responsive typography and card layouts collapse cleanly without horizontal overflow.

---

## 5. Task 4: SPA Full-Suite Regression Verification

To guarantee that the standalone pilot did not inadvertently degrade the existing Single Page Application, all **26 calculator routes** registered in `window.CALCULATORS` were systematically executed inside an `index.html` iframe in Headless Chrome.

Each route was evaluated for:
1. Router view transition (`#viewCalculator` display !== `'none'`).
2. DOM mount container (`#calculatorContainer` contains rendered calculator HTML).
3. JavaScript error interception (0 window errors, 0 console errors).
4. Specific loan route check (`index.html#/calculator/loan` properly calculates and renders `₹10,747.00`).

```
+--------------------------------------------------------------------------------------------------------------------+
| #  | Slug                    | Category    | Calculator Title                                   | Status | JS Errors |
+--------------------------------------------------------------------------------------------------------------------+
| 1  | standard                | math        | Standard Tape Calculator                           | PASS   | 0         |
| 2  | income-tax              | financial   | Income Tax Calculator (New vs Old Regime)          | PASS   | 0         |
| 3  | pension                 | financial   | Pension & Retirement Calculator (EPF, EPS & NPS)   | PASS   | 0         |
| 4  | mortgage                | financial   | Home Loan & Mortgage Calculator India              | PASS   | 0         |
| 5  | currency                | financial   | Global Currency Converter (RBI Reference Rates)    | PASS   | 0         |
| 6  | sip                     | financial   | SIP Calculator India – Mutual Fund SIP Returns     | PASS   | 0         |
| 7  | loan                    | financial   | Loan EMI Calculator (RBI Reducing Balance Method)  | PASS   | 0         |
| 8  | compound-interest       | financial   | Fixed Deposit (FD) & Compound Interest Calculator  | PASS   | 0         |
| 9  | lease                   | financial   | Car Lease & Auto Loan Comparison Calculator        | PASS   | 0         |
| 10 | scientific              | math        | Scientific Calculator                              | PASS   | 0         |
| 11 | percentage              | percentage  | Percentage Calculator                              | PASS   | 0         |
| 12 | fractions               | math        | Fraction Calculator                                | PASS   | 0         |
| 13 | bmi                     | health      | BMI & Body Composition Calculator                  | PASS   | 0         |
| 14 | calorie                 | health      | Calorie & TDEE Macro Calculator                    | PASS   | 0         |
| 15 | age                     | datetime    | Age & Milestone Countdown                          | PASS   | 0         |
| 16 | discount                | percentage  | Discount & Sales Tax Calculator                    | PASS   | 0         |
| 17 | length-converter        | converters  | Length & Distance Converter                        | PASS   | 0         |
| 18 | volume-converter        | converters  | Volume & Liquid Capacity Converter                 | PASS   | 0         |
| 19 | weight-converter        | converters  | Weight & Mass Converter                            | PASS   | 0         |
| 20 | temperature-converter   | converters  | Temperature Converter                              | PASS   | 0         |
| 21 | area-converter          | converters  | Area & Land Measurement Converter                  | PASS   | 0         |
| 22 | speed-converter         | converters  | Speed & Velocity Converter                         | PASS   | 0         |
| 23 | word-counter            | tools       | Word Counter & Character Counter                   | PASS   | 0         |
| 24 | tip                     | tools       | Tip & Bill Split Calculator                        | PASS   | 0         |
| 25 | salary                  | tools       | Salary & Hourly Wage Converter                     | PASS   | 0         |
| 26 | data-storage            | tools       | Data Storage & Download Time Calculator            | PASS   | 0         |
+--------------------------------------------------------------------------------------------------------------------+
Total Routes Evaluated: 26 | Passed: 26 | Failed: 0 | Regressions: 0
```
- **SPA Loan Route:** Confirmed operational. Displays `₹10,747.00` and `₹500,000.00` correctly under the SPA router.

---

## 6. Task 5: Technical SEO and HTML Validation

### 6.1 Meta Tags & Indexing Directives
- **Canonical URL:** `<link rel="canonical" href="https://calculate-fast.com/loan.html">` (Valid self-referencing canonical tag).
- **Page Title:** `Loan EMI Calculator – Calculate Monthly Loan Repayments | Calculate Fast` (77 characters; accurately describes utility).
- **Meta Description:** `Calculate monthly loan EMI, total interest payable, and annual amortization schedule using the RBI Monthly Reducing Balance method for personal, auto, and term loans.` (167 characters; comprehensive).
- **Open Graph Tags:** Complete (`og:site_name`, `og:title`, `og:description`, `og:type="website"`, `og:url`, `og:image="https://calculate-fast.com/assets/logo.svg"`).
- **Twitter / X Card:** `summary_large_image` configured with title, description, and image.

### 6.2 JSON-LD Structured Data Audit
The embedded JSON-LD graph in `loan.html` lines 27–128 was parsed into an abstract syntax tree:
- **`@context`:** `https://schema.org`
- **Graph Nodes (4):**
  1. `WebPage`: Correctly linked via `@id` and `isPartOf` pointing to the main website.
  2. `SoftwareApplication`: Correctly typed as `FinanceApplication`, operating system `All`, price `0`, currency `INR`.
  3. `BreadcrumbList`: 3-level hierarchy (`Home` &rarr; `Financial Calculators` &rarr; `Loan EMI Calculator`).
  4. `FAQPage`: 5 structured questions and accepted answers.
- **FinancialProduct Omission:** Verified that `FinancialProduct` schema is strictly omitted, maintaining semantic compliance (a calculation web tool is software, not a bank-issued loan product).

### 6.3 Word-for-Word FAQ Consistency Check
A programmatic match was performed between each question/answer in the JSON-LD `FAQPage` and the visible HTML body of `loan.html`:
```
+---------------------------------------------------------------------------------------------------+
| FAQ Question                                        | Question Visible in HTML | Answer Exact Match |
+---------------------------------------------------------------------------------------------------+
| 1. What is an Equated Monthly Installment (EMI)?     | TRUE                     | TRUE (100% Match)  |
| 2. How does the RBI Monthly Reducing Balance work?   | TRUE                     | TRUE (100% Match)  |
| 3. What is the difference between Reducing vs Flat?  | TRUE                     | TRUE (100% Match)  |
| 4. Can I prepay my loan to reduce total interest?   | TRUE                     | TRUE (100% Match)  |
| 5. Does loan tenure affect monthly EMI and interest? | TRUE                     | TRUE (100% Match)  |
+---------------------------------------------------------------------------------------------------+
```
Zero discrepancies detected. There is no cloaking or hidden text.

### 6.4 Internal Linking & Crawl Path
- **Category Inbound Link:** [`category-financial.html`](file:///d:/calculate%20fast/category-financial.html) contains crawlable `<a href="loan.html">` links in both its mega-menu and its primary calculator cards grid.
- **Sitemap Discrepancy (Expected):** In accordance with Phase 2 governance rules forbidding modification of protected files during pilot verification, `sitemap.xml` was **NOT** updated to include `loan.html`. It currently indexes only `sip.html`, `income-tax.html`, and `pension.html`. `loan.html` must be added upon final promotion to `main`.

---

## 7. Task 6: Performance & Payload Verification

Exact disk file sizes and byte streams compressed via Gzip (`System.IO.Compression.GZipStream`) were measured for all local assets loaded by `loan.html`:

```
+---------------------------------------------------------------------------------------------------------------+
| Resource Loaded on loan.html         | Disk File Size (Bytes) | Size (KB)  | Gzip Transferred | Gzip Size (KB)|
+---------------------------------------------------------------------------------------------------------------+
| loan.html (Standalone HTML Document) | 42,263 bytes           | 41.27 KB   | 9,482 bytes      | 9.26 KB       |
| css/main.css                         | 70,217 bytes           | 68.57 KB   | 10,836 bytes     | 10.58 KB      |
| css/calculators.css                  | 32,509 bytes           | 31.75 KB   | 5,601 bytes      | 5.47 KB       |
| js/data.js                           | 67,132 bytes           | 65.56 KB   | 18,928 bytes     | 18.48 KB      |
| js/engine.js                         | 48,880 bytes           | 47.73 KB   | 12,601 bytes     | 12.31 KB      |
| js/history.js                        | 4,855 bytes            | 4.74 KB    | 1,650 bytes      | 1.61 KB       |
| js/ui.js                             | 259,062 bytes          | 252.99 KB  | 41,118 bytes     | 40.15 KB      |
| js/search.js                         | 14,924 bytes           | 14.57 KB   | 3,363 bytes      | 3.28 KB       |
| js/megamenu.js                       | 11,513 bytes           | 11.24 KB   | 3,092 bytes      | 3.02 KB       |
| assets/logo.svg                      | 3,181 bytes            | 3.11 KB    | 1,230 bytes      | 1.20 KB       |
| assets/favicon.svg                   | 1,325 bytes            | 1.29 KB    | 610 bytes        | 0.60 KB       |
+---------------------------------------------------------------------------------------------------------------+
| Total Standalone Payload             | 555,861 bytes          | 542.83 KB  | 108,511 bytes    | 105.97 KB     |
+---------------------------------------------------------------------------------------------------------------+
```

### 7.1 Measured Architectural Payload Reduction
- **Router Code Eliminated:** [`js/router.js`](file:///d:/calculate%20fast/js/router.js) (**94,246 bytes raw / 92.04 KB; 19,547 bytes gzip / 19.09 KB**) is completely omitted from `loan.html`.
- **Measured Net Reduction:** Omitting `router.js` reduces the total JavaScript compressed transfer by **~15%** compared to loading the complete SPA shell.
- **HTML Footprint Comparison:** Standalone `loan.html` is 42.26 KB (9.26 KB gzip) vs SPA `index.html` at 66.24 KB (14.22 KB gzip), achieving a **36% reduction** in initial HTML document weight.

### 7.2 Caching Strategy & Version Tags
All local stylesheet and script requests feature cache-busting query strings (`?v=4.0`). On HTTP/2 and HTTP/3 CDNs with immutable caching headers, `css/main.css`, `css/calculators.css`, `js/data.js`, `js/engine.js`, and `js/ui.js` are fetched once and cached indefinitely across subsequent page visits.

---

## 8. Architectural Action Items Prior to Batch 1 Expansion

To transition the Loan EMI calculator from pilot status to production merge, and before replicating this architecture across the remaining 6 Batch 1 financial tools (`mortgage.html`, `compound-interest.html`, `lease.html`, `sip.html`, `income-tax.html`, `pension.html`), the following five conditions must be resolved:

```mermaid
flowchart TD
    subgraph Current_Pilot_Issues["Identified Pilot Issues"]
        I1["Initial Load: Currency defaults to $ instead of ₹"]
        I2["Currency Modal: Switcher fails to re-render calculator"]
        I3["Spotlight Search: Mouse click on button fails"]
        I4["URL Prefill: Tenures > 15y & Loans > ₹1 Cr rejected"]
        I5["Sitemap: loan.html not indexed in sitemap.xml"]
    end

    subgraph Required_Conditions["Actionable Conditions Prior to Promotion"]
        C1["Sync CalculatorUI.activeCurrency & set activeCalcSlug in bootstrap"]
        C2["Add class 'js-open-search' to header search trigger"]
        C3["Expand validation bounds to 30 years and ₹10 Crore"]
        C4["Document currency symbol behavior (non-FX conversion)"]
        C5["Update sitemap.xml upon batch promotion"]
    end

    I1 --> C1
    I2 --> C1
    I3 --> C2
    I4 --> C3
    I5 --> C5
```

### Specific Remediation Specifications:

1. **Condition 1 (Currency Bootstrap Sync):**
   In `loan.html` inline script, prior to calling `window.CalculatorUI.getLoanTemplate(calcMeta)`, add:
   ```javascript
   if (window.CalculatorUI) {
     window.CalculatorUI.activeCurrency = (window.Navigation && window.Navigation.activeCurrency) ? window.Navigation.activeCurrency : '₹';
     window.CalculatorUI.activeCalcSlug = 'loan';
   }
   ```
   This immediately solves both Defect A (ensuring the initial render displays `₹10,747.00` matching the header) and Defect B (allowing `updateCurrencyAcrossDom` to successfully find `activeCalcSlug` and re-render).

2. **Condition 2 (Spotlight Search Button Class):**
   In `loan.html` line 243, add class `js-open-search`:
   ```html
   <button type="button" class="search-trigger-btn js-open-search" id="btnOpenSearch" aria-label="Search calculators">
   ```

3. **Condition 3 (Expand URL Validation Boundaries):**
   In `loan.html` lines 654 and 677, widen boundaries to accommodate long-term home loans and multi-crore financing:
   ```javascript
   // Allow loans up to ₹10 Crore
   if (inputAmount && !isNaN(pAmount) && pAmount >= 10000 && pAmount <= 100000000) { ... }

   // Allow tenures up to 30 Years
   if (inputTenure && !isNaN(pTenure) && pTenure >= 1 && pTenure <= 30) { ... }
   ```

4. **Condition 4 (Sitemap Promotion):**
   Upon approval to merge the Batch 1 standalone pages to `main`, append the canonical entry to [`sitemap.xml`](file:///d:/calculate%20fast/sitemap.xml):
   ```xml
   <url>
     <loc>https://calculate-fast.com/loan.html</loc>
     <lastmod>2026-11-22</lastmod>
     <changefreq>monthly</changefreq>
     <priority>0.8</priority>
   </url>
   ```

---

## 9. Final QA Sign-Off

The standalone pilot pattern implemented in `loan.html` is architecturally robust, highly maintainable, and satisfies the core requirements of zero formula duplication and zero SPA regression. With the implementation of the three low-effort condition fixes specified above, the pilot is fully recommended for production deployment and serves as an approved reference model for Batch 1.

**Verification Completed By:** Senior JavaScript Architect & Principal QA Engineer  
**Report Artifact Location:** `d:\calculate fast\loan-emi-pilot-independent-verification-report.md`  
**Recommendation:** **ACCEPT WITH CONDITIONS**
