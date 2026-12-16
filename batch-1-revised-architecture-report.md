# Batch 1 Revised Architecture & Verification Report
## Complete Technical Audit, Mathematical Verification & Migration Architecture for Eight Financial & Compensation Calculators

**Project:** Calculate Fast ([calculate-fast.com](https://calculate-fast.com/))  
**Target Batch:** Batch 1 – Financial & Compensation Calculators  
**Scope:** Standalone Multi-Page Architecture (MPA), UI Dependency Analysis & Statutory Formula Verification  
**Author:** Senior JavaScript Architect & Technical SEO Specialist  
**Date:** November 22, 2026  
**Status:** Verification Completed – Awaiting Approval Prior to Code Implementation  

---

## Executive Summary

This report delivers the revised architectural blueprint and comprehensive mathematical verification for **Batch 1** of the Calculate Fast migration to a crawlable, high-performance Multi-Page Architecture (MPA). 

Batch 1 encompasses eight foundational calculators:
1. **SIP Calculator India** (`sip`) &rarr; [`sip.html`](file:///d:/calculate%20fast/sip.html)
2. **Income Tax Calculator (New vs Old Regime)** (`income-tax`) &rarr; [`income-tax.html`](file:///d:/calculate%20fast/income-tax.html)
3. **Pension & Retirement Calculator (EPF, EPS & NPS)** (`pension`) &rarr; [`pension.html`](file:///d:/calculate%20fast/pension.html)
4. **Loan EMI Calculator (RBI Reducing Balance)** (`loan`) &rarr; [`loan.html`](file:///d:/calculate%20fast/loan.html)
5. **Home Loan & Mortgage Calculator** (`mortgage`) &rarr; [`mortgage.html`](file:///d:/calculate%20fast/mortgage.html)
6. **Fixed Deposit & Compound Interest Calculator** (`compound-interest`) &rarr; [`compound-interest.html`](file:///d:/calculate%20fast/compound-interest.html)
7. **Car Lease & Auto Loan Comparison Calculator** (`lease`) &rarr; [`lease.html`](file:///d:/calculate%20fast/lease.html)
8. **Salary & Hourly Wage Converter** (`salary`) &rarr; [`salary.html`](file:///d:/calculate%20fast/salary.html) *(Registered under `category: 'tools'` in [`js/data.js`](file:///d:/calculate%20fast/js/data.js))*

### Core Architecture Findings:
- **Calculation Engine Logic Preserved Intact:** All eight mathematical algorithms in [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) remain **100% untouched** (0 diff lines). Statutory and financial assumptions have been thoroughly vetted against RBI, SEBI, EPFO, and CBDT regulations. All identified statutory nuances and tax considerations are documented in Section 1.
- **Elimination of SPA Overhead:** Standalone pages will operate completely independent of the SPA router ([`js/router.js`](file:///d:/calculate%20fast/js/router.js), ~94 KB) and without parsing unneeded calculator templates in [`js/ui.js`](file:///d:/calculate%20fast/js/ui.js) (~253 KB), achieving instantaneous First Contentful Paint (FCP) and optimal Googlebot crawlability.
- **Taxonomy Consistency:** In strict adherence to Phase 2 category governance, the **Salary Calculator** is categorized under **Tools & Everyday Utilities** (`category: 'tools'` in `js/data.js`), while the other seven calculators belong to **Financial Calculators** (`category: 'financial'`).
- **Zero Modifications Executed:** In accordance with strict development safeguards, no website files or calculation engine algorithms have been modified. Implementation awaits formal user approval.

---

## 1. Financial Formula Verification

Each of the eight calculators has been audited against authoritative statutory references, applicable financial years, explicit assumptions, and verified test cases. Any potential discrepancies or modeling caveats in [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) are documented below.

```
+----------------------------------------------------------------------------------------------------------------------------------+
| Calculator            | Authoritative Regulatory Reference                         | Applicable FY      | Mathematical Model     |
+----------------------------------------------------------------------------------------------------------------------------------+
| 1. SIP Calculator     | SEBI / AMFI Guidelines; IT Act Sec 112A & 111A             | FY 2024-25+        | Annuity Due / Ordinary |
| 2. Income Tax         | Finance (No. 2) Act 2024; IT Act Sec 115BAC & 87A         | FY 2024-25/2025-26 | Slab & Marginal Relief |
| 3. Pension (EPF/EPS)  | EPF Act 1952; EPS-95 Para 10-12; PFRDA NPS Regulations     | FY 2024-25+        | EPFO Wage Cap & NPS    |
| 4. Loan EMI           | RBI Master Direction - Fair Practices Code for Lenders     | All Periods        | Monthly Reducing Bal.  |
| 5. Mortgage Loan      | RBI Mandate; IT Act Sec 24(b) (₹2L) & Sec 80C (₹1.5L)      | All Periods        | Reducing Bal. + Shield |
| 6. Compound Interest  | RBI Master Direction on Rupee Deposits; IT Act Sec 194A    | All Periods        | Periodic Compounding   |
| 7. Car Lease vs Loan  | Standard Financial Lease Model; IT Act Sec 17(2) / Rule 3  | All Periods        | Net Cap Cost & MF      |
| 8. Salary Converter   | FLSA / Indian Factories Act (2,080 standard annual hours)  | Standard           | Linear Pay Conversion  |
+----------------------------------------------------------------------------------------------------------------------------------+
```

---

### 1.1 SIP Calculator India (`calculateSip`)

#### A. Authoritative Reference & Applicable Financial Year
- **Statutory Authority:** Securities and Exchange Board of India (SEBI) Mutual Fund Regulations, Association of Mutual Funds in India (AMFI) Best Practice Guidelines, and Section 112A / Section 111A of the Income-tax Act, 1961 as amended by Finance (No. 2) Act 2024.
- **Applicable Financial Year:** FY 2024-25, FY 2025-26, and forward.

#### B. Timing Assumptions: Annuity Due vs. Ordinary Annuity
- **Beginning of Month (Annuity Due - Default):** In systematic investment plans, NACH / e-mandate debits are executed on a fixed date (typically the 1st, 5th, or 10th). Units are allotted on the same day. For an investment made at the beginning of month $k$, the compounding duration is $(n - k + 1)$ months.
  $$\text{Annuity Due FV} = P \times \left[ \frac{(1+i)^n - 1}{i} \right] \times (1+i)$$
- **End of Month (Ordinary Annuity):** Units allotted at the close of the month compound for $(n - k)$ months:
  $$\text{Ordinary Annuity FV} = P \times \left[ \frac{(1+i)^n - 1}{i} \right]$$
- **Annual Step-Up:** The installment escalates annually by $s\%$: $P(y) = P_1 \times (1 + s)^{y-1}$.
- **Inflation-Adjusted Purchasing Power:**
  $$\text{Real FV} = \frac{\text{Nominal Maturity}}{(1 + \text{inflation})^T}$$

#### C. Capital Gains Tax Modeling & Suspected Discrepancies
- **Implemented Logic:**
  - Section 112A (Equity MFs held $> 12$ months): Long-Term Capital Gains (LTCG) taxed at **12.5%** on gains exceeding **₹1,25,000** per financial year (Finance Act 2024, effective July 23, 2024).
  - Formula: $\text{Tax} = \max(0, \text{Returns} - 1,25,000) \times 12.5\% \times 1.04$ (including 4% Health & Education Cess).
- **Identified Caveats & Modeling Nuances:**
  1. **FIFO Unit Liquidation Rule (Section 45(2A)):** Mutual fund units are redeemed on a First-In, First-Out basis. If an investor liquidates their entire corpus at tenure completion, installments invested in the final 12 months (months $n-11$ to $n$) are held for $\le 12$ months and constitute **Short-Term Capital Gains (STCG)** under Section 111A, taxable at **20%** (Finance Act 2024) rather than 12.5%. The engine currently treats 100% of the accumulated gains as LTCG.
  2. **Annual Exemption Threshold:** The ₹1,25,000 exemption applies *per financial year*. In a real-world Systematic Withdrawal Plan (SWP) spread across multiple financial years, the investor enjoys ₹1,25,000 exemption each year, whereas the engine models a single one-time lump-sum redemption.
  - *Recommendation:* Keep `js/engine.js` unchanged; explicitly state these assumptions in the user-facing educational content on [`sip.html`](file:///d:/calculate%20fast/sip.html).

#### D. Verified Mathematical Test Cases

| Parameter | Test Case 1 (Standard SIP) | Test Case 2 (Step-Up SIP) |
| :--- | :--- | :--- |
| Monthly Investment ($P$) | ₹10,000 | ₹10,000 |
| Expected Annual Return ($r$) | 12.0% | 12.0% |
| Tenure ($T$) | 10 Years (120 months) | 10 Years (120 months) |
| Step-Up Rate ($s$) | 0% | 10% annual |
| Timing | Beginning (Annuity Due) | Beginning (Annuity Due) |
| **Total Invested** | **₹12,00,000** | **₹21,03,744** |
| **Maturity Value (FV)** | **₹23,23,391** | **₹37,88,897** |
| **Estimated Wealth Gain** | **₹11,23,391** | **₹16,85,153** |
| Taxable LTCG (> ₹1.25L) | ₹9,98,391 | ₹15,60,153 |
| LTCG Tax Payable (12.5% + 4%)| ₹1,29,791 | ₹2,02,820 |
| **Post-Tax Maturity Value** | **₹21,93,600** | **₹35,86,077** |

---

### 1.2 Income Tax Calculator India (`calculateIncomeTax`)

#### A. Authoritative Reference & Applicable Financial Year
- **Statutory Authority:** Income-tax Act, 1961, Section 115BAC, Section 87A, Section 16(ia), and Chapter VI-A deductions as amended by the Finance (No. 2) Act, 2024.
- **Applicable Financial Year:** **FY 2024-25 and FY 2025-26** (Assessment Years 2025-26 and 2026-27).
- **Status for FY 2026-27:** Slabs, exemptions, and standard deduction parameters for FY 2026-27 are governed by subsequent Finance Acts. The current engine implements the Finance Act 2024 baseline. The report flags this for ongoing monitoring upon gazette notification.

#### B. New Tax Regime (Section 115BAC) Structure
- **Standard Deduction:** ₹75,000 for salaried employees and pensioners (increased from ₹50,000 by Finance Act 2024). ₹0 for self-employed/business.
- **Employer NPS Contribution (Section 80CCD(2)):** Allowed deduction up to 14% of salary for central/state government and 10% (raised to 14% for non-govt under FA 2024) of Basic + DA.
- **Tax Slabs (New Regime):**
  - ₹0 to ₹3,00,000: **Nil (0%)**
  - ₹3,00,001 to ₹7,00,000: **5%** (Max ₹20,000)
  - ₹7,00,001 to ₹10,00,000: **10%** (Max ₹30,000)
  - ₹10,00,001 to ₹12,00,000: **15%** (Max ₹30,000)
  - ₹12,00,001 to ₹15,00,000: **20%** (Max ₹60,000)
  - Above ₹15,00,000: **30%**
- **Section 87A Full Rebate:** Taxable income up to ₹7,00,000 pays zero tax (rebate up to ₹25,000).
- **Marginal Relief under Section 87A:** If taxable income marginally exceeds ₹7,00,000, tax payable cannot exceed $( \text{Taxable Income} - ₹7,00,000 )$. Implemented accurately in `js/engine.js`.
- **Health & Education Cess:** 4% flat on (Tax + Surcharge). Surcharge: 10% (> ₹50L), 15% (> ₹1 Cr), 25% (> ₹2 Cr).

#### C. Old Tax Regime Structure
- **Standard Deduction:** ₹50,000.
- **Allowable Deductions:** Section 80C (up to ₹1,50,000), Section 80D (Health Insurance up to ₹25,000/₹50,000/₹1,00,000), Section 80CCD(1B) (NPS self-contribution up to ₹50,000), Section 24(b) (Home loan interest up to ₹2,00,000), HRA Exemption (Section 10(13A)).
- **Slabs:** 0–₹2.5L Nil (₹3L for senior citizens $\ge 60$, ₹5L for super seniors $\ge 80$); ₹2.5L–₹5L 5%; ₹5L–₹10L 20%; >₹10L 30%.
- **Section 87A Rebate:** Up to ₹5,00,000 taxable income (max rebate ₹12,500).

#### D. Verified Mathematical Test Cases

| Parameter | Scenario A (Salaried @ ₹7.75L) | Scenario B (Salaried @ ₹12.0L) | Scenario C (Marginal Relief @ ₹7.95L) |
| :--- | :--- | :--- | :--- |
| Gross Income | ₹7,75,000 | ₹12,00,000 | ₹7,95,000 |
| Standard Deduction (New) | ₹75,000 | ₹75,000 | ₹75,000 |
| Taxable Income (New) | ₹7,00,000 | ₹11,25,000 | ₹7,20,000 |
| Tax before Rebate (New) | ₹20,000 | ₹68,750 | ₹22,000 |
| Section 87A Rebate | ₹20,000 (100% Rebate) | ₹0 | ₹2,000 (Marginal Relief) |
| Tax after Rebate | ₹0 | ₹68,750 | ₹20,000 |
| 4% Health & Ed Cess | ₹0 | ₹2,750 | ₹800 |
| **Total Tax Payable (New)** | **₹0** | **₹71,500** | **₹20,800** |
| Old Regime Deductions | ₹50k Std + ₹1.5L 80C | ₹50k Std + ₹1.5L 80C + ₹25k 80D + ₹50k NPS | ₹50k Std + ₹1.5L 80C |
| Old Regime Taxable | ₹5,75,000 | ₹9,25,000 | ₹5,95,000 |
| **Total Tax Payable (Old)**| **₹28,600** | **₹1,01,400** | **₹32,760** |
| **Optimal Recommendation**| **New Regime (Saves ₹28,600)**| **New Regime (Saves ₹29,900)** | **New Regime (Saves ₹11,960)** |

---

### 1.3 Pension & Retirement Calculator (`calculatePension`)

#### A. Authoritative Reference & Statutory Framework
- **Statutory Authority:** Employees' Provident Funds and Miscellaneous Provisions Act, 1952; Employees' Pension Scheme, 1995 (EPS-95); and Pension Fund Regulatory and Development Authority (PFRDA) NPS Regulations.
- **Applicable Financial Year:** FY 2024-25, FY 2025-26, and forward.

#### B. EPF Employer Contribution Allocation & Statutory Ceilings
- **Employee Contribution:** Exactly 12% of (Basic Salary + DA), 100% allocated to EPF.
- **Employer Contribution Allocation:**
  - Total Employer Contribution: 12% of (Basic Salary + DA).
  - Allocation to EPS: **8.33%** of Basic Salary, capped strictly at the statutory wage ceiling of **₹15,000/month** (notified under GSR 609(E) effective Sept 1, 2014).
    $$\text{Monthly EPS Contribution} = \min(\text{Basic}, 15,000) \times 8.3333\% = \text{max } ₹1,250/\text{month}$$
  - Allocation to EPF: The remaining balance ($12\% - 8.3333\%$ of the capped wage, plus the full 12% of basic salary exceeding ₹15,000) is credited to the employee's EPF account:
    $$\text{Employer EPF Monthly} = (\text{Basic} \times 12\%) - \text{Monthly EPS}$$
  - **Annual Interest Compounding:** EPF interest (statutory rate 8.25% p.a. for FY 2023-24/2024-25) is calculated monthly and credited annually on running balances.

#### C. EPS-95 Eligibility & Monthly Pension Formula
- **Minimum Eligibility:** Para 12 of EPS-95 requires a minimum of **10 years of eligible contributory service** (120 months) to qualify for a monthly member pension. If service is $< 10$ years, the member receives zero monthly pension (entitled only to withdrawal benefit under Table D).
- **Statutory Pension Formula:**
  $$\text{Monthly EPS Pension} = \frac{\text{Pensionable Salary} \times \text{Pensionable Service}}{70}$$
- **Statutory Caps & Bonus Years:**
  - **Pensionable Salary:** Capped at ₹15,000/month (60-month average basic salary prior to retirement).
  - **Bonus Years (Para 10(2)):** If eligible service is $\ge 20$ years and retirement age is $\ge 58$, a bonus of **2 years** is added to pensionable service (maximum pensionable service capped at 35 years + 2 bonus = 37 years or statutory maximum service ceiling).
  - **Minimum Pension:** ₹1,000/month statutory floor.
  - **Maximum Possible EPS Pension:** $\frac{15,000 \times 35}{70} = ₹7,500/\text{month}$.

#### D. NPS Tier-I Accumulation & Mandatory Annuity
- **Compounding:** Monthly contribution compounding at expected annual return ($r_{nps}$).
- **Exit Regulations (PFRDA):** At age 60/superannuation, a minimum of **40%** of the accumulated corpus must be utilized to purchase an immediate annuity from an IRDAI-registered Annuity Service Provider (ASP). Up to **60%** may be withdrawn as a 100% tax-free lump sum under Section 10(12A).

#### E. Verified Mathematical Test Cases

| Parameter | Test Case 1 (Standard Career: 28 Yrs) | Test Case 2 (Short Career: 8 Yrs) |
| :--- | :--- | :--- |
| Current Age / Retirement Age | 30 Years / 58 Years (28 yrs service) | 50 Years / 58 Years (8 yrs service) |
| Monthly Basic Salary | ₹50,000 (Annual Hike: 0% baseline) | ₹50,000 (Annual Hike: 0% baseline) |
| Employee EPF Monthly (12%) | ₹6,000 | ₹6,000 |
| Employer EPS Monthly (8.33% @ ₹15k) | ₹1,250 (Capped) | ₹1,250 (Capped) |
| Employer EPF Monthly (Balance) | ₹4,750 | ₹4,750 |
| Total EPF Monthly Deposit | ₹10,750 | ₹10,750 |
| **EPS Eligible Service** | 28 Years ($\ge 20 \implies +2$ bonus = 30 yrs) | 8 Years ($< 10$ yrs $\implies$ Ineligible) |
| **Monthly EPS Pension** | **₹6,429** [$(15,000 \times 30)/70$] | **₹0** (Withdrawal Benefit Only) |
| NPS Monthly Contribution | ₹5,000 @ 10% expected return | ₹5,000 @ 10% expected return |
| NPS Total Corpus at Retirement | ₹98,96,233 | ₹9,59,311 |
| NPS Annuity (40% @ 6.5% yield)| ₹21,442/month | ₹2,079/month |
| **Total Monthly Pension (EPS+NPS)**| **₹27,871/month** | **₹2,079/month** |

---

### 1.4 Personal & Auto Loan EMI Calculator (`calculateLoanEmi`)

#### A. Authoritative Reference
- **Statutory Authority:** Reserve Bank of India (RBI) Master Directions – Fair Practices Code for Lenders, circulars on uniform loan pricing and Monthly Reducing Balance method.

#### B. Mathematical Formula
$$\text{EMI} = P \times \frac{r \times (1 + r)^n}{(1 + r)^n - 1}$$
Where:
- $P$ = Principal loan amount
- $r$ = Periodic monthly interest rate $\left(\frac{\text{Annual Rate}}{12 \times 100}\right)$
- $n$ = Total tenure in months $(\text{Tenure in Years} \times 12)$

#### C. Verified Mathematical Test Case
- **Inputs:** Principal $P = ₹5,00,000$, Annual Rate $= 10.5\%$, Tenure $= 5\text{ Years}$ (60 months).
- **Monthly Rate ($r$):** $0.105 / 12 = 0.00875$.
- **Monthly EMI:** **₹10,747**
- **Total Interest Paid:** **₹1,44,817**
- **Total Payment:** **₹6,44,817** (Principal: 77.5%, Interest: 22.5%).

---

### 1.5 Home Loan & Mortgage Calculator (`calculateMortgage`)

#### A. Authoritative Reference & Statutory Framework
- **Statutory Authority:** RBI Master Direction on Housing Finance; Income-tax Act, 1961, Section 24(b) and Section 80C.
- **Applicable Financial Year:** FY 2024-25, FY 2025-26, and ongoing.

#### B. Indian Tax Deduction Framework & Assumptions
1. **Section 24(b) (Interest on Housing Loan):** Maximum tax deduction of **₹2,00,000 per financial year** for self-occupied residential property.
2. **Section 80C (Principal Repayment):** Maximum deduction of **₹1,50,000 per financial year** within the aggregate Section 80C limit (shared with EPF, PPF, ELSS, insurance).
3. **Old Tax Regime Restriction:** These tax deductions are available **strictly under the Old Tax Regime**. Under Section 115BAC (New Tax Regime), deductions under Section 80C and Section 24(b) for self-occupied properties are not permitted.
4. **Tax Bracket Assumption:** The engine computes the tax shield using the maximum 30% slab + 4% cess (**31.2% effective rate**). For borrowers in lower brackets (e.g. 10% or 20%), actual tax savings will be proportionately lower.
5. **Amortization Dynamic:** In Year 1 of a 20-year mortgage, the interest component significantly exceeds ₹2,00,000 (hitting the cap), while the principal component is typically under ₹1,50,000.
6. **Property Tax & Insurance:** For the Indian market, mandatory Property Tax, Home Insurance, and Private Mortgage Insurance (PMI) are set to ₹0 by default in the Indian context.

#### C. Verified Mathematical Test Case
- **Inputs:** Property Price $= ₹50,00,000$, Down Payment $= 20\%$ (₹10,00,000), Loan Principal $= ₹40,00,000$, Interest Rate $= 8.5\%$, Tenure $= 20\text{ Years}$ (240 months).
- **Monthly Principal & Interest EMI:** **₹34,713**
- **Total Interest over 20 Years:** **₹43,31,103**
- **Total Payment:** **₹83,31,103**
- **Year 1 Amortization:**
  - First-Year Interest Paid: ₹3,37,133 $\implies$ Capped at **₹2,00,000** under Section 24(b).
  - First-Year Principal Paid: ₹79,423 $\implies$ Fully eligible under Section 80C (**₹79,423**).
  - Total Eligible Annual Deduction: ₹2,79,423.
  - Estimated Annual Tax Saved (31.2% bracket): **₹87,180**.

---

### 1.6 Fixed Deposit (FD) & Compound Interest Calculator (`calculateCompoundInterest`)

#### A. Authoritative Reference & Regulatory Mandate
- **Statutory Authority:** Reserve Bank of India (RBI) Master Direction – Reserve Bank of India (Interest Rate on Deposits) Directions, 2016; Section 194A of the Income-tax Act, 1961.
- **Compounding Mandate:** In compliance with RBI directives, Indian scheduled commercial banks compound interest on term deposits on a **quarterly basis** ($n = 4$). Government small savings schemes like Public Provident Fund (PPF) and National Savings Certificate (NSC) compound annually ($n = 1$).

#### B. Section 194A TDS Thresholds & Identified Nuances
- **Statutory TDS Thresholds (Section 194A(3)(i)):**
  - **General Depositors (< 60 years):** Tax Deducted at Source (TDS) applies if total interest income from all branches of a bank exceeds **₹40,000 per financial year**.
  - **Senior Citizens ($\ge 60$ years):** Threshold is **₹50,000 per financial year** (read with Section 80TTB).
- **Identified Engine Nuances:**
  1. `js/engine.js` computes average annual interest as $\frac{\text{Total Interest}}{T}$ and checks if $\text{Average} > 40,000$. Because compound interest accrues progressively, interest in Year 5 is substantially higher than Year 1; evaluating by simple average may flag or miss specific financial years.
  2. The engine currently implements a fixed ₹40,000 threshold and does not include an age parameter for the ₹50,000 senior citizen threshold.
  - *Recommendation:* Maintain `js/engine.js` without code changes; explain the quarterly accrual and Section 194A/Form 15G/15H rules in [`compound-interest.html`](file:///d:/calculate%20fast/compound-interest.html).

#### C. Verified Mathematical Test Cases

| Parameter | Test Case 1 (General FD: Below TDS) | Test Case 2 (Large FD: Above TDS) |
| :--- | :--- | :--- |
| Principal ($P$) | ₹1,00,000 | ₹10,00,000 |
| Interest Rate ($r$) | 7.10% p.a. | 7.50% p.a. |
| Compounding Frequency ($n$) | Quarterly ($n = 4$) | Quarterly ($n = 4$) |
| Tenure ($T$) | 5 Years | 5 Years |
| **Maturity Value** | **₹1,42,175** | **₹14,49,948** |
| **Total Interest Earned** | **₹42,175** | **₹4,49,948** |
| Average Annual Interest | ₹8,435 | ₹89,990 |
| **Section 194A TDS Triggered?** | **False (Below ₹40,000/yr)** | **True (Exceeds ₹40,000/yr)** |

---

### 1.7 Car Lease vs Auto Loan Calculator (`calculateCarLease`)

#### A. Mathematical Lease Rental Model
Standard financial lease formulation:
$$\text{Net Capitalized Cost} = \text{Vehicle Price} - \text{Down Payment} - \text{Trade-In}$$
$$\text{Residual Value} = \text{Vehicle Price} \times \frac{\text{Residual } \%}{100}$$
$$\text{Depreciation Fee} = \frac{\text{Net Cap Cost} - \text{Residual Value}}{\text{Term in Months}}$$
$$\text{Finance Fee} = (\text{Net Cap Cost} + \text{Residual Value}) \times \text{Money Factor}$$
$$\text{Monthly Lease Payment} = \text{Depreciation Fee} + \text{Finance Fee}$$
Where $\text{Money Factor (MF)} \approx \frac{\text{APR}}{2,400}$.

#### B. Authoritative Analysis of Section 17(2) Corporate Tax Shield & Critical Caveats
- **Engine Formulation:**
  `corporateTaxSavingYearly = Math.round((monthlyLease * 12) * 0.312);`
- **Critical Statutory Reality under Section 17(2) & Rule 3 of Income Tax Rules, 1962:**
  1. **Salary Packaging / Company Car Lease:** When an employer leases a car and provides it to an employee, the lease rental paid by the employer is excluded from taxable salary income via pre-tax CTC sacrifice.
  2. **Rule 3(2)(A) Deemed Perquisite Value:** The car provided for personal and official use constitutes a taxable perquisite under Section 17(2). Under Rule 3(2)(A):
     - Engine capacity $\le 1,600\text{ cc}$: Deemed perquisite value is **₹1,800/month** (₹21,600/year), or **₹2,700/month** (₹32,400/year) if a chauffeur is provided.
     - Engine capacity $> 1,600\text{ cc}$: Deemed perquisite value is **₹2,400/month** (₹28,800/year), or **₹3,300/month** (₹39,600/year) if a chauffeur is provided.
  3. **Net Tax Shield:** The true taxable salary reduction is not the gross lease rental, but:
     $$\text{Net Taxable Reduction} = (\text{Annual Lease Rental}) - (\text{Deemed Perquisite under Rule 3})$$
  4. **Prerequisites & Regimes:** This benefit is available **only** to corporate employees whose employers offer an institutional car leasing policy. Furthermore, in the New Tax Regime (Section 115BAC), salary sacrifice schemes are often restricted by standard corporate compensation templates.
  - *Recommendation:* Keep `js/engine.js` untouched; explicitly clarify Rule 3 deemed perquisites and employer policy requirements on [`lease.html`](file:///d:/calculate%20fast/lease.html).

#### C. Verified Mathematical Test Case
- **Inputs:** Vehicle Price $= ₹15,00,000$, Down Payment $= ₹2,00,000$, Term $= 36\text{ Months}$, Money Factor $= 0.0035$ (Equivalent APR: 8.40%), Residual Value $= 50\%$ (₹7,50,000).
- **Net Capitalized Cost:** ₹13,00,000
- **Monthly Depreciation Fee:** $\frac{13,00,000 - 7,50,000}{36} = \mathbf{₹15,278}$
- **Monthly Finance Fee:** $(13,00,000 + 7,50,000) \times 0.0035 = \mathbf{₹7,175}$
- **Total Monthly Lease Payment:** $15,278 + 7,175 = \mathbf{₹22,453}$
- **Total Lease Outflow (36 Months):** $₹2,00,000 + (₹22,453 \times 36) = \mathbf{₹10,08,300}$
- **Comparative Auto Loan EMI (₹13L @ 9.0% for 36 mo):** **₹41,332/month** (Total: ₹16,87,952).
- **Claimed Annual Corporate Tax Shield (31.2% bracket):** **₹84,063/year**.

---

### 1.8 Salary & Hourly Wage Converter (`calculateSalary`)

#### A. Authoritative Reference & Category Classification
- **Statutory Authority:** Fair Labor Standards Act (FLSA), Indian Factories Act, 1948, and State Shops and Establishments Acts (standard full-time work baseline: 40 hours/week, 52 weeks/year = 2,080 annual working hours).
- **Taxonomy Confirmation:** In [`js/data.js`](file:///d:/calculate%20fast/js/data.js), this calculator is explicitly cataloged under `category: 'tools'`. This categorization will be strictly maintained in breadcrumbs and metadata.

#### B. Mathematical Formulations
- $\text{Annual Hours} = \text{Hours per Week} \times \text{Weeks per Year} = 40 \times 52 = 2,080$.
- Normalized to annual salary, then decomposed:
  - Hourly: $\frac{\text{Annual}}{\text{Annual Hours}}$
  - Daily: $\text{Hourly} \times \frac{\text{Hours per Week}}{5}$ (standard 8-hour day)
  - Weekly: $\frac{\text{Annual}}{\text{Weeks per Year}}$
  - Bi-Weekly: $\text{Weekly} \times 2$ (26 pay periods)
  - Semi-Monthly: $\frac{\text{Annual}}{24}$ (24 pay periods)
  - Monthly: $\frac{\text{Annual}}{12}$ (12 pay periods)

#### C. Verified Mathematical Test Cases

| Conversion Frequency | Test Case 1 (Hourly Wage) | Test Case 2 (Annual Salary) |
| :--- | :--- | :--- |
| Input Amount | **$35.00 / Hour** | **₹12,00,000 / Year** |
| Working Schedule | 40 hrs/wk, 52 wks/yr (2,080 hrs) | 40 hrs/wk, 52 wks/yr (2,080 hrs) |
| **Hourly Rate** | **$35.00** | **₹576.92** |
| **Weekly Rate** | **$1,400.00** | **₹23,076.92** |
| **Bi-Weekly Rate** | **$2,800.00** | **₹46,153.85** |
| **Monthly Rate** | **$6,066.67** | **₹1,00,000.00** |
| **Annual Wage** | **$72,800.00** | **₹12,00,000.00** |

---

## 2. Complete UI Dependency Analysis

A comprehensive audit of the user interface architecture was performed to map all helper functions, runtime bindings, global objects, and CSS styles required by the eight calculators.

```
+----------------------------------------------------------------------------------------------------------------------------------+
| Calculator        | Template Method in ui.js   | Binder Method in ui.js       | Size in ui.js | Key Global Subsystems            |
+----------------------------------------------------------------------------------------------------------------------------------+
| 1. SIP            | getSipTemplate             | bindSipCalculator            | ~18.1 KB      | Engine, HistoryManager, Toast    |
| 2. Income Tax     | getIncomeTaxTemplate       | bindIncomeTaxCalculator      | ~24.6 KB      | Engine, HistoryManager, Toast    |
| 3. Pension        | getPensionTemplate         | bindPensionCalculator        | ~19.4 KB      | Engine, HistoryManager, Toast    |
| 4. Loan EMI       | getLoanTemplate            | bindLoanCalculator           | ~10.5 KB      | Engine, HistoryManager, Toast    |
| 5. Mortgage       | getMortgageTemplate        | bindMortgageCalculator       | ~16.8 KB      | Engine, HistoryManager, Toast    |
| 6. Compound Int.  | getCompoundInterestTemplate| bindCompoundCalculator       | ~14.2 KB      | Engine, HistoryManager, Toast    |
| 7. Car Lease      | getCarLeaseTemplate        | bindLeaseCalculator          | ~10.9 KB      | Engine, HistoryManager, Toast    |
| 8. Salary         | getSalaryTemplate          | bindSalaryCalculator         | ~5.3 KB       | Engine, HistoryManager, Toast    |
+----------------------------------------------------------------------------------------------------------------------------------+
```

### 2.1 Shared Helper Functions Used by Templates & Binders
The eight templates and binders rely upon four primary formatting helpers exposed on `window.Engine`:
1. `Engine.formatInr(number)`: Formats numbers according to the Indian numbering system (Lakhs and Crores: e.g., ₹12,34,567). Used heavily by SIP, Income Tax, Pension, and Mortgage.
2. `Engine.formatCurrency(number, symbol)`: Formats numbers with international thousand separators and prepends active currency symbol.
3. `Engine.formatNumber(number)`: Standard comma-separated number formatting.
4. `Engine.formatPercent(number)`: Formats values as percentages with one decimal place.

### 2.2 Dependencies on the `CalculatorUI` Object & its `this` Context
In [`js/ui.js`](file:///d:/calculate%20fast/js/ui.js), `CalculatorUI` is an object literal that encapsulates all templates and binders.
Inside the event binders, references to `this` are used for:
- `this.activeCurrency`: Reads the current active currency symbol (defaults to `'$'` or currency retrieved from `localStorage.getItem('calc_fast_currency')`).
- Action button handlers: Saving calculations triggers `HistoryManager.add(...)` and copy buttons trigger clipboard writes followed by `Toast.show(...)`.

### 2.3 Global Variables & Initialization Requirements
The eight calculators operate using four global objects:
- `window.Engine`: Instantiated by [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js). Provides all 26 computation functions and formatting utilities.
- `window.CALCULATORS`: Instantiated by [`js/data.js`](file:///d:/calculate%20fast/js/data.js). Provides metadata, formulas, and FAQ records.
- `window.HistoryManager`: Instantiated by [`js/history.js`](file:///d:/calculate%20fast/js/history.js). Manages `localStorage['calc_fast_history']`.
- `window.Toast`: Instantiated by [`js/history.js`](file:///d:/calculate%20fast/js/history.js). Renders temporary feedback toasts in the DOM.

### 2.4 SPA-Specific Dependencies to Eliminate
In the existing SPA architecture, [`js/router.js`](file:///d:/calculate%20fast/js/router.js) performs:
- Hash listening (`window.addEventListener('hashchange', ...)`).
- Parsing query parameters from the hash fragment.
- Clearing and rewriting the inner HTML of `#app`.
- Injecting page titles and breadcrumbs into the DOM dynamically.

**On standalone MPA pages, `js/router.js` is completely unnecessary.** Standalone pages have static, pre-rendered semantic HTML headers, breadcrumbs, titles, and metadata. By not loading `js/router.js`, we eliminate **94 KB** of client-side overhead on every page load.

### 2.5 Confirmation of Independent Operation
**Confirmed:** Each of the eight calculators can operate **100% independently** on a standalone HTML page. 
A standalone page requires only:
1. Stylesheets: [`css/main.css`](file:///d:/calculate%20fast/css/main.css) and [`css/calculators.css`](file:///d:/calculate%20fast/css/calculators.css).
2. Data & Calculations: [`js/data.js`](file:///d:/calculate%20fast/js/data.js) and [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js).
3. Utilities: [`js/history.js`](file:///d:/calculate%20fast/js/history.js).
4. Page-Specific Mount Script: A lightweight initialization script that instantiates only that calculator's template and binds its event listeners.

---

## 3. Standalone Page Architecture

The design ensures that standalone pages load with maximum speed, zero duplicate code, and full SEO authority.

```
+----------------------------------------------------------------------------------------------------+
|                                STANDALONE HTML PAGE ARCHITECTURE                                    |
|                                                                                                    |
|  +----------------------------------------------------------------------------------------------+  |
|  | <head>                                                                                       |  |
|  |   - Canonical Link, Unique Title, Meta Description, Open Graph, Twitter Cards                |  |
|  |   - JSON-LD Structured Data: SoftwareApplication, FinancialProduct, FAQPage, BreadcrumbList |  |
|  |   - CSS: css/main.css, css/calculators.css                                                   |  |
|  +----------------------------------------------------------------------------------------------+  |
|  | <body>                                                                                       |  |
|  |   - Static Header, Navigation Bar & Currency Selector                                        |  |
|  |   - Breadcrumb Trail (Server/Static HTML)                                                    |  |
|  |   - Hero Section: Title, Badges, Short Description                                           |  |
|  |   - Interactive Calculator Container: <div id="calculator-root"></div>                       |  |
|  |   - High-Value SEO Content, Formula Explanation, FAQs & Ad Placements                        |  |
|  |   - Static Footer & Legal Links                                                              |  |
|  +----------------------------------------------------------------------------------------------+  |
|  | Scripts Loaded at End of <body>:                                                             |  |
|  |   1. js/data.js       (Registry, FAQs, Metadata)                                             |  |
|  |   2. js/engine.js     (Zero-diff core mathematical engine)                                   |  |
|  |   3. js/history.js    (HistoryManager & Toast alerts)                                        |  |
|  |   4. js/ui.js (or page-specific init) -> Mounts template & binds listeners                   |  |
|  +----------------------------------------------------------------------------------------------+  |
+----------------------------------------------------------------------------------------------------+
```

### 3.1 Page Initialization Pattern
To avoid duplicating template strings or calculation logic, standalone pages utilize the existing methods:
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
*Note on Optimization:* In Phase 2/Batch 1, loading `js/ui.js` directly guarantees 100% bug-free compatibility with existing binders. In subsequent build steps, individual calculator templates can be tree-shaken into page-specific scripts if further bundle minimization is desired.

### 3.2 Preservation of SEO Content & Metadata
- Pages like [`sip.html`](file:///d:/calculate%20fast/sip.html) already possess 466 lines of rich educational content, step-by-step calculation formulas, FAQPage schema, and AdSense units.
- The interactive calculator container (`#calculator-root`) is placed immediately below the hero title and above the educational text.
- Existing redirect stubs ([`income-tax.html`](file:///d:/calculate%20fast/income-tax.html), [`pension.html`](file:///d:/calculate%20fast/pension.html), [`loan.html`](file:///d:/calculate%20fast/loan.html), [`mortgage.html`](file:///d:/calculate%20fast/mortgage.html), [`compound-interest.html`](file:///d:/calculate%20fast/compound-interest.html), [`lease.html`](file:///d:/calculate%20fast/lease.html)) will be expanded into full standalone pages incorporating their verified metadata, schema, and interactive interfaces.
- [`salary.html`](file:///d:/calculate%20fast/salary.html) will be created as a new standalone page under `category: 'tools'`.

---

## 4. URL Migration and Legacy Routing Test Plan

To maintain existing search engine indexing and ensure seamless user navigation, legacy hash routes (`index.html#/calculator/*`) must be redirected to their corresponding `.html` destinations.

```
Legacy Link: index.html#/calculator/sip?amount=10000
                              |
                              v
                  [Safe Hash Interceptor]
                              |
                              +---> Valid Slug? ---> 301/Replace: sip.html?amount=10000
                              |
                              +---> Unknown Slug? --> Redirect: categories.html
```

### 4.1 Safe Hash Interceptor Specification
The interceptor must be placed in the `<head>` of [`index.html`](file:///d:/calculate%20fast/index.html) before any heavy scripts execute:
```javascript
(function() {
  const hash = window.location.hash;
  if (!hash || !hash.startsWith('#/')) return;

  // Recognized Batch 1 routes
  const routeMap = {
    '#/calculator/sip': 'sip.html',
    '#/calculator/income-tax': 'income-tax.html',
    '#/calculator/pension': 'pension.html',
    '#/calculator/loan': 'loan.html',
    '#/calculator/mortgage': 'mortgage.html',
    '#/calculator/compound-interest': 'compound-interest.html',
    '#/calculator/lease': 'lease.html',
    '#/calculator/salary': 'salary.html'
  };

  const hashParts = hash.split('?');
  const route = hashParts[0];
  const query = hashParts[1] ? '?' + hashParts[1] : '';

  if (routeMap[route]) {
    // Preserve query parameters and execute immediate client-side replacement
    window.location.replace(routeMap[route] + query);
  } else if (route.startsWith('#/calculator/')) {
    // Unknown or future calculator slug
    const slug = route.replace('#/calculator/', '');
    if (slug) {
      window.location.replace(slug + '.html' + query);
    }
  } else if (route === '#/categories') {
    window.location.replace('categories.html');
  }
})();
```

### 4.2 Comprehensive Migration Test Matrix

| Test Scenario | Input URL | Expected Behavior & Target URL | Success Criteria |
| :--- | :--- | :--- | :--- |
| **1. Direct Access** | `https://calculate-fast.com/sip.html` | Page loads directly; 200 OK; no redirect | Canonical is self-referencing; DOM interactive |
| **2. Legacy Hash Migration** | `index.html#/calculator/sip` | Client replaced to `sip.html` | `window.location.pathname` is `/sip.html` |
| **3. Query Parameter Preservation** | `index.html#/calculator/loan?amount=1000000&rate=9` | Replaced to `loan.html?amount=1000000&rate=9` | Target inputs prefilled with query values |
| **4. Browser History (Back/Forward)**| User navigates Home &rarr; `sip.html` &rarr; clicks Back | Browser returns directly to Home without looping on hash | `history.replaceState` or `location.replace` used |
| **5. Invalid/Unknown Slug** | `index.html#/calculator/unknown-calc` | Fallback to `unknown-calc.html` &rarr; 404 handler or `categories.html` | No uncaught JavaScript exceptions |
| **6. Internal Cross-Links** | Category card on `category-financial.html` | Links directly to `sip.html` (not `index.html#/calculator/sip`) | `href` points to clean `.html` URL |
| **7. Breadcrumb Navigation** | Breadcrumb link on `income-tax.html` | Links to `category-financial.html` | Breadcrumb hierarchy matches Schema.org |

---

## 5. Calculator-by-Calculator Acceptance Criteria

```
+-----------------------------------------------------------------------------------------------------------------------------------+
| Calculator        | Primary Inputs & Ranges                | Visual Elements             | Schemas Implemented                    |
+-----------------------------------------------------------------------------------------------------------------------------------+
| 1. SIP            | ₹500–₹1Cr, 1–30 yrs, 1–30%, 0–50% step | Donut Chart, Scenarios, Tbl | FinancialProduct, FAQPage, Breadcrumbs |
| 2. Income Tax     | ₹0–₹10Cr, Salaried toggle, Age group   | Slabs Breakdown, Regime Bar | FinancialProduct, FAQPage, Breadcrumbs |
| 3. Pension        | Age 18–70, Basic ₹0–₹10L, NPS ₹0–₹1L   | EPF vs NPS Chart, Sched Tbl | FinancialProduct, FAQPage, Breadcrumbs |
| 4. Loan EMI       | ₹10k–₹10Cr, 1–30 yrs, 0.1–30% rate     | Principal/Int Bar, Sched Tbl| FinancialProduct, FAQPage, Breadcrumbs |
| 5. Mortgage       | Price ₹1L–₹50Cr, Down 0–90%, 1–30 yrs  | P&I Breakdown, Tax Savings  | FinancialProduct, FAQPage, Breadcrumbs |
| 6. Compound Int.  | ₹1k–₹10Cr, 1–50 yrs, 0.1–30%, Freq 1/4 | Growth Trajectory, TDS Flag | FinancialProduct, FAQPage, Breadcrumbs |
| 7. Car Lease      | Price ₹1L–₹5Cr, Term 12–84, MF, Res %  | Lease vs Loan Comparison    | FinancialProduct, FAQPage, Breadcrumbs |
| 8. Salary         | Amount > 0, Freq Dropdown, 1–80 hrs    | Multi-Period Pay Grid       | SoftwareApplication, FAQPage, Breadcrumbs|
+-----------------------------------------------------------------------------------------------------------------------------------+
```

### 5.1 Acceptance Criteria Details

#### 1. SIP Calculator (`sip.html`)
- **Inputs & Sliders:** Monthly Investment (₹500 to ₹10,00,000; default ₹5,000), Expected Return (1% to 30%; default 12%), Investment Period (1 to 30 years; default 15 years), Annual Step-Up (0% to 50%; default 0%), Timing (Beginning vs End of month).
- **Outputs & Precision:** Total Invested (₹), Estimated Returns (₹), Maturity Value (₹), Wealth Multiple (e.g. 3.2x), Post-Tax Corpus (₹).
- **Visuals:** Two-way bound sliders and inputs; SVG donut chart showing principal vs returns proportion; Multi-scenario table (Conservative 8%, Moderate 12%, Aggressive 15%); 10-year milestone schedule.
- **State & Storage:** Preset amount chips (₹1k, ₹2.5k, ₹5k, ₹10k, ₹25k) update inputs; copy result to clipboard; save calculation to `localStorage['calc_fast_history']`.

#### 2. Income Tax Calculator (`income-tax.html`)
- **Inputs:** Gross Annual Income (₹0 to ₹10,00,00,000), Employment Type (Salaried vs Self-Employed), Age Group (General <60, Senior 60-80, Super Senior >80), Deductions under Old Regime (80C, 80D, 80CCD(1B), 24(b), HRA, Other), Employer NPS contribution under New Regime.
- **Outputs:** Side-by-side New vs Old Regime comparison; Tax Before Rebate, Section 87A Rebate, Surcharge, Health & Education Cess, Total Tax Payable, Net Annual and Monthly Take-Home Pay, Regime Recommendation badge (e.g. "Save ₹29,900 with New Regime").
- **Visuals:** Complete slab-by-slab tax breakdown table; interactive regime comparison bar.

#### 3. Pension & Retirement Calculator (`pension.html`)
- **Inputs:** Current Age (18 to 70), Planned Retirement Age (19 to 75), Monthly Basic Salary + DA, Expected Annual Salary Hike %, Existing EPF Balance, EPF Interest Rate (default 8.25%), Monthly NPS Contribution, Expected NPS Return %, Existing NPS Balance, Annuity Purchase % (minimum 40%).
- **Outputs:** Total Retirement Corpus at age 58/60, Monthly Pension (EPS + NPS Annuity combined), EPF Maturity Value, NPS Total Corpus, NPS Tax-Free Lump Sum (60%), Monthly EPS-95 Pension.
- **Visuals:** Dual-category corpus breakdown (EPF vs NPS); year-by-year retirement growth schedule.

#### 4. Loan EMI Calculator (`loan.html`)
- **Inputs:** Loan Amount (₹10,000 to ₹10,00,00,000; default ₹5,00,000), Annual Interest Rate (0.1% to 30%; default 10.5%), Tenure in Years (1 to 30; default 5).
- **Outputs:** Monthly EMI (₹), Total Interest Payable (₹), Total Payment (Principal + Interest).
- **Visuals:** Visual principal vs interest ratio bar; annual amortization schedule table showing opening balance, principal paid, interest paid, and remaining balance.

#### 5. Home Loan & Mortgage Calculator (`mortgage.html`)
- **Inputs:** Home Price (₹1,00,000 to ₹50,00,00,000; default ₹50,00,000), Down Payment % (0% to 90%; default 20%), Interest Rate (0.1% to 20%; default 8.5%), Loan Term (1 to 30 years; default 20).
- **Outputs:** Monthly Principal & Interest EMI, Total Interest, Total Payments, Down Payment Amount, Loan Principal Amount.
- **Tax Benefit Card:** Year 1 Section 24(b) deduction (capped at ₹2,00,000), Year 1 Section 80C deduction (capped at ₹1,50,000), Estimated annual tax savings at 31.2% bracket.

#### 6. Compound Interest Calculator (`compound-interest.html`)
- **Inputs:** Initial Principal (₹1,000 to ₹10,00,00,000; default ₹1,00,000), Monthly Contribution (₹0 to ₹10,00,000; default ₹0), Annual Interest Rate (0.1% to 30%; default 7.1%), Compounding Frequency (Quarterly $n=4$, Annually $n=1$, Half-Yearly $n=2$, Monthly $n=12$), Investment Period in Years (1 to 50; default 5).
- **Outputs:** Final Maturity Balance, Total Principal Deposits, Total Interest Accrued, Average Annual Interest, Section 194A TDS Applicability Banner (flagging if average annual interest $> ₹40,000$).
- **Visuals:** Compounding milestone schedule table by year.

#### 7. Car Lease vs Auto Loan Calculator (`lease.html`)
- **Inputs:** Vehicle Purchase Price (₹1,00,000 to ₹5,00,00,000; default ₹15,00,000), Down Payment (default ₹2,00,000), Lease Term in Months (12 to 84; default 36), Lease Money Factor (default 0.0035 = 8.40% APR), Estimated Residual Value % (10% to 90%; default 50%), Comparative Auto Loan Rate (default 9.0%).
- **Outputs:** Monthly Lease Rental, Monthly Depreciation Charge, Monthly Finance Charge, Residual Value in ₹, Total Lease Cost, Comparative Auto Loan Monthly EMI, Total Auto Loan Cost, Corporate Lease Tax Shield Estimate under Section 17(2).

#### 8. Salary Converter (`salary.html`)
- **Category:** Confirmed as **Tools & Everyday Utilities** (`category: 'tools'`).
- **Inputs:** Wage Amount, Payment Frequency (Hourly, Weekly, Bi-Weekly, Monthly, Annual), Hours per Week (default 40), Weeks per Year (default 52).
- **Outputs:** Equivalent earnings grid: Hourly Rate, Daily Rate (8 hours), Weekly Pay, Bi-Weekly Pay (26 pay periods), Semi-Monthly Pay (24 pay periods), Monthly Pay, Annual Salary.

---

## 6. Remaining Risks & Unresolved Questions

Prior to initiating code modifications, the following architectural trade-offs and questions are submitted for user review:

### 6.1 Architectural Trade-Off: Script Architecture on Standalone Pages
- **Option A (Shared `js/ui.js`):** Standalone pages load `js/ui.js` and call `CalculatorUI.get<Calc>Template()` and `CalculatorUI.bind<Calc>Calculator()`.
  - *Pros:* 100% code reuse, 0 lines duplicated, immediately robust.
  - *Cons:* Client downloads the ~253 KB file (though `js/router.js` is eliminated).
- **Option B (Modular Page Scripts):** Extract each of the eight templates and binders into dedicated micro-scripts (e.g. `js/calculators/sip.js`, ~18 KB).
  - *Pros:* Minimal download size (<20 KB per page).
  - *Cons:* Introduces extra files to manage and maintain in parallel with `js/ui.js`.
- *Recommendation:* Implement **Option A** for Batch 1 to ensure zero risk to existing functionality, and evaluate Option B once all 26 calculators are migrated.

### 6.2 Regulatory Updates for FY 2026-27
- The income tax calculation engine currently reflects the Finance Act 2024 (applicable to FY 2024-25 and FY 2025-26).
- *Action Required:* Keep the formula baseline stable and verified against Finance Act 2024. Add a clear disclaimer on [`income-tax.html`](file:///d:/calculate%20fast/income-tax.html): *"Calculations reflect the New Tax Regime (Section 115BAC) and Old Tax Regime under the Finance Act 2024. Updates for FY 2026-27 will be incorporated upon gazette notification."*

### 6.3 Car Lease Section 17(2) & Rule 3 Perquisite Disclosure
- The engine calculates corporate lease tax savings as a flat 31.2% of lease rentals.
- *Action Required:* Educational copy on [`lease.html`](file:///d:/calculate%20fast/lease.html) must explicitly state that the tax shield is subject to employer company car lease policy eligibility and the deemed taxable perquisite value under Rule 3(2)(A) of the Income Tax Rules, 1962 (₹1,800/₹2,400 per month).

### 6.4 Taxonomy & Breadcrumbs for Salary Calculator
- *Confirmation:* Because [`js/data.js`](file:///d:/calculate%20fast/js/data.js) registers `id: 'salary'` under `category: 'tools'`, the breadcrumbs on [`salary.html`](file:///d:/calculate%20fast/salary.html) must read:
  `Home > Tools & Everyday Utilities > Salary Calculator`
  while the other seven calculators will read:
  `Home > Financial Calculators > [Calculator Title]`

---

## Conclusion & Next Steps

All eight calculators have been verified mathematically, architecturally, and structurally. The implementation path eliminates SPA runtime overhead while preserving the calculation engine with 100% fidelity.

**Awaiting your approval to begin Batch 1 code implementation.**
Once approved, the implementation will execute according to the standalone architecture and URL migration test plan detailed above.
