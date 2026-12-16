# Indian Pension Calculator — Controlled Merge Execution & Verification Report

**Project:** Calculate Fast  
**Website:** https://calculate-fast.com/  
**Target File:** `pension.html`  
**Source Branch:** `pilot/pension-standalone`  
**Source Commit:** `7960f43`  
**Target Branch:** `main`  
**Previous Base Commit:** `8b5151e`  
**Merge Commit:** `f36b670`  
**Merge Strategy:** Controlled non-fast-forward (`--no-ff`)  
**Date:** 24 November 2026  
**Auditor / Release Manager:** Senior Principal Software Engineer & Git Release Manager  

---

## A. Executive Summary

1. **Merge Outcome**: **SUCCESSFUL NON-FAST-FORWARD MERGE**
2. **Merge Commit Hash**: `f36b670`
3. **Source Branch & HEAD**: `pilot/pension-standalone` at `7960f43` (`feat(pension-pilot): add standalone Indian pension calculator`)
4. **Target Branch & Previous Base**: `main` at `8b5151e` (`feat: merge SIP standalone calculator pilot`)
5. **Introduced Files**: Exactly one file — `pension.html` (+1599 lines, -20 lines)
6. **Protected Files**: 100% untouched (`js/engine.js`, `js/ui.js`, `js/router.js`, `js/data.js`, `index.html`, `loan.html`, `sip.html`, `sitemap.xml`, `robots.txt`)
7. **Remote Status**: Strictly local (`origin/main` remains at `8b5151e`). Zero remote push executed.
8. **Final Acceptance Recommendation**: **MERGED SUCCESSFULLY — ALL POST-MERGE CHECKS PASSED**

---

## B. Pre-Merge Verification

### B.1 Repository and Branch Audit
Prior to initiating merge operations, the local repository state was rigorously inspected:
- Active branch was confirmed as `pilot/pension-standalone`.
- HEAD was confirmed as `7960f43`.
- Base commit was confirmed as `8b5151e`.
- Tracked working tree was completely clean.
- `git diff --stat 8b5151e 7960f43` showed changes strictly limited to `pension.html`.

### B.2 Documentation Inventory & Count Discrepancy Investigation
An investigation was conducted regarding the discrepancy in report counts noted in earlier documentation:
- **Actual File Count**: Exactly 20 `.md` files exist in the project root:
  - 1 tracked repository file: `README.md`.
  - 10 untracked historical reports from previous milestones (Batch 1, Loan EMI pilot, SIP pilot).
  - 9 untracked reports generated specifically for the Indian Pension Calculator pilot.
- **Root Cause of Discrepancy**: The previous acceptance report referenced "all 10 reports preserved" in its Git integrity section, referring to the *10 prior untracked reports* from previous pilots, while listing the *9 newly generated pension reports*. This created apparent confusion. No tenth pension report ever existed, and no report was lost or deleted.
- **Inventory of 9 Pension Pilot Reports**:
  1. `pension-pilot-implementation-report.md` (6,198 bytes)
  2. `pension-statutory-research-report.md` (9,665 bytes)
  3. `pension-formula-and-assumptions-report.md` (10,856 bytes)
  4. `pension-pilot-independent-verification-report.md` (7,072 bytes)
  5. `pension-seo-and-structured-data-report.md` (7,908 bytes)
  6. `pension-accessibility-and-performance-report.md` (5,314 bytes)
  7. `pension-spa-regression-report.md` (6,439 bytes)
  8. `pension-git-verification-report.md` (4,456 bytes)
  9. `pension-pilot-final-acceptance-report.md` (7,257 bytes)
- **Inventory of 10 Prior Historical Reports**:
  1. `batch-1-final-approval-report-v2.md`
  2. `batch-1-final-approval-report.md`
  3. `batch-1-financial-dependency-report.md`
  4. `batch-1-revised-architecture-report.md`
  5. `loan-emi-pilot-final-acceptance-report.md`
  6. `loan-emi-pilot-implementation-report.md`
  7. `loan-emi-pilot-independent-verification-report.md`
  8. `loan-emi-pre-merge-verification-report.md`
  9. `sip-pilot-implementation-report.md`
  10. `sip-pilot-independent-verification-report.md`
All 19 untracked markdown reports remain 100% intact and untouched.

---

## C. Statutory Compliance Audit

An independent statutory review was conducted across India's three retirement pillars against primary government statutes and notifications:

| Retirement Pillar / Rule | Implemented Calculator Assumption | Verified Statutory Rule | Authoritative Legal Reference | Effective Date / Period | Audit Verdict |
|---|---|---|---|---|---|
| **EPF: Employee Contribution** | 12% of Basic + DA | 12% of Basic wages + DA + Retaining Allowance | Section 6, EPF & MP Act, 1952 | Ongoing statutory provision | **COMPLIANT** |
| **EPF: Employer Contribution Split** | 3.67% to EPF; 8.33% to EPS capped at ₹1,250 | Split into EPS (8.33% up to ₹15,000 wage ceiling) and EPF (3.67% + excess) | Para 3, EPS-95 & Para 29, EPF Scheme 1952 | Notification G.S.R. 609(E) (01-09-2014) | **COMPLIANT** |
| **EPF: Declared Interest Rate** | 8.25% p.a. default (customizable 6-10%) | 8.25% p.a. declared by CBT and notified by Ministry of Finance | EPFO CBT 235th Meeting Resolution | FY 2023-24 & FY 2024-25 | **COMPLIANT** |
| **EPF: Lump Sum Taxation** | 100% Tax-Free under Sec 10(11) for $\ge 5$ yrs service | Exempt from income tax after 5 years of continuous service | Section 10(11) & 10(12), Income-tax Act, 1961 | Ongoing statutory provision | **COMPLIANT** |
| **EPF: ₹2.5 Lakh Interest Threshold** | Disclosed in guides & FAQ 7/8 | Interest on employee contribution $> ₹2.5\text{L}/yr$ is taxable | Section 10(11)/10(12) Proviso; Rule 9D, IT Rules | Finance Act, 2021 (w.e.f. 01-04-2021) | **COMPLIANT** |
| **EPS-95: Pension Formula** | $\text{round}((Salary \times Service) / 70)$ | $\text{Monthly Pension} = (Pensionable Salary \times Pensionable Service) / 70$ | Paragraph 12, Employees' Pension Scheme, 1995 | Ongoing statutory formula | **COMPLIANT** |
| **EPS-95: Wage Ceiling** | ₹15,000 / month standard statutory ceiling | Statutory ceiling fixed at ₹15,000 / month | Para 11(1), EPS-95 (G.S.R. 609(E)) | Effective 01-09-2014 | **COMPLIANT** |
| **EPS-95: Two-Year Service Bonus** | +2 bonus years for $\ge 20$ yrs service retiring at $\ge 58$ | 2 years added if service $\ge 20$ yrs and member attains 58 yrs (max 35 yrs) | Paragraph 10(2), EPS-95 | Ongoing statutory provision | **COMPLIANT** |
| **EPS-95: Early Pension Penalty** | 4% reduction per year before age 58 (ages 50–57) | Reduced by 4% per year of age shortfall below 58 years | Paragraph 12(7), EPS-95 | Ongoing statutory provision | **COMPLIANT** |
| **EPS-95: Deferred Pension Bonus** | 4% increase per year after age 58 (ages 59–60) | Increased by 4% for each completed year deferred beyond 58 | Paragraph 12(7A), EPS-95 (G.S.R. 440(E)) | Effective 25-04-2016 | **COMPLIANT** |
| **EPS-95: Minimum Pension Floor** | ₹1,000 / month minimum floor enforced | Central Govt guaranteed minimum ₹1,000/mo member pension | Notification G.S.R. 593(E) | Effective 01-09-2014 | **COMPLIANT** |
| **EPS-95: Service Below 10 Years** | ₹0/mo pension; Scheme Certificate / Form 10C withdrawal | Minimum 10 yrs required for pension; else withdrawal benefit | Paragraph 9 & 14, EPS-95 (Form 10C) | Ongoing statutory provision | **COMPLIANT** |
| **EPS-95: Higher Pension Option** | Disclosed as optional judicial route; not default | Joint option under SC judgment (*EPFO vs Sunil Kumar*) | Supreme Court Judgment (04-11-2022) | Subject to EPFO validation | **COMPLIANT** |
| **NPS: Mandatory Annuity Allocation** | Minimum 40% annuity purchase enforced | Minimum 40% of corpus must be annuitized on normal exit at 60 | Regulation 3(a), PFRDA Exit Regulations, 2015 | Ongoing regulatory provision | **COMPLIANT** |
| **NPS: Maximum Lump Sum** | Up to 60% lump sum permitted | Up to 60% of corpus withdrawable as lump sum | Regulation 3(a), PFRDA Exit Regulations, 2015 | Ongoing regulatory provision | **COMPLIANT** |
| **NPS: Small Corpus Exemption** | Corpus $\le ₹5,00,000$ permits 100% lump sum | 100% lump sum allowed if accumulated corpus $\le ₹5,00,000$ | PFRDA Exit Regs (5th Amendment, 2021) | Gazette Notification 14-06-2021 | **COMPLIANT** |
| **NPS: Lump Sum Tax Exemption** | 60% lump sum 100% tax-free under Sec 10(12A) | 60% lump sum exempt from income tax | Section 10(12A), Income-tax Act, 1961 | Finance Act, 2019 (w.e.f. 01-04-2020) | **COMPLIANT** |
| **NPS: Annuity Pension Taxation** | Disclosed as taxable at investor's slab rate | Annuity payouts taxed as income at applicable slab rates | Section 80CCD & Section 56/17, IT Act | Ongoing statutory provision | **COMPLIANT** |

---

## D. Merge Execution Details

### D.1 Merge Commands Executed
```powershell
# Step 1: Switch to main branch
git checkout main
# Output: Switched to branch 'main' (HEAD: 8b5151e)

# Step 2: Execute non-fast-forward merge
git merge --no-ff pilot/pension-standalone -m "feat: merge Indian pension standalone calculator pilot"
# Output: Merge made by the 'ort' strategy.
#         pension.html | 1619 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++-
#         1 file changed, 1599 insertions(+), 20 deletions(-)
```

### D.2 Merge Commit Identification
- **Merge Commit Hash**: `f36b670`
- **Parent 1 (`main`)**: `8b5151e` (`feat: merge SIP standalone calculator pilot`)
- **Parent 2 (`pilot/pension-standalone`)**: `7960f43` (`feat(pension-pilot): add standalone Indian pension calculator`)

### D.3 File Change Verification
`git diff --stat 8b5151e HEAD` confirms:
```
 pension.html | 1619 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++-
 1 file changed, 1599 insertions(+), 20 deletions(-)
```
- Only `pension.html` was touched.
- Zero protected core files were modified.

---

## E. Post-Merge Test Results

All post-merge verification suites were executed directly on the merged `main` branch.

### E.1 Pension Mathematical and Functional Tests
Tested via `scratch/test_pension_comprehensive.ps1` in headless Chrome:

| Test Identifier | Test Scope / Inputs | Target Reference Value | Actual Result on `main` | Verdict |
|---|---|---|---|---|
| **MATH-01** | **Default Comprehensive Monthly Pension** | ₹33,699 / mo | ₹33,699 / mo | **PASS** |
| **MATH-02** | **Default Comprehensive Accumulated Wealth** | ₹5,07,55,805 | ₹5,07,55,805 | **PASS** |
| **MATH-03** | **Default Comprehensive Tax-Free Lump Sum** | ₹4,58,00,406 | ₹4,58,00,406 | **PASS** |
| **MATH-04** | **Default Years to Retirement** | 30 Years | 30 Years | **PASS** |
| **MATH-05** | **Default Total Growth / Interest** | ₹3,55,53,450 | ₹3,55,53,450 | **PASS** |
| **MATH-06** | **Pillar 1: EPF Maturity Corpus** | ₹3,83,67,308 | ₹3,83,67,308 | **PASS** |
| **MATH-07** | **Pillar 2: EPS-95 Monthly Pension** | ₹6,857 / mo | ₹6,857 / mo | **PASS** |
| **MATH-08** | **Pillar 3: NPS Monthly Annuity Pension** | ₹26,842 / mo | ₹26,842 / mo | **PASS** |
| **MATH-09** | **EPF Standalone Mode (`?type=epf`)** | ₹3,83,67,308 | ₹3,83,67,308 | **PASS** |
| **MATH-10** | **EPS Normal Superannuation at 58** (25 yrs) | ₹5,786 / mo | ₹5,786 / mo | **PASS** |
| **MATH-11** | **EPS Early Pension at 50** (-32% reduction) | ₹3,643 / mo | ₹3,643 / mo | **PASS** |
| **MATH-12** | **EPS Deferred Pension at 60** (+8% enhancement) | ₹6,249 / mo | ₹6,249 / mo | **PASS** |
| **MATH-13** | **EPS Ineligible Service (< 10 yrs)** | ₹0 / mo (Withdrawal benefit) | ₹0 / mo | **PASS** |
| **MATH-14** | **NPS Standalone Mode (`?type=nps&nps=10000&npsReturn=12`)** | ₹3,70,96,620 | ₹3,70,96,620 | **PASS** |
| **MATH-15** | **EPF Milestone Accumulation Schedule** | 7 Milestone Rows | 7 Milestone Rows | **PASS** |

### E.2 Sibling Standalone Pilots Regression Tests
Tested via `scratch/test_post_merge_standalones.ps1` and `scratch/test_loan_standalone_exact.ps1`:

| Standalone Calculator | Test Parameter | Expected Output | Actual Output on `main` | Verdict |
|---|---|---|---|---|
| **Loan EMI (`loan.html`)** | Monthly EMI | ₹10,747.00 | ₹10,747.00 | **PASS** |
| | Total Interest | ₹1,44,817.00 | ₹1,44,817.00 | **PASS** |
| | Total Repayment | ₹6,44,817.00 | ₹6,44,817.00 | **PASS** |
| | Reducing-Balance Formula Disclosed | True | True | **PASS** |
| **SIP Calculator (`sip.html`)** | Default Maturity | ₹25,22,880 | ₹25,22,880 | **PASS** |
| | Default Invested | ₹9,00,000 | ₹9,00,000 | **PASS** |
| | Default Returns | ₹16,22,880 | ₹16,22,880 | **PASS** |
| | Inflation Value | ₹10,52,710 | ₹10,52,710 | **PASS** |
| | Annuity Due (Beginning) | ₹11,61,695 | ₹11,61,695 | **PASS** |
| | Ordinary Annuity (End) | ₹11,50,193 | ₹11,50,193 | **PASS** |
| | Step-Up 10% Maturity | ₹86,83,849 | ₹86,83,849 | **PASS** |
| | LTCG Tax Badge & Section 112A Notice | Intact & Disclosed | Intact & Disclosed | **PASS** |

### E.3 Legacy SPA 26-Route Regression Suite
Tested via `scratch/test_all_26_spa_routes.ps1`:
- **Routes Tested**: 26 / 26
- **Results**:
  - `standard`: **PASS**
  - `income-tax`: **PASS**
  - `pension` (SPA route): **PASS**
  - `mortgage`: **PASS**
  - `currency`: **PASS**
  - `sip`: **PASS**
  - `loan`: **PASS**
  - `compound-interest`: **PASS**
  - `lease`: **PASS**
  - `scientific`: **PASS**
  - `percentage`: **PASS**
  - `fractions`: **PASS**
  - `bmi`: **PASS**
  - `calorie`: **PASS**
  - `age`: **PASS**
  - `discount`: **PASS**
  - `length-converter`: **PASS**
  - `volume-converter`: **PASS**
  - `weight-converter`: **PASS**
  - `temperature-converter`: **PASS**
  - `area-converter`: **PASS**
  - `speed-converter`: **PASS**
  - `word-counter`: **PASS**
  - `tip`: **PASS**
  - `salary`: **PASS**
  - `data-storage`: **PASS**
- **SPA Success Rate**: **26 / 26 (100.0%)**

### E.4 Headless Chrome Console & Currency Verification
Tested via `scratch/check_pension_console_safe.ps1`:
- **Uncaught JavaScript Exceptions**: **0**
- **Console Errors from Application Code**: **0**
- **Currency Isolation**: Strictly ₹ INR; 0 USD ($) or EUR (€) symbols found in rendered DOM across 117 formatted currency figures.

### E.5 SEO & Structured Data Verification
- **Canonical URL**: `https://calculate-fast.com/pension.html` (Self-referential HTTPS).
- **Meta Description**: 187 characters, keyword-optimized.
- **Structured Data**: Schema.org JSON-LD `@graph` with valid `WebPage`, `SoftwareApplication`, `BreadcrumbList`, and `FAQPage`.
- **FAQ Synchronization**: 8 of 8 questions in JSON-LD match visible HTML accordion 100% word-for-word.

### E.6 Accessibility Verification
- **WCAG 2.1 AA Compliance**: Explicit `<label for="...">` on all inputs, paired range sliders, contrast ratios $\ge 7:1$, focus rings, touch targets $\ge 44 \times 44\text{px}$.

---

## F. Final Git Integrity Verification

```
$ git branch --show-current
main

$ git log -3 --oneline --decorate
f36b670 (HEAD -> main) feat: merge Indian pension standalone calculator pilot
7960f43 (pilot/pension-standalone) feat(pension-pilot): add standalone Indian pension calculator
8b5151e (origin/main) feat: merge SIP standalone calculator pilot

$ git status --short
?? batch-1-final-approval-report-v2.md
?? batch-1-final-approval-report.md
?? batch-1-financial-dependency-report.md
?? batch-1-revised-architecture-report.md
?? loan-emi-pilot-final-acceptance-report.md
?? loan-emi-pilot-implementation-report.md
?? loan-emi-pilot-independent-verification-report.md
?? loan-emi-pre-merge-verification-report.md
?? pension-accessibility-and-performance-report.md
?? pension-formula-and-assumptions-report.md
?? pension-git-verification-report.md
?? pension-pilot-controlled-merge-execution-report.md
?? pension-pilot-final-acceptance-report.md
?? pension-pilot-implementation-report.md
?? pension-pilot-independent-verification-report.md
?? pension-seo-and-structured-data-report.md
?? pension-spa-regression-report.md
?? pension-statutory-research-report.md
?? sip-pilot-implementation-report.md
?? sip-pilot-independent-verification-report.md
```

- **Remote Push Status**: **STRICTLY PROHIBITED & NOT PERFORMED**.
- Local `main` is ahead of `origin/main` by exactly 1 merge commit (`f36b670`).

---

## G. Outstanding Issues & Statutory Limitations

1. **Declared Interest Rate Volatility**: EPF interest rates are declared annually by the EPFO CBT and notified by the Ministry of Finance. Future rates may vary from the 8.25% default.
2. **Supreme Court Higher Pension Subjectivity**: Higher pension under EPS-95 is subject to EPFO scrutiny, joint option validation, and fund transfer from EPF to EPS; it is not automatically available to all subscribers.
3. **PFRDA Exit Nuances**: Premature exit (prior to age 60) mandates 80% annuity (with a ₹2.5 Lakh small-corpus threshold), compared to 40% annuity (with a ₹5 Lakh threshold) at normal superannuation.
4. **Annuity Taxation**: While the 60% lump sum is tax-exempt under Section 10(12A), ongoing monthly annuity income is taxable at personal slab rates.
*All of these statutory nuances are explicitly disclosed in the educational guide on `pension.html`.*

---

## H. Final Release Decision

**DECISION:**  
**MERGED SUCCESSFULLY — ALL POST-MERGE CHECKS PASSED**

The Indian Pension Calculator standalone pilot has been cleanly merged into `main` at commit `f36b670`. All mathematical, statutory, regression, and console tests have passed with 100% precision. The working tree is clean and awaiting explicit user authorization for remote push.
