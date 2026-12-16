# Batch 1 Dependency & Architectural Inspection Report
## Eight Financial & Compensation Calculators

**Project:** Calculate Fast ([calculate-fast.com](https://calculate-fast.com/))  
**Target Batch:** Batch 1 – Financial Calculators  
**Scope:** Architectural Inspection & Complete Dependency Analysis  
**Date:** November 22, 2026  
**Status:** Inspection Completed – Awaiting Approval Prior to Implementation  

---

## Executive Summary

As a Senior JavaScript Architect, a comprehensive static analysis and architectural audit was conducted across the Calculate Fast codebase to map every file, algorithm, template, event binder, route, and shared dependency for the **eight Batch 1 calculators**:

1. **SIP Calculator India** (`sip`)
2. **Income Tax Calculator** (`income-tax`)
3. **Pension & Retirement Calculator** (`pension`)
4. **Personal & Auto Loan EMI Calculator** (`loan`)
5. **Home Loan & Mortgage Calculator** (`mortgage`)
6. **Fixed Deposit & Compound Interest Calculator** (`compound-interest`)
7. **Car Lease vs Auto Loan Calculator** (`lease`)
8. **Salary & Hourly Wage Converter** (`salary`)

### Key Architectural Findings:
- **No Migration Required for Engine Logic:** All 8 mathematical algorithms already exist in [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) with verified statutory formulas (RBI reducing-balance, Section 115BAC Finance Act 2024, EPF 8.25%, EPS-95, SEBI/AMFI Annuity Due). `js/engine.js` remains **100% untouched**.
- **Existing HTML File Discrepancies:**
  - [`sip.html`](file:///d:/calculate%20fast/sip.html) exists as a 466-line educational guide + schema, currently linking via CTA to the SPA container.
  - [`income-tax.html`](file:///d:/calculate%20fast/income-tax.html) (84 lines) and [`pension.html`](file:///d:/calculate%20fast/pension.html) (84 lines) contain rich SEO metadata & JSON-LD, but their bodies currently execute client-side redirects to `index.html#/calculator/*`.
  - [`loan.html`](file:///d:/calculate%20fast/loan.html), [`mortgage.html`](file:///d:/calculate%20fast/mortgage.html), [`compound-interest.html`](file:///d:/calculate%20fast/compound-interest.html), and [`lease.html`](file:///d:/calculate%20fast/lease.html) (12–14 lines) are minimal redirect stubs.
  - `salary.html` **does not exist on disk** yet (it is currently accessible solely through the SPA route `#/calculator/salary`).
- **Heavy UI Layer in `js/ui.js`:** The templates and event binders for these 8 calculators account for **~122 KB** of the 253 KB in `js/ui.js`. Standalone page generation will allow each page to bundle or initialize only its specific template and binder, drastically cutting runtime parsing overhead.
- **Shared Subsystem Dependencies:** All 8 calculators share common interfaces:
  1. `window.Engine` (computation & currency/INR formatting)
  2. `window.CALCULATORS` from `js/data.js` (metadata, formulas, FAQs)
  3. `HistoryManager` from `js/history.js` (`localStorage['calc_fast_history']`)
  4. `Toast` from `js/history.js` (notification alerts)
  5. Active Currency preference (`localStorage['calc_fast_currency']`)

---

## Detailed Dependency Inventory for Batch 1

```
+-------------------------------------------------------------------------------------------------------------------------+
| Calculator            | Existing URL / File     | Engine Function       | UI Template           | UI Binder             |
+-------------------------------------------------------------------------------------------------------------------------+
| 1. SIP Calculator     | /sip.html (466 lines)   | calculateSip          | getSipTemplate        | bindSipCalculator     |
| 2. Income Tax         | /income-tax.html (84 l) | calculateIncomeTax    | getIncomeTaxTemplate  | bindIncomeTaxCalculator|
| 3. Pension            | /pension.html (84 l)    | calculatePension      | getPensionTemplate    | bindPensionCalculator |
| 4. Loan EMI           | /loan.html (12 lines)   | calculateLoanEmi      | getLoanTemplate       | bindLoanCalculator    |
| 5. Mortgage           | /mortgage.html (12 l)   | calculateMortgage     | getMortgageTemplate   | bindMortgageCalculator|
| 6. Compound Interest  | /compound-interest.html | calculateCompoundInterest | getCompoundInterestTemplate | bindCompoundCalculator |
| 7. Car Lease          | /lease.html (14 lines)  | calculateCarLease     | getCarLeaseTemplate   | bindLeaseCalculator   |
| 8. Salary Converter   | None (SPA route only)   | calculateSalary       | getSalaryTemplate     | bindSalaryCalculator  |
+-------------------------------------------------------------------------------------------------------------------------+
```

---

## 1. SIP Calculator India (`sip`)

### A. Existing URL & HTML File
- **Standalone Canonical URL:** `https://calculate-fast.com/sip.html`
- **Existing File:** [`sip.html`](file:///d:/calculate%20fast/sip.html) (466 lines).
- **Current State:** Contains high-quality educational content, FAQPage schema, Annuity Due formulas, and AdSense containers, but features an interactive CTA button linking to `index.html#/calculator/sip` rather than hosting the interactive engine directly.
- **Legacy SPA Route:** `index.html#/calculator/sip` (or `#/calculator/sip`).

### B. Calculation Engine (`js/engine.js`)
- **Function Name:** `Engine.calculateSip` (Char 5,268; lines ~135–225).
- **Input Parameters & Defaults:**
  ```javascript
  calculateSip({
    monthlyInvestment = 5000,
    expectedReturnRate = 12,
    timePeriodYears = 15,
    timePeriodMonths = 0,
    stepUpPercent = 0,
    timing = 'beginning', // 'beginning' (Annuity Due) or 'end' (Ordinary Annuity)
    inflationRate = 6.0
  })
  ```
- **Mathematical Formulations:**
  - Annuity Due (NACH 1st–10th): $M = P \times \left[\frac{(1+i)^n - 1}{i}\right] \times (1+i)$.
  - Ordinary Annuity: $M = P \times \left[\frac{(1+i)^n - 1}{i}\right]$.
  - Annual Step-Up: $P(y) = P_1 \times (1 + s)^{y-1}$ compounding remaining months.
  - Inflation Discounting: $\text{Real FV} = \frac{M}{(1 + \text{inf})^T}$.
  - Capital Gains Tax: Section 112A (LTCG @ 12.5% exceeding ₹1.25L) & Section 111A (STCG @ 20%).
  - Multi-Scenario Projections: Conservative (8%), Moderate (12%), Aggressive (15%).
- **Outputs Returned:**
  `{ investedAmount, totalReturns, maturityValue, realMaturityValue, inflationAdjustedPurchasingPower, capitalGainsTax, postTaxMaturity, wealthGainRatio, annualStepUpSchedule, scenarioAnalysis, schedule }`
- **Formatting Helper:** `Engine.formatInr(amount)`.

### C. UI Template (`js/ui.js`)
- **Template Method:** `CalculatorUI.getSipTemplate(calc)` (Char 28,093 to 46,235; ~18.1 KB).
- **DOM Inputs (51 IDs total):**
  - Inputs & Sliders: `sipMonthly` / `sliderSipMonthly`, `sipYears` / `sliderSipYears`, `sipMonths`, `sipReturn` / `sliderSipReturn`, `sipStepUp` / `sliderSipStepUp`, `sipInflation`, `sipTiming`.
  - Preset Chips: `sipAmountPresets`, `sipTenurePresets`, `sipReturnPresets`, `sipStepUpPresets`, `sipTimingPills`.
  - Outputs: `resSipMaturity`, `resSipInvested`, `resSipReturns`, `resSipWealthGain`, `resSipInflationVal`, `resSipTaxAmt`, `resSipPostTax`, `resSipMultiple`.
  - Visualizations: SVG Donut Chart (`donutInvested`, `donutReturns`, `donutMultiple`), Scenario cards (`scenConservative`, `scenModerate`, `scenAggressive`), and Milestone Schedule Table (`sipScheduleTableBody`).
  - Action Controls: `btnCalcSip`, `btnResetSip`, `btnCopySip`, `btnSaveSip`.

### D. Event Binders & Shared Dependencies
- **Binder Method:** `CalculatorUI.bindSipCalculator()` (Char 163,999 to 179,098; ~15.1 KB).
- **Event Listeners Attached:**
  - `input` & `change`: 4 synchronized numeric-slider pairs.
  - `click`: Quick-preset chips for amounts, durations, expected rates, and step-ups.
  - `click`: Timing toggle pills (`beginning` vs `end`).
  - `click` on `btnCopySip`: Copies financial summary via Clipboard API.
  - `click` on `btnSaveSip`: Calls `HistoryManager.add(...)` and triggers `Toast.show(...)`.
- **Shared Dependencies:** `window.Engine`, `window.HistoryManager`, `window.Toast`, `window.CALCULATORS`.

### E. Registry Entry (`js/data.js`)
- `id: 'sip'`, `slug: 'sip'`, `category: 'financial'`, `badge: 'Popular'`.
- Contains full SEBI/AMFI benchmark formulas and 6 comprehensive financial FAQs.

### F. Router Route (`js/router.js`)
- Matched via `cleanHash === 'calculator/sip'`. Dispatches `window.CalculatorUI.render('sip')`.

---

## 2. Income Tax Calculator (`income-tax`)

### A. Existing URL & HTML File
- **Standalone Canonical URL:** `https://calculate-fast.com/income-tax.html`
- **Existing File:** [`income-tax.html`](file:///d:/calculate%20fast/income-tax.html) (84 lines).
- **Current State:** Contains SEO metadata and JSON-LD schema, but redirects via `<meta http-equiv="refresh">` and `window.location.replace("index.html#/calculator/income-tax")`.
- **Legacy SPA Route:** `index.html#/calculator/income-tax`.

### B. Calculation Engine (`js/engine.js`)
- **Function Name:** `Engine.calculateIncomeTax` (Char 33,309; lines ~720–900).
- **Input Parameters & Defaults:**
  ```javascript
  calculateIncomeTax({
    grossAnnualIncome, grossIncome, isSalaried, employmentType,
    ageGroup = 'general', // 'general', 'senior' (60-80), 'superSenior' (>80)
    sec80C, sec80D, sec80CCD1B, sec24b,
    hraExemption = 0, otherDeductions = 0, employerNPS = 0
  } = {})
  ```
- **Mathematical Formulations:**
  - **New Tax Regime (Section 115BAC - Finance Act 2024 / FY 2024-25 & FY 2025-26):**
    - ₹75,000 standard deduction for salaried individuals.
    - Slabs: 0–3L (0%), 3L–7L (5%), 7L–10L (10%), 10L–12L (15%), 12L–15L (20%), >15L (30%).
    - Section 87A full tax rebate up to ₹7,00,000 with marginal relief.
    - 4% Health & Education Cess.
  - **Old Tax Regime:** Standard deduction ₹50,000; age-based basic exemptions; Chapter VI-A deductions (80C up to ₹1.5L, 80D up to ₹1L, 80CCD(1B) up to ₹50k, Section 24b up to ₹2L, HRA); Section 87A rebate up to ₹5L; 4% Cess.
  - **Regime Comparison:** Calculates exact tax difference, optimal regime, and monthly take-home pay.
- **Outputs Returned:**
  `{ grossIncome, isSalaried, newRegime, oldRegime, comparison: { optimalRegime, taxSavings, difference, recommendationText } }`
- **Formatting Helper:** `Engine.formatInr(amount)`.

### C. UI Template (`js/ui.js`)
- **Template Method:** `CalculatorUI.getIncomeTaxTemplate(calc)` (Char 107,444 to 121,368; ~13.9 KB).
- **DOM Inputs (41 IDs total):**
  - Inputs & Sliders: `taxGross` / `sliderTaxGross`, `taxEmploymentPills`, `taxAgeGroup`.
  - Deduction Inputs: `tax80C`, `tax80D`, `tax80CCD`, `tax24b`, `taxHRA`, `taxOther`.
  - Outputs: `taxRecBadge`, `taxRecTitle`, `taxRecSub`, `resTaxSavings`, `resTaxPayable`, `resTaxNewVal`, `resTaxOldVal`, `resTaxEffectiveRate`, `resTaxMonthlyPay`, `resTaxAnnualPay`, `resTakeHomeNew`, `resTakeHomeOld`.
  - Side-by-side Regime Comparison Boxes: `regimeBoxNew`, `regimeBoxOld`.
  - Tables: `taxSlabsTableBody`, `taxComparisonTableBody`.
  - Action Controls: `btnCalcTax`, `btnResetTax`, `btnCopyTax`, `btnSaveTax`.

### D. Event Binders & Shared Dependencies
- **Binder Method:** `CalculatorUI.bindIncomeTaxCalculator()` (Char 226,846 to 240,718; ~13.9 KB).
- **Event Listeners Attached:**
  - `input` & `change`: Gross income, slider, deductions, employment type pills.
  - `click`: Gross income preset chips (₹6L, ₹10L, ₹15L, ₹25L, ₹50L).
  - `click`: Deductions accordion collapse/expand.
  - `click`: `btnCopyTax` (clipboard) and `btnSaveTax` (`HistoryManager.add`).
- **Shared Dependencies:** `window.Engine`, `window.HistoryManager`, `window.Toast`, `window.CALCULATORS`.

### E. Registry Entry (`js/data.js`)
- `id: 'income-tax'`, `slug: 'income-tax'`, `category: 'financial'`, `badge: 'Popular'`.
- Formula title and explanation of Section 115BAC + 4 regime comparison FAQs.

### F. Router Route (`js/router.js`)
- Matched via `cleanHash === 'calculator/income-tax'`. Dispatches `window.CalculatorUI.render('income-tax')`.

---

## 3. Pension & Retirement Calculator (`pension`)

### A. Existing URL & HTML File
- **Standalone Canonical URL:** `https://calculate-fast.com/pension.html`
- **Existing File:** [`pension.html`](file:///d:/calculate%20fast/pension.html) (84 lines).
- **Current State:** Contains SEO metadata and JSON-LD schema, but redirects via `<meta http-equiv="refresh">` and `window.location.replace("index.html#/calculator/pension")`.
- **Legacy SPA Route:** `index.html#/calculator/pension`.

### B. Calculation Engine (`js/engine.js`)
- **Function Name:** `Engine.calculatePension` (Char 41,947; lines ~910–1050).
- **Input Parameters & Defaults:**
  ```javascript
  calculatePension({
    currentAge = 28, retirementAge = 58, monthlyBasicSalary = 50000,
    annualSalaryHike = 7, epfInterestRate = 8.25, existingEpfBalance = 200000,
    monthlyNpsContribution = 5000, npsExpectedReturn = 10.0, existingNpsBalance = 50000,
    npsAnnuityPercent = 40, annuityReturnRate = 6.5
  })
  ```
- **Mathematical Formulations:**
  - **EPF:** 12% employee + 3.67% employer monthly compounding at 8.25% p.a. with annual wage escalation.
  - **EPS-95:** Statutory formula $\text{Pension} = \frac{\text{Pensionable Salary} \times \text{Pensionable Service}}{70}$ (capped at ₹15,000 wage ceiling; bonus 2 years for $\ge 20$ years service).
  - **NPS:** Compounded Tier-I corpus with minimum 40% mandatory annuity purchase and 60% tax-free lump sum.
- **Outputs Returned:**
  `{ yearsToRetire, epf: { totalMaturity, employeeShare, employerShare, interestEarned, schedule }, eps: { monthlyPension, isEligible }, nps: { totalCorpus, lumpSumAmount, annuityCorpus, monthlyPensionFromNps }, totalRetirementCorpus, totalLumpSum, totalMonthlyPension }`
- **Formatting Helper:** `Engine.formatInr(amount)`.

### C. UI Template (`js/ui.js`)
- **Template Method:** `CalculatorUI.getPensionTemplate(calc)` (Char 121,368 to 136,949; ~15.5 KB).
- **DOM Inputs (48 IDs total):**
  - Inputs & Sliders: `pensionCurrentAge` / `sliderPensionCurrentAge`, `pensionSalary` / `sliderPensionSalary`, `pensionNpsMonthly` / `sliderPensionNpsMonthly`.
  - Parameters: `pensionRetireAge`, `pensionSalaryHike`, `pensionEpfBalance`, `pensionEpfRate`, `pensionNpsReturn`, `pensionNpsBalance`, `pensionAnnuityPct`, `pensionAnnuityRate`.
  - Preset Chips: `pensionSalaryPresets`, `pensionHikePresets`, `pensionNpsPresets`, `pensionRetireAgePills` (58 vs 60).
  - Outputs: `resTotalCorpus`, `resPensionMonthlyTotal`, `resTotalLumpSum`, `resTotalGrowth`, `resEpfMaturity`, `resEpsMonthly`, `resNpsMonthly`, `resYearsToRetire`.
  - Visual Bar & Table: `barPensionLumpSum`, `barPensionAnnuity`, `epfScheduleTableBody`.
  - Action Controls: `btnCalcPension`, `btnResetPension`, `btnCopyPension`, `btnSavePension`.

### D. Event Binders & Shared Dependencies
- **Binder Method:** `CalculatorUI.bindPensionCalculator()` (Char 240,719 to 254,391; ~13.6 KB).
- **Event Listeners Attached:**
  - `input` on ages, salaries, and contributions with synchronized slider fills.
  - `click` on retirement age pills (58 vs 60 years).
  - `click` on `btnCopyPension` and `btnSavePension`.
- **Shared Dependencies:** `window.Engine`, `window.HistoryManager`, `window.Toast`, `window.CALCULATORS`.

### E. Registry Entry (`js/data.js`)
- `id: 'pension'`, `slug: 'pension'`, `category: 'financial'`, `badge: 'Govt'`.

### F. Router Route (`js/router.js`)
- Matched via `cleanHash === 'calculator/pension'`. Dispatches `window.CalculatorUI.render('pension')`.

---

## 4. Personal & Auto Loan EMI Calculator (`loan`)

### A. Existing URL & HTML File
- **Standalone Canonical URL:** `https://calculate-fast.com/loan.html`
- **Existing File:** [`loan.html`](file:///d:/calculate%20fast/loan.html) (12 lines).
- **Current State:** Minimal redirect stub to `index.html#/calculator/loan`.
- **Legacy SPA Route:** `index.html#/calculator/loan`.

### B. Calculation Engine (`js/engine.js`)
- **Function Name:** `Engine.calculateLoanEmi` (Char 11,529; lines ~250–300).
- **Input Parameters & Defaults:**
  ```javascript
  calculateLoanEmi({
    loanAmount = 500000,
    interestRate = 10.5,
    tenureYears = 5
  })
  ```
- **Mathematical Formulations:**
  - RBI Reducing Balance EMI: $\text{EMI} = P \times \frac{r(1+r)^n}{(1+r)^n - 1}$.
  - Total Payment = $\text{EMI} \times n$; Total Interest = $\text{Total Payment} - P$.
  - Generates full month-by-month and year-by-year amortization schedule.
- **Outputs Returned:**
  `{ emi, totalInterest, totalPayment, principalPercent, interestPercent, schedule }`
- **Formatting Helper:** `Engine.formatCurrency(amount, symbol)`.

### C. UI Template (`js/ui.js`)
- **Template Method:** `CalculatorUI.getLoanTemplate(calc)` (Char 46,236 to 54,392; ~8.1 KB).
- **DOM Inputs (24 IDs total):**
  - Inputs & Sliders: `loanAmount` / `sliderLoanAmount`, `loanRate` / `sliderLoanRate`, `loanTenure`.
  - Preset Chips: `loanAmountPresets`, `loanRatePresets`, `loanTenurePresets`.
  - Outputs: `resLoanEmi`, `resLoanPrincipal`, `resLoanInterest`, `resLoanTotal`.
  - Visuals: Stacked progress bar (`barLoanPrincipal`, `barLoanInterest`, `loanRatioText`) and amortization table (`loanScheduleTableBody`).
  - Action Controls: `btnCalcLoan`, `btnResetLoan`, `btnCopyLoan`, `btnSaveLoan`.

### D. Event Binders & Shared Dependencies
- **Binder Method:** `CalculatorUI.bindLoanCalculator()` (Char 179,098 to 185,486; ~6.4 KB).
- **Event Listeners Attached:**
  - `input` on principal, interest rate, tenure, and sliders.
  - `click` on preset pills (₹1L, ₹5L, ₹10L; 8.5%, 10.5%, 12%; 1y, 3y, 5y).
  - `click` on copy & save buttons.
- **Shared Dependencies:** `window.Engine`, `this.activeCurrency`, `HistoryManager`, `Toast`, `window.CALCULATORS`.

### E. Registry Entry (`js/data.js`)
- `id: 'loan'`, `slug: 'loan'`, `category: 'financial'`, `badge: 'Popular'`.

### F. Router Route (`js/router.js`)
- Matched via `cleanHash === 'calculator/loan'`. Dispatches `window.CalculatorUI.render('loan')`.

---

## 5. Home Loan & Mortgage Calculator (`mortgage`)

### A. Existing URL & HTML File
- **Standalone Canonical URL:** `https://calculate-fast.com/mortgage.html`
- **Existing File:** [`mortgage.html`](file:///d:/calculate%20fast/mortgage.html) (12 lines).
- **Current State:** Minimal redirect stub to `index.html#/calculator/mortgage`.
- **Legacy SPA Route:** `index.html#/calculator/mortgage`.

### B. Calculation Engine (`js/engine.js`)
- **Function Name:** `Engine.calculateMortgage` (Char 1,041; lines ~25–130).
- **Input Parameters & Defaults:**
  ```javascript
  calculateMortgage({
    homePrice = 5000000,
    downPaymentPercent = 20,
    interestRate = 8.5,
    loanTermYears = 20,
    propertyTaxYear = 0,
    homeInsuranceYear = 0,
    pmiYear = 0
  })
  ```
- **Mathematical Formulations:**
  - Down Payment: $\text{homePrice} \times \frac{\text{downPaymentPercent}}{100}$; Net Loan = $\text{homePrice} - \text{Down Payment}$.
  - Principal & Interest (P&I) monthly payment via reducing-balance amortization.
  - Escrow components: monthly property tax, hazard insurance, private mortgage insurance.
  - Section 24(b) interest deduction (up to ₹2,00,000/yr) & Section 80C principal repayment (up to ₹1,50,000/yr).
- **Outputs Returned:**
  `{ homePrice, downPayment, loanAmount, monthlyPI, monthlyPropertyTax, monthlyInsurance, monthlyPMI, totalMonthlyPayment, totalInterest, totalPayments, schedule, taxShield: { maxSec24b, maxSec80c, totalAnnualTaxShield } }`
- **Formatting Helper:** `Engine.formatCurrency(amount, symbol)`.

### C. UI Template (`js/ui.js`)
- **Template Method:** `CalculatorUI.getMortgageTemplate(calc)` (Char 16,964 to 28,093; ~11.1 KB).
- **DOM Inputs (30 IDs total):**
  - Inputs & Sliders: `mortgageHomePrice` / `sliderHomePrice`, `mortgageDownPayment`, `mortgageInterestRate` / `sliderInterestRate`.
  - Loan Term Buttons: `mortgageTermPills` (10, 15, 20, 25, 30 years).
  - Outputs: `resMonthlyPayment`, `resLoanAmount`, `resDownPaymentVal`, `resTotalInterest`, `resTotalPayments`, `resPI`, `resSec24b`, `resSec80c`.
  - Visuals: Stacked progress bar (`barPI`, `barTax`, `pctPI`, `pctTax`) and amortization table (`mortgageScheduleTable`).
  - Action Controls: `btnCalcMortgage`, `btnResetMortgage`, `btnCopyMortgage`, `btnSaveMortgage`.

### D. Event Binders & Shared Dependencies
- **Binder Method:** `CalculatorUI.bindMortgageCalculator()` (Char 154,607 to 163,999; ~9.4 KB).
- **Event Listeners Attached:**
  - `input` on home price, down payment, interest rate, and sliders.
  - `click` on term selector pills (10, 15, 20, 25, 30 years).
  - `click` on `btnCopyMortgage` and `btnSaveMortgage`.
- **Shared Dependencies:** `window.Engine`, `this.activeCurrency`, `HistoryManager`, `Toast`, `window.CALCULATORS`.

### E. Registry Entry (`js/data.js`)
- `id: 'mortgage'`, `slug: 'mortgage'`, `category: 'financial'`, `badge: 'Popular'`.

### F. Router Route (`js/router.js`)
- Matched via `cleanHash === 'calculator/mortgage'`. Dispatches `window.CalculatorUI.render('mortgage')`.

---

## 6. Fixed Deposit & Compound Interest Calculator (`compound-interest`)

### A. Existing URL & HTML File
- **Standalone Canonical URL:** `https://calculate-fast.com/compound-interest.html`
- **Existing File:** [`compound-interest.html`](file:///d:/calculate%20fast/compound-interest.html) (14 lines).
- **Current State:** Redirect stub to `index.html#/calculator/compound-interest`.
- **Legacy SPA Route:** `index.html#/calculator/compound-interest`.

### B. Calculation Engine (`js/engine.js`)
- **Function Name:** `Engine.calculateCompoundInterest` (Char 13,397; lines ~305–380).
- **Input Parameters & Defaults:**
  ```javascript
  calculateCompoundInterest({
    principal = 100000,
    monthlyDeposit = 0,
    interestRate = 7.1,
    compoundingFrequency = 4, // 1=annual (PPF), 4=quarterly (Indian Bank FD default), 12=monthly, 365=daily
    years = 5
  })
  ```
- **Mathematical Formulations:**
  - Initial Principal: $A_P = P \times \left(1 + \frac{r}{n}\right)^{nt}$.
  - Recurring Monthly Contributions: $A_{\text{PMT}} = \sum \text{PMT} \times \left(1 + \frac{r}{n}\right)^{n \times t_{\text{remaining}}}$.
  - Section 194A TDS threshold status (₹40,000 for general investors, ₹50,000 for senior citizens).
  - Yearly milestone breakdown.
- **Outputs Returned:**
  `{ totalMaturity, totalDeposits, totalInterest, depositPercent, interestPercent, schedule, compoundingLabel }`
- **Formatting Helper:** `Engine.formatCurrency(amount, symbol)`.

### C. UI Template (`js/ui.js`)
- **Template Method:** `CalculatorUI.getCompoundInterestTemplate(calc)` (Char 89,526 to 96,655; ~7.1 KB).
- **DOM Inputs (20 IDs total):**
  - Inputs: `compPrincipal`, `compMonthly`, `compRate`, `compYears`, `compFrequency` (dropdown: Daily, Monthly, Quarterly, Semi-Annually, Annually).
  - Outputs: `resCompBalance`, `resCompDeposits`, `resCompInterest`, `resCompGains`, `resCompAnnualAvg`, `compTdsNotice`, `compTdsDesc`.
  - Visuals: Stacked progress bar (`barCompDeposits`, `barCompInterest`, `compRatioText`) and yearly milestone table (`compScheduleTableBody`).
  - Action Controls: `btnCalcCompound`, `btnResetCompound`, `btnCopyComp`, `btnSaveComp`.

### D. Event Binders & Shared Dependencies
- **Binder Method:** `CalculatorUI.bindCompoundCalculator()` (Char 215,115 to 220,445; ~5.3 KB).
- **Event Listeners Attached:**
  - `input` & `change` on principal, monthly additions, rate, years, and frequency dropdown.
  - `click` on copy & save buttons.
- **Shared Dependencies:** `window.Engine`, `this.activeCurrency`, `HistoryManager`, `Toast`, `window.CALCULATORS`.

### E. Registry Entry (`js/data.js`)
- `id: 'compound-interest'`, `slug: 'compound-interest'`, `category: 'financial'`, `badge: 'Popular'`.

### F. Router Route (`js/router.js`)
- Matched via `cleanHash === 'calculator/compound-interest'`. Dispatches `window.CalculatorUI.render('compound-interest')`.

---

## 7. Car Lease vs Auto Loan Calculator (`lease`)

### A. Existing URL & HTML File
- **Standalone Canonical URL:** `https://calculate-fast.com/lease.html`
- **Existing File:** [`lease.html`](file:///d:/calculate%20fast/lease.html) (14 lines).
- **Current State:** Redirect stub to `index.html#/calculator/lease`.
- **Legacy SPA Route:** `index.html#/calculator/lease`.

### B. Calculation Engine (`js/engine.js`)
- **Function Name:** `Engine.calculateCarLease` (Char 16,296; lines ~385–450).
- **Input Parameters & Defaults:**
  ```javascript
  calculateCarLease({
    vehiclePrice = 1500000,
    downPayment = 200000,
    tradeIn = 0,
    leaseTermMonths = 36,
    moneyFactor = 0.0035, // ~8.4% APR (moneyFactor * 2400)
    residualPercent = 50,
    loanInterestRate = 9.0
  })
  ```
- **Mathematical Formulations:**
  - Net Capitalized Cost = $\text{vehiclePrice} - \text{downPayment} - \text{tradeIn}$.
  - Residual Value = $\text{vehiclePrice} \times \frac{\text{residualPercent}}{100}$.
  - Depreciation Fee = $\frac{\text{Net Cap Cost} - \text{Residual Value}}{\text{leaseTermMonths}}$.
  - Finance Fee = $(\text{Net Cap Cost} + \text{Residual Value}) \times \text{moneyFactor}$.
  - Monthly Lease Rental = $\text{Depreciation} + \text{Finance Fee}$.
  - Comparison with traditional Auto Loan EMI (RBI reducing balance) & Section 17(2) salary packaging tax shield (31.2%).
- **Outputs Returned:**
  `{ monthlyLease, monthlyDepreciation, monthlyFinanceCharge, totalLeaseCost, residualValue, equivalentLoanEmi, corporateTaxSavingsAnnual }`
- **Formatting Helper:** `Engine.formatCurrency(amount, symbol)`.

### C. UI Template (`js/ui.js`)
- **Template Method:** `CalculatorUI.getCarLeaseTemplate(calc)` (Char 96,655 to 103,413; ~6.7 KB).
- **DOM Inputs (16 IDs total):**
  - Inputs: `leasePrice`, `leaseDown`, `leaseTerm`, `leaseMf`, `leaseResidual`.
  - Outputs: `resLeaseMonthly`, `resLeaseDeprec`, `resLeaseFinance`, `resLeaseTotal`, `resLeaseResidual`, `resCarLoanEmi`, `resCorporateTaxSavings`.
  - Comparison layout: Lease monthly payment vs Auto loan payment & tax shield.
  - Action Controls: `btnCalcLease`, `btnResetLease`, `btnCopyLease`, `btnSaveLease`.

### D. Event Binders & Shared Dependencies
- **Binder Method:** `CalculatorUI.bindLeaseCalculator()` (Char 220,445 to 224,622; ~4.2 KB).
- **Event Listeners Attached:** `input` & `change` on price, down payment, term, money factor, and residual percentage; `click` on copy & save.
- **Shared Dependencies:** `window.Engine`, `this.activeCurrency`, `HistoryManager`, `Toast`, `window.CALCULATORS`.

### E. Registry Entry (`js/data.js`)
- `id: 'lease'`, `slug: 'lease'`, `category: 'financial'`, `badge: 'Popular'`.

### F. Router Route (`js/router.js`)
- Matched via `cleanHash === 'calculator/lease'`. Dispatches `window.CalculatorUI.render('lease')`.

---

## 8. Salary & Wage Converter (`salary`)

### A. Existing URL & HTML File
- **Standalone Canonical URL:** `https://calculate-fast.com/salary.html`
- **Existing File:** **File does NOT exist on disk yet.**
- **Legacy SPA Route:** `index.html#/calculator/salary` (and `#/calculator/salary`).

### B. Calculation Engine (`js/engine.js`)
- **Function Name:** `Engine.calculateSalary` (Char 27,995; lines ~640–690).
- **Input Parameters & Defaults:**
  ```javascript
  calculateSalary({
    amount = 35,
    frequency = 'hourly', // 'hourly', 'weekly', 'biweekly', 'monthly', 'annual'
    hoursPerWeek = 40,
    weeksPerYear = 52
  })
  ```
- **Mathematical Formulations:**
  - Standard full-time baseline: 40 hours/week, 52 weeks/year (2,080 annual working hours).
  - Normalizes input amount to annual wage, then computes: Hourly, Daily (8 hr), Weekly, Bi-weekly (26 pay periods), Semi-monthly (24 pay periods), Monthly (12 pay periods), and Annual total.
- **Outputs Returned:**
  `{ hourly, daily, weekly, biweekly, semimonthly, monthly, annual, workingHoursYear }`
- **Formatting Helper:** `Engine.formatCurrency(amount, symbol)`.

### C. UI Template (`js/ui.js`)
- **Template Method:** `CalculatorUI.getSalaryTemplate(calc)` (Char 83,562 to 86,844; ~3.3 KB).
- **DOM Inputs (11 IDs total):**
  - Inputs: `salaryAmount`, `salaryFreq` (dropdown: Hourly, Weekly, Bi-weekly, Monthly, Annual), `salaryHours`, `salaryWeeks`.
  - Outputs: `resSalaryHourly`, `resSalaryWeekly`, `resSalaryBiweekly`, `resSalaryMonthly`, `resSalaryAnnual`.
  - Action Controls: `btnCopySalary`, `btnSaveSalary`.

### D. Event Binders & Shared Dependencies
- **Binder Method:** `CalculatorUI.bindSalaryCalculator()` (Char 211,408 to 213,449; ~2.0 KB).
- **Event Listeners Attached:** `input` & `change` on amount, frequency, hours, weeks; `click` on copy & save.
- **Shared Dependencies:** `window.Engine`, `this.activeCurrency`, `HistoryManager`, `Toast`, `window.CALCULATORS`.

### E. Registry Entry (`js/data.js`)
- `id: 'salary'`, `slug: 'salary'`, `category: 'tools'`, `badge: 'Featured'`.
- *Note:* Registered in category `tools` in `js/data.js`. Included in Batch 1 per user specification.

### F. Router Route (`js/router.js`)
- Matched via `cleanHash === 'calculator/salary'`. Dispatches `window.CalculatorUI.render('salary')`.

---

## Architectural Implementation Strategy for Batch 1 (Standalone MPA)

When Batch 1 implementation is approved, each standalone HTML page should execute with high performance and zero SPA overhead:

1. **Lightweight Page Initialization Pattern:**
   Instead of loading `js/router.js` (94 KB) and running the entire SPA router, each standalone calculator page will load:
   - `css/main.css` & `css/calculators.css`
   - `js/data.js` (for calculator registry metadata, formulas, and FAQs)
   - `js/engine.js` (unmodified mathematical algorithms)
   - `js/history.js` (for calculation history and Toast alerts)
   - A page-specific initialization script that mounts only its specific template (`CalculatorUI.get<Calc>Template`) and attaches only its specific binder (`CalculatorUI.bind<Calc>Calculator`).
2. **Preserve Educational Content & SEO:**
   Pages like `sip.html`, `income-tax.html`, and `pension.html` already feature rich Schema.org structured data, regulatory notices, and detailed guides. The interactive calculator will be mounted directly into the page layout above the educational content, eliminating the need for redirect stubs.
3. **Legacy URL Hash Interception:**
   Add a safe hash interceptor to `index.html` mapping legacy links (`index.html#/calculator/sip`) to `sip.html`, preserving any query parameters.

---

## Verification & Safety Compliance

- **Source Code Integrity:** Zero files have been modified.
- **Engine Safety:** `js/engine.js` remains 100% untouched (`git diff js/engine.js` = 0 lines).
- **Batch 1 Status:** Planning and inspection complete. Awaiting user approval before proceeding with code changes.
