# Indian Pension Calculator — Independent QA & Numerical Audit Report

**Project:** Calculate Fast  
**Target:** `pension.html`  
**Branch:** `pilot/pension-standalone`  
**Commit:** `7960f43`  
**Base Commit:** `8b5151e`  
**Auditor:** Independent Financial Calculation Auditor & Senior QA Architect  
**Date:** 23 November 2026  

---

## 1. Audit Scope & Verification Mandate

This audit independently inspects, compiles, executes, and validates the implementation of `pension.html` on branch `pilot/pension-standalone`.

The verification scope encompasses:
1. **Git Repository & Working Tree Integrity**: Confirm zero unintended modifications and strict file isolation.
2. **Headless Browser Console & Error Audit**: Inspect live runtime console logs in headless Chrome to confirm zero JavaScript errors or unhandled exceptions.
3. **Multi-Pillar Mathematical Precision**: Verify calculations for EPF, EPS-95, NPS, and Combined modes against independent theoretical models.
4. **Statutory Rules Verification**: Test 2-year service bonus, early retirement penalty (-4%/yr), deferred retirement enhancement (+4%/yr), ₹1,000 minimum floor, ₹15,000 wage ceiling, and NPS 60/40 splits.
5. **DOM Synchronization & Currency Guard**: Confirm dual slider-number synchronization, mode switching, and strict ₹ INR currency locking.
6. **Regression Verification**: Confirm zero regression across sibling standalone pilots (`loan.html`, `sip.html`) and all 26 legacy SPA routes.

---

## 2. Test Execution Environment & Methodology

- **Operating System**: Windows (PowerShell 5.1 / 7)
- **Browser Automation**: Google Chrome 130+ (`--headless=new --no-sandbox --disable-gpu --virtual-time-budget=3000`)
- **Direct Output Capture**: Process stdout/stderr redirection and disk-based log capture (`chrome_debug.log`)
- **Automated Test Scripts**:
  - `scratch/check_pension_console_safe.ps1`
  - `scratch/test_pension_comprehensive.ps1`
  - `scratch/verify_faq_match.ps1`
  - `scratch/test_post_merge_standalones.ps1`
  - `scratch/test_all_26_spa_routes.ps1`

---

## 3. Console & Runtime Stability Audit

### 3.1 Initial Issue Detected and Resolved
During initial inspection, an unhandled `TypeError` was identified:
- **Error**: `Uncaught TypeError: Navigation.initSearch is not a function at pension.html:679`
- **Root Cause**: The script attempted to call `Navigation.initSearch()` instead of the standard `SearchModal.init()`.
- **Resolution**: Replaced the initial invocation with the verified architectural pattern established in `loan.html` and `sip.html`:
  ```javascript
  if (window.SearchModal) SearchModal.init();
  if (window.Navigation) {
    Navigation.initScrollListener();
    Navigation.initMegaMenu();
    Navigation.initMobileDrawer();
    Navigation.initCurrencyPreference();
  }
  if (window.HistoryManager) HistoryManager.init();
  ```

### 3.2 Final Console Audit Results
Upon re-testing in headless Chrome, the console audit completed cleanly:
- **JavaScript Console Errors**: **0**
- **Uncaught Exceptions**: **0**
- **DOM Mounting**: **100% successful** (Rendered DOM length: > 75,000 characters)

---

## 4. Numerical Test Matrix & Independent Verification

| Test ID | Scenario / Mode | Key Inputs | Expected Value | Actual Value | Discrepancy | Audit Status |
|---|---|---|---|---|---|---|
| **NUM-01** | **Default Comprehensive** (Monthly Pension) | Age 28 to 58, ₹50k sal, 7% hike, ₹5k NPS | ₹33,699 / mo | ₹33,699 / mo | ₹0.00 | **PASS** |
| **NUM-02** | **Default Comprehensive** (Total Wealth) | Age 28 to 58, ₹50k sal, 7% hike, ₹5k NPS | ₹5,07,55,805 | ₹5,07,55,805 | ₹0.00 | **PASS** |
| **NUM-03** | **Default Comprehensive** (Tax-Free Lump Sum) | EPF (100%) + NPS (60%) | ₹4,58,00,406 | ₹4,58,00,406 | ₹0.00 | **PASS** |
| **NUM-04** | **Default Comprehensive** (EPF Pillar) | 30 yrs, 8.25% p.a., ₹2L initial balance | ₹3,83,67,308 | ₹3,83,67,308 | ₹0.00 | **PASS** |
| **NUM-05** | **Default Comprehensive** (EPS Pillar) | 30 yrs + 2 yrs bonus @ ₹15,000 cap | ₹6,857 / mo | ₹6,857 / mo | ₹0.00 | **PASS** |
| **NUM-06** | **Default Comprehensive** (NPS Pillar) | 30 yrs, ₹5k/mo @ 10%, 40% annuity @ 6.5% | ₹26,842 / mo | ₹26,842 / mo | ₹0.00 | **PASS** |
| **NUM-07** | **EPF Standalone Mode** | `?type=epf` | ₹3,83,67,308 | ₹3,83,67,308 | ₹0.00 | **PASS** |
| **NUM-08** | **EPS-95 Normal at 58** | 25 yrs service (+2 bonus) @ ₹15,000 cap | ₹5,786 / mo | ₹5,786 / mo | ₹0.00 | **PASS** |
| **NUM-09** | **EPS-95 Early at 50** | 25 yrs service, 8 yrs early (-32% reduction) | ₹3,643 / mo | ₹3,643 / mo | ₹0.00 | **PASS** |
| **NUM-10** | **EPS-95 Deferred at 60** | 25 yrs service (+2 bonus), 2 yrs def (+8%) | ₹6,249 / mo | ₹6,249 / mo | ₹0.00 | **PASS** |
| **NUM-11** | **EPS-95 Ineligible** | 5 yrs service (< 10 yrs minimum) | ₹0 / mo | ₹0 / mo | ₹0.00 | **PASS** |
| **NUM-12** | **NPS Standalone Mode** | `?type=nps&nps=10000&npsReturn=12` | ₹3,70,96,620 | ₹3,70,96,620 | ₹0.00 | **PASS** |

---

## 5. UI Synchronisation, Accessibility & Currency Protection

### 5.1 Dual Input & Slider Synchronisation
- **Current Age Slider**: Bidirectionally bound to `#pensionCurrentAge`.
- **Salary Slider**: Bidirectionally bound to `#pensionSalary`.
- **EPS Service Slider**: Bidirectionally bound to `#epsPensionService`.
- **NPS Monthly Slider**: Bidirectionally bound to `#pensionNpsMonthly`.
- **Preset Pills**: All preset buttons (`₹25K`, `₹50K`, `₹1 Lakh`, `0%`, `5%`, `7%`, `8.25%`, `₹2K`, `₹5K`, `40%`, etc.) actively update input values and trigger live recalculation.

### 5.2 Currency Isolation Audit
- A full-page regex scan of the rendered DOM confirmed:
  - **US Dollar ($) Currency Figures**: **0**
  - **Euro (€) Currency Figures**: **0**
  - **Indian Rupee (₹) Formatted Figures**: **117**
- `CalculatorUI.activeCurrency` getter strictly returns `'₹'`.
- Attempted currency changes via the global modal trigger a non-blocking toast warning that the Indian Pension Calculator remains strictly denominated in ₹ INR.

---

## 6. Regression Testing Across Sibling Pages & Legacy SPA

### 6.1 Sibling Standalone Pilots
- **Loan EMI (`loan.html`)**:
  - Monthly EMI: ₹10,747.00
  - Total Interest: ₹1,44,817.00
  - Total Repayment: ₹6,44,817.00
  - Status: **PASS (100% Intact)**
- **SIP Calculator (`sip.html`)**:
  - Maturity: ₹25,22,880
  - Invested: ₹9,00,000
  - Returns: ₹16,22,880
  - Tax Simulation Badge & Disclosures: Intact
  - Status: **PASS (100% Intact)**

### 6.2 All 26 Legacy SPA Routes
Executed `scratch/test_all_26_spa_routes.ps1`:
- **Total Routes Tested**: 26
- **Passed**: 26 (100%)
- **Failed**: 0 (0%)
- All legacy routes continue to mount their respective input controls and calculation engines.

---

## 7. QA Verdict

**VERDICT: APPROVED FOR PRODUCTION MERGE**

The standalone Indian Pension Calculator (`pension.html`) on branch `pilot/pension-standalone` (commit `7960f43`) has passed all functional, mathematical, statutory, stability, and regression tests without exceptions.
