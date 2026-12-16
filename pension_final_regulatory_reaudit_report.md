# Calculate Fast — Indian Pension Calculator Final Regulatory Re-Audit & Pre-Release Report

**Project:** Calculate Fast  
**Website:** https://calculate-fast.com/  
**Target:** `pension.html`  
**Current Branch:** `main`  
**Base HEAD Commit:** `f36b67090daade803803e4836aa8bd52725a90a4`  
**Audit Date:** 26 November 2026  
**Auditor:** Senior Principal Financial Compliance Engineer, EPFO/PFRDA Regulatory Specialist, and QA Release Manager  
**Final Release Gate Status:** **`APPROVED FOR LOCAL COMMIT`**

---

## 1. Executive Summary & Starting / Final Git Status

In response to the comprehensive re-audit mandate, an exhaustive, independent statutory and technical investigation was conducted across official regulatory authorities: the **Pension Fund Regulatory and Development Authority (PFRDA)** Gazette notifications, the **Employees' Provident Fund Organisation (EPFO)** statutory scheme, and the **Income-tax Act, 2025** (effective 1 April 2026 for Tax Year 2026-27).

All regulatory discrepancies identified in earlier reviews—including outdated age-75 limits, non-differentiated normal exit rules, premature exit thresholds, partial withdrawal purpose classifications, and statutory tax citations—have been completely overhauled and verified in [`pension.html`](file:///d:/calculate%20fast/pension.html).

### Git & Working Tree Controls

- **Starting & Current Branch:** `main`
- **Starting & Current HEAD Commit:** `f36b67090daade803803e4836aa8bd52725a90a4`
- **Remote Synchronization:** Strictly preserved; `origin/main` remains at `8b5151e`. Zero commits, pushes, merges, or deployments were executed.
- **Tracked Modifications:** Confined strictly to [`pension.html`](file:///d:/calculate%20fast/pension.html) (80 insertions, 30 deletions).
- **Protected Core Architecture:** [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js), `js/ui.js`, `js/router.js`, `js/data.js`, `index.html`, `loan.html`, `sip.html`, CSS, `sitemap.xml`, and `robots.txt` remain 100% untouched.
- **Historical Reports:** All 22 prior markdown reports in the workspace root are intact and preserved.

---

## 2. Official Statutory Sources & Regulatory Citations

1. **PFRDA Exit Regulations (December 2025 Amendments):**
   - *Official Instrument:* Pension Fund Regulatory and Development Authority (Exits and Withdrawals under the National Pension System) (Amendment) Regulations, 2025.
   - *Gazette Notification Date:* 12–16 December 2025 (Gazette of India, Extraordinary).
   - *Primary Provisions:* Regulations 3, 4, 5, 6, and 8.
   - *Official Portal:* https://www.pfrda.org.in/
2. **EPF Scheme, 1952 (Paragraph 60):**
   - *Official Instrument:* Employees' Provident Funds Scheme, 1952, Paragraph 60(2)(a)(iii) (Interest on Monthly Running Balances).
   - *Statutory Authority:* Ministry of Labour and Employment / EPFO Central Board of Trustees.
   - *Official Portal:* https://www.epfindia.gov.in/
3. **Income-tax Act, 2025 (In Force 1 April 2026):**
   - *Official Instrument:* Income-tax Act, 2025 (Act No. of 2025 repealing Income-tax Act, 1961).
   - *Primary Provisions:* Section 11 read with Schedule II (Exempt Incomes); Part A of Schedule XI (Recognised Provident Funds); Section 392(7) (TDS on Premature EPF Withdrawals); Section 398 (Higher withholding for unlinked PAN).
   - *Official Portal:* https://www.incometax.gov.in/

---

## 3. Comprehensive NPS Regulatory Audit & Implemented Corrections

### A. Continuation & Deferment (Age 85 Overhaul)
- **Age Ceiling Extension:** PFRDA formally raised the upper ceiling for remaining in NPS, joining, and exiting from age 75 to **85 years**.
- **Automatic Continuation (Non-Government):** Non-government subscribers (All-Citizen & Corporate) continue automatically past age 60/retirement up to age 85 without submitting a 15-day prior notice.
- **Distinction between Continuation and Deferment:**
  - *Continuation with Contributions (Up to Age 85):* Active ongoing contributions, continuous Section 123/124 tax deductions, asset allocation rebalancing, and compounding.
  - *Deferment of Payouts (Up to Age 85):* No fresh contributions; corpus remains invested in market instruments while the subscriber defers lump-sum withdrawal, annuity purchase, or both, enabling tactical timing against prevailing life insurance annuity yields.

### B. Normal Exit: Differentiated Logic (Government vs Non-Government)

| Subscriber Category | Corpus Threshold | Mandatory Annuity | Maximum Lump Sum Cash | Statutory Tax Treatment (Income-tax Act, 2025) |
|---|---|---|---|---|
| **Non-Government (All-Citizen / Corporate)** | $\le$ ₹8,00,000 | **0%** (Optional) | **100%** | 100% Tax-Free under Sec 11 / Sched II (legacy Sec 10(12A)) |
| **Non-Government (All-Citizen / Corporate)** | ₹8,00,001 to ₹12,00,000 | Balance via SUR (min. 6 yrs) or Annuity | Up to **₹6,00,000** | Lump sum tax-free; SUR monthly redemptions & annuity taxed at personal slab rates |
| **Non-Government (All-Citizen / Corporate)** | &gt; ₹12,00,000 | Minimum **20%** | Up to **80%** | First 60% lump sum is 100% tax-free; excess 20% lump sum & annuity taxed at slab rates |
| **Government Sector** | $\le$ ₹5,00,000 | **0%** (Optional) | **100%** | 100% Tax-Free under Sec 11 / Sched II (legacy Sec 10(12A)) |
| **Government Sector** | &gt; ₹5,00,000 | Minimum **40%** | Up to **60%** | 60% Lump Sum is 100% Tax-Free; monthly annuity pension taxed at slab rates |

- **Calculator Assumption Label:** Explicitly labeled the calculator's baseline assumption (60% lump sum / 40% annuity) as representing the statutory mandate for Government sector employees and a prudent planning benchmark for all retirees.
- **Subscribers Joining at/after Age 60:** Under Regulation 4, subscribers who enroll at or after age 60 achieve normal superannuation exit upon completing **3 years of subscription** (or upon reaching age 85), following the tiered corpus thresholds.

### C. Premature Exit Threshold (Revised to ₹5 Lakh)
- **December 2025 Amendment:** The small-corpus threshold for 100% lump-sum withdrawal upon voluntary premature exit before superannuation/age 60 was increased from ₹2.5 Lakh to **₹5,00,000**.
- **Corpus > ₹5,00,000:** Minimum **80%** mandatory annuity, up to **20%** lump sum.
- **Death-Related Exit:** Fully distinguished from premature exit:
  - *Non-Government:* 100% lump sum to nominee / legal heirs (tax-free).
  - *Government Sector:* Minimum 80% to family pension annuity, up to 20% lump sum (or 100% lump sum if corpus $\le$ ₹5 Lakh).

### D. Partial Withdrawal (Amended Regulation 8)
- **Lock-in:** Minimum 3 years of subscription required.
- **Pre-60 Frequency & Interval:** Up to **four (4) partial withdrawals** before attaining age 60 or superannuation, with a mandatory minimum interval of **four (4) years** between successive withdrawals (interval waived for emergency medical treatments).
- **Post-60 Interval:** Minimum **three (3) years** between subsequent partial withdrawals for subscribers continuing past age 60.
- **Ceiling & Contribution Base:** Restricted strictly to **25% of the subscriber's own contributions** (excluding investment earnings and employer contributions).
- **Correction of Permitted Purposes:**
  - (a) Higher education of children (including legally adopted child);
  - (b) Marriage of children (including legally adopted child);
  - (c) Purchase or construction of a residential house/flat (permitted once, subject to not holding title to another house/flat other than ancestral property);
  - (d) Medical treatment and hospitalization expenses for self, spouse, children, or dependent parents;
  - (e) Settlement of financial obligations secured by a permitted lien or charge on the individual pension account.
  - **Correction:** Removed *disability/incapacitation expenses* from the partial withdrawal list, confirming that incapacitation is an Exit category under Regulation 4/6, not a partial withdrawal purpose.

### E. NPS Taxation Disclosures
- **PFRDA Permission vs Tax Exemption:** While PFRDA permits non-government subscribers with corpus > ₹12 Lakh to withdraw up to 80% lump sum, the tax exemption under Section 11 / Schedule II of the Income-tax Act, 2025 (legacy Section 10(12A)) is statutory capped at **60%**. The remaining 20% lump sum is taxable at personal slab rates.
- **Partial Withdrawals:** Tax-exempt strictly up to **25% of subscriber's own contributions** under Section 11 / Schedule II (legacy Section 10(12B)).

---

## 4. Income-Tax Act, 2025 Transition & Statutory Mapping

With the Income-tax Act, 2025 taking effect on 1 April 2026 for Tax Year 2026-27, all statutory references across `pension.html` have been transitioned with clear cross-references to legacy 1961 provisions:

| Tax Subject Matter | Legacy 1961 Act Provision | Income-tax Act, 2025 Provision | Implemented Language in `pension.html` |
|---|---|---|---|
| **EPF Lump Sum Exemption** | Section 10(11) & Section 10(12) | **Section 11 read with Schedule II** | "Exempt under Section 11 / Schedule II (legacy Section 10(11)/10(12))" |
| **EPF 5-Year Continuous Service** | Part A of Fourth Schedule (Rule 8) | **Part A of Schedule XI** | "Schedule XI conditions apply (legacy Fourth Schedule Rule 8)" |
| **EPF Premature TDS** | Section 192A (10% rate, ₹50k limit) | **Section 392(7)** | "10% TDS under Section 392(7) of the 2025 Act (legacy Section 192A)" |
| **PAN Non-Furnishing TDS** | Section 206AA (MMR) | **Section 398** | "Higher withholding under Section 398 (legacy Section 206AA)" |
| **PF Interest Taxability** | Provisos to Sec 10(11)/10(12); Rule 9D | **Section 11 / Schedule II Rules** | "Taxable above ₹2.5L employee contribution (or ₹5L where no employer contribution exists)" |
| **NPS Normal Lump Sum Exemption** | Section 10(12A) (60% exemption cap) | **Section 11 read with Schedule II** | "Up to 60% tax-free under Section 11 / Schedule II (legacy Section 10(12A))" |
| **NPS Partial Withdrawal Exemption** | Section 10(12B) (25% own contribution cap) | **Section 11 read with Schedule II** | "Tax-exempt under Section 11 / Schedule II (legacy Section 10(12B))" |
| **Annuity Pension Taxation** | Section 17(1) / Section 56(2) | **Section 17 / Section 56 equivalents** | "Taxable at investor's applicable income tax slab rates" |

---

## 5. Mathematical Audit & Proof of EPF Compounding Variance

### Investigation of the Constant 0.33123% Variance

The user requested an independent investigation and mathematical explanation of why the percentage difference between the `js/engine.js` mid-year approximation and the statutory Paragraph 60(2)(a)(iii) monthly running-balance method was reported as a constant ~0.331%.

#### Mathematical Formulation & Inductive Proof

Let $B_n^{\text{eng}}$ and $B_n^{\text{stat}}$ be the closing balances at the end of financial year $n$.  
Let $r$ be the annual declared interest rate ($r = 0.0825$).  
Let $C_n$ be the total annual EPF contribution in year $n$, deposited in 12 equal monthly installments $c_n = C_n / 12$.

1. **Engine Model (`js/engine.js`):**
   $$B_n^{\text{eng}} = B_{n-1}^{\text{eng}} (1 + r) + C_n \left(1 + \frac{r}{2}\right) = B_{n-1}^{\text{eng}} (1 + r) + C_n \left(1 + \frac{6}{12} r\right)$$
2. **Statutory Model (EPF Scheme 1952, Paragraph 60(2)(a)(iii)):**
   On additions credited during the current year, interest runs from the first day of the month succeeding credit to year-end:
   $$\text{Month-units} = 11 + 10 + 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + 0 = 66 \text{ month-units}$$
   $$B_n^{\text{stat}} = B_{n-1}^{\text{stat}} (1 + r) + C_n \left(1 + \frac{66}{12 \times 12} r\right) = B_{n-1}^{\text{stat}} (1 + r) + C_n \left(1 + \frac{5.5}{12} r\right)$$
3. **The Expansion Multiplier Ratio:**
   Define $\delta$ such that:
   $$1 + \delta = \frac{1 + \frac{6}{12} r}{1 + \frac{5.5}{12} r} = \frac{1 + 0.5 \times 0.0825}{1 + \frac{5.5}{12} \times 0.0825} = \frac{1.04125}{1.0378125} = 1.0033122557...$$
   $$\delta = 0.0033122557... \times 100\% = \mathbf{0.33123\%}$$
4. **Inductive Invariance:**
   For $n = 1$ ($B_0 = 0$):
   $$\frac{B_1^{\text{eng}}}{B_1^{\text{stat}}} = \frac{C_1 (1 + 0.5 r)}{C_1 (1 + \frac{5.5}{12} r)} = 1 + \delta$$
   Assuming $B_{k-1}^{\text{eng}} = (1 + \delta) B_{k-1}^{\text{stat}}$:
   $$B_k^{\text{eng}} = (1 + \delta) B_{k-1}^{\text{stat}} (1 + r) + (1 + \delta) C_k \left(1 + \frac{5.5}{12} r\right) = (1 + \delta) B_k^{\text{stat}}$$
   Therefore, for all $n \ge 1$:
   $$\frac{B_n^{\text{eng}} - B_n^{\text{stat}}}{B_n^{\text{stat}}} \equiv \delta = \mathbf{0.33123\%} \quad \text{(Q.E.D.)}$$

The constant 0.33123% difference is an exact, mathematically proven invariant resulting from the recurrence relation of linear compounding.

#### Exact Year-by-Year Simulation (`scratch/test_epf_exact.ps1`)
*(Inputs: Basic = ₹50,000, 5% salary growth p.a., 8.25% interest rate)*

```
Year | Engine Corpus (Rs) | Statutory Corpus (Rs) | Absolute Diff (Rs) | Percentage Diff (%)
--------------------------------------------------------------------------------------------
   1 |        1,34,327.50 |           1,33,884.04 |             443.46 |            0.33123%
   2 |        2,87,234.01 |           2,86,285.76 |             948.25 |            0.33123%
   3 |        4,60,627.17 |           4,59,106.49 |           1,520.68 |            0.33123%
   4 |        6,56,590.70 |           6,54,423.08 |           2,167.62 |            0.33123%
   5 |        8,77,399.94 |           8,74,503.36 |           2,896.58 |            0.33123%
  10 |       24,49,419.84 |          24,41,333.52 |           8,086.32 |            0.33123%
  15 |       51,27,931.55 |          51,11,002.60 |          16,928.95 |            0.33123%
  20 |       95,45,591.44 |          95,14,078.39 |          31,513.06 |            0.33123%
  25 |     1,66,68,881.51 |        1,66,13,852.19 |          55,029.32 |            0.33123%
  30 |     2,79,67,695.49 |        2,78,75,365.16 |          92,330.33 |            0.33123%
```

---

## 6. FAQ Accordion & JSON-LD Parity Verification

The 8 FAQ items in the JSON-LD `@graph` schema and visible HTML accordion were checked using `scratch/verify_faq_match.ps1`.

### Parity Audit Log

```
Encoding Check: Mojibake present = False | Rupee (U+20B9) count = 100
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

## 7. Complete Regression & Verification Test Results

| Test Category | Test File / Target | Status | Observed Results & Evidence |
|---|---|---|---|
| **FAQ Parity & UTF-8** | `scratch/verify_faq_match.ps1` | **PASS** | 8/8 questions and answers match 100%; 0 mojibake; 100 genuine `₹` symbols |
| **Comprehensive Default Mode** | `test_pension_comprehensive.ps1` | **PASS** | Monthly: ₹33,699/mo; Corpus: ₹5,07,55,805; Lump Sum: ₹4,58,00,406 |
| **EPF Dedicated Mode** | `pension.html?type=epf` | **PASS** | Primary Result: ₹3,83,67,308 |
| **EPS-95 Normal Superannuation** | `pension.html?type=eps` | **PASS** | Monthly: ₹5,786/mo; Annual: ₹69,432/yr |
| **EPS Early Retirement (Age 50)** | `pension.html?epsAge=50` | **PASS** | Monthly: ₹3,643/mo (-32% penalty applied) |
| **EPS Deferred Pension (Age 60)** | `pension.html?epsAge=60` | **PASS** | Monthly: ₹6,249/mo (+8% enhancement applied) |
| **EPS Ineligible Service (<10 Yrs)** | `pension.html?service=5` | **PASS** | Monthly: ₹0/mo; Benefit: Withdrawal Benefit |
| **NPS Dedicated Mode** | `pension.html?type=nps` | **PASS** | Primary Result: ₹3,70,96,620 |
| **Currency Guard Audit** | Entire Rendered DOM | **PASS** | 0 USD, 0 EUR, 145 verified INR figures |
| **Headless Chrome Console** | Isolated Clean Profile | **PASS** | 0 uncaught JavaScript exceptions, 0 runtime errors |
| **Standalone SIP Pilot** | `sip.html` | **PASS** | Maturity: ₹25,22,880; Invested: ₹9,00,000; Tax badges intact |
| **Standalone Loan EMI Pilot** | `loan.html` | **PASS** | Monthly EMI: ₹10,747.00; Reducing balance formula intact |
| **Legacy SPA Route Suite** | `test_all_26_spa_routes.ps1` | **PASS** | All 26 legacy calculator routes render cleanly without regression |

---

## 8. Remaining Technical Observations & Architecture Notes

1. **Shared Engine Preservation:** In strict compliance with instructions, [`js/engine.js`](file:///d:/calculate%20fast/js/engine.js) was not altered. The +0.33123% continuous mid-year modelling variance is explicitly disclosed and contextualized in `pension.html`.
2. **Conservative Planning Baseline:** The calculator's default 60% lump sum / 40% annuity model serves as a robust baseline for government employees and conservative wealth preservation, with non-government 80:20 provisions transparently detailed in the statutory tables.

---

## 9. Final Release Recommendation

### Release Status: **`APPROVED FOR LOCAL COMMIT`**

All regulatory corrections, statutory citations under the Income-tax Act, 2025 and PFRDA December 2025 amendments, mathematical proofs, and full regression test suites have passed with zero regressions.

Changes remain unstaged in the local working tree awaiting your manual review and approval.
