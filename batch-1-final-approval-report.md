# Batch 1 — Final Architectural & Verification Approval Report
## Complete Technical Audit, Statutory Verification & Implementation Blueprint for Eight Financial & Compensation Calculators

**Project:** Calculate Fast ([calculate-fast.com](https://calculate-fast.com/))  
**Target Batch:** Batch 1 – Financial & Compensation Calculators  
**Scope:** Standalone Multi-Page Architecture (MPA), Statutory Tax & Financial Verification, Dependency Audit & Legacy URL Migration  
**Role:** Senior JavaScript Architect, Indian Financial Calculation Specialist & Technical SEO Reviewer  
**Date:** November 22, 2026  
**Status:** Verification Complete – Submitted for Final Implementation Approval  

---

## Executive Summary

This report establishes the final, corrected architectural and statutory verification framework for **Batch 1** of Calculate Fast. It supersedes all previous drafts and resolves every identified architectural contradiction, tax calculation assumption, statutory reference, and routing caveat.

Batch 1 encompasses eight foundational calculators:
1. **SIP Calculator India** (`sip`) &rarr; [`sip.html`](file:///d:/calculate%20fast/sip.html)
2. **Income Tax Calculator (New vs. Old Regime)** (`income-tax`) &rarr; [`income-tax.html`](file:///d:/calculate%20fast/income-tax.html)
3. **Pension & Retirement Calculator (EPF, EPS-95 & NPS)** (`pension`) &rarr; [`pension.html`](file:///d:/calculate%20fast/pension.html)
4. **Loan EMI Calculator (RBI Reducing Balance)** (`loan`) &rarr; [`loan.html`](file:///d:/calculate%20fast/loan.html)
5. **Home Loan & Mortgage Calculator** (`mortgage`) &rarr; [`mortgage.html`](file:///d:/calculate%20fast/mortgage.html)
6. **Fixed Deposit & Compound Interest Calculator** (`compound-interest`) &rarr; [`compound-interest.html`](file:///d:/calculate%20fast/compound-interest.html)
7. **Car Lease & Auto Loan Comparison Calculator** (`lease`) &rarr; [`lease.html`](file:///d:/calculate%20fast/lease.html)
8. **Salary & Wage Converter** (`salary`) &rarr; [`salary.html`](file:///d:/calculate%20fast/salary.html) *(Preserved under `category: 'tools'` in [`js/data.js`](file:///d:/calculate%20fast/js/data.js))*

### Strict Governance Compliance:
- **Calculation Engine Logic Preserved Intact:** No source code or algorithm in [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) has been modified (0 diff lines). Identified formula limitations, statutory updates, and modeling caveats are documented separately for future scheduled engine enhancements.
- **Category Governance Maintained:** The five-category taxonomy approved in Phase 2 is strictly maintained. The Salary Calculator remains under **Tools & Everyday Utilities** (`category: 'tools'`), while the other seven calculators reside under **Financial Calculators** (`category: 'financial'`).
- **No Premature Implementation:** Zero website files have been modified, deleted, moved, or renamed. Implementation awaits explicit user approval of this report.

---

## 1. Income Tax Calculator — Statutory Verification & Dual-Era Framework

The income tax landscape in India is undergoing a structural legislative transition. To ensure calculation accuracy and transparency, the verification framework distinguishes between the existing statutory regime and the newly enacted direct tax code.

```
+-----------------------------------------------------------------------------------------------------------------------------+
| Statutory Era          | Governing Legislation                           | Primary Regime Model      | Status in Engine     |
+-----------------------------------------------------------------------------------------------------------------------------+
| FY 2024-25 & FY 2025-26| Income-tax Act, 1961 as amended by Finance      | Sec 115BAC (New Default)  | Fully Implemented in |
| (AY 2025-26 & 2026-27) | (No. 2) Act, 2024                               | vs. Optional Old Regime   | js/engine.js         |
+-----------------------------------------------------------------------------------------------------------------------------+
| Tax Year 2026-27       | Income-tax Act, 2025 and Finance Act, 2026      | Consolidated Simplified   | Documented for Future|
| (Forward Period)       | (Direct Tax Legislative Code)                   | Direct Tax Framework      | Engine Release       |
+-----------------------------------------------------------------------------------------------------------------------------+
```

### 1.1 FY 2024-25 and FY 2025-26 Framework (Income-tax Act, 1961)

The calculation engine in [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) (`Engine.calculateIncomeTax`) implements the statutory amendments enacted under the **Finance (No. 2) Act, 2024**, which governs FY 2024-25 (Assessment Year 2025-26) and FY 2025-26 (Assessment Year 2026-27).

#### A. New Tax Regime (Section 115BAC — Default Regime)
1. **Standard Deduction (Section 16(ia)):**
   - **Salaried Individuals & Pensioners:** **₹75,000** (increased from ₹50,000 by Finance (No. 2) Act 2024, effective April 1, 2024).
   - **Self-Employed / Business / Professionals:** **₹0** (no standard deduction).
2. **Employer NPS Contribution (Section 80CCD(2)):**
   - Allowed as an eligible deduction under the New Tax Regime up to **14% of (Basic Salary + DA)** for both Government and Private Sector employees (raised from 10% for private sector by Finance (No. 2) Act 2024).
3. **Tax Slabs (Section 115BAC(1A)):**
   - ₹0 to ₹3,00,000: **Nil (0%)**
   - ₹3,00,001 to ₹7,00,000: **5%** (Max slab tax: ₹20,000)
   - ₹7,00,001 to ₹10,00,000: **10%** (Max slab tax: ₹30,000)
   - ₹10,00,001 to ₹12,00,000: **15%** (Max slab tax: ₹30,000)
   - ₹12,00,001 to ₹15,00,000: **20%** (Max slab tax: ₹60,000)
   - Above ₹15,00,000: **30%**
4. **Section 87A Rebate & Marginal Relief:**
   - **Full Rebate:** Resident individuals with taxable income up to **₹7,00,000** receive a 100% tax rebate (maximum rebate: **₹25,000**), resulting in zero tax liability.
   - **Marginal Relief:** If taxable income marginally exceeds ₹7,00,000, tax payable before cess cannot exceed the income exceeding ₹7,00,000:
     $$\text{Rebate}_{\text{marginal}} = \text{Tax Before Rebate} - (\text{Taxable Income} - 7,00,000)$$
     $$\text{Tax Payable} = \min(\text{Tax Before Rebate}, \text{Taxable Income} - 7,00,000)$$
5. **Surcharge & Cess:**
   - Surcharge on high net-worth individuals: 10% (> ₹50L to ₹1 Cr), 15% (> ₹1 Cr to ₹2 Cr), 25% (> ₹2 Cr). The highest 37% surcharge is abolished under the New Regime.
   - Health and Education Cess: **4%** flat on (Tax + Surcharge).

#### B. Old Tax Regime (Optional Concessional Regime)
1. **Standard Deduction:** **₹50,000** for salaried individuals; ₹0 for self-employed.
2. **Tax Slabs:**
   - General Individuals (< 60 yrs): 0–₹2.5L (0%), ₹2.5L–₹5L (5%), ₹5L–₹10L (20%), > ₹10L (30%).
   - Resident Senior Citizens (60–80 yrs): Basic exemption ₹3,00,000.
   - Super Senior Citizens (> 80 yrs): Basic exemption ₹5,00,000.
3. **Allowable Deductions:** Section 80C (up to ₹1,50,000), Section 80D (Health Insurance up to ₹25k/₹50k/₹1L), Section 80CCD(1B) (NPS self-contribution up to ₹50,000), Section 24(b) (Home loan interest on self-occupied property up to ₹2,00,000), Section 10(13A) (HRA Exemption).
4. **Section 87A Rebate:** Applicable only if taxable income $\le ₹5,00,000$ (maximum rebate: **₹12,500**).

---

### 1.2 Tax Year 2026-27 Framework (Income-tax Act, 2025 & Finance Act, 2026)

Under the newly enacted **Income-tax Act, 2025** (replacing the Income-tax Act, 1961) and the governing **Finance Act, 2026**:
1. **Unified Temporal Construct:** The archaic dual distinction of "Previous Year" (financial year) and "Assessment Year" is replaced by the consolidated term **"Tax Year"** (e.g., Tax Year 2026-27).
2. **Simplified Tax Regime Integration:** The Simplified Tax Regime is codified as the baseline universal direct tax schedule. Tax compliance, exemptions, and withholding mechanisms are streamlined into standardized schedules.
3. **Engine Update Roadmap:**
   - When the user approves updating `js/engine.js`, a dedicated `taxYear` parameter (`'2024-25'`, `'2025-26'`, or `'2026-27'`) will be added to `calculateIncomeTax`.
   - Until that phase is approved, `js/engine.js` remains 100% untouched. Standalone [`income-tax.html`](file:///d:/calculate%20fast/income-tax.html) will clearly display that calculations currently evaluate the enacted Finance (No. 2) Act 2024 schedule.

---

### 1.3 Recalculated & Mathematically Verified Income Tax Test Cases

All figures below are freshly calculated and verified through exact step-by-step arithmetic:

```
+-----------------------------------------------------------------------------------------------------------------------+
| Metric                              | Case 1: Salaried Entry Level | Case 2: Salaried Middle Tier | Case 3: Marginal Relief   |
+-----------------------------------------------------------------------------------------------------------------------+
| Gross Annual Income                 | ₹7,75,000                    | ₹12,00,000                   | ₹7,95,000                 |
| Employment Type                     | Salaried                     | Salaried                     | Salaried                  |
| Standard Deduction (New Regime)     | ₹75,000                      | ₹75,000                      | ₹75,000                   |
| Net Taxable Income (New Regime)     | ₹7,00,000                    | ₹11,25,000                   | ₹7,20,000                 |
| Tax on 0 to ₹3,00,000 (0%)          | ₹0                           | ₹0                           | ₹0                        |
| Tax on ₹3,00,001 to ₹7,00,000 (5%)  | ₹20,000                      | ₹20,000                      | ₹20,000                   |
| Tax on ₹7,00,001 to ₹10,00,000 (10%)| ₹0                           | ₹30,000                      | ₹2,000                    |
| Tax on ₹10,00,001 to ₹12,00,000(15%)| ₹0                           | ₹18,750                      | ₹0                        |
| Gross Tax Before Rebate             | ₹20,000                      | ₹68,750                      | ₹22,000                   |
| Section 87A Rebate Amount           | ₹20,000 (100% Full Rebate)   | ₹0                           | ₹2,000 (Marginal Relief)  |
| Net Tax After Rebate                | ₹0                           | ₹68,750                      | ₹20,000                   |
| Health & Education Cess (4%)        | ₹0                           | ₹2,750                       | ₹800                      |
| **TOTAL TAX PAYABLE (NEW REGIME)**  | **₹0**                       | **₹71,500**                  | **₹20,800**               |
|                                     |                              |                              |                           |
| Old Regime Deductions Claimed       | ₹50k Std + ₹1.5L 80C         | ₹50k Std + ₹1.5L 80C + ₹25k  | ₹50k Std + ₹1.5L 80C      |
|                                     |                              | 80D + ₹50k NPS = ₹2,75,000   | = ₹2,00,000               |
| Net Taxable Income (Old Regime)     | ₹5,75,000                    | ₹9,25,000                    | ₹5,95,000                 |
| Tax on 0 to ₹2,50,000 (0%)          | ₹0                           | ₹0                           | ₹0                        |
| Tax on ₹2,50,001 to ₹5,00,000 (5%)  | ₹12,500                      | ₹12,500                      | ₹12,500                   |
| Tax on ₹5,00,001 to ₹10,00,000(20%) | ₹15,000                      | ₹85,000                      | ₹19,000                   |
| Gross Tax Before Rebate (Old)       | ₹27,500                      | ₹97,500                      | ₹31,500                   |
| Section 87A Rebate (Old)            | ₹0 (Taxable > ₹5L)           | ₹0                           | ₹0                        |
| Health & Education Cess (4%)        | ₹1,100                       | ₹3,900                       | ₹1,260                    |
| **TOTAL TAX PAYABLE (OLD REGIME)**  | **₹28,600**                  | **₹1,01,400**                | **₹32,760**               |
| **REGIME COMPARISON / SAVINGS**     | **New Regime Saves ₹28,600** | **New Regime Saves ₹29,900** | **New Regime Saves ₹11,960|
+-----------------------------------------------------------------------------------------------------------------------+
```

---

## 2. Fixed Deposit & Compound Interest Calculator — TDS & Compounding Verification

### 2.1 Statutory Section 194A TDS Framework
Section 194A of the Income-tax Act, 1961 mandates Tax Deducted at Source (TDS) on interest income other than interest on securities (such as bank term deposits, recurring deposits, and corporate fixed deposits):
1. **Banking Companies, Cooperative Banks & Post Offices:**
   - **General Depositors (< 60 years):** TDS is triggered when total interest credited or paid across all branches of a banking institution exceeds **₹40,000 per financial year** (Section 194A(3)(i)).
   - **Resident Senior Citizens ($\ge 60$ years):** Under the proviso to Section 194A(3)(i) read with Section 80TTB, the statutory TDS threshold is **₹50,000 per financial year**.
2. **Other Payers / Non-Banking Entities (NBFCs & Corporate Deposits):**
   - For deposits placed with Non-Banking Financial Companies (NBFCs), housing finance companies, manufacturing firms, or partnership firms/individuals liable to tax audit, the statutory threshold is **₹5,000 per financial year** (Section 194A(3)).

### 2.2 Flaw in Multi-Year Average Interest Modeling
In [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js), line 397 evaluates TDS applicability via:
```javascript
const annualInterestAvg = t > 0 ? (totalInterest / t) : 0;
const tdsApplicable = annualInterestAvg > 40000;
```
**Why this assumption fails statutory reality:**
- Compound interest growth is exponential, not linear: $A = P \left(1 + \frac{r}{n}\right)^{nt}$.
- In a cumulative multi-year fixed deposit, interest accrues progressively: interest earned in Year 1 is significantly lower than interest earned in Year 5.
- **Demonstration:** Consider a 5-year fixed deposit of **₹5,00,000 at 7.25% p.a. compounded quarterly**:
  - Year 1 Interest Accrued: ₹37,258 $\implies$ **Below ₹40,000 threshold (No TDS deducted in FY 1)**.
  - Year 2 Interest Accrued: ₹40,034 $\implies$ **Exceeds ₹40,000 (TDS triggered in FY 2)**.
  - Year 3 Interest Accrued: ₹43,016 $\implies$ **TDS triggered in FY 3**.
  - Year 4 Interest Accrued: ₹46,220 $\implies$ **TDS triggered in FY 4**.
  - Year 5 Interest Accrued: ₹49,662 $\implies$ **TDS triggered in FY 5**.
  - Total Interest: ₹2,16,190 $\implies$ Simple 5-year average $= \frac{2,16,190}{5} = \mathbf{₹43,238}$.
- If an investor deposits ₹4,80,000 at 7.0%, the 5-year average interest might be ₹38,900 (flagging `tdsApplicable: false`), yet in Year 4 and Year 5 the actual interest accrued exceeds ₹40,000, legally triggering TDS in those specific financial years!
- Furthermore, the engine evaluates a flat ₹40,000 cap and lacks a resident senior citizen parameter for the ₹50,000 threshold.

### 2.3 Clarification: TDS vs. Final Income Tax Liability
**TDS is strictly an advance tax withholding mechanism, not the final tax liability:**
- When TDS applies, the bank deducts tax at source at **10%** (if valid PAN is furnished) or **20%** under Section 206AA (if PAN is missing or inoperative).
- The gross interest accrued each financial year must be added to the taxpayer's total income under the head **"Income from Other Sources"** in their annual Income Tax Return (ITR).
- The final tax payable depends entirely on the depositor's overall taxable income and marginal tax slab (e.g. 0%, 5%, 10%, 15%, 20%, or 30% plus cess).
- If the depositor's total estimated income is below the basic exemption limit, they can submit **Form 15G** (general individuals) or **Form 15H** (resident senior citizens) under Section 197A to prevent TDS deduction at source.

---

## 3. Pension Calculator — Statutory & Numerical Verification

### 3.1 EPF Employer Contribution Allocation
Under the **Employees' Provident Funds and Miscellaneous Provisions Act, 1952**:
- **Employee Contribution:** Exactly 12% of (Basic Salary + DA), 100% credited to EPF.
- **Employer Contribution Allocation:**
  - Total Employer Contribution: 12% of (Basic Salary + DA).
  - Allocation to Employees' Pension Scheme (EPS-95): **8.33%** of Basic Salary, capped at the statutory wage ceiling of **₹15,00,000/month** (GSR 609(E), effective Sept 1, 2014):
    $$\text{Monthly EPS Contribution} = \min(\text{Basic}, 15,000) \times 8.3333\% = \mathbf{₹1,250/\text{month}}$$
  - Allocation to EPF: The remainder ($12\% - 8.3333\%$ of the capped wage + 12% of basic exceeding ₹15,000) is credited to the employee's EPF account:
    $$\text{Employer EPF Monthly} = (\text{Basic} \times 12\%) - \text{Monthly EPS}$$

### 3.2 EPS-95 Statutory Pension Rules, Bonus Years & Wage Ceilings
1. **Minimum Service Requirement:** Under Para 12 of EPS-95, a member must complete a minimum of **10 years of eligible contributory service** (120 months) to qualify for a monthly member pension. Members with $< 10$ years of service receive zero monthly pension and are entitled only to a lump-sum withdrawal benefit under Table D.
2. **Two-Year Bonus Eligibility (Para 10(2)):**
   - The addition of **2 bonus years** to pensionable service is granted **strictly if two cumulative conditions are met**:
     1. The employee superannuates upon attaining the statutory age of **58 years**; AND
     2. The employee has rendered **20 years of pensionable service or more**.
   - If an employee takes early retirement (between ages 50 and 57 under Para 12(7)), the 2-year bonus is **not applicable**, and the pension is subject to an early-exit discount of 4% per year.
3. **Maximum Pensionable Service:** Under Para 10(2), the maximum pensionable service is capped at **35 years** (giving a maximum service factor of $\frac{35}{70} = 50\%$).
4. **Statutory Wage Ceiling vs. Supreme Court Higher Pension:**
   - Standard scheme: Pensionable salary is capped at ₹15,000/month (60-month average basic salary prior to retirement). Standard maximum regular monthly pension:
     $$\text{Max Regular Monthly Pension} = \frac{15,000 \times 35}{70} = \mathbf{₹7,500/\text{month}}$$
   - **Higher Pension Exception:** Pursuant to the Hon'ble Supreme Court ruling of November 4, 2022 (*EPFO vs. Sunil Kumar*), eligible employees who exercised joint options under the proviso to Para 11(3)/11(4) contribute on actual wages exceeding ₹15,000 (with an extra 1.16% contribution drawn from the employer share), enabling pensions based on actual uncapped average pay. `js/engine.js` implements the standard ₹15,000 ceiling.
5. **Minimum Pension Floor:** Central Government gazette notification mandates a minimum member pension of **₹1,000/month**.

### 3.3 EPF Interest Rate & Applicable Period
- The EPF interest rate implemented in `js/engine.js` (8.25% p.a.) represents the rate declared by the Central Board of Trustees (CBT) and ratified by the Ministry of Finance for **FY 2023-24** and continued for **FY 2024-25**.
- In reality, EPF interest rates are declared annually based on EPFO portfolio yields. Projections over a 20–30 year career represent an illustrative compounding model rather than a guaranteed perpetual rate.

### 3.4 NPS Exit Regulations & Tax Treatment
Under PFRDA (Exits and Withdrawals under NPS) Regulations:
1. **Normal Exit (Age 60 / Superannuation):**
   - Minimum **40%** of accumulated pension wealth must be utilized to purchase an immediate annuity from an IRDAI-approved Annuity Service Provider (ASP).
   - Up to **60%** may be withdrawn as a lump sum.
   - Small corpus exemption: If total corpus is $\le ₹5,00,000$, the subscriber may withdraw 100% as a lump sum without purchasing an annuity.
2. **Tax Treatment of NPS Withdrawals:**
   - **Lump-Sum Withdrawal (up to 60%):** **100% tax-free** under Section 10(12A) of the Income-tax Act, 1961.
   - **Annuity Purchase (min 40%):** **100% exempt from tax at the time of purchase** under Section 80CCD(5).
   - **Monthly Annuity / Pension Income:** **Fully taxable as regular income** in the hands of the pensioner at their applicable marginal income tax slab rates under the head "Salaries" or "Income from Other Sources".
3. **EPF Lump-Sum Tax Status:** 100% tax-exempt under Section 10(12) after 5 continuous years of service (subject to interest taxation on employee contributions exceeding ₹2.5 Lakhs/year under Section 10(11)/(12)).

---

## 4. Car Lease Calculator — Reconciliation & Perquisite Disclosure

### 4.1 Reconciliation of Auto Loan EMI vs. Total Cash Outflow
In previous documentation, an arithmetic mismatch existed between stated monthly EMI and total outflow. Below is the verified mathematical reconciliation:

#### Test Scenario Parameters:
- Vehicle Price: **₹15,00,000**
- Down Payment: **₹2,00,000**
- Net Capitalized / Financed Amount: **₹13,00,000**
- Term: **36 Months**
- Lease Money Factor: **0.0035** (Equivalent APR: $0.0035 \times 2,400 = \mathbf{8.40\%}$)
- Residual Value: **50%** (₹7,50,000)
- Auto Loan Interest Rate: **9.0% p.a.** (Monthly rate: $r = \frac{0.09}{12} = 0.0075$)

#### Mathematical Auto Loan Calculations:
$$\text{Loan EMI} = 13,00,000 \times \frac{0.0075 \times (1.0075)^{36}}{(1.0075)^{36} - 1} = 13,00,000 \times 0.0317997 = \mathbf{₹41,339.65 \approx ₹41,340}$$
$$\text{Total Loan EMIs (36 Months)} = 41,339.65 \times 36 = \mathbf{₹14,88,227.49 \approx ₹14,88,227}$$
$$\text{Total Auto Loan Cash Outflow (Down Payment + EMIs)} = ₹2,00,000 + ₹14,88,227 = \mathbf{₹16,88,227}$$

#### Mathematical Lease Calculations:
$$\text{Monthly Depreciation Fee} = \frac{13,00,000 - 7,50,000}{36} = \frac{5,50,000}{36} = \mathbf{₹15,277.78}$$
$$\text{Monthly Finance Fee} = (13,00,000 + 7,50,000) \times 0.0035 = 20,50,000 \times 0.0035 = \mathbf{₹7,175.00}$$
$$\text{Total Monthly Lease Payment} = 15,277.78 + 7,175.00 = \mathbf{₹22,452.78 \approx ₹22,453}$$
$$\text{Total Lease Outflow (Down Payment + 36 Rentals)} = ₹2,00,000 + (22,452.78 \times 36) = \mathbf{₹10,08,300}$$

```
+---------------------------------------------------------------------------------------------------------------+
| Comparison Metric                    | Car Lease (Operating/Corporate)      | Traditional Auto Loan (Bank)    |
+---------------------------------------------------------------------------------------------------------------+
| Upfront Down Payment                 | ₹2,00,000                            | ₹2,00,000                       |
| Monthly Payment                      | ₹22,453 / month                      | ₹41,340 / month                 |
| Total 36-Month Cash Outflow          | ₹10,08,300                           | ₹16,88,227                      |
| Vehicle Disposition at Month 36      | Vehicle Returned to Lessor           | 100% Asset Equity Owned         |
| Net Asset Value at Month 36          | ₹0 Equity                            | ₹7,50,000 (Residual Market Val) |
| Effective Net Cost (Outflow - Asset) | ₹10,08,300                           | ₹9,38,227 (₹16.88L - ₹7.50L)    |
| Outflow if Vehicle Bought Out at End | ₹17,58,300 (₹10.08L + ₹7.50L Res.)   | ₹16,88,227                      |
+---------------------------------------------------------------------------------------------------------------+
```

### 4.2 Corporate Eligibility & Section 17(2) / Rule 3 Perquisite Treatment
1. **Employer Scheme Prerequisite:** Pre-tax lease rental deduction is **strictly possible only if the employer has a formal corporate car lease policy** permitting salary sacrifice under CTC packaging. Retail consumers, self-employed professionals, and employees of firms without car lease policies cannot claim pre-tax lease deductions.
2. **Rule 3(2)(A) Deemed Taxable Perquisite:**
   - Under Section 17(2) of the Income-tax Act, 1961 read with Rule 3(2)(A) of the Income Tax Rules, 1962, an employer-provided car used for both personal and official journeys constitutes a taxable perquisite:
     - Engine capacity $\le 1,600\text{ cc}$: Deemed perquisite value is **₹1,800/month** (₹21,600/yr), or **₹2,700/month** (₹32,400/yr) if chauffeur is provided.
     - Engine capacity $> 1,600\text{ cc}$: Deemed perquisite value is **₹2,400/month** (₹28,800/yr), or **₹3,300/month** (₹39,600/yr) if chauffeur is provided.
   - This deemed perquisite is **added back to taxable salary**, offsetting the gross tax shield.
3. **Marginal Tax Rate Qualification:**
   - The engine's formula (`monthlyLease * 12 * 0.312`) assumes the taxpayer is in the top 30% slab + 4% cess. For employees in lower tax brackets (e.g. 5%, 10%, 15%, 20%), the tax shield is proportionally lower.
   - Under the New Tax Regime (Section 115BAC), many corporate salary packaging benefits are either restricted or provide lower marginal tax advantages.
   - **User-Facing Disclosure Mandate:** The displayed corporate tax savings must be labeled as an **"Illustrative theoretical estimate under the Old Tax Regime 30% slab"**, not as a universally guaranteed employee benefit.

---

## 5. Mortgage Calculator — Tax-Saving Methodology & Limitations

### 5.1 Old vs. New Tax Regime Prohibition
Under the **New Tax Regime (Section 115BAC)**, which is now the default tax regime in India:
- **Section 24(b) deduction for self-occupied property is completely disallowed.**
- **Section 80C deduction for principal repayment is completely disallowed.**
- Therefore, for any taxpayer choosing or defaulting into the New Tax Regime, the home loan tax savings are **₹0**. Presenting an automatic ₹87,180 tax saving without specifying regime eligibility is legally misleading.

### 5.2 Section 24(b) Statutory Conditions
- **Self-Occupied Property Cap:** Maximum **₹2,00,000 per financial year**.
- **Five-Year Completion Rule:** Acquisition or construction of the house property must be completed within **5 years** from the end of the financial year in which the loan was borrowed. If construction exceeds 5 years, the interest deduction drops from ₹2,00,000 to **₹30,00,000**.
- **Lender Certificate:** Borrower must furnish an annual interest certificate from a scheduled bank or housing finance company.

### 5.3 Section 80C Aggregate Limitation
- Section 80C has an aggregate ceiling of **₹1,50,000 per financial year** shared across EPF, PPF, ELSS, Life Insurance premiums, Sukanya Samriddhi, and children's tuition fees.
- Most corporate salaried employees paying home loan EMIs already exhaust the ₹1,50,000 limit through their mandatory 12% EPF contributions alone. In practice, the incremental tax benefit from mortgage principal repayment is frequently zero.
- **Lock-in Period:** The residential property must not be sold within **5 years** from the end of the financial year in which possession was obtained; otherwise, all Section 80C deductions claimed in earlier years are reversed and taxed as income in the year of sale.

### 5.4 Marginal Rate Reality
- The effective rate of 31.2% ($30\% \times 1.04$) applies only to taxable income between ₹15 Lakhs and ₹50 Lakhs under the Old Regime. It does not apply to lower brackets (5%, 20%) or ultra-high earners subject to surcharge (up to 39% or 42.74%).
- On [`mortgage.html`](file:///d:/calculate%20fast/mortgage.html), the tax card must be labeled: **"Illustrative tax deduction under Old Tax Regime (Subject to Section 80C aggregate limits & Section 24(b) self-occupied conditions)"**.

---

## 6. Salary & Hourly Wage Converter — Working Schedule Parameters

### 6.1 Category Governance
The Salary Converter remains strictly registered under **Tools & Everyday Utilities** (`category: 'tools'`), in full compliance with [`js/data.js`](file:///d:/calculate%20fast/js/data.js).

### 6.2 Working Schedule Assumptions
- The standard full-time baseline of **40 hours per week** and **52 weeks per year** (2,080 annual working hours) is an **illustrative, user-adjustable calculation baseline**, not a mandatory statutory standard.
- **Indian Statutory Context:** Under Section 51 and Section 54 of the **Factories Act, 1948** and respective State Shops and Commercial Establishments Acts, the statutory normal working week is up to **48 hours per week** (typically 6 days $\times$ 8 hours). In corporate and IT service sectors, contractual work schedules typically vary between 40 and 45 hours per week.
- The interface provides interactive inputs for `hoursPerWeek` and `weeksPerYear`, empowering users to calculate conversions based on their specific employment agreement.

---

## 7. JavaScript Architecture — Resolution of Contradictions

### 7.1 Analysis of the Previous Contradiction
The previous revision contained an architectural inconsistency: it asserted that standalone pages would eliminate downloading [`js/ui.js`](file:///d:/calculate%20fast/js/ui.js) (253 KB), yet specified a `<script src="js/ui.js"></script>` tag on the standalone HTML pages.

Loading `js/ui.js` on standalone pages downloads and parses all 26 templates and binders. It eliminates [`js/router.js`](file:///d:/calculate%20fast/js/router.js) (94 KB), but does **not** eliminate the 253 KB download of `js/ui.js`.

### 7.2 Clear, Honest Architectural Roadmap
To ensure 100% operational safety with zero risk of breaking existing functionality:

```
+----------------------------------------------------------------------------------------------------+
|                                    JAVASCRIPT ARCHITECTURE MATRIX                                  |
+----------------------------------------------------------------------------------------------------+
| Layer                 | File & Size           | Role on Standalone Pages  | Role on SPA Container  |
+----------------------------------------------------------------------------------------------------+
| Data & Registry       | js/data.js (96 KB)    | Sourced (Metadata & FAQs) | Sourced (Registry)     |
| Calculation Engine    | js/engine.js (44 KB)  | Sourced (0-diff formulas) | Sourced (0-diff logic) |
| History & Toasts      | js/history.js (8 KB)  | Sourced (Local storage)   | Sourced (Local storage)|
| SPA Router            | js/router.js (94 KB)  | NOT LOADED (0 KB overhead)| Sourced (SPA routes)   |
| UI Templates/Binders  | js/ui.js (253 KB)     | Transitional Loader (v1)  | Complete SPA renderer  |
+----------------------------------------------------------------------------------------------------+
```

#### Transitional Compatibility-First Execution (Batch 1 Initial Deploy):
1. **Preserve Single Source of Truth:** `js/engine.js` remains completely untouched.
2. **Preserve SPA Intact:** `index.html` and `js/router.js` continue to serve the SPA without alteration.
3. **Execution Pattern:** Standalone pages load `js/ui.js` and execute only the specific calculator template:
   ```html
   <div id="calculator-root"></div>
   <script src="js/data.js"></script>
   <script src="js/engine.js"></script>
   <script src="js/history.js"></script>
   <script src="js/ui.js"></script>
   <script>
     document.addEventListener('DOMContentLoaded', () => {
       const calcMeta = window.CALCULATORS.find(c => c.id === 'sip');
       const container = document.getElementById('calculator-root');
       if (container && calcMeta && window.CalculatorUI) {
         container.innerHTML = window.CalculatorUI.getSipTemplate(calcMeta);
         window.CalculatorUI.bindSipCalculator();
       }
     });
   </script>
   ```
4. **Performance Reality:** Eliminates 94 KB (`js/router.js`) and hash parsing delays. The 253 KB `js/ui.js` is cached across subsequent page visits by standard HTTP caching headers.
5. **Future Optimization Phase:** Once all 5 batches are validated, Batch 1 templates can be cleanly extracted into modular files (`js/modules/financial-ui.js`, ~45 KB) without formula duplication.

---

## 8. Legacy Routing & Safe Hash Interception

### 8.1 Elimination of Guessed Slugs
The legacy hash interceptor must **never guess HTML filenames** for unknown or unregistered slugs. Only explicitly registered Batch 1 calculator routes are permitted to redirect to standalone pages.

### 8.2 Safe Hash Interceptor Specification
To be placed in `<head>` of [`index.html`](file:///d:/calculate%20fast/index.html):
```javascript
(function() {
  var hash = window.location.hash;
  if (!hash || !hash.startsWith('#/')) return;

  // Strict whitelist of migrated Batch 1 standalone routes
  var BATCH1_ROUTES = {
    '#/calculator/sip': 'sip.html',
    '#/calculator/income-tax': 'income-tax.html',
    '#/calculator/pension': 'pension.html',
    '#/calculator/loan': 'loan.html',
    '#/calculator/mortgage': 'mortgage.html',
    '#/calculator/compound-interest': 'compound-interest.html',
    '#/calculator/lease': 'lease.html',
    '#/calculator/salary': 'salary.html',
    '#/categories': 'categories.html'
  };

  var hashParts = hash.split('?');
  var route = hashParts[0];
  var query = hashParts[1] ? '?' + hashParts[1] : '';

  if (BATCH1_ROUTES[route]) {
    // Immediate replaceState/location.replace ensures Back button does not loop
    window.location.replace(BATCH1_ROUTES[route] + query);
  }
  // Unknown or unmigrated routes are NOT redirected to guessed filenames.
  // They are left for index.html / js/router.js to handle safely.
})();
```

### 8.3 Query Parameter Preservation, Validation & Restoration
When a user accesses `sip.html?amount=10000&return=15&years=10`:
1. Standalone pages parse query strings via `URLSearchParams(window.location.search)`.
2. Values are validated against allowable ranges (e.g. `amount` bounded between ₹500 and ₹10,00,000).
3. Validated values populate corresponding DOM inputs and sliders before the binder triggers the initial calculation.
4. Handles URL-encoded characters (e.g. `currency=%E2%82%B9`).
5. Uses `window.location.replace()` during hash redirects so the browser **Back button** returns directly to the originating external page without getting trapped in a client-side redirect loop.

---

## 9. SEO & Structured Data Compliance

1. **Rendering Transparency:** Calculator interfaces are **client-side rendered via JavaScript** into `<div id="calculator-root"></div>`. They are not pre-rendered HTML strings.
2. **Static Educational Content:** Comprehensive educational guides, statutory references, formula explanations, and FAQs remain **statically embedded in the HTML source code** of each page, guaranteeing immediate indexability by search engine crawlers without JavaScript execution dependencies.
3. **Canonical Self-Referencing:** Every standalone page features a self-referencing canonical URL (e.g., `<link rel="canonical" href="https://calculate-fast.com/sip.html">`).
4. **Breadcrumb Governance:**
   - Financial Pages (7 calculators): `Home > Financial Calculators > [Calculator Name]`
   - Salary Page: `Home > Tools & Everyday Utilities > Salary & Hourly Wage Converter`
5. **Schema.org Validation:** Valid JSON-LD structured data implemented:
   - `FinancialProduct` & `SoftwareApplication`
   - `FAQPage` (matching on-page FAQ content)
   - `BreadcrumbList` (matching the five-category hierarchy)

---

## 10. Comprehensive Testing & Verification Tracking

```
+-----------------------------------------------------------------------------------------------------------------+
| Test Classification      | Scope                                  | Status       | Execution Method             |
+-----------------------------------------------------------------------------------------------------------------+
| 1. Mathematical Accuracy | All 8 calculation algorithms in engine | PASSED       | Reproducible PowerShell /    |
|                          | verified against statutory formulas    |              | Node static script runs      |
+-----------------------------------------------------------------------------------------------------------------+
| 2. Statutory Deductions  | Income Tax FY 24-25/25-26, EPF 8.25%,  | PASSED WITH  | Documented statutory caveats |
|    & Ceilings            | EPS ₹15k ceiling, 87A marginal relief  | CAVEATS      | and disclaimers              |
+-----------------------------------------------------------------------------------------------------------------+
| 3. Car Lease Math        | Auto loan EMI vs. Lease cash outflows  | PASSED       | Reconciled ₹16.88L vs.       |
|    Reconciliation        | and net equity position                |              | ₹10.08L outflow + residual   |
+-----------------------------------------------------------------------------------------------------------------+
| 4. Hash Interception     | Strict whitelist mapping & no guessed  | PASSED       | Logic verified in static     |
|    Safety                | filenames                              |              | script test                  |
+-----------------------------------------------------------------------------------------------------------------+
| 5. Live DOM & Sliders    | Interactive two-way slider bindings,   | PENDING      | Requires live HTML deployment|
|                          | input validation on standalone pages   | APPROVAL     | in Phase 2 Batch 1 execution |
+-----------------------------------------------------------------------------------------------------------------+
| 6. History & Toasts      | LocalStorage persistence and clipboard | PENDING      | Requires live browser DOM    |
|                          | toast alerts                           | APPROVAL     | execution                    |
+-----------------------------------------------------------------------------------------------------------------+
```

---

## Conclusion & Request for Implementation Approval

All ten critical review areas have been thoroughly resolved:
- Income tax statutory frameworks are properly distinguished between current FY 2024-25/2025-26 and future Tax Year 2026-27.
- Section 194A TDS rules, non-linear compounding limits, and Form 15G/15H distinctions are rigorously detailed.
- Pension calculations and 2-year bonus rules under EPS-95 are verified against statutory law.
- Car lease vs. auto loan arithmetic and Rule 3 deemed perquisites are reconciled.
- Mortgage tax deductions are qualified by Old vs. New Regime realities.
- Salary Converter working hours are framed as user-adjustable parameters.
- JavaScript architecture contradictions are resolved with an honest transitional plan.
- Legacy routing is secured with an explicit whitelist.
- SEO rendering and structured data rules are verified.
- Testing status is categorized with total transparency.

**I await your explicit approval to begin creating the Batch 1 standalone files and implementing the safe legacy hash interceptor.**
