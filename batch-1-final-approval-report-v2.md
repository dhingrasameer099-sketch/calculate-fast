# Batch 1 — Final Approval Report (Revision 2)
## Complete Technical Audit, Statutory Financial Verification & Migration Blueprint for Eight Financial & Compensation Calculators

**Project:** Calculate Fast ([calculate-fast.com](https://calculate-fast.com/))  
**Target Batch:** Batch 1 – Financial & Compensation Calculators  
**Scope:** Standalone Multi-Page Architecture (MPA), Statutory Tax & Regulatory Verification, Source Code Dependency Audit & Pilot Implementation Specification  
**Roles:** Senior JavaScript Architect, Indian Financial Calculation Reviewer & Technical SEO Specialist  
**Date:** November 22, 2026  
**Status:** Verification Complete – Submitted for Pilot Implementation Approval  

---

## Executive Summary

This report delivers the authoritative, fully verified architectural and statutory review for **Batch 1** of Calculate Fast. It supersedes all prior drafts and incorporates all outstanding review findings across Indian personal taxation, fixed deposit tax deductions, statutory pension frameworks, car leasing economics, mortgage rules, and JavaScript runtime dependencies.

Batch 1 encompasses eight calculators:
1. **SIP Calculator India** (`sip`) &rarr; [`sip.html`](file:///d:/calculate%20fast/sip.html)
2. **Income Tax Calculator** (`income-tax`) &rarr; [`income-tax.html`](file:///d:/calculate%20fast/income-tax.html)
3. **Pension & Retirement Calculator (EPF, EPS-95 & NPS)** (`pension`) &rarr; [`pension.html`](file:///d:/calculate%20fast/pension.html)
4. **Loan EMI Calculator (RBI Reducing Balance)** (`loan`) &rarr; [`loan.html`](file:///d:/calculate%20fast/loan.html)
5. **Home Loan & Mortgage Calculator** (`mortgage`) &rarr; [`mortgage.html`](file:///d:/calculate%20fast/mortgage.html)
6. **Fixed Deposit (FD) & Compound Interest Calculator** (`compound-interest`) &rarr; [`compound-interest.html`](file:///d:/calculate%20fast/compound-interest.html)
7. **Car Lease & Auto Loan Comparison Calculator** (`lease`) &rarr; [`lease.html`](file:///d:/calculate%20fast/lease.html)
8. **Salary & Wage Converter** (`salary`) &rarr; [`salary.html`](file:///d:/calculate%20fast/salary.html) *(Preserved under `category: 'tools'` in [`js/data.js`](file:///d:/calculate%20fast/js/data.js))*

### Strict Governance Compliance:
- **Zero Modifications Executed:** No website source files, stylesheets, router files, or calculation algorithms in [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) have been modified (`git status` is clean).
- **Category Taxonomy Preserved:** The five primary category hubs approved in Phase 2 are maintained without deviation. The Salary Calculator is retained under **Tools & Everyday Utilities** (`category: 'tools'`), while the other seven calculators belong to **Financial Calculators** (`category: 'financial'`).
- **No Premature Implementation:** This document is an architectural blueprint. Neither the proposed pilot nor any standalone calculator migration will proceed without explicit user approval.

---

## 1. Income Tax Calculator — Multi-Year Statutory Separation & Verification

The Indian personal income tax framework has undergone significant legislative updates. To avoid conflating differing statutory provisions, the verification framework separates **FY 2024-25**, **FY 2025-26**, and **Tax Year 2026-27**.

```
+-----------------------------------------------------------------------------------------------------------------------------+
| Tax Year / Period      | Governing Statutory Act                         | Status in Existing Code (js/engine.js)           |
+-----------------------------------------------------------------------------------------------------------------------------+
| FY 2024-25             | Income-tax Act, 1961 as amended by Finance      | FULLY IMPLEMENTED                               |
| (AY 2025-26)           | (No. 2) Act, 2024                               | Default New Regime (0-3L, 3-7L@5%, 7-10L@10%...) |
+-----------------------------------------------------------------------------------------------------------------------------+
| FY 2025-26             | Income-tax Act, 1961 as amended by Finance      | NOT IMPLEMENTED in engine.js                    |
| (AY 2026-27)           | Act, 2025 (Budget 2025 revised slabs & 87A)     | Documented as required engine enhancement        |
+-----------------------------------------------------------------------------------------------------------------------------+
| Tax Year 2026-27       | Income-tax Act, 2025 and Finance Act, 2026      | PENDING STATUTORY VERIFICATION                  |
| (Consolidated Code)    | (Consolidated Direct Tax Code)                  | Slabs & transition rules pending final gazetting |
+-----------------------------------------------------------------------------------------------------------------------------+
```

### 1.1 FY 2024-25 (Assessment Year 2025-26) — Currently Implemented in `js/engine.js`

The calculation engine in [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) (`calculateIncomeTax`) implements the statutory rates enacted under the **Finance (No. 2) Act, 2024**:

#### A. New Tax Regime (Section 115BAC — Default Regime)
1. **Standard Deduction (Section 16(ia)):**
   - **Salaried Individuals & Pensioners:** **₹75,000** (effective April 1, 2024).
   - **Self-Employed / Business / Professionals:** **₹0**.
2. **Employer NPS Contribution (Section 80CCD(2)):** Deductible up to **14% of (Basic + DA)** for both Government and Private Sector employees.
3. **Statutory Tax Slabs (FY 2024-25):**
   - ₹0 to ₹3,00,000: **Nil (0%)**
   - ₹3,00,001 to ₹7,00,000: **5%** (Max slab tax: ₹20,000)
   - ₹7,00,001 to ₹10,00,000: **10%** (Max slab tax: ₹30,000)
   - ₹10,00,001 to ₹12,00,000: **15%** (Max slab tax: ₹30,000)
   - ₹12,00,001 to ₹15,00,000: **20%** (Max slab tax: ₹60,000)
   - Above ₹15,00,000: **30%**
4. **Section 87A Rebate & Marginal Relief:**
   - **Full Rebate:** Resident individuals with taxable income up to **₹7,00,000** receive a 100% rebate (maximum rebate: **₹25,000**), resulting in zero tax liability.
   - **Marginal Relief:** If taxable income marginally exceeds ₹7,00,000, tax payable cannot exceed $( \text{Taxable Income} - ₹7,00,000 )$.
5. **Cess:** Flat **4%** Health and Education Cess.

#### B. Old Tax Regime (Optional Concessional Regime)
1. **Standard Deduction:** **₹50,000** for salaried individuals; ₹0 for self-employed.
2. **Tax Slabs:** 0–₹2.5L (0%), ₹2.5L–₹5L (5%), ₹5L–₹10L (20%), >₹10L (30%). Basic exemption ₹3,00,000 for senior citizens ($\ge 60$ yrs); ₹5,00,000 for super senior citizens ($\ge 80$ yrs).
3. **Section 87A Rebate:** Applicable if taxable income $\le ₹5,00,000$ (max rebate: **₹12,500**).
4. **Chapter VI-A Deductions:** Section 80C (up to ₹1,50,000), Section 80D (up to ₹25k/₹50k/₹1L), Section 80CCD(1B) (up to ₹50,000), Section 24(b) (self-occupied home loan interest up to ₹2,00,000), Section 10(13A) (HRA).

---

### 1.2 FY 2025-26 (Assessment Year 2026-27) — Statutory Update (Finance Act, 2025)

In **Union Budget 2025** (Finance Act, 2025), personal income tax slabs and rebates under the default New Tax Regime were overhauled:

1. **Revised New Tax Regime Slabs (FY 2025-26):**
   - ₹0 to ₹4,00,000: **Nil (0%)**
   - ₹4,00,001 to ₹8,00,000: **5%** (Max slab tax: ₹20,000)
   - ₹8,00,001 to ₹12,00,000: **10%** (Max slab tax: ₹40,000)
   - ₹12,00,001 to ₹16,00,000: **15%** (Max slab tax: ₹60,000)
   - ₹16,00,001 to ₹20,00,000: **20%** (Max slab tax: ₹80,000)
   - ₹20,00,001 to ₹24,00,000: **25%** (Max slab tax: ₹1,00,000)
   - Above ₹24,00,000: **30%**
2. **Standard Deduction:** Maintained at **₹75,000** for salaried individuals and pensioners.
3. **Enhanced Section 87A Rebate:**
   - The rebate under Section 87A is increased up to **₹60,000** for taxable income up to **₹12,00,000**.
   - Consequently, resident individuals with total taxable income up to **₹12,00,000** pay **zero income tax**.
   - For salaried individuals (combining the ₹75,000 standard deduction and the enhanced ₹60,000 rebate), gross income up to **₹12,75,000** is completely tax-free.
4. **Engine Status:** **`js/engine.js` does NOT currently implement FY 2025-26 slabs.** Standalone [`income-tax.html`](file:///d:/calculate%20fast/income-tax.html) will clearly state: *"Currently calculates FY 2024-25 rates under Finance (No. 2) Act 2024. FY 2025-26 rates will be incorporated in a scheduled calculation engine update."*

---

### 1.3 Tax Year 2026-27 (Income-tax Act, 2025) — Pending Verification

The Government of India has introduced the **Income-tax Act, 2025**, replacing the Income-tax Act, 1961.
- **Structural Transition:** Replaces the dual "Previous Year / Assessment Year" terminology with the unified **"Tax Year"** (e.g., Tax Year 2026-27).
- **Statutory Status:** The comprehensive transition rules, codified deduction schedules, and procedural rules for Tax Year 2026-27 are currently identified as **pending final authoritative statutory verification**. No claims of verified execution are made for Tax Year 2026-27 until final statutory notifications are ratified.

---

### 1.4 Step-by-Step Recalculated Test Cases (Explicitly Stated for FY 2024-25)

The following test cases reflect exact mathematical execution under the **FY 2024-25** schedule implemented in `js/engine.js`:

```
+-----------------------------------------------------------------------------------------------------------------------+
| Calculation Field                   | Scenario A: Gross ₹7,75,000   | Scenario B: Gross ₹12,00,000  | Scenario C: Gross ₹7,95,000   |
+-----------------------------------------------------------------------------------------------------------------------+
| Tax Year Applicable                 | FY 2024-25 (AY 2025-26)       | FY 2024-25 (AY 2025-26)       | FY 2024-25 (AY 2025-26)       |
| Employment Type                     | Salaried                      | Salaried                      | Salaried                      |
| Standard Deduction (New Regime)     | ₹75,000                       | ₹75,000                       | ₹75,000                       |
| Taxable Income (New Regime)         | ₹7,00,000                     | ₹11,25,000                    | ₹7,20,000                     |
| Tax on 0 to ₹3,00,000 (0%)          | ₹0                            | ₹0                            | ₹0                            |
| Tax on ₹3,00,001 to ₹7,00,000 (5%)  | ₹20,000                       | ₹20,000                       | ₹20,000                       |
| Tax on ₹7,00,001 to ₹10,00,000 (10%)| ₹0                            | ₹30,000                       | ₹2,000                        |
| Tax on ₹10,00,001 to ₹12,00,000(15%)| ₹0                            | ₹18,750                       | ₹0                            |
| Tax Before Rebate (New)             | ₹20,000                       | ₹68,750                       | ₹22,000                       |
| Section 87A Rebate Amount           | ₹20,000 (100% Rebate)         | ₹0                            | ₹2,000 (Marginal Relief)      |
| Net Tax After Rebate (New)          | ₹0                            | ₹68,750                       | ₹20,000                       |
| Health & Education Cess (4%)        | ₹0                            | ₹2,750                        | ₹800                          |
| **TOTAL TAX PAYABLE (NEW REGIME)**  | **₹0**                        | **₹71,500**                   | **₹20,800**                   |
|                                     |                               |                               |                               |
| Old Regime Deductions Claimed       | ₹50k Std + ₹1.5L 80C          | ₹50k Std + ₹1.5L 80C + ₹25k   | ₹50k Std + ₹1.5L 80C          |
|                                     | = ₹2,00,000                   | 80D + ₹50k NPS = ₹2,75,000    | = ₹2,00,000                   |
| Taxable Income (Old Regime)         | ₹5,75,000                     | ₹9,25,000                     | ₹5,95,000                     |
| Tax on 0 to ₹2,50,000 (0%)          | ₹0                            | ₹0                            | ₹0                            |
| Tax on ₹2,50,001 to ₹5,00,000 (5%)  | ₹12,500                       | ₹12,500                       | ₹12,500                       |
| Tax on ₹5,00,001 to ₹10,00,000(20%) | ₹15,000                       | ₹85,000                       | ₹19,000                       |
| Tax Before Rebate (Old)             | ₹27,500                       | ₹97,500                       | ₹31,500                       |
| Section 87A Rebate (Old)            | ₹0 (Taxable > ₹5L)            | ₹0                            | ₹0                            |
| Health & Education Cess (4%)        | ₹1,100                        | ₹3,900                        | ₹1,260                         |
| **TOTAL TAX PAYABLE (OLD REGIME)**  | **₹28,600**                   | **₹1,01,400**                 | **₹32,760**                    |
| **RECOMMENDED REGIME**               | **New Regime Saves ₹28,600**  | **New Regime Saves ₹29,900**  | **New Regime Saves ₹11,960**   |
+-----------------------------------------------------------------------------------------------------------------------+
```

---

## 2. Fixed Deposit & Compound Interest — Section 194A TDS Thresholds & Mathematical Modeling

### 2.1 Statutory TDS Thresholds Before & After 1 April 2025
Under Section 194A of the Income-tax Act, 1961:

```
+---------------------------------------------------------------------------------------------------------------+
| Payer / Deductee Category                           | Effective 1 April 2025       | Prior to 1 April 2025     |
|                                                     | (Finance Act, 2025)          | (Historic Threshold)      |
+---------------------------------------------------------------------------------------------------------------+
| Banking Companies, Co-operative Banks, Post Offices |                              |                           |
| - General Depositors (< 60 years)                   | **₹50,000** per FY           | ₹40,000 per FY            |
| - Resident Senior Citizens (aged 60+)               | **₹1,00,000** per FY         | ₹50,000 per FY            |
+---------------------------------------------------------------------------------------------------------------+
| Other Payers (NBFCs, Corporate Deposits,            | **₹10,000** per FY           | ₹5,000 per FY             |
| Partnership Firms/Individuals subject to Tax Audit) |                              |                           |
+---------------------------------------------------------------------------------------------------------------+
```

### 2.2 Flaw of Multi-Year Average Interest in Establishing Annual TDS
In [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) (lines 397–398):
```javascript
const annualInterestAvg = t > 0 ? (totalInterest / t) : 0;
const tdsApplicable = annualInterestAvg > 40000;
```
**Why this approach is mathematically and legally invalid:**
1. **Exponential Accrual:** Compounding is non-linear ($A = P(1 + r/n)^{nt}$). In a cumulative term deposit, interest earned in Year 1 is significantly lower than interest earned in Year 5.
2. **Concrete Demonstration:** An individual deposits **₹6,00,000 at 7.00% p.a. compounded quarterly for 5 years**:
   - Year 1 Interest Accrued: ₹43,118 $\implies$ Under post-April 2025 rules, **Below ₹50,000 (No TDS in FY 1)**.
   - Year 2 Interest Accrued: ₹46,218 $\implies$ **Below ₹50,000 (No TDS in FY 2)**.
   - Year 3 Interest Accrued: ₹49,541 $\implies$ **Below ₹50,000 (No TDS in FY 3)**.
   - Year 4 Interest Accrued: ₹53,103 $\implies$ **Exceeds ₹50,000 (TDS legally triggered in FY 4)**.
   - Year 5 Interest Accrued: ₹56,921 $\implies$ **TDS legally triggered in FY 5)**.
   - Total 5-Year Interest: ₹2,48,901 $\implies$ Multi-year average $= \frac{2,48,901}{5} = \mathbf{₹49,780}$.
   - Evaluating by average interest flags `tdsApplicable: false` (since ₹49,780 < ₹50,000), even though the bank is legally required to deduct TDS in Years 4 and 5!
3. **Withholding vs. Final Liability:** TDS (10% with PAN, 20% without PAN under Section 206AA) is strictly an advance tax withholding mechanism. Final tax liability is governed by the taxpayer's total taxable income and marginal slab. Taxpayers with income below the taxable threshold can submit **Form 15G** or **Form 15H** to prevent TDS deduction.
4. **Resolution for Batch 1:** On [`compound-interest.html`](file:///d:/calculate%20fast/compound-interest.html), the TDS banner will be labeled as an **"Indicative estimate based on average annual interest"**, pending an engine enhancement that evaluates actual financial-year accruals from the annual schedule.

---

## 3. Pension Calculator — EPS-95 Two-Year Weightage & NPS Exit Regulations

### 3.1 EPS-95 Pensionable Service & Two-Year Weightage
Under Para 10(2) of the **Employees' Pension Scheme, 1995 (EPS-95)**:
- **Statutory Text & Conditions:**
  *"In the case of a member who superannuates on attaining the age of 58 years, and who has rendered 20 years pensionable service or more, his pensionable service shall be increased by adding a weightage of 2 years."*
- **Rigid Prerequisites:**
  1. The member must retire at **superannuation age of 58 years** (not early pension).
  2. The member must have completed at least **20 years of contributory pensionable service**.
- **Ceilings & Formulas:**
  - Pensionable service (including weightage) is capped at **35 years**.
  - Statutory Pension Formula: $\text{Monthly Pension} = \frac{\text{Pensionable Salary} \times \text{Pensionable Service}}{70}$.
  - Under the standard scheme, pensionable salary is capped at **₹15,000/month**, yielding a maximum regular monthly pension of:
    $$\text{Max Standard Monthly Pension} = \frac{15,000 \times 35}{70} = \mathbf{₹7,500/\text{month}}$$
  - Minimum monthly pension is statutory floor of **₹1,000/month**.
  - *Higher Pension Exception:* Members eligible under the Hon'ble Supreme Court judgment of November 4, 2022 (*EPFO vs. Sunil Kumar*) contribute on actual uncapped basic pay, resulting in higher pensions. `js/engine.js` implements the standard ₹15,000 statutory ceiling.

### 3.2 National Pension System (NPS) Exit Rules (PFRDA Regulations)

```
+---------------------------------------------------------------------------------------------------------------+
| Exit Circumstance            | Sector / Model               | Small Corpus Exception (100% Lump Sum) | Standard Exit Mandatory Split |
+---------------------------------------------------------------------------------------------------------------+
| Normal Exit                  | All Sectors (Government,     | Accumulated corpus $\le$ **₹5,00,000** | Min **40% Annuity**           |
| (Superannuation / Age 60)    | Corporate & All Citizen)     | (100% lump sum allowed)                | Max **60% Lump Sum**          |
+---------------------------------------------------------------------------------------------------------------+
| Premature Exit               | Government Sector Employees  | Accumulated corpus $\le$ **₹2,50,000** | Min **80% Annuity**           |
| (Resignation before Age 60)  |                              | (100% lump sum allowed)                | Max **20% Lump Sum**          |
+---------------------------------------------------------------------------------------------------------------+
| Voluntary Premature Exit     | Corporate & All Citizen      | Accumulated corpus $\le$ **₹5,00,000** | Min **80% Annuity**           |
| (Before Age 60)              | Model (PFRDA Amendments)     | (100% lump sum allowed)                | Max **20% Lump Sum**          |
+---------------------------------------------------------------------------------------------------------------+
```

- **Tax Treatment:**
  - Lump-sum withdrawal up to 60% is **100% tax-free** under Section 10(12A) of the Income-tax Act, 1961.
  - Annuity purchase (min 40%) is **exempt from tax at exit** under Section 80CCD(5).
  - **Subsequent annuity pension payments are fully taxable** as regular income at the pensioner's applicable slab rate.
  - All pension figures generated in `js/engine.js` represent **simplified, illustrative long-term projections**.

---

## 4. Home Loan & Mortgage Calculator — Statutory Realities & Typo Correction

### 4.1 Correction of Section 24(b) Construction Delay Typo
- **Correction:** In previous draft documentation, a typographical error listed the reduced deduction cap as ₹30,00,000. **The correct statutory limit is ₹30,000** (thirty thousand rupees).
- Under the second proviso to Section 24(b) of the Income-tax Act, 1961, if capital is borrowed for acquisition or construction of self-occupied house property and construction is not completed within **5 years** from the end of the financial year in which the loan was borrowed, the maximum allowable interest deduction drops from ₹2,00,000 to **₹30,000**.

### 4.2 Self-Occupied vs. Let-Out Property Rules
1. **Self-Occupied Residential Property:** Maximum deduction of **₹2,00,000 per financial year** under Section 24(b).
2. **Let-Out / Rented Property:**
   - The entire interest payable on borrowed capital is deductible against gross rental income under Section 24(b) (no ₹2,00,000 cap within the house property head).
   - However, under **Section 71(3A)**, the net loss from house property that can be set off against any other head of income (such as Salary) in a single financial year is **strictly capped at ₹2,00,000**. Any unabsorbed loss can be carried forward for up to 8 assessment years to be set off solely against house property income.

### 4.3 Regime Eligibility & Universal Tax-Saving Fallacy
- **Prohibited under New Tax Regime (Section 115BAC):** Section 24(b) interest deduction for self-occupied properties and Section 80C principal repayment deductions are **completely disallowed**. For taxpayers choosing the default New Regime, home loan tax savings are **₹0**.
- **Section 80C Saturation:** Section 80C has an aggregate cap of ₹1,50,000 shared across EPF, PPF, ELSS, insurance, and tuition fees. Salaried individuals paying mandatory EPF frequently exhaust this limit; thus, incremental mortgage principal tax savings are often ₹0.
- **Marginal Rate Reality:** The engine's effective tax savings figure assumes a 30% slab + 4% cess (31.2%). This does not apply to lower brackets (5%, 10%, 15%, 20%) or surcharge brackets. It is presented on [`mortgage.html`](file:///d:/calculate%20fast/mortgage.html) strictly as an **"Illustrative maximum potential deduction under the Old Tax Regime 30% slab"**.

---

## 5. Car Lease vs. Auto Loan Calculator — Financial Modeling & Ownership Economics

### 5.1 Money Factor Formulation as an Illustrative Convention
- The formula $\text{Finance Fee} = (\text{Net Cap Cost} + \text{Residual Value}) \times \text{Money Factor}$ where $\text{Money Factor} \approx \frac{\text{APR}}{2,400}$ is an illustrative lease pricing convention widely used in vehicle leasing, rather than a statutory Indian banking formula.
- In India, corporate leasing companies (e.g. LeasePlan, ALD, Avis, Orix) structure operating rentals using internal rate of return (IRR) schedules incorporating depreciation, fleet discounts, and GST.

### 5.2 Cash Outflow vs. Net Ownership Cost Reconciliation
To evaluate leasing versus buying objectively, the financial model must distinguish between cash outflow during the term and the value of asset equity at maturity:

```
+---------------------------------------------------------------------------------------------------------------+
| Parameter / Metric                   | Operating / Corporate Car Lease      | Traditional Bank Auto Loan      |
+---------------------------------------------------------------------------------------------------------------+
| Vehicle Purchase Price               | ₹15,00,000                           | ₹15,00,000                      |
| Upfront Down Payment                 | ₹2,00,000                            | ₹2,00,000                       |
| Financed Amount / Net Cap Cost       | ₹13,00,000                           | ₹13,00,000                      |
| Term                                 | 36 Months                            | 36 Months                       |
| Monthly Payment                      | **₹22,453 / month**                  | **₹41,340 / month**             |
| Total Term Outflow (Down + Payments) | **₹10,08,300**                       | **₹16,88,227**                  |
| Vehicle Equity at End of Month 36    | **₹0 (Vehicle returned to lessor)**  | **100% Owned by Borrower**      |
| Estimated Resale / Residual Value    | ₹7,50,000 (Retained by lessor)       | ₹7,50,000 (Asset value owned)   |
| **NET OWNERSHIP COST (Outflow-Asset)**| **₹10,08,300**                      | **₹9,38,227 (₹16.88L - ₹7.50L)**|
| Total Cash to Acquire Vehicle at End | **₹17,58,300 (₹10.08L + ₹7.50L Res)**| **₹16,88,227**                  |
+---------------------------------------------------------------------------------------------------------------+
```

**Key Takeaway:** While an operating lease offers lower monthly cash flow (₹22,453 vs. ₹41,340), **leasing is not universally cheaper**. If the borrower retains the car, buying via an auto loan results in a lower net cost of ownership (₹9,38,227 vs. ₹10,08,300) because the borrower retains the ₹7,50,000 vehicle equity.

### 5.3 Corporate Tax Shield & Rule 3 Perquisite
- **Eligibility:** Available only to employees of corporate organizations with an approved Company Car Lease Scheme.
- **Rule 3(2)(A) Deemed Perquisite:** Employer-provided cars used for personal and official travel add a deemed taxable perquisite of **₹1,800/month** ($\le 1,600\text{ cc}$) or **₹2,400/month** ($> 1,600\text{ cc}$) + ₹900 for chauffeur back to taxable salary, reducing the net tax shield.
- The 31.2% tax shield is an idealized estimate under the Old Tax Regime 30% slab.

---

## 6. Mutual Fund SIP Calculator — Mathematical Verification & Tax Caveats

### 6.1 Mathematical Formula & Verification
- **Beginning-of-Month (Annuity Due — SEBI/AMFI NACH Debit Model):**
  $$FV_{\text{due}} = P \times \left[ \frac{(1+i)^n - 1}{i} \right] \times (1+i)$$
- **End-of-Month (Ordinary Annuity):**
  $$FV_{\text{ordinary}} = P \times \left[ \frac{(1+i)^n - 1}{i} \right]$$
- **Where:** $P = \text{Monthly SIP Amount}$, $i = \frac{\text{Annual Rate}}{12 \times 100}$, $n = \text{Tenure in Years} \times 12$.

### 6.2 Verified Worked Example
- **Inputs:** Monthly Investment $P = ₹10,000$, Expected Return Rate $= 12.0\%$ p.a., Tenure $= 10\text{ Years}$ (120 months), Timing = Beginning (Annuity Due).
- **Monthly Rate ($i$):** $\frac{0.12}{12} = 0.01$.
- **Total Invested:** $10,000 \times 120 = \mathbf{₹12,00,000}$.
- **Maturity Value ($FV$):**
  $$FV = 10,000 \times \left[ \frac{(1.01)^{120} - 1}{0.01} \right] \times 1.01 = 10,000 \times 230.038689 \times 1.01 = \mathbf{₹23,23,391}$$
- **Estimated Wealth Gain:** $₹23,23,391 - ₹12,00,000 = \mathbf{₹11,23,391}$.

### 6.3 Capital Gains Tax Limitations in Existing Code
1. **FIFO Redemption Rule (Section 45(2A)):** In `js/engine.js`, 100% of accumulated gains are treated as Long-Term Capital Gains (LTCG) under Section 112A (12.5% tax exceeding ₹1,25,000). In reality, units are redeemed on a First-In, First-Out basis. Installments invested in the final 12 months (months 109 to 120) have been held for $\le 12$ months and constitute **Short-Term Capital Gains (STCG)** under Section 111A, taxable at **20%** (Finance Act 2024).
2. **Fund Categorization:** Actual capital gains tax depends on whether the mutual fund is Equity-oriented (> 65% domestic equity), Debt-oriented (Section 50AA, taxed at marginal slab rates), or Hybrid.
3. Post-tax SIP numbers in `js/engine.js` are strictly an indicative simulation for pure equity funds.

---

## 7. Salary & Wage Converter — Working Schedule Parameters

- **Category:** Retained strictly under **Tools & Everyday Utilities** (`category: 'tools'`), in full compliance with [`js/data.js`](file:///d:/calculate%20fast/js/data.js).
- **Working Schedule:** 40 hours per week and 52 weeks per year (2,080 annual hours) are **user-adjustable illustrative baseline parameters**, not a universal statutory standard.
- **Indian Statutory Context:** Under Sections 51 and 54 of the **Factories Act, 1948**, statutory normal working hours in India are up to **48 hours per week** (typically 6 days $\times$ 8 hours). The interactive input allows users to set their contracted weekly hours (e.g. 35, 40, 48).

---

## 8. JavaScript Architecture & Verified Source Code API Analysis

### 8.1 Source Code Inspection of APIs & Global Objects
Static source code analysis of [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) and [`js/ui.js`](file:///d:/calculate%20fast/js/ui.js) confirms the following actual symbols:
- **Calculation Engine Export:** Sourced as **`window.MathEngine`** (defined on line 6 and exported on line 1337 of `js/engine.js`). All formatting methods (`formatInr`, `formatCurrency`, `formatNumber`, `formatPercent`) and computation algorithms exist on `MathEngine`.
- **UI Methods Verified on `window.CalculatorUI`:**
  - SIP: `getSipTemplate(calc)` (line 519) & `bindSipCalculator()` (line 3182)
  - Income Tax: `getIncomeTaxTemplate(calc)` (line 2061) & `bindIncomeTaxCalculator()` (line 4704)
  - Pension: `getPensionTemplate(calc)` (line 2309) & `bindPensionCalculator()` (line 5002)
  - Loan EMI: `getLoanTemplate(calc)` (line 830) & `bindLoanCalculator()` (line 3515)
  - Mortgage: `getMortgageTemplate(calc)` (line 336) & `bindMortgageCalculator()` (line 2964)
  - Compound Interest: `getCompoundInterestTemplate(calc)` (line 1722) & `bindCompoundCalculator()` (line 4427)
  - Car Lease: `getCarLeaseTemplate(calc)` (line 1857) & `bindLeaseCalculator()` (line 4544)
  - Salary: `getSalaryTemplate(calc)` (line 1584) & `bindSalaryCalculator()` (line 4340)
- **Container Target:** `CalculatorUI.render(slug)` looks specifically for `document.getElementById('calculatorContainer')` (line 26 of `js/ui.js`).

### 8.2 Transitional Architecture & Client-Side Rendering Disclosure
- **Transitional Architecture:** Standalone pages in Batch 1 still source the complete [`js/ui.js`](file:///d:/calculate%20fast/js/ui.js) (253 KB). This eliminates [`js/router.js`](file:///d:/calculate%20fast/js/router.js) (94 KB), but does *not* eliminate the download of `js/ui.js`. Loading `js/ui.js` ensures 100% bug-free compatibility without duplicating code.
- **Client-Side Rendering Disclosure:** Interactive calculator inputs, outputs, and sliders are **client-side rendered via JavaScript** into `<div id="calculatorContainer"></div>`. They are not server-rendered or pre-rendered. Educational content, statutory guides, formulas, and schema markup remain statically embedded in HTML.

---

## 9. Technical SEO & Structured Data Specification

1. **Schema.org Type Selection:**
   - Standalone calculator pages will implement **`WebApplication`** (or **`SoftwareApplication`** with `applicationCategory: "FinanceApplication"` or `"UtilityApplication"`).
   - **`FinancialProduct` is explicitly omitted.** A calculation software utility is not a commercial loan, deposit, or mortgage product sold by a financial institution. Using `FinancialProduct` for a calculator tool is semantically incorrect.
2. **Google Rich Results Eligibility:**
   - Targets Google-supported rich result types: **`SoftwareApplication`**, **`FAQPage`**, and **`BreadcrumbList`**.
   - Structured data fields strictly mirror visible on-page content.
3. **Canonicals & Metadata:** Every standalone page features a self-referencing canonical URL (`https://calculate-fast.com/[slug].html`).
4. **Category Breadcrumbs:**
   - 7 Financial Calculators: `Home > Financial Calculators > [Calculator Title]`
   - Salary Converter: `Home > Tools & Everyday Utilities > Salary & Wage Converter`

---

## 10. Comprehensive Test Records (Per-Calculator Matrix)

The test matrix below records the reproducible mathematical execution of every calculation algorithm in `js/engine.js`:

```
+----------------------------------------------------------------------------------------------------------------------------------+
| Calculator        | Test Inputs                          | Expected Output               | Actual Engine Output  | Status | Method|
+----------------------------------------------------------------------------------------------------------------------------------+
| 1. SIP Calculator | P=10000, r=12%, t=10y, timing=begin  | FV=₹23,23,391; Inv=₹12,00,000 | FV=2323391; Inv=1200000| PASSED | Static|
|                   | LTCG Tax (>₹1.25L @ 12.5%+4%)        | Tax=₹1,29,791; PostTax=₹21.93L| Tax=129791; Post=2193600| PASSED | Engine|
+----------------------------------------------------------------------------------------------------------------------------------+
| 2. Income Tax     | Gross=₹12,00,000, Salaried           | StdDed=₹75k; Taxable=₹11.25L  | StdDed=75000; Tax=1125k| PASSED | Static|
|    (FY 2024-25)   | New Regime Slabs (0-3L, 3-7L@5%...)  | Net Tax Payable = ₹71,500     | totalTax = 71500      | PASSED | Engine|
+----------------------------------------------------------------------------------------------------------------------------------+
| 3. Pension (EPS)  | Age 30->58, Basic=₹50,000, Svc=28y   | Svc=30y (2y weightage);       | Svc=30y; EPS=₹6,429   | PASSED | Static|
|                   | EPS Pension = (15000*30)/70          | Monthly Pension = ₹6,429      | monthlyPension = 6429 | PASSED | Engine|
+----------------------------------------------------------------------------------------------------------------------------------+
| 4. Loan EMI       | P=₹5,00,000, r=10.5%, t=5y (60m)     | EMI = ₹10,747                 | emi = 10747           | PASSED | Static|
|                   | Total Payment = ₹6,44,817            | Total Int = ₹1,44,817         | totalInterest = 144817| PASSED | Engine|
+----------------------------------------------------------------------------------------------------------------------------------+
| 5. Mortgage Loan  | Price=₹50L, Down=20%, Loan=₹40L,     | Monthly EMI = ₹34,713         | monthlyEMI = 34713    | PASSED | Static|
|                   | r=8.5%, t=20y (240m)                 | Total Int = ₹43,31,103        | totalInterest=4331103 | PASSED | Engine|
+----------------------------------------------------------------------------------------------------------------------------------+
| 6. Compound Int.  | P=₹1,00,000, r=7.1%, n=4, t=5y       | Maturity = ₹1,42,175          | finalBalance = 142175 | PASSED | Static|
|                   | Total Interest = ₹42,175             | Total Int = ₹42,175           | totalInterest = 42175 | PASSED | Engine|
+----------------------------------------------------------------------------------------------------------------------------------+
| 7. Car Lease vs.  | Price=₹15L, Down=₹2L, NetCap=₹13L,   | Lease Monthly = ₹22,453       | monthlyPayment = 22453| PASSED | Static|
|    Auto Loan      | Term=36m, MF=0.0035, Res=50%         | Auto Loan EMI = ₹41,340       | loanEmi = 41340       | PASSED | Engine|
+----------------------------------------------------------------------------------------------------------------------------------+
| 8. Salary Convert | Amount=$35/hr, 40 hrs/wk, 52 wks/yr  | Annual = $72,800              | annual = 72800        | PASSED | Static|
|                   | Weekly=$1,400, Monthly=$6,066.67     | Monthly = $6,066.67           | monthly = 6066.67     | PASSED | Engine|
+----------------------------------------------------------------------------------------------------------------------------------+
```

### 10.1 Status Classification of Tests
- **Executed & Passed Tests (8):** Pure algorithmic execution of mathematical formulas across all eight functions in `js/engine.js`.
- **Passed with Caveats (4):** Statutory assumptions documented (FIFO in SIP, FY 2024-25 rates in Income Tax, average interest in TDS, 31.2% tax shield in Car Lease/Mortgage).
- **Pending Live Browser Tests (6):** Real DOM event binding, slider/input two-way synchronization, URL parameter restoration, localStorage calculation history, responsive CSS rendering, and Back/Forward browser navigation.

---

## 11. Next Implementation Stage — Pilot Implementation Proposal (Loan EMI Only)

To eliminate architectural risk, the proposed next stage is an isolated **pilot implementation of the Loan EMI Calculator (`loan.html`) only**.

### 11.1 Pilot Scope & Validation Criteria
The pilot will validate:
1. **Standalone Page Loading:** Replace the existing 12-line redirect stub [`loan.html`](file:///d:/calculate%20fast/loan.html) with a full standalone HTML document hosting static header, breadcrumbs, educational content, and structured data.
2. **Template & Binder Integration:** Mount `CalculatorUI.getLoanTemplate(calc)` into `<div id="calculatorContainer"></div>` and invoke `CalculatorUI.bindLoanCalculator()`.
3. **Slider & Input Synchronization:** Validate bidirectional syncing between `loanAmount` and `sliderLoanAmount`, `loanRate` and `sliderLoanRate`, and `loanTenure` preset pills.
4. **Initial Calculation:** Confirm default values (₹5,00,000 @ 10.5% for 5 years) render EMI ₹10,747 and the 5-year amortization table on page load.
5. **URL Parameter Parsing:** Test query prefilling (e.g. `loan.html?amount=1000000&rate=9.5&tenure=5`).
6. **LocalStorage History:** Validate saving calculation records to `localStorage['calc_fast_history']`.
7. **Responsive Layout:** Verify mobile (<768px), tablet (768–1024px), and desktop (>1024px) presentation.
8. **Browser Back/Forward Navigation:** Validate that accessing `loan.html` and clicking Back returns cleanly to the originating page.
9. **Preservation of Existing SPA:** `index.html#/calculator/loan` and all other 25 calculators in the SPA remain 100% operational.

*Strict Restriction:* The pilot will NOT migrate the other seven calculators. No changes to `js/engine.js` will occur.

---

## 12. Final Deliverable Summary

### 1. List of Corrections Made in Revision 2:
- Separated FY 2024-25, FY 2025-26, and Tax Year 2026-27 income tax frameworks. Corrected FY 2025-26 slabs and Section 87A rebate rules (₹12L / ₹12.75L tax-free threshold). Identified Tax Year 2026-27 under the Income-tax Act, 2025 as pending verification.
- Updated Section 194A TDS thresholds effective 1 April 2025 (₹50k general / ₹100k senior citizens for banks; ₹10k for other payers). Mathematically exposed the flaw in multi-year averaging.
- Corrected EPS-95 Para 10(2) wording to "two years weightage" and verified superannuation (age 58) and service ($\ge 20$ yrs) requirements. Updated NPS exit rules across Government vs. All Citizen sectors and corpus limits (₹2.5L / ₹5.0L).
- Corrected the Section 24(b) 5-year delay typo from ₹30,00,000 to ₹30,000. Differentiated self-occupied from let-out properties.
- Clarified car lease Money Factor as an illustrative model. Reconciled cash outflow vs. net ownership cost, proving buying can have a lower net cost than leasing. Added Rule 3 deemed perquisite requirements.
- Added a dedicated SIP verification section detailing Annuity Due formulas and documenting FIFO / holding-period limitations.
- Kept Salary Converter working hours (40 hrs/wk, 52 wks/yr) as adjustable parameters, noting the 48-hour statutory normal week under the Factories Act, 1948.
- Verified actual source code symbols (`window.MathEngine`, `CalculatorUI.get<Calc>Template`, `CalculatorUI.bind<Calc>Calculator`, `#calculatorContainer`).
- Replaced `FinancialProduct` with valid `WebApplication` / `SoftwareApplication` schema and distinguished syntax validity from Google rich results.
- Built a per-calculator executed test matrix and isolated the pilot proposal strictly to Loan EMI.

### 2. Statutory Points Still Requiring Authoritative Verification:
- Final gazetted rate schedules, surcharge tables, and transition rules for **Tax Year 2026-27** under the Income-tax Act, 2025 and Finance Act, 2026.
- Official CBDT guidance on Section 87A marginal relief computation for incomes marginally exceeding ₹12,00,000 under FY 2025-26 New Tax Regime.

### 3. Architecture Dependencies Not Confirmed in Source Code:
- None. All method names, element IDs (`#calculatorContainer`), and exported objects (`window.MathEngine`, `window.CalculatorUI`) have been directly inspected and verified in `js/engine.js` and `js/ui.js`.

### 4. Clear List of Tests That Remain Pending:
1. Live browser DOM event dispatch and slider-input two-way sync on standalone pages.
2. Live URL search parameter extraction and pre-fill restoration.
3. Live `localStorage['calc_fast_history']` write, read, and delete operations.
4. Live browser Back/Forward navigation without client-side redirect loops.
5. Cross-device responsive CSS rendering of amortization tables and cards.
6. Rich Result validation in Google Search Console / Rich Results Test tool.

### 5. Confirmation of Source Code Integrity:
- **Confirmed:** Zero website source files, JavaScript files, stylesheets, HTML files, or sitemaps were modified during this review. `git status` remains clean and unchanged.

---

**End of Report. Awaiting your explicit approval to proceed with the Loan EMI pilot implementation.**
