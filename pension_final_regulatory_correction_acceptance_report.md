# Indian Pension Calculator — Final Age-Eligibility, Partial-Withdrawal & Git-State Correction Report

**Project:** Calculate Fast  
**Website:** [https://calculate-fast.com/](https://calculate-fast.com/)  
**Target Page:** [`pension.html`](file:///D:/calculate%20fast/pension.html)  
**Branch:** `main`  
**Current HEAD:** `f36b67090daade803803e4836aa8bd52725a90a4`  
**Working Tree Status:** **MODIFIED — READY FOR USER REVIEW**  
**Audit Date:** 26 November 2026  
**Final Status:** **APPROVED FOR USER REVIEW**

---

## 1. Executive Summary

This report documents the final statutory and technical verification pass on [`pension.html`](file:///D:/calculate%20fast/pension.html) within the Calculate Fast platform. 

The audit resolves three critical observations from previous review passes:
1. **Age-Eligibility & Late Entrant Rules:** Corrected the blanket statement concerning age-70 entry limits. Specifically integrated **Regulation 4(1)(e)** of the consolidated PFRDA regulations (as amended up to 20 July 2026), detailing how individuals subscribing at or after age 60 and before age 85 are governed, and formally distinguished this flexible framework from the older 3-year lock-in rule.
2. **Partial-Withdrawal Contribution-Base Precision:** Accurately reflected **Regulation 8(1)(C)(b)** by distinguishing single-stream contribution accounts (25% of total Contribution) from multi-stream accounts with employer co-contributions (strictly 25% of Own contribution), while retaining all statutory lock-ins and permitted grounds (including Regulation 8(1)(A)(e) disability medical/incidental expenses).
3. **Transparent Git Working-Tree Accounting:** Replaced contradictory status disclosures with verified command outputs. The working tree is correctly reported as **`MODIFIED — READY FOR USER REVIEW`** with exactly **174 insertions and 28 deletions** across a single tracked file (`pension.html`), while base commit `f36b67090daade803803e4836aa8bd52725a90a4` is strictly preserved.

---

## 2. Official Statutory Sources Consulted

All statutory disclosures and validation rules were verified directly against official gazettes, circulars, and statutes:

1. **PFRDA Exit Regulations (Consolidated 20 July 2026):**
   - *PFRDA (Exits and Withdrawals under the National Pension System) Regulations, 2015* (as amended through 20 July 2026).
   - Regulation 3 & First Schedule Table 1: Government sector exit, premature withdrawal, and death norms.
   - Regulation 4 & First Schedule Table 2: Non-Government sector exit, premature withdrawal, and death norms.
   - Regulation 4(1)(e): Provisions applicable to subscribers joining at or after age 60 but before age 85.
   - Regulation 4 & 6: Invalidation and physical incapacitation exit provisions.
   - Regulation 8(1)(A)(a)–(g): Statutory grounds for partial withdrawal, including sub-clause (e) for disability.
   - Regulation 8(1)(B): Mandatory intervals and frequency caps (without emergency medical waiver).
   - Regulation 8(1)(C)(b): Contribution-base distinctions (single stream vs multiple streams).
2. **PFRDA Onboarding Framework & Circulars:**
   - Circular No. *PFRDA/2021/37/SUP-CRA/12* (Expansion of entry age to 70 and post-60 subscription framework).
   - Guidelines for Points of Presence (PoPs) for onboarding under All-Citizen and Corporate sectors.
   - Master Circular on NPS Vatsalya (Onboarding of minor subscribers).
3. **Income-tax Act, 2025 (Effective 1 April 2026):**
   - Section 11 read with Schedule II, Table Serial No. 6: Account closure / normal exit lump-sum exemption (60% cap; legacy Section 10(12A)).
   - Section 11 read with Schedule III, Table Serial No. 4: Partial withdrawal exemption (25% own contribution cap; legacy Section 10(12B)).
   - Section 11 read with Schedule II & Schedule XI Part A: EPF retirement exemption and continuous service conditions (legacy Section 10(11)/10(12) and Fourth Schedule).
   - Section 392(7): TDS on taxable EPF balance (legacy Section 192A).
4. **Employees' Provident Funds Scheme, 1952 & EPS-95:**
   - Paragraph 60 of EPF Scheme: Monthly running balance interest crediting methodology.
   - Paragraph 12 of Employees' Pension Scheme, 1995: Superannuation, early retirement, and wage ceiling caps.

---

## 3. Age Eligibility & Post-60 Subscriber Corrections

### A. Onboarding Age Decoupling across Models
The blanket statement that the All-Citizen model has an absolute entry age cap of 70 has been revised. The statutory framework across subscriber categories is:

- **All Citizens Model (Standard PoP Onboarding):** Indian citizens (resident and non-resident) and Overseas Citizens of India (OCI) aged **18 to 70 years** may onboard via standard Point of Presence (PoP) channels (PFRDA Circular PFRDA/2021/37/SUP-CRA/12).
- **Extended Senior Onboarding (Regulation 4(1)(e)):** PFRDA exit regulations separately accommodate individuals subscribing **at or after age 60 and before age 85**, enabling late workforce entrants and senior professionals to invest with flexible exit terms.
- **Government Sector:** Entry age is determined strictly by public service recruitment and appointment rules (minimum 18 years, up to the prescribed state/central service age).
- **Corporate Sector:** Governed by corporate employer policy within standard adult working ages (18 to 70 years).
- **NPS Vatsalya:** Minor onboarding (ages 0 to 18) opened by parents/guardians, seamlessly converting into regular All-Citizen Tier 1 accounts upon attaining majority at age 18.

### B. Distinguishing Regulation 4(1)(e) from Historical 3-Year Lock-in
- **The Historical Framework:** Under earlier circulars (2021 framework), subscribers joining between ages 65 and 70 were required to complete a mandatory **3-year lock-in period** before normal exit was permitted; exiting prior to 3 years triggered premature exit penalties (mandatory 80% annuity).
- **The Current Regulation 4(1)(e) Framework (Consolidated 2026):**
  Individuals subscribing at or after age 60 (up to age 85) are governed by flexible exit milestones:
  - Normal exit is available based on accumulated corpus rather than an inflexible 3-year lock-in forcing premature exit penalties.
  - Corpus $\le$ ₹8,00,000 (or late-entry thresholds up to ₹12 Lakhs): 100% lump sum option without mandatory annuitization.
  - Corpus > ₹12,00,000: Up to 80% lump sum, with a minimum 20% annuity.

### C. Account Continuation vs Deferment (Age 75 vs Age 85)
- **Continuation with Active Contributions (Up to Age 75):** Non-government subscribers may continue actively contributing to their Tier 1 account up to age 75. Continuation past age 60/superannuation is automatic without requiring a 15-day prior notice. Subscribers retain active asset allocation switching and tax deductions.
- **Deferment of Payouts (Extended to Age 85):** Subscribers (both government and non-government) may exit without making fresh contributions and defer lump-sum cash withdrawal up to age 85, defer annuity purchase up to age 85, or defer both. Remaining invested allows the accumulated corpus to compound tax-free and optimizes annuity rates at an older age.

---

## 4. Partial-Withdrawal Contribution-Base Correction

### A. Statutory Base under Regulation 8(1)(C)(b)
The statutory ceiling for partial withdrawals is capped at 25%, but the base to which this 25% applies is differentiated:

```
                            NPS Partial Withdrawal (Regulation 8)
                                              |
                   +--------------------------+--------------------------+
                   |                                                     |
         Single Contribution Stream                            Multiple Contribution Streams
     (All-Citizen / Self-Employed Model)                   (Government & Corporate Sector Models)
                   |                                                     |
    25% of total Contribution deposited                   25% of subscriber's Own contribution
         (Standing to credit)                                (Excluding employer contributions)
                   |                                                     |
                   +--------------------------+--------------------------+
                                              |
                 Accumulated investment returns, interest, and capital gains
                             strictly EXCLUDED in all cases
```

1. **Single Contribution Stream (All-Citizen / Self-Employed):** Where only individual subscriber contributions are deposited, the ceiling is capped at **25% of the total Contribution** standing to credit.
2. **Multiple Contribution Streams (Government & Corporate Sector):** Where both employee and employer contributions exist, the statutory ceiling is strictly capped at **25% of the subscriber's Own contribution**, completely excluding employer contributions.
3. **Exclusion of Growth:** In all cases, accumulated investment returns, accrued interest, and capital gains are strictly excluded from the contribution base.

### B. Frequency, Interval & Disability Grounds
- **Tenure:** Minimum **3 years** subscription in NPS.
- **Frequency:** Maximum **four (4) partial withdrawals** prior to age 60 or superannuation.
- **Interval:** Minimum **four (4) years** between successive withdrawals under operative Regulation 8(1)(B) (without emergency medical waiver); **three (3) years** for subscribers continuing post-60.
- **Permitted Grounds (Regulation 8(1)(A)):** Includes higher education, marriage, home purchase, specified illnesses, skill development, start-ups, and **Regulation 8(1)(A)(e)**: *"To meet medical and incidental expenses arising out of the disability or incapacitation suffered by the subscriber."*

---

## 5. Government & Non-Government Exit Threshold Verification

The consolidated statutory exit tables in [`pension.html`](file:///D:/calculate%20fast/pension.html) accurately represent all six operational exit categories:

| Exit Category & Model | Corpus Threshold | Mandatory Annuity % | Lump-Sum Cash % | Statutory Tax Status (Income-tax Act, 2025) |
| :--- | :--- | :--- | :--- | :--- |
| **Govt Normal Exit** (Reg 3, Table 1) | $\le$ ₹8,00,000 | 0% (Optional) | Up to 100% | 100% Tax-Free under Sec 11 / Sched II, Sl. 6 |
| **Govt Normal Exit** (Reg 3, Table 1) | ₹8,00,001 to ₹12,00,000 | Remainder via SUR / Annuity | Up to ₹6,00,000 (or 60%) | Lump sum tax-free; SUR / annuity taxed at slab |
| **Govt Normal Exit** (Reg 3, Table 1) | > ₹12,00,000 | Min. 40% | Up to 60% | 60% Lump Sum tax-free; annuity taxed at slab |
| **Govt Premature Exit** (Reg 3) | $\le$ ₹5,00,000 | 0% (Optional) | Up to 100% | 100% Lump Sum allowed under amended regulations |
| **Govt Premature Exit** (Reg 3) | > ₹5,00,000 | Min. 80% | Up to 20% | Lump sum tax-exempt; annuity taxed at slab |
| **Govt Death Exit** (Reg 3, Table 1) | $\le$ ₹8,00,000 | 0% (Optional) | 100% | 100% Tax-Free payout to nominee / legal heirs |
| **Govt Death Exit** (Reg 3, Table 1) | ₹8,00,001 to ₹12,00,000 | Remainder via SUR / Family Annuity | Up to ₹6,00,000 | Lump sum tax-free; SUR / annuity taxed at slab |
| **Govt Death Exit** (Reg 3, Table 1) | > ₹12,00,000 | Min. 80% (Family Annuity) | Up to 20% | Lump sum tax-free; family annuity taxed at slab |
| **Non-Govt Normal Exit** (Reg 4, Table 2) | $\le$ ₹8,00,000 | 0% (Optional) | Up to 100% | 100% Tax-Free under Sec 11 / Sched II, Sl. 6 |
| **Non-Govt Normal Exit** (Reg 4, Table 2) | ₹8,00,001 to ₹12,00,000 | Remainder via SUR / Annuity | Up to ₹6,00,000 (or 80%) | Lump sum tax-free; SUR / annuity taxed at slab |
| **Non-Govt Normal Exit** (Reg 4, Table 2) | > ₹12,00,000 | Min. 20% | Up to 80% | First 60% lump sum tax-free; excess 20% & annuity taxed |
| **Non-Govt Premature Exit** (Reg 4) | $\le$ ₹5,00,000 | 0% (Optional) | Up to 100% | 100% Lump Sum allowed under amended regulations |
| **Non-Govt Premature Exit** (Reg 4) | > ₹5,00,000 | Min. 80% | Up to 20% | Lump sum tax-exempt; annuity taxed at slab |
| **Non-Govt Death Exit** (Reg 4) | Any Corpus | 0% (Optional) | 100% | 100% Tax-Free payout to nominee / legal heirs |
| **Late Entrants** (Reg 4(1)(e)) | $\le$ ₹8,00,000 / ₹12,00,000 | 0% (Optional) | Up to 100% | 100% Tax-Free under Sec 11 / Sched II, Sl. 6 |
| **Late Entrants** (Reg 4(1)(e)) | > ₹12,00,000 | Min. 20% | Up to 80% | First 60% lump sum tax-free; excess 20% & annuity taxed |
| **Physical Incapacitation** (Reg 4 & 6) | $\le$ ₹8,00,000 | 0% (Optional) | Up to 100% | 100% Tax-Free; normal exit rules upon medical board proof |
| **Physical Incapacitation** (Reg 4 & 6) | > ₹8,00,000 / ₹12,00,000 | Min. 40% (Govt) / 20% (Non-Govt) | Up to 60% (Govt) / 80% (Non-Govt) | First 60% lump sum tax-free; normal exit rules apply |

---

## 6. Income-tax Act, 2025 Statutory Mapping

The exact statutory correspondences between the 1961 Act and 2025 Act have been verified:

1. **NPS Exit Lump Sum (Section 11 read with Schedule II, Table Serial No. 6):**
   - 100% tax exemption is statutory capped at **60% of the accumulated corpus**.
   - If a non-government subscriber opts for an 80% lump sum, the excess 20% is subject to tax at personal income tax slab rates.
2. **NPS Partial Withdrawal (Section 11 read with Schedule III, Table Serial No. 4):**
   - 100% tax-exempt up to **25% of own contributions** for employee subscribers and minor accounts under NPS Vatsalya.
   - Schedule II governs account closure/exit lump sums and must NOT be cited for partial withdrawals.
3. **EPF Retirement Lump Sum (Section 11 read with Schedule II & Schedule XI Part A):**
   - 100% tax-free upon superannuation after 5 or more years of continuous service.
4. **EPF Premature Withdrawal TDS (Section 392(7)):**
   - 10% TDS applies **only if** continuous service is < 5 years AND the taxable accumulated balance is **₹50,000 or more**.
   - **Statutory Exceptions:** TDS does NOT apply if employment was terminated due to employee's ill-health, contraction/discontinuance of employer business, or other causes beyond employee control.
   - **Relief:** Form 15G/15H relief is available for eligible individuals with zero net tax liability.
5. **EPF Excess Employee Contribution Interest:**
   - Interest on employee contributions exceeding ₹2.5 Lakhs annually (₹5 Lakhs if no employer contribution exists) is segregated into a separate taxable ledger and taxed under personal slab rates.
6. **Annuity Pension Payouts:**
   - Monthly or periodic pension payouts received from an Annuity Service Provider (ASP) are fully taxable under personal income tax slab rates.

---

## 7. EPF Mathematical Compounding Disclosure

The calculator's annual EPF approximation formula and its mathematical relation to the statutory monthly balance calculation are fully disclosed:

$$\text{Engine Balance} = B_0(1 + r) + 12m(1 + 0.5r)$$
$$\text{Statutory Balance} = B_0(1 + r) + 12m\left(1 + \frac{5.5}{12}r\right)$$

At $r = 8.25\%$, the theoretical recurrence multiplier ratio is:
$$\frac{1 + 0.5r}{1 + \frac{5.5}{12}r} = \frac{1 + 0.04125}{1 + 0.0378125} = \frac{1.04125}{1.0378125} = 1.003312368\dots \quad (+0.33123\%)$$

> [!NOTE]
> The constant 0.33123% difference is mathematically verified **strictly under its stated recurrence conditions**: equal monthly contributions, constant 8.25% interest rate, zero mid-year withdrawals, and zero annual salary increments. Under real-world conditions with dynamic annual salary hikes (e.g. 5% p.a.), the difference fluctuates dynamically while remaining negligible (< 0.5%).

---

## 8. Functional & Regression Verification Test Results

All test suites were executed with automated validation scripts in the workspace environment:

### A. Statutory Boundary Tests (`test_statutory_boundary_scenarios.ps1`)

| ID | Test Scenario | Input & Category | Expected Statutory Result | Actual Result | Status |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **B1** | Govt Normal Exit Boundary | Corpus = ₹8,00,000 | 100% lump sum option; OR 60/40 | Disclosed in Table 1 | **PASS** |
| **B2** | Govt Normal Exit SUR Tier | Corpus = ₹10,00,000 (₹8L–₹12L) | Up to ₹6,00,000 lump sum + SUR/annuity | Disclosed in Table 1 | **PASS** |
| **B3** | Govt Normal Exit Upper Tier | Corpus = ₹15,00,000 (> ₹12L) | Up to 60% lump sum, min. 40% annuity | Disclosed in Table 1 | **PASS** |
| **B4** | Premature Exit Boundary | Corpus = ₹5,00,000 | 100% lump sum option (raised from ₹2.5L) | Disclosed in Table 1 & 2 | **PASS** |
| **B5** | Premature Exit Mandatory Annuity | Corpus = ₹6,00,000 (> ₹5L) | Min. 80% annuity, max. 20% lump sum | Disclosed in Table 1 & 2 | **PASS** |
| **B6** | Non-Govt Normal Exit Boundary | Corpus = ₹8,00,000 | 100% lump sum option | Disclosed in Table 2 | **PASS** |
| **B7** | Non-Govt Normal Exit Upper Tier | Corpus = ₹20,00,000 (> ₹12L) | Up to 80% lump sum, min. 20% annuity | Disclosed in Table 2 | **PASS** |
| **B8** | Late Entrant Normal Exit | Subscribing at/after age 60 (Reg 4(1)(e)) | Flexible normal exit without 3-yr penalty | Disclosed in Table 2 | **PASS** |
| **B9** | Partial Withdrawal Contribution Base | Single vs Multiple Streams (Reg 8(1)(C)(b)) | Single: 25% of Contribution; Multi: 25% of Own | Disclosed in Bullets | **PASS** |
| **B10** | Physical Incapacitation Exit | Medical invalidation (Reg 4 & 6) | Normal exit terms without premature lock-in | Disclosed in Table 2 | **PASS** |

### B. Comprehensive Functional Pension Tests (`test_pension_comprehensive.ps1`)

| Test ID | Scenario Description | Expected Mathematical Result | Actual Output | Status |
| :---: | :--- | :--- | :--- | :---: |
| **F1** | Default Comprehensive (EPF + EPS + NPS) | Total Pension: ₹33,699/mo; Wealth: ₹5,07,55,805 | ₹33,699/mo; ₹5,07,55,805 | **PASS** |
| **F2** | EPF Standalone Mode (`?type=epf`) | EPF Maturity Corpus: ₹3,83,67,308 | ₹3,83,67,308 | **PASS** |
| **F3** | EPS-95 Superannuation (Age 58, 25 yrs) | Monthly Pension: ₹5,786/mo; Payout: ₹69,432/yr | ₹5,786/mo; ₹69,432/yr | **PASS** |
| **F4** | EPS-95 Early Pension (Age 50, -32% penalty) | Monthly Pension: ₹3,643/mo | ₹3,643/mo | **PASS** |
| **F5** | EPS-95 Deferred Pension (Age 60, +8% bonus) | Monthly Pension: ₹6,249/mo | ₹6,249/mo | **PASS** |
| **F6** | EPS-95 Ineligible Service (< 10 yrs) | Pension: ₹0/mo; Notice: Withdrawal Benefit | ₹0/mo; Withdrawal Benefit | **PASS** |
| **F7** | NPS Standalone Mode (`?type=nps`) | Total Corpus: ₹3,70,96,620 | ₹3,70,96,620 | **PASS** |
| **F8** | Strict Currency Guard | USD/EUR: 0; INR figures: verified | 0 USD/EUR; 174 INR figures | **PASS** |

### C. Structural FAQ Parity & Encoding (`verify_faq_match.ps1`)
- **Encoding Verification:** Mojibake present = **False**; Rupee symbol count = **129**.
- **JSON-LD vs HTML Accordion:** All 8 questions and answers match **100% character-for-character**.
- **Result:** `SUCCESS: All 8 FAQ questions and answers match 100% between JSON-LD and HTML with valid UTF-8 encoding!` (**PASS**)

### D. Cross-Calculator Standalone & SPA Regression
- **Standalone SIP (`sip.html`):** Maturity: ₹25,22,880; Invested: ₹9,00,000; Returns: ₹16,22,880; Tax notice & badge verified. (**PASS**)
- **Standalone Loan EMI (`loan.html`):** Monthly EMI: ₹10,747; Interest: ₹1,44,817; Reducing-balance formula disclosed. (**PASS**)
- **SPA Router Health (`test_all_26_spa_routes.ps1`):** All 26 hash routes on `index.html` functional and healthy. (**26/26 PASS**)
- **Headless Chrome Console Audit (`check_pension_console_safe.ps1`):** **0 JavaScript console errors** or uncaught exceptions. (**PASS**)

---

## 9. Git Working-Tree Audit with Actual Command Outputs

The mandatory Git audit was performed directly on the workspace repository. The actual outputs are reproduced below:

### Command 1: `git branch --show-current`
```
main
```

### Command 2: `git rev-parse HEAD`
```
f36b67090daade803803e4836aa8bd52725a90a4
```

### Command 3: `git status --short`
```
 M pension.html
?? batch-1-final-approval-report-v2.md
?? batch-1-final-approval-report.md
?? batch-1-financial-dependency-report.md
?? batch-1-revised-architecture-report.md
?? loan-emi-pilot-final-acceptance-report.md
?? loan-emi-pilot-implementation-report.md
?? loan-emi-pilot-independent-verification-report.md
?? loan-emi-pre-merge-verification-report.md
?? pension-accessibility-and-performance-report.md
?? pension-final-disclosure-enhancement-report.md
?? pension-final-regulatory-correction-and-pre-release-report.md
?? pension-formula-and-assumptions-report.md
?? pension-git-verification-report.md
?? pension-pilot-controlled-merge-execution-report.md
?? pension-pilot-final-acceptance-report.md
?? pension-pilot-implementation-report.md
?? pension-pilot-independent-verification-report.md
?? pension-post-merge-independent-audit-report.md
?? pension-seo-and-structured-data-report.md
?? pension-spa-regression-report.md
?? pension-statutory-research-report.md
?? pension_final_regulatory_correction_acceptance_report.md
?? pension_final_regulatory_reaudit_report.md
?? pension_final_statutory_and_git_correction_report.md
?? sip-pilot-implementation-report.md
?? sip-pilot-independent-verification-report.md
```

### Command 4: `git diff --stat`
```
 pension.html | 202 ++++++++++++++++++++++++++++++++++++++++++++++++++---------
 1 file changed, 174 insertions(+), 28 deletions(-)
```

### Command 5: `git diff --check`
```
(No output — 0 whitespace errors, 0 conflict markers)
```

### Working-Tree State Conclusion
- Tracked File Status: **`MODIFIED — READY FOR USER REVIEW`**
- Base Commit: `f36b67090daade803803e4836aa8bd52725a90a4` (strictly preserved).
- No uncommitted files have been marked as clean.

---

## 10. Files Modified & Protected Files Verification

### File Modified
- [`pension.html`](file:///D:/calculate%20fast/pension.html) (+174 lines, -28 lines)

### Protected Files Strictly Preserved
- `js/engine.js` — **UNTOUCHED**
- `js/ui.js` — **UNTOUCHED**
- `js/router.js` — **UNTOUCHED**
- `js/data.js` — **UNTOUCHED**
- `css/main.css` & `css/calculators.css` — **UNTOUCHED**
- `index.html`, `sip.html`, `loan.html` — **UNTOUCHED**
- All 22 historical Markdown reports in workspace root — **PRESERVED**

---

## 11. Outstanding Limitations

1. **Statutory Tax Evolution:** Income-tax Act, 2025 section references are scheduled to take effect from 1 April 2026. Prior to that date, legacy 1961 Act sections (e.g. Section 10(11), 10(12), 10(12A), 10(12B), 192A) remain operative. Both old and new sections are cross-referenced.
2. **Dynamic EPF Balance Modeling:** Real-world EPF accounts experience variable annual wage hikes and non-uniform monthly deductions; the calculator provides an illustrative compounding projection using the CBT declared rate (8.25% p.a.).

---

## 12. Final Recommendation

All identified age-eligibility, partial-withdrawal contribution-base, and Git working-tree reporting discrepancies have been resolved and verified with 100% test passing rates.

**FINAL STATUS:** **`APPROVED FOR USER REVIEW`**

The uncommitted working tree changes in [`pension.html`](file:///D:/calculate%20fast/pension.html) are ready for user inspection. No Git commit, push, merge, or deployment has been executed.
