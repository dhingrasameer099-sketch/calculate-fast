# Indian Pension System — Statutory Research & Regulatory Framework Report

**Project:** Calculate Fast  
**Calculator:** Indian Pension & Retirement Calculator (`pension.html`)  
**Target Market:** India  
**Applicable Legal Frameworks:**
1. Employees' Provident Funds & Miscellaneous Provisions Act, 1952 (EPF & MP Act)
2. Employees' Pension Scheme, 1995 (EPS-95)
3. Pension Fund Regulatory and Development Authority Act, 2013 (PFRDA Act)
4. Income-tax Act, 1961 (and Income-tax Act, 2025 transition provisions)
**Date:** 23 November 2026  

---

## 1. Statutory Architecture Overview

India's retirement landscape is structured around three primary retirement security mechanisms:
1. **Pillar 1: Employees' Provident Fund (EPF)** — Compulsory defined-contribution savings scheme for formal organized-sector employees.
2. **Pillar 2: Employees' Pension Scheme, 1995 (EPS-95)** — Statutory defined-benefit pension scheme administered by the EPFO.
3. **Pillar 3: National Pension System (NPS)** — Voluntary and government-linked market-based defined-contribution scheme regulated by PFRDA.

The table below summarizes the statutory attributes of each pillar:

| Parameter | Pillar 1: EPF | Pillar 2: EPS-95 | Pillar 3: NPS Tier 1 |
|---|---|---|---|
| **Governing Authority** | EPFO / Ministry of Labour & Employment | EPFO / Ministry of Labour & Employment | PFRDA / Ministry of Finance |
| **Applicable Statute** | EPF & MP Act, 1952 | EPS-95 Statutory Scheme | PFRDA Act, 2013 & Exit Regs, 2015 |
| **Scheme Type** | Defined Contribution (Guaranteed Return) | Defined Benefit (Statutory Formula) | Defined Contribution (Market-Linked) |
| **Employee Contribution** | 12% of Basic + DA | Nil (Funded from employer contribution) | Voluntary / Min ₹500 per contribution |
| **Employer Contribution** | 3.67% of Basic + DA (+ balance over ₹1,250) | 8.33% of Basic + DA (capped at ₹1,250/mo) | Up to 10% (corporate) / 14% (Govt) |
| **Declared Return / Yield** | 8.25% p.a. (FY 2023-24 & 2024-25) | N/A (Statutory formula payout) | Market-linked NAV (Equity/Corp/Govt bonds) |
| **Retirement Age** | 58 Years | 58 Years (Normal superannuation) | 60 Years (Superannuation) |
| **Payout Structure** | 100% Lump Sum Accumulation | Lifelong Monthly Pension | Min 40% Annuity + Up to 60% Lump Sum |
| **Small Corpus Exemption** | N/A (Full withdrawal permitted) | Service < 10 yrs: Scheme Certificate / Form 10C | Corpus $\le ₹5,00,000$: 100% Lump Sum allowed |
| **Tax Status at Exit** | EEE (Exempt-Exempt-Exempt) under Sec 10(11) | Taxable at applicable slab rates as salary | 60% Lump Sum 100% Tax-Free under Sec 10(12A) |
| **Annuity Payout Taxation** | N/A | Taxable at personal income tax slab rates | Taxable at personal income tax slab rates |

---

## 2. Pillar 1: Employees' Provident Fund (EPF)

### 2.1 Contribution Mechanics
Under Section 6 of the EPF & MP Act, 1952:
- The employee contributes **12%** of basic wages, dearness allowance (DA), and retaining allowance (if any).
- The employer contributes an equal **12%**, which is split into:
  - **8.33%** toward the Employees' Pension Scheme (EPS-95), capped at the statutory wage limit of ₹15,000 per month (i.e. $\min(8.33\% \times \text{Salary}, ₹1,250/\text{month})$).
  - The remaining **3.67%** plus any employer contribution exceeding ₹1,250 per month goes directly into the employee's EPF account.
  - Employer also pays EDLI (0.50%) and administrative charges (0.50%).

### 2.2 Annual Interest Compounding
- The interest rate is decided annually by the Central Board of Trustees (CBT) of the EPFO and notified by the Ministry of Finance.
- Historical rates:
  - FY 2021-22: 8.10%
  - FY 2022-23: 8.15%
  - FY 2023-24: 8.25%
  - FY 2024-25: 8.25% (Notified)
- Interest calculation: Interest is calculated monthly on the running balance and credited at the end of the financial year.

### 2.3 Tax Treatment
- **Section 10(11) & 10(12)**: EPF accumulations withdrawn after 5 or more years of continuous service are entirely exempt from income tax.
- **Finance Act, 2021 Amendment**: Interest earned on employee contributions exceeding **₹2,50,000 per financial year** (or ₹5,00,000 if there is no employer contribution) is subject to taxation under Section 10(11)/10(12) proviso and tracked in a non-taxable / taxable second ledger.

---

## 3. Pillar 2: Employees' Pension Scheme, 1995 (EPS-95)

### 3.1 Eligibility Criteria
1. Member of EPFO having contributed to EPS.
2. Minimum **10 years of eligible contributory service**.
3. Reaching age 58 for normal superannuation (or age 50 for reduced early pension).

### 3.2 Statutory Pension Formula
Under Paragraph 12 of EPS-95:
$$\text{Monthly Pension} = \frac{\text{Pensionable Salary} \times \text{Pensionable Service}}{70}$$

Where:
- **Pensionable Salary**: Average monthly basic pay + DA drawn during the contributory period of service in the span of **60 months** preceding the date of exit.
- **Statutory Wage Cap**: Capped at **₹15,000 per month** (notified on 1 September 2014; previously ₹6,500).
- **Pensionable Service**: Total number of completed contributory years. Capped at 35 years maximum.
- **Two-Year Weightage / Bonus**: Under Paragraph 10(2), if a member completes **20 or more years of eligible service** AND retires upon or after reaching the age of **58 years**, a weightage of **2 bonus years** is added to their pensionable service (up to a maximum aggregate service of 35 years).

### 3.3 Maximum Statutory Pension Under Standard Cap
Under the standard ₹15,000 wage ceiling with maximum 35 years of service (33 years + 2 years bonus):
$$\text{Max Pension} = \frac{₹15,000 \times 35}{70} = ₹7,500 \text{ per month}$$

### 3.4 Early and Deferred Pension Rules
- **Early Pension (Ages 50 to 57)**: A member with at least 10 years of service can draw early pension from age 50. The pension is reduced by **4% for every year** by which the pension commencement age falls short of 58 years (e.g., at age 50, reduction is $(58 - 50) \times 4\% = 32\%$; at age 55, reduction is $(58 - 55) \times 4\% = 12\%$). Furthermore, because the employee did not retire upon or after age 58, the 2-year service bonus does not apply.
- **Deferred Pension (Ages 59 to 60)**: A member can defer pension commencement up to age 60. The monthly payout increases by **4% for each completed year** of deferment beyond age 58 (e.g. +4% at 59, +8% at 60).
- **Minimum Floor**: The Government has mandated a minimum pension floor of **₹1,000 per month** under EPS-95.

### 3.5 Ineligible Service (< 10 Years)
- If a member has less than 10 years of contributory service, they are **ineligible for a lifelong monthly pension**.
- The member can either:
  1. Obtain an EPFO **Scheme Certificate** to accumulate service across future employments.
  2. Withdraw the accumulated EPS amount via **Form 10C** withdrawal benefit.

---

## 4. Pillar 3: National Pension System (NPS Tier 1)

### 4.1 Contribution & Compounding
- Defined-contribution, market-linked pension system regulated by the PFRDA.
- Subscriber contributions are invested across Asset Classes:
  - **Equity (E)**: Up to 75% equity exposure.
  - **Corporate Debt (C)**.
  - **Government Securities (G)**.
  - **Alternative Assets (A)**: Up to 5%.
- Historic average returns range between 9% and 12% p.a. depending on asset allocation.

### 4.2 PFRDA Exit Regulations (Normal Superannuation at Age 60)
Under PFRDA (Exits and Withdrawals under the National Pension System) Regulations, 2015 (as amended):
1. **Mandatory Annuity Purchase**: A minimum of **40%** of the accumulated corpus must be utilized to purchase an immediate annuity from a PFRDA-registered Annuity Service Provider (ASP) (such as LIC, SBI Life, HDFC Life, ICICI Pru Life).
2. **Tax-Free Lump Sum**: Up to **60%** of the accumulated corpus may be withdrawn as a lump sum.
3. **Small Corpus Exemption (₹5 Lakh Rule)**: If the total accumulated corpus in the subscriber's PRAN is **₹5,00,000 or less** on the date of superannuation, the subscriber is permitted to withdraw **100% of the corpus as a lump sum** without any mandatory annuity purchase.

### 4.3 Premature Exit Before Age 60
If a subscriber exits voluntarily before age 60 (having completed at least 5 years):
1. Minimum **80%** must be utilized for annuity purchase.
2. Only up to **20%** can be taken as a lump sum.
3. If accumulated corpus is **₹2,50,000 or less**, 100% lump-sum withdrawal is permitted.

### 4.4 Taxation of NPS
- **Lump Sum**: 60% lump-sum withdrawal is **100% tax-free** under Section 10(12A) of the Income-tax Act.
- **Annuity Purchase**: The 40% (or more) amount used to purchase an annuity is completely exempt from tax at the time of purchase.
- **Monthly Annuity Payouts**: Monthly pension received from the insurance annuity provider is considered income from salary / other sources and **taxed at the subscriber's applicable slab rate**.

---

## 5. Implementation Compliance in `pension.html`

The standalone calculator `pension.html` strictly implements these statutory rules:
1. **EPF Engine**: Uses declared 8.25% interest, applies employer 12% split (3.67% EPF + ₹1,250 EPS cap), and generates key milestone balances.
2. **EPS-95 Controller**: Strictly enforces the $(Salary \times Service) / 70$ formula, ₹15,000 wage cap, 2-year bonus for $\ge 20$ years service at age 58, 4%/yr early retirement reduction, 4%/yr deferred increase, and ₹1,000 minimum floor.
3. **NPS Controller**: Enforces minimum 40% annuity allocation, 60% tax-free lump sum, and discloses the ₹5 Lakh small-corpus exemption.
4. **Currency Denomination**: Strictly preserved in Indian Rupees (₹ INR).
