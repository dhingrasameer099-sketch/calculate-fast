# Calculate Fast — SPA Regression & Sibling Compatibility Report

**Project:** Calculate Fast  
**Pilot Under Test:** Indian Pension Standalone Calculator (`pension.html`)  
**Branch:** `pilot/pension-standalone`  
**Commit:** `7960f43`  
**Base Commit:** `8b5151e`  
**Date:** 23 November 2026  
**Auditor:** Quality Assurance Lead & JavaScript Architect  

---

## 1. Regression Testing Context

Calculate Fast operates a dual-architecture platform during its phased transition toward standalone, crawlable calculator landing pages:
1. **The SPA Core**: Anchored at `index.html`, handling dynamic client-side hash routing across 26 distinct calculator tools (`#/calculator/<slug>`).
2. **The Standalone Suite**: Independent HTML landing pages (`loan.html`, `sip.html`, and now `pension.html`) providing optimized crawlability, rich educational copy, and dedicated controllers.

To safeguard production integrity, every standalone pilot must guarantee **zero regression** across the 26 SPA routes and zero degradation of previously accepted standalone pilots.

---

## 2. Protected Files Audit

A strict Git integrity audit was conducted comparing branch `pilot/pension-standalone` against base commit `8b5151e`:

| Protected File Path | Purpose / Subsystem | Modification Status |
|---|---|---|
| `js/engine.js` | Core Mathematical Engine | **UNTOUCHED (0 changes)** |
| `js/ui.js` | Shared SPA UI Subsystems & Modals | **UNTOUCHED (0 changes)** |
| `js/router.js` | Hash-based SPA Router | **UNTOUCHED (0 changes)** |
| `js/data.js` | Global Calculator Metadata Registry | **UNTOUCHED (0 changes)** |
| `index.html` | SPA Master Shell | **UNTOUCHED (0 changes)** |
| `loan.html` | Accepted Loan EMI Standalone Pilot | **UNTOUCHED (0 changes)** |
| `sip.html` | Accepted SIP Standalone Pilot | **UNTOUCHED (0 changes)** |
| `sitemap.xml` | Global Crawl Sitemap | **UNTOUCHED (0 changes)** |
| `robots.txt` | Crawler Directives | **UNTOUCHED (0 changes)** |

Result: **100% of protected files remain in their verified pristine state.**

---

## 3. Comprehensive 26-Route SPA Verification Suite

The regression test suite (`scratch/test_all_26_spa_routes.ps1`) executed headless Chrome instances across each SPA route to verify template mounting, label rendering, and UI component stability:

| Index | Calculator Slug | SPA Hash Route | Status | Rendered Evidence / Component |
|---|---|---|---|---|
| 1 | `standard` | `#/calculator/standard` | **PASS** | Standard Tape Calculator mounted |
| 2 | `income-tax` | `#/calculator/income-tax` | **PASS** | Income Tax Calculator (New vs Old Regime) mounted |
| 3 | `pension` | `#/calculator/pension` | **PASS** | Pension & Retirement Calculator (EPF, EPS & NPS) mounted |
| 4 | `mortgage` | `#/calculator/mortgage` | **PASS** | Home Loan & Mortgage Calculator India mounted |
| 5 | `currency` | `#/calculator/currency` | **PASS** | Global Currency Converter mounted |
| 6 | `sip` | `#/calculator/sip` | **PASS** | SIP Calculator India mounted |
| 7 | `loan` | `#/calculator/loan` | **PASS** | Loan EMI Calculator mounted |
| 8 | `compound-interest` | `#/calculator/compound-interest` | **PASS** | Fixed Deposit (FD) & Compound Interest mounted |
| 9 | `lease` | `#/calculator/lease` | **PASS** | Car Lease & Auto Loan Comparison mounted |
| 10 | `scientific` | `#/calculator/scientific` | **PASS** | Scientific Calculator mounted |
| 11 | `percentage` | `#/calculator/percentage` | **PASS** | Percentage Calculator mounted |
| 12 | `fractions` | `#/calculator/fractions` | **PASS** | Fraction Calculator mounted |
| 13 | `bmi` | `#/calculator/bmi` | **PASS** | BMI & Body Composition Calculator mounted |
| 14 | `calorie` | `#/calculator/calorie` | **PASS** | Calorie & TDEE Macro Calculator mounted |
| 15 | `age` | `#/calculator/age` | **PASS** | Age & Milestone Countdown mounted |
| 16 | `discount` | `#/calculator/discount` | **PASS** | Discount & Sales Tax Calculator mounted |
| 17 | `length-converter` | `#/calculator/length-converter` | **PASS** | Length & Distance Converter mounted |
| 18 | `volume-converter` | `#/calculator/volume-converter` | **PASS** | Volume & Liquid Capacity Converter mounted |
| 19 | `weight-converter` | `#/calculator/weight-converter` | **PASS** | Weight & Mass Converter mounted |
| 20 | `temperature-converter` | `#/calculator/temperature-converter` | **PASS** | Temperature Converter mounted |
| 21 | `area-converter` | `#/calculator/area-converter` | **PASS** | Area & Land Measurement Converter mounted |
| 22 | `speed-converter` | `#/calculator/speed-converter` | **PASS** | Speed & Velocity Converter mounted |
| 23 | `word-counter` | `#/calculator/word-counter` | **PASS** | Word Counter & Character Counter mounted |
| 24 | `tip` | `#/calculator/tip` | **PASS** | Tip & Bill Split Calculator mounted |
| 25 | `salary` | `#/calculator/salary` | **PASS** | Salary & Hourly Wage Converter mounted |
| 26 | `data-storage` | `#/calculator/data-storage` | **PASS** | Data Storage & Download Time mounted |

**SPA Pass Rate: 26 / 26 (100.0%)**

---

## 4. Sibling Standalone Pilots Audit

Automated regression verification was executed for both previously accepted standalone pilots (`loan.html` and `sip.html`):

### 4.1 Standalone Loan EMI (`loan.html`)
- **Default Scenario**: ₹5,00,000 Principal, 10.50% p.a., 5 Years.
  - Monthly EMI: **₹10,747.00**
  - Total Interest: **₹1,44,817.00**
  - Total Repayment: **₹6,44,817.00**
  - Statutory Reducing-Balance Formula Disclosed: **Confirmed**
- **Status**: **PASS (100% verified)**

### 4.2 Standalone SIP Calculator (`sip.html`)
- **Default Scenario**: ₹5,000/mo, 12% p.a., 15 Years.
  - Maturity Value: **₹25,22,880**
  - Total Invested: **₹9,00,000**
  - Wealth Gain: **₹16,22,880**
  - Inflation Value: **₹10,52,710**
- **LTCG Tax Estimate Badge & Disclosures**:
  - Badge text: `Illustrative Simulation Only`
  - Tax Notice: Identifies Section 112A 12.5% lump-sum model and discloses Section 111A STCG / multi-year SWP limitations.
- **Timing Verification**:
  - Annuity Due (Beginning): **₹11,61,695**
  - Ordinary Annuity (End): **₹11,50,193**
- **Status**: **PASS (100% verified)**

---

## 5. Regression Verdict

**REGRESSION VERDICT: ZERO REGRESSION CONFIRMED**

The implementation of `pension.html` on branch `pilot/pension-standalone` has zero adverse impact on existing SPA functionality, shared data registries, or previously deployed standalone pilot calculators.
