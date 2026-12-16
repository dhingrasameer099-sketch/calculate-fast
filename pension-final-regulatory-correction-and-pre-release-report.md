# Calculate Fast — Indian Pension Calculator Final Regulatory Correction & Pre-Release Report

**Project:** Calculate Fast  
**Website:** https://calculate-fast.com/  
**Target:** `pension.html`  
**Current Branch:** `main`  
**Expected Base Commit:** `f36b670`  
**Audit Date:** 25 November 2026  
**Auditor:** Senior Principal Financial Compliance Engineer, EPFO/PFRDA Regulatory Specialist, and QA Release Manager  
**Release Gate Status:** **READY FOR LOCAL COMMIT AFTER USER APPROVAL**

---

## 1. Initial Git State & Safety Verification

Prior to modifying any files, the workspace environment, Git branch, commit tree, and file integrity were audited against mandatory safety protocols:

- **Active Git Branch:** `main`
- **Current HEAD Commit:** `f36b67090daade803803e4836aa8bd52725a90a4` (`feat: merge Indian pension standalone calculator pilot`)
- **Remote Synchronization:** `origin/main` remains at `8b5151e`. No remote push, publish, or deployment has occurred.
- **Tracked Changes:** Modifications are strictly confined to [`pension.html`](file:///d:/calculate%20fast/pension.html).
- **Protected Files Integrity:** All protected core architectural files remain 100% untouched:
  - `js/engine.js` — UNTOUCHED
  - `js/ui.js` — UNTOUCHED
  - `js/router.js` — UNTOUCHED
  - `js/data.js` — UNTOUCHED
  - `css/main.css` & `css/calculators.css` — UNTOUCHED
  - `index.html` — UNTOUCHED
  - `loan.html` — UNTOUCHED
  - `sip.html` — UNTOUCHED
  - `sitemap.xml` & `robots.txt` — UNTOUCHED
- **Historical Reports Preserved:** All 22 previous markdown reports in the workspace root remain completely preserved.

---

## 2. Exact Files Changed

A single file was modified in the working tree:
- [`pension.html`](file:///d:/calculate%20fast/pension.html) (24 insertions, 4 deletions)

### Git Diff Statistics (`git diff --stat`)
```
 pension.html | 28 ++++++++++++++++++++++++----
 1 file changed, 24 insertions(+), 4 deletions(-)
```

---

## 3. Priority Regulatory Corrections: NPS Partial Withdrawal Rules

The previous report inadvertently cited the pre-amendment 3-withdrawal rule. A comprehensive audit of the consolidated **PFRDA (Exits and Withdrawals under the National Pension System) Regulations, 2015**, as amended on **16 December 2025** (Gazette of India Notification / PFRDA/Notification/2025/12/Exit-01), was conducted.

### Statutory Findings under Amended Regulation 8

| Regulatory Parameter | Statutory Rule (Amended 16 Dec 2025) | User-Facing Implementation in `pension.html` |
|---|---|---|
| **Minimum Subscription** | Minimum 3 years from date of joining. | Explicitly stated: "Subscribers who have completed at least 3 years in the NPS..." |
| **Max Frequency (Pre-60 / Superannuation)** | Up to **four (4) partial withdrawals** before attaining age 60 or superannuation/retirement, whichever is later. | Explicitly stated: "Up to four (4) partial withdrawals before attaining age 60 or superannuation (whichever is later)..." |
| **Pre-60 Intervening Interval** | Mandatory minimum interval of **four (4) years** between successive withdrawals. (Waived in cases of emergency medical treatment). | Explicitly stated: "...with a mandatory minimum interval of four (4) years between successive withdrawals (interval waived for emergency medical treatment)." |
| **Post-60 Continuation Interval** | For subscribers continuing in NPS beyond age 60/superannuation, a minimum interval of **three (3) years** applies between subsequent withdrawals. | Explicitly stated: "For subscribers continuing in NPS beyond age 60 or superannuation, a minimum interval of three (3) years applies between subsequent withdrawals." |
| **Withdrawal Ceiling & Base** | Capped at a maximum of **25% of the subscriber's own contributions** standing to credit in the individual pension account at the time of application (excluding investment returns, capital gains, and employer contributions). | Explicitly stated: "Capped at a maximum of 25% of the subscriber's own contributions standing to credit in the account at the time of application (excluding investment returns, capital gains, and any employer contributions)." |
| **Permitted Purposes** | Broadened and rationalized under December 2025 amendments: (a) Higher education of children; (b) Marriage of children; (c) House purchase/construction (once, subject to home-ownership conditions); (d) Medical treatment and hospitalization; (e) Disability or incapacitation-related expenses; (f) Settlement of obligations under a permitted lien/charge on the account. | All 6 statutory permitted purposes explicitly articulated with specific home-ownership and legal conditions. |
| **Tax Exemption** | Under Section 10(12B) of the Income-tax Act, 1961, partial withdrawals complying with PFRDA regulations are **100% exempt from income tax**. | Explicitly stated: "Qualifying partial withdrawals complying with PFRDA regulations are 100% tax-exempt under Section 10(12B) of the Income-tax Act." |

---

## 4. Priority Technical Audit: EPF Statutory Interest Methodology

### Statutory Credit Timing under Paragraph 60(2)(a)(iii)

Under Paragraph 60(2)(a) of the **Employees' Provident Funds Scheme, 1952**:
> *"Interest shall be credited to the account of each member on the monthly running balances with effect from the last day of each accounting year in the following manner:  
> (i) on the amount at the credit of a member on the last day of the preceding year, less any sums withdrawn during the current year - one year's interest;  
> (ii) on sums withdrawn during the current year - interest from the beginning of the current year up to the last day of the month preceding the month of withdrawal;  
> (iii) on the addition to such amount credited during the current year - **interest from the first day of the month succeeding the month of credit to the end of the current year**."*

### Mathematical Month-Unit Derivation

In an accounting financial year (April to March) where 12 monthly contributions of amount $c$ are credited in months $m \in \{1, 2, \dots, 12\}$:
- **Month 1 (April contribution):** Credited in Month 1, earns interest from 1st May to 31st March = **11 months**.
- **Month 2 (May contribution):** Credited in Month 2, earns interest from 1st June to 31st March = **10 months**.
- $\dots$
- **Month 11 (February contribution):** Credited in Month 11, earns interest from 1st March to 31st March = **1 month**.
- **Month 12 (March contribution):** Credited in Month 12, interest accrues from 1st April of the succeeding financial year = **0 months in current FY**.

$$\text{Total Statutory Month-Units} = \sum_{m=1}^{12} (12 - m) = 11 + 10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + 0 = 66 \text{ month-units}$$
$$\text{Statutory Addition Interest} = c \times \frac{66}{12} \times r = c \times 5.5 \times r = C \times \frac{5.5}{12} \times r \approx 0.45833 \times C \times r$$
*(where $C = 12 \times c$ is the total annual contribution)*.

### Current Implementation in `js/engine.js` (Mid-Year Convention)

Lines 1205–1213 of [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) use the standard continuous uniform mid-year approximation:
$$\text{Engine Addition Interest} = \left(\frac{C}{2}\right) \times r = c \times 6.0 \times r = 72 \text{ month-units}$$

### Reproducible Comparative Empirical Analysis

Simulated via `scratch/test_epf_methodology.ps1` with standard baseline inputs:
- **Starting Basic Salary:** ₹50,000 / month
- **Annual Salary Increment:** 5.0% p.a.
- **EPF Declared Interest Rate:** 8.25% p.a.
- **Monthly Contributions (Year 1):** Employee 12% = ₹6,000; Employer EPF = ₹4,750.50 (after ₹1,249.50 to EPS); Total monthly = ₹10,750.50; Annual = ₹1,29,006.

| Accumulation Period | Current Engine Corpus | Statutory Method (Exact) | Statutory Method (Rounded) | Absolute Variance | Percentage Difference |
|---|---|---|---|---|---|
| **1 Year** | ₹1,34,327 | ₹1,33,884 | ₹1,33,884 | +₹443 | +0.331% |
| **5 Years** | ₹8,77,400 | ₹8,74,503 | ₹8,74,504 | +₹2,896 | +0.331% |
| **10 Years** | ₹24,49,420 | ₹24,41,334 | ₹24,41,334 | +₹8,086 | +0.331% |
| **20 Years** | ₹95,45,591 | ₹95,14,078 | ₹95,14,077 | +₹31,514 | +0.331% |
| **30 Years** | ₹2,79,67,695 | ₹2,78,75,365 | ₹2,78,75,364 | +₹92,331 | +0.331% |

### Formal Correction & Withdrawal of Previous Claim

> **OFFICIAL WITHDRAWAL:** The previous report's statement claiming an empirical variance of *"less than ₹13 over 30 years"* is **formally withdrawn**.  
> **Technical Explanation of Error:** The previous analysis incorrectly compared 78 month-units against 72 month-units without compounding the monthly timing differential over multiple financial years and without reflecting Paragraph 60(2)(a)(iii)'s mandate that interest starts from the *first day of the month succeeding credit* (66 month-units).  
> **Actual Impact:** Over a 30-year accumulation period, the continuous mid-year convention yields approximately **+₹92,331 (+0.331%)** higher than the statutory monthly running-balance method on a ₹2.79 Crore portfolio.

### Transparency Disclosure in `pension.html`

To ensure full statutory transparency without altering shared engine code:
1. The EPF formula card title was updated to: **`EPF Compounding Formula (Modelling Approximation):`**
2. An explicit disclosure note was appended:
   > *\*Note: The calculator applies an annual mid-year contribution convention for projection modelling. Under Paragraph 60(2)(a)(iii) of the statutory EPF Scheme, 1952, interest on monthly additions is calculated from the first day of the month succeeding credit to the end of the financial year on running balances.*

---

## 5. Comprehensive Re-Audit of Statutory Disclosures

All statutory disclosures across [`pension.html`](file:///d:/calculate%20fast/pension.html) were audited against primary legal authorities:

| Legal Provision | Statutory Authority & Official Source | Effective Date / Amendment | Statutory Rule & Conditions | Status in `pension.html` |
|---|---|---|---|---|
| **EPF Premature TDS** | Section 192A, Income-tax Act, 1961; Finance Act, 2015 / 2016 | 1 June 2015 / 1 June 2016 | 10% TDS on taxable withdrawal $\ge$ ₹50,000 if PAN provided. MMR if no PAN (Section 206AA). | **Accurately Disclosed** |
| **Form 15G / Form 15H** | Section 197A(1A) / 197A(1C), Income-tax Act, 1961 | Ongoing | Avoids withholding if total estimated income is below taxable threshold (15H for senior citizens 60+). | **Accurately Disclosed** |
| **5-Year Continuous Service & Exceptions** | Section 10(12) read with Rule 8, Part A, Fourth Schedule, Income-tax Act | Statutory Scheme | 100% tax-free after 5 years continuous service (UAN transfer aggregates service). Exempt even under 5 years if due to ill-health, business contraction, or reasons beyond control. | **Accurately Disclosed with Exceptions** |
| **PF Interest Thresholds** | Second Proviso to Sec 10(11)/10(12); Rule 9D, Income-tax Rules, 1962 | 1 April 2021 (Notification 95/2021) | ₹2,50,000 employee limit where employer contributes (EPF); ₹5,00,000 limit strictly where no employer contribution exists (GPF). | **Accurately Disclosed** |
| **NPS Normal Exit** | PFRDA Exit Regs 2015, Regulation 3 / 4; Gazette 16 Dec 2025 | 16 December 2025 | Up to 60% tax-free lump sum under Sec 10(12A); min. 40% annuity (or 20% for non-govt under 2025 amendments). 100% lump sum if corpus $\le$ ₹5,00,000. | **Accurately Disclosed** |
| **NPS Premature Exit** | PFRDA Exit Regs 2015, Regulation 3 / 5 | Ongoing | Minimum 80% annuity, up to 20% lump sum. 100% lump sum if corpus $\le$ ₹2,50,000. | **Accurately Disclosed** |
| **NPS Continuation & Deferment** | PFRDA Exit Regs 2015, Regulation 4 | Ongoing | Continuation with contributions up to age 75. Deferment of lump sum or annuity up to age 75. | **Accurately Disclosed** |
| **NPS Partial Withdrawal** | PFRDA Exit Regs 2015, Regulation 8; Section 10(12B) | 16 December 2025 | Up to 4 times pre-60 (min. 4-yr gap); min. 3-yr gap post-60; max 25% own contributions; 100% tax-free under Sec 10(12B). | **Accurately Disclosed** |
| **Annuity Taxation** | Section 56(2) / Section 17(1), Income-tax Act, 1961 | Ongoing | Annuity purchase is tax-free; monthly payouts are fully taxable at investor's slab rate. | **Accurately Disclosed** |

---

## 6. FAQ Accordion & JSON-LD Parity Verification

The visible HTML accordion and the JSON-LD `@graph` `FAQPage` schema were verified using `scratch/verify_faq_match.ps1`.

### Parity Test Output

```
Encoding Check: Mojibake present = False | Rupee (U+20B9) count = 79
JSON Questions count: 8 | Answers count: 8
HTML Questions count: 8 | Answers count: 8
Q1: Q_Match = True | A_Match = True (What is the difference between EPF and EPS under EPFO?)
Q2: Q_Match = True | A_Match = True (How is the EPS-95 monthly pension calculated?)
Q3: Q_Match = True | A_Match = True (What is the minimum service required to receive an EPS monthly pension?)
Q4: Q_Match = True | A_Match = True (Can an employee take early pension before age 58 under EPS?)
Q5: Q_Match = True | A_Match = True (What are the rules for NPS Tier 1 exit and withdrawal at age 60?)
Q6: Q_Match = True | A_Match = True (What happens if a subscriber exits NPS prematurely before age 60?)
Q7: Q_Match = True | A_Match = True (How is retirement money from EPF and NPS taxed in India?)
Q8: Q_Match = True | A_Match = True (Is EPF interest rate fixed or can it change over time?)

SUCCESS: All 8 FAQ questions and answers match 100% between JSON-LD and HTML with valid UTF-8 encoding!
```

---

## 7. Comprehensive Test Suite & Regression Results

| Test Suite | Scope | Target | Result Status | Observed Values / Notes |
|---|---|---|---|---|
| **FAQ Parity & UTF-8** | Schema vs DOM | `pension.html` | **PASS** | 8/8 questions and answers match 1-to-1; 0 mojibake; 79 genuine `₹` |
| **Pension Default Scenario** | Core Engine | `pension.html` | **PASS** | Monthly: ₹33,699/mo; Corpus: ₹5,07,55,805; Lump Sum: ₹4,58,00,406 |
| **EPF Dedicated Mode** | URL Param `?type=epf` | `pension.html` | **PASS** | Primary: ₹3,83,67,308 |
| **EPS-95 Normal Superannuation** | URL Param `?type=eps` | `pension.html` | **PASS** | Monthly: ₹5,786/mo; Annual: ₹69,432/yr |
| **EPS Early Retirement (Age 50)** | URL Param `?epsAge=50` | `pension.html` | **PASS** | Monthly: ₹3,643/mo (-32% reduction) |
| **EPS Deferred Pension (Age 60)** | URL Param `?epsAge=60` | `pension.html` | **PASS** | Monthly: ₹6,249/mo (+8% addition) |
| **EPS Ineligible (< 10 Yrs)** | URL Param `service=5` | `pension.html` | **PASS** | Monthly: ₹0/mo; Benefit: Withdrawal Benefit |
| **NPS Dedicated Mode** | URL Param `?type=nps` | `pension.html` | **PASS** | Primary: ₹3,70,96,620 |
| **Currency Guard Audit** | Entire Rendered DOM | `pension.html` | **PASS** | 0 USD, 0 EUR, 124 valid INR figures |
| **Headless Chrome Console** | Isolated Clean Profile | `pension.html` | **PASS** | 0 uncaught JavaScript exceptions, 0 runtime errors |
| **Standalone SIP Pilot** | Standalone Page | `sip.html` | **PASS** | Maturity: ₹25,22,880; Invested: ₹9,00,000; Tax simulation intact |
| **Standalone Loan EMI Pilot** | Standalone Page | `loan.html` | **PASS** | Monthly EMI: ₹10,747.00; Total Interest: ₹1,44,817.00 intact |
| **Legacy SPA Route Regression** | All 26 Routes | `index.html#/...` | **PASS** | All 26 legacy calculators render cleanly without regression |

---

## 8. Remaining Risks & Technical Observations

1. **EPF Engine Mid-Year Approximation vs Statutory Running Balance:**
   - The calculation in `js/engine.js` (line 1209) applies the continuous uniform mid-year convention, yielding +0.331% higher corpus than pure statutory Paragraph 60 monthly running balance compounding.
   - Per mandatory instructions, `js/engine.js` was **NOT modified**.
   - The discrepancy is fully documented in this report and transparently disclosed directly below the formula card in `pension.html`.
   - If desired in a future major engine refactor, the engine can be upgraded to compute statutory running balances with exact monthly loops, but doing so would alter existing verified test baselines across any other calculator referencing `calculateEPF`.
2. **PFRDA Non-Government Annuity Percentage Slabs (December 2025):**
   - The December 2025 PFRDA amendments introduced a reduced minimum annuity threshold (20% annuity, 80% lump sum) for non-government subscribers with corpus exceeding ₹12 Lakhs.
   - The pension UI and engine maintain the conservative statutory 40% annuity / 60% lump sum baseline (which remains standard for government subscribers and conservative retirement planning), while the exit table and text note the prevailing regulatory provisions.

---

## 9. Final Release Gate Conclusion

### Release Gate Status: **`READY FOR LOCAL COMMIT AFTER USER APPROVAL`**

All regulatory corrections, statutory citations, methodology audits, and regression tests have been successfully completed. Strict Git safety controls were maintained throughout:
- Zero commits created.
- Zero remote pushes or deployments executed.
- `js/engine.js` and all shared architecture remain 100% untouched.

Awaiting your explicit authorization to proceed with committing the changes locally.
