# Indian Pension Calculator — Formula & Actuarial Assumptions Report

**Project:** Calculate Fast  
**Calculator:** Indian Pension & Retirement Calculator (`pension.html`)  
**Implementation Branch:** `pilot/pension-standalone`  
**Base Commit:** `8b5151e`  
**Current Commit:** `7960f43`  
**Date:** 23 November 2026  

---

## 1. Executive Summary

This report documents the exact mathematical formulas, actuarial assumptions, regulatory constraints, and step-by-step computational traces powering the Indian Pension Calculator (`pension.html`).

The calculation engine supports three distinct retirement pillars without conflating defined-benefit statutory schemes with defined-contribution market-linked instruments:
1. **Employees' Provident Fund (EPF)**: Defined-contribution monthly running balance with annual compound interest at declared rates.
2. **Employees' Pension Scheme (EPS-95)**: Statutory defined-benefit formula based on pensionable salary and service tenure.
3. **National Pension System (NPS)**: Compounded monthly defined-contribution growth with regulatory lump-sum and annuity splits.

---

## 2. Core Mathematical Formulations

### 2.1 Employees' Provident Fund (EPF)

#### 2.1.1 Monthly Salary Escalation
For a subscriber with initial monthly basic salary + DA $S_0$ and constant expected annual salary hike $g$ (% p.a.), the monthly basic salary in year $t \in [1, N]$ is:
$$S(t) = S_0 \times (1 + g)^{t - 1}$$

#### 2.1.2 Monthly Contributions
The statutory 12% employee contribution is:
$$C_{\text{ee}}(t) = 0.12 \times S(t)$$

The statutory 12% employer contribution is split into EPS and EPF:
- **EPS Contribution** ($C_{\text{eps}}$):
  $$C_{\text{eps}}(t) = \min(0.0833 \times S(t), 1250)$$
  *(Under the statutory wage ceiling of ₹15,000 per month, $8.33\% \times 15,000 = ₹1,250/\text{month}$)*.
- **EPF Employer Contribution** ($C_{\text{er}}$):
  $$C_{\text{er}}(t) = (0.12 \times S(t)) - C_{\text{eps}}(t)$$
  *(Equivalent to $3.67\% \times S(t)$ up to ₹15,000 wage cap, plus the entire 12% for the portion of salary exceeding ₹15,000)*.

Total monthly inflow credited to the employee's EPF account in year $t$:
$$C_{\text{total\_epf}}(t) = C_{\text{ee}}(t) + C_{\text{er}}(t)$$

#### 2.1.3 Annual Compounding & Interest Crediting
Let $B_{t-1}$ be the opening EPF balance at the beginning of year $t$, $r_{\text{epf}}$ be the annual declared interest rate (e.g. 8.25% p.a.), and $C_m = C_{\text{total\_epf}}(t)$ be the constant monthly contribution during year $t$.

Interest earned on the opening balance:
$$I_{\text{opening}}(t) = B_{t-1} \times r_{\text{epf}}$$

Interest earned on 12 uniform monthly contributions during the year (credited at year-end):
$$I_{\text{contrib}}(t) = C_m \times \frac{r_{\text{epf}}}{12} \times \sum_{k=1}^{12} k = C_m \times \frac{r_{\text{epf}}}{12} \times \frac{12 \times 13}{2} = C_m \times r_{\text{epf}} \times 6.5$$

Total interest earned in year $t$:
$$I_{\text{total}}(t) = \text{round}\left(I_{\text{opening}}(t) + I_{\text{contrib}}(t)\right)$$

Closing EPF balance at end of year $t$:
$$B_t = B_{t-1} + (12 \times C_m) + I_{\text{total}}(t)$$

---

### 2.2 Employees' Pension Scheme, 1995 (EPS-95)

#### 2.2.1 Statutory Defined-Benefit Formula
Under Paragraph 12 of the EPS-95 scheme:
$$P_{\text{eps\_base}} = \text{round}\left( \frac{S_{\text{pensionable}} \times Y_{\text{effective}}}{70} \right)$$

Where:
- $S_{\text{pensionable}}$: Average monthly wage of preceding 60 months, capped at **₹15,000** (statutory cap).
- $Y_{\text{service}}$: Contributory service years ($\min(Y, 35)$).
- **Two-Year Bonus / Weightage**:
  $$\text{Bonus} = \begin{cases} 2 & \text{if } Y_{\text{service}} \ge 20 \text{ and } \text{CommenceAge} \ge 58 \\ 0 & \text{otherwise} \end{cases}$$
  $$Y_{\text{effective}} = \min(35, Y_{\text{service}} + \text{Bonus})$$

#### 2.2.2 Minimum Service & Benefit Eligibility
- **Ineligible Service** ($Y_{\text{service}} < 10$ years):
  $$P_{\text{monthly}} = 0$$
  *(Member is entitled to Scheme Certificate or Form 10C withdrawal benefit)*.
- **Eligible Service** ($Y_{\text{service}} \ge 10$ years): Entitled to lifelong monthly pension.

#### 2.2.3 Early Pension Penalty (Ages 50 to 57)
When commencing pension prior to age 58:
$$\text{Reduction Factor} = 1 - (58 - \text{CommenceAge}) \times 0.04$$
$$P_{\text{early}} = \max\left(1000, \text{round}(P_{\text{eps\_base}} \times \text{Reduction Factor})\right)$$

#### 2.2.4 Deferred Pension Enhancement (Ages 59 to 60)
When deferring pension commencement beyond age 58:
$$\text{Enhancement Factor} = 1 + (\text{CommenceAge} - 58) \times 0.04$$
$$P_{\text{deferred}} = \text{round}(P_{\text{eps\_base}} \times \text{Enhancement Factor})$$

#### 2.2.5 Statutory Minimum Floor
$$P_{\text{eps\_final}} = \max(1000, P_{\text{monthly}})$$

---

### 2.3 National Pension System (NPS Tier 1)

#### 2.3.1 Compounded Wealth Accumulation
For monthly contribution $M_{\text{nps}}$, annual expected return $r_{\text{nps}}$, investment horizon $T$ months ($T = (\text{RetireAge} - \text{CurrentAge}) \times 12$), and existing balance $B_{\text{nps\_0}}$:
$$r_m = \frac{r_{\text{nps}}}{12}$$
$$A_{\text{existing}} = B_{\text{nps\_0}} \times (1 + r_m)^T$$
$$A_{\text{contrib}} = M_{\text{nps}} \times \frac{(1 + r_m)^T - 1}{r_m} \times (1 + r_m)$$
$$\text{Corpus}_{\text{nps}} = \text{round}(A_{\text{existing}} + A_{\text{contrib}})$$

#### 2.3.2 Regulatory Exit & Annuity Allocation
Under PFRDA Exit Regulations:
- **Annuity Ratio** $a_{\text{ratio}} \ge 0.40$ (minimum 40% mandatory annuity).
- **Lump Sum Ratio** $l_{\text{ratio}} = 1 - a_{\text{ratio}} \le 0.60$ (up to 60% tax-free lump sum).
- **Small Corpus Rule**: If $\text{Corpus}_{\text{nps}} \le ₹5,00,000$, $l_{\text{ratio}} = 1.0$ (100% lump sum permitted).

Annuity Capital:
$$\text{Corpus}_{\text{annuity}} = \text{round}(\text{Corpus}_{\text{nps}} \times a_{\text{ratio}})$$

Tax-Free Lump Sum:
$$\text{LumpSum}_{\text{nps}} = \text{Corpus}_{\text{nps}} - \text{Corpus}_{\text{annuity}}$$

#### 2.3.3 Monthly Annuity Pension Payout
For an expected annual annuity return rate $r_{\text{annuity}}$ (default 6.5% p.a.):
$$P_{\text{nps\_monthly}} = \text{round}\left( \frac{\text{Corpus}_{\text{annuity}} \times r_{\text{annuity}}}{12} \right)$$

---

## 3. Comprehensive Baseline Scenario Verification Trace

### 3.1 Input Parameters
- **Current Age**: 28 Years
- **Target Retirement Age**: 58 Years
- **Investment Horizon**: 30 Years (360 months)
- **Monthly Basic Salary + DA**: ₹50,000
- **Expected Annual Salary Hike**: 7.0% p.a.
- **EPF Annual Interest Rate**: 8.25% p.a.
- **Existing EPF Balance**: ₹2,00,000
- **Monthly NPS Tier 1 Contribution**: ₹5,000
- **NPS Expected Annual Return**: 10.0% p.a.
- **Existing NPS Balance**: ₹50,000
- **NPS Annuity Allocation**: 40% (Statutory Minimum)
- **Expected Annuity Return Rate**: 6.5% p.a.

---

### 3.2 Computational Trace: EPF Accumulation Schedule (Key Milestones)

| Year | Age | Monthly Basic | Employee Contrib (12%) | Employer Contrib (3.67%+Exc) | Total Annual Contrib | Interest Earned | Closing EPF Balance |
|---|---|---|---|---|---|---|---|
| **1** | 29 | ₹50,000 | ₹72,000 | ₹57,000 | ₹1,29,000 | ₹21,821 | **₹3,50,821** |
| **5** | 33 | ₹65,540 | ₹94,377 | ₹79,377 | ₹1,73,754 | ₹85,682 | **₹12,11,130** |
| **10** | 38 | ₹91,923 | ₹1,32,369 | ₹1,17,369 | ₹2,49,738 | ₹2,28,192 | **₹31,19,028** |
| **15** | 43 | ₹1,28,927 | ₹1,85,654 | ₹1,70,655 | ₹3,56,309 | ₹4,83,549 | **₹65,22,901** |
| **20** | 48 | ₹1,80,826 | ₹2,60,390 | ₹2,45,390 | ₹5,05,780 | ₹9,24,164 | **₹1,23,79,043** |
| **25** | 53 | ₹2,53,618 | ₹3,65,210 | ₹3,50,210 | ₹7,15,420 | ₹16,64,726 | **₹2,22,00,932** |
| **30** | 58 | ₹3,55,713 | ₹5,12,227 | ₹4,97,227 | ₹10,09,454 | ₹28,85,601 | **₹3,83,67,308** |

**EPF Totals at Retirement (Age 58)**:
- Total Employee Contributions: **₹68,01,177**
- Total Employer Contributions: **₹63,51,178**
- Total Compounded Interest: **₹2,50,14,953**
- **Final EPF Maturity Corpus: ₹3,83,67,308** (100% Tax-Free under Sec 10(11))

---

### 3.3 Computational Trace: EPS-95 Statutory Pension
- Contributory Service Years: 30 Years
- Because service $\ge 20$ years and retirement age $= 58$, 2-year bonus applies: $30 + 2 = 32$ years.
- Pensionable Salary Cap: ₹15,000 / month.
- Formula calculation:
  $$P_{\text{eps}} = \text{round}\left(\frac{15000 \times 32}{70}\right) = \text{round}(6857.14) = \mathbf{₹6,857 \text{ per month}}$$
- Guaranteed by Central Government / EPFO for life.

---

### 3.4 Computational Trace: NPS Tier 1 Accumulation & Payout
- Monthly Contribution: ₹5,000 over 30 years (360 months)
- Total Principal Invested: $₹50,000 \text{ (initial)} + (360 \times ₹5,000) = \mathbf{₹18,50,000}$
- Compounded Annual Growth: 10.0% p.a.
- **Total NPS Accumulated Corpus**: **₹1,23,88,497**
- Wealth Gain / Interest: $₹1,23,88,497 - ₹18,50,000 = \mathbf{₹1,05,38,497}$
- Regulatory Allocation (60% Lump Sum / 40% Annuity):
  - **60% Tax-Free Lump Sum**: $\mathbf{₹74,33,098}$ (100% Tax-Free under Sec 10(12A))
  - **40% Annuity Capital**: $\mathbf{₹49,55,399}$
- Monthly Life Annuity Payout (@ 6.5% p.a.):
  $$P_{\text{nps}} = \text{round}\left(\frac{4955399 \times 0.065}{12}\right) = \mathbf{₹26,842 \text{ per month}}$$

---

### 3.5 Unified Comprehensive Retirement Plan Summary

| Metric | EPF Pillar | EPS-95 Pillar | NPS Pillar | Combined Plan |
|---|---|---|---|---|
| **Monthly Pension** | — | ₹6,857 / mo | ₹26,842 / mo | **₹33,699 / mo** |
| **Annual Pension** | — | ₹82,284 / yr | ₹3,22,104 / yr | **₹4,04,388 / yr** |
| **Tax-Free Cash Lump Sum** | ₹3,83,67,308 | — | ₹74,33,098 | **₹4,58,00,406** |
| **Annuity Capital Locked** | — | Statutory Fund | ₹49,55,399 | **₹49,55,399** |
| **Total Accumulated Wealth** | ₹3,83,67,308 | Government Scheme | ₹1,23,88,497 | **₹5,07,55,805** |
| **Total Growth & Interest** | ₹2,50,14,953 | Defined Formula | ₹1,05,38,497 | **₹3,55,53,450** |
| **Wealth Split Ratio** | 100% Cash | N/A | 60% Cash / 40% Annuity | **90% Cash / 10% Annuity** |

---

## 4. Sensitivity and Edge Case Behavior

1. **Zero Salary Hike ($g = 0$)**: Salary stays flat; EPF balance compounds purely on initial salary contributions.
2. **Zero Initial Balance**: Opening interest $I_{\text{opening}} = 0$; engine handles cleanly without `NaN`.
3. **EPS Early Retirement at 50**: 4%/yr penalty applied accurately ($(58 - 50) \times 4\% = 32\%$ reduction; bonus years zeroed).
4. **EPS Ineligible Service (< 10 Years)**: Payout set to ₹0/mo; sub-notice displays Scheme Certificate / Form 10C withdrawal benefit.
5. **NPS Small Corpus Exemption ($\le ₹5,00,000$)**: Disclosed in regulatory notice that 100% lump sum is permitted without annuity lock-in.
