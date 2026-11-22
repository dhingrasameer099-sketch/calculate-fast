# Calculate Fast ⚡
> Modern, premium, and instant online calculation platform engineered for speed, accuracy, and clarity.

Calculate Fast is an enterprise SaaS-grade redesign of traditional, bloated online calculator directories like `calculator.com`. It delivers clean Inter typography, a crisp white and blue color palette, zero ads, interactive synchronized slider controls, live mathematical visual breakdowns, and a spotlight search system.

---

## 🚀 Key Highlights & Architectural Features

1. **Ultra-Clean SaaS Visual Hierarchy**
   - **Color Palette**: Pristine White (`#FFFFFF`), Slate Neutrals (`#F8FAFC`, `#0F172A`), and Royal Blue brand accents (`#2563EB`, `#1D4ED8`).
   - **Typography**: Inter with tabular numbers (`tabular-nums`) for jitter-free live calculations and JetBrains Mono for paper tape readouts.
   - **Layout**: Mobile-first responsive grid system, 2-column master calculator workspace, and sticky results panels.

2. **Zero Bloat & 100% Ad-Free**
   - No intrusive third-party banner ads, no autoplay video players, and no tracking cookies.
   - Pure client-side calculations run in &lt;10ms directly in the browser.

3. **Spotlight Search & Hotkey (`Ctrl + K` / `⌘K`)**
   - Instant fuzzy search across all 20+ calculators, categories, and tags.
   - Keyboard arrow navigation (`↑` / `↓` and `Enter` to select) with Escape to dismiss.

4. **Interactive Mega-Menu Navigation**
   - 4-column mega-menu categorized into:
     - **Financial & Money** (Mortgage, SIP, Loan EMI, Compound Interest, Car Lease)
     - **Math & Algebra** (Standard Paper Tape, Scientific, Percentage, Fractions)
     - **Health & Everyday** (BMI, Calorie/TDEE, Tip Splitter, Age Countdown, Discount & Tax)
     - **Conversion & Tech** (Universal Unit Converter, Salary Converter, Data Storage)
   - Mobile-responsive slide-out drawer menu.

5. **Calculation History System**
   - Saved calculations persist in `localStorage`.
   - Slide-out history drawer with timestamps, input summaries, and single-click copy.
   - Dynamic badge counter on header.

6. **Rich Interactive Results Panels**
   - Prominent large typography for primary answers.
   - Secondary metrics 2×2 grid (e.g. Total Interest, Principal vs Interest, Down payment).
   - Dynamic stacked color breakdown bars and WHO BMI classification gauges.
   - One-click **"Copy Result"** with toast notifications.
   - Expandable **Formula & Mathematical Methodology** accordions and FAQs.

---

## 📂 File Structure

```
d:\calculate fast\
├── index.html              # Main application shell with fast client-side router
├── categories.html         # Direct category directory link
├── mortgage.html           # Direct Mortgage Calculator link
├── income-tax.html         # Direct Income Tax Calculator link
├── pension.html            # Direct Pension Calculator link
├── sip.html                # Direct SIP Wealth Planner link
├── loan.html               # Direct Loan EMI Calculator link
├── standard.html           # Direct Standard Tape Calculator link
├── bmi.html                # Direct BMI Calculator link
├── percentage.html         # Direct Percentage Calculator link
├── unit-converter.html     # Direct Unit Converters redirect
├── serve.ps1               # One-click local HTTP server script
├── assets/
│   └── favicon.svg         # Modern Calculate Fast geometric brand icon
├── css/
│   ├── main.css            # SaaS design tokens, reset, header, mega-menu, search, footer
│   └── calculators.css     # Calculator input cards, range sliders, results panel, tape
└── js/
    ├── data.js             # Registry of categories, calculators, formulas, FAQs
    ├── engine.js           # Precision mathematical calculation algorithms
    ├── history.js          # LocalStorage calculation history & toast system
    ├── megamenu.js         # Mega-menu, mobile drawer, currency preference
    ├── router.js           # Client-side router (#/, #/calculator/:slug, #/category/:id)
    ├── search.js           # Spotlight modal fuzzy search & keyboard navigation
    └── ui.js               # Dynamic UI rendering, slider synchronization, charts
```

---

## 🧮 Included Calculators

| Domain | Calculator | Key Features |
|---|---|---|
| **Financial** | **Income Tax (New vs Old Regime)** | Latest Indian provisions for FY 2024-25 & FY 2025-26. Sec 115BAC slabs with ₹75k standard deduction, Sec 87A rebate & marginal relief vs Old Regime (80C, 80D, 80CCD, 24b, HRA) with dedicated "Calculate Tax" action and live recommendation banner |
| **Financial** | **Pension & Retirement (EPF/EPS/NPS)** | Indian 3-pillar retirement engine: EPF compound growth @ 8.25% p.a., EPS-95 statutory pension formula with wage ceiling & bonus years, NPS wealth with 40% annuity pension & 60% tax-free lump sum, with dedicated "Calculate Pension" action |
| **Financial** | **Global Currency Converter** | Live mid-market cross rates across 150+ world currencies, direct & inverse rates, comparison matrix, FEMA LRS guidance, with dedicated "Convert Currency Now" action |
| **Financial** | **Home Loan & Mortgage Calculator** | RBI Monthly Reducing Balance method, Principal & Interest, Property Taxes, Home Insurance, Sections 24(b) (₹2L) and 80C (₹1.5L) Indian income tax deductions, milestone amortization schedule, and dedicated "Calculate Home Loan" action |
| **Financial** | **SIP Calculator India (Mutual Funds)** | SEBI & AMFI-compliant SIP engine: Annuity Due (beginning-of-month) & Ordinary Annuity (end-of-month) models, Annual Step-Up top-up, Real inflation-adjusted purchasing power, Section 112A capital gains tax guidance, SVG donut breakdown, 3-scenario sensitivity analysis, and dedicated "Calculate SIP" action |
| **Financial** | **Loan EMI Calculator** | RBI Reducing Balance monthly compounding EMI formula for personal/auto/education loans, milestone amortization schedule table, and dedicated "Calculate Loan EMI" action |
| **Financial** | **Fixed Deposit & Compound Interest** | RBI Master Direction quarterly compounding for Bank FDs and annual compounding for PPF/SSY, Section 194A TDS threshold alert (₹40,000/yr), milestone growth table, and dedicated "Calculate Compound Interest" action |
| **Financial** | **Car Lease vs Auto Loan** | Indian Auto Loan EMI (RBI reducing balance) vs Corporate Car Lease tax shield under Section 17(2) employer salary packaging, and dedicated "Calculate Car Lease" action |
| **Math** | **Standard Tape Calculator** | Paper-tape roll history, copy tape, clear tape, memory functions (MC, MR, M+), full keyboard hotkeys |
| **Math** | **Scientific Calculator** | Trigonometric functions (sin, cos, tan, asin, acos, atan in DEG/RAD), log, ln, powers, roots, factorial, pi, e |
| **Math** | **Percentage Calculator** | 3 interactive modes: What is X% of Y? X is what % of Y? Percentage increase/decrease |
| **Math** | **Fraction Calculator** | Add, subtract, multiply, divide fractions; automated reduction, improper fraction & mixed numbers |
| **Health** | **BMI & Health Weight** | Metric (kg/cm) and Imperial (lbs/ft-in), WHO category gauge, healthy weight range target |
| **Health** | **Calorie & TDEE Macro** | Mifflin-St Jeor equation, BMR, TDEE, macro split (Protein, Carbs, Fat) for cutting, maintenance, or bulking |
| **Converters** | **Universal Unit Converter** | Length, Weight, Temperature, Area, Speed, Volume with instant unit swap and high decimal accuracy |
| **Everyday** | **Tip & Bill Splitter** | Bill total, 10%–25% preset buttons, party size slider, optional round-up, split per person |
| **Everyday** | **Age & Milestone Countdown**| Years, months, days, total days lived, weekday born, countdown to next birthday |
| **Everyday** | **Discount & Sales Tax** | Original price, discount %, extra coupon $, sales tax %, final checkout price & savings |
| **Everyday** | **Salary & Wage Converter** | Hourly, weekly, bi-weekly, monthly, and annual gross salary conversions |
| **Computing** | **Data Storage & Download** | Bytes, KB, MB, GB, TB in Binary (1024) and Decimal (1000) with download time calculation |

---

## 💻 How to Run Locally

### Option 1: Direct File Opening
Double-click `index.html` in your file explorer to open it directly in Google Chrome, Microsoft Edge, Firefox, or Safari. Everything runs 100% client-side.

### Option 2: 1-Click Windows Batch Launcher
Double-click `start-server.bat` in the project folder to start the local development server at `http://localhost:8080/`.

### Option 3: Local HTTP Server (PowerShell)
Open PowerShell in `d:\calculate fast` and run:
```powershell
.\serve.ps1
```
Then visit `http://localhost:8080/` in your browser.

---

## 🌐 Deploying to Production
Because Calculate Fast is a static, zero-dependency site, you can deploy it in seconds to:
- **Netlify**: Drag and drop the `d:\calculate fast` folder onto the Netlify drop zone.
- **Vercel**: Run `vercel deploy` or import the repository.
- **GitHub Pages**: Push the files to a repository and enable GitHub Pages on the `main` branch.

---

## 💰 Google AdSense Setup & Activation

Calculate Fast is pre-configured and 100% **Google AdSense Ready** with IAB-standard responsive ad spaces, Cumulative Layout Shift (CLS) protection, privacy compliance disclosures, and crawler authorization:

### 1. Set Your AdSense Publisher ID
In `index.html`, `sip.html`, `about.html`, and `contact.html`:
Find the `<script>` tag in the `<head>`:
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```
Replace `ca-pub-XXXXXXXXXXXXXXXX` with your approved Google AdSense publisher ID (e.g. `ca-pub-1234567890123456`).

### 2. Configure `ads.txt`
Open `ads.txt` in the root folder and update the publisher ID line:
```
google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
```

### 3. Replace Ad Slot IDs in `<ins class="adsbygoogle">`
In `index.html`, `js/router.js`, `js/ui.js`, and `sip.html`, replace `data-ad-slot="XXXXXXXXXX"` with the slot IDs created in your Google AdSense Dashboard.

### 4. Built-in Layout Shift (CLS) Protection
All ad units feature standard minimum heights (`min-height: 90px` / `100px` / `250px`) and elegant fallback placeholders that automatically collapse and disappear as soon as Google AdSense fills and renders live ads.

