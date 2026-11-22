/**
 * Calculate Fast - Calculator UI Controller
 * Dynamically mounts and renders calculators, manages synchronized slider-inputs,
 * generates amortization tables, visual SVG charts, and interactive tape readouts.
 */

const CalculatorUI = {
  activeCalcSlug: null,
  activeCurrency: '$',

  getCurrencySymbol() {
    return (window.Navigation && window.Navigation.activeCurrency) ? window.Navigation.activeCurrency : (this.activeCurrency || '$');
  },

  updateCurrencyAcrossDom(symbol, code) {
    this.activeCurrency = symbol;
    if (this.activeCalcSlug) {
      this.render(this.activeCalcSlug);
    }
  },

  render(slug) {
    this.activeCalcSlug = slug;
    this.activeCurrency = window.Navigation ? window.Navigation.activeCurrency : '$';

    const container = document.getElementById('calculatorContainer');
    if (!container) return;

    const calc = window.CALCULATORS.find(c => c.slug === slug);
    if (!calc) {
      container.innerHTML = `
        <div style="text-align:center; padding:4rem 1rem;">
          <h2>Calculator Not Found</h2>
          <p><a href="#/">Return to Homepage</a></p>
        </div>
      `;
      return;
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Header & Breadcrumbs
    const headerHtml = `
      <div class="breadcrumbs">
        <a href="#/" class="breadcrumb-link">Home</a>
        <span class="breadcrumb-sep">/</span>
        <a href="#/category/${calc.category}" class="breadcrumb-link">${this.capitalize(calc.category)}</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${calc.title}</span>
      </div>

      <div class="calc-page-header">
        <span class="calc-page-badge">${this.capitalize(calc.category)} Calculator</span>
        <h1 class="calc-page-title">${calc.title}</h1>
        <p class="calc-page-desc">${calc.description}</p>
      </div>
    `;

    // Dynamic calculator body based on slug
    let bodyHtml = '';
    if (slug === 'standard') bodyHtml = this.getStandardCalculatorTemplate(calc);
    else if (slug === 'currency') bodyHtml = this.getCurrencyConverterTemplate(calc);
    else if (slug === 'mortgage') bodyHtml = this.getMortgageTemplate(calc);
    else if (slug === 'sip') bodyHtml = this.getSipTemplate(calc);
    else if (slug === 'loan') bodyHtml = this.getLoanTemplate(calc);
    else if (slug === 'compound-interest') bodyHtml = this.getCompoundInterestTemplate(calc);
    else if (slug === 'lease') bodyHtml = this.getCarLeaseTemplate(calc);
    else if (slug === 'scientific') bodyHtml = this.getScientificTemplate(calc);
    else if (slug === 'percentage') bodyHtml = this.getPercentageTemplate(calc);
    else if (slug === 'fractions') bodyHtml = this.getFractionsTemplate(calc);
    else if (slug === 'bmi') bodyHtml = this.getBmiTemplate(calc);
    else if (slug === 'calorie') bodyHtml = this.getCalorieTemplate(calc);
    else if (['length-converter', 'volume-converter', 'weight-converter', 'temperature-converter', 'area-converter', 'speed-converter'].includes(slug)) bodyHtml = this.getUnitConverterTemplate(calc, slug);
    else if (slug === 'tip') bodyHtml = this.getTipTemplate(calc);
    else if (slug === 'age') bodyHtml = this.getAgeTemplate(calc);
    else if (slug === 'discount') bodyHtml = this.getDiscountTemplate(calc);
    else if (slug === 'salary') bodyHtml = this.getSalaryTemplate(calc);
    else if (slug === 'data-storage') bodyHtml = this.getDataStorageTemplate(calc);
    else if (slug === 'income-tax') bodyHtml = this.getIncomeTaxTemplate(calc);
    else if (slug === 'pension') bodyHtml = this.getPensionTemplate(calc);
    else if (slug === 'word-counter') bodyHtml = this.getWordCounterTemplate(calc);
    else bodyHtml = this.getGenericTemplate(calc);

    // Accordions (Formula & FAQs)
    const accordionHtml = `
      <div class="calc-info-accordion">
        <div class="accordion-item open">
          <button type="button" class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
            <span>Formula & Mathematical Methodology</span>
            <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="accordion-content">
            <h4 style="font-size:0.95rem; font-weight:700; color:var(--slate-800); margin-bottom:0.35rem;">${calc.formulaTitle || 'Calculation Formula'}</h4>
            <div class="formula-callout">${(calc.formulaText || '').replace(/\n/g, '<br>')}</div>
            <p>Our algorithms follow internationally validated financial and mathematical standards, ensuring 100% calculation reliability without approximations.</p>
          </div>
        </div>

        ${calc.faqs && calc.faqs.length ? `
          <div class="accordion-item">
            <button type="button" class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">
              <span>Frequently Asked Questions</span>
              <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="accordion-content">
              ${calc.faqs.map(faq => `
                <div style="margin-bottom:1rem;">
                  <h5 style="font-weight:700; color:var(--slate-900); font-size:0.92rem; margin-bottom:0.25rem;">${faq.q}</h5>
                  <p style="font-size:0.88rem; color:var(--slate-600);">${faq.a}</p>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    // Google AdSense Responsive In-Article Banner Slot
    const adHtml = `
      <div class="ad-banner-wrapper in-content" data-ad-slot="calculator-in-article">
        <div class="ad-label">Advertisement</div>
        <div class="ad-slot-box ad-in-article">
          <ins class="adsbygoogle"
               style="display:block"
               data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
               data-ad-slot="5005005005"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
          <div class="ad-placeholder-preview">
            <svg class="ad-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            <span>Google AdSense In-Article Responsive Banner <span class="ad-placeholder-badge">Auto / Fluid</span></span>
          </div>
        </div>
      </div>
    `;

    container.innerHTML = headerHtml + bodyHtml + adHtml + accordionHtml;

    // Attach active listeners for the mounted calculator
    this.bindCalculatorEvents(slug);

    // Refresh Google AdSense Units
    if (window.AppRouter && typeof window.AppRouter.refreshAdSense === 'function') {
      window.AppRouter.refreshAdSense();
    }
  },

  capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  // 1. Standard Tape Calculator Template
  getStandardCalculatorTemplate(calc) {
    return `
      <div class="tape-calculator-deck">
        <div class="keypad-container">
          <div class="keypad-display-screen">
            <div class="display-history-line" id="tapeDisplayHistory">&nbsp;</div>
            <div class="display-main-line" id="tapeDisplayMain">0</div>
          </div>

          <div class="keys-grid">
            <button class="calc-btn-key calc-btn-action" data-key="clear">AC</button>
            <button class="calc-btn-key calc-btn-action" data-key="backspace">⌫</button>
            <button class="calc-btn-key calc-btn-action" data-key="percent">%</button>
            <button class="calc-btn-key calc-btn-op" data-key="/">÷</button>

            <button class="calc-btn-key calc-btn-action" data-key="mc">MC</button>
            <button class="calc-btn-key calc-btn-action" data-key="mr">MR</button>
            <button class="calc-btn-key calc-btn-action" data-key="m-plus">M+</button>
            <button class="calc-btn-key calc-btn-op" data-key="*">×</button>

            <button class="calc-btn-key calc-btn-digit" data-key="7">7</button>
            <button class="calc-btn-key calc-btn-digit" data-key="8">8</button>
            <button class="calc-btn-key calc-btn-digit" data-key="9">9</button>
            <button class="calc-btn-key calc-btn-op" data-key="-">−</button>

            <button class="calc-btn-key calc-btn-digit" data-key="4">4</button>
            <button class="calc-btn-key calc-btn-digit" data-key="5">5</button>
            <button class="calc-btn-key calc-btn-digit" data-key="6">6</button>
            <button class="calc-btn-key calc-btn-op" data-key="+">+</button>

            <button class="calc-btn-key calc-btn-digit" data-key="1">1</button>
            <button class="calc-btn-key calc-btn-digit" data-key="2">2</button>
            <button class="calc-btn-key calc-btn-digit" data-key="3">3</button>
            <button class="calc-btn-key calc-btn-equals" data-key="=" rowspan="2">=</button>

            <button class="calc-btn-key calc-btn-digit" data-key="0" style="grid-column: span 2;">0</button>
            <button class="calc-btn-key calc-btn-digit" data-key=".">.</button>
          </div>
        </div>

        <div class="tape-paper-container">
          <div class="tape-paper-header">
            <span class="tape-paper-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              Running Paper Tape
            </span>
            <div style="display:flex; gap:0.4rem;">
              <button class="btn-reset-calc" id="btnClearTape">Clear Tape</button>
              <button class="btn-reset-calc" id="btnPrintTape">Copy Tape</button>
            </div>
          </div>
          <div class="tape-paper-stream" id="tapePaperStream">
            <div style="color:var(--slate-400); text-align:center; padding:1.5rem 0;">Paper tape is ready. Begin calculating.</div>
          </div>
        </div>
      </div>
    `;
  },

  // Currency Converter Template
  getCurrencyConverterTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Convert World Currencies</span>
            <span class="results-badge-live"><span class="live-pulse"></span>150+ Countries</span>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="currAmount">Amount to Convert</label>
            <div class="calc-input-wrapper">
              <input type="number" id="currAmount" class="calc-input" value="100" min="0" step="any">
            </div>
            <div class="preset-pills" id="currAmountPills" style="margin-top:0.6rem;">
              <button type="button" class="preset-pill-btn active" data-amt="100">100</button>
              <button type="button" class="preset-pill-btn" data-amt="500">500</button>
              <button type="button" class="preset-pill-btn" data-amt="1000">1,000</button>
              <button type="button" class="preset-pill-btn" data-amt="5000">5,000</button>
              <button type="button" class="preset-pill-btn" data-amt="10000">10,000</button>
            </div>
          </div>

          <div class="unit-converter-box" style="margin-top:1.5rem;">
            <div class="calc-form-group" style="margin-bottom:0;">
              <label class="calc-label" for="currFromSelect">From Currency</label>
              <select id="currFromSelect" class="calc-input" style="height:48px;"></select>
            </div>

            <button type="button" class="unit-swap-btn" id="btnSwapCurrency" title="Swap currencies">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16"></path></svg>
            </button>

            <div class="calc-form-group" style="margin-bottom:0;">
              <label class="calc-label" for="currToSelect">To Currency</label>
              <select id="currToSelect" class="calc-input" style="height:48px;"></select>
            </div>
          </div>

          <div style="margin-top:1.75rem;">
            <div style="font-size:0.8rem; font-weight:700; color:var(--slate-500); text-transform:uppercase; margin-bottom:0.6rem;">
              Popular Pairs
            </div>
            <div class="preset-pills" id="currPairChips">
              <button type="button" class="preset-pill-btn" data-pair="USD-EUR">🇺🇸 USD ⇄ 🇪🇺 EUR</button>
              <button type="button" class="preset-pill-btn" data-pair="USD-INR">🇺🇸 USD ⇄ 🇮🇳 INR</button>
              <button type="button" class="preset-pill-btn" data-pair="USD-GBP">🇺🇸 USD ⇄ 🇬🇧 GBP</button>
              <button type="button" class="preset-pill-btn" data-pair="USD-AED">🇺🇸 USD ⇄ 🇦🇪 AED</button>
              <button type="button" class="preset-pill-btn" data-pair="USD-CAD">🇺🇸 USD ⇄ 🇨🇦 CAD</button>
              <button type="button" class="preset-pill-btn" data-pair="USD-AUD">🇺🇸 USD ⇄ 🇦🇺 AUD</button>
              <button type="button" class="preset-pill-btn" data-pair="EUR-GBP">🇪🇺 EUR ⇄ 🇬🇧 GBP</button>
              <button type="button" class="preset-pill-btn" data-pair="USD-SAR">🇺🇸 USD ⇄ 🇸🇦 SAR</button>
              <button type="button" class="preset-pill-btn" data-pair="USD-JPY">🇺🇸 USD ⇄ 🇯🇵 JPY</button>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcCurrency">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Convert Currency Now
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Converted Output</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Rate</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label" id="resCurrLabel">100 USD =</div>
            <div class="primary-result-value" id="resCurrConverted">92.30 EUR</div>
            <div class="primary-result-sub" id="resCurrRateFormula">1 USD = 0.9230 EUR</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Direct Exchange Rate</div>
              <div class="metric-stat-val" id="resCurrDirectRate">0.9230</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Inverse Exchange Rate</div>
              <div class="metric-stat-val" id="resCurrInverseRate">1.0834</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Origin Country</div>
              <div class="metric-stat-val" id="resCurrFromCountry" style="font-size:0.95rem;">United States</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Destination Country</div>
              <div class="metric-stat-val" id="resCurrToCountry" style="font-size:0.95rem;">Eurozone</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyCurr">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveCurr">Save to History</button>
          </div>
        </div>
      </div>

      <div class="calc-table-wrap">
        <div style="padding:1.25rem 1.5rem; border-bottom:1px solid var(--slate-200); font-weight:700; font-size:1.05rem; color:var(--slate-900);">
          Cross-Rate Comparison Matrix (Value of 1 <span id="matrixFromCode">USD</span>)
        </div>
        <table class="calc-data-table">
          <thead>
            <tr>
              <th>Country / Region</th>
              <th>Currency Code</th>
              <th>Currency Name</th>
              <th>Exchange Rate</th>
              <th>Equivalent Value</th>
            </tr>
          </thead>
          <tbody id="currMatrixTable"></tbody>
        </table>
      </div>
    `;
  },

  // 2. Home Loan & Mortgage Calculator Template (RBI & Indian Tax Rules)
  getMortgageTemplate(calc) {
    const curr = this.activeCurrency;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Home Loan Parameters</span>
            <button type="button" class="btn-reset-calc" id="btnResetMortgage">Reset</button>
          </div>

          <!-- RBI Compliance Banner -->
          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:center; gap:0.5rem; margin-bottom:1.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span><strong>RBI Norms:</strong> Home Loan EMIs follow RBI-mandated Monthly Reducing Balance method with Section 24(b) &amp; Section 80C tax benefits.</span>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="mortgageHomePrice">Property / Home Value</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valHomePrice">${curr}50,00,000</span>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="mortgageHomePrice" class="calc-input has-prefix" value="5000000" min="500000" max="100000000" step="50000">
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderHomePrice" class="calc-range-slider" value="5000000" min="1000000" max="30000000" step="100000">
            </div>
            <div class="preset-pills" id="mortgageHomePricePresets">
              <button type="button" class="preset-pill-btn" data-hp="3000000">₹30 Lakhs</button>
              <button type="button" class="preset-pill-btn active" data-hp="5000000">₹50 Lakhs</button>
              <button type="button" class="preset-pill-btn" data-hp="7500000">₹75 Lakhs</button>
              <button type="button" class="preset-pill-btn" data-hp="10000000">₹1 Crore</button>
              <button type="button" class="preset-pill-btn" data-hp="15000000">₹1.5 Crore</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="mortgageDownPayment">Down Payment</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valDownPayment">20% (${curr}10,00,000)</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="mortgageDownPayment" class="calc-input has-suffix" value="20" min="0" max="90" step="1">
              <span class="calc-input-affix suffix">%</span>
            </div>
            <div class="preset-pills">
              <button type="button" class="preset-pill-btn" data-dp="10">10%</button>
              <button type="button" class="preset-pill-btn" data-dp="15">15%</button>
              <button type="button" class="preset-pill-btn active" data-dp="20">20% (RBI 80% LTV)</button>
              <button type="button" class="preset-pill-btn" data-dp="25">25%</button>
              <button type="button" class="preset-pill-btn" data-dp="30">30%</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="mortgageInterestRate">Interest Rate (% p.a.)</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valInterestRate">8.50%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="mortgageInterestRate" class="calc-input has-suffix" value="8.5" min="4" max="18" step="0.05">
              <span class="calc-input-affix suffix">%</span>
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderInterestRate" class="calc-range-slider" value="8.5" min="6.0" max="14.0" step="0.05">
            </div>
            <div class="preset-pills" id="mortgageRatePresets">
              <button type="button" class="preset-pill-btn" data-hrate="8.35">8.35% (SBI)</button>
              <button type="button" class="preset-pill-btn active" data-hrate="8.50">8.50% (Benchmark)</button>
              <button type="button" class="preset-pill-btn" data-hrate="8.75">8.75% (HDFC/ICICI)</button>
              <button type="button" class="preset-pill-btn" data-hrate="9.25">9.25%</button>
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label">Loan Tenure</label>
            <div class="preset-pills" id="mortgageTermPills" style="margin-top:0.35rem;">
              <button type="button" class="preset-pill-btn" data-term="10">10 Years</button>
              <button type="button" class="preset-pill-btn" data-term="15">15 Years</button>
              <button type="button" class="preset-pill-btn active" data-term="20">20 Years</button>
              <button type="button" class="preset-pill-btn" data-term="25">25 Years</button>
              <button type="button" class="preset-pill-btn" data-term="30">30 Years</button>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcMortgage">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Calculate Home Loan EMI &amp; Tax Benefits
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Home Loan Repayment Estimate</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Monthly Home Loan EMI</div>
            <div class="primary-result-value" id="resMonthlyPayment">${curr}34,713</div>
            <div class="primary-result-sub" id="resMortgageSub">RBI Monthly Reducing Balance for 20 Years (240 EMIs)</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Loan Principal Amount</div>
              <div class="metric-stat-val" id="resPI">${curr}40,00,000</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Total Interest Payable</div>
              <div class="metric-stat-val" id="resTotalInterest">${curr}43,31,104</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Total Amount Payable</div>
              <div class="metric-stat-val" id="resTotalPayments">${curr}83,31,104</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot indigo"></span>Down Payment Amount</div>
              <div class="metric-stat-val" id="resDownPaymentVal">${curr}10,00,000</div>
            </div>
          </div>

          <div class="visual-breakdown-wrap">
            <div class="breakdown-title-row">
              <span>Principal vs Total Interest Breakdown</span>
              <span id="resLoanAmount">Loan: ${curr}40,00,000</span>
            </div>
            <div class="stacked-bar-container">
              <div class="bar-segment blue" id="barPI" style="width: 48%;"></div>
              <div class="bar-segment amber" id="barTax" style="width: 52%;"></div>
            </div>
            <div class="breakdown-legend">
              <span class="legend-item"><span class="metric-dot blue"></span>Principal (<span id="pctPI">48%</span>)</span>
              <span class="legend-item"><span class="metric-dot amber"></span>Total Interest (<span id="pctTax">52%</span>)</span>
            </div>
          </div>

          <!-- Indian Income Tax Deductions (Section 24b & 80C) -->
          <div class="indian-tax-perk-box" style="margin-top:1.25rem; padding:0.9rem 1rem; background:rgba(37,99,235,0.04); border:1px solid #bfdbfe; border-radius:10px;">
            <div style="font-size:0.85rem; font-weight:700; color:var(--blue-800); margin-bottom:0.4rem; display:flex; align-items:center; gap:0.4rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              Indian Income Tax Deductions (Sections 24b &amp; 80C)
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; font-size:0.8rem; color:var(--slate-700);">
              <div>Sec 24(b) Interest: <strong id="resSec24b" style="color:var(--emerald-700); font-weight:700;">${curr}2,00,000</strong> (Max ₹2L)</div>
              <div>Sec 80C Principal: <strong id="resSec80c" style="color:var(--emerald-700); font-weight:700;">${curr}79,452</strong> (Max ₹1.5L)</div>
            </div>
            <div style="font-size:0.82rem; font-weight:700; color:var(--blue-700); margin-top:0.4rem;" id="resTaxShieldNotice">
              Est. Annual Tax Saved: ${curr}87,189 (at 30% slab + 4% cess)
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyMortgage">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              Copy EMI
            </button>
            <button type="button" class="btn-result-action" id="btnSaveMortgage">Save to History</button>
          </div>
        </div>
      </div>

      <div class="calc-table-wrap">
        <div style="padding:1.25rem 1.5rem; border-bottom:1px solid var(--slate-200); font-weight:700; font-size:1.05rem; color:var(--slate-900);">
          Loan Amortization Milestone Schedule (RBI Reducing Balance Method)
        </div>
        <table class="calc-data-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Principal Repaid</th>
              <th>Interest Paid</th>
              <th>Outstanding Loan Balance</th>
            </tr>
          </thead>
          <tbody id="mortgageScheduleTable"></tbody>
        </table>
      </div>
    `;
  },

  // 3. Indian Mutual Fund SIP Calculator Template (SEBI & AMFI Compliant)
  getSipTemplate(calc) {
    const curr = this.activeCurrency;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">SIP Investment Parameters</span>
            <button type="button" class="btn-reset-calc" id="btnResetSip">Reset</button>
          </div>

          <!-- SEBI/AMFI Compliance Banner -->
          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:center; gap:0.5rem; margin-bottom:1.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span><strong>Indian Mutual Funds:</strong> Systematic Investment Plan (SIP) following SEBI/AMFI disclosure norms with Annuity Due and Ordinary Annuity models.</span>
          </div>

          <!-- Monthly SIP Investment Amount -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="sipMonthly">Monthly SIP Amount</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valSipMonthly">${curr}5,000 / month</span>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="sipMonthly" class="calc-input has-prefix" value="5000" min="100" max="1000000" step="500">
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderSipMonthly" class="calc-range-slider" value="5000" min="500" max="100000" step="500">
            </div>
            <div class="preset-pills" id="sipAmountPresets">
              <button type="button" class="preset-pill-btn" data-amt="2500">₹2.5k</button>
              <button type="button" class="preset-pill-btn active" data-amt="5000">₹5,000</button>
              <button type="button" class="preset-pill-btn" data-amt="10000">₹10,000</button>
              <button type="button" class="preset-pill-btn" data-amt="25000">₹25,000</button>
              <button type="button" class="preset-pill-btn" data-amt="50000">₹50,000</button>
            </div>
          </div>

          <!-- Investment Contribution Timing (Requirement 1) -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label">Investment Timing Assumption</label>
              <span style="font-size:0.75rem; color:var(--slate-500);" id="timingExplainer">Compounded from day 1</span>
            </div>
            <div class="preset-pills" id="sipTimingPills">
              <button type="button" class="preset-pill-btn active" data-timing="beginning">
                🗓️ Beginning of Month (Annuity Due)
              </button>
              <button type="button" class="preset-pill-btn" data-timing="end">
                🏁 End of Month (Ordinary Annuity)
              </button>
            </div>
            <input type="hidden" id="sipTiming" value="beginning">
            <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.35rem; line-height:1.4;">
              * <strong>Annuity Due:</strong> Reflects typical Indian auto-debit dates (1st–10th) where instalments compound for the full month.
            </div>
          </div>

          <!-- Investment Duration: Years and Months (Requirement 2) -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="sipYears">Investment Horizon</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valSipDuration">15 Years (180 Instalments)</span>
            </div>
            <div style="display:grid; grid-template-columns: 1.8fr 1.2fr; gap:0.75rem;">
              <div class="calc-input-wrapper">
                <input type="number" id="sipYears" class="calc-input has-suffix" value="15" min="1" max="40" step="1">
                <span class="calc-input-affix suffix">Years</span>
              </div>
              <div class="calc-input-wrapper">
                <select id="sipMonths" class="calc-input">
                  <option value="0" selected>+ 0 Months</option>
                  <option value="1">+ 1 Month</option>
                  <option value="2">+ 2 Months</option>
                  <option value="3">+ 3 Months</option>
                  <option value="4">+ 4 Months</option>
                  <option value="5">+ 5 Months</option>
                  <option value="6">+ 6 Months</option>
                  <option value="7">+ 7 Months</option>
                  <option value="8">+ 8 Months</option>
                  <option value="9">+ 9 Months</option>
                  <option value="10">+ 10 Months</option>
                  <option value="11">+ 11 Months</option>
                </select>
              </div>
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderSipYears" class="calc-range-slider" value="15" min="1" max="35" step="1">
            </div>
            <div class="preset-pills" id="sipTenurePresets">
              <button type="button" class="preset-pill-btn" data-years="5">5 Yrs</button>
              <button type="button" class="preset-pill-btn" data-years="10">10 Yrs</button>
              <button type="button" class="preset-pill-btn active" data-years="15">15 Yrs</button>
              <button type="button" class="preset-pill-btn" data-years="20">20 Yrs</button>
              <button type="button" class="preset-pill-btn" data-years="25">25 Yrs</button>
            </div>
          </div>

          <!-- Expected Annual Return Rate -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="sipReturn">Expected Return Rate (CAGR p.a.)</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valSipReturn">12.0% p.a.</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="sipReturn" class="calc-input has-suffix" value="12" min="0" max="30" step="0.5">
              <span class="calc-input-affix suffix">% p.a.</span>
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderSipReturn" class="calc-range-slider" value="12" min="1" max="25" step="0.5">
            </div>
            <div class="preset-pills" id="sipReturnPresets">
              <button type="button" class="preset-pill-btn" data-return="8">8% (Conservative)</button>
              <button type="button" class="preset-pill-btn active" data-return="12">12% (Nifty Index Benchmark)</button>
              <button type="button" class="preset-pill-btn" data-return="15">15% (Aggressive Equity)</button>
            </div>
          </div>

          <!-- Annual Step-Up SIP -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="sipStepUp">Annual Step-Up (% Top-Up Every Year)</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valSipStepUp">0% p.a.</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="sipStepUp" class="calc-input has-suffix" value="0" min="0" max="25" step="1">
              <span class="calc-input-affix suffix">% p.a.</span>
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderSipStepUp" class="calc-range-slider" value="0" min="0" max="20" step="1">
            </div>
            <div class="preset-pills" id="sipStepUpPresets">
              <button type="button" class="preset-pill-btn active" data-stepup="0">0% (Fixed)</button>
              <button type="button" class="preset-pill-btn" data-stepup="5">5%</button>
              <button type="button" class="preset-pill-btn" data-stepup="10">10% (Salary Hike)</button>
              <button type="button" class="preset-pill-btn" data-stepup="15">15%</button>
            </div>
          </div>

          <!-- Inflation Rate Parameter -->
          <div class="calc-form-group" style="margin-bottom:0;">
            <div class="calc-label-row">
              <label class="calc-label" for="sipInflation">Inflation Benchmark (for Purchasing Power)</label>
              <span style="font-size:0.75rem; color:var(--slate-500);">Standard Indian CPI: 6.0%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="sipInflation" class="calc-input has-suffix" value="6.0" min="0" max="15" step="0.5">
              <span class="calc-input-affix suffix">% p.a.</span>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcSip">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Calculate Mutual Fund SIP Returns
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">SIP Wealth Projection</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <!-- Primary Result Box -->
          <div class="primary-result-box">
            <div class="primary-result-label">Estimated Maturity Corpus</div>
            <div class="primary-result-value" id="resSipMaturity">${curr}25,22,880</div>
            <div class="primary-result-sub" id="resSipWealthGain">Estimated Wealth Gain: ${curr}16,22,880</div>
          </div>

          <!-- Secondary Metrics Grid -->
          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Total Amount Invested</div>
              <div class="metric-stat-val" id="resSipInvested">${curr}9,00,000</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Wealth Gained</div>
              <div class="metric-stat-val" id="resSipReturns">${curr}16,22,880</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Return Multiple</div>
              <div class="metric-stat-val" id="resSipMultiple">2.8x</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot indigo"></span>Real Purchasing Power</div>
              <div class="metric-stat-val" id="resSipInflationVal">${curr}10,52,700</div>
            </div>
          </div>

          <!-- Interactive Donut Chart Component (Requirement 5) -->
          <div class="sip-donut-wrapper">
            <div class="sip-donut-chart">
              <svg viewBox="0 0 120 120">
                <circle class="sip-donut-circle-bg" cx="60" cy="60" r="48"></circle>
                <circle class="sip-donut-segment-invested" id="donutInvested" cx="60" cy="60" r="48" stroke-dasharray="108 301.59" stroke-dashoffset="0"></circle>
                <circle class="sip-donut-segment-returns" id="donutReturns" cx="60" cy="60" r="48" stroke-dasharray="193 301.59" stroke-dashoffset="-108"></circle>
              </svg>
              <div class="sip-donut-center-text">
                <div class="sip-donut-multiple" id="donutMultiple">2.8x</div>
                <div class="sip-donut-sub">Wealth</div>
              </div>
            </div>

            <div class="sip-donut-legend">
              <div class="sip-legend-row">
                <span class="sip-legend-label">
                  <span class="metric-dot blue"></span>
                  <span>Invested Capital</span>
                </span>
                <span class="sip-legend-val" id="donutTextInvested">36% (₹9,00,000)</span>
              </div>
              <div class="sip-legend-row">
                <span class="sip-legend-label">
                  <span class="metric-dot emerald"></span>
                  <span>Compounded Returns</span>
                </span>
                <span class="sip-legend-val" id="donutTextReturns">64% (₹16,22,880)</span>
              </div>
              <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.25rem;" id="sipTimingSummary">
                Model: Annuity Due (Beginning of Month)
              </div>
            </div>
          </div>

          <!-- Inflation Adjusted Future Value Callout (Requirement 2) -->
          <div class="sip-inflation-box">
            <div class="sip-inflation-icon">🛡️</div>
            <div>
              <div class="sip-inflation-title">Inflation-Adjusted Purchasing Power</div>
              <div class="sip-inflation-desc" id="sipInflationDesc">
                Factoring in a 6.0% annual inflation rate, your future corpus of <strong>₹25,22,880</strong> will have the real purchasing power of approximately <strong>₹10,52,700</strong> in today's money.
              </div>
            </div>
          </div>

          <!-- Scenario Comparison Grid (Requirement 2) -->
          <div style="margin-top:1.5rem;">
            <div style="font-size:0.85rem; font-weight:700; color:var(--slate-800); margin-bottom:0.6rem;">Return Scenario Sensitivity Analysis</div>
            <div class="sip-scenarios-grid">
              <div class="sip-scenario-card" id="scenConservative">
                <span class="sip-scenario-badge">8% Conservative</span>
                <div class="sip-scenario-val" id="scenValCons">₹17.3L</div>
                <div class="sip-scenario-returns" id="scenGainCons">Gain: ₹8.3L (1.9x)</div>
              </div>
              <div class="sip-scenario-card active-scenario" id="scenModerate">
                <span class="sip-scenario-badge">12% Index Benchmark</span>
                <div class="sip-scenario-val" id="scenValMod">₹25.2L</div>
                <div class="sip-scenario-returns" id="scenGainMod">Gain: ₹16.2L (2.8x)</div>
              </div>
              <div class="sip-scenario-card" id="scenAggressive">
                <span class="sip-scenario-badge">15% Active Equity</span>
                <div class="sip-scenario-val" id="scenValAgg">₹33.9L</div>
                <div class="sip-scenario-returns" id="scenGainAgg">Gain: ₹24.9L (3.8x)</div>
              </div>
            </div>
          </div>

          <!-- Capital Gains Tax Guide (Requirement 4) -->
          <div class="sip-tax-card">
            <div class="sip-tax-header">
              <span>⚖️ Capital Gains Tax Estimate (Section 112A, Finance Act 2024)</span>
              <span class="calc-card-badge" style="background:#fef3c7; color:#92400e;">FY 2024-25 & 2025-26</span>
            </div>
            <div style="font-size:0.78rem; line-height:1.5; color:var(--slate-600);" id="sipTaxDesc">
              For equity-oriented mutual funds held &gt; 12 months, Long-Term Capital Gains (LTCG) are taxed at <strong>12.5%</strong> on gains exceeding <strong>₹1.25 Lakhs</strong> per financial year (plus 4% cess). Estimated tax on redemption: <strong id="resSipTaxAmt">₹1,94,720</strong>. Estimated post-tax corpus: <strong id="resSipPostTax">₹23,28,160</strong>.
            </div>
          </div>

          <!-- Year-by-Year Growth Table (Requirement 5) -->
          <div style="margin-top:1.5rem;">
            <div style="font-size:0.85rem; font-weight:700; color:var(--slate-800); margin-bottom:0.6rem;">Year-Wise Investment Growth & Portfolio Wealth</div>
            <div class="calc-table-wrap" style="margin-top:0;">
              <table class="calc-data-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Monthly SIP</th>
                    <th>Yearly Invested</th>
                    <th>Cumulative Capital</th>
                    <th>Wealth Gained</th>
                    <th>Year-End Corpus</th>
                  </tr>
                </thead>
                <tbody id="sipScheduleTableBody"></tbody>
              </table>
            </div>
          </div>

          <!-- SEBI & AMFI Statutory Mutual Fund Disclaimer (Requirement 4) -->
          <div class="sebi-disclaimer-card">
            <div><strong>SEBI / AMFI Statutory Mutual Fund Notice:</strong> Mutual fund investments are subject to market risks, read all scheme related documents carefully.</div>
            <div style="margin-top:0.35rem;">
              A Systematic Investment Plan (SIP) is a disciplined investment methodology (Rupee Cost Averaging), not a guaranteed financial product or fixed-return scheme. Past performance is not indicative of future NAV returns. Actual investor returns are subject to market volatility, Total Expense Ratio (TER), exit loads, STT, and applicable taxes.
            </div>
            <div class="sebi-disclaimer-links">
              <a href="https://www.amfiindia.com" target="_blank" rel="noopener noreferrer">Association of Mutual Funds in India (AMFI) &rarr;</a>
              <a href="https://www.sebi.gov.in" target="_blank" rel="noopener noreferrer">Securities and Exchange Board of India (SEBI) &rarr;</a>
            </div>
          </div>

          <div class="results-actions-row" style="margin-top:1.5rem;">
            <button type="button" class="btn-result-action primary" id="btnCopySip">Copy SIP Plan</button>
            <button type="button" class="btn-result-action" id="btnSaveSip">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 4. Loan EMI Template (RBI Reducing Balance Method)
  getLoanTemplate(calc) {
    const curr = this.activeCurrency;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Loan Parameters</span>
            <button type="button" class="btn-reset-calc" id="btnResetLoan">Reset</button>
          </div>

          <!-- RBI Standard Banner -->
          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:center; gap:0.5rem; margin-bottom:1.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span><strong>RBI Standard:</strong> EMI computed per RBI Monthly Reducing Balance method for personal, auto, and term loans.</span>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="loanAmount">Loan Amount</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valLoanAmount">${curr}5,00,000</span>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="loanAmount" class="calc-input has-prefix" value="500000" min="10000" max="10000000" step="10000">
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderLoanAmount" class="calc-range-slider" value="500000" min="25000" max="5000000" step="25000">
            </div>
            <div class="preset-pills" id="loanAmountPresets">
              <button type="button" class="preset-pill-btn" data-lamt="100000">₹1 Lakh</button>
              <button type="button" class="preset-pill-btn" data-lamt="300000">₹3 Lakhs</button>
              <button type="button" class="preset-pill-btn active" data-lamt="500000">₹5 Lakhs</button>
              <button type="button" class="preset-pill-btn" data-lamt="1000000">₹10 Lakhs</button>
              <button type="button" class="preset-pill-btn" data-lamt="2000000">₹20 Lakhs</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="loanRate">Interest Rate (Annual %)</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valLoanRate">10.50%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="loanRate" class="calc-input has-suffix" value="10.5" min="4" max="25" step="0.1">
              <span class="calc-input-affix suffix">%</span>
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderLoanRate" class="calc-range-slider" value="10.5" min="6.5" max="20" step="0.25">
            </div>
            <div class="preset-pills" id="loanRatePresets">
              <button type="button" class="preset-pill-btn" data-lrate="8.50">8.5% (Car Loan)</button>
              <button type="button" class="preset-pill-btn active" data-lrate="10.50">10.5% (Personal)</button>
              <button type="button" class="preset-pill-btn" data-lrate="12.50">12.5%</button>
              <button type="button" class="preset-pill-btn" data-lrate="15.00">15.0%</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="loanTenure">Tenure (Years)</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valLoanTenure">5 Years (60 Months)</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="loanTenure" class="calc-input has-suffix" value="5" min="1" max="15" step="1">
              <span class="calc-input-affix suffix">Years</span>
            </div>
            <div class="preset-pills" id="loanTenurePresets">
              <button type="button" class="preset-pill-btn" data-loanterm="1">1 Year</button>
              <button type="button" class="preset-pill-btn" data-loanterm="2">2 Years</button>
              <button type="button" class="preset-pill-btn" data-loanterm="3">3 Years</button>
              <button type="button" class="preset-pill-btn active" data-loanterm="5">5 Years</button>
              <button type="button" class="preset-pill-btn" data-loanterm="7">7 Years</button>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcLoan">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Calculate Loan EMI (RBI Method)
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Monthly Installment</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Monthly EMI Payment</div>
            <div class="primary-result-value" id="resLoanEmi">${curr}10,747</div>
            <div class="primary-result-sub" id="resLoanSub">Fixed monthly reducing balance EMI for 60 months</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Principal Amount</div>
              <div class="metric-stat-val" id="resLoanPrincipal">${curr}5,00,000</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Total Interest</div>
              <div class="metric-stat-val" id="resLoanInterest">${curr}1,44,817</div>
            </div>
            <div class="metric-stat-box" style="grid-column: span 2;">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Total Amount Payable</div>
              <div class="metric-stat-val" id="resLoanTotal">${curr}6,44,817</div>
            </div>
          </div>

          <div class="visual-breakdown-wrap">
            <div class="breakdown-title-row">
              <span>Principal vs Interest Ratio</span>
              <span id="loanRatioText">Principal: 78% | Interest: 22%</span>
            </div>
            <div class="stacked-bar-container">
              <div class="bar-segment blue" id="barLoanPrincipal" style="width: 78%;"></div>
              <div class="bar-segment amber" id="barLoanInterest" style="width: 22%;"></div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyLoan">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveLoan">Save to History</button>
          </div>
        </div>
      </div>

      <div class="calc-table-wrap">
        <div style="padding:1.25rem 1.5rem; border-bottom:1px solid var(--slate-200); font-weight:700; font-size:1.05rem; color:var(--slate-900);">
          Loan Amortization Milestone Schedule (RBI Reducing Balance Method)
        </div>
        <table class="calc-data-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Principal Repaid</th>
              <th>Interest Paid</th>
              <th>Outstanding Loan Balance</th>
            </tr>
          </thead>
              <th>Outstanding Loan Balance</th>
            </tr>
          </thead>
          <tbody id="loanScheduleTableBody"></tbody>
        </table>
      </div>
    `;
  },

  // 5. BMI Calculator Template
  getBmiTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Body Measurements</span>
            <div class="unit-switcher-row" style="margin-bottom:0;">
              <button class="unit-switch-btn active" id="btnBmiMetric">Metric (kg, cm)</button>
              <button class="unit-switch-btn" id="btnBmiImperial">US (lbs, ft-in)</button>
            </div>
          </div>

          <div id="bmiMetricInputs">
            <div class="calc-form-group">
              <div class="calc-label-row">
                <label class="calc-label" for="bmiHeightCm">Height (cm)</label>
                <span style="font-weight:700; color:var(--blue-700);" id="valBmiHeight">175 cm</span>
              </div>
              <div class="calc-input-wrapper">
                <input type="number" id="bmiHeightCm" class="calc-input has-suffix" value="175" min="100" max="240">
                <span class="calc-input-affix suffix">cm</span>
              </div>
              <div class="calc-slider-wrap">
                <input type="range" id="sliderBmiHeight" class="calc-range-slider" value="175" min="120" max="220">
              </div>
            </div>

            <div class="calc-form-group">
              <div class="calc-label-row">
                <label class="calc-label" for="bmiWeightKg">Weight (kg)</label>
                <span style="font-weight:700; color:var(--blue-700);" id="valBmiWeight">70 kg</span>
              </div>
              <div class="calc-input-wrapper">
                <input type="number" id="bmiWeightKg" class="calc-input has-suffix" value="70" min="30" max="250">
                <span class="calc-input-affix suffix">kg</span>
              </div>
              <div class="calc-slider-wrap">
                <input type="range" id="sliderBmiWeight" class="calc-range-slider" value="70" min="35" max="160">
              </div>
            </div>
          </div>

          <div id="bmiImperialInputs" style="display:none;">
            <div class="calc-form-group">
              <label class="calc-label">Height (Feet & Inches)</label>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
                <div class="calc-input-wrapper">
                  <input type="number" id="bmiHeightFt" class="calc-input has-suffix" value="5" min="3" max="8">
                  <span class="calc-input-affix suffix">ft</span>
                </div>
                <div class="calc-input-wrapper">
                  <input type="number" id="bmiHeightIn" class="calc-input has-suffix" value="9" min="0" max="11">
                  <span class="calc-input-affix suffix">in</span>
                </div>
              </div>
            </div>

            <div class="calc-form-group">
              <label class="calc-label" for="bmiWeightLbs">Weight (lbs)</label>
              <div class="calc-input-wrapper">
                <input type="number" id="bmiWeightLbs" class="calc-input has-suffix" value="154" min="60" max="500">
                <span class="calc-input-affix suffix">lbs</span>
              </div>
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label">Age & Biological Sex</label>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem;">
              <input type="number" id="bmiAge" class="calc-input" value="28" placeholder="Age" min="10" max="100">
              <select id="bmiGender" class="calc-input">
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">BMI Assessment</span>
            <span class="results-badge-live"><span class="live-pulse"></span>WHO Standard</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Body Mass Index</div>
            <div class="primary-result-value" id="resBmiScore">22.9</div>
            <div class="primary-result-sub" id="resBmiCategory" style="font-weight:700; color:var(--emerald-600);">Normal weight</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Min Healthy Weight</div>
              <div class="metric-stat-val" id="resBmiMin">56.7 kg</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Max Healthy Weight</div>
              <div class="metric-stat-val" id="resBmiMax">76.3 kg</div>
            </div>
          </div>

          <div style="background:var(--slate-50); border:1px solid var(--slate-200); border-radius:var(--radius-md); padding:1rem;">
            <div style="font-size:0.78rem; font-weight:700; color:var(--slate-700); margin-bottom:0.25rem;">Clinical Guidance:</div>
            <div style="font-size:0.85rem; color:var(--slate-600); line-height:1.45;" id="resBmiAdvice">
              You maintain a healthy weight for your height. Keep up a balanced diet and regular physical activity.
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyBmi">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveBmi">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 6. Percentage Calculator Template
  getPercentageTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Percentage Mode</span>
          </div>

          <div class="preset-pills" id="pctModePills" style="margin-bottom:1.5rem;">
            <button class="preset-pill-btn active" data-pctmode="what-is">What is X% of Y?</button>
            <button class="preset-pill-btn" data-pctmode="is-what-percent">X is what % of Y?</button>
            <button class="preset-pill-btn" data-pctmode="increase-decrease">% Increase / Decrease</button>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" id="pctLabel1">Value X (Percentage %)</label>
            <div class="calc-input-wrapper">
              <input type="number" id="pctVal1" class="calc-input" value="15" step="any">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" id="pctLabel2">Value Y (Base Number)</label>
            <div class="calc-input-wrapper">
              <input type="number" id="pctVal2" class="calc-input" value="200" step="any">
            </div>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Calculated Result</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label" id="resPctLabel">15% of 200</div>
            <div class="primary-result-value" id="resPctValue">30</div>
            <div class="primary-result-sub" id="resPctSub">Calculated instantly</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Metric 1</div>
              <div class="metric-stat-val" id="resPctSec1">Difference: 170</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Metric 2</div>
              <div class="metric-stat-val" id="resPctSec2">Ratio: 0.150</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyPct">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSavePct">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 7. Universal & Dedicated Unit Converter Template
  getUnitConverterTemplate(calc, slug) {
    let initialCat = 'length';
    if (slug === 'volume-converter') initialCat = 'volume';
    else if (slug === 'weight-converter') initialCat = 'weight';
    else if (slug === 'temperature-converter') initialCat = 'temperature';
    else if (slug === 'area-converter') initialCat = 'area';
    else if (slug === 'speed-converter') initialCat = 'speed';
    else if (slug === 'length-converter') initialCat = 'length';
    else {
      const match = (window.location.hash || '').match(/[?&](?:unit|cat)=([a-z]+)/i);
      if (match) initialCat = match[1].toLowerCase();
    }

    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">${calc.title || 'Unit Conversion'}</span>
          </div>

          <!-- Converter Categories Across Metrics -->
          <div class="unit-category-pills" id="unitCategoryPills" role="tablist" aria-label="Converter Categories Across Metrics">
            <button type="button" class="unit-category-pill ${initialCat === 'length' ? 'active' : ''}" data-cat="length" data-slug="length-converter">📏 Length</button>
            <button type="button" class="unit-category-pill ${initialCat === 'volume' ? 'active' : ''}" data-cat="volume" data-slug="volume-converter">🧪 Volume</button>
            <button type="button" class="unit-category-pill ${initialCat === 'weight' ? 'active' : ''}" data-cat="weight" data-slug="weight-converter">⚖️ Weight</button>
            <button type="button" class="unit-category-pill ${initialCat === 'temperature' ? 'active' : ''}" data-cat="temperature" data-slug="temperature-converter">🌡️ Temperature</button>
            <button type="button" class="unit-category-pill ${initialCat === 'area' ? 'active' : ''}" data-cat="area" data-slug="area-converter">📐 Area</button>
            <button type="button" class="unit-category-pill ${initialCat === 'speed' ? 'active' : ''}" data-cat="speed" data-slug="speed-converter">⚡ Speed</button>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="unitCategorySelect">Measurement Category</label>
            <select id="unitCategorySelect" class="calc-input">
              <option value="length" ${initialCat === 'length' ? 'selected' : ''}>Length & Distance</option>
              <option value="volume" ${initialCat === 'volume' ? 'selected' : ''}>Volume & Liquid</option>
              <option value="weight" ${initialCat === 'weight' ? 'selected' : ''}>Weight & Mass</option>
              <option value="temperature" ${initialCat === 'temperature' ? 'selected' : ''}>Temperature</option>
              <option value="area" ${initialCat === 'area' ? 'selected' : ''}>Area & Land</option>
              <option value="speed" ${initialCat === 'speed' ? 'selected' : ''}>Speed & Velocity</option>
            </select>
          </div>

          <div class="unit-converter-box">
            <div class="calc-form-group" style="margin-bottom:0;">
              <label class="calc-label" for="unitFromVal">From Value</label>
              <input type="number" id="unitFromVal" class="calc-input" value="10" step="any" style="margin-bottom:0.5rem;">
              <select id="unitFromUnit" class="calc-input" aria-label="From Unit"></select>
            </div>

            <button type="button" class="unit-swap-btn" id="btnSwapUnits" title="Swap units" aria-label="Swap units">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16"></path></svg>
            </button>

            <div class="calc-form-group" style="margin-bottom:0;">
              <label class="calc-label" for="unitToValDisplay">To Unit</label>
              <input type="text" id="unitToValDisplay" class="calc-input" value="32.8084" readonly style="margin-bottom:0.5rem; background:var(--blue-50); font-weight:700; color:var(--blue-800);">
              <select id="unitToUnit" class="calc-input" aria-label="To Unit"></select>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcUnit" style="margin-top:1.25rem;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Convert Units
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Conversion Result</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label" id="resUnitLabel">Converted Value</div>
            <div class="primary-result-value" id="resUnitPrimary">32.8084 ft</div>
            <div class="primary-result-sub" id="resUnitFormula">1 m = 3.28084 ft</div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyUnit">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveUnit">Save to History</button>
          </div>

          <!-- Equivalents Across Metrics -->
          <div class="unit-matrix-wrap">
            <div style="font-size:0.8rem; font-weight:700; color:var(--slate-700); margin-bottom:0.6rem; text-transform:uppercase; letter-spacing:0.04em; display:flex; align-items:center; justify-content:space-between;">
              <span>Equivalents Across Metrics</span>
              <span style="font-size:0.72rem; color:var(--slate-400); font-weight:500;">Instant Reference</span>
            </div>
            <div class="unit-matrix-grid" id="unitMatrixGrid"></div>
          </div>
        </div>
      </div>
    `;
  },

  // 8. Tip & Bill Split Template
  getTipTemplate(calc) {
    const curr = this.activeCurrency;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Bill & Gratuity</span>
            <button type="button" class="btn-reset-calc" id="btnResetTip">Reset</button>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="tipBillAmount">Bill Amount</label>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="tipBillAmount" class="calc-input has-prefix" value="85.00" step="0.5">
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="tipPercentVal">Tip Percentage</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valTipPercent">18%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="tipPercentVal" class="calc-input has-suffix" value="18" min="0" max="100">
              <span class="calc-input-affix suffix">%</span>
            </div>
            <div class="preset-pills" id="tipPresetPills">
              <button class="preset-pill-btn" data-tip="10">10%</button>
              <button class="preset-pill-btn" data-tip="15">15%</button>
              <button class="preset-pill-btn active" data-tip="18">18%</button>
              <button class="preset-pill-btn" data-tip="20">20%</button>
              <button class="preset-pill-btn" data-tip="25">25%</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="tipPeopleCount">Number of People</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valTipPeople">3 People</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="tipPeopleCount" class="calc-input" value="3" min="1" max="50">
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderTipPeople" class="calc-range-slider" value="3" min="1" max="20" step="1">
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:0.6rem; margin-top:1rem;">
            <input type="checkbox" id="tipRoundUp" style="width:18px; height:18px; cursor:pointer;">
            <label for="tipRoundUp" style="font-size:0.9rem; font-weight:600; color:var(--slate-700); cursor:pointer;">
              Round up total bill to nearest dollar
            </label>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Split Breakdown</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Total Per Person</div>
            <div class="primary-result-value" id="resTipPerPerson">${curr}33.43</div>
            <div class="primary-result-sub" id="resTipSub">Tip per person: ${curr}5.10</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Total Gratuity Tip</div>
              <div class="metric-stat-val" id="resTipTotal">${curr}15.30</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Total Bill with Tip</div>
              <div class="metric-stat-val" id="resTipBillTotal">${curr}100.30</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyTip">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveTip">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 9. Scientific Calculator Template
  getScientificTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Scientific Functions</span>
            <button class="unit-switch-btn active" id="btnSciAngleMode">DEG</button>
          </div>

          <div class="keypad-display-screen" style="margin-bottom:1rem;">
            <div class="display-main-line" id="sciScreen">0</div>
          </div>

          <div class="scientific-grid">
            <button class="sci-btn" data-sci="sin">sin</button>
            <button class="sci-btn" data-sci="cos">cos</button>
            <button class="sci-btn" data-sci="tan">tan</button>
            <button class="sci-btn" data-sci="sqrt">√x</button>
            <button class="sci-btn" data-sci="pow2">x²</button>

            <button class="sci-btn" data-sci="asin">asin</button>
            <button class="sci-btn" data-sci="acos">acos</button>
            <button class="sci-btn" data-sci="atan">atan</button>
            <button class="sci-btn" data-sci="log">log</button>
            <button class="sci-btn" data-sci="ln">ln</button>

            <button class="sci-btn" data-sci="pi">π</button>
            <button class="sci-btn" data-sci="e">e</button>
            <button class="sci-btn" data-sci="fact">n!</button>
            <button class="sci-btn" data-sci="inv">1/x</button>
            <button class="sci-btn" data-sci="clear" style="color:var(--rose-600); font-weight:700;">AC</button>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Evaluation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Result</div>
            <div class="primary-result-value" id="resSciEval">0</div>
            <div class="primary-result-sub" id="resSciNote">Scientific precision standard</div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopySci">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveSci">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 10. Fractions Template
  getFractionsTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Fraction Values</span>
          </div>

          <div class="fraction-row">
            <div class="fraction-box">
              <input type="number" id="fracNum1" class="calc-input" value="1" placeholder="Num" style="text-align:center;">
              <div class="fraction-bar"></div>
              <input type="number" id="fracDen1" class="calc-input" value="2" placeholder="Den" style="text-align:center;">
            </div>

            <select id="fracOp" class="fraction-op-select">
              <option value="+">+</option>
              <option value="-">−</option>
              <option value="*">×</option>
              <option value="/">÷</option>
            </select>

            <div class="fraction-box">
              <input type="number" id="fracNum2" class="calc-input" value="3" placeholder="Num" style="text-align:center;">
              <div class="fraction-bar"></div>
              <input type="number" id="fracDen2" class="calc-input" value="4" placeholder="Den" style="text-align:center;">
            </div>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Reduced Fraction</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Simplified Answer</div>
            <div class="primary-result-value" id="resFracImproper">5/4</div>
            <div class="primary-result-sub" id="resFracMixed">Mixed Number: 1 1/4</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box" style="grid-column: span 2;">
              <div class="metric-stat-label">Decimal Approximation</div>
              <div class="metric-stat-val" id="resFracDecimal">1.2500</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyFrac">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveFrac">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 11. Age Calculator Template
  getAgeTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Date of Birth</span>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="ageBirthDate">Your Date of Birth</label>
            <div class="calc-input-wrapper">
              <input type="date" id="ageBirthDate" class="calc-input" value="1995-06-15">
            </div>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Chronological Age</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Exact Age</div>
            <div class="primary-result-value" id="resAgeYears">31 Years</div>
            <div class="primary-result-sub" id="resAgeMonthsDays">4 months, 16 days</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Total Days Lived</div>
              <div class="metric-stat-val" id="resAgeTotalDays">11,460</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Day You Were Born</div>
              <div class="metric-stat-val" id="resAgeBornDay">Thursday</div>
            </div>
            <div class="metric-stat-box" style="grid-column: span 2;">
              <div class="metric-stat-label">Next Birthday Countdown</div>
              <div class="metric-stat-val" id="resAgeNextBday">227 Days Remaining</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyAge">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveAge">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 12. Discount Template
  getDiscountTemplate(calc) {
    const curr = this.activeCurrency;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Discount Parameters</span>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="discPrice">Original Price</label>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="discPrice" class="calc-input has-prefix" value="120" step="1">
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="discPercent">Discount Percentage</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valDiscPercent">25%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="discPercent" class="calc-input has-suffix" value="25" min="0" max="100">
              <span class="calc-input-affix suffix">%</span>
            </div>
            <div class="preset-pills">
              <button class="preset-pill-btn" data-disc="10">10%</button>
              <button class="preset-pill-btn" data-disc="20">20%</button>
              <button class="preset-pill-btn active" data-disc="25">25%</button>
              <button class="preset-pill-btn" data-disc="50">50%</button>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="calc-form-group">
              <label class="calc-label" for="discCoupon">Extra Coupon Off</label>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">${curr}</span>
                <input type="number" id="discCoupon" class="calc-input has-prefix" value="10">
              </div>
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="discTax">Sales Tax</label>
              <div class="calc-input-wrapper">
                <input type="number" id="discTax" class="calc-input has-suffix" value="8.5" step="0.1">
                <span class="calc-input-affix suffix">%</span>
              </div>
            </div>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Final Cost</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Final Checkout Price</div>
            <div class="primary-result-value" id="resDiscFinal">${curr}86.80</div>
            <div class="primary-result-sub" id="resDiscSavings" style="color:var(--emerald-600); font-weight:700;">You Save: ${curr}40.00 (33.3%)</div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyDisc">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveDisc">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 13. Salary Template
  getSalaryTemplate(calc) {
    const curr = this.activeCurrency;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Compensation Input</span>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="salaryAmount">Wage / Salary Amount</label>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="salaryAmount" class="calc-input has-prefix" value="35" step="1">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label">Pay Frequency</label>
            <select id="salaryFreq" class="calc-input">
              <option value="hourly" selected>Per Hour</option>
              <option value="weekly">Per Week</option>
              <option value="monthly">Per Month</option>
              <option value="annual">Per Year</option>
            </select>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="calc-form-group">
              <label class="calc-label" for="salaryHours">Hours / Week</label>
              <input type="number" id="salaryHours" class="calc-input" value="40" min="1" max="100">
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="salaryWeeks">Weeks / Year</label>
              <input type="number" id="salaryWeeks" class="calc-input" value="52" min="1" max="52">
            </div>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Pay Breakdown</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Gross Annual Salary</div>
            <div class="primary-result-value" id="resSalaryAnnual">${curr}72,800</div>
            <div class="primary-result-sub" id="resSalaryMonthly">Monthly: ${curr}6,067</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Hourly Rate</div>
              <div class="metric-stat-val" id="resSalaryHourly">${curr}35.00</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Weekly Pay</div>
              <div class="metric-stat-val" id="resSalaryWeekly">${curr}1,400</div>
            </div>
            <div class="metric-stat-box" style="grid-column: span 2;">
              <div class="metric-stat-label">Bi-Weekly Paycheck</div>
              <div class="metric-stat-val" id="resSalaryBiweekly">${curr}2,800</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopySalary">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveSalary">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 14. Data Storage Template
  getDataStorageTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Data Storage Parameters</span>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="dataSize">Size</label>
            <div style="display:grid; grid-template-columns:2fr 1fr; gap:0.75rem;">
              <input type="number" id="dataSize" class="calc-input" value="25" min="1">
              <select id="dataUnit" class="calc-input">
                <option value="B">Bytes</option>
                <option value="KB">KB</option>
                <option value="MB">MB</option>
                <option value="GB" selected>GB</option>
                <option value="TB">TB</option>
              </select>
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="dataSpeed">Internet Download Speed</label>
            <div class="calc-input-wrapper">
              <input type="number" id="dataSpeed" class="calc-input has-suffix" value="100">
              <span class="calc-input-affix suffix">Mbps</span>
            </div>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Conversion & Transfer</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Est. Download Duration</div>
            <div class="primary-result-value" id="resDataTime" style="font-size:2.2rem;">33m 34s</div>
            <div class="primary-result-sub">At 100 Mbps broadband speed</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Megabytes (MB)</div>
              <div class="metric-stat-val" id="resDataMB">25,600 MB</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Terabytes (TB)</div>
              <div class="metric-stat-val" id="resDataTB">0.024 TB</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyData">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveData">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 15. Compound Interest Template (Aligned with RBI Master Direction & Section 194A)
  getCompoundInterestTemplate(calc) {
    const curr = this.activeCurrency;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Fixed Deposit & Compound Growth</span>
            <button type="button" class="btn-reset-calc" id="btnResetCompound">Reset</button>
          </div>

          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:center; gap:0.5rem; margin-bottom:1.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span><strong>RBI Norms:</strong> Indian Scheduled Banks compound Fixed & Recurring Deposits Quarterly per RBI Master Direction.</span>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="compPrincipal">Initial Principal Deposit</label>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="compPrincipal" class="calc-input has-prefix" value="100000" step="5000">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="compMonthly">Monthly Recurring Addition</label>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="compMonthly" class="calc-input has-prefix" value="2000" step="500">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="compRate">Annual Interest Rate (% p.a.)</label>
            <div class="calc-input-wrapper">
              <input type="number" id="compRate" class="calc-input has-suffix" value="7.1" step="0.1">
              <span class="calc-input-affix suffix">%</span>
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="compYears">Tenure (Years)</label>
            <div class="calc-input-wrapper">
              <input type="number" id="compYears" class="calc-input has-suffix" value="5">
              <span class="calc-input-affix suffix">Years</span>
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="compFrequency">Compounding Frequency</label>
            <select id="compFrequency" class="calc-input">
              <option value="4" selected>Quarterly (4 times/yr – Indian Bank FDs & RDs per RBI)</option>
              <option value="1">Annually (1 time/yr – PPF, NSC & Sukanya Samriddhi)</option>
              <option value="2">Half-Yearly (2 times/yr – Corporate Bonds)</option>
              <option value="12">Monthly (12 times/yr)</option>
              <option value="365">Daily (365 times/yr)</option>
            </select>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcCompound">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Calculate Compound Interest & Maturity
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Projected Maturity Corpus</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Total Maturity Value</div>
            <div class="primary-result-value" id="resCompBalance">${curr}2,82,654</div>
            <div class="primary-result-sub" id="resCompGains">Total Interest Earned: ${curr}62,654</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Total Principal Invested</div>
              <div class="metric-stat-val" id="resCompDeposits">${curr}2,20,000</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Total Interest Earned</div>
              <div class="metric-stat-val" id="resCompInterest">${curr}62,654</div>
            </div>
            <div class="metric-stat-box" style="grid-column: span 2;">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Avg Annual Interest</div>
              <div class="metric-stat-val" id="resCompAnnualAvg">${curr}12,531 / yr</div>
            </div>
          </div>

          <div class="visual-breakdown-wrap">
            <div class="breakdown-title-row">
              <span>Principal vs Interest</span>
              <span id="compRatioText">Principal: 78% | Interest: 22%</span>
            </div>
            <div class="stacked-bar-container">
              <div class="bar-segment blue" id="barCompDeposits" style="width: 78%;"></div>
              <div class="bar-segment emerald" id="barCompInterest" style="width: 22%;"></div>
            </div>
          </div>

          <!-- Section 194A TDS Alert -->
          <div id="compTdsNotice" style="margin-top:1rem; padding:0.85rem 1rem; background:var(--slate-50); border:1px solid var(--slate-200); border-radius:10px; font-size:0.8rem; color:var(--slate-700); line-height:1.4;">
            <strong>ℹ️ Income Tax TDS Notice (Section 194A):</strong>
            <span id="compTdsDesc">TDS at 10% applies if annual interest from bank deposits exceeds ₹40,000 (₹50,000 for senior citizens). Submit Form 15G/15H to avoid TDS if total income is below taxable limit.</span>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyComp">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveComp">Save to History</button>
          </div>
        </div>
      </div>

      <div class="calc-table-wrap">
        <div style="padding:1.25rem 1.5rem; border-bottom:1px solid var(--slate-200); font-weight:700; font-size:1.05rem; color:var(--slate-900);">
          Yearly Growth & Compound Schedule
        </div>
        <table class="calc-data-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Total Invested</th>
              <th>Interest Accrued</th>
              <th>Closing Maturity Balance</th>
            </tr>
          </thead>
          <tbody id="compScheduleTableBody"></tbody>
        </table>
      </div>
    `;
  },

  // 16. Car Lease Template (Indian Auto Loan vs Corporate Lease)
  getCarLeaseTemplate(calc) {
    const curr = this.activeCurrency;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Vehicle & Financing Terms</span>
            <button type="button" class="btn-reset-calc" id="btnResetLease">Reset</button>
          </div>

          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:center; gap:0.5rem; margin-bottom:1.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span><strong>Indian Market:</strong> Compare RBI Reducing Balance Auto Loan EMI vs Corporate Car Lease tax shield under Section 17(2).</span>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="leasePrice">Agreed Vehicle Ex-Showroom / On-Road Price</label>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="leasePrice" class="calc-input has-prefix" value="1500000" step="25000">
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="calc-form-group">
              <label class="calc-label" for="leaseDown">Down Payment / Trade-In</label>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">${curr}</span>
                <input type="number" id="leaseDown" class="calc-input has-prefix" value="200000" step="10000">
              </div>
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="leaseResidual">Residual Buyout %</label>
              <div class="calc-input-wrapper">
                <input type="number" id="leaseResidual" class="calc-input has-suffix" value="50" min="10" max="80" step="5">
                <span class="calc-input-affix suffix">%</span>
              </div>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="calc-form-group">
              <label class="calc-label" for="leaseTerm">Tenure (Months)</label>
              <select id="leaseTerm" class="calc-input">
                <option value="24">24 Months (2 Yrs)</option>
                <option value="36" selected>36 Months (3 Yrs)</option>
                <option value="48">48 Months (4 Yrs)</option>
                <option value="60">60 Months (5 Yrs)</option>
              </select>
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="leaseMf">Money Factor / Interest</label>
              <input type="number" id="leaseMf" class="calc-input" value="0.0035" step="0.0001">
              <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.25rem;">Approx 8.4% APR (MF × 2400)</div>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcLease">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Calculate Lease vs Auto Loan EMI
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Monthly Payment & Tax Shield</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Monthly Lease Rental</div>
            <div class="primary-result-value" id="resLeaseMonthly">${curr}29,167</div>
            <div class="primary-result-sub" id="resLeaseTotal">Total Lease Cost: ${curr}12,50,000 over 36 months</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Comparative Auto Loan EMI</div>
              <div class="metric-stat-val" id="resCarLoanEmi">${curr}41,328 / mo</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Residual Vehicle Value</div>
              <div class="metric-stat-val" id="resLeaseResidual">${curr}7,50,000</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Monthly Depreciation</div>
              <div class="metric-stat-val" id="resLeaseDeprec">${curr}15,278</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot indigo"></span>Monthly Finance Rent</div>
              <div class="metric-stat-val" id="resLeaseFinance">${curr}7,175</div>
            </div>
          </div>

          <!-- Corporate Lease Tax Shield -->
          <div class="indian-tax-perk-box" style="margin-top:1.25rem; padding:1rem; background:rgba(37,99,235,0.04); border:1px solid #bfdbfe; border-radius:10px;">
            <div style="font-size:0.85rem; font-weight:700; color:var(--blue-800); margin-bottom:0.4rem; display:flex; align-items:center; gap:0.4rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              Corporate Lease Tax Perk (Section 17(2))
            </div>
            <div style="font-size:0.8rem; color:var(--slate-700); line-height:1.4;">
              If availed via Employer Car Lease Policy, pre-tax salary deduction saves approx <strong id="resCorporateTaxSavings" style="color:var(--emerald-700); font-size:0.95rem;">${curr}1,09,182</strong> in income tax annually (at 30% slab rate + cess).
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyLease">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveLease">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 17. Calorie & Macro Template
  getCalorieTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Personal Profile</span>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="calc-form-group">
              <label class="calc-label" for="calAge">Age</label>
              <input type="number" id="calAge" class="calc-input" value="30">
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="calGender">Sex</label>
              <select id="calGender" class="calc-input">
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="calc-form-group">
              <label class="calc-label" for="calWeight">Weight (kg)</label>
              <input type="number" id="calWeight" class="calc-input" value="75">
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="calHeight">Height (cm)</label>
              <input type="number" id="calHeight" class="calc-input" value="178">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label">Activity Level</label>
            <select id="calActivity" class="calc-input">
              <option value="1.2">Sedentary (Little or no exercise)</option>
              <option value="1.375" selected>Lightly Active (1-3 days/week)</option>
              <option value="1.55">Moderately Active (3-5 days/week)</option>
              <option value="1.725">Very Active (6-7 days/week)</option>
            </select>
          </div>

          <div class="calc-form-group">
            <label class="calc-label">Goal</label>
            <select id="calGoal" class="calc-input">
              <option value="cut">Weight Loss (-500 kcal)</option>
              <option value="maintain" selected>Maintain Weight</option>
              <option value="bulk">Muscle Gain (+350 kcal)</option>
            </select>
          </div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Daily Energy Target</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Target Daily Calories</div>
            <div class="primary-result-value" id="resCalTarget">2,352</div>
            <div class="primary-result-sub" id="resCalBmr">BMR: 1,710 | TDEE: 2,352 kcal</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Protein (30%)</div>
              <div class="metric-stat-val" id="resCalProtein">176 g</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Carbs (40%)</div>
              <div class="metric-stat-val" id="resCalCarbs">235 g</div>
            </div>
            <div class="metric-stat-box" style="grid-column: span 2;">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Fat (30%)</div>
              <div class="metric-stat-val" id="resCalFat">78 g</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyCal">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveCal">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 19. Income Tax Calculator Template (Indian FY 2024-25 & FY 2025-26 Provisions)
  getIncomeTaxTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Taxpayer Profile & Income</span>
            <button type="button" class="btn-reset-calc" id="btnResetTax">Reset</button>
          </div>

          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:center; gap:0.5rem; margin-bottom:1.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span><strong>Updated:</strong> Budget FY 2024-25 & FY 2025-26 with Section 115BAC & ₹75k Standard Deduction.</span>
          </div>

          <!-- Employment Classification -->
          <div class="calc-form-group">
            <label class="calc-label">Employment Type</label>
            <div class="preset-pills" id="taxEmploymentPills">
              <button type="button" class="preset-pill-btn active" data-emp="salaried">💼 Salaried Individual (₹75k Std. Ded)</button>
              <button type="button" class="preset-pill-btn" data-emp="self-employed">🏢 Self-Employed / Business</button>
            </div>
          </div>

          <!-- Age Classification -->
          <div class="calc-form-group">
            <label class="calc-label" for="taxAgeGroup">Taxpayer Age Category</label>
            <div class="calc-input-wrapper">
              <select id="taxAgeGroup" class="calc-input">
                <option value="below60" selected>General Individual (&lt; 60 Years)</option>
                <option value="senior">Senior Citizen (60 to 79 Years)</option>
                <option value="superSenior">Super Senior Citizen (80+ Years)</option>
              </select>
            </div>
          </div>

          <!-- Gross Annual Income -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="taxGross">Gross Annual Total Income</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valTaxGross">₹12,00,000</span>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">₹</span>
              <input type="number" id="taxGross" class="calc-input has-prefix" value="1200000" min="100000" max="10000000" step="25000">
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderTaxGross" class="calc-range-slider" value="1200000" min="200000" max="5000000" step="25000">
            </div>
            <div class="preset-pills" id="taxGrossPresets">
              <button type="button" class="preset-pill-btn" data-gross="750000">₹7.5 Lakhs</button>
              <button type="button" class="preset-pill-btn" data-gross="1000000">₹10 Lakhs</button>
              <button type="button" class="preset-pill-btn active" data-gross="1200000">₹12 Lakhs</button>
              <button type="button" class="preset-pill-btn" data-gross="1500000">₹15 Lakhs</button>
              <button type="button" class="preset-pill-btn" data-gross="2500000">₹25 Lakhs</button>
              <button type="button" class="preset-pill-btn" data-gross="5000000">₹50 Lakhs</button>
            </div>
          </div>

          <!-- Deductions Accordion (For Old Tax Regime) -->
          <div class="accordion-item open" id="taxDeductionsAccordion" style="border:1px solid var(--slate-200); border-radius:var(--radius-lg); margin-top:1.5rem; overflow:hidden;">
            <button type="button" class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')" style="background:var(--slate-50); padding:0.85rem 1rem; width:100%; display:flex; justify-content:space-between; align-items:center; border:none; cursor:pointer;">
              <span style="font-size:0.88rem; font-weight:700; color:var(--slate-800);">📋 Deductions & Exemptions (For Old Regime)</span>
              <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="accordion-content" style="padding:1rem;">
              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="tax80C">Section 80C (PPF, EPF, ELSS, Life Insurance)</label>
                  <span style="font-size:0.75rem; color:var(--slate-500);">Max ₹1.5L</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="tax80C" class="calc-input has-prefix" value="150000" min="0" max="150000" step="5000">
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="tax80D">Section 80D (Health Insurance: Self + Parents)</label>
                  <span style="font-size:0.75rem; color:var(--slate-500);">Max ₹1L</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="tax80D" class="calc-input has-prefix" value="25000" min="0" max="100000" step="5000">
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="tax80CCD">Section 80CCD(1B) (NPS Self-Contribution)</label>
                  <span style="font-size:0.75rem; color:var(--slate-500);">Max ₹50k</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="tax80CCD" class="calc-input has-prefix" value="50000" min="0" max="50000" step="5000">
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="tax24b">Section 24(b) (Home Loan Interest - Self Occupied)</label>
                  <span style="font-size:0.75rem; color:var(--slate-500);">Max ₹2L</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="tax24b" class="calc-input has-prefix" value="0" min="0" max="200000" step="10000">
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="taxHRA">HRA Exemption (House Rent Allowance Sec 10(13A))</label>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="taxHRA" class="calc-input has-prefix" value="0" min="0" max="1000000" step="5000">
                </div>
              </div>

              <div class="calc-form-group" style="margin-bottom:0;">
                <div class="calc-label-row">
                  <label class="calc-label" for="taxOther">Other Chapter VI-A (80E, 80G, 80TTA/TTB)</label>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="taxOther" class="calc-input has-prefix" value="0" min="0" max="500000" step="5000">
                </div>
              </div>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcTax" style="margin-top:1.25rem;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Calculate Tax & Compare Regimes (FY 2024-25 & 2025-26)
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Tax Assessment & Regime Analysis</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <!-- Dynamic Recommendation Banner -->
          <div class="tax-recommendation-card new-regime" id="taxRecCard">
            <div class="tax-rec-icon" id="taxRecIcon">⚡</div>
            <div class="tax-rec-content">
              <span class="tax-rec-badge" id="taxRecBadge">Recommended Choice</span>
              <div class="tax-rec-title" id="taxRecTitle">New Tax Regime is Better!</div>
              <div class="tax-rec-sub" id="taxRecSub">You save ₹34,200 annually under Section 115BAC.</div>
            </div>
          </div>

          <!-- Primary Result Box -->
          <div class="primary-result-box">
            <div class="primary-result-label" id="primaryTaxLabel">Net Tax Payable (New Regime)</div>
            <div class="primary-result-value" id="resTaxPayable">₹54,600</div>
            <div class="primary-result-sub" id="resTaxSub">Effective Tax Rate: 4.55% | 4% Health & Education Cess Included</div>
          </div>

          <!-- Side-by-side Regime Comparison Grid -->
          <div class="tax-comparison-grid">
            <div class="regime-box highlight" id="regimeBoxNew">
              <div class="regime-box-title">
                <span>New Regime</span>
                <span class="calc-card-badge" id="badgeNewRegime">Default</span>
              </div>
              <div class="regime-tax-val" id="resTaxNewVal">₹54,600</div>
              <div class="regime-take-home" id="resTakeHomeNew">In-Hand: ₹11,45,400 (₹95,450/mo)</div>
              <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.35rem;" id="resDedNewText">Standard Ded: ₹75,000</div>
            </div>

            <div class="regime-box" id="regimeBoxOld">
              <div class="regime-box-title">
                <span>Old Regime</span>
                <span class="calc-card-badge" id="badgeOldRegime">Deductions</span>
              </div>
              <div class="regime-tax-val" id="resTaxOldVal">₹88,800</div>
              <div class="regime-take-home" id="resTakeHomeOld">In-Hand: ₹11,11,200 (₹92,600/mo)</div>
              <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.35rem;" id="resDedOldText">Total Ded: ₹2,75,000</div>
            </div>
          </div>

          <!-- Secondary Metrics Grid -->
          <div class="secondary-metrics-grid" style="margin-top:1.25rem;">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Monthly In-Hand Salary</div>
              <div class="metric-stat-val" id="resTaxMonthlyPay">₹95,450</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Annual Take-Home Pay</div>
              <div class="metric-stat-val" id="resTaxAnnualPay">₹11,45,400</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Annual Tax Savings</div>
              <div class="metric-stat-val" id="resTaxSavings">₹34,200</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot indigo"></span>Effective Tax Rate</div>
              <div class="metric-stat-val" id="resTaxEffectiveRate">4.55%</div>
            </div>
          </div>

          <!-- Detailed Comparison Table -->
          <div style="margin-top:1.5rem;">
            <div style="font-size:0.85rem; font-weight:700; color:var(--slate-800); margin-bottom:0.6rem;">Head-to-Head Tax Breakdown</div>
            <div class="calc-table-wrap" style="margin-top:0;">
              <table class="calc-data-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>New Regime (115BAC)</th>
                    <th>Old Tax Regime</th>
                  </tr>
                </thead>
                <tbody id="taxComparisonTableBody"></tbody>
              </table>
            </div>
          </div>

          <!-- Slab Breakdown for New Regime -->
          <div style="margin-top:1.5rem;">
            <div style="font-size:0.85rem; font-weight:700; color:var(--slate-800); margin-bottom:0.6rem;">New Regime Tax Slab Breakdown (FY 2024-25 & FY 2025-26)</div>
            <div class="calc-table-wrap" style="margin-top:0;">
              <table class="calc-data-table">
                <thead>
                  <tr>
                    <th>Income Slab</th>
                    <th>Rate</th>
                    <th>Taxable in Slab</th>
                    <th>Tax Computed</th>
                  </tr>
                </thead>
                <tbody id="taxSlabsTableBody"></tbody>
              </table>
            </div>
          </div>

          <div class="results-actions-row" style="margin-top:1.5rem;">
            <button type="button" class="btn-result-action primary" id="btnCopyTax">Copy Tax Summary</button>
            <button type="button" class="btn-result-action" id="btnSaveTax">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 20. Pension Calculator Template (EPF, EPS-95, NPS Combined)
  getPensionTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Retirement Profile & Schemes</span>
            <button type="button" class="btn-reset-calc" id="btnResetPension">Reset</button>
          </div>

          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:center; gap:0.5rem; margin-bottom:1.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span><strong>Indian Regulations:</strong> EPF @ 8.25% p.a., EPS-95 ₹15k wage cap & bonus service, NPS 40% annuity under PFRDA.</span>
          </div>

          <!-- Age Parameters -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionCurrentAge">Current Age</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valPensionCurrentAge">28 Years</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="pensionCurrentAge" class="calc-input has-suffix" value="28" min="18" max="65" step="1">
              <span class="calc-input-affix suffix">Years</span>
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderPensionCurrentAge" class="calc-range-slider" value="28" min="18" max="60" step="1">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label">Target Retirement Age</label>
            <div class="preset-pills" id="pensionRetireAgePills">
              <button type="button" class="preset-pill-btn active" data-retire="58">58 Yrs (Statutory EPS Age)</button>
              <button type="button" class="preset-pill-btn" data-retire="60">60 Yrs (General Superannuation)</button>
            </div>
            <input type="hidden" id="pensionRetireAge" value="58">
          </div>

          <!-- Salary Parameters -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionSalary">Monthly Basic Salary + DA</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valPensionSalary">₹50,000 / mo</span>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">₹</span>
              <input type="number" id="pensionSalary" class="calc-input has-prefix" value="50000" min="15000" max="500000" step="2500">
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderPensionSalary" class="calc-range-slider" value="50000" min="15000" max="250000" step="2500">
            </div>
            <div class="preset-pills" id="pensionSalaryPresets">
              <button type="button" class="preset-pill-btn" data-sal="25000">₹25,000</button>
              <button type="button" class="preset-pill-btn active" data-sal="50000">₹50,000</button>
              <button type="button" class="preset-pill-btn" data-sal="75000">₹75,000</button>
              <button type="button" class="preset-pill-btn" data-sal="100000">₹1,00,000</button>
              <button type="button" class="preset-pill-btn" data-sal="150000">₹1,50,000</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionSalaryHike">Expected Annual Salary Hike</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valPensionSalaryHike">7.0%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="pensionSalaryHike" class="calc-input has-suffix" value="7.0" min="0" max="15" step="0.5">
              <span class="calc-input-affix suffix">% p.a.</span>
            </div>
            <div class="preset-pills" id="pensionHikePresets">
              <button type="button" class="preset-pill-btn" data-hike="5">5%</button>
              <button type="button" class="preset-pill-btn active" data-hike="7">7% (Normal)</button>
              <button type="button" class="preset-pill-btn" data-hike="10">10% (High)</button>
              <button type="button" class="preset-pill-btn" data-hike="12">12%</button>
            </div>
          </div>

          <!-- EPF Parameters -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionEpfBalance">Existing EPF Accumulated Balance</label>
              <span style="font-size:0.75rem; color:var(--slate-500);">Statutory Rate: 8.25% p.a.</span>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">₹</span>
              <input type="number" id="pensionEpfBalance" class="calc-input has-prefix" value="200000" min="0" max="10000000" step="25000">
            </div>
            <input type="hidden" id="pensionEpfRate" value="8.25">
          </div>

          <!-- NPS Parameters -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionNpsMonthly">Monthly NPS Contribution (Tier 1)</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valPensionNpsMonthly">₹5,000 / mo</span>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">₹</span>
              <input type="number" id="pensionNpsMonthly" class="calc-input has-prefix" value="5000" min="0" max="50000" step="500">
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderPensionNpsMonthly" class="calc-range-slider" value="5000" min="0" max="30000" step="500">
            </div>
            <div class="preset-pills" id="pensionNpsPresets">
              <button type="button" class="preset-pill-btn" data-nps="2000">₹2,000</button>
              <button type="button" class="preset-pill-btn active" data-nps="5000">₹5,000</button>
              <button type="button" class="preset-pill-btn" data-nps="10000">₹10,000</button>
              <button type="button" class="preset-pill-btn" data-nps="15000">₹15,000</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionNpsReturn">NPS Expected Annual Return</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valPensionNpsReturn">10.0%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="pensionNpsReturn" class="calc-input has-suffix" value="10.0" min="6" max="15" step="0.5">
              <span class="calc-input-affix suffix">% p.a.</span>
            </div>
            <div class="preset-pills" id="pensionNpsReturnPresets">
              <button type="button" class="preset-pill-btn" data-return="8">8% (Conservative)</button>
              <button type="button" class="preset-pill-btn active" data-return="10">10% (Balanced)</button>
              <button type="button" class="preset-pill-btn" data-return="12">12% (Equity-heavy)</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionNpsBalance">Existing NPS Balance</label>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">₹</span>
              <input type="number" id="pensionNpsBalance" class="calc-input has-prefix" value="50000" min="0" max="5000000" step="10000">
            </div>
          </div>

          <!-- Annuity Parameters -->
          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionAnnuityPct">NPS Annuity Allocation % (Min 40%)</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valPensionAnnuityPct">40%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="pensionAnnuityPct" class="calc-input has-suffix" value="40" min="40" max="100" step="5">
              <span class="calc-input-affix suffix">% to Pension</span>
            </div>
            <div class="preset-pills" id="pensionAnnuityPresets">
              <button type="button" class="preset-pill-btn active" data-annuity="40">40% (Max Lump Sum)</button>
              <button type="button" class="preset-pill-btn" data-annuity="50">50%</button>
              <button type="button" class="preset-pill-btn" data-annuity="60">60%</button>
              <button type="button" class="preset-pill-btn" data-annuity="100">100% (Max Pension)</button>
            </div>
          </div>

          <div class="calc-form-group" style="margin-bottom:0;">
            <div class="calc-label-row">
              <label class="calc-label" for="pensionAnnuityRate">Expected Annuity Interest Rate</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valPensionAnnuityRate">6.5%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="number" id="pensionAnnuityRate" class="calc-input has-suffix" value="6.5" min="4" max="10" step="0.25">
              <span class="calc-input-affix suffix">% p.a.</span>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcPension" style="margin-top:1.25rem;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Calculate Pension & Retirement Wealth (EPF, EPS, NPS)
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Post-Retirement Pension & Corpus</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <!-- Primary Result Box -->
          <div class="primary-result-box">
            <div class="primary-result-label" id="pensionResultLabel">Total Guaranteed Monthly Pension</div>
            <div class="primary-result-value" id="resPensionMonthlyTotal">₹36,420 / mo</div>
            <div class="primary-result-sub" id="resPensionSub">Combined from EPS-95 (Govt) & NPS Life Annuity</div>
          </div>

          <!-- Secondary Metrics Grid -->
          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Total Retirement Corpus</div>
              <div class="metric-stat-val" id="resTotalCorpus">₹1,84,32,150</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Tax-Free Lump Sum Cash</div>
              <div class="metric-stat-val" id="resTotalLumpSum">₹1,45,20,000</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Years to Retirement</div>
              <div class="metric-stat-val" id="resYearsToRetire">30 Years</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot indigo"></span>Total Interest & Growth</div>
              <div class="metric-stat-val" id="resTotalGrowth">₹1,12,50,000</div>
            </div>
          </div>

          <!-- Three Pillar Pension Breakdown -->
          <div class="pension-pillars-grid">
            <div class="pension-pillar-card">
              <div class="pension-pillar-header"><span class="metric-dot blue"></span>Pillar 1: EPF Corpus</div>
              <div class="pension-pillar-val" id="resEpfMaturity">₹1,18,50,000</div>
              <div class="pension-pillar-desc" id="resEpfDesc">100% Tax-Free lump sum under Sec 10(11). Compounded @ 8.25% p.a.</div>
            </div>

            <div class="pension-pillar-card">
              <div class="pension-pillar-header"><span class="metric-dot emerald"></span>Pillar 2: EPS-95 Pension</div>
              <div class="pension-pillar-val" id="resEpsMonthly">₹7,500 / mo</div>
              <div class="pension-pillar-desc" id="resEpsDesc">Guaranteed monthly pension by EPFO for life. Statutory formula applied.</div>
            </div>

            <div class="pension-pillar-card">
              <div class="pension-pillar-header"><span class="metric-dot amber"></span>Pillar 3: NPS Annuity</div>
              <div class="pension-pillar-val" id="resNpsMonthly">₹28,920 / mo</div>
              <div class="pension-pillar-desc" id="resNpsDesc">From 40% annuity fund. Plus 60% tax-free lump sum at retirement.</div>
            </div>
          </div>

          <!-- Stacked Bar Breakdown -->
          <div class="visual-breakdown-wrap" style="margin-top:1.25rem;">
            <div class="breakdown-title-row">
              <span>Retirement Wealth Allocation</span>
              <span id="pensionRatioText">Lump Sum: 78% | Annuity Pension: 22%</span>
            </div>
            <div class="stacked-bar-container">
              <div class="bar-segment emerald" id="barPensionLumpSum" style="width: 78%;"></div>
              <div class="bar-segment amber" id="barPensionAnnuity" style="width: 22%;"></div>
            </div>
            <div class="breakdown-legend">
              <span class="legend-item"><span class="metric-dot emerald"></span>Tax-Free Lump Sum Cash (EPF + 60% NPS)</span>
              <span class="legend-item"><span class="metric-dot amber"></span>Annuity Capital (Generates Monthly Pension)</span>
            </div>
          </div>

          <!-- EPF Growth Schedule Table -->
          <div style="margin-top:1.5rem;">
            <div style="font-size:0.85rem; font-weight:700; color:var(--slate-800); margin-bottom:0.6rem;">EPF Accumulation Schedule (Key Milestones)</div>
            <div class="calc-table-wrap" style="margin-top:0;">
              <table class="calc-data-table">
                <thead>
                  <tr>
                    <th>Age</th>
                    <th>Basic Salary</th>
                    <th>Yearly Contrib.</th>
                    <th>Interest Earned</th>
                    <th>Closing EPF Balance</th>
                  </tr>
                </thead>
                <tbody id="epfScheduleTableBody"></tbody>
              </table>
            </div>
          </div>

          <div class="results-actions-row" style="margin-top:1.5rem;">
            <button type="button" class="btn-result-action primary" id="btnCopyPension">Copy Pension Plan</button>
            <button type="button" class="btn-result-action" id="btnSavePension">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 19. Word & Character Counter Template
  getWordCounterTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Text Input &amp; Content Analysis</span>
            <button type="button" class="btn-reset-calc" id="btnClearWordText">Clear Text</button>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="wordInputText">Type or Paste Your Content</label>
              <span style="font-size:0.75rem; color:var(--slate-500);" id="valLiveWordCount">0 words • 0 characters</span>
            </div>
            <textarea id="wordInputText" class="calc-input" rows="10" placeholder="Type or paste your text here to analyze words, characters, sentences, paragraphs, reading speed, and speaking duration in real-time..." style="height:auto; min-height:220px; font-family:var(--font-sans); line-height:1.6; resize:vertical; padding:0.85rem;"></textarea>
          </div>

          <!-- Quick Case Transformation & Formatting Buttons -->
          <div class="calc-form-group">
            <label class="calc-label" style="font-size:0.8rem; margin-bottom:0.4rem;">Format &amp; Transform Text</label>
            <div class="preset-pills" style="flex-wrap:wrap; gap:0.4rem;">
              <button type="button" class="preset-pill-btn" id="btnWordUpper">UPPERCASE</button>
              <button type="button" class="preset-pill-btn" id="btnWordLower">lowercase</button>
              <button type="button" class="preset-pill-btn" id="btnWordTitle">Title Case</button>
              <button type="button" class="preset-pill-btn" id="btnWordSentence">Sentence case</button>
              <button type="button" class="preset-pill-btn" id="btnWordCleanSpaces">Clean Spaces</button>
            </div>
          </div>

          <button type="button" class="btn-calculate" id="btnCalcWordCount">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Analyze &amp; Calculate Text Metrics
          </button>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Text Statistics &amp; Metrics</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Total Word Count</div>
            <div class="primary-result-value" id="resWordCount">0</div>
            <div class="primary-result-sub" id="resReadingTimeSub">Estimated reading time: 0 sec</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Characters (With Spaces)</div>
              <div class="metric-stat-val" id="resCharCount">0</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Characters (No Spaces)</div>
              <div class="metric-stat-val" id="resCharNoSpaces">0</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Sentences</div>
              <div class="metric-stat-val" id="resSentenceCount">0</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot indigo"></span>Paragraphs</div>
              <div class="metric-stat-val" id="resParagraphCount">0</div>
            </div>
          </div>

          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-lg); padding:1rem; margin-top:1.25rem;">
            <div style="font-size:0.85rem; font-weight:700; color:var(--blue-900); margin-bottom:0.5rem; display:flex; align-items:center; gap:0.4rem;">
              ⏱️ Reading &amp; Speaking Speeds
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; font-size:0.82rem; color:var(--slate-700);">
              <div>Silent Reading: <strong id="resReadingTime" style="color:var(--blue-700);">0 sec</strong> (225 wpm)</div>
              <div>Speech Delivery: <strong id="resSpeakingTime" style="color:var(--blue-700);">0 sec</strong> (130 wpm)</div>
            </div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyWordText">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              Copy Text
            </button>
            <button type="button" class="btn-result-action" id="btnCopyWordStats">Copy Metrics</button>
          </div>
        </div>
      </div>
    `;
  },

  getGenericTemplate(calc) {
    return `<div style="padding:2rem; background:white; border-radius:14px; text-align:center;">Generic Calculator Layout</div>`;
  },

  // Event binders for calculators
  bindCalculatorEvents(slug) {
    if (slug === 'standard') this.bindStandardCalculator();
    else if (slug === 'currency') this.bindCurrencyConverter();
    else if (slug === 'mortgage') this.bindMortgageCalculator();
    else if (slug === 'sip') this.bindSipCalculator();
    else if (slug === 'loan') this.bindLoanCalculator();
    else if (slug === 'bmi') this.bindBmiCalculator();
    else if (slug === 'percentage') this.bindPercentageCalculator();
    else if (['length-converter', 'volume-converter', 'weight-converter', 'temperature-converter', 'area-converter', 'speed-converter'].includes(slug)) this.bindUnitConverter(slug);
    else if (slug === 'tip') this.bindTipCalculator();
    else if (slug === 'scientific') this.bindScientificCalculator();
    else if (slug === 'fractions') this.bindFractionsCalculator();
    else if (slug === 'age') this.bindAgeCalculator();
    else if (slug === 'discount') this.bindDiscountCalculator();
    else if (slug === 'salary') this.bindSalaryCalculator();
    else if (slug === 'data-storage') this.bindDataStorageCalculator();
    else if (slug === 'compound-interest') this.bindCompoundCalculator();
    else if (slug === 'lease') this.bindLeaseCalculator();
    else if (slug === 'calorie') this.bindCalorieCalculator();
    else if (slug === 'income-tax') this.bindIncomeTaxCalculator();
    else if (slug === 'pension') this.bindPensionCalculator();
    else if (slug === 'word-counter') this.bindWordCounter();
  },

  // 1. Standard Calculator Logic
  bindStandardCalculator() {
    let currentInput = '0';
    let previousInput = '';
    let operation = null;
    let memory = 0;
    const tapeEntries = [];

    const displayMain = document.getElementById('tapeDisplayMain');
    const displayHist = document.getElementById('tapeDisplayHistory');
    const tapeStream = document.getElementById('tapePaperStream');

    const updateDisplay = () => {
      if (displayMain) displayMain.textContent = currentInput;
      if (displayHist) displayHist.textContent = previousInput + (operation ? ` ${operation}` : '');
    };

    const appendToTape = (expr, res) => {
      tapeEntries.push({ expr, res, time: new Date().toLocaleTimeString() });
      if (tapeStream) {
        tapeStream.innerHTML = tapeEntries.map(e => `
          <div class="tape-entry-row">
            <span>${e.expr}</span>
            <span>=</span>
          </div>
          <div class="tape-entry-row tape-entry-total">
            <span></span>
            <span>${e.res}</span>
          </div>
        `).join('');
        tapeStream.scrollTop = tapeStream.scrollHeight;
      }
    };

    const calculate = () => {
      const prev = parseFloat(previousInput);
      const curr = parseFloat(currentInput);
      if (isNaN(prev) || isNaN(curr)) return;

      let result = 0;
      switch (operation) {
        case '+': result = prev + curr; break;
        case '-': result = prev - curr; break;
        case '*': result = prev * curr; break;
        case '/': result = curr !== 0 ? prev / curr : 'Error'; break;
        default: return;
      }

      const expr = `${prev} ${operation} ${curr}`;
      appendToTape(expr, result);
      currentInput = String(result);
      operation = null;
      previousInput = '';
      updateDisplay();
    };

    document.querySelectorAll('.calc-btn-key').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        if (!isNaN(key)) {
          currentInput = currentInput === '0' ? key : currentInput + key;
        } else if (key === '.') {
          if (!currentInput.includes('.')) currentInput += '.';
        } else if (key === 'clear') {
          currentInput = '0';
          previousInput = '';
          operation = null;
        } else if (key === 'backspace') {
          currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
        } else if (['+', '-', '*', '/'].includes(key)) {
          if (operation && previousInput !== '') calculate();
          operation = key;
          previousInput = currentInput;
          currentInput = '0';
        } else if (key === '=') {
          if (operation && previousInput !== '') calculate();
        } else if (key === 'percent') {
          currentInput = String(parseFloat(currentInput) / 100);
        } else if (key === 'm-plus') {
          memory += parseFloat(currentInput) || 0;
          Toast.show(`Added to Memory: ${memory}`);
        } else if (key === 'mr') {
          currentInput = String(memory);
        } else if (key === 'mc') {
          memory = 0;
          Toast.show('Memory Cleared');
        }
        updateDisplay();
      });
    });

    const clearTapeBtn = document.getElementById('btnClearTape');
    if (clearTapeBtn) {
      clearTapeBtn.addEventListener('click', () => {
        tapeEntries.length = 0;
        if (tapeStream) tapeStream.innerHTML = `<div style="color:var(--slate-400); text-align:center; padding:1.5rem 0;">Paper tape cleared.</div>`;
        Toast.show('Paper tape cleared');
      });
    }

    const printTapeBtn = document.getElementById('btnPrintTape');
    if (printTapeBtn) {
      printTapeBtn.addEventListener('click', () => {
        const text = tapeEntries.map(e => `${e.expr} = ${e.res}`).join('\n');
        navigator.clipboard.writeText(text).then(() => Toast.show('Tape copied to clipboard!'));
      });
    }
  },

  // Global Currency Converter Logic
  bindCurrencyConverter() {
    const currencies = window.WORLD_CURRENCIES || [];
    const fromSelect = document.getElementById('currFromSelect');
    const toSelect = document.getElementById('currToSelect');
    const inputAmt = document.getElementById('currAmount');
    const swapBtn = document.getElementById('btnSwapCurrency');

    if (!fromSelect || !toSelect || !inputAmt) return;

    // Populate dropdowns with popular + full world A-Z
    const popularCodes = ['USD', 'EUR', 'GBP', 'INR', 'AED', 'SAR', 'CAD', 'AUD', 'JPY', 'CHF', 'CNY', 'SGD', 'NZD', 'QAR', 'KWD'];
    const popularList = currencies.filter(c => popularCodes.includes(c.code));
    const sortedList = [...currencies].sort((a, b) => a.country.localeCompare(b.country));

    const generateOptionsHtml = (selectedCode) => `
      <optgroup label="🌟 Most Popular">
        ${popularList.map(c => `<option value="${c.code}" ${c.code === selectedCode ? 'selected' : ''}>${c.flag} ${c.code} (${c.symbol}) - ${c.country}</option>`).join('')}
      </optgroup>
      <optgroup label="🌍 All Countries (A-Z)">
        ${sortedList.map(c => `<option value="${c.code}" ${c.code === selectedCode ? 'selected' : ''}>${c.flag} ${c.country}: ${c.code} (${c.symbol})</option>`).join('')}
      </optgroup>
    `;

    const initialFrom = window.Navigation ? window.Navigation.activeCurrencyCode : 'USD';
    const initialTo = initialFrom === 'EUR' ? 'USD' : (initialFrom === 'INR' ? 'USD' : 'EUR');

    fromSelect.innerHTML = generateOptionsHtml(initialFrom);
    toSelect.innerHTML = generateOptionsHtml(initialTo);

    const recalculate = () => {
      const amt = parseFloat(inputAmt.value) || 0;
      const fromCode = fromSelect.value;
      const toCode = toSelect.value;

      const res = MathEngine.calculateCurrency({
        amount: amt,
        fromCode,
        toCode
      });

      const formattedResult = res.to.code === 'JPY' || res.to.code === 'KRW'
        ? Math.round(res.result).toLocaleString('en-US')
        : res.result.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

      document.getElementById('resCurrLabel').textContent = `${amt.toLocaleString('en-US')} ${res.from.code} =`;
      document.getElementById('resCurrConverted').textContent = `${res.to.symbol} ${formattedResult} ${res.to.code}`;
      document.getElementById('resCurrRateFormula').textContent = `1 ${res.from.code} = ${res.rateDirect.toFixed(4)} ${res.to.code}`;

      document.getElementById('resCurrDirectRate').textContent = res.rateDirect.toFixed(4);
      document.getElementById('resCurrInverseRate').textContent = res.rateInverse.toFixed(4);
      document.getElementById('resCurrFromCountry').textContent = `${res.from.flag} ${res.from.country}`;
      document.getElementById('resCurrToCountry').textContent = `${res.to.flag} ${res.to.country}`;

      const matrixFrom = document.getElementById('matrixFromCode');
      if (matrixFrom) matrixFrom.textContent = res.from.code;

      // Update comparison matrix table
      const matrixTable = document.getElementById('currMatrixTable');
      if (matrixTable) {
        const topMatrixCodes = ['USD', 'EUR', 'GBP', 'INR', 'AED', 'SAR', 'CAD', 'AUD', 'JPY', 'SGD', 'CHF', 'CNY'];
        const matrixCurrencies = currencies.filter(c => topMatrixCodes.includes(c.code) && c.code !== res.from.code);

        matrixTable.innerHTML = matrixCurrencies.map(c => {
          const crossRes = MathEngine.calculateCurrency({ amount: 1, fromCode: res.from.code, toCode: c.code });
          return `
            <tr>
              <td><strong>${c.flag} ${c.country}</strong></td>
              <td><span class="calc-card-badge">${c.code}</span></td>
              <td>${c.name}</td>
              <td style="font-family:'JetBrains Mono',monospace;">${crossRes.rateDirect.toFixed(4)}</td>
              <td style="font-weight:700; color:var(--blue-700);">${c.symbol} ${crossRes.rateDirect.toFixed(2)}</td>
            </tr>
          `;
        }).join('');
      }
    };

    inputAmt.addEventListener('input', recalculate);
    fromSelect.addEventListener('change', recalculate);
    toSelect.addEventListener('change', recalculate);

    // Swap button
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        const temp = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = temp;
        recalculate();
      });
    }

    // Amount preset pills
    document.querySelectorAll('#currAmountPills [data-amt]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#currAmountPills [data-amt]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputAmt.value = btn.getAttribute('data-amt');
        recalculate();
      });
    });

    // Popular pair chips
    document.querySelectorAll('#currPairChips [data-pair]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [pFrom, pTo] = btn.getAttribute('data-pair').split('-');
        fromSelect.value = pFrom;
        toSelect.value = pTo;
        recalculate();
      });
    });

    // Copy Result
    const copyBtn = document.getElementById('btnCopyCurr');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const label = document.getElementById('resCurrLabel').textContent;
        const conv = document.getElementById('resCurrConverted').textContent;
        navigator.clipboard.writeText(`${label} ${conv}`);
        Toast.show('Conversion copied to clipboard!');
      });
    }

    // Save to History
    const saveBtn = document.getElementById('btnSaveCurr');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const label = document.getElementById('resCurrLabel').textContent;
        const conv = document.getElementById('resCurrConverted').textContent;
        HistoryManager.add({
          calculatorTitle: 'Currency Converter',
          resultText: `${conv}`,
          inputsSummary: `${label}`
        });
      });
    }

    // Calculate button
    const btnCalc = document.getElementById('btnCalcCurrency');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  },

  // 2. Home Loan & Mortgage Calculator Logic (RBI Mandated)
  bindMortgageCalculator() {
    const curr = this.activeCurrency;
    const inputHomePrice = document.getElementById('mortgageHomePrice');
    const sliderHomePrice = document.getElementById('sliderHomePrice');
    const inputDownPayment = document.getElementById('mortgageDownPayment');
    const inputInterestRate = document.getElementById('mortgageInterestRate');
    const sliderInterestRate = document.getElementById('sliderInterestRate');

    let activeTerm = 20;

    const recalculate = () => {
      const homePrice = parseFloat(inputHomePrice.value) || 0;
      const downPaymentPercent = parseFloat(inputDownPayment.value) || 0;
      const interestRate = parseFloat(inputInterestRate.value) || 0;

      const res = MathEngine.calculateMortgage({
        homePrice,
        downPaymentPercent,
        interestRate,
        loanTermYears: activeTerm,
        propertyTaxYear: 0,
        homeInsuranceYear: 0
      });

      // Update text fields
      document.getElementById('valHomePrice').textContent = MathEngine.formatCurrency(homePrice, curr);
      document.getElementById('valDownPayment').textContent = `${downPaymentPercent}% (${MathEngine.formatCurrency(res.downPayment, curr)})`;
      document.getElementById('valInterestRate').textContent = `${interestRate.toFixed(2)}%`;

      document.getElementById('resMonthlyPayment').textContent = MathEngine.formatCurrency(res.monthlyEMI, curr);
      const subElem = document.getElementById('resMortgageSub');
      if (subElem) {
        subElem.textContent = `RBI Monthly Reducing Balance for ${activeTerm} Years (${activeTerm * 12} EMIs)`;
      }

      document.getElementById('resPI').textContent = MathEngine.formatCurrency(res.principal, curr);
      document.getElementById('resTotalInterest').textContent = MathEngine.formatCurrency(res.totalInterest, curr);

      const resTotalPayElem = document.getElementById('resTotalPayments');
      if (resTotalPayElem) {
        resTotalPayElem.textContent = MathEngine.formatCurrency(res.totalPayments, curr);
      }

      const resDownElem = document.getElementById('resDownPaymentVal');
      if (resDownElem) {
        resDownElem.textContent = MathEngine.formatCurrency(res.downPayment, curr);
      }

      document.getElementById('resLoanAmount').textContent = `Loan: ${MathEngine.formatCurrency(res.principal, curr)}`;

      // Update breakdown bar (Principal vs Interest)
      const totalPay = res.totalPayments || 1;
      const princPct = (res.principal / totalPay) * 100;
      const intPct = (res.totalInterest / totalPay) * 100;

      const barPI = document.getElementById('barPI');
      const barTax = document.getElementById('barTax');
      if (barPI && barTax) {
        barPI.style.width = `${princPct}%`;
        barTax.style.width = `${intPct}%`;
      }

      const pctPI = document.getElementById('pctPI');
      const pctTax = document.getElementById('pctTax');
      if (pctPI) pctPI.textContent = `${Math.round(princPct)}%`;
      if (pctTax) pctTax.textContent = `${Math.round(intPct)}%`;

      // Update schedule table
      const tbody = document.getElementById('mortgageScheduleTable');
      if (tbody && res.schedule) {
        tbody.innerHTML = res.schedule.map(row => `
          <tr>
            <td>Year ${row.year}</td>
            <td style="color:var(--emerald-600); font-weight:600;">${MathEngine.formatCurrency(row.principalPaid, curr)}</td>
            <td style="color:var(--amber-600);">${MathEngine.formatCurrency(row.interestPaid, curr)}</td>
            <td style="font-weight:700;">${MathEngine.formatCurrency(row.remainingBalance, curr)}</td>
          </tr>
        `).join('');
      }

      // Update Indian Income Tax Savings
      const sec24bElem = document.getElementById('resSec24b');
      const sec80cElem = document.getElementById('resSec80c');
      const taxSavedElem = document.getElementById('resTaxShieldNotice');
      if (sec24bElem && res.taxBenefits) {
        sec24bElem.textContent = MathEngine.formatCurrency(res.taxBenefits.sec24bInterestDeduction, curr);
      }
      if (sec80cElem && res.taxBenefits) {
        sec80cElem.textContent = MathEngine.formatCurrency(res.taxBenefits.sec80cPrincipalDeduction, curr);
      }
      if (taxSavedElem && res.taxBenefits) {
        taxSavedElem.textContent = `Est. Annual Tax Saved: ${MathEngine.formatCurrency(res.taxBenefits.estimatedTaxSaved, curr)} (at 30% slab + 4% cess)`;
      }
    };

    // Synced sliders and inputs
    inputHomePrice.addEventListener('input', () => {
      sliderHomePrice.value = inputHomePrice.value;
      recalculate();
    });
    sliderHomePrice.addEventListener('input', () => {
      inputHomePrice.value = sliderHomePrice.value;
      recalculate();
    });

    inputInterestRate.addEventListener('input', () => {
      sliderInterestRate.value = inputInterestRate.value;
      recalculate();
    });
    sliderInterestRate.addEventListener('input', () => {
      inputInterestRate.value = sliderInterestRate.value;
      recalculate();
    });

    inputDownPayment.addEventListener('input', recalculate);

    // Home Price presets
    document.querySelectorAll('#mortgageHomePricePresets [data-hp]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#mortgageHomePricePresets [data-hp]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-hp');
        inputHomePrice.value = val;
        sliderHomePrice.value = val;
        recalculate();
      });
    });

    // Interest rate presets
    document.querySelectorAll('#mortgageRatePresets [data-hrate]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#mortgageRatePresets [data-hrate]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-hrate');
        inputInterestRate.value = val;
        sliderInterestRate.value = val;
        recalculate();
      });
    });

    // Down payment presets
    document.querySelectorAll('[data-dp]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-dp]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputDownPayment.value = btn.getAttribute('data-dp');
        recalculate();
      });
    });

    // Term presets
    document.querySelectorAll('[data-term]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-term]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeTerm = parseInt(btn.getAttribute('data-term'));
        recalculate();
      });
    });

    // Reset button
    document.getElementById('btnResetMortgage').addEventListener('click', () => {
      inputHomePrice.value = 5000000;
      sliderHomePrice.value = 5000000;
      inputDownPayment.value = 20;
      inputInterestRate.value = 8.5;
      sliderInterestRate.value = 8.5;
      activeTerm = 20;
      document.querySelectorAll('#mortgageHomePricePresets [data-hp]').forEach(b => b.classList.remove('active'));
      document.querySelector('#mortgageHomePricePresets [data-hp="5000000"]')?.classList.add('active');
      document.querySelectorAll('#mortgageRatePresets [data-hrate]').forEach(b => b.classList.remove('active'));
      document.querySelector('#mortgageRatePresets [data-hrate="8.50"]')?.classList.add('active');
      document.querySelectorAll('[data-dp]').forEach(b => b.classList.remove('active'));
      document.querySelector('[data-dp="20"]')?.classList.add('active');
      document.querySelectorAll('[data-term]').forEach(b => b.classList.remove('active'));
      document.querySelector('[data-term="20"]')?.classList.add('active');
      recalculate();
    });

    // Copy Result
    document.getElementById('btnCopyMortgage').addEventListener('click', () => {
      const payment = document.getElementById('resMonthlyPayment').textContent;
      navigator.clipboard.writeText(`Home Loan Monthly EMI: ${payment}`);
      Toast.show('Home Loan EMI copied to clipboard!');
    });

    // Save to History
    document.getElementById('btnSaveMortgage').addEventListener('click', () => {
      const payment = document.getElementById('resMonthlyPayment').textContent;
      const price = inputHomePrice.value;
      HistoryManager.add({
        calculatorTitle: 'Home Loan EMI Calculator',
        resultText: `${payment}/mo`,
        inputsSummary: `Loan: ${curr}${Number(price).toLocaleString('en-IN')} | ${activeTerm} Yrs @ ${inputInterestRate.value}%`
      });
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcMortgage');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  },

  // 3. Indian Mutual Fund SIP Calculator Logic (SEBI & AMFI Compliant)
  bindSipCalculator() {
    const inputMonthly = document.getElementById('sipMonthly');
    const sliderMonthly = document.getElementById('sliderSipMonthly');
    const inputYears = document.getElementById('sipYears');
    const sliderYears = document.getElementById('sliderSipYears');
    const selectMonths = document.getElementById('sipMonths');
    const inputReturn = document.getElementById('sipReturn');
    const sliderReturn = document.getElementById('sliderSipReturn');
    const inputStepUp = document.getElementById('sipStepUp');
    const sliderStepUp = document.getElementById('sliderSipStepUp');
    const inputTiming = document.getElementById('sipTiming');
    const inputInflation = document.getElementById('sipInflation');

    const recalculate = () => {
      const monthly = Math.max(0, parseFloat(inputMonthly.value) || 0);
      const years = Math.max(0, parseInt(inputYears.value) || 0);
      const months = Math.max(0, parseInt(selectMonths ? selectMonths.value : 0) || 0);
      const ret = Math.max(0, parseFloat(inputReturn.value) || 0);
      const stepUp = Math.max(0, parseFloat(inputStepUp.value) || 0);
      const timing = inputTiming ? inputTiming.value : 'beginning';
      const inflation = Math.max(0, parseFloat(inputInflation ? inputInflation.value : 6) || 0);

      const res = MathEngine.calculateSip({
        monthlyInvestment: monthly,
        expectedReturnRate: ret,
        timePeriodYears: years,
        timePeriodMonths: months,
        stepUpPercent: stepUp,
        timing: timing,
        inflationRate: inflation
      });

      // Update text labels
      document.getElementById('valSipMonthly').textContent = `${MathEngine.formatInr(monthly)} / month`;
      const tenureLabel = `${years} Yrs${months > 0 ? ` ${months} Mo` : ''} (${res.totalMonths} Instalments)`;
      document.getElementById('valSipDuration').textContent = tenureLabel;
      document.getElementById('valSipReturn').textContent = `${ret.toFixed(1)}% p.a.`;
      document.getElementById('valSipStepUp').textContent = `${stepUp}% p.a.`;

      // Update Primary Result Box
      document.getElementById('resSipMaturity').textContent = MathEngine.formatInr(res.maturityValue);
      document.getElementById('resSipWealthGain').textContent = `Estimated Wealth Gain: ${MathEngine.formatInr(res.estimatedReturns)}`;

      // Update Secondary Metrics Grid
      document.getElementById('resSipInvested').textContent = MathEngine.formatInr(res.totalInvested);
      document.getElementById('resSipReturns').textContent = MathEngine.formatInr(res.estimatedReturns);
      document.getElementById('resSipMultiple').textContent = `${res.wealthMultiple.toFixed(1)}x`;
      document.getElementById('resSipInflationVal').textContent = MathEngine.formatInr(res.inflationAdjustedValue);

      // Update SVG Donut Chart
      // Circumference for r=48 is 2 * Math.PI * 48 = 301.59
      const C = 301.59;
      const invPct = res.investedPercent;
      const retPct = res.returnsPercent;
      const invLen = (invPct / 100) * C;
      const retLen = (retPct / 100) * C;

      const segInvested = document.getElementById('donutInvested');
      const segReturns = document.getElementById('donutReturns');
      if (segInvested && segReturns) {
        segInvested.setAttribute('stroke-dasharray', `${invLen} ${C}`);
        segReturns.setAttribute('stroke-dasharray', `${retLen} ${C}`);
        segReturns.setAttribute('stroke-dashoffset', `-${invLen}`);
      }

      const donutMult = document.getElementById('donutMultiple');
      if (donutMult) donutMult.textContent = `${res.wealthMultiple.toFixed(1)}x`;

      const textInv = document.getElementById('donutTextInvested');
      if (textInv) textInv.textContent = `${Math.round(invPct)}% (${MathEngine.formatInr(res.totalInvested)})`;

      const textRet = document.getElementById('donutTextReturns');
      if (textRet) textRet.textContent = `${Math.round(retPct)}% (${MathEngine.formatInr(res.estimatedReturns)})`;

      const timingSumm = document.getElementById('sipTimingSummary');
      if (timingSumm) {
        timingSumm.textContent = `Model: ${res.timingLabel}`;
      }

      // Update Inflation Box
      const infDesc = document.getElementById('sipInflationDesc');
      if (infDesc) {
        infDesc.innerHTML = `Factoring in an estimated <strong>${res.inflationRate.toFixed(1)}%</strong> annual inflation rate, your future corpus of <strong>${MathEngine.formatInr(res.maturityValue)}</strong> will have the real purchasing power of approximately <strong>${MathEngine.formatInr(res.inflationAdjustedValue)}</strong> in today's money.`;
      }

      // Update Scenarios
      const sCons = res.scenarios.conservative;
      const sMod = res.scenarios.moderate;
      const sAgg = res.scenarios.aggressive;

      document.getElementById('scenValCons').textContent = MathEngine.formatInr(sCons.maturityValue);
      document.getElementById('scenGainCons').textContent = `Gain: ${MathEngine.formatInr(sCons.estimatedReturns)} (${sCons.multiple}x)`;

      document.getElementById('scenValMod').textContent = MathEngine.formatInr(sMod.maturityValue);
      document.getElementById('scenGainMod').textContent = `Gain: ${MathEngine.formatInr(sMod.estimatedReturns)} (${sMod.multiple}x)`;

      document.getElementById('scenValAgg').textContent = MathEngine.formatInr(sAgg.maturityValue);
      document.getElementById('scenGainAgg').textContent = `Gain: ${MathEngine.formatInr(sAgg.estimatedReturns)} (${sAgg.multiple}x)`;

      // Highlight matching scenario card
      const cardCons = document.getElementById('scenConservative');
      const cardMod = document.getElementById('scenModerate');
      const cardAgg = document.getElementById('scenAggressive');
      if (cardCons && cardMod && cardAgg) {
        cardCons.classList.toggle('active-scenario', ret === 8);
        cardMod.classList.toggle('active-scenario', ret === 12);
        cardAgg.classList.toggle('active-scenario', ret === 15);
      }

      // Update Tax Guide
      const taxAmtElem = document.getElementById('resSipTaxAmt');
      const postTaxElem = document.getElementById('resSipPostTax');
      if (taxAmtElem && postTaxElem) {
        taxAmtElem.textContent = MathEngine.formatInr(res.taxEstimate.estimatedTax);
        postTaxElem.textContent = MathEngine.formatInr(res.taxEstimate.postTaxMaturity);
      }

      // Update Year-Wise Table
      const schedBody = document.getElementById('sipScheduleTableBody');
      if (schedBody && res.yearlyBreakdown) {
        // Milestone years: Years 1, 2, 3, 5, 10, 15, 20, 25, 30, and final year
        const breakdown = res.yearlyBreakdown;
        const milestoneYears = breakdown.filter((item, idx) => {
          const yr = item.year;
          return yr <= 3 || yr === 5 || yr === 10 || yr === 15 || yr === 20 || yr === 25 || yr === 30 || idx === breakdown.length - 1;
        });

        schedBody.innerHTML = milestoneYears.map(row => `
          <tr>
            <td><strong>Year ${row.year}</strong> (${row.month} mo)</td>
            <td>${MathEngine.formatInr(row.monthlyInstallment)}</td>
            <td>${MathEngine.formatInr(row.yearlyInvested)}</td>
            <td>${MathEngine.formatInr(row.cumulativeInvested)}</td>
            <td style="color:#059669; font-weight:600;">+${MathEngine.formatInr(row.cumulativeReturns)}</td>
            <td style="font-weight:700; color:var(--blue-700);">${MathEngine.formatInr(row.cumulativeWealth)}</td>
          </tr>
        `).join('');
      }
    };

    // Synced sliders and inputs
    inputMonthly.addEventListener('input', () => {
      sliderMonthly.value = inputMonthly.value;
      recalculate();
    });
    sliderMonthly.addEventListener('input', () => {
      inputMonthly.value = sliderMonthly.value;
      recalculate();
    });

    inputYears.addEventListener('input', () => {
      sliderYears.value = inputYears.value;
      recalculate();
    });
    sliderYears.addEventListener('input', () => {
      inputYears.value = sliderYears.value;
      recalculate();
    });

    if (selectMonths) {
      selectMonths.addEventListener('change', recalculate);
    }

    inputReturn.addEventListener('input', () => {
      sliderReturn.value = inputReturn.value;
      recalculate();
    });
    sliderReturn.addEventListener('input', () => {
      inputReturn.value = sliderReturn.value;
      recalculate();
    });

    inputStepUp.addEventListener('input', () => {
      sliderStepUp.value = inputStepUp.value;
      recalculate();
    });
    sliderStepUp.addEventListener('input', () => {
      inputStepUp.value = sliderStepUp.value;
      recalculate();
    });

    if (inputInflation) {
      inputInflation.addEventListener('input', recalculate);
    }

    // Amount presets
    document.querySelectorAll('#sipAmountPresets [data-amt]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sipAmountPresets [data-amt]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-amt');
        inputMonthly.value = val;
        sliderMonthly.value = val;
        recalculate();
      });
    });

    // Timing pills (Requirement 1)
    document.querySelectorAll('#sipTimingPills [data-timing]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sipTimingPills [data-timing]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const timing = btn.getAttribute('data-timing');
        if (inputTiming) inputTiming.value = timing;
        const explainer = document.getElementById('timingExplainer');
        if (explainer) {
          explainer.textContent = timing === 'beginning' ? 'Compounded from day 1' : 'End of period investment';
        }
        recalculate();
      });
    });

    // Tenure presets
    document.querySelectorAll('#sipTenurePresets [data-years]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sipTenurePresets [data-years]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const yrs = btn.getAttribute('data-years');
        inputYears.value = yrs;
        sliderYears.value = yrs;
        if (selectMonths) selectMonths.value = '0';
        recalculate();
      });
    });

    // Return presets
    document.querySelectorAll('#sipReturnPresets [data-return]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sipReturnPresets [data-return]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const ret = btn.getAttribute('data-return');
        inputReturn.value = ret;
        sliderReturn.value = ret;
        recalculate();
      });
    });

    // Step-up presets
    document.querySelectorAll('#sipStepUpPresets [data-stepup]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#sipStepUpPresets [data-stepup]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const s = btn.getAttribute('data-stepup');
        inputStepUp.value = s;
        sliderStepUp.value = s;
        recalculate();
      });
    });

    // Reset button
    document.getElementById('btnResetSip').addEventListener('click', () => {
      inputMonthly.value = 5000;
      sliderMonthly.value = 5000;
      inputYears.value = 15;
      sliderYears.value = 15;
      if (selectMonths) selectMonths.value = '0';
      inputReturn.value = 12;
      sliderReturn.value = 12;
      inputStepUp.value = 0;
      sliderStepUp.value = 0;
      if (inputInflation) inputInflation.value = 6.0;
      if (inputTiming) inputTiming.value = 'beginning';

      document.querySelectorAll('#sipAmountPresets [data-amt]').forEach(b => b.classList.remove('active'));
      const activeAmt = document.querySelector('#sipAmountPresets [data-amt="5000"]');
      if (activeAmt) activeAmt.classList.add('active');

      document.querySelectorAll('#sipTimingPills [data-timing]').forEach(b => b.classList.remove('active'));
      const activeTiming = document.querySelector('#sipTimingPills [data-timing="beginning"]');
      if (activeTiming) activeTiming.classList.add('active');

      document.querySelectorAll('#sipTenurePresets [data-years]').forEach(b => b.classList.remove('active'));
      const activeYrs = document.querySelector('#sipTenurePresets [data-years="15"]');
      if (activeYrs) activeYrs.classList.add('active');

      document.querySelectorAll('#sipReturnPresets [data-return]').forEach(b => b.classList.remove('active'));
      const activeRet = document.querySelector('#sipReturnPresets [data-return="12"]');
      if (activeRet) activeRet.classList.add('active');

      document.querySelectorAll('#sipStepUpPresets [data-stepup]').forEach(b => b.classList.remove('active'));
      const activeStep = document.querySelector('#sipStepUpPresets [data-stepup="0"]');
      if (activeStep) activeStep.classList.add('active');

      const explainer = document.getElementById('timingExplainer');
      if (explainer) explainer.textContent = 'Compounded from day 1';

      recalculate();
    });

    // Copy Result
    document.getElementById('btnCopySip').addEventListener('click', () => {
      const mat = document.getElementById('resSipMaturity').textContent;
      const inv = document.getElementById('resSipInvested').textContent;
      const gain = document.getElementById('resSipReturns').textContent;
      const yrs = inputYears.value;
      const ret = inputReturn.value;
      navigator.clipboard.writeText(`SIP Maturity Value: ${mat} | Invested: ${inv} | Wealth Gain: ${gain} (${yrs} Yrs @ ${ret}% p.a.)`);
      Toast.show('SIP investment plan copied to clipboard!');
    });

    // Save to History
    document.getElementById('btnSaveSip').addEventListener('click', () => {
      const mat = document.getElementById('resSipMaturity').textContent;
      const inv = document.getElementById('resSipInvested').textContent;
      HistoryManager.add({
        calculatorTitle: 'Mutual Fund SIP Calculator',
        resultText: mat,
        inputsSummary: `₹${Number(inputMonthly.value).toLocaleString('en-IN')}/mo for ${inputYears.value} yrs @ ${inputReturn.value}% (Invested: ${inv})`
      });
      Toast.show('SIP plan saved to calculation history!');
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcSip');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  },

  // 4. Loan EMI Logic
  bindLoanCalculator() {
    const curr = this.activeCurrency;
    const inputAmount = document.getElementById('loanAmount');
    const sliderAmount = document.getElementById('sliderLoanAmount');
    const inputRate = document.getElementById('loanRate');
    const sliderRate = document.getElementById('sliderLoanRate');
    const inputTenure = document.getElementById('loanTenure');

    const recalculate = () => {
      const amount = parseFloat(inputAmount.value) || 0;
      const rate = parseFloat(inputRate.value) || 0;
      const tenure = parseFloat(inputTenure.value) || 0;

      const res = MathEngine.calculateLoanEmi({
        loanAmount: amount,
        interestRate: rate,
        tenureYears: tenure
      });

      document.getElementById('valLoanAmount').textContent = MathEngine.formatCurrency(amount, curr);
      document.getElementById('valLoanRate').textContent = `${rate.toFixed(2)}%`;
      document.getElementById('valLoanTenure').textContent = `${tenure} Years (${tenure * 12} Months)`;

      document.getElementById('resLoanEmi').textContent = MathEngine.formatCurrency(res.emi, curr);
      document.getElementById('resLoanPrincipal').textContent = MathEngine.formatCurrency(amount, curr);
      document.getElementById('resLoanInterest').textContent = MathEngine.formatCurrency(res.totalInterest, curr);
      document.getElementById('resLoanTotal').textContent = MathEngine.formatCurrency(res.totalPayment, curr);

      document.getElementById('barLoanPrincipal').style.width = `${res.principalPercent}%`;
      document.getElementById('barLoanInterest').style.width = `${res.interestPercent}%`;
      document.getElementById('loanRatioText').textContent = `Principal: ${Math.round(res.principalPercent)}% | Interest: ${Math.round(res.interestPercent)}%`;

      // Update schedule table
      const tbody = document.getElementById('loanScheduleTableBody');
      if (tbody && res.schedule) {
        tbody.innerHTML = res.schedule.map(row => `
          <tr>
            <td>Year ${row.year}</td>
            <td style="color:var(--emerald-600); font-weight:600;">${MathEngine.formatCurrency(row.principalPaid, curr)}</td>
            <td style="color:var(--amber-600);">${MathEngine.formatCurrency(row.interestPaid, curr)}</td>
            <td style="font-weight:700;">${MathEngine.formatCurrency(row.remainingBalance, curr)}</td>
          </tr>
        `).join('');
      }
    };

    inputAmount.addEventListener('input', () => {
      sliderAmount.value = inputAmount.value;
      recalculate();
    });
    sliderAmount.addEventListener('input', () => {
      inputAmount.value = sliderAmount.value;
      recalculate();
    });

    inputRate.addEventListener('input', () => {
      sliderRate.value = inputRate.value;
      recalculate();
    });
    sliderRate.addEventListener('input', () => {
      inputRate.value = sliderRate.value;
      recalculate();
    });

    inputTenure.addEventListener('input', recalculate);

    // Amount presets
    document.querySelectorAll('#loanAmountPresets [data-lamt]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#loanAmountPresets [data-lamt]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-lamt');
        inputAmount.value = val;
        sliderAmount.value = val;
        recalculate();
      });
    });

    // Rate presets
    document.querySelectorAll('#loanRatePresets [data-lrate]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#loanRatePresets [data-lrate]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-lrate');
        inputRate.value = val;
        sliderRate.value = val;
        recalculate();
      });
    });

    // Tenure presets
    document.querySelectorAll('[data-loanterm]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-loanterm]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputTenure.value = btn.getAttribute('data-loanterm');
        recalculate();
      });
    });

    document.getElementById('btnResetLoan').addEventListener('click', () => {
      inputAmount.value = 500000;
      sliderAmount.value = 500000;
      inputRate.value = 10.5;
      sliderRate.value = 10.5;
      inputTenure.value = 5;
      document.querySelectorAll('#loanAmountPresets [data-lamt]').forEach(b => b.classList.remove('active'));
      document.querySelector('#loanAmountPresets [data-lamt="500000"]')?.classList.add('active');
      document.querySelectorAll('#loanRatePresets [data-lrate]').forEach(b => b.classList.remove('active'));
      document.querySelector('#loanRatePresets [data-lrate="10.50"]')?.classList.add('active');
      document.querySelectorAll('[data-loanterm]').forEach(b => b.classList.remove('active'));
      document.querySelector('[data-loanterm="5"]')?.classList.add('active');
      recalculate();
    });

    document.getElementById('btnCopyLoan').addEventListener('click', () => {
      const emi = document.getElementById('resLoanEmi').textContent;
      navigator.clipboard.writeText(`Monthly EMI: ${emi}`);
      Toast.show('Loan EMI copied!');
    });

    document.getElementById('btnSaveLoan').addEventListener('click', () => {
      const emi = document.getElementById('resLoanEmi').textContent;
      HistoryManager.add({
        calculatorTitle: 'Loan EMI Calculator',
        resultText: `${emi}/mo`,
        inputsSummary: `Loan: ${curr}${inputAmount.value} | ${inputTenure.value} yrs @ ${inputRate.value}%`
      });
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcLoan');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  },

  // 5. BMI Calculator Logic
  bindBmiCalculator() {
    let unitSystem = 'metric';
    const metricBox = document.getElementById('bmiMetricInputs');
    const imperialBox = document.getElementById('bmiImperialInputs');
    const btnMetric = document.getElementById('btnBmiMetric');
    const btnImperial = document.getElementById('btnBmiImperial');

    const inputHeightCm = document.getElementById('bmiHeightCm');
    const sliderHeight = document.getElementById('sliderBmiHeight');
    const inputWeightKg = document.getElementById('bmiWeightKg');
    const sliderWeight = document.getElementById('sliderBmiWeight');

    const inputHeightFt = document.getElementById('bmiHeightFt');
    const inputHeightIn = document.getElementById('bmiHeightIn');
    const inputWeightLbs = document.getElementById('bmiWeightLbs');

    const recalculate = () => {
      const res = MathEngine.calculateBmi({
        unitSystem,
        weightKg: inputWeightKg.value,
        heightCm: inputHeightCm.value,
        weightLbs: inputWeightLbs.value,
        heightFt: inputHeightFt.value,
        heightIn: inputHeightIn.value
      });

      document.getElementById('valBmiHeight').textContent = `${inputHeightCm.value} cm`;
      document.getElementById('valBmiWeight').textContent = `${inputWeightKg.value} kg`;

      document.getElementById('resBmiScore').textContent = res.bmi;
      const catEl = document.getElementById('resBmiCategory');
      catEl.textContent = res.category;
      catEl.style.color = res.colorClass === 'emerald' ? 'var(--emerald-600)' : (res.colorClass === 'amber' ? 'var(--amber-600)' : 'var(--rose-600)');

      document.getElementById('resBmiMin').textContent = res.minHealthyWeight;
      document.getElementById('resBmiMax').textContent = res.maxHealthyWeight;
      document.getElementById('resBmiAdvice').textContent = res.advice;
    };

    btnMetric.addEventListener('click', () => {
      unitSystem = 'metric';
      btnMetric.classList.add('active');
      btnImperial.classList.remove('active');
      metricBox.style.display = 'block';
      imperialBox.style.display = 'none';
      recalculate();
    });

    btnImperial.addEventListener('click', () => {
      unitSystem = 'imperial';
      btnImperial.classList.add('active');
      btnMetric.classList.remove('active');
      metricBox.style.display = 'none';
      imperialBox.style.display = 'block';
      recalculate();
    });

    inputHeightCm.addEventListener('input', () => {
      sliderHeight.value = inputHeightCm.value;
      recalculate();
    });
    sliderHeight.addEventListener('input', () => {
      inputHeightCm.value = sliderHeight.value;
      recalculate();
    });

    inputWeightKg.addEventListener('input', () => {
      sliderWeight.value = inputWeightKg.value;
      recalculate();
    });
    sliderWeight.addEventListener('input', () => {
      inputWeightKg.value = sliderWeight.value;
      recalculate();
    });

    inputHeightFt.addEventListener('input', recalculate);
    inputHeightIn.addEventListener('input', recalculate);
    inputWeightLbs.addEventListener('input', recalculate);

    document.getElementById('btnCopyBmi').addEventListener('click', () => {
      const score = document.getElementById('resBmiScore').textContent;
      const cat = document.getElementById('resBmiCategory').textContent;
      navigator.clipboard.writeText(`BMI: ${score} (${cat})`);
      Toast.show('BMI score copied!');
    });

    document.getElementById('btnSaveBmi').addEventListener('click', () => {
      const score = document.getElementById('resBmiScore').textContent;
      const cat = document.getElementById('resBmiCategory').textContent;
      HistoryManager.add({
        calculatorTitle: 'BMI Calculator',
        resultText: `BMI: ${score} (${cat})`,
        inputsSummary: unitSystem === 'metric' ? `${inputWeightKg.value}kg, ${inputHeightCm.value}cm` : `${inputWeightLbs.value}lbs, ${inputHeightFt.value}'${inputHeightIn.value}"`
      });
    });

    recalculate();
  },

  // 6. Percentage Calculator Logic
  bindPercentageCalculator() {
    let mode = 'what-is';
    const inputVal1 = document.getElementById('pctVal1');
    const inputVal2 = document.getElementById('pctVal2');
    const label1 = document.getElementById('pctLabel1');
    const label2 = document.getElementById('pctLabel2');

    const recalculate = () => {
      const res = MathEngine.calculatePercentage({
        mode,
        val1: inputVal1.value,
        val2: inputVal2.value
      });

      document.getElementById('resPctLabel').textContent = res.label;
      document.getElementById('resPctValue').textContent = res.primary;
      document.getElementById('resPctSec1').textContent = res.secondary1;
      document.getElementById('resPctSec2').textContent = res.secondary2;
    };

    document.querySelectorAll('[data-pctmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-pctmode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mode = btn.getAttribute('data-pctmode');

        if (mode === 'what-is') {
          label1.textContent = 'Value X (Percentage %)';
          label2.textContent = 'Value Y (Base Number)';
          inputVal1.value = '15';
          inputVal2.value = '200';
        } else if (mode === 'is-what-percent') {
          label1.textContent = 'Value X (Numerator Number)';
          label2.textContent = 'Value Y (Denominator Total)';
          inputVal1.value = '30';
          inputVal2.value = '200';
        } else {
          label1.textContent = 'Initial Value (From X)';
          label2.textContent = 'Final Value (To Y)';
          inputVal1.value = '50';
          inputVal2.value = '75';
        }
        recalculate();
      });
    });

    inputVal1.addEventListener('input', recalculate);
    inputVal2.addEventListener('input', recalculate);

    document.getElementById('btnCopyPct').addEventListener('click', () => {
      const val = document.getElementById('resPctValue').textContent;
      navigator.clipboard.writeText(`Result: ${val}`);
      Toast.show('Percentage result copied!');
    });

    document.getElementById('btnSavePct').addEventListener('click', () => {
      const val = document.getElementById('resPctValue').textContent;
      const lbl = document.getElementById('resPctLabel').textContent;
      HistoryManager.add({
        calculatorTitle: 'Percentage Calculator',
        resultText: `${val}`,
        inputsSummary: lbl
      });
    });

    recalculate();
  },

  // 7. Universal & Dedicated Unit Converter Logic
  bindUnitConverter(currentSlug) {
    const unitsByCategory = {
      length: [
        { id: 'm', name: 'Meters (m)' },
        { id: 'km', name: 'Kilometers (km)' },
        { id: 'cm', name: 'Centimeters (cm)' },
        { id: 'mm', name: 'Millimeters (mm)' },
        { id: 'mi', name: 'Miles (mi)' },
        { id: 'yd', name: 'Yards (yd)' },
        { id: 'ft', name: 'Feet (ft)' },
        { id: 'in', name: 'Inches (in)' }
      ],
      volume: [
        { id: 'l', name: 'Liters (L)' },
        { id: 'ml', name: 'Milliliters (mL)' },
        { id: 'gal', name: 'US Gallons (gal)' },
        { id: 'qt', name: 'US Quarts (qt)' },
        { id: 'pt', name: 'US Pints (pt)' },
        { id: 'cup', name: 'US Cups (cup)' },
        { id: 'floz', name: 'Fluid Ounces (fl oz)' },
        { id: 'm3', name: 'Cubic Meters (m³)' }
      ],
      weight: [
        { id: 'kg', name: 'Kilograms (kg)' },
        { id: 'g', name: 'Grams (g)' },
        { id: 'mg', name: 'Milligrams (mg)' },
        { id: 'lb', name: 'Pounds (lb)' },
        { id: 'oz', name: 'Ounces (oz)' },
        { id: 'ton', name: 'US Short Tons (ton)' },
        { id: 't', name: 'Metric Tons (t)' }
      ],
      temperature: [
        { id: 'C', name: 'Celsius (°C)' },
        { id: 'F', name: 'Fahrenheit (°F)' },
        { id: 'K', name: 'Kelvin (K)' }
      ],
      area: [
        { id: 'sqm', name: 'Square Meters (m²)' },
        { id: 'sqkm', name: 'Square Kilometers (km²)' },
        { id: 'sqft', name: 'Square Feet (ft²)' },
        { id: 'sqyd', name: 'Square Yards (yd²)' },
        { id: 'acre', name: 'Acres (ac)' },
        { id: 'hectare', name: 'Hectares (ha)' }
      ],
      speed: [
        { id: 'kmh', name: 'Kilometers per hour (km/h)' },
        { id: 'mph', name: 'Miles per hour (mph)' },
        { id: 'mps', name: 'Meters per second (m/s)' },
        { id: 'knot', name: 'Knots (kn)' }
      ]
    };

    const catSelect = document.getElementById('unitCategorySelect');
    const fromUnitSelect = document.getElementById('unitFromUnit');
    const toUnitSelect = document.getElementById('unitToUnit');
    const fromValInput = document.getElementById('unitFromVal');
    const toValDisplay = document.getElementById('unitToValDisplay');
    const pills = document.querySelectorAll('.unit-category-pill');

    const updatePills = (cat) => {
      pills.forEach(p => {
        if (p.getAttribute('data-cat') === cat) p.classList.add('active');
        else p.classList.remove('active');
      });
    };

    const populateUnits = () => {
      const cat = catSelect.value;
      const list = unitsByCategory[cat] || unitsByCategory.length;

      fromUnitSelect.innerHTML = list.map(u => `<option value="${u.id}">${u.name}</option>`).join('');
      toUnitSelect.innerHTML = list.map(u => `<option value="${u.id}">${u.name}</option>`).join('');

      if (list.length > 1) {
        toUnitSelect.selectedIndex = 1;
      }
      updatePills(cat);
      recalculate();
    };

    const recalculate = () => {
      const res = MathEngine.convertUnit({
        category: catSelect.value,
        value: fromValInput.value,
        fromUnit: fromUnitSelect.value,
        toUnit: toUnitSelect.value
      });

      toValDisplay.value = res.result;
      document.getElementById('resUnitPrimary').textContent = `${res.result} ${res.toUnit}`;
      document.getElementById('resUnitFormula').textContent = res.formula;

      // Populate Equivalents Across Metrics Grid
      const matrixGrid = document.getElementById('unitMatrixGrid');
      if (matrixGrid && res.equivalents) {
        const cat = catSelect.value;
        const list = unitsByCategory[cat] || [];
        const itemsHtml = Object.keys(res.equivalents).map(unitKey => {
          const uObj = list.find(u => u.id === unitKey);
          const name = uObj ? uObj.name : unitKey;
          const val = res.equivalents[unitKey];
          return `
            <div class="unit-matrix-item" data-unit="${unitKey}" title="Click to set as target unit">
              <span class="unit-matrix-name">${name}</span>
              <span class="unit-matrix-val">${val}</span>
            </div>
          `;
        }).join('');
        matrixGrid.innerHTML = itemsHtml;

        // Click equivalent to immediately set as target unit
        matrixGrid.querySelectorAll('.unit-matrix-item').forEach(item => {
          item.addEventListener('click', () => {
            const targetUnit = item.getAttribute('data-unit');
            if (targetUnit && toUnitSelect) {
              toUnitSelect.value = targetUnit;
              recalculate();
            }
          });
        });
      }
    };

    // Category pills click handler
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        const cat = pill.getAttribute('data-cat');
        const targetSlug = pill.getAttribute('data-slug');
        if (targetSlug && window.location.hash !== `#/calculator/${targetSlug}`) {
          window.location.hash = `#/calculator/${targetSlug}`;
          return;
        }
        if (cat && unitsByCategory[cat]) {
          catSelect.value = cat;
          populateUnits();
        }
      });
    });

    catSelect.addEventListener('change', populateUnits);
    fromUnitSelect.addEventListener('change', recalculate);
    toUnitSelect.addEventListener('change', recalculate);
    fromValInput.addEventListener('input', recalculate);

    document.getElementById('btnSwapUnits').addEventListener('click', () => {
      const temp = fromUnitSelect.value;
      fromUnitSelect.value = toUnitSelect.value;
      toUnitSelect.value = temp;
      recalculate();
    });

    document.getElementById('btnCopyUnit').addEventListener('click', () => {
      const res = document.getElementById('resUnitPrimary').textContent;
      navigator.clipboard.writeText(res);
      Toast.show('Converted value copied!');
    });

    document.getElementById('btnSaveUnit').addEventListener('click', () => {
      const res = document.getElementById('resUnitPrimary').textContent;
      const catName = catSelect.options[catSelect.selectedIndex]?.text || 'Unit';
      HistoryManager.add({
        calculatorTitle: `${catName} Converter`,
        resultText: res,
        inputsSummary: `${fromValInput.value} ${fromUnitSelect.value} to ${toUnitSelect.value}`
      });
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcUnit');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    // Determine initial category from slug or URL query
    if (currentSlug === 'volume-converter') catSelect.value = 'volume';
    else if (currentSlug === 'weight-converter') catSelect.value = 'weight';
    else if (currentSlug === 'temperature-converter') catSelect.value = 'temperature';
    else if (currentSlug === 'area-converter') catSelect.value = 'area';
    else if (currentSlug === 'speed-converter') catSelect.value = 'speed';
    else if (currentSlug === 'length-converter') catSelect.value = 'length';
    else {
      const hash = window.location.hash || '';
      const match = hash.match(/[?&](?:unit|cat)=([a-z]+)/i);
      if (match && unitsByCategory[match[1].toLowerCase()]) {
        catSelect.value = match[1].toLowerCase();
      }
    }

    populateUnits();
  },

  // 8. Tip Calculator Logic
  bindTipCalculator() {
    const curr = this.activeCurrency;
    const inputBill = document.getElementById('tipBillAmount');
    const inputTip = document.getElementById('tipPercentVal');
    const inputPeople = document.getElementById('tipPeopleCount');
    const sliderPeople = document.getElementById('sliderTipPeople');
    const checkRound = document.getElementById('tipRoundUp');

    const recalculate = () => {
      const res = MathEngine.calculateTip({
        billAmount: inputBill.value,
        tipPercent: inputTip.value,
        peopleCount: inputPeople.value,
        roundUp: checkRound.checked
      });

      document.getElementById('valTipPercent').textContent = `${inputTip.value}%`;
      document.getElementById('valTipPeople').textContent = `${inputPeople.value} ${parseInt(inputPeople.value) === 1 ? 'Person' : 'People'}`;

      document.getElementById('resTipPerPerson').textContent = MathEngine.formatCurrency(res.perPerson, curr);
      document.getElementById('resTipSub').textContent = `Tip per person: ${MathEngine.formatCurrency(res.tipPerPerson, curr)}`;
      document.getElementById('resTipTotal').textContent = MathEngine.formatCurrency(res.tipAmount, curr);
      document.getElementById('resTipBillTotal').textContent = MathEngine.formatCurrency(res.totalBill, curr);
    };

    inputBill.addEventListener('input', recalculate);
    inputTip.addEventListener('input', recalculate);
    checkRound.addEventListener('change', recalculate);

    inputPeople.addEventListener('input', () => {
      sliderPeople.value = inputPeople.value;
      recalculate();
    });
    sliderPeople.addEventListener('input', () => {
      inputPeople.value = sliderPeople.value;
      recalculate();
    });

    document.querySelectorAll('[data-tip]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-tip]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputTip.value = btn.getAttribute('data-tip');
        recalculate();
      });
    });

    document.getElementById('btnResetTip').addEventListener('click', () => {
      inputBill.value = '85.00';
      inputTip.value = '18';
      inputPeople.value = '3';
      sliderPeople.value = '3';
      checkRound.checked = false;
      recalculate();
    });

    document.getElementById('btnCopyTip').addEventListener('click', () => {
      const per = document.getElementById('resTipPerPerson').textContent;
      navigator.clipboard.writeText(`Tip split per person: ${per}`);
      Toast.show('Tip amount copied!');
    });

    document.getElementById('btnSaveTip').addEventListener('click', () => {
      const per = document.getElementById('resTipPerPerson').textContent;
      HistoryManager.add({
        calculatorTitle: 'Tip & Bill Splitter',
        resultText: `${per} / person`,
        inputsSummary: `Bill: ${curr}${inputBill.value} | ${inputTip.value}% tip | ${inputPeople.value} people`
      });
    });

    recalculate();
  },

  // 9. Scientific Calculator Logic
  bindScientificCalculator() {
    let screen = '0';
    let isDeg = true;
    const screenEl = document.getElementById('sciScreen');
    const evalEl = document.getElementById('resSciEval');
    const angleBtn = document.getElementById('btnSciAngleMode');

    angleBtn.addEventListener('click', () => {
      isDeg = !isDeg;
      angleBtn.textContent = isDeg ? 'DEG' : 'RAD';
      Toast.show(`Angle mode: ${angleBtn.textContent}`);
    });

    document.querySelectorAll('[data-sci]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cmd = btn.getAttribute('data-sci');
        let val = parseFloat(screen) || 0;

        switch (cmd) {
          case 'sin':
            screen = String(Math.sin(isDeg ? (val * Math.PI / 180) : val).toFixed(6));
            break;
          case 'cos':
            screen = String(Math.cos(isDeg ? (val * Math.PI / 180) : val).toFixed(6));
            break;
          case 'tan':
            screen = String(Math.tan(isDeg ? (val * Math.PI / 180) : val).toFixed(6));
            break;
          case 'sqrt':
            screen = String(Math.sqrt(Math.max(0, val)).toFixed(6));
            break;
          case 'pow2':
            screen = String((val * val).toFixed(6));
            break;
          case 'asin':
            screen = String((isDeg ? Math.asin(val) * 180 / Math.PI : Math.asin(val)).toFixed(6));
            break;
          case 'acos':
            screen = String((isDeg ? Math.acos(val) * 180 / Math.PI : Math.acos(val)).toFixed(6));
            break;
          case 'atan':
            screen = String((isDeg ? Math.atan(val) * 180 / Math.PI : Math.atan(val)).toFixed(6));
            break;
          case 'log':
            screen = String(Math.log10(Math.max(0.000001, val)).toFixed(6));
            break;
          case 'ln':
            screen = String(Math.log(Math.max(0.000001, val)).toFixed(6));
            break;
          case 'pi':
            screen = String(Math.PI.toFixed(6));
            break;
          case 'e':
            screen = String(Math.E.toFixed(6));
            break;
          case 'inv':
            screen = val !== 0 ? String((1 / val).toFixed(6)) : 'Error';
            break;
          case 'fact':
            const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
            screen = String(fact(Math.min(20, Math.max(0, Math.floor(val)))));
            break;
          case 'clear':
            screen = '0';
            break;
        }

        screenEl.textContent = screen;
        evalEl.textContent = screen;
      });
    });

    document.getElementById('btnCopySci').addEventListener('click', () => {
      navigator.clipboard.writeText(screen);
      Toast.show('Result copied to clipboard!');
    });

    document.getElementById('btnSaveSci').addEventListener('click', () => {
      HistoryManager.add({
        calculatorTitle: 'Scientific Calculator',
        resultText: screen,
        inputsSummary: `Evaluated in ${isDeg ? 'DEG' : 'RAD'} mode`
      });
    });
  },

  // 10. Fractions Calculator Logic
  bindFractionsCalculator() {
    const n1 = document.getElementById('fracNum1');
    const d1 = document.getElementById('fracDen1');
    const n2 = document.getElementById('fracNum2');
    const d2 = document.getElementById('fracDen2');
    const op = document.getElementById('fracOp');

    const recalculate = () => {
      const res = MathEngine.calculateFractions({
        num1: parseInt(n1.value) || 0,
        den1: parseInt(d1.value) || 1,
        num2: parseInt(n2.value) || 0,
        den2: parseInt(d2.value) || 1,
        op: op.value
      });

      if (res.error) {
        document.getElementById('resFracImproper').textContent = 'Error';
        document.getElementById('resFracMixed').textContent = res.error;
        return;
      }

      document.getElementById('resFracImproper').textContent = res.improperFraction;
      document.getElementById('resFracMixed').textContent = `Mixed Number: ${res.mixedNumber}`;
      document.getElementById('resFracDecimal').textContent = res.decimalValue;
    };

    n1.addEventListener('input', recalculate);
    d1.addEventListener('input', recalculate);
    n2.addEventListener('input', recalculate);
    d2.addEventListener('input', recalculate);
    op.addEventListener('change', recalculate);

    document.getElementById('btnCopyFrac').addEventListener('click', () => {
      const imp = document.getElementById('resFracImproper').textContent;
      navigator.clipboard.writeText(imp);
      Toast.show('Fraction copied!');
    });

    document.getElementById('btnSaveFrac').addEventListener('click', () => {
      const imp = document.getElementById('resFracImproper').textContent;
      HistoryManager.add({
        calculatorTitle: 'Fraction Calculator',
        resultText: imp,
        inputsSummary: `${n1.value}/${d1.value} ${op.value} ${n2.value}/${d2.value}`
      });
    });

    recalculate();
  },

  // 11. Age Calculator Logic
  bindAgeCalculator() {
    const inputDate = document.getElementById('ageBirthDate');

    const recalculate = () => {
      const res = MathEngine.calculateAge({ birthDateStr: inputDate.value });
      if (res.error) return;

      document.getElementById('resAgeYears').textContent = `${res.years} Years`;
      document.getElementById('resAgeMonthsDays').textContent = `${res.months} months, ${res.days} days`;
      document.getElementById('resAgeTotalDays').textContent = MathEngine.formatNumber(res.totalDays);
      document.getElementById('resAgeBornDay').textContent = res.bornDay;
      document.getElementById('resAgeNextBday').textContent = `${res.daysToNextBday} Days Remaining`;
    };

    inputDate.addEventListener('input', recalculate);

    document.getElementById('btnCopyAge').addEventListener('click', () => {
      const yrs = document.getElementById('resAgeYears').textContent;
      navigator.clipboard.writeText(`Age: ${yrs}`);
      Toast.show('Age copied to clipboard!');
    });

    document.getElementById('btnSaveAge').addEventListener('click', () => {
      const yrs = document.getElementById('resAgeYears').textContent;
      HistoryManager.add({
        calculatorTitle: 'Age Calculator',
        resultText: yrs,
        inputsSummary: `Date of birth: ${inputDate.value}`
      });
    });

    recalculate();
  },

  // 12. Discount Calculator Logic
  bindDiscountCalculator() {
    const curr = this.activeCurrency;
    const inputPrice = document.getElementById('discPrice');
    const inputPercent = document.getElementById('discPercent');
    const inputCoupon = document.getElementById('discCoupon');
    const inputTax = document.getElementById('discTax');

    const recalculate = () => {
      const res = MathEngine.calculateDiscount({
        originalPrice: inputPrice.value,
        discountPercent: inputPercent.value,
        couponDollars: inputCoupon.value,
        taxPercent: inputTax.value
      });

      document.getElementById('valDiscPercent').textContent = `${inputPercent.value}%`;
      document.getElementById('resDiscFinal').textContent = MathEngine.formatCurrency(res.finalPrice, curr);
      document.getElementById('resDiscSavings').textContent = `You Save: ${MathEngine.formatCurrency(res.totalSavings, curr)} (${res.effectiveSavingsPercent.toFixed(1)}%)`;
    };

    inputPrice.addEventListener('input', recalculate);
    inputPercent.addEventListener('input', recalculate);
    inputCoupon.addEventListener('input', recalculate);
    inputTax.addEventListener('input', recalculate);

    document.querySelectorAll('[data-disc]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-disc]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputPercent.value = btn.getAttribute('data-disc');
        recalculate();
      });
    });

    document.getElementById('btnCopyDisc').addEventListener('click', () => {
      const fin = document.getElementById('resDiscFinal').textContent;
      navigator.clipboard.writeText(`Sale Price: ${fin}`);
      Toast.show('Final price copied!');
    });

    document.getElementById('btnSaveDisc').addEventListener('click', () => {
      const fin = document.getElementById('resDiscFinal').textContent;
      HistoryManager.add({
        calculatorTitle: 'Discount Calculator',
        resultText: fin,
        inputsSummary: `${curr}${inputPrice.value} with ${inputPercent.value}% off`
      });
    });

    recalculate();
  },

  // 13. Salary Calculator Logic
  bindSalaryCalculator() {
    const curr = this.activeCurrency;
    const inputAmount = document.getElementById('salaryAmount');
    const selectFreq = document.getElementById('salaryFreq');
    const inputHours = document.getElementById('salaryHours');
    const inputWeeks = document.getElementById('salaryWeeks');

    const recalculate = () => {
      const res = MathEngine.calculateSalary({
        amount: inputAmount.value,
        frequency: selectFreq.value,
        hoursPerWeek: inputHours.value,
        weeksPerYear: inputWeeks.value
      });

      document.getElementById('resSalaryAnnual').textContent = MathEngine.formatCurrency(res.annual, curr);
      document.getElementById('resSalaryMonthly').textContent = `Monthly: ${MathEngine.formatCurrency(res.monthly, curr)}`;
      document.getElementById('resSalaryHourly').textContent = MathEngine.formatCurrency(res.hourly, curr);
      document.getElementById('resSalaryWeekly').textContent = MathEngine.formatCurrency(res.weekly, curr);
      document.getElementById('resSalaryBiweekly').textContent = MathEngine.formatCurrency(res.biweekly, curr);
    };

    inputAmount.addEventListener('input', recalculate);
    selectFreq.addEventListener('change', recalculate);
    inputHours.addEventListener('input', recalculate);
    inputWeeks.addEventListener('input', recalculate);

    document.getElementById('btnCopySalary').addEventListener('click', () => {
      const ann = document.getElementById('resSalaryAnnual').textContent;
      navigator.clipboard.writeText(`Annual Salary: ${ann}`);
      Toast.show('Annual salary copied!');
    });

    document.getElementById('btnSaveSalary').addEventListener('click', () => {
      const ann = document.getElementById('resSalaryAnnual').textContent;
      HistoryManager.add({
        calculatorTitle: 'Salary Wage Converter',
        resultText: `${ann} / year`,
        inputsSummary: `${curr}${inputAmount.value} ${selectFreq.value}`
      });
    });

    recalculate();
  },

  // 14. Data Storage Calculator Logic
  bindDataStorageCalculator() {
    const inputSize = document.getElementById('dataSize');
    const selectUnit = document.getElementById('dataUnit');
    const inputSpeed = document.getElementById('dataSpeed');

    const recalculate = () => {
      const res = MathEngine.calculateDataStorage({
        size: inputSize.value,
        fromUnit: selectUnit.value,
        isBinary: true,
        internetSpeedMbps: inputSpeed.value
      });

      document.getElementById('resDataTime').textContent = res.downloadTimeFormatted;
      document.getElementById('resDataMB').textContent = `${MathEngine.formatNumber(res.conversions.MB, 0)} MB`;
      document.getElementById('resDataTB').textContent = `${MathEngine.formatNumber(res.conversions.TB, 3)} TB`;
    };

    inputSize.addEventListener('input', recalculate);
    selectUnit.addEventListener('change', recalculate);
    inputSpeed.addEventListener('input', recalculate);

    document.getElementById('btnCopyData').addEventListener('click', () => {
      const time = document.getElementById('resDataTime').textContent;
      navigator.clipboard.writeText(`Download time: ${time}`);
      Toast.show('Download duration copied!');
    });

    document.getElementById('btnSaveData').addEventListener('click', () => {
      const time = document.getElementById('resDataTime').textContent;
      HistoryManager.add({
        calculatorTitle: 'Data Storage & Download',
        resultText: time,
        inputsSummary: `${inputSize.value} ${selectUnit.value} @ ${inputSpeed.value} Mbps`
      });
    });

    recalculate();
  },

  // 15. Compound Interest Calculator Logic (RBI Master Direction & Section 194A)
  bindCompoundCalculator() {
    const curr = this.activeCurrency;
    const inputP = document.getElementById('compPrincipal');
    const inputM = document.getElementById('compMonthly');
    const inputR = document.getElementById('compRate');
    const inputY = document.getElementById('compYears');
    const selectFreq = document.getElementById('compFrequency');

    const recalculate = () => {
      const p = parseFloat(inputP.value) || 0;
      const m = parseFloat(inputM.value) || 0;
      const r = parseFloat(inputR.value) || 0;
      const y = parseFloat(inputY.value) || 1;
      const n = selectFreq ? (parseFloat(selectFreq.value) || 4) : 4;

      const res = MathEngine.calculateCompoundInterest({
        principal: p,
        monthlyDeposit: m,
        interestRate: r,
        compoundingFrequency: n,
        years: y
      });

      document.getElementById('resCompBalance').textContent = MathEngine.formatCurrency(res.finalBalance, curr);
      document.getElementById('resCompGains').textContent = `Total Interest Earned: ${MathEngine.formatCurrency(res.totalInterest, curr)}`;
      document.getElementById('resCompDeposits').textContent = MathEngine.formatCurrency(res.totalDeposits, curr);
      document.getElementById('resCompInterest').textContent = MathEngine.formatCurrency(res.totalInterest, curr);

      const annualAvgElem = document.getElementById('resCompAnnualAvg');
      if (annualAvgElem) {
        annualAvgElem.textContent = `${MathEngine.formatCurrency(res.annualInterestAvg, curr)} / yr`;
      }

      // Bar ratio
      const barDep = document.getElementById('barCompDeposits');
      const barInt = document.getElementById('barCompInterest');
      const ratioTxt = document.getElementById('compRatioText');
      if (barDep && barInt && ratioTxt) {
        barDep.style.width = `${res.depositPercent}%`;
        barInt.style.width = `${res.interestPercent}%`;
        ratioTxt.textContent = `Principal: ${Math.round(res.depositPercent)}% | Interest: ${Math.round(res.interestPercent)}%`;
      }

      // Section 194A TDS notice
      const tdsDesc = document.getElementById('compTdsDesc');
      if (tdsDesc) {
        tdsDesc.innerHTML = res.tdsApplicable
          ? `⚠️ <strong>TDS Alert:</strong> Your average annual interest is <strong>${MathEngine.formatCurrency(res.annualInterestAvg, curr)}</strong>, which exceeds the Section 194A threshold of ₹40,000/yr (₹50,000 for senior citizens). 10% TDS applies unless Form 15G/15H is submitted.`
          : `✅ <strong>Within Limits:</strong> Average annual interest is <strong>${MathEngine.formatCurrency(res.annualInterestAvg, curr)}</strong>, safely below the Section 194A TDS threshold of ₹40,000/yr.`;
      }

      // Milestone schedule table
      const tbody = document.getElementById('compScheduleTableBody');
      if (tbody && res.schedule) {
        tbody.innerHTML = res.schedule.map(row => `
          <tr>
            <td><strong>Year ${row.year}</strong></td>
            <td>${MathEngine.formatCurrency(row.deposited, curr)}</td>
            <td style="color:var(--emerald-600); font-weight:600;">+${MathEngine.formatCurrency(row.interest, curr)}</td>
            <td style="font-weight:700; color:var(--blue-700);">${MathEngine.formatCurrency(row.balance, curr)}</td>
          </tr>
        `).join('');
      }
    };

    inputP.addEventListener('input', recalculate);
    inputM.addEventListener('input', recalculate);
    inputR.addEventListener('input', recalculate);
    inputY.addEventListener('input', recalculate);
    if (selectFreq) selectFreq.addEventListener('change', recalculate);

    document.getElementById('btnResetCompound').addEventListener('click', () => {
      inputP.value = 100000;
      inputM.value = 2000;
      inputR.value = 7.1;
      inputY.value = 5;
      if (selectFreq) selectFreq.value = '4';
      recalculate();
    });

    document.getElementById('btnCopyComp').addEventListener('click', () => {
      const bal = document.getElementById('resCompBalance').textContent;
      navigator.clipboard.writeText(`Compound Maturity Value: ${bal}`);
      Toast.show('Compound balance copied to clipboard!');
    });

    document.getElementById('btnSaveComp').addEventListener('click', () => {
      const bal = document.getElementById('resCompBalance').textContent;
      HistoryManager.add({
        calculatorTitle: 'Compound Interest Calculator',
        resultText: bal,
        inputsSummary: `${curr}${inputP.value} initial + ${curr}${inputM.value}/mo for ${inputY.value} yrs @ ${inputR.value}%`
      });
      Toast.show('Saved to calculation history!');
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcCompound');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  },

  // 16. Lease Calculator Logic (Indian Auto Loan vs Corporate Lease)
  bindLeaseCalculator() {
    const curr = this.activeCurrency;
    const inputPrice = document.getElementById('leasePrice');
    const inputDown = document.getElementById('leaseDown');
    const inputResidual = document.getElementById('leaseResidual');
    const inputTerm = document.getElementById('leaseTerm');
    const inputMf = document.getElementById('leaseMf');

    const recalculate = () => {
      const price = parseFloat(inputPrice.value) || 0;
      const down = parseFloat(inputDown.value) || 0;
      const resPct = parseFloat(inputResidual.value) || 50;
      const termMonths = parseFloat(inputTerm.value) || 36;
      const mf = parseFloat(inputMf.value) || 0.0035;

      const res = MathEngine.calculateCarLease({
        vehiclePrice: price,
        downPayment: down,
        tradeIn: 0,
        leaseTermMonths: termMonths,
        moneyFactor: mf,
        residualPercent: resPct,
        loanInterestRate: 9.0
      });

      document.getElementById('resLeaseMonthly').textContent = MathEngine.formatCurrency(res.monthlyPayment, curr);
      document.getElementById('resLeaseTotal').textContent = `Total Lease Cost: ${MathEngine.formatCurrency(res.totalLeaseCost, curr)} over ${termMonths} months`;

      const carLoanEmi = document.getElementById('resCarLoanEmi');
      if (carLoanEmi) {
        carLoanEmi.textContent = `${MathEngine.formatCurrency(res.loanEmi, curr)} / mo`;
      }

      const resValElem = document.getElementById('resLeaseResidual');
      if (resValElem) {
        resValElem.textContent = MathEngine.formatCurrency(res.residualValue, curr);
      }

      const resDeprecElem = document.getElementById('resLeaseDeprec');
      if (resDeprecElem) {
        resDeprecElem.textContent = MathEngine.formatCurrency(res.depreciationFee, curr);
      }

      const resFinElem = document.getElementById('resLeaseFinance');
      if (resFinElem) {
        resFinElem.textContent = MathEngine.formatCurrency(res.financeFee, curr);
      }

      const taxSavElem = document.getElementById('resCorporateTaxSavings');
      if (taxSavElem) {
        taxSavElem.textContent = MathEngine.formatCurrency(res.corporateTaxSavingYearly, curr);
      }
    };

    inputPrice.addEventListener('input', recalculate);
    inputDown.addEventListener('input', recalculate);
    inputResidual.addEventListener('input', recalculate);
    inputTerm.addEventListener('change', recalculate);
    inputMf.addEventListener('input', recalculate);

    const btnReset = document.getElementById('btnResetLease');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        inputPrice.value = 1500000;
        inputDown.value = 200000;
        inputResidual.value = 50;
        inputTerm.value = '36';
        inputMf.value = 0.0035;
        recalculate();
      });
    }

    document.getElementById('btnCopyLease').addEventListener('click', () => {
      const mon = document.getElementById('resLeaseMonthly').textContent;
      navigator.clipboard.writeText(`Monthly Car Lease Rental: ${mon}`);
      Toast.show('Lease payment copied to clipboard!');
    });

    document.getElementById('btnSaveLease').addEventListener('click', () => {
      const mon = document.getElementById('resLeaseMonthly').textContent;
      HistoryManager.add({
        calculatorTitle: 'Car Lease Calculator',
        resultText: `${mon}/mo`,
        inputsSummary: `${curr}${inputPrice.value} Price | ${inputTerm.value} mos`
      });
      Toast.show('Saved to calculation history!');
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcLease');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  },

  // 17. Calorie Calculator Logic
  bindCalorieCalculator() {
    const age = document.getElementById('calAge');
    const gender = document.getElementById('calGender');
    const weight = document.getElementById('calWeight');
    const height = document.getElementById('calHeight');
    const activity = document.getElementById('calActivity');
    const goal = document.getElementById('calGoal');

    const recalculate = () => {
      const res = MathEngine.calculateCalorieTdee({
        gender: gender.value,
        age: parseFloat(age.value) || 30,
        weightKg: parseFloat(weight.value) || 75,
        heightCm: parseFloat(height.value) || 178,
        activityFactor: parseFloat(activity.value) || 1.375,
        goal: goal.value
      });

      document.getElementById('resCalTarget').textContent = MathEngine.formatNumber(res.targetCalories, 0);
      document.getElementById('resCalBmr').textContent = `BMR: ${res.bmr} | TDEE: ${res.tdee} kcal`;
      document.getElementById('resCalProtein').textContent = `${res.macros.protein} g`;
      document.getElementById('resCalCarbs').textContent = `${res.macros.carbs} g`;
      document.getElementById('resCalFat').textContent = `${res.macros.fat} g`;
    };

    age.addEventListener('input', recalculate);
    gender.addEventListener('change', recalculate);
    weight.addEventListener('input', recalculate);
    height.addEventListener('input', recalculate);
    activity.addEventListener('change', recalculate);
    goal.addEventListener('change', recalculate);

    document.getElementById('btnCopyCal').addEventListener('click', () => {
      const cals = document.getElementById('resCalTarget').textContent;
      navigator.clipboard.writeText(`Daily Calories: ${cals} kcal`);
      Toast.show('Calorie target copied!');
    });

    document.getElementById('btnSaveCal').addEventListener('click', () => {
      const cals = document.getElementById('resCalTarget').textContent;
      HistoryManager.add({
        calculatorTitle: 'Calorie & TDEE Calculator',
        resultText: `${cals} kcal/day`,
        inputsSummary: `${weight.value}kg | Goal: ${goal.value}`
      });
    });

    recalculate();
  },

  // 19. Income Tax Calculator Logic (Indian FY 2024-25 & FY 2025-26 Provisions)
  bindIncomeTaxCalculator() {
    let employmentType = 'salaried';

    const inputGross = document.getElementById('taxGross');
    const sliderGross = document.getElementById('sliderTaxGross');
    const selectAge = document.getElementById('taxAgeGroup');

    const input80C = document.getElementById('tax80C');
    const input80D = document.getElementById('tax80D');
    const input80CCD = document.getElementById('tax80CCD');
    const input24b = document.getElementById('tax24b');
    const inputHRA = document.getElementById('taxHRA');
    const inputOther = document.getElementById('taxOther');

    const recalculate = () => {
      const grossIncome = parseFloat(inputGross.value) || 0;
      const ageGroup = selectAge.value || 'below60';

      const deductions80C = parseFloat(input80C.value) || 0;
      const deductions80D = parseFloat(input80D.value) || 0;
      const deductions80CCD1B = parseFloat(input80CCD.value) || 0;
      const deductions24b = parseFloat(input24b.value) || 0;
      const hraExemption = parseFloat(inputHRA.value) || 0;
      const otherDeductions = parseFloat(inputOther.value) || 0;

      const res = MathEngine.calculateIncomeTax({
        grossIncome,
        employmentType,
        ageGroup,
        deductions80C,
        deductions80D,
        deductions80CCD1B,
        deductions24b,
        hraExemption,
        otherDeductions
      });

      // Update text values
      document.getElementById('valTaxGross').textContent = MathEngine.formatInr(grossIncome);

      const isNewBetter = res.comparison.betterRegime === 'new';
      const savings = res.comparison.taxSavings;

      // Update Recommendation Banner
      const recCard = document.getElementById('taxRecCard');
      const recIcon = document.getElementById('taxRecIcon');
      const recBadge = document.getElementById('taxRecBadge');
      const recTitle = document.getElementById('taxRecTitle');
      const recSub = document.getElementById('taxRecSub');

      if (isNewBetter) {
        recCard.className = 'tax-recommendation-card new-regime';
        recIcon.textContent = '⚡';
        recBadge.textContent = 'Recommended Choice';
        recTitle.textContent = savings > 0 ? `New Tax Regime Saves ${MathEngine.formatInr(savings)}!` : 'Both Regimes Result in Equal Tax!';
        recSub.textContent = `Under Section 115BAC with ₹${res.newRegime.standardDeduction.toLocaleString('en-IN')} standard deduction, you pay ${MathEngine.formatInr(res.newRegime.totalTax)} total tax.`;
      } else {
        recCard.className = 'tax-recommendation-card old-regime';
        recIcon.textContent = '💰';
        recBadge.textContent = 'Optimal With Deductions';
        recTitle.textContent = `Old Tax Regime Saves ${MathEngine.formatInr(savings)}!`;
        recSub.textContent = `By claiming ${MathEngine.formatInr(res.oldRegime.totalDeductions)} in eligible deductions & exemptions, the Old Regime is more beneficial.`;
      }

      // Update Primary Result Box
      const primLabel = document.getElementById('primaryTaxLabel');
      const primVal = document.getElementById('resTaxPayable');
      const primSub = document.getElementById('resTaxSub');

      if (isNewBetter) {
        primLabel.textContent = 'Net Tax Payable (New Regime - Sec 115BAC)';
        primVal.textContent = MathEngine.formatInr(res.newRegime.totalTax);
        primSub.textContent = `Effective Tax Rate: ${res.newRegime.effectiveRate.toFixed(2)}% | Surcharge: ${MathEngine.formatInr(res.newRegime.surcharge)} | 4% Cess Included`;
      } else {
        primLabel.textContent = 'Net Tax Payable (Old Tax Regime)';
        primVal.textContent = MathEngine.formatInr(res.oldRegime.totalTax);
        primSub.textContent = `Effective Tax Rate: ${res.oldRegime.effectiveRate.toFixed(2)}% | Total Deductions: ${MathEngine.formatInr(res.oldRegime.totalDeductions)}`;
      }

      // Update Regime Boxes
      const boxNew = document.getElementById('regimeBoxNew');
      const boxOld = document.getElementById('regimeBoxOld');

      if (isNewBetter) {
        boxNew.classList.add('highlight');
        boxOld.classList.remove('highlight');
      } else {
        boxOld.classList.add('highlight');
        boxNew.classList.remove('highlight');
      }

      document.getElementById('resTaxNewVal').textContent = MathEngine.formatInr(res.newRegime.totalTax);
      document.getElementById('resTakeHomeNew').textContent = `In-Hand: ${MathEngine.formatInr(res.newRegime.annualTakeHome)} (${MathEngine.formatInr(res.newRegime.monthlyTakeHome)}/mo)`;
      document.getElementById('resDedNewText').textContent = `Standard Ded: ${MathEngine.formatInr(res.newRegime.standardDeduction)}`;

      document.getElementById('resTaxOldVal').textContent = MathEngine.formatInr(res.oldRegime.totalTax);
      document.getElementById('resTakeHomeOld').textContent = `In-Hand: ${MathEngine.formatInr(res.oldRegime.annualTakeHome)} (${MathEngine.formatInr(res.oldRegime.monthlyTakeHome)}/mo)`;
      document.getElementById('resDedOldText').textContent = `Total Ded: ${MathEngine.formatInr(res.oldRegime.totalDeductions)}`;

      // Update Secondary 2x2 Grid
      const best = isNewBetter ? res.newRegime : res.oldRegime;
      document.getElementById('resTaxMonthlyPay').textContent = MathEngine.formatInr(best.monthlyTakeHome);
      document.getElementById('resTaxAnnualPay').textContent = MathEngine.formatInr(best.annualTakeHome);
      document.getElementById('resTaxSavings').textContent = MathEngine.formatInr(savings);
      document.getElementById('resTaxEffectiveRate').textContent = `${best.effectiveRate.toFixed(2)}%`;

      // Detailed Comparison Table
      const compBody = document.getElementById('taxComparisonTableBody');
      if (compBody) {
        compBody.innerHTML = `
          <tr>
            <td>Gross Total Income</td>
            <td>${MathEngine.formatInr(res.grossAnnualIncome)}</td>
            <td>${MathEngine.formatInr(res.grossAnnualIncome)}</td>
          </tr>
          <tr>
            <td>Standard Deduction</td>
            <td>-${MathEngine.formatInr(res.newRegime.standardDeduction)}</td>
            <td>-${MathEngine.formatInr(res.oldRegime.standardDeduction)}</td>
          </tr>
          <tr>
            <td>Section 80C Deductions</td>
            <td>Not Applicable</td>
            <td>-${MathEngine.formatInr(res.oldRegime.deductions80C)}</td>
          </tr>
          <tr>
            <td>Section 80D Health Insurance</td>
            <td>Not Applicable</td>
            <td>-${MathEngine.formatInr(res.oldRegime.deductions80D)}</td>
          </tr>
          <tr>
            <td>Section 80CCD(1B) NPS</td>
            <td>Not Applicable</td>
            <td>-${MathEngine.formatInr(res.oldRegime.deductions80CCD1B)}</td>
          </tr>
          <tr>
            <td>Section 24(b) Home Loan Interest</td>
            <td>Not Applicable</td>
            <td>-${MathEngine.formatInr(res.oldRegime.deductions24b)}</td>
          </tr>
          <tr>
            <td>HRA & Other Exemptions</td>
            <td>Not Applicable</td>
            <td>-${MathEngine.formatInr(res.oldRegime.hraExemption + res.oldRegime.otherDeductions)}</td>
          </tr>
          <tr style="background:var(--slate-50); font-weight:600;">
            <td>Net Taxable Income</td>
            <td>${MathEngine.formatInr(res.newRegime.taxableIncome)}</td>
            <td>${MathEngine.formatInr(res.oldRegime.taxableIncome)}</td>
          </tr>
          <tr>
            <td>Tax Computed on Slabs</td>
            <td>${MathEngine.formatInr(res.newRegime.taxBeforeRebate)}</td>
            <td>${MathEngine.formatInr(res.oldRegime.taxBeforeRebate)}</td>
          </tr>
          <tr>
            <td>Section 87A Tax Rebate</td>
            <td>-${MathEngine.formatInr(res.newRegime.rebate87A)}</td>
            <td>-${MathEngine.formatInr(res.oldRegime.rebate87A)}</td>
          </tr>
          <tr>
            <td>Surcharge</td>
            <td>${MathEngine.formatInr(res.newRegime.surcharge)}</td>
            <td>${MathEngine.formatInr(res.oldRegime.surcharge)}</td>
          </tr>
          <tr>
            <td>Health & Education Cess (4%)</td>
            <td>${MathEngine.formatInr(res.newRegime.cess)}</td>
            <td>${MathEngine.formatInr(res.oldRegime.cess)}</td>
          </tr>
          <tr style="font-weight:700; background:${isNewBetter ? 'var(--blue-50)' : 'transparent'};">
            <td><strong>Total Tax Payable</strong></td>
            <td style="color:${isNewBetter ? 'var(--blue-700)' : 'var(--slate-900)'};">${MathEngine.formatInr(res.newRegime.totalTax)}</td>
            <td style="color:${!isNewBetter ? '#059669' : 'var(--slate-900)'};">${MathEngine.formatInr(res.oldRegime.totalTax)}</td>
          </tr>
          <tr style="font-weight:700; background:${isNewBetter ? 'var(--blue-50)' : 'transparent'};">
            <td><strong>Annual Net Take-Home</strong></td>
            <td style="color:${isNewBetter ? 'var(--blue-700)' : 'var(--slate-900)'};">${MathEngine.formatInr(res.newRegime.annualTakeHome)}</td>
            <td style="color:${!isNewBetter ? '#059669' : 'var(--slate-900)'};">${MathEngine.formatInr(res.oldRegime.annualTakeHome)}</td>
          </tr>
        `;
      }

      // New Regime Slabs Breakdown Table
      const slabsBody = document.getElementById('taxSlabsTableBody');
      if (slabsBody) {
        slabsBody.innerHTML = res.newRegime.slabs.map(slab => `
          <tr>
            <td><strong>${slab.slab}</strong></td>
            <td><span class="calc-card-badge">${slab.rate}</span></td>
            <td>${MathEngine.formatInr(slab.amount)}</td>
            <td style="font-weight:700; color:var(--blue-700);">${MathEngine.formatInr(slab.tax)}</td>
          </tr>
        `).join('');
      }
    };

    // Synced slider and input
    inputGross.addEventListener('input', () => {
      sliderGross.value = inputGross.value;
      recalculate();
    });
    sliderGross.addEventListener('input', () => {
      inputGross.value = sliderGross.value;
      recalculate();
    });

    // Employment pills
    document.querySelectorAll('#taxEmploymentPills [data-emp]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#taxEmploymentPills [data-emp]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        employmentType = btn.getAttribute('data-emp');
        recalculate();
      });
    });

    // Gross presets
    document.querySelectorAll('#taxGrossPresets [data-gross]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#taxGrossPresets [data-gross]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-gross');
        inputGross.value = val;
        sliderGross.value = val;
        recalculate();
      });
    });

    selectAge.addEventListener('change', recalculate);
    input80C.addEventListener('input', recalculate);
    input80D.addEventListener('input', recalculate);
    input80CCD.addEventListener('input', recalculate);
    input24b.addEventListener('input', recalculate);
    inputHRA.addEventListener('input', recalculate);
    inputOther.addEventListener('input', recalculate);

    // Reset button
    document.getElementById('btnResetTax').addEventListener('click', () => {
      inputGross.value = 1200000;
      sliderGross.value = 1200000;
      selectAge.value = 'below60';
      employmentType = 'salaried';
      document.querySelectorAll('#taxEmploymentPills [data-emp]').forEach(b => b.classList.remove('active'));
      document.querySelector('#taxEmploymentPills [data-emp="salaried"]').classList.add('active');
      input80C.value = 150000;
      input80D.value = 25000;
      input80CCD.value = 50000;
      input24b.value = 0;
      inputHRA.value = 0;
      inputOther.value = 0;
      document.querySelectorAll('#taxGrossPresets [data-gross]').forEach(b => b.classList.remove('active'));
      document.querySelector('#taxGrossPresets [data-gross="1200000"]').classList.add('active');
      recalculate();
    });

    // Copy Result
    document.getElementById('btnCopyTax').addEventListener('click', () => {
      const taxVal = document.getElementById('resTaxPayable').textContent;
      const inHand = document.getElementById('resTaxMonthlyPay').textContent;
      const title = document.getElementById('primaryTaxLabel').textContent;
      navigator.clipboard.writeText(`${title}: ${taxVal} | Monthly In-Hand: ${inHand}`);
      Toast.show('Tax calculation summary copied to clipboard!');
    });

    // Save to History
    document.getElementById('btnSaveTax').addEventListener('click', () => {
      const taxVal = document.getElementById('resTaxPayable').textContent;
      const gross = inputGross.value;
      const monthly = document.getElementById('resTaxMonthlyPay').textContent;
      HistoryManager.add({
        calculatorTitle: 'Income Tax Calculator (FY 2024-25 & 2025-26)',
        resultText: `Tax: ${taxVal}`,
        inputsSummary: `Gross: ₹${Number(gross).toLocaleString('en-IN')} | In-Hand: ${monthly}`
      });
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcTax');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  },

  // 20. Pension Calculator Logic (EPF, EPS-95, NPS Combined)
  bindPensionCalculator() {
    const inputAge = document.getElementById('pensionCurrentAge');
    const sliderAge = document.getElementById('sliderPensionCurrentAge');
    const inputRetireAge = document.getElementById('pensionRetireAge');

    const inputSalary = document.getElementById('pensionSalary');
    const sliderSalary = document.getElementById('sliderPensionSalary');
    const inputSalaryHike = document.getElementById('pensionSalaryHike');

    const inputEpfBalance = document.getElementById('pensionEpfBalance');
    const inputEpfRate = document.getElementById('pensionEpfRate');

    const inputNpsMonthly = document.getElementById('pensionNpsMonthly');
    const sliderNpsMonthly = document.getElementById('sliderPensionNpsMonthly');
    const inputNpsReturn = document.getElementById('pensionNpsReturn');
    const inputNpsBalance = document.getElementById('pensionNpsBalance');

    const inputAnnuityPct = document.getElementById('pensionAnnuityPct');
    const inputAnnuityRate = document.getElementById('pensionAnnuityRate');

    const recalculate = () => {
      const currentAge = parseFloat(inputAge.value) || 28;
      const retirementAge = parseFloat(inputRetireAge.value) || 58;
      const monthlyBasicSalary = parseFloat(inputSalary.value) || 50000;
      const annualSalaryHike = parseFloat(inputSalaryHike.value) || 7.0;

      const existingEpfBalance = parseFloat(inputEpfBalance.value) || 0;
      const epfInterestRate = parseFloat(inputEpfRate.value) || 8.25;

      const monthlyNpsContribution = parseFloat(inputNpsMonthly.value) || 0;
      const npsExpectedReturn = parseFloat(inputNpsReturn.value) || 10.0;
      const existingNpsBalance = parseFloat(inputNpsBalance.value) || 0;

      const npsAnnuityPercent = parseFloat(inputAnnuityPct.value) || 40;
      const annuityReturnRate = parseFloat(inputAnnuityRate.value) || 6.5;

      const res = MathEngine.calculatePension({
        currentAge,
        retirementAge,
        monthlyBasicSalary,
        annualSalaryHike,
        epfInterestRate,
        existingEpfBalance,
        monthlyNpsContribution,
        npsExpectedReturn,
        existingNpsBalance,
        npsAnnuityPercent,
        annuityReturnRate
      });

      // Update text displays
      document.getElementById('valPensionCurrentAge').textContent = `${currentAge} Years`;
      document.getElementById('valPensionSalary').textContent = `${MathEngine.formatInr(monthlyBasicSalary)} / mo`;
      document.getElementById('valPensionSalaryHike').textContent = `${annualSalaryHike.toFixed(1)}%`;
      document.getElementById('valPensionNpsMonthly').textContent = `${MathEngine.formatInr(monthlyNpsContribution)} / mo`;
      document.getElementById('valPensionNpsReturn').textContent = `${npsExpectedReturn.toFixed(1)}%`;
      document.getElementById('valPensionAnnuityPct').textContent = `${npsAnnuityPercent}%`;
      document.getElementById('valPensionAnnuityRate').textContent = `${annuityReturnRate.toFixed(1)}%`;

      // Update Primary Result Box
      document.getElementById('pensionResultLabel').textContent = `Total Monthly Pension at Age ${res.summary.retirementAge}`;
      document.getElementById('resPensionMonthlyTotal').textContent = `${MathEngine.formatInr(res.summary.totalMonthlyPension)} / mo`;
      document.getElementById('resPensionSub').textContent = `Combined from EPS-95 Govt Pension (${MathEngine.formatInr(res.eps.monthlyPension)}/mo) & NPS Life Annuity (${MathEngine.formatInr(res.nps.monthlyPension)}/mo)`;

      // Update Secondary Metrics
      document.getElementById('resTotalCorpus').textContent = MathEngine.formatInr(res.summary.totalRetirementCorpus);
      document.getElementById('resTotalLumpSum').textContent = MathEngine.formatInr(res.summary.epfMaturityCorpus + res.nps.lumpSumAmount);
      document.getElementById('resYearsToRetire').textContent = `${res.summary.yearsToRetire} Years`;
      document.getElementById('resTotalGrowth').textContent = MathEngine.formatInr(res.epf.totalInterestEarned + res.nps.wealthGain);

      // Update Pillar Cards
      document.getElementById('resEpfMaturity').textContent = MathEngine.formatInr(res.epf.finalBalance);
      document.getElementById('resEpfDesc').textContent = `100% Tax-Free lump sum under Sec 10(11). Compounded @ ${res.epf.currentInterestRate}% p.a. Total interest: ${MathEngine.formatInr(res.epf.totalInterestEarned)}.`;

      document.getElementById('resEpsMonthly').textContent = `${MathEngine.formatInr(res.eps.monthlyPension)} / mo`;
      document.getElementById('resEpsDesc').textContent = res.eps.eligible
        ? `Guaranteed EPFO pension for life. Based on ${res.eps.pensionableService} service yrs (incl. bonus) & ₹${res.eps.pensionableSalary.toLocaleString('en-IN')} wage ceiling.`
        : `Statutory minimum 10 years contributory service required for monthly EPS-95 pension.`;

      document.getElementById('resNpsMonthly').textContent = `${MathEngine.formatInr(res.nps.monthlyPension)} / mo`;
      document.getElementById('resNpsDesc').textContent = `From ${res.nps.annuityPercent}% annuity capital (${MathEngine.formatInr(res.nps.annuityAmount)}). Plus ${MathEngine.formatInr(res.nps.lumpSumAmount)} tax-free lump sum (${res.nps.lumpSumPercent}%).`;

      // Stacked Bar Allocation
      const totalWealth = res.epf.finalBalance + res.nps.totalCorpus;
      const lumpSumVal = res.epf.finalBalance + res.nps.lumpSumAmount;
      const annuityVal = res.nps.annuityAmount;

      const lumpPct = totalWealth > 0 ? Math.round((lumpSumVal / totalWealth) * 100) : 75;
      const annPct = 100 - lumpPct;

      document.getElementById('barPensionLumpSum').style.width = `${lumpPct}%`;
      document.getElementById('barPensionAnnuity').style.width = `${annPct}%`;
      document.getElementById('pensionRatioText').textContent = `Tax-Free Cash: ${lumpPct}% | Annuity Capital: ${annPct}%`;

      // EPF Schedule Table
      const schedBody = document.getElementById('epfScheduleTableBody');
      if (schedBody && res.epf.schedule) {
        const schedule = res.epf.schedule;
        // Sample every 5 years + first + last
        const milestoneRows = schedule.filter((row, idx) => (idx + 1) % 5 === 0 || idx === 0 || idx === schedule.length - 1);

        schedBody.innerHTML = milestoneRows.map(row => `
          <tr>
            <td><strong>Age ${row.age}</strong> (Yr ${row.year})</td>
            <td>${MathEngine.formatInr(row.basicSalary)}</td>
            <td>${MathEngine.formatInr(row.employeeContrib + row.employerContrib)}</td>
            <td>${MathEngine.formatInr(row.interestEarned)}</td>
            <td style="font-weight:700; color:var(--blue-700);">${MathEngine.formatInr(row.closingBalance)}</td>
          </tr>
        `).join('');
      }
    };

    // Age sync
    inputAge.addEventListener('input', () => {
      sliderAge.value = inputAge.value;
      recalculate();
    });
    sliderAge.addEventListener('input', () => {
      inputAge.value = sliderAge.value;
      recalculate();
    });

    // Retirement age pills
    document.querySelectorAll('#pensionRetireAgePills [data-retire]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#pensionRetireAgePills [data-retire]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputRetireAge.value = btn.getAttribute('data-retire');
        recalculate();
      });
    });

    // Salary sync
    inputSalary.addEventListener('input', () => {
      sliderSalary.value = inputSalary.value;
      recalculate();
    });
    sliderSalary.addEventListener('input', () => {
      inputSalary.value = sliderSalary.value;
      recalculate();
    });

    // Salary presets
    document.querySelectorAll('#pensionSalaryPresets [data-sal]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#pensionSalaryPresets [data-sal]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-sal');
        inputSalary.value = val;
        sliderSalary.value = val;
        recalculate();
      });
    });

    // Salary hike presets
    document.querySelectorAll('#pensionHikePresets [data-hike]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#pensionHikePresets [data-hike]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputSalaryHike.value = btn.getAttribute('data-hike');
        recalculate();
      });
    });
    inputSalaryHike.addEventListener('input', recalculate);

    inputEpfBalance.addEventListener('input', recalculate);

    // NPS sync
    inputNpsMonthly.addEventListener('input', () => {
      sliderNpsMonthly.value = inputNpsMonthly.value;
      recalculate();
    });
    sliderNpsMonthly.addEventListener('input', () => {
      inputNpsMonthly.value = sliderNpsMonthly.value;
      recalculate();
    });

    // NPS presets
    document.querySelectorAll('#pensionNpsPresets [data-nps]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#pensionNpsPresets [data-nps]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.getAttribute('data-nps');
        inputNpsMonthly.value = val;
        sliderNpsMonthly.value = val;
        recalculate();
      });
    });

    // NPS return presets
    document.querySelectorAll('#pensionNpsReturnPresets [data-return]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#pensionNpsReturnPresets [data-return]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputNpsReturn.value = btn.getAttribute('data-return');
        recalculate();
      });
    });
    inputNpsReturn.addEventListener('input', recalculate);
    inputNpsBalance.addEventListener('input', recalculate);

    // Annuity presets
    document.querySelectorAll('#pensionAnnuityPresets [data-annuity]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#pensionAnnuityPresets [data-annuity]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputAnnuityPct.value = btn.getAttribute('data-annuity');
        recalculate();
      });
    });
    inputAnnuityPct.addEventListener('input', recalculate);
    inputAnnuityRate.addEventListener('input', recalculate);

    // Reset button
    document.getElementById('btnResetPension').addEventListener('click', () => {
      inputAge.value = 28;
      sliderAge.value = 28;
      inputRetireAge.value = 58;
      document.querySelectorAll('#pensionRetireAgePills [data-retire]').forEach(b => b.classList.remove('active'));
      document.querySelector('#pensionRetireAgePills [data-retire="58"]').classList.add('active');

      inputSalary.value = 50000;
      sliderSalary.value = 50000;
      inputSalaryHike.value = 7.0;

      inputEpfBalance.value = 200000;
      inputNpsMonthly.value = 5000;
      sliderNpsMonthly.value = 5000;
      inputNpsReturn.value = 10.0;
      inputNpsBalance.value = 50000;
      inputAnnuityPct.value = 40;
      inputAnnuityRate.value = 6.5;

      document.querySelectorAll('#pensionSalaryPresets [data-sal]').forEach(b => b.classList.remove('active'));
      document.querySelector('#pensionSalaryPresets [data-sal="50000"]').classList.add('active');

      document.querySelectorAll('#pensionNpsPresets [data-nps]').forEach(b => b.classList.remove('active'));
      document.querySelector('#pensionNpsPresets [data-nps="5000"]').classList.add('active');

      document.querySelectorAll('#pensionAnnuityPresets [data-annuity]').forEach(b => b.classList.remove('active'));
      document.querySelector('#pensionAnnuityPresets [data-annuity="40"]').classList.add('active');

      recalculate();
    });

    // Copy Result
    document.getElementById('btnCopyPension').addEventListener('click', () => {
      const pension = document.getElementById('resPensionMonthlyTotal').textContent;
      const corpus = document.getElementById('resTotalCorpus').textContent;
      const lump = document.getElementById('resTotalLumpSum').textContent;
      navigator.clipboard.writeText(`Monthly Retirement Pension: ${pension} | Total Corpus: ${corpus} | Tax-Free Lump Sum: ${lump}`);
      Toast.show('Pension retirement plan copied to clipboard!');
    });

    // Save to History
    document.getElementById('btnSavePension').addEventListener('click', () => {
      const pension = document.getElementById('resPensionMonthlyTotal').textContent;
      const corpus = document.getElementById('resTotalCorpus').textContent;
      HistoryManager.add({
        calculatorTitle: 'Pension & Retirement Calculator (EPF/EPS/NPS)',
        resultText: `Pension: ${pension}`,
        inputsSummary: `Corpus: ${corpus} | Retires at ${inputRetireAge.value}`
      });
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcPension');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  },

  // 19. Word & Character Counter Logic
  bindWordCounter() {
    const inputArea = document.getElementById('wordInputText');
    if (!inputArea) return;

    const recalculate = () => {
      const text = inputArea.value || '';
      const stats = MathEngine.calculateWordCount(text);

      document.getElementById('resWordCount').textContent = stats.words.toLocaleString();
      document.getElementById('resCharCount').textContent = stats.charsWithSpaces.toLocaleString();
      document.getElementById('resCharNoSpaces').textContent = stats.charsNoSpaces.toLocaleString();
      document.getElementById('resSentenceCount').textContent = stats.sentences.toLocaleString();
      document.getElementById('resParagraphCount').textContent = stats.paragraphs.toLocaleString();

      document.getElementById('resReadingTime').textContent = stats.readingTimeText;
      document.getElementById('resSpeakingTime').textContent = stats.speakingTimeText;
      document.getElementById('resReadingTimeSub').textContent = `Estimated reading time: ${stats.readingTimeText}`;
      document.getElementById('valLiveWordCount').textContent = `${stats.words.toLocaleString()} words • ${stats.charsWithSpaces.toLocaleString()} characters`;
    };

    inputArea.addEventListener('input', recalculate);

    // Text formatting actions
    document.getElementById('btnClearWordText')?.addEventListener('click', () => {
      inputArea.value = '';
      recalculate();
      inputArea.focus();
    });

    document.getElementById('btnWordUpper')?.addEventListener('click', () => {
      inputArea.value = inputArea.value.toUpperCase();
      recalculate();
      Toast.show('Converted to UPPERCASE');
    });

    document.getElementById('btnWordLower')?.addEventListener('click', () => {
      inputArea.value = inputArea.value.toLowerCase();
      recalculate();
      Toast.show('Converted to lowercase');
    });

    document.getElementById('btnWordTitle')?.addEventListener('click', () => {
      inputArea.value = inputArea.value.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
      recalculate();
      Toast.show('Converted to Title Case');
    });

    document.getElementById('btnWordSentence')?.addEventListener('click', () => {
      inputArea.value = inputArea.value.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
      recalculate();
      Toast.show('Converted to Sentence case');
    });

    document.getElementById('btnWordCleanSpaces')?.addEventListener('click', () => {
      inputArea.value = inputArea.value.replace(/[ \t]+/g, ' ').replace(/^\s+|\s+$/gm, '');
      recalculate();
      Toast.show('Cleaned extra spaces & tabs');
    });

    // Copy text
    document.getElementById('btnCopyWordText')?.addEventListener('click', () => {
      if (!inputArea.value.trim()) {
        Toast.show('Text is empty to copy!');
        return;
      }
      navigator.clipboard.writeText(inputArea.value);
      Toast.show('Text copied to clipboard!');
    });

    // Copy metrics
    document.getElementById('btnCopyWordStats')?.addEventListener('click', () => {
      const words = document.getElementById('resWordCount').textContent;
      const chars = document.getElementById('resCharCount').textContent;
      const sentences = document.getElementById('resSentenceCount').textContent;
      const readTime = document.getElementById('resReadingTime').textContent;
      navigator.clipboard.writeText(`Words: ${words} | Characters: ${chars} | Sentences: ${sentences} | Reading Time: ${readTime}`);
      Toast.show('Text statistics summary copied!');
    });

    // Calculate button
    const btnCalc = document.getElementById('btnCalcWordCount');
    if (btnCalc) {
      btnCalc.addEventListener('click', () => {
        recalculate();
        const resultsCard = document.querySelector('.calc-results-card');
        if (resultsCard) {
          resultsCard.classList.remove('results-pulse-effect');
          void resultsCard.offsetWidth;
          resultsCard.classList.add('results-pulse-effect');
          if (window.innerWidth <= 900) {
            resultsCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    recalculate();
  }
};

if (typeof window !== 'undefined') {
  window.CalculatorUI = CalculatorUI;
}
