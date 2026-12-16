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
    const inrLockedSlugs = ['sip', 'loan', 'income-tax', 'pension'];
    if (inrLockedSlugs.includes(this.activeCalcSlug)) {
      this.activeCurrency = '₹';
      if (code && code !== 'INR' && window.Toast) {
        window.Toast.show('Currency saved. This Indian financial calculator remains denominated in Indian Rupees (₹ INR).', 'info');
      }
      return;
    }
    this.activeCurrency = symbol;
    if (this.activeCalcSlug) {
      this.render(this.activeCalcSlug);
    }
  },

  render(slug) {
    this.activeCalcSlug = slug;
    const inrLockedSlugs = ['sip', 'loan', 'income-tax', 'pension'];
    this.activeCurrency = inrLockedSlugs.includes(slug)
      ? '₹'
      : (window.Navigation ? window.Navigation.activeCurrency : '$');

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
    else if (['length-converter', 'volume-converter', 'weight-converter', 'temperature-converter', 'area-converter', 'speed-converter', 'data-storage', 'data-storage-converter'].includes(slug)) bodyHtml = this.getUnitConverterTemplate(calc, slug);
    else if (slug === 'tip') bodyHtml = this.getTipTemplate(calc);
    else if (slug === 'age') bodyHtml = this.getAgeTemplate(calc);
    else if (slug === 'discount') bodyHtml = this.getDiscountTemplate(calc);
    else if (slug === 'salary') bodyHtml = this.getSalaryTemplate(calc);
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
              <input type="number" id="sipMonthly" class="calc-input has-prefix" value="5000" min="100" max="10000000" step="500">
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
              <span>⚖️ Illustrative LTCG Tax Estimate (Section 112A Lump-Sum Model)</span>
              <span class="calc-card-badge" style="background:#fef3c7; color:#92400e;">Illustrative Simulation Only</span>
            </div>
            <div style="font-size:0.78rem; line-height:1.55; color:var(--slate-600);" id="sipTaxDesc">
              Simulates an illustrative single lump-sum redemption of the entire accumulated corpus in one financial year for an equity fund under Section 112A (Finance Act 2024 / Income-tax Act, 2025 transitional provisions: 12.5% LTCG exceeding ₹1.25 Lakhs + 4% cess).
              <div style="margin:0.35rem 0; padding:0.35rem 0.5rem; background:#fffbeb; border-radius:4px; font-size:0.74rem; color:#78350f;">
                <strong>Limitations:</strong> Tax applies only upon actual redemption (not on unrealized compounding gains). Installments acquired in the trailing 12 months are STCG (20% under Section 111A) without exemption. Phased redemptions (SWP) over multiple financial years utilize separate ₹1.25L annual exemptions with FIFO lot tracking.
              </div>
              Illustrative tax on full lump-sum redemption: <strong id="resSipTaxAmt">₹1,94,720</strong>. Illustrative post-tax corpus: <strong id="resSipPostTax">₹23,28,160</strong>.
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

          <!-- Standard Reducing Balance Formula Banner -->
          <div style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:center; gap:0.5rem; margin-bottom:1.25rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span><strong>Standard Formula:</strong> The calculator uses the standard monthly reducing-balance EMI formula. Actual loan terms, interest calculation practices, and repayment schedules may vary by lender.</span>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="loanAmount">Loan Amount</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valLoanAmount">${curr}5,00,000</span>
            </div>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix">${curr}</span>
              <input type="number" id="loanAmount" class="calc-input has-prefix" value="500000" min="10000" max="100000000" step="10000">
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
              <input type="number" id="loanRate" class="calc-input has-suffix" value="10.5" min="1" max="30" step="0.1">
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
              <input type="number" id="loanTenure" class="calc-input has-suffix" value="5" min="1" max="30" step="1">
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
            Calculate Loan EMI (Monthly Reducing Balance)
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
          Loan Amortization Milestone Schedule (Monthly Reducing Balance Method)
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

  // 6. Percentage Calculator Template (7-in-1 parity with percentage.html)
  getPercentageTemplate(calc) {
    const modes = [
      { id: 'what-is', pill: 'What is X% of Y?', label1: 'Percentage X (%)', label2: 'Base Value Y', def1: '15', def2: '200' },
      { id: 'is-what-percent', pill: 'X is what % of Y?' },
      { id: 'pct-increase', pill: '% Increase (X → Y)' },
      { id: 'pct-decrease', pill: '% Decrease (X → Y)' },
      { id: 'increase-by', pill: 'Increase X by Y%' },
      { id: 'decrease-by', pill: 'Decrease X by Y%' },
      { id: 'pct-difference', pill: '% Difference (X & Y)' }
    ];
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Percentage Calculation Mode</span>
          </div>

          <div class="preset-pills" id="pctModePills" style="margin-bottom:1.5rem; flex-wrap:wrap;">
            ${modes.map((m, idx) => `<button type="button" class="preset-pill-btn${idx === 0 ? ' active' : ''}" data-pctmode="${m.id}">${m.pill}</button>`).join('')}
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="pctVal1" id="pctLabel1">${modes[0].label1}</label>
            <div class="calc-input-wrapper">
              <input type="number" id="pctVal1" class="calc-input" value="${modes[0].def1}" step="any" inputmode="decimal">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="pctVal2" id="pctLabel2">${modes[0].label2}</label>
            <div class="calc-input-wrapper">
              <input type="number" id="pctVal2" class="calc-input" value="${modes[0].def2}" step="any" inputmode="decimal">
            </div>
          </div>

          <div id="pctValidationMsg" role="alert" style="display:none; margin-top:0.75rem; padding:0.75rem 1rem; border-radius:10px; background:#fef2f2; border:1px solid #fecaca; color:#b91c1c; font-size:0.88rem; font-weight:600;"></div>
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

          <div style="margin:1rem 0; padding:0.85rem 1rem; border-radius:12px; background:var(--slate-50); border:1px solid var(--slate-200);">
            <div style="font-size:0.75rem; font-weight:700; color:var(--slate-500); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:0.25rem;">Formula Applied</div>
            <div id="resPctFormula" style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:0.86rem; color:var(--slate-800); word-break:break-word;">(15 / 100) × 200 = 30</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Detail 1</div>
              <div class="metric-stat-val" id="resPctSec1">Difference: 170</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Detail 2</div>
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
    else if (slug === 'data-storage' || slug === 'data-storage-converter') initialCat = 'data-storage';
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
            <button type="button" class="unit-category-pill ${initialCat === 'data-storage' ? 'active' : ''}" data-cat="data-storage" data-slug="data-storage">💾 Data Storage</button>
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
              <option value="data-storage" ${initialCat === 'data-storage' ? 'selected' : ''}>Data Storage (SI &amp; IEC)</option>
            </select>
          </div>

          <div class="unit-converter-box">
            <div class="calc-form-group" style="margin-bottom:0;">
              <label class="calc-label" for="unitFromVal">From Value</label>
              <input type="text" inputmode="decimal" id="unitFromVal" class="calc-input" value="100" placeholder="e.g. 100 or 1.5e6" style="margin-bottom:0.5rem;">
              <select id="unitFromUnit" class="calc-input" aria-label="From Unit"></select>
            </div>

            <button type="button" class="unit-swap-btn" id="btnSwapUnits" title="Swap units" aria-label="Swap units">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16"></path></svg>
            </button>

            <div class="calc-form-group" style="margin-bottom:0;">
              <label class="calc-label" for="unitToValDisplay">Converted Value</label>
              <input type="text" id="unitToValDisplay" class="calc-input" value="1" readonly style="margin-bottom:0.5rem; background:var(--blue-50); font-weight:700; color:var(--blue-800);">
              <select id="unitToUnit" class="calc-input" aria-label="To Unit"></select>
            </div>
          </div>

          <div id="unitQuickShortcutsWrap" style="margin-top:1rem;">
            <div style="font-size:0.75rem; font-weight:700; color:var(--slate-500); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:0.4rem;">Quick Conversions</div>
            <div class="preset-pills" id="unitQuickShortcuts" style="flex-wrap:wrap; gap:0.4rem;">
              <button type="button" class="preset-pill-btn" data-shortcut="m:ft">m → ft</button>
              <button type="button" class="preset-pill-btn" data-shortcut="ft:m">ft → m</button>
              <button type="button" class="preset-pill-btn" data-shortcut="km:mi">km → mi</button>
              <button type="button" class="preset-pill-btn" data-shortcut="mi:km">mi → km</button>
              <button type="button" class="preset-pill-btn" data-shortcut="in:cm">in → cm</button>
              <button type="button" class="preset-pill-btn" data-shortcut="cm:in">cm → in</button>
              <button type="button" class="preset-pill-btn" data-shortcut="m:km">m → km</button>
              <button type="button" class="preset-pill-btn" data-shortcut="yd:m">yd → m</button>
            </div>
          </div>

          <div id="unitValidationMsg" role="alert" style="display:none; margin-top:0.85rem; padding:0.75rem 1rem; border-radius:10px; background:#fef2f2; border:1px solid #fecaca; color:#b91c1c; font-size:0.88rem; font-weight:600;"></div>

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
            <div class="primary-result-value" id="resUnitPrimary">1 m</div>
            <div class="primary-result-sub" id="resUnitFormula">100 cm = 1 m</div>
          </div>

          <div id="resUnitNote" style="display:none; margin:0.75rem 0; padding:0.65rem 0.9rem; border-radius:10px; background:var(--slate-50); border:1px solid var(--slate-200); font-size:0.82rem; color:var(--slate-600); line-height:1.5;"></div>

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
    const curr = this.activeCurrency || (window.Navigation ? window.Navigation.activeCurrency : '₹');
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Bill &amp; Gratuity</span>
            <button type="button" class="btn-reset-calc" id="btnResetTip">Reset</button>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="tipBillAmount">Bill Amount</label>
            <div class="calc-input-wrapper">
              <span class="calc-input-affix prefix" id="tipBillPrefix">${curr}</span>
              <input type="text" inputmode="decimal" id="tipBillAmount" class="calc-input has-prefix" value="1000" placeholder="e.g. 1000">
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="tipPercentVal">Tip Percentage</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valTipPercent">15%</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="text" inputmode="decimal" id="tipPercentVal" class="calc-input has-suffix" value="15" placeholder="Custom %">
              <span class="calc-input-affix suffix">%</span>
            </div>
            <div class="preset-pills" id="tipPresetPills">
              <button type="button" class="preset-pill-btn" data-tip="5">5%</button>
              <button type="button" class="preset-pill-btn" data-tip="10">10%</button>
              <button type="button" class="preset-pill-btn" data-tip="12">12%</button>
              <button type="button" class="preset-pill-btn active" data-tip="15">15%</button>
              <button type="button" class="preset-pill-btn" data-tip="18">18%</button>
              <button type="button" class="preset-pill-btn" data-tip="20">20%</button>
              <button type="button" class="preset-pill-btn" data-tip="25">25%</button>
              <button type="button" class="preset-pill-btn" data-tip="30">30%</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="tipPeopleCount">Number of People</label>
              <span style="font-weight:700; color:var(--blue-700);" id="valTipPeople">1 Person</span>
            </div>
            <div class="calc-input-wrapper">
              <input type="text" inputmode="numeric" id="tipPeopleCount" class="calc-input" value="1" placeholder="e.g. 1">
            </div>
            <div class="calc-slider-wrap">
              <input type="range" id="sliderTipPeople" class="calc-range-slider" value="1" min="1" max="20" step="1" aria-label="Number of people slider">
            </div>
          </div>

          <div style="display:flex; align-items:center; gap:0.6rem; margin-top:1rem;">
            <input type="checkbox" id="tipRoundUp" style="width:18px; height:18px; cursor:pointer;">
            <label for="tipRoundUp" style="font-size:0.9rem; font-weight:600; color:var(--slate-700); cursor:pointer;">
              Round up total bill to nearest whole unit
            </label>
          </div>

          <div id="tipValidationMsg" role="alert" style="display:none; margin-top:1rem; padding:0.75rem 1rem; border-radius:8px; background:#fef2f2; border:1px solid #fecaca; color:#b91c1c; font-size:0.875rem; font-weight:600;"></div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Split Breakdown</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label">Total Per Person</div>
            <div class="primary-result-value" id="resTipPerPerson">${curr}1,150.00</div>
            <div class="primary-result-sub" id="resTipSub">Tip per person: ${curr}150.00</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Bill Amount</div>
              <div class="metric-stat-val" id="resTipBillAmount">${curr}1,000.00</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Tip Percentage</div>
              <div class="metric-stat-val" id="resTipPercentDisplay">15%</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Total Tip Amount</div>
              <div class="metric-stat-val" id="resTipTotal">${curr}150.00</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Total Bill Including Tip</div>
              <div class="metric-stat-val" id="resTipBillTotal">${curr}1,150.00</div>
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

  // 10. Fractions Template (10-in-1 parity with fractions.html)
  getFractionsTemplate(calc) {
    const modes = [
      { id: 'add', pill: 'Addition (+)' },
      { id: 'sub', pill: 'Subtraction (−)' },
      { id: 'mul', pill: 'Multiplication (×)' },
      { id: 'div', pill: 'Division (÷)' },
      { id: 'simplify', pill: 'Simplify Fraction' },
      { id: 'frac-to-dec', pill: 'Fraction → Decimal' },
      { id: 'dec-to-frac', pill: 'Decimal → Fraction' },
      { id: 'improper-to-mixed', pill: 'Improper → Mixed' },
      { id: 'mixed-to-improper', pill: 'Mixed → Improper' },
      { id: 'compare', pill: 'Compare Fractions' }
    ];
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Fraction Operation Mode</span>
          </div>

          <div class="preset-pills" id="fracModePills" style="margin-bottom:1.5rem; flex-wrap:wrap;">
            ${modes.map((m, idx) => `<button type="button" class="preset-pill-btn${idx === 0 ? ' active' : ''}" data-fracmode="${m.id}">${m.pill}</button>`).join('')}
          </div>

          <div id="fracPanelBinary">
            <div class="fraction-row" style="flex-wrap:wrap; gap:1rem; justify-content:center;">
              <div class="fraction-box">
                <label class="calc-label" for="fracNum1" style="font-size:0.78rem; margin-bottom:0.25rem;">Numerator 1</label>
                <input type="text" inputmode="numeric" id="fracNum1" class="calc-input" value="1" aria-label="Numerator 1" style="text-align:center;">
                <div class="fraction-bar"></div>
                <input type="text" inputmode="numeric" id="fracDen1" class="calc-input" value="2" aria-label="Denominator 1" style="text-align:center;">
                <label class="calc-label" for="fracDen1" style="font-size:0.78rem; margin-top:0.25rem;">Denominator 1</label>
              </div>

              <div id="fracOpBadge" style="font-size:1.5rem; font-weight:800; color:var(--blue-600); min-width:2.2rem; text-align:center;">+</div>

              <div class="fraction-box">
                <label class="calc-label" for="fracNum2" style="font-size:0.78rem; margin-bottom:0.25rem;">Numerator 2</label>
                <input type="text" inputmode="numeric" id="fracNum2" class="calc-input" value="1" aria-label="Numerator 2" style="text-align:center;">
                <div class="fraction-bar"></div>
                <input type="text" inputmode="numeric" id="fracDen2" class="calc-input" value="3" aria-label="Denominator 2" style="text-align:center;">
                <label class="calc-label" for="fracDen2" style="font-size:0.78rem; margin-top:0.25rem;">Denominator 2</label>
              </div>
            </div>
          </div>

          <div id="fracPanelSingle" style="display:none;">
            <div class="fraction-row" style="justify-content:center;">
              <div class="fraction-box">
                <label class="calc-label" for="fracSingleNum" style="font-size:0.78rem; margin-bottom:0.25rem;">Numerator</label>
                <input type="text" inputmode="numeric" id="fracSingleNum" class="calc-input" value="12" aria-label="Numerator" style="text-align:center;">
                <div class="fraction-bar"></div>
                <input type="text" inputmode="numeric" id="fracSingleDen" class="calc-input" value="18" aria-label="Denominator" style="text-align:center;">
                <label class="calc-label" for="fracSingleDen" style="font-size:0.78rem; margin-top:0.25rem;">Denominator</label>
              </div>
            </div>
          </div>

          <div id="fracPanelDecimal" style="display:none;">
            <div class="calc-form-group">
              <label class="calc-label" for="fracDecInput">Decimal Value</label>
              <div class="calc-input-wrapper">
                <input type="text" inputmode="decimal" id="fracDecInput" class="calc-input" value="0.75" placeholder="e.g. 0.75 or -1.25">
              </div>
            </div>
          </div>

          <div id="fracPanelMixed" style="display:none;">
            <div class="fraction-row" style="justify-content:center; align-items:center; gap:0.85rem; flex-wrap:wrap;">
              <div style="width:90px;">
                <label class="calc-label" for="fracMixedWhole" style="font-size:0.78rem; margin-bottom:0.25rem;">Whole</label>
                <input type="text" inputmode="numeric" id="fracMixedWhole" class="calc-input" value="2" aria-label="Whole number" style="text-align:center;">
              </div>
              <div class="fraction-box">
                <label class="calc-label" for="fracMixedNum" style="font-size:0.78rem; margin-bottom:0.25rem;">Numerator</label>
                <input type="text" inputmode="numeric" id="fracMixedNum" class="calc-input" value="1" aria-label="Mixed numerator" style="text-align:center;">
                <div class="fraction-bar"></div>
                <input type="text" inputmode="numeric" id="fracMixedDen" class="calc-input" value="3" aria-label="Mixed denominator" style="text-align:center;">
                <label class="calc-label" for="fracMixedDen" style="font-size:0.78rem; margin-top:0.25rem;">Denominator</label>
              </div>
            </div>
          </div>

          <div id="fracValidationMsg" role="alert" style="display:none; margin-top:1rem; padding:0.75rem 1rem; border-radius:10px; background:#fef2f2; border:1px solid #fecaca; color:#b91c1c; font-size:0.88rem; font-weight:600;"></div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Exact Fraction Result</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label" id="resFracLabel">1/2 + 1/3</div>
            <div class="primary-result-value" id="resFracValue">5/6</div>
            <div class="primary-result-sub" id="resFracSub">Simplified proper fraction</div>
          </div>

          <div style="margin:1rem 0; padding:0.85rem 1rem; border-radius:12px; background:var(--slate-50); border:1px solid var(--slate-200);">
            <div style="font-size:0.75rem; font-weight:700; color:var(--slate-500); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:0.25rem;">Formula &amp; Steps</div>
            <div id="resFracFormula" style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:0.85rem; color:var(--slate-800); margin-bottom:0.35rem; word-break:break-word;">a/b + c/d = (ad + bc) / bd</div>
            <div id="resFracSteps" style="font-size:0.84rem; color:var(--slate-600); line-height:1.5; word-break:break-word;">(1×3 + 1×2) / (2×3) = 5/6</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label" id="resFracSec1Label">Mixed / Whole</div>
              <div class="metric-stat-val" id="resFracSec1">5/6</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label" id="resFracSec2Label">Decimal Value</div>
              <div class="metric-stat-val" id="resFracSec2">0.833333</div>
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

  // 11. Age Calculator Template (calendar-accurate parity across SPA and age.html)
  getAgeTemplate(calc) {
    const now = new Date();
    const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Birth &amp; Reference Dates</span>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="ageBirthDate">Date of Birth</label>
            <div class="calc-input-wrapper">
              <input type="date" id="ageBirthDate" class="calc-input" value="1995-08-15">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="ageRefDate">Calculate Age As Of</label>
            <div class="calc-input-wrapper">
              <input type="date" id="ageRefDate" class="calc-input" value="${todayIso}">
            </div>
          </div>

          <p style="font-size:0.78rem; color:var(--slate-500); line-height:1.5; margin-top:0.5rem;">
            Leap-year convention: For February 29 birth dates, non-leap-year birthdays are observed on <strong>March 1</strong>.
          </p>

          <div id="ageValidationMsg" role="alert" style="display:none; margin-top:0.75rem; padding:0.75rem 1rem; border-radius:10px; background:#fef2f2; border:1px solid #fecaca; color:#b91c1c; font-size:0.88rem; font-weight:600;"></div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Chronological Age &amp; Milestones</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label" id="resAgeLabel">Exact Calendar Age</div>
            <div class="primary-result-value" id="resAgeYears">—</div>
            <div class="primary-result-sub" id="resAgeMonthsDays">—</div>
          </div>

          <div style="margin:1rem 0; padding:0.85rem 1rem; border-radius:12px; background:var(--slate-50); border:1px solid var(--slate-200);">
            <div style="font-size:0.75rem; font-weight:700; color:var(--slate-500); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:0.25rem;">Time Lived Breakdown</div>
            <div id="resAgeBreakdown" style="font-size:0.85rem; color:var(--slate-700); line-height:1.55;">—</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label">Total Days Lived</div>
              <div class="metric-stat-val" id="resAgeTotalDays">—</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label">Birth Day of Week</div>
              <div class="metric-stat-val" id="resAgeBornDay">—</div>
            </div>
            <div class="metric-stat-box" style="grid-column: span 2;">
              <div class="metric-stat-label">Next Birthday</div>
              <div class="metric-stat-val" id="resAgeNextBday" style="font-size:0.95rem;">—</div>
            </div>
          </div>

          <div style="margin-top:1rem; padding:0.85rem 1rem; border-radius:12px; background:var(--slate-50); border:1px solid var(--slate-200);">
            <div style="font-size:0.75rem; font-weight:700; color:var(--slate-500); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:0.35rem;">Day Milestones</div>
            <div id="resAgeMilestones" style="font-size:0.84rem; color:var(--slate-700); line-height:1.6;">—</div>
          </div>

          <div class="results-actions-row">
            <button type="button" class="btn-result-action primary" id="btnCopyAge">Copy Result</button>
            <button type="button" class="btn-result-action" id="btnSaveAge">Save to History</button>
          </div>
        </div>
      </div>
    `;
  },

  // 12. Discount Template (6-in-1 parity across SPA and discount.html)
  getDiscountTemplate(calc) {
    const curr = this.activeCurrency || '₹';
    const modes = [
      { id: 'disc-amount', pill: 'Discount Amount' },
      { id: 'final-price', pill: 'Final Price' },
      { id: 'disc-percent', pill: 'Discount %' },
      { id: 'orig-price', pill: 'Original Price' },
      { id: 'successive', pill: 'Successive Discounts' },
      { id: 'disc-tax', pill: 'Discount + Tax' }
    ];
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Discount Calculation Mode</span>
          </div>

          <div class="preset-pills" id="discModePills" style="margin-bottom:1.5rem; flex-wrap:wrap;">
            ${modes.map((m, idx) => `<button type="button" class="preset-pill-btn${idx === 0 ? ' active' : ''}" data-discmode="${m.id}">${m.pill}</button>`).join('')}
          </div>

          <!-- Mode 1 & 2: Original Price + Discount % -->
          <div id="discPanelStandard">
            <div class="calc-form-group">
              <label class="calc-label" for="discPrice1">Original Price</label>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">${curr}</span>
                <input type="number" id="discPrice1" class="calc-input has-prefix" value="1000" step="any" inputmode="decimal">
              </div>
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="discPct1">Discount Percentage (%)</label>
              <div class="calc-input-wrapper">
                <input type="number" id="discPct1" class="calc-input has-suffix" value="20" step="any" inputmode="decimal">
                <span class="calc-input-affix suffix">%</span>
              </div>
            </div>
          </div>

          <!-- Mode 3: Original Price + Sale Price -->
          <div id="discPanelPct" style="display:none;">
            <div class="calc-form-group">
              <label class="calc-label" for="discOrigPrice">Original Price</label>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">${curr}</span>
                <input type="number" id="discOrigPrice" class="calc-input has-prefix" value="1000" step="any" inputmode="decimal">
              </div>
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="discSalePrice">Sale Price</label>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">${curr}</span>
                <input type="number" id="discSalePrice" class="calc-input has-prefix" value="750" step="any" inputmode="decimal">
              </div>
            </div>
          </div>

          <!-- Mode 4: Sale Price + Discount % -->
          <div id="discPanelOrig" style="display:none;">
            <div class="calc-form-group">
              <label class="calc-label" for="discSaleOnly">Sale Price</label>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">${curr}</span>
                <input type="number" id="discSaleOnly" class="calc-input has-prefix" value="800" step="any" inputmode="decimal">
              </div>
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="discPctOnly">Discount Percentage (%)</label>
              <div class="calc-input-wrapper">
                <input type="number" id="discPctOnly" class="calc-input has-suffix" value="20" step="any" inputmode="decimal">
                <span class="calc-input-affix suffix">%</span>
              </div>
            </div>
          </div>

          <!-- Mode 5: Successive Discounts -->
          <div id="discPanelSucc" style="display:none;">
            <div class="calc-form-group">
              <label class="calc-label" for="discSuccPrice">Original Price</label>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">${curr}</span>
                <input type="number" id="discSuccPrice" class="calc-input has-prefix" value="1000" step="any" inputmode="decimal">
              </div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
              <div class="calc-form-group">
                <label class="calc-label" for="discSucc1">First Discount (%)</label>
                <div class="calc-input-wrapper">
                  <input type="number" id="discSucc1" class="calc-input has-suffix" value="10" step="any" inputmode="decimal">
                  <span class="calc-input-affix suffix">%</span>
                </div>
              </div>
              <div class="calc-form-group">
                <label class="calc-label" for="discSucc2">Second Discount (%)</label>
                <div class="calc-input-wrapper">
                  <input type="number" id="discSucc2" class="calc-input has-suffix" value="20" step="any" inputmode="decimal">
                  <span class="calc-input-affix suffix">%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Mode 6: Discount + Tax -->
          <div id="discPanelTax" style="display:none;">
            <div class="calc-form-group">
              <label class="calc-label" for="discTaxOrig">Original Price</label>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">${curr}</span>
                <input type="number" id="discTaxOrig" class="calc-input has-prefix" value="1000" step="any" inputmode="decimal">
              </div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
              <div class="calc-form-group">
                <label class="calc-label" for="discTaxPct">Discount (%)</label>
                <div class="calc-input-wrapper">
                  <input type="number" id="discTaxPct" class="calc-input has-suffix" value="10" step="any" inputmode="decimal">
                  <span class="calc-input-affix suffix">%</span>
                </div>
              </div>
              <div class="calc-form-group">
                <label class="calc-label" for="discTaxRate">Tax (%)</label>
                <div class="calc-input-wrapper">
                  <input type="number" id="discTaxRate" class="calc-input has-suffix" value="18" step="any" inputmode="decimal">
                  <span class="calc-input-affix suffix">%</span>
                </div>
              </div>
            </div>
          </div>

          <div id="discValidationMsg" role="alert" style="display:none; margin-top:0.75rem; padding:0.75rem 1rem; border-radius:10px; background:#fef2f2; border:1px solid #fecaca; color:#b91c1c; font-size:0.88rem; font-weight:600;"></div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Discount Result</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label" id="resDiscLabel">Discount Amount (20% off)</div>
            <div class="primary-result-value" id="resDiscPrimary">${curr}200.00</div>
            <div class="primary-result-sub" id="resDiscSub">Final price: ${curr}800.00</div>
          </div>

          <div style="margin:1rem 0; padding:0.85rem 1rem; border-radius:12px; background:var(--slate-50); border:1px solid var(--slate-200);">
            <div style="font-size:0.75rem; font-weight:700; color:var(--slate-500); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:0.25rem;">Formula &amp; Steps</div>
            <div id="resDiscFormula" style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:0.85rem; color:var(--slate-800); margin-bottom:0.35rem; word-break:break-word;">Discount = Original × (Discount % / 100)</div>
            <div id="resDiscSteps" style="font-size:0.84rem; color:var(--slate-600); line-height:1.5; word-break:break-word;">${curr}1,000.00 × 20% = ${curr}200.00 saved</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label" id="resDiscSec1Label">Final Price</div>
              <div class="metric-stat-val" id="resDiscSec1">${curr}800.00</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label" id="resDiscSec2Label">Extra Detail</div>
              <div class="metric-stat-val" id="resDiscSec2">20.00% off</div>
            </div>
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

  // 17. Calorie & Macro Template (parity across SPA and calorie.html)
  getCalorieTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Personal Profile &amp; Activity</span>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="calc-form-group">
              <label class="calc-label" for="calAge">Age (15–100 years)</label>
              <input type="number" id="calAge" class="calc-input" value="30" min="15" max="100" step="1" placeholder="e.g. 30">
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="calGender">Biological Sex</label>
              <select id="calGender" class="calc-input">
                <option value="male" selected>Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
            <div class="calc-form-group">
              <label class="calc-label" for="calWeight">Weight (kg)</label>
              <input type="number" id="calWeight" class="calc-input" value="70" min="1" max="500" step="any" placeholder="e.g. 70">
            </div>
            <div class="calc-form-group">
              <label class="calc-label" for="calHeight">Height (cm)</label>
              <input type="number" id="calHeight" class="calc-input" value="175" min="1" max="300" step="any" placeholder="e.g. 175">
            </div>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="calActivity">Activity Level</label>
            <select id="calActivity" class="calc-input">
              <option value="1.2">Sedentary — little or no exercise (×1.2)</option>
              <option value="1.375">Lightly active — light exercise 1–3 days/week (×1.375)</option>
              <option value="1.55" selected>Moderately active — moderate exercise 3–5 days/week (×1.55)</option>
              <option value="1.725">Very active — hard exercise 6–7 days/week (×1.725)</option>
              <option value="1.9">Extra active — very hard exercise or physical job (×1.9)</option>
            </select>
          </div>

          <div class="calc-form-group">
            <label class="calc-label" for="calGoal">Daily Calorie Goal</label>
            <select id="calGoal" class="calc-input">
              <option value="cut">Weight loss (TDEE − 500 kcal/day)</option>
              <option value="maintain" selected>Maintain weight (TDEE)</option>
              <option value="bulk">Weight gain (TDEE + 300 kcal/day)</option>
            </select>
          </div>

          <div id="calValidationMsg" role="alert" style="display:none; margin-top:0.75rem; padding:0.75rem 1rem; border-radius:10px; background:#fef2f2; border:1px solid #fecaca; color:#b91c1c; font-size:0.88rem; font-weight:600;"></div>
        </div>

        <div class="calc-results-card">
          <div class="results-card-header">
            <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Daily Energy &amp; TDEE Estimate</span>
            <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
          </div>

          <div class="primary-result-box">
            <div class="primary-result-label" id="resCalGoalLabel">Maintain weight (TDEE)</div>
            <div class="primary-result-value" id="resCalTarget">2,556 kcal/day</div>
            <div class="primary-result-sub" id="resCalBmr">BMR: 1,649 kcal/day | TDEE: 2,556 kcal/day</div>
          </div>

          <div style="margin:1rem 0; padding:0.85rem 1rem; border-radius:12px; background:var(--slate-50); border:1px solid var(--slate-200);">
            <div style="font-size:0.75rem; font-weight:700; color:var(--slate-500); text-transform:uppercase; letter-spacing:0.04em; margin-bottom:0.25rem;">Mifflin-St Jeor Formula &amp; Steps</div>
            <div id="resCalFormula" style="font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:0.82rem; color:var(--slate-800); margin-bottom:0.35rem; word-break:break-word;">BMR = (10 × weight) + (6.25 × height) − (5 × age) + 5; TDEE = BMR × 1.55</div>
            <div id="resCalSteps" style="font-size:0.83rem; color:var(--slate-600); line-height:1.5; word-break:break-word;">BMR: 1,648.75 kcal/day × 1.55 = TDEE 2,555.56 kcal/day → Target: 2,555.56 kcal/day (0 kcal/day adjustment).</div>
          </div>

          <div class="secondary-metrics-grid">
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Protein (30%)</div>
              <div class="metric-stat-val" id="resCalProtein">192 g</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot amber"></span>Carbs (40%)</div>
              <div class="metric-stat-val" id="resCalCarbs">256 g</div>
            </div>
            <div class="metric-stat-box" style="grid-column: span 2;">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Fat (30%)</div>
              <div class="metric-stat-val" id="resCalFat">85 g</div>
            </div>
          </div>

          <p style="font-size:0.78rem; color:var(--slate-500); line-height:1.5; margin-top:0.85rem;">
            Note: Calorie and macro targets are mathematical estimates for informational planning only; actual energy needs vary by metabolism, body composition, and health status.
          </p>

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
          <!-- Inputs Card -->
          <div class="calc-inputs-card">
            <div class="calc-inputs-header">
              <span class="inputs-header-title">Taxpayer Profile &amp; Income</span>
              <button type="button" class="btn-reset-calc" id="btnResetTax">Reset</button>
            </div>

            <!-- Financial Year Indicator Badge -->
            <div id="taxActiveScheduleBadge" style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.7rem 0.9rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:flex-start; gap:0.6rem; margin-bottom:1.25rem;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0; margin-top:2px;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              <div id="taxScheduleText">
                <strong>Active Tax Schedule:</strong> <strong>FY 2025–26 (AY 2026–27)</strong>. Finance Act, 2025 slabs (0%, 5%, 10%, 15%, 20%, 25%, 30%), ₹75,000 standard deduction, and Section 87A rebate up to ₹12,00,000 taxable income (tax-free up to ₹12,75,000 for salaried).
              </div>
            </div>

            <!-- Financial Year Selection -->
            <div class="calc-form-group">
              <label class="calc-label" for="taxFinancialYear">Financial Year / Tax Period</label>
              <div class="calc-input-wrapper">
                <select id="taxFinancialYear" class="calc-input">
                  <option value="2025-26" selected>FY 2025–26 (AY 2026–27) — Current (Budget 2025 Slabs)</option>
                  <option value="2024-25">FY 2024–25 (AY 2025–26) — Previous (Finance (No. 2) Act 2024)</option>
                  <option value="2026-27">Tax Year 2026–27 — Income-tax Act, 2025</option>
                </select>
              </div>
            </div>

            <!-- Employment Classification -->
            <div class="calc-form-group">
              <label class="calc-label">Employment Type</label>
              <div class="preset-pills" id="taxEmploymentPills">
                <button type="button" class="preset-pill-btn active" data-emp="salaried">💼 Salaried Individual (₹75k Std Ded)</button>
                <button type="button" class="preset-pill-btn" data-emp="self-employed">🏢 Self-Employed / Business (₹0 Std Ded)</button>
              </div>
            </div>

            <!-- Age Classification -->
            <div class="calc-form-group">
              <div class="calc-label-row">
                <label class="calc-label" for="taxAgeGroup">Taxpayer Age Category</label>
                <span style="font-size:0.75rem; color:var(--slate-500);">Old Regime Exemption</span>
              </div>
              <div class="calc-input-wrapper">
                <select id="taxAgeGroup" class="calc-input">
                  <option value="below60" selected>General Individual (&lt; 60 Years — Exemption ₹2.5L)</option>
                  <option value="senior">Senior Citizen (60 to 79 Years — Exemption ₹3.0L)</option>
                  <option value="superSenior">Super Senior Citizen (80+ Years — Exemption ₹5.0L)</option>
                </select>
              </div>
              <div style="font-size:0.73rem; color:var(--slate-500); margin-top:0.35rem;">
                <em>Note: Under Section 115BAC New Regime, the ₹3,00,000 basic exemption limit applies uniformly across all age groups.</em>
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
                <input type="number" id="taxGross" class="calc-input has-prefix" value="1200000" min="0" max="100000000" step="25000">
              </div>
              <div class="calc-slider-wrap">
                <input type="range" id="sliderTaxGross" class="calc-range-slider" value="1200000" min="0" max="5000000" step="25000">
              </div>
              <div class="preset-pills" id="taxGrossPresets">
                <button type="button" class="preset-pill-btn" data-gross="750000">₹7.5L</button>
                <button type="button" class="preset-pill-btn" data-gross="1000000">₹10L</button>
                <button type="button" class="preset-pill-btn active" data-gross="1200000">₹12L</button>
                <button type="button" class="preset-pill-btn" data-gross="1500000">₹15L</button>
                <button type="button" class="preset-pill-btn" data-gross="2500000">₹25L</button>
                <button type="button" class="preset-pill-btn" data-gross="5000000">₹50L</button>
                <button type="button" class="preset-pill-btn" data-gross="10000000">₹1 Cr</button>
              </div>
            </div>

            <!-- Employer NPS Contribution (Section 80CCD(2)) -->
            <div class="calc-form-group">
              <div class="calc-label-row">
                <label class="calc-label" for="taxEmployerNPS">Employer NPS Contribution (Sec 80CCD(2))</label>
                <span style="font-size:0.75rem; color:var(--emerald-600); font-weight:600;">Allowed in New Regime (Max 14%)</span>
              </div>
              <div class="calc-input-wrapper">
                <span class="calc-input-affix prefix">₹</span>
                <input type="number" id="taxEmployerNPS" class="calc-input has-prefix" value="0" min="0" max="2000000" step="5000">
              </div>
              <div style="font-size:0.73rem; color:var(--slate-500); margin-top:0.35rem;">
                <em>Deductible under both regimes up to 14% of Basic + DA for Central/State Govt and Private Sector (raised from 10% by Finance (No. 2) Act 2024).</em>
              </div>
            </div>

            <!-- Deductions Accordion (For Old Tax Regime) -->
            <div class="accordion-item open" id="taxDeductionsAccordion" style="border:1px solid var(--slate-200); border-radius:var(--radius-lg); margin-top:1.5rem; overflow:hidden;">
              <button type="button" class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')" style="background:var(--slate-50); padding:0.85rem 1rem; width:100%; display:flex; justify-content:space-between; align-items:center; border:none; cursor:pointer;">
                <span style="font-size:0.88rem; font-weight:700; color:var(--slate-800);">📋 Deductions &amp; Exemptions (For Old Tax Regime)</span>
                <svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </button>
              <div class="accordion-content" style="padding:1rem;">
                <div class="calc-form-group">
                  <div class="calc-label-row">
                    <label class="calc-label" for="tax80C">Section 80C (PPF, EPF, ELSS, Life Insurance, School Fees)</label>
                    <span style="font-size:0.75rem; color:var(--slate-500);">Max ₹1.5L</span>
                  </div>
                  <div class="calc-input-wrapper">
                    <span class="calc-input-affix prefix">₹</span>
                    <input type="number" id="tax80C" class="calc-input has-prefix" value="150000" min="0" max="150000" step="5000">
                  </div>
                </div>

                <div class="calc-form-group">
                  <div class="calc-label-row">
                    <label class="calc-label" for="tax80D">Section 80D (Health Insurance: Self, Family &amp; Parents)</label>
                    <span style="font-size:0.75rem; color:var(--slate-500);">Max ₹1.0L</span>
                  </div>
                  <div class="calc-input-wrapper">
                    <span class="calc-input-affix prefix">₹</span>
                    <input type="number" id="tax80D" class="calc-input has-prefix" value="25000" min="0" max="100000" step="5000">
                  </div>
                </div>

                <div class="calc-form-group">
                  <div class="calc-label-row">
                    <label class="calc-label" for="tax80CCD">Section 80CCD(1B) (NPS Voluntary Self-Contribution)</label>
                    <span style="font-size:0.75rem; color:var(--slate-500);">Max ₹50k</span>
                  </div>
                  <div class="calc-input-wrapper">
                    <span class="calc-input-affix prefix">₹</span>
                    <input type="number" id="tax80CCD" class="calc-input has-prefix" value="50000" min="0" max="50000" step="5000">
                  </div>
                </div>

                <div class="calc-form-group">
                  <div class="calc-label-row">
                    <label class="calc-label" for="tax24b">Section 24(b) (Home Loan Interest — Self Occupied Property)</label>
                    <span style="font-size:0.75rem; color:var(--slate-500);">Max ₹2.0L</span>
                  </div>
                  <div class="calc-input-wrapper">
                    <span class="calc-input-affix prefix">₹</span>
                    <input type="number" id="tax24b" class="calc-input has-prefix" value="0" min="0" max="200000" step="10000">
                  </div>
                </div>

                <div class="calc-form-group">
                  <div class="calc-label-row">
                    <label class="calc-label" for="taxHRA">HRA Exemption (House Rent Allowance u/s 10(13A))</label>
                  </div>
                  <div class="calc-input-wrapper">
                    <span class="calc-input-affix prefix">₹</span>
                    <input type="number" id="taxHRA" class="calc-input has-prefix" value="0" min="0" max="1000000" step="5000">
                  </div>
                </div>

                <div class="calc-form-group" style="margin-bottom:0;">
                  <div class="calc-label-row">
                    <label class="calc-label" for="taxOther">Other Chapter VI-A (80E Education, 80G Donations, 80TTA/TTB)</label>
                  </div>
                  <div class="calc-input-wrapper">
                    <span class="calc-input-affix prefix">₹</span>
                    <input type="number" id="taxOther" class="calc-input has-prefix" value="0" min="0" max="500000" step="5000">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Results Card -->
          <div class="calc-results-card">
            <div class="results-card-header">
              <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Tax Assessment &amp; Regime Analysis</span>
              <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
            </div>

            <!-- Dynamic Recommendation Banner -->
            <div class="tax-recommendation-card new-regime" id="taxRecCard">
              <div class="tax-rec-icon" id="taxRecIcon">⚡</div>
              <div class="tax-rec-content">
                <span class="tax-rec-badge" id="taxRecBadge">Recommended Choice</span>
                <div class="tax-rec-title" id="taxRecTitle">New Tax Regime Saves ₹34,200!</div>
                <div class="tax-rec-sub" id="taxRecSub">Under Section 115BAC with ₹75,000 standard deduction, you pay ₹54,600 total tax.</div>
              </div>
            </div>

            <!-- Primary Result Box -->
            <div class="primary-result-box">
              <div class="primary-result-label" id="primaryTaxLabel">Net Tax Payable (New Regime - Sec 115BAC)</div>
              <div class="primary-result-value" id="resTaxPayable">₹54,600</div>
              <div class="primary-result-sub" id="resTaxSub">Effective Tax Rate: 4.55% | Surcharge: ₹0 | 4% Health &amp; Education Cess Included</div>
            </div>

            <!-- Side-by-side Regime Comparison Grid -->
            <div class="tax-comparison-grid">
              <div class="regime-box highlight" id="regimeBoxNew">
                <div class="regime-box-title">
                  <span>New Regime (115BAC)</span>
                  <span class="calc-card-badge" id="badgeNewRegime">Default</span>
                </div>
                <div class="regime-tax-val" id="resTaxNewVal">₹54,600</div>
                <div class="regime-take-home" id="resTakeHomeNew">In-Hand: ₹11,45,400 (₹95,450/mo)</div>
                <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.35rem;" id="resDedNewText">Standard Ded: ₹75,000</div>
              </div>

              <div class="regime-box" id="regimeBoxOld">
                <div class="regime-box-title">
                  <span>Old Tax Regime</span>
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

            <!-- Detailed Head-to-Head Comparison Table -->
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
              <div style="font-size:0.85rem; font-weight:700; color:var(--slate-800); margin-bottom:0.6rem;">New Regime Tax Slab Breakdown (FY 2024-25 &amp; FY 2025-26)</div>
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

            <!-- Action Buttons -->
            <div class="results-actions-row" style="margin-top:1.5rem;">
              <button type="button" class="btn-result-action primary" id="btnCopyTax">Copy Tax Summary</button>
              <button type="button" class="btn-result-action" id="btnSaveTax">Save to History</button>
            </div>
          </div>
        </div>
    `;
  },
  getPensionTemplate(calc) {
    return `
        <div class="calculator-view-grid">
          <div class="calc-inputs-card">
            <div class="calc-inputs-header">
              <span class="inputs-header-title">Retirement Profile &amp; Schemes</span>
              <button type="button" class="btn-reset-calc" id="btnResetPension">Reset</button>
            </div>

            <!-- Segmented Mode Switcher -->
            <div class="unit-switcher-row" id="pensionModeSwitcher" style="margin-bottom:1.25rem; display:flex; flex-wrap:wrap; width:100%; gap:0.25rem;">
              <button type="button" class="unit-switch-btn active" data-mode="combined">🌟 Comprehensive Plan (All 3)</button>
              <button type="button" class="unit-switch-btn" data-mode="epf">🏢 EPF Calculator</button>
              <button type="button" class="unit-switch-btn" data-mode="eps">📜 EPS-95 Pension</button>
              <button type="button" class="unit-switch-btn" data-mode="nps">🛡️ NPS Calculator</button>
            </div>

            <!-- Dynamic Statutory Information Notice -->
            <div id="pensionStatutoryNotice" style="background:var(--blue-50); border:1px solid var(--blue-200); border-radius:var(--radius-md); padding:0.65rem 0.85rem; font-size:0.8rem; color:var(--blue-900); display:flex; align-items:flex-start; gap:0.5rem; margin-bottom:1.25rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-top:0.15rem; flex-shrink:0;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              <span id="pensionNoticeText"><strong>Statutory Indian Framework:</strong> EPF @ 8.25% p.a. (tax-free after 5+ yrs service), EPS-95 statutory formula with ₹15,000 wage cap &amp; 2-yr bonus, NPS with 40% default planning annuity (PFRDA exits 0%–80% by category).</span>
            </div>

            <!-- Common Age Parameters (Used in Combined, EPF, NPS) -->
            <div id="groupAgeParams">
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
                  <button type="button" class="preset-pill-btn" data-retire="65">65 Yrs</button>
                </div>
                <input type="hidden" id="pensionRetireAge" value="58">
              </div>
            </div>

            <!-- EPF Specific Input Group -->
            <div id="groupEpfParams">
              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="pensionSalary">Monthly Basic Salary + DA</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valPensionSalary">₹50,000 / mo</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="pensionSalary" class="calc-input has-prefix" value="50000" min="5000" max="1000000" step="2500">
                </div>
                <div class="calc-slider-wrap">
                  <input type="range" id="sliderPensionSalary" class="calc-range-slider" value="50000" min="15000" max="250000" step="2500">
                </div>
                <div class="preset-pills" id="pensionSalaryPresets">
                  <button type="button" class="preset-pill-btn" data-sal="25000">₹25K</button>
                  <button type="button" class="preset-pill-btn active" data-sal="50000">₹50K</button>
                  <button type="button" class="preset-pill-btn" data-sal="75000">₹75K</button>
                  <button type="button" class="preset-pill-btn" data-sal="100000">₹1 Lakh</button>
                  <button type="button" class="preset-pill-btn" data-sal="150000">₹1.5 Lakh</button>
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="pensionSalaryHike">Expected Annual Salary Hike</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valPensionSalaryHike">7.0%</span>
                </div>
                <div class="calc-input-wrapper">
                  <input type="number" id="pensionSalaryHike" class="calc-input has-suffix" value="7.0" min="0" max="20" step="0.5">
                  <span class="calc-input-affix suffix">% p.a.</span>
                </div>
                <div class="preset-pills" id="pensionHikePresets">
                  <button type="button" class="preset-pill-btn" data-hike="0">0%</button>
                  <button type="button" class="preset-pill-btn" data-hike="5">5%</button>
                  <button type="button" class="preset-pill-btn active" data-hike="7">7% (Normal)</button>
                  <button type="button" class="preset-pill-btn" data-hike="10">10% (High)</button>
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="pensionEpfBalance">Existing EPF Accumulated Balance</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valPensionEpfBalance">₹2,00,000</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="pensionEpfBalance" class="calc-input has-prefix" value="200000" min="0" max="50000000" step="25000">
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="pensionEpfRate">Assumed Annual EPF Interest Rate</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valPensionEpfRate">8.25%</span>
                </div>
                <div class="calc-input-wrapper">
                  <input type="number" id="pensionEpfRate" class="calc-input has-suffix" value="8.25" min="6.0" max="10.0" step="0.05">
                  <span class="calc-input-affix suffix">% p.a.</span>
                </div>
                <div class="preset-pills" id="pensionEpfRatePresets">
                  <button type="button" class="preset-pill-btn" data-rate="8.15">8.15% (FY 22-23)</button>
                  <button type="button" class="preset-pill-btn active" data-rate="8.25">8.25% (Declared)</button>
                  <button type="button" class="preset-pill-btn" data-rate="8.50">8.50%</button>
                </div>
              </div>
            </div>

            <!-- EPS-95 Specific Standalone Input Group -->
            <div id="groupEpsParams" style="display:none;">
              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="epsPensionableSalary">Pensionable Salary (60-mo average basic)</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valEpsSalary">₹15,000 / mo</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="epsPensionableSalary" class="calc-input has-prefix" value="15000" min="5000" max="150000" step="1000">
                </div>
                <div class="preset-pills" id="epsSalaryPresets">
                  <button type="button" class="preset-pill-btn active" data-epssal="15000">₹15,000 (Statutory Cap)</button>
                  <button type="button" class="preset-pill-btn" data-epssal="25000">₹25,000</button>
                  <button type="button" class="preset-pill-btn" data-epssal="50000">₹50,000 (Higher Pension)</button>
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="epsPensionService">Eligible Contributory Service (Years)</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valEpsService">25 Years</span>
                </div>
                <div class="calc-input-wrapper">
                  <input type="number" id="epsPensionService" class="calc-input has-suffix" value="25" min="0" max="40" step="1">
                  <span class="calc-input-affix suffix">Years</span>
                </div>
                <div class="calc-slider-wrap">
                  <input type="range" id="sliderEpsPensionService" class="calc-range-slider" value="25" min="0" max="35" step="1">
                </div>
              </div>

              <div class="calc-form-group">
                <label class="calc-label">Pension Commencement Age</label>
                <div class="preset-pills" id="epsPensionAgePills">
                  <button type="button" class="preset-pill-btn" data-epsage="50">Age 50 (Early, -24%)</button>
                  <button type="button" class="preset-pill-btn" data-epsage="55">Age 55 (Early, -9%)</button>
                  <button type="button" class="preset-pill-btn active" data-epsage="58">Age 58 (Normal Superannuation)</button>
                  <button type="button" class="preset-pill-btn" data-epsage="60">Age 60 (Deferred, +8%)</button>
                </div>
                <input type="hidden" id="epsPensionAge" value="58">
              </div>
            </div>

            <!-- NPS Specific Input Group -->
            <div id="groupNpsParams">
              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="pensionNpsMonthly">Monthly NPS Contribution (Tier 1)</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valPensionNpsMonthly">₹5,000 / mo</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="pensionNpsMonthly" class="calc-input has-prefix" value="5000" min="0" max="500000" step="500">
                </div>
                <div class="calc-slider-wrap">
                  <input type="range" id="sliderPensionNpsMonthly" class="calc-range-slider" value="5000" min="0" max="30000" step="500">
                </div>
                <div class="preset-pills" id="pensionNpsPresets">
                  <button type="button" class="preset-pill-btn" data-nps="2000">₹2K</button>
                  <button type="button" class="preset-pill-btn active" data-nps="5000">₹5K</button>
                  <button type="button" class="preset-pill-btn" data-nps="10000">₹10K</button>
                  <button type="button" class="preset-pill-btn" data-nps="15000">₹15K</button>
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="pensionNpsReturn">NPS Expected Annual Return</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valPensionNpsReturn">10.0%</span>
                </div>
                <div class="calc-input-wrapper">
                  <input type="number" id="pensionNpsReturn" class="calc-input has-suffix" value="10.0" min="5" max="16" step="0.5">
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
                  <span style="font-weight:700; color:var(--blue-700);" id="valPensionNpsBalance">₹50,000</span>
                </div>
                <div class="calc-input-wrapper">
                  <span class="calc-input-affix prefix">₹</span>
                  <input type="number" id="pensionNpsBalance" class="calc-input has-prefix" value="50000" min="0" max="50000000" step="10000">
                </div>
              </div>

              <div class="calc-form-group">
                <div class="calc-label-row">
                  <label class="calc-label" for="pensionAnnuityPct">NPS Annuity Allocation (%) — Default Planning Assumption</label>
                  <span style="font-weight:700; color:var(--blue-700);" id="valPensionAnnuityPct">40%</span>
                </div>
                <div class="calc-input-wrapper">
                  <input type="number" id="pensionAnnuityPct" class="calc-input has-suffix" value="40" min="0" max="100" step="5">
                  <span class="calc-input-affix suffix">% to Annuity</span>
                </div>
                <div class="preset-pills" id="pensionAnnuityPresets">
                  <button type="button" class="preset-pill-btn" data-annuity="20">20% Allocation</button>
                  <button type="button" class="preset-pill-btn active" data-annuity="40">40% Allocation (Default)</button>
                  <button type="button" class="preset-pill-btn" data-annuity="60">60% Allocation</button>
                  <button type="button" class="preset-pill-btn" data-annuity="80">80% Allocation</button>
                  <button type="button" class="preset-pill-btn" data-annuity="100">100% Allocation</button>
                </div>
                <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.4rem; line-height:1.45;">
                  <em>Illustrative annuity allocation only. Actual NPS withdrawal and mandatory annuity requirements depend on subscriber sector (Government vs. Non-Government), exit category (superannuation, premature, or small-corpus exemption), accumulated pension wealth, and applicable PFRDA exit regulations (consolidated through July 2026 amendments). Selection in this calculator does not establish or confirm statutory withdrawal eligibility. Monthly pension estimates depend on the annuity product chosen from an authorized Annuity Service Provider (ASP) and prevailing annuity rates.</em>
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
            </div>

            <!-- Recalculate Button -->
            <button type="button" class="btn-calculate" id="btnCalcPension" style="margin-top:1.25rem;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              <span>Calculate Pension &amp; Retirement Plan</span>
            </button>
          </div>

          <!-- Results Card -->
          <div class="calc-results-card">
            <div class="results-card-header">
              <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Retirement Summary &amp; Projections</span>
              <span class="results-badge-live"><span class="live-pulse"></span>Live Recalculation</span>
            </div>

            <!-- Primary Result Box -->
            <div class="primary-result-box">
              <div class="primary-result-label" id="pensionResultLabel">Total Guaranteed Monthly Pension</div>
              <div class="primary-result-value" id="resPensionMonthlyTotal">₹36,420 / mo</div>
              <div class="primary-result-sub" id="resPensionSub">Combined from EPS-95 (Govt) &amp; NPS Life Annuity</div>
            </div>

            <!-- Secondary Metrics Grid -->
            <div class="secondary-metrics-grid">
              <div class="metric-stat-box">
                <div class="metric-stat-label" id="lblMetricCorpus"><span class="metric-dot blue"></span>Total Accumulated Wealth</div>
                <div class="metric-stat-val" id="resTotalCorpus">₹5,07,55,805</div>
              </div>
              <div class="metric-stat-box">
                <div class="metric-stat-label" id="lblMetricLumpSum"><span class="metric-dot emerald"></span>Projected Lump Sum Cash*</div>
                <div class="metric-stat-val" id="resTotalLumpSum">₹4,58,00,406</div>
              </div>
              <div class="metric-stat-box">
                <div class="metric-stat-label" id="lblMetricYears"><span class="metric-dot amber"></span>Years to Retirement</div>
                <div class="metric-stat-val" id="resYearsToRetire">30 Years</div>
              </div>
              <div class="metric-stat-box">
                <div class="metric-stat-label" id="lblMetricGrowth"><span class="metric-dot indigo"></span>Total Interest &amp; Growth</div>
                <div class="metric-stat-val" id="resTotalGrowth">₹3,55,53,450</div>
              </div>
            </div>

            <!-- Three Pillar Pension Breakdown -->
            <div class="pension-pillars-grid" id="pensionPillarsGrid">
              <div class="pension-pillar-card" id="cardPillarEpf">
                <div class="pension-pillar-header"><span class="metric-dot blue"></span>Pillar 1: EPF Corpus</div>
                <div class="pension-pillar-val" id="resEpfMaturity">₹1,18,50,000</div>
                <div class="pension-pillar-desc" id="resEpfDesc">Eligible for 100% tax-free withdrawal under Sec 11 / Sched II after 5+ yrs service. Compounded @ 8.25% p.a.</div>
              </div>

              <div class="pension-pillar-card" id="cardPillarEps">
                <div class="pension-pillar-header"><span class="metric-dot emerald"></span>Pillar 2: EPS-95 Pension</div>
                <div class="pension-pillar-val" id="resEpsMonthly">₹7,500 / mo</div>
                <div class="pension-pillar-desc" id="resEpsDesc">Guaranteed monthly pension by EPFO for life. Statutory formula applied.</div>
              </div>

              <div class="pension-pillar-card" id="cardPillarNps">
                <div class="pension-pillar-header"><span class="metric-dot amber"></span>Pillar 3: NPS Annuity</div>
                <div class="pension-pillar-val" id="resNpsMonthly">₹28,920 / mo</div>
                <div class="pension-pillar-desc" id="resNpsDesc">From 40% annuity fund. Plus 60% lump sum (tax-exempt up to 60% under Sec 11 / Sched II).</div>
              </div>
            </div>

            <!-- Stacked Bar Breakdown -->
            <div class="visual-breakdown-wrap" id="pensionBreakdownWrap" style="margin-top:1.25rem;">
              <div class="breakdown-title-row">
                <span>Retirement Wealth Allocation</span>
                <span id="pensionRatioText">Lump Sum: 78% | Annuity Pension: 22%</span>
              </div>
              <div class="stacked-bar-container">
                <div class="bar-segment emerald" id="barPensionLumpSum" style="width: 78%;"></div>
                <div class="bar-segment amber" id="barPensionAnnuity" style="width: 22%;"></div>
              </div>
              <div class="breakdown-legend">
                <span class="legend-item"><span class="metric-dot emerald"></span>Projected Lump Sum Cash (EPF + NPS Lump Sum)*</span>
                <span class="legend-item"><span class="metric-dot amber"></span>Annuity Capital (Generates Monthly Pension)</span>
              </div>
            </div>

            <!-- EPF Growth Schedule Table -->
            <div id="pensionScheduleWrap" style="margin-top:1.5rem;">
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

            <div style="font-size:0.75rem; color:var(--slate-500); margin-top:1rem; line-height:1.5; border-top:1px dashed var(--slate-200); padding-top:0.75rem;" id="pensionTaxDisclaimer">
              <strong>Statutory &amp; Tax Qualification Disclosures:</strong>
              <ol style="margin:0.35rem 0 0 1.1rem; padding:0; list-style-type:decimal;">
                <li><strong>EPF Tax Exemption &amp; Continuous Service:</strong> Accumulated EPF balance is exempt from income tax upon retirement only if the employee has completed 5 or more years of continuous service under Section 11 read with Schedule II / Schedule XI of the Income-tax Act, 2025 (legacy Section 10(11)/10(12) of the 1961 Act), or if employment ceased due to ill-health, contraction/discontinuation of business, or causes beyond employee control. Previous service with recognized employers counts if balances are transferred.</li>
                <li><strong>Rule 9D Annual Interest Ceiling:</strong> Under Rule 9D of the Income-tax Rules (read with provisions governing recognized provident funds), annual interest accrued on employee EPF contributions exceeding ₹2,50,000 (or ₹5,00,000 where no employer contribution exists) is segregated into a non-concessional balance and subject to regular income taxation.</li>
                <li><strong>NPS Lump Sum Exemption vs. Regulatory Withdrawal:</strong> PFRDA exit regulations (consolidated through July 2026 amendments) permit eligible non-government subscribers with corpus &gt; ₹12L to withdraw up to 80% as lump sum, and small-corpus accounts (≤ ₹8L normal, ≤ ₹5L premature) to withdraw 100% as lump sum. However, under Section 11 read with Schedule II, Table Serial No. 6 of the Income-tax Act, 2025 (legacy Section 10(12A)), statutory tax exemption on NPS lump-sum withdrawal is strictly capped at 60% of total accumulated pension wealth. Any lump-sum withdrawal exceeding 60% is taxable at the subscriber’s applicable income tax slab rates.</li>
                <li><strong>Annuity &amp; Pension Taxation (EPS-95 vs. NPS):</strong>
                  (a) <em>EPS-95 Monthly Pension:</em> Regular monthly pension received under EPS-95 is classified and taxed as &ldquo;Income from Salaries&rdquo; in the year of receipt, eligible for statutory standard deduction under Section 19 of the Income-tax Act, 2025 (legacy Section 16(ia)).
                  (b) <em>NPS Annuity Payouts:</em> While the capital sum utilized to purchase an immediate annuity is exempt from tax at exit, periodic monthly annuity payouts received from the Annuity Service Provider (ASP) are taxable as regular income (under &ldquo;Income from Other Sources&rdquo; / general income rules) at applicable slab rates. Calculations are illustrative mathematical projections and do not constitute formal tax or legal advice.</li>
              </ol>
            </div>

            <div class="results-actions-row" style="margin-top:1.5rem;">
              <button type="button" class="btn-result-action primary" id="btnCopyPension">Copy Pension Plan</button>
              <button type="button" class="btn-result-action" id="btnSavePension">Save to History</button>
            </div>
          </div>
        </div>
    `;
  },
  getWordCounterTemplate(calc) {
    return `
      <div class="calculator-view-grid">
        <div class="calc-inputs-card">
          <div class="calc-inputs-header">
            <span class="inputs-header-title">Text Input &amp; Content Analysis</span>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn-reset-calc" id="btnSampleWordText">Sample Text</button>
              <button type="button" class="btn-reset-calc" id="btnClearWordText">Clear Text</button>
            </div>
          </div>

          <div class="calc-form-group">
            <div class="calc-label-row">
              <label class="calc-label" for="wordInputText">Type or Paste Your Content</label>
              <span style="font-size:0.75rem; color:var(--slate-500);" id="valLiveWordCount">0 words • 0 characters</span>
            </div>
            <textarea id="wordInputText" class="calc-input" rows="10" placeholder="Type or paste your text here to analyze words, characters, sentences, paragraphs, lines, reading speed, and speaking duration in real-time..." style="height:auto; min-height:220px; font-family:var(--font-sans); line-height:1.6; resize:vertical; padding:0.85rem;"></textarea>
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
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot blue"></span>Lines</div>
              <div class="metric-stat-val" id="resLineCount">0</div>
            </div>
            <div class="metric-stat-box">
              <div class="metric-stat-label"><span class="metric-dot emerald"></span>Avg. Word Length</div>
              <div class="metric-stat-val" id="resAvgWordLen">0</div>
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

          <div class="results-actions-row" style="flex-wrap:wrap;">
            <button type="button" class="btn-result-action primary" id="btnCopyWordText">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              Copy Text
            </button>
            <button type="button" class="btn-result-action" id="btnCopyWordStats">Copy Statistics</button>
            <button type="button" class="btn-result-action" id="btnDownloadWordText">Download Text</button>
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
    else if (['length-converter', 'volume-converter', 'weight-converter', 'temperature-converter', 'area-converter', 'speed-converter', 'data-storage', 'data-storage-converter'].includes(slug)) this.bindUnitConverter(slug);
    else if (slug === 'tip') this.bindTipCalculator();
    else if (slug === 'scientific') this.bindScientificCalculator();
    else if (slug === 'fractions') this.bindFractionsCalculator();
    else if (slug === 'age') this.bindAgeCalculator();
    else if (slug === 'discount') this.bindDiscountCalculator();
    else if (slug === 'salary') this.bindSalaryCalculator();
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

    if (!this._stdKeydownBound) {
      this._stdKeydownBound = true;
      document.addEventListener('keydown', (e) => {
        if (this.activeCalcSlug !== 'standard' || !document.getElementById('tapeDisplayMain')) return;
        const activeTag = document.activeElement ? document.activeElement.tagName : '';
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;

        const searchOpen = document.getElementById('searchModalBackdrop')?.classList.contains('open');
        const currOpen = document.getElementById('currencyModalBackdrop')?.classList.contains('open');
        if (searchOpen || currOpen) return;

        let targetKey = null;
        if (/^[0-9]$/.test(e.key) || ['.', '+', '-', '*', '/'].includes(e.key)) {
          targetKey = e.key;
        } else if (e.key === 'Enter' || e.key === '=') {
          targetKey = '=';
        } else if (e.key === 'Backspace') {
          targetKey = 'backspace';
        } else if (e.key === 'Escape') {
          targetKey = 'clear';
        } else if (e.key === '%') {
          targetKey = 'percent';
        }

        if (targetKey) {
          const btn = document.querySelector(`.calc-btn-key[data-key="${targetKey}"]`);
          if (btn) {
            e.preventDefault();
            btn.click();
          }
        }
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

  // 6. Percentage Calculator Logic (7-in-1 parity with percentage.html)
  bindPercentageCalculator() {
    const MODES = [
      { id: 'what-is', pill: 'What is X% of Y?', label1: 'Percentage X (%)', label2: 'Base Value Y', def1: '15', def2: '200', formula: '(X / 100) × Y' },
      { id: 'is-what-percent', pill: 'X is what % of Y?', label1: 'Part Value X', label2: 'Total Value Y', def1: '30', def2: '200', formula: '(X / Y) × 100%' },
      { id: 'pct-increase', pill: '% Increase (X → Y)', label1: 'Initial Value X', label2: 'Final Value Y', def1: '100', def2: '125', formula: '((Y − X) / |X|) × 100%' },
      { id: 'pct-decrease', pill: '% Decrease (X → Y)', label1: 'Initial Value X', label2: 'Final Value Y', def1: '200', def2: '150', formula: '((X − Y) / |X|) × 100%' },
      { id: 'increase-by', pill: 'Increase X by Y%', label1: 'Base Value X', label2: 'Increase Percentage Y (%)', def1: '500', def2: '20', formula: 'X × (1 + Y / 100)' },
      { id: 'decrease-by', pill: 'Decrease X by Y%', label1: 'Base Value X', label2: 'Decrease Percentage Y (%)', def1: '500', def2: '20', formula: 'X × (1 − Y / 100)' },
      { id: 'pct-difference', pill: '% Difference (X & Y)', label1: 'First Value X', label2: 'Second Value Y', def1: '120', def2: '150', formula: '|X − Y| / ((|X| + |Y|) / 2) × 100%' }
    ];

    const fmtNum = (n) => MathEngine.formatNumber(n);
    const fmtPct = (n) => MathEngine.formatPercent(n);

    let activeMode = MODES[0];
    const input1 = document.getElementById('pctVal1');
    const input2 = document.getElementById('pctVal2');
    const label1 = document.getElementById('pctLabel1');
    const label2 = document.getElementById('pctLabel2');
    const valMsg = document.getElementById('pctValidationMsg');
    const resLabel = document.getElementById('resPctLabel');
    const resValue = document.getElementById('resPctValue');
    const resSub = document.getElementById('resPctSub');
    const resFormula = document.getElementById('resPctFormula');
    const resSec1 = document.getElementById('resPctSec1');
    const resSec2 = document.getElementById('resPctSec2');

    const showError = (msg, formulaHint) => {
      valMsg.textContent = msg;
      valMsg.style.display = 'block';
      resLabel.textContent = activeMode.pill;
      resValue.textContent = '—';
      resSub.textContent = msg;
      resFormula.textContent = formulaHint || activeMode.formula;
      resSec1.textContent = 'Status: Invalid input';
      resSec2.textContent = 'Enter valid values';
    };

    const recalculate = () => {
      const raw1 = input1.value.trim();
      const raw2 = input2.value.trim();
      if (raw1 === '' || raw2 === '') {
        showError('Please enter both numeric values to calculate.', activeMode.formula);
        return;
      }
      const a = Number(raw1);
      const b = Number(raw2);
      if (!Number.isFinite(a) || !Number.isFinite(b)) {
        showError('Inputs must be valid finite numbers.', activeMode.formula);
        return;
      }

      valMsg.style.display = 'none';
      valMsg.textContent = '';

      if (activeMode.id === 'what-is') {
        const eng = MathEngine.calculatePercentage({ mode: 'what-is', val1: a, val2: b });
        const out = (a / 100) * b;
        resLabel.textContent = eng.label;
        resValue.textContent = eng.primary;
        resSub.textContent = `${a}% of ${b} equals ${fmtNum(out)}.`;
        resFormula.textContent = `(${a} / 100) × ${b} = ${fmtNum(out)}`;
        resSec1.textContent = eng.secondary1;
        resSec2.textContent = eng.secondary2;
      } else if (activeMode.id === 'is-what-percent') {
        if (b === 0) {
          showError('Division by zero: Total Value Y cannot be 0.', `(${a} / 0) × 100% — undefined`);
          return;
        }
        const eng = MathEngine.calculatePercentage({ mode: 'is-what-percent', val1: a, val2: b });
        const pctVal = (a / b) * 100;
        resLabel.textContent = eng.label;
        resValue.textContent = eng.primary;
        resSub.textContent = `${a} is ${fmtPct(pctVal)} of ${b}.`;
        resFormula.textContent = `(${a} / ${b}) × 100% = ${fmtPct(pctVal)}`;
        resSec1.textContent = eng.secondary1;
        resSec2.textContent = eng.secondary2;
      } else if (activeMode.id === 'pct-increase') {
        if (a === 0) {
          showError('Division by zero: Initial Value X cannot be 0.', `((${b} − 0) / |0|) × 100% — undefined`);
          return;
        }
        const diff = b - a;
        const pctChange = (diff / Math.abs(a)) * 100;
        const sign = pctChange > 0 ? '+' : '';
        resLabel.textContent = `Change from ${a} to ${b}`;
        resValue.textContent = `${sign}${fmtPct(pctChange)}`;
        resSub.textContent = diff >= 0
          ? `Value increased by ${fmtPct(pctChange)} (${fmtNum(diff)}).`
          : `Note: Value actually decreased by ${fmtPct(Math.abs(pctChange))} (${fmtNum(diff)}).`;
        resFormula.textContent = `((${b} − ${a}) / |${a}|) × 100% = ${sign}${fmtPct(pctChange)}`;
        resSec1.textContent = `Absolute Change: ${fmtNum(diff)}`;
        resSec2.textContent = `Multiplier: ${(b / a).toFixed(3)}x`;
      } else if (activeMode.id === 'pct-decrease') {
        if (a === 0) {
          showError('Division by zero: Initial Value X cannot be 0.', `((0 − ${b}) / |0|) × 100% — undefined`);
          return;
        }
        const reduction = a - b;
        const pctDec = (reduction / Math.abs(a)) * 100;
        resLabel.textContent = `Decrease from ${a} to ${b}`;
        resValue.textContent = fmtPct(pctDec);
        resSub.textContent = reduction >= 0
          ? `Value decreased by ${fmtPct(pctDec)} (reduced by ${fmtNum(reduction)}).`
          : `Note: Value increased instead of decreasing (net decrease: ${fmtPct(pctDec)}).`;
        resFormula.textContent = `((${a} − ${b}) / |${a}|) × 100% = ${fmtPct(pctDec)}`;
        resSec1.textContent = `Reduction: ${fmtNum(reduction)}`;
        resSec2.textContent = `Remaining Ratio: ${(b / a).toFixed(3)}x`;
      } else if (activeMode.id === 'increase-by') {
        const delta = a * (b / 100);
        const result = a + delta;
        resLabel.textContent = `Increase ${a} by ${b}%`;
        resValue.textContent = fmtNum(result);
        resSub.textContent = `${a} increased by ${b}% gives ${fmtNum(result)}.`;
        resFormula.textContent = `${a} × (1 + ${b} / 100) = ${fmtNum(result)}`;
        resSec1.textContent = `Added Amount: ${fmtNum(delta)}`;
        resSec2.textContent = `Factor: ${(1 + b / 100).toFixed(4)}x`;
      } else if (activeMode.id === 'decrease-by') {
        const delta = a * (b / 100);
        const result = a - delta;
        resLabel.textContent = `Decrease ${a} by ${b}%`;
        resValue.textContent = fmtNum(result);
        resSub.textContent = `${a} decreased by ${b}% gives ${fmtNum(result)}.`;
        resFormula.textContent = `${a} × (1 − ${b} / 100) = ${fmtNum(result)}`;
        resSec1.textContent = `Subtracted: ${fmtNum(delta)}`;
        resSec2.textContent = `Factor: ${(1 - b / 100).toFixed(4)}x`;
      } else if (activeMode.id === 'pct-difference') {
        const absDiff = Math.abs(a - b);
        const avgAbs = (Math.abs(a) + Math.abs(b)) / 2;
        if (avgAbs === 0) {
          resLabel.textContent = 'Difference between 0 and 0';
          resValue.textContent = '0.00%';
          resSub.textContent = 'Both values are 0, so the percentage difference is 0%.';
          resFormula.textContent = '|0 − 0| / ((|0| + |0|) / 2) = 0.00%';
          resSec1.textContent = 'Absolute Diff: 0';
          resSec2.textContent = 'Average |Value|: 0';
          return;
        }
        const pctDiff = (absDiff / avgAbs) * 100;
        resLabel.textContent = `Difference between ${a} & ${b}`;
        resValue.textContent = fmtPct(pctDiff);
        resSub.textContent = `Symmetric percentage difference relative to average magnitude (${fmtNum(avgAbs)}).`;
        resFormula.textContent = `(|${a} − ${b}| / ((|${a}| + |${b}|) / 2)) × 100% = ${fmtPct(pctDiff)}`;
        resSec1.textContent = `Absolute Diff: ${fmtNum(absDiff)}`;
        resSec2.textContent = `Average |Value|: ${fmtNum(avgAbs)}`;
      }
    };

    document.querySelectorAll('[data-pctmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-pctmode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const modeId = btn.getAttribute('data-pctmode');
        activeMode = MODES.find(m => m.id === modeId) || MODES[0];
        label1.textContent = activeMode.label1;
        label2.textContent = activeMode.label2;
        input1.value = activeMode.def1;
        input2.value = activeMode.def2;
        recalculate();
      });
    });

    input1.addEventListener('input', recalculate);
    input2.addEventListener('input', recalculate);

    document.getElementById('btnCopyPct').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`${resLabel.textContent}: ${resValue.textContent}`);
      }
      Toast.show('Percentage result copied!');
    });

    document.getElementById('btnSavePct').addEventListener('click', () => {
      HistoryManager.add({
        calculatorTitle: 'Percentage Calculator',
        resultText: resValue.textContent,
        inputsSummary: resLabel.textContent
      });
    });

    recalculate();
  },

  // 7. Universal & Dedicated Unit Converter Logic
  bindUnitConverter(currentSlug) {
    const LENGTH_UNITS = [
      // Metric
      { id: 'nm', name: 'Nanometer (nm)', factor: 1e-9, group: 'Metric', approx: false },
      { id: 'um', name: 'Micrometer (µm)', factor: 1e-6, group: 'Metric', approx: false },
      { id: 'mm', name: 'Millimeter (mm)', factor: 0.001, group: 'Metric', approx: false },
      { id: 'cm', name: 'Centimeter (cm)', factor: 0.01, group: 'Metric', approx: false },
      { id: 'dm', name: 'Decimeter (dm)', factor: 0.1, group: 'Metric', approx: false },
      { id: 'm', name: 'Meter (m)', factor: 1, group: 'Metric', approx: false },
      { id: 'km', name: 'Kilometer (km)', factor: 1000, group: 'Metric', approx: false },
      // Imperial and US Customary
      { id: 'mil', name: 'Mil / Thou (mil)', factor: 0.0000254, group: 'Imperial / US Customary', approx: false },
      { id: 'in', name: 'Inch (in)', factor: 0.0254, group: 'Imperial / US Customary', approx: false },
      { id: 'ft', name: 'Foot (ft)', factor: 0.3048, group: 'Imperial / US Customary', approx: false },
      { id: 'yd', name: 'Yard (yd)', factor: 0.9144, group: 'Imperial / US Customary', approx: false },
      { id: 'rd', name: 'Rod / Perch (rd)', factor: 5.0292, group: 'Imperial / US Customary', approx: false },
      { id: 'ch', name: 'Chain (ch)', factor: 20.1168, group: 'Imperial / US Customary', approx: false },
      { id: 'fur', name: 'Furlong (fur)', factor: 201.168, group: 'Imperial / US Customary', approx: false },
      { id: 'mi', name: 'Mile (mi)', factor: 1609.344, group: 'Imperial / US Customary', approx: false },
      // Maritime
      { id: 'fathom', name: 'Fathom (ftm)', factor: 1.8288, group: 'Maritime', approx: false },
      { id: 'nmi', name: 'Nautical mile (nmi)', factor: 1852, group: 'Maritime', approx: false },
      // Astronomical
      { id: 'au', name: 'Astronomical unit (AU)', factor: 149597870700, group: 'Astronomical', approx: true },
      { id: 'ly', name: 'Light-year (ly)', factor: 9460730472580800, group: 'Astronomical', approx: true },
      { id: 'pc', name: 'Parsec (pc ≈)', factor: 30856775814913673, group: 'Astronomical', approx: true }
    ];

    const VOLUME_UNITS = [
      // Metric (base: Liter)
      { id: 'mm3', label: 'mm³', name: 'Cubic Millimeter (mm³)', factor: 0.000001, group: 'Metric', approx: false },
      { id: 'cm3', label: 'cm³', name: 'Cubic Centimeter (cm³)', factor: 0.001, group: 'Metric', approx: false },
      { id: 'ml', label: 'mL', name: 'Milliliter (mL)', factor: 0.001, group: 'Metric', approx: false },
      { id: 'cl', label: 'cL', name: 'Centiliter (cL)', factor: 0.01, group: 'Metric', approx: false },
      { id: 'dl', label: 'dL', name: 'Deciliter (dL)', factor: 0.1, group: 'Metric', approx: false },
      { id: 'l', label: 'L', name: 'Liter (L)', factor: 1, group: 'Metric', approx: false },
      { id: 'hl', label: 'hL', name: 'Hectoliter (hL)', factor: 100, group: 'Metric', approx: false },
      { id: 'm3', label: 'm³', name: 'Cubic Meter (m³)', factor: 1000, group: 'Metric', approx: false },
      { id: 'km3', label: 'km³', name: 'Cubic Kilometer (km³)', factor: 1e12, group: 'Metric', approx: false },
      // US Customary
      { id: 'us_tsp', label: 'US tsp', name: 'US Teaspoon (US tsp)', factor: 0.00492892159375, group: 'US Customary', approx: false },
      { id: 'us_tbsp', label: 'US tbsp', name: 'US Tablespoon (US tbsp)', factor: 0.01478676478125, group: 'US Customary', approx: false },
      { id: 'floz', label: 'US fl oz', name: 'US Fluid Ounce (US fl oz)', factor: 0.0295735295625, group: 'US Customary', approx: false },
      { id: 'cup', label: 'US cup', name: 'US Cup (US cup)', factor: 0.2365882365, group: 'US Customary', approx: false },
      { id: 'pt', label: 'US pt', name: 'US Pint (US pt)', factor: 0.473176473, group: 'US Customary', approx: false },
      { id: 'qt', label: 'US qt', name: 'US Quart (US qt)', factor: 0.946352946, group: 'US Customary', approx: false },
      { id: 'gal', label: 'US gal', name: 'US Gallon (US gal)', factor: 3.785411784, group: 'US Customary', approx: false },
      { id: 'us_bbl', label: 'US bbl', name: 'US Liquid Barrel (31.5 US gal)', factor: 119.240471196, group: 'US Customary', approx: false },
      // Imperial
      { id: 'imp_tsp', label: 'Imp tsp', name: 'Imperial Teaspoon (Imp tsp)', factor: 0.005919388020833333, group: 'Imperial', approx: true },
      { id: 'imp_tbsp', label: 'Imp tbsp', name: 'Imperial Tablespoon (Imp tbsp)', factor: 0.0177581640625, group: 'Imperial', approx: false },
      { id: 'imp_floz', label: 'Imp fl oz', name: 'Imperial Fluid Ounce (Imp fl oz)', factor: 0.0284130625, group: 'Imperial', approx: false },
      { id: 'imp_cup', label: 'Imp cup', name: 'Imperial Cup (10 Imp fl oz)', factor: 0.284130625, group: 'Imperial', approx: false },
      { id: 'imp_pt', label: 'Imp pt', name: 'Imperial Pint (Imp pt)', factor: 0.56826125, group: 'Imperial', approx: false },
      { id: 'imp_qt', label: 'Imp qt', name: 'Imperial Quart (Imp qt)', factor: 1.1365225, group: 'Imperial', approx: false },
      { id: 'imp_gal', label: 'Imp gal', name: 'Imperial Gallon (Imp gal)', factor: 4.54609, group: 'Imperial', approx: false },
      // Additional Units
      { id: 'in3', label: 'in³', name: 'Cubic Inch (in³)', factor: 0.016387064, group: 'Additional Units', approx: false },
      { id: 'ft3', label: 'ft³', name: 'Cubic Foot (ft³)', factor: 28.316846592, group: 'Additional Units', approx: false },
      { id: 'yd3', label: 'yd³', name: 'Cubic Yard (yd³)', factor: 764.554857984, group: 'Additional Units', approx: false },
      { id: 'acre_ft', label: 'acre-ft', name: 'Acre-Foot (acre-ft)', factor: 1233481.83754752, group: 'Additional Units', approx: false }
    ];

    const WEIGHT_UNITS = [
      // Metric (base: Gram)
      { id: 'ug', label: 'µg', name: 'Microgram (µg)', factor: 0.000001, group: 'Metric', approx: false },
      { id: 'mg', label: 'mg', name: 'Milligram (mg)', factor: 0.001, group: 'Metric', approx: false },
      { id: 'cg', label: 'cg', name: 'Centigram (cg)', factor: 0.01, group: 'Metric', approx: false },
      { id: 'dg', label: 'dg', name: 'Decigram (dg)', factor: 0.1, group: 'Metric', approx: false },
      { id: 'g', label: 'g', name: 'Gram (g)', factor: 1, group: 'Metric', approx: false },
      { id: 'dag', label: 'dag', name: 'Dekagram (dag)', factor: 10, group: 'Metric', approx: false },
      { id: 'hg', label: 'hg', name: 'Hectogram (hg)', factor: 100, group: 'Metric', approx: false },
      { id: 'kg', label: 'kg', name: 'Kilogram (kg)', factor: 1000, group: 'Metric', approx: false },
      { id: 'q', label: 'q', name: 'Metric Quintal (q)', factor: 100000, group: 'Metric', approx: false },
      { id: 't', label: 't', name: 'Metric Tonne (t)', factor: 1000000, group: 'Metric', approx: false },
      // US Customary
      { id: 'gr', label: 'gr', name: 'Grain (gr)', factor: 0.06479891, group: 'US Customary', approx: false },
      { id: 'dr', label: 'dr', name: 'Dram (avoirdupois) (dr)', factor: 1.7718451953125, group: 'US Customary', approx: false },
      { id: 'oz', label: 'oz', name: 'Ounce (oz)', factor: 28.349523125, group: 'US Customary', approx: false },
      { id: 'lb', label: 'lb', name: 'Pound (lb)', factor: 453.59237, group: 'US Customary', approx: false },
      { id: 'us_cwt', label: 'US cwt', name: 'US Short Hundredweight (US cwt)', factor: 45359.237, group: 'US Customary', approx: false },
      { id: 'ton', label: 'US ton', name: 'US Short Ton (US ton)', factor: 907184.74, group: 'US Customary', approx: false },
      // Imperial
      { id: 'st', label: 'st', name: 'Stone (st)', factor: 6350.29318, group: 'Imperial', approx: false },
      { id: 'qr', label: 'qr', name: 'Quarter (qr)', factor: 12700.58636, group: 'Imperial', approx: false },
      { id: 'imp_cwt', label: 'Imp cwt', name: 'Imperial Long Hundredweight (Imp cwt)', factor: 50802.34544, group: 'Imperial', approx: false },
      { id: 'imp_ton', label: 'Imp ton', name: 'Imperial Long Ton (Imp ton)', factor: 1016046.9088, group: 'Imperial', approx: false },
      // Precious Metals and Other Units
      { id: 'ct', label: 'ct', name: 'Carat (ct)', factor: 0.2, group: 'Precious Metals and Other Units', approx: false },
      { id: 'dwt', label: 'dwt', name: 'Pennyweight (dwt)', factor: 1.55517384, group: 'Precious Metals and Other Units', approx: false },
      { id: 'ozt', label: 'ozt', name: 'Troy Ounce (ozt)', factor: 31.1034768, group: 'Precious Metals and Other Units', approx: false },
      { id: 'u', label: 'u', name: 'Atomic Mass Unit (u / Da ≈)', factor: 1.6605390666e-24, group: 'Precious Metals and Other Units', approx: true }
    ];

    const TEMP_SCALES = [
      { id: 'C', label: '°C', name: 'Celsius (°C)', group: 'Common Scales', absZero: -273.15 },
      { id: 'F', label: '°F', name: 'Fahrenheit (°F)', group: 'Common Scales', absZero: -459.67 },
      { id: 'K', label: 'K', name: 'Kelvin (K)', group: 'Common Scales', absZero: 0 },
      { id: 'R', label: '°R', name: 'Rankine (°R)', group: 'Additional Scales', absZero: 0 },
      { id: 'Re', label: '°Ré', name: 'Réaumur (°Ré)', group: 'Additional Scales', absZero: -218.52 }
    ];

    const TEMP_SHORTCUTS = [
      ['C:F', '°C → °F'], ['F:C', '°F → °C'], ['C:K', '°C → K'], ['K:C', 'K → °C'],
      ['F:K', '°F → K'], ['K:F', 'K → °F'], ['C:R', '°C → °R'], ['R:C', '°R → °C'],
      ['C:Re', '°C → °Ré'], ['Re:C', '°Ré → °C']
    ];

    const AREA_UNITS = [
      { id: 'sqmm', label: 'mm²', name: 'Square Millimeter (mm²)', factor: 0.000001, group: 'Metric' },
      { id: 'sqcm', label: 'cm²', name: 'Square Centimeter (cm²)', factor: 0.0001, group: 'Metric' },
      { id: 'sqdm', label: 'dm²', name: 'Square Decimeter (dm²)', factor: 0.01, group: 'Metric' },
      { id: 'sqm', label: 'm²', name: 'Square Meter (m²)', factor: 1, group: 'Metric' },
      { id: 'are', label: 'a', name: 'Are (a)', factor: 100, group: 'Metric' },
      { id: 'hectare', label: 'ha', name: 'Hectare (ha)', factor: 10000, group: 'Metric' },
      { id: 'sqkm', label: 'km²', name: 'Square Kilometer (km²)', factor: 1000000, group: 'Metric' },
      { id: 'sqin', label: 'in²', name: 'Square Inch (in²)', factor: 0.00064516, group: 'Imperial and US Customary' },
      { id: 'sqft', label: 'ft²', name: 'Square Foot (ft²)', factor: 0.09290304, group: 'Imperial and US Customary' },
      { id: 'sqyd', label: 'yd²', name: 'Square Yard (yd²)', factor: 0.83612736, group: 'Imperial and US Customary' },
      { id: 'sqmi', label: 'mi²', name: 'Square Mile (mi²)', factor: 2589988.110336, group: 'Imperial and US Customary' },
      { id: 'acre', label: 'ac', name: 'Acre (ac)', factor: 4046.8564224, group: 'Imperial and US Customary' },
      { id: 'sqrd', label: 'rd²', name: 'Square Rod (rd²)', factor: 25.29285264, group: 'Additional Units' },
      { id: 'sqch', label: 'ch²', name: 'Square Chain (ch²)', factor: 404.68564224, group: 'Additional Units' },
      { id: 'sqfur', label: 'fur²', name: 'Square Furlong (fur²)', factor: 40468.564224, group: 'Additional Units' },
      { id: 'sqnmi', label: 'nmi²', name: 'Square Nautical Mile (nmi²)', factor: 3429904, group: 'Additional Units' }
    ];

    const SPEED_UNITS = [
      { id: 'mms', label: 'mm/s', name: 'Millimeter per second (mm/s)', factor: 0.001, group: 'Metric' },
      { id: 'cms', label: 'cm/s', name: 'Centimeter per second (cm/s)', factor: 0.01, group: 'Metric' },
      { id: 'mps', label: 'm/s', name: 'Meter per second (m/s)', factor: 1, group: 'Metric' },
      { id: 'kms', label: 'km/s', name: 'Kilometer per second (km/s)', factor: 1000, group: 'Metric' },
      { id: 'kmh', label: 'km/h', name: 'Kilometer per hour (km/h)', factor: 0.2777777777777778, group: 'Metric' },
      { id: 'ins', label: 'in/s', name: 'Inch per second (in/s)', factor: 0.0254, group: 'Imperial and US Customary' },
      { id: 'fts', label: 'ft/s', name: 'Foot per second (ft/s)', factor: 0.3048, group: 'Imperial and US Customary' },
      { id: 'mph', label: 'mph', name: 'Mile per hour (mph)', factor: 0.44704, group: 'Imperial and US Customary' },
      { id: 'knot', label: 'kn', name: 'Knot (kn)', factor: 0.5144444444444445, group: 'Imperial and US Customary' },
      { id: 'mach', label: 'Mach', name: 'Mach (ISA Sea Level ≈)', factor: 340.29, group: 'Additional Units', approx: true },
      { id: 'c', label: 'c', name: 'Speed of light (c)', factor: 299792458, group: 'Additional Units' }
    ];

    const DATA_STORAGE_UNITS = [
      { id: 'bit', label: 'b', name: 'Bit (b)', factor: 1, group: 'Decimal (SI)' },
      { id: 'kb', label: 'kb', name: 'Kilobit (kb)', factor: 1000, group: 'Decimal (SI)' },
      { id: 'Mb', label: 'Mb', name: 'Megabit (Mb)', factor: 1000000, group: 'Decimal (SI)' },
      { id: 'Gb', label: 'Gb', name: 'Gigabit (Gb)', factor: 1000000000, group: 'Decimal (SI)' },
      { id: 'Tb', label: 'Tb', name: 'Terabit (Tb)', factor: 1000000000000, group: 'Decimal (SI)' },
      { id: 'B', label: 'B', name: 'Byte (B)', factor: 8, group: 'Decimal (SI)' },
      { id: 'KB', label: 'KB', name: 'Kilobyte (KB)', factor: 8000, group: 'Decimal (SI)' },
      { id: 'MB', label: 'MB', name: 'Megabyte (MB)', factor: 8000000, group: 'Decimal (SI)' },
      { id: 'GB', label: 'GB', name: 'Gigabyte (GB)', factor: 8000000000, group: 'Decimal (SI)' },
      { id: 'TB', label: 'TB', name: 'Terabyte (TB)', factor: 8000000000000, group: 'Decimal (SI)' },
      { id: 'PB', label: 'PB', name: 'Petabyte (PB)', factor: 8000000000000000, group: 'Decimal (SI)' },
      { id: 'EB', label: 'EB', name: 'Exabyte (EB)', factor: 8000000000000000000, group: 'Decimal (SI)', approx: true },
      { id: 'Kib', label: 'Kib', name: 'Kibibit (Kib)', factor: 1024, group: 'Binary (IEC)' },
      { id: 'Mib', label: 'Mib', name: 'Mebibit (Mib)', factor: 1048576, group: 'Binary (IEC)' },
      { id: 'Gib', label: 'Gib', name: 'Gibibit (Gib)', factor: 1073741824, group: 'Binary (IEC)' },
      { id: 'Tib', label: 'Tib', name: 'Tebibit (Tib)', factor: 1099511627776, group: 'Binary (IEC)' },
      { id: 'KiB', label: 'KiB', name: 'Kibibyte (KiB)', factor: 8192, group: 'Binary (IEC)' },
      { id: 'MiB', label: 'MiB', name: 'Mebibyte (MiB)', factor: 8388608, group: 'Binary (IEC)' },
      { id: 'GiB', label: 'GiB', name: 'Gibibyte (GiB)', factor: 8589934592, group: 'Binary (IEC)' },
      { id: 'TiB', label: 'TiB', name: 'Tebibyte (TiB)', factor: 8796093022208, group: 'Binary (IEC)' },
      { id: 'PiB', label: 'PiB', name: 'Pebibyte (PiB)', factor: 9007199254740992, group: 'Binary (IEC)' },
      { id: 'EiB', label: 'EiB', name: 'Exbibyte (EiB)', factor: 9223372036854775808, group: 'Binary (IEC)', approx: true }
    ];

    const LINEAR_CONFIG = {
      length: {
        units: LENGTH_UNITS,
        groups: ['Metric', 'Imperial / US Customary', 'Maritime', 'Astronomical'],
        defaultVal: '100',
        defaultFrom: 'cm',
        defaultTo: 'm',
        approxNote: 'Note: Astronomical units (AU, light-year, parsec) involve very large distances; parsec (≈ 3.0856775814913673×10¹⁶ m) and displayed outputs are approximate.',
        matrixIds: ['mm', 'cm', 'm', 'km', 'in', 'ft', 'yd', 'mi', 'nmi', 'au'],
        shortcuts: [
          ['m:ft', 'm → ft'], ['ft:m', 'ft → m'], ['km:mi', 'km → mi'], ['mi:km', 'mi → km'],
          ['in:cm', 'in → cm'], ['cm:in', 'cm → in'], ['m:km', 'm → km'], ['yd:m', 'yd → m']
        ]
      },
      volume: {
        units: VOLUME_UNITS,
        groups: ['Metric', 'US Customary', 'Imperial', 'Additional Units'],
        defaultVal: '1',
        defaultFrom: 'l',
        defaultTo: 'ml',
        approxNote: 'Note: Imperial teaspoon (1/768 Imp gal) uses a repeating decimal approximation; US and Imperial volume units have distinct standards.',
        matrixIds: ['ml', 'l', 'm3', 'floz', 'cup', 'pt', 'qt', 'gal', 'imp_gal', 'ft3'],
        shortcuts: [
          ['l:ml', 'L → mL'], ['ml:l', 'mL → L'], ['l:gal', 'L → US gal'], ['gal:l', 'US gal → L'],
          ['l:imp_gal', 'L → Imp gal'], ['imp_gal:l', 'Imp gal → L'], ['m3:l', 'm³ → L'],
          ['l:cup', 'L → US cup'], ['cup:ml', 'US cup → mL'], ['ft3:l', 'ft³ → L']
        ]
      },
      weight: {
        units: WEIGHT_UNITS,
        groups: ['Metric', 'US Customary', 'Imperial', 'Precious Metals and Other Units'],
        defaultVal: '1',
        defaultFrom: 'kg',
        defaultTo: 'g',
        approxNote: 'Note: Unified atomic mass unit (1 u ≈ 1.6605390666×10⁻²⁴ g) is approximate; US, Imperial, and Troy mass standards have distinct definitions.',
        matrixIds: ['mg', 'g', 'kg', 't', 'oz', 'lb', 'st', 'ton', 'imp_ton', 'ozt'],
        shortcuts: [
          ['kg:g', 'kg → g'], ['g:kg', 'g → kg'], ['g:mg', 'g → mg'], ['mg:g', 'mg → g'],
          ['kg:lb', 'kg → lb'], ['lb:kg', 'lb → kg'], ['lb:oz', 'lb → oz'], ['oz:g', 'oz → g'],
          ['st:kg', 'st → kg'], ['t:kg', 't → kg'], ['ton:kg', 'US ton → kg'], ['imp_ton:kg', 'Imp ton → kg'],
          ['ozt:g', 'ozt → g'], ['ct:g', 'ct → g']
        ]
      },
      area: {
        units: AREA_UNITS,
        groups: ['Metric', 'Imperial and US Customary', 'Additional Units'],
        defaultVal: '100',
        defaultFrom: 'sqm',
        defaultTo: 'sqft',
        approxNote: null,
        matrixIds: ['sqmm', 'sqcm', 'sqm', 'are', 'hectare', 'sqkm', 'sqin', 'sqft', 'sqyd', 'acre', 'sqmi', 'sqnmi'],
        shortcuts: [
          ['sqm:sqft', 'm² → ft²'], ['sqft:sqm', 'ft² → m²'], ['sqm:sqyd', 'm² → yd²'], ['sqyd:sqm', 'yd² → m²'],
          ['sqm:acre', 'm² → ac'], ['acre:sqm', 'ac → m²'], ['hectare:acre', 'ha → ac'], ['acre:hectare', 'ac → ha'],
          ['sqkm:sqmi', 'km² → mi²'], ['sqmi:sqkm', 'mi² → km²']
        ]
      },
      speed: {
        units: SPEED_UNITS,
        groups: ['Metric', 'Imperial and US Customary', 'Additional Units'],
        defaultVal: '100',
        defaultFrom: 'kmh',
        defaultTo: 'mph',
        approxNote: 'Note: 1 Mach = 340.29 m/s is an illustrative reference speed of sound in dry air at standard sea-level conditions (15 °C, 1 atm); actual Mach varies with temperature and altitude.',
        matrixIds: ['mms', 'cms', 'mps', 'kms', 'kmh', 'ins', 'fts', 'mph', 'knot', 'mach', 'c'],
        shortcuts: [
          ['kmh:mph', 'km/h → mph'], ['mph:kmh', 'mph → km/h'], ['mps:kmh', 'm/s → km/h'], ['kmh:mps', 'km/h → m/s'],
          ['mph:fts', 'mph → ft/s'], ['fts:mph', 'ft/s → mph'], ['knot:kmh', 'kn → km/h'], ['kmh:knot', 'km/h → kn'],
          ['mach:kmh', 'Mach → km/h'], ['c:kms', 'c → km/s']
        ]
      },
      'data-storage': {
        units: DATA_STORAGE_UNITS,
        groups: ['Decimal (SI)', 'Binary (IEC)'],
        defaultVal: '1',
        defaultFrom: 'GB',
        defaultTo: 'GiB',
        approxNote: 'Note: Values exceeding 2⁵³ − 1 bits (~9.007×10¹⁵ bits) exceed JavaScript exact integer precision and are computed using IEEE 754 double-precision floating point (~15–17 significant digits).',
        matrixIds: ['bit', 'B', 'KB', 'KiB', 'MB', 'MiB', 'GB', 'GiB', 'TB', 'TiB', 'PB', 'PiB'],
        shortcuts: [
          ['KB:MB', 'KB → MB'], ['MB:GB', 'MB → GB'], ['GB:TB', 'GB → TB'], ['TB:GB', 'TB → GB'],
          ['KiB:MiB', 'KiB → MiB'], ['MiB:GiB', 'MiB → GiB'], ['GiB:TiB', 'GiB → TiB'],
          ['GB:GiB', 'GB → GiB'], ['GiB:GB', 'GiB → GB'], ['MB:MiB', 'MB → MiB']
        ]
      }
    };

    const unitsByCategory = {
      length: LENGTH_UNITS,
      volume: VOLUME_UNITS,
      weight: WEIGHT_UNITS,
      temperature: TEMP_SCALES,
      area: AREA_UNITS,
      speed: SPEED_UNITS,
      'data-storage': DATA_STORAGE_UNITS
    };

    const catSelect = document.getElementById('unitCategorySelect');
    const fromUnitSelect = document.getElementById('unitFromUnit');
    const toUnitSelect = document.getElementById('unitToUnit');
    const fromValInput = document.getElementById('unitFromVal');
    const toValDisplay = document.getElementById('unitToValDisplay');
    const valMsg = document.getElementById('unitValidationMsg');
    const shortcutsWrap = document.getElementById('unitQuickShortcutsWrap');
    const shortcutsGrid = document.getElementById('unitQuickShortcuts');
    const resLabel = document.getElementById('resUnitLabel');
    const resPrimary = document.getElementById('resUnitPrimary');
    const resFormula = document.getElementById('resUnitFormula');
    const resNote = document.getElementById('resUnitNote');
    const matrixGrid = document.getElementById('unitMatrixGrid');
    const pills = document.querySelectorAll('.unit-category-pill');

    const formatHighPrecision = (num) => {
      if (num === 0) return '0';
      const abs = Math.abs(num);
      if (abs >= 1e12 || abs < 1e-6) {
        return Number(num.toPrecision(10)).toExponential().replace(/\.?0+e/, 'e');
      }
      const clean = Number(num.toPrecision(12));
      return clean.toLocaleString('en-US', { maximumFractionDigits: 10 });
    };

    const showValidation = (msg) => {
      if (valMsg) {
        valMsg.textContent = msg;
        valMsg.style.display = 'block';
      }
      toValDisplay.value = '—';
      if (resLabel) resLabel.textContent = 'Invalid Input';
      resPrimary.textContent = '—';
      resFormula.textContent = msg;
      if (resNote) resNote.style.display = 'none';
      if (matrixGrid) matrixGrid.innerHTML = '';
    };

    const clearValidation = () => {
      if (valMsg) {
        valMsg.style.display = 'none';
        valMsg.textContent = '';
      }
    };

    const bindShortcuts = (cat) => {
      const scList = cat === 'temperature' ? TEMP_SHORTCUTS : (LINEAR_CONFIG[cat] ? LINEAR_CONFIG[cat].shortcuts : null);
      if (!shortcutsWrap || !shortcutsGrid) return;
      if (!scList) {
        shortcutsWrap.style.display = 'none';
        return;
      }
      shortcutsWrap.style.display = 'block';
      shortcutsGrid.innerHTML = scList
        .map(([val, text]) => `<button type="button" class="preset-pill-btn" data-shortcut="${val}">${text}</button>`)
        .join('');
      shortcutsGrid.querySelectorAll('[data-shortcut]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [f, t] = btn.getAttribute('data-shortcut').split(':');
          fromUnitSelect.value = f;
          toUnitSelect.value = t;
          recalculate();
        });
      });
    };

    const updatePills = (cat) => {
      pills.forEach(p => {
        if (p.getAttribute('data-cat') === cat) p.classList.add('active');
        else p.classList.remove('active');
      });
      bindShortcuts(cat);
    };

    const populateUnits = () => {
      const cat = catSelect.value;
      const cfg = LINEAR_CONFIG[cat];

      if (cfg) {
        const groupedHtml = cfg.groups.map(g => {
          const items = cfg.units.filter(u => u.group === g);
          return `<optgroup label="${g}">${items.map(u => `<option value="${u.id}">${u.name}</option>`).join('')}</optgroup>`;
        }).join('');
        fromUnitSelect.innerHTML = groupedHtml;
        toUnitSelect.innerHTML = groupedHtml;
        fromUnitSelect.value = cfg.defaultFrom;
        toUnitSelect.value = cfg.defaultTo;
        fromValInput.value = cfg.defaultVal;
      } else if (cat === 'temperature') {
        const groups = ['Common Scales', 'Additional Scales'];
        const groupedHtml = groups.map(g => {
          const items = TEMP_SCALES.filter(u => u.group === g);
          return `<optgroup label="${g}">${items.map(u => `<option value="${u.id}">${u.name}</option>`).join('')}</optgroup>`;
        }).join('');
        fromUnitSelect.innerHTML = groupedHtml;
        toUnitSelect.innerHTML = groupedHtml;
        fromUnitSelect.value = 'C';
        toUnitSelect.value = 'F';
        fromValInput.value = '25';
      } else {
        const list = unitsByCategory[cat] || [];
        const html = list.map(u => `<option value="${u.id}">${u.name}</option>`).join('');
        fromUnitSelect.innerHTML = html;
        toUnitSelect.innerHTML = html;
        if (list.length > 1) toUnitSelect.selectedIndex = 1;
      }

      updatePills(cat);
      recalculate();
    };

    const recalculate = () => {
      const cat = catSelect.value;
      const raw = (fromValInput.value || '').trim();

      if (raw === '') {
        return showValidation('Please enter a numeric value to convert.');
      }
      if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(raw)) {
        return showValidation('Please enter a valid number or scientific notation (e.g. 1.5e6).');
      }

      const num = Number(raw);
      if (!Number.isFinite(num)) {
        return showValidation('Value is too large and overflows numeric precision.');
      }

      const cfg = LINEAR_CONFIG[cat];
      if (cfg) {
        if (num < 0) {
          return showValidation(`Physical ${cat} cannot be negative.`);
        }

        const fromObj = cfg.units.find(u => u.id === fromUnitSelect.value);
        const toObj = cfg.units.find(u => u.id === toUnitSelect.value);
        if (!fromObj || !toObj) {
          return showValidation(`Please select valid source and destination ${cat} units.`);
        }

        const baseVal = num * fromObj.factor;
        if (!Number.isFinite(baseVal)) {
          return showValidation('Converted value overflows numeric precision.');
        }

        const result = fromObj.id === toObj.id ? num : baseVal / toObj.factor;
        if (!Number.isFinite(result)) {
          return showValidation('Converted value overflows numeric precision.');
        }
        if (num > 0 && result === 0) {
          return showValidation('Value underflows to zero at floating-point precision.');
        }

        clearValidation();

        const fromLbl = fromObj.label || fromObj.id;
        const toLbl = toObj.label || toObj.id;
        const resStr = formatHighPrecision(result);
        const srcStr = formatHighPrecision(num);
        const factorRatio = fromObj.id === toObj.id ? 1 : (fromObj.factor / toObj.factor);
        const ratioStr = formatHighPrecision(factorRatio);

        toValDisplay.value = resStr;
        if (resLabel) resLabel.textContent = `${srcStr} ${fromLbl} =`;
        resPrimary.textContent = `${resStr} ${toLbl}`;
        resFormula.textContent = `1 ${fromLbl} = ${ratioStr} ${toLbl} · ${srcStr} × ${ratioStr} = ${resStr} ${toLbl}`;

        if (resNote) {
          if (fromObj.approx || toObj.approx || (cat === 'data-storage' && baseVal > Number.MAX_SAFE_INTEGER)) {
            resNote.textContent = cfg.approxNote;
            resNote.style.display = 'block';
          } else {
            resNote.style.display = 'none';
          }
        }

        if (matrixGrid) {
          matrixGrid.innerHTML = cfg.matrixIds.map(uid => {
            const uObj = cfg.units.find(u => u.id === uid);
            const eqVal = uid === fromObj.id ? num : baseVal / uObj.factor;
            return `
              <div class="unit-matrix-item" data-unit="${uid}" title="Click to set as target unit">
                <span class="unit-matrix-name">${uObj.name}</span>
                <span class="unit-matrix-val">${formatHighPrecision(eqVal)}</span>
              </div>
            `;
          }).join('');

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
        return;
      }

      if (cat === 'temperature') {
        const fromScale = TEMP_SCALES.find(s => s.id === fromUnitSelect.value);
        const toScale = TEMP_SCALES.find(s => s.id === toUnitSelect.value);
        if (!fromScale || !toScale) {
          return showValidation('Please select valid source and destination temperature scales.');
        }
        if (num < fromScale.absZero - 1e-12) {
          return showValidation(`Temperature cannot be below absolute zero (${fromScale.absZero} ${fromScale.label}).`);
        }

        const toCelsius = (v, u) => {
          if (u === 'C') return v;
          if (u === 'F') return (v - 32) * (5 / 9);
          if (u === 'K') return v - 273.15;
          if (u === 'R') return (v * (5 / 9)) - 273.15;
          if (u === 'Re') return v * (5 / 4);
          return v;
        };
        const fromCelsius = (c, u) => {
          if (u === 'C') return c;
          if (u === 'F') return (c * (9 / 5)) + 32;
          if (u === 'K') return c + 273.15;
          if (u === 'R') return (c + 273.15) * (9 / 5);
          if (u === 'Re') return c * (4 / 5);
          return c;
        };

        let cVal = toCelsius(num, fromScale.id);
        if (Math.abs(cVal + 273.15) < 1e-11) cVal = -273.15;
        let result = fromScale.id === toScale.id ? num : fromCelsius(cVal, toScale.id);
        if (Math.abs(result) < 1e-12) result = 0;
        if (toScale.id === 'C' && Math.abs(result + 273.15) < 1e-11) result = -273.15;
        if (toScale.id === 'F' && Math.abs(result + 459.67) < 1e-10) result = -459.67;
        if (toScale.id === 'Re' && Math.abs(result + 218.52) < 1e-11) result = -218.52;

        if (!Number.isFinite(result)) {
          return showValidation('Converted temperature overflows numeric precision.');
        }

        if (window.MathEngine && ['C', 'F', 'K'].includes(fromScale.id) && ['C', 'F', 'K'].includes(toScale.id)) {
          MathEngine.convertUnit({ category: 'temperature', value: num, fromUnit: fromScale.id, toUnit: toScale.id });
        }

        clearValidation();

        const fmtTemp = (v) => {
          if (v === 0) return '0';
          const abs = Math.abs(v);
          if (abs >= 1e12 || abs < 1e-6) {
            return Number(v.toPrecision(10)).toExponential().replace(/\.?0+e/, 'e');
          }
          return Number(v.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 8 });
        };

        const srcStr = fmtTemp(num);
        const resStr = fmtTemp(result);
        toValDisplay.value = resStr;
        if (resLabel) resLabel.textContent = `${srcStr} ${fromScale.label} =`;
        resPrimary.textContent = `${resStr} ${toScale.label}`;

        const formulaMap = {
          'C:F': `(${srcStr} × 9/5) + 32 = ${resStr} °F`,
          'F:C': `(${srcStr} − 32) × 5/9 = ${resStr} °C`,
          'C:K': `${srcStr} + 273.15 = ${resStr} K`,
          'K:C': `${srcStr} − 273.15 = ${resStr} °C`,
          'F:K': `(${srcStr} − 32) × 5/9 + 273.15 = ${resStr} K`,
          'K:F': `(${srcStr} − 273.15) × 9/5 + 32 = ${resStr} °F`,
          'C:R': `(${srcStr} + 273.15) × 9/5 = ${resStr} °R`,
          'R:C': `(${srcStr} × 5/9) − 273.15 = ${resStr} °C`,
          'C:Re': `${srcStr} × 4/5 = ${resStr} °Ré`,
          'Re:C': `${srcStr} × 5/4 = ${resStr} °C`
        };
        const key = `${fromScale.id}:${toScale.id}`;
        resFormula.textContent = fromScale.id === toScale.id
          ? `${srcStr} ${fromScale.label} = ${resStr} ${toScale.label}`
          : (formulaMap[key] || `${srcStr} ${fromScale.label} → ${fmtTemp(cVal)} °C → ${resStr} ${toScale.label}`);

        if (resNote) resNote.style.display = 'none';

        if (matrixGrid) {
          matrixGrid.innerHTML = TEMP_SCALES.map(sc => {
            const eq = sc.id === fromScale.id ? num : fromCelsius(cVal, sc.id);
            const cleanEq = Math.abs(eq) < 1e-12 ? 0 : eq;
            return `
              <div class="unit-matrix-item" data-unit="${sc.id}" title="Click to set as target scale">
                <span class="unit-matrix-name">${sc.name}</span>
                <span class="unit-matrix-val">${fmtTemp(cleanEq)} ${sc.label}</span>
              </div>
            `;
          }).join('');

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
        return;
      }

      // Existing non-length/volume categories (area, speed)
      clearValidation();
      if (resNote) resNote.style.display = 'none';

      const res = MathEngine.convertUnit({
        category: cat,
        value: num,
        fromUnit: fromUnitSelect.value,
        toUnit: toUnitSelect.value
      });

      toValDisplay.value = res.result;
      if (resLabel) resLabel.textContent = 'Converted Value';
      resPrimary.textContent = `${res.result} ${res.toUnit}`;
      resFormula.textContent = res.formula;

      if (matrixGrid && res.equivalents) {
        const list = unitsByCategory[cat] || [];
        matrixGrid.innerHTML = Object.keys(res.equivalents).map(unitKey => {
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
        if (targetSlug && targetSlug !== currentSlug) {
          const standaloneHref = (typeof window.getCalculatorHref === 'function')
            ? window.getCalculatorHref(targetSlug)
            : `#/calculator/${targetSlug}`;
          const onStandalonePage = window.location.pathname.endsWith('length-converter.html') || window.location.pathname.endsWith('volume-converter.html') || window.location.pathname.endsWith('weight-converter.html') || window.location.pathname.endsWith('temperature-converter.html') || window.location.pathname.endsWith('area-converter.html') || window.location.pathname.endsWith('speed-converter.html') || window.location.pathname.endsWith('data-storage-converter.html');
          if (onStandalonePage) {
            window.location.href = standaloneHref.startsWith('#/') ? `index.html${standaloneHref}` : standaloneHref;
            return;
          }
          if (window.location.hash !== `#/calculator/${targetSlug}`) {
            window.location.hash = `#/calculator/${targetSlug}`;
            return;
          }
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
      if ((catSelect.value === 'temperature' || catSelect.value === 'area' || catSelect.value === 'speed' || catSelect.value === 'data-storage') && toValDisplay.value && toValDisplay.value !== '—') {
        fromValInput.value = toValDisplay.value.replace(/,/g, '');
      }
      const temp = fromUnitSelect.value;
      fromUnitSelect.value = toUnitSelect.value;
      toUnitSelect.value = temp;
      recalculate();
    });

    document.getElementById('btnCopyUnit').addEventListener('click', () => {
      const cfg = LINEAR_CONFIG[catSelect.value];
      const list = cfg ? cfg.units : (catSelect.value === 'temperature' ? TEMP_SCALES : null);
      const fromObj = list ? list.find(u => u.id === fromUnitSelect.value) : null;
      const fromLbl = fromObj ? (fromObj.label || fromObj.id) : fromUnitSelect.value;
      const resText = `${fromValInput.value.trim()} ${fromLbl} = ${resPrimary.textContent}`;
      if (navigator.clipboard) navigator.clipboard.writeText(resText);
      Toast.show('Converted value copied!');
    });

    document.getElementById('btnSaveUnit').addEventListener('click', () => {
      const catName = catSelect.options[catSelect.selectedIndex]?.text || 'Unit';
      HistoryManager.add({
        calculatorTitle: `${catName} Converter`,
        resultText: resPrimary.textContent,
        inputsSummary: `${fromValInput.value.trim()} ${fromUnitSelect.value} to ${toUnitSelect.value}`
      });
    });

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
    else if (currentSlug === 'data-storage' || currentSlug === 'data-storage-converter') catSelect.value = 'data-storage';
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
    const inputBill = document.getElementById('tipBillAmount');
    const inputTip = document.getElementById('tipPercentVal');
    const inputPeople = document.getElementById('tipPeopleCount');
    const sliderPeople = document.getElementById('sliderTipPeople');
    const checkRound = document.getElementById('tipRoundUp');
    const valMsg = document.getElementById('tipValidationMsg');
    const billPrefix = document.getElementById('tipBillPrefix');

    const getCurr = () => this.activeCurrency || (window.Navigation ? window.Navigation.activeCurrency : '₹');

    const syncTipPills = (rawTip) => {
      const numTip = Number(rawTip);
      document.querySelectorAll('#tipPresetPills [data-tip]').forEach(btn => {
        const pillVal = Number(btn.getAttribute('data-tip'));
        if (rawTip !== '' && Number.isFinite(numTip) && pillVal === numTip) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    };

    const showTipError = (msg) => {
      if (valMsg) {
        valMsg.textContent = msg;
        valMsg.style.display = 'block';
      }
      document.getElementById('resTipPerPerson').textContent = '—';
      document.getElementById('resTipSub').textContent = 'Tip per person: —';
      document.getElementById('resTipBillAmount').textContent = '—';
      document.getElementById('resTipPercentDisplay').textContent = '—';
      document.getElementById('resTipTotal').textContent = '—';
      document.getElementById('resTipBillTotal').textContent = '—';
      return null;
    };

    const recalculate = () => {
      const curr = getCurr();
      if (billPrefix) billPrefix.textContent = curr;

      const billRaw = (inputBill.value || '').trim();
      const tipRaw = (inputTip.value || '').trim();
      const pplRaw = (inputPeople.value || '').trim();

      const numRe = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;

      if (billRaw === '') return showTipError('Please enter a bill amount.');
      if (!numRe.test(billRaw)) return showTipError('Please enter a valid numeric bill amount.');
      const bill = Number(billRaw);
      if (!Number.isFinite(bill)) return showTipError('Bill amount exceeds supported numeric range.');
      if (bill < 0) return showTipError('Bill amount cannot be negative.');

      if (tipRaw === '') return showTipError('Please enter a tip percentage.');
      if (!numRe.test(tipRaw)) return showTipError('Please enter a valid numeric tip percentage.');
      const tipPct = Number(tipRaw);
      if (!Number.isFinite(tipPct)) return showTipError('Tip percentage exceeds supported numeric range.');
      if (tipPct < 0) return showTipError('Tip percentage cannot be negative.');

      if (pplRaw === '') return showTipError('Please enter the number of people.');
      if (!numRe.test(pplRaw)) return showTipError('Please enter a valid whole number of people (1 or more).');
      const pplNum = Number(pplRaw);
      if (!Number.isFinite(pplNum) || pplNum <= 0) return showTipError('Number of people must be at least 1.');
      if (!Number.isInteger(pplNum)) return showTipError('Number of people must be a positive whole number.');

      if (valMsg) {
        valMsg.style.display = 'none';
        valMsg.textContent = '';
      }

      const res = MathEngine.calculateTip({
        billAmount: bill,
        tipPercent: tipPct,
        peopleCount: pplNum,
        roundUp: checkRound.checked
      });

      document.getElementById('valTipPercent').textContent = `${tipPct}%`;
      document.getElementById('valTipPeople').textContent = `${pplNum} ${pplNum === 1 ? 'Person' : 'People'}`;

      document.getElementById('resTipPerPerson').textContent = MathEngine.formatCurrency(res.perPerson, curr);
      document.getElementById('resTipSub').textContent = `Tip per person: ${MathEngine.formatCurrency(res.tipPerPerson, curr)}`;
      document.getElementById('resTipBillAmount').textContent = MathEngine.formatCurrency(bill, curr);
      document.getElementById('resTipPercentDisplay').textContent = checkRound.checked && bill > 0
        ? `${Number(res.effectiveTipPercent.toFixed(2))}% (rounded)`
        : `${tipPct}%`;
      document.getElementById('resTipTotal').textContent = MathEngine.formatCurrency(res.tipAmount, curr);
      document.getElementById('resTipBillTotal').textContent = MathEngine.formatCurrency(res.totalBill, curr);

      return res;
    };

    inputBill.addEventListener('input', recalculate);
    inputTip.addEventListener('input', () => {
      syncTipPills(inputTip.value.trim());
      recalculate();
    });
    checkRound.addEventListener('change', recalculate);

    inputPeople.addEventListener('input', () => {
      const n = Number(inputPeople.value.trim());
      if (Number.isInteger(n) && n >= 1 && n <= 20) {
        sliderPeople.value = String(n);
      }
      recalculate();
    });
    sliderPeople.addEventListener('input', () => {
      inputPeople.value = sliderPeople.value;
      recalculate();
    });

    document.querySelectorAll('#tipPresetPills [data-tip]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#tipPresetPills [data-tip]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        inputTip.value = btn.getAttribute('data-tip');
        recalculate();
      });
    });

    document.getElementById('btnResetTip').addEventListener('click', () => {
      inputBill.value = '1000';
      inputTip.value = '15';
      inputPeople.value = '1';
      sliderPeople.value = '1';
      checkRound.checked = false;
      syncTipPills('15');
      recalculate();
    });

    document.getElementById('btnCopyTip').addEventListener('click', () => {
      const per = document.getElementById('resTipPerPerson').textContent;
      if (per === '—') {
        Toast.show('Please enter valid inputs before copying.', 'error');
        return;
      }
      const billTxt = document.getElementById('resTipBillAmount').textContent;
      const tipTxt = document.getElementById('resTipTotal').textContent;
      const totalTxt = document.getElementById('resTipBillTotal').textContent;
      const tipPerTxt = document.getElementById('resTipSub').textContent;
      const summary = `Bill: ${billTxt} | Tip (${inputTip.value.trim()}%): ${tipTxt} | Total: ${totalTxt} | ${tipPerTxt} | Total/Person: ${per}`;
      if (navigator.clipboard) navigator.clipboard.writeText(summary);
      Toast.show('Tip results copied!');
    });

    document.getElementById('btnSaveTip').addEventListener('click', () => {
      const per = document.getElementById('resTipPerPerson').textContent;
      if (per === '—') {
        Toast.show('Please enter valid inputs before saving.', 'error');
        return;
      }
      const curr = getCurr();
      HistoryManager.add({
        calculatorTitle: 'Tip & Bill Splitter',
        resultText: `${per} / person`,
        inputsSummary: `Bill: ${curr}${inputBill.value.trim()} | ${inputTip.value.trim()}% tip | ${inputPeople.value.trim()} ${Number(inputPeople.value.trim()) === 1 ? 'person' : 'people'}`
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

  // 10. Fractions Calculator Logic (10-in-1 parity with fractions.html)
  bindFractionsCalculator() {
    const MODES = [
      { id: 'add', pill: 'Addition (+)', op: '+', formula: 'a/b + c/d = (ad + bc) / bd', def: { n1: '1', d1: '2', n2: '1', d2: '3' } },
      { id: 'sub', pill: 'Subtraction (−)', op: '−', formula: 'a/b − c/d = (ad − bc) / bd', def: { n1: '3', d1: '4', n2: '1', d2: '4' } },
      { id: 'mul', pill: 'Multiplication (×)', op: '×', formula: 'a/b × c/d = (ac) / (bd)', def: { n1: '2', d1: '3', n2: '3', d2: '4' } },
      { id: 'div', pill: 'Division (÷)', op: '÷', formula: 'a/b ÷ c/d = (ad) / (bc)', def: { n1: '2', d1: '3', n2: '4', d2: '5' } },
      { id: 'simplify', pill: 'Simplify Fraction', formula: '(a ÷ GCD) / (b ÷ GCD)', def: { sn: '12', sd: '18' } },
      { id: 'frac-to-dec', pill: 'Fraction → Decimal', formula: 'Decimal = a ÷ b', def: { sn: '1', sd: '4' } },
      { id: 'dec-to-frac', pill: 'Decimal → Fraction', formula: 'Decimal = (int / 10^k) reduced by GCD', def: { dec: '0.75' } },
      { id: 'improper-to-mixed', pill: 'Improper → Mixed', formula: 'a/b = q r/b where q = trunc(a/b)', def: { sn: '7', sd: '3' } },
      { id: 'mixed-to-improper', pill: 'Mixed → Improper', formula: 'w n/d = ±(|w|·d + n) / d', def: { mw: '2', mn: '1', md: '3' } },
      { id: 'compare', pill: 'Compare Fractions', op: 'vs', formula: 'Compare cross-products ad and bc', def: { n1: '2', d1: '3', n2: '3', d2: '4' } }
    ];

    const bigAbs = (n) => (n < 0n ? -n : n);
    const bigGcd = (a, b) => {
      let x = bigAbs(a);
      let y = bigAbs(b);
      while (y !== 0n) {
        const t = y;
        y = x % y;
        x = t;
      }
      return x === 0n ? 1n : x;
    };
    const normalizeFrac = (num, den) => {
      if (den < 0n) {
        num = -num;
        den = -den;
      }
      if (num === 0n) return { num: 0n, den: 1n, gcd: bigAbs(den) };
      const g = bigGcd(num, den);
      return { num: num / g, den: den / g, gcd: g };
    };
    const formatFracStr = (num, den) => (den === 1n ? `${num}` : `${num}/${den}`);
    const formatMixedStr = (num, den) => {
      if (num === 0n) return '0';
      const q = num / den;
      const r = bigAbs(num % den);
      if (r === 0n) return `${q}`;
      if (q === 0n) return `${num}/${den}`;
      return `${q} ${r}/${den}`;
    };
    const formatDec = (num, den) => {
      const val = Number(num) / Number(den);
      if (!Number.isFinite(val)) return 'Precision limit';
      return String(Number(val.toFixed(6)));
    };
    const parseStrictInt = (raw) => {
      const s = raw.trim();
      if (s === '') return { empty: true };
      if (!/^[+-]?\d+$/.test(s)) return { invalid: true };
      return { value: BigInt(s) };
    };

    let activeMode = MODES[0];
    const panelBinary = document.getElementById('fracPanelBinary');
    const panelSingle = document.getElementById('fracPanelSingle');
    const panelDecimal = document.getElementById('fracPanelDecimal');
    const panelMixed = document.getElementById('fracPanelMixed');
    const opBadge = document.getElementById('fracOpBadge');

    const n1El = document.getElementById('fracNum1');
    const d1El = document.getElementById('fracDen1');
    const n2El = document.getElementById('fracNum2');
    const d2El = document.getElementById('fracDen2');
    const snEl = document.getElementById('fracSingleNum');
    const sdEl = document.getElementById('fracSingleDen');
    const decEl = document.getElementById('fracDecInput');
    const mwEl = document.getElementById('fracMixedWhole');
    const mnEl = document.getElementById('fracMixedNum');
    const mdEl = document.getElementById('fracMixedDen');

    const valMsg = document.getElementById('fracValidationMsg');
    const resLabel = document.getElementById('resFracLabel');
    const resValue = document.getElementById('resFracValue');
    const resSub = document.getElementById('resFracSub');
    const resFormula = document.getElementById('resFracFormula');
    const resSteps = document.getElementById('resFracSteps');
    const resSec1Label = document.getElementById('resFracSec1Label');
    const resSec1 = document.getElementById('resFracSec1');
    const resSec2Label = document.getElementById('resFracSec2Label');
    const resSec2 = document.getElementById('resFracSec2');

    const showError = (msg) => {
      valMsg.textContent = msg;
      valMsg.style.display = 'block';
      resLabel.textContent = activeMode.pill;
      resValue.textContent = '—';
      resSub.textContent = msg;
      resFormula.textContent = activeMode.formula;
      resSteps.textContent = 'Fix the highlighted input to compute.';
      resSec1.textContent = '—';
      resSec2.textContent = '—';
    };

    const clearError = () => {
      valMsg.style.display = 'none';
      valMsg.textContent = '';
    };

    const switchPanels = () => {
      panelBinary.style.display = 'none';
      panelSingle.style.display = 'none';
      panelDecimal.style.display = 'none';
      panelMixed.style.display = 'none';

      if (['add', 'sub', 'mul', 'div', 'compare'].includes(activeMode.id)) {
        panelBinary.style.display = 'block';
        opBadge.textContent = activeMode.op;
      } else if (['simplify', 'frac-to-dec', 'improper-to-mixed'].includes(activeMode.id)) {
        panelSingle.style.display = 'block';
      } else if (activeMode.id === 'dec-to-frac') {
        panelDecimal.style.display = 'block';
      } else if (activeMode.id === 'mixed-to-improper') {
        panelMixed.style.display = 'block';
      }
    };

    const recalculate = () => {
      clearError();
      resSec1Label.textContent = 'Mixed / Whole';
      resSec2Label.textContent = 'Decimal Value';

      if (['add', 'sub', 'mul', 'div', 'compare'].includes(activeMode.id)) {
        const pN1 = parseStrictInt(n1El.value);
        const pD1 = parseStrictInt(d1El.value);
        const pN2 = parseStrictInt(n2El.value);
        const pD2 = parseStrictInt(d2El.value);
        if (pN1.empty || pD1.empty || pN2.empty || pD2.empty) {
          return showError('Please enter all numerators and denominators.');
        }
        if (pN1.invalid || pD1.invalid || pN2.invalid || pD2.invalid) {
          return showError('Numerators and denominators must be valid whole integers.');
        }
        const a = pN1.value, b = pD1.value, c = pN2.value, d = pD2.value;
        if (b === 0n || d === 0n) {
          return showError('Denominator cannot be zero.');
        }

        if (activeMode.id === 'compare') {
          const norm1 = normalizeFrac(a, b);
          const norm2 = normalizeFrac(c, d);
          const left = norm1.num * norm2.den;
          const right = norm2.num * norm1.den;
          const f1Str = `${a}/${b}`;
          const f2Str = `${c}/${d}`;
          let cmpText = `${f1Str} is equal to ${f2Str}`;
          let symbol = '=';
          if (left < right) {
            cmpText = `${f1Str} is less than ${f2Str}`;
            symbol = '<';
          } else if (left > right) {
            cmpText = `${f1Str} is greater than ${f2Str}`;
            symbol = '>';
          }
          resLabel.textContent = `Compare ${f1Str} and ${f2Str}`;
          resValue.textContent = `${f1Str} ${symbol} ${f2Str}`;
          resSub.textContent = cmpText;
          resFormula.textContent = activeMode.formula;
          resSteps.textContent = `${norm1.num}×${norm2.den} = ${left} ${symbol} ${norm2.num}×${norm1.den} = ${right}`;
          resSec1Label.textContent = `${f1Str} Decimal`;
          resSec1.textContent = formatDec(norm1.num, norm1.den);
          resSec2Label.textContent = `${f2Str} Decimal`;
          resSec2.textContent = formatDec(norm2.num, norm2.den);
          return;
        }

        if (activeMode.id === 'div' && c === 0n) {
          return showError('Cannot divide by a zero fraction (numerator 2 is 0).');
        }

        let rawNum = 0n, rawDen = 1n, stepText = '';
        if (activeMode.id === 'add') {
          rawNum = a * d + c * b;
          rawDen = b * d;
          stepText = `(${a}×${d} + ${c}×${b}) / (${b}×${d}) = ${rawNum}/${rawDen}`;
        } else if (activeMode.id === 'sub') {
          rawNum = a * d - c * b;
          rawDen = b * d;
          stepText = `(${a}×${d} − ${c}×${b}) / (${b}×${d}) = ${rawNum}/${rawDen}`;
        } else if (activeMode.id === 'mul') {
          rawNum = a * c;
          rawDen = b * d;
          stepText = `(${a}×${c}) / (${b}×${d}) = ${rawNum}/${rawDen}`;
        } else if (activeMode.id === 'div') {
          rawNum = a * d;
          rawDen = b * c;
          stepText = `(${a}×${d}) / (${b}×${c}) = ${rawNum}/${rawDen}`;
        }

        const s = normalizeFrac(rawNum, rawDen);
        const simpStr = formatFracStr(s.num, s.den);
        const mixedStr = formatMixedStr(s.num, s.den);

        if (window.MathEngine && bigAbs(a) <= 1000000n && bigAbs(b) <= 1000000n && bigAbs(c) <= 1000000n && bigAbs(d) <= 1000000n) {
          const opMap = { add: '+', sub: '-', mul: '*', div: '/' };
          MathEngine.calculateFractions({ num1: Number(a), den1: Number(b), num2: Number(c), den2: Number(d), op: opMap[activeMode.id] });
        }

        resLabel.textContent = `${a}/${b} ${activeMode.op} ${c}/${d}`;
        resValue.textContent = simpStr;
        resSub.textContent = s.den === 1n ? `Exact whole number: ${simpStr}` : `Mixed form: ${mixedStr}`;
        resFormula.textContent = activeMode.formula;
        resSteps.textContent = s.gcd > 1n ? `${stepText} → ÷ GCD(${s.gcd}) = ${simpStr}` : `${stepText} (already in lowest terms)`;
        resSec1.textContent = mixedStr;
        resSec2.textContent = formatDec(s.num, s.den);
        return;
      }

      if (['simplify', 'frac-to-dec', 'improper-to-mixed'].includes(activeMode.id)) {
        const pN = parseStrictInt(snEl.value);
        const pD = parseStrictInt(sdEl.value);
        if (pN.empty || pD.empty) return showError('Please enter both numerator and denominator.');
        if (pN.invalid || pD.invalid) return showError('Numerator and denominator must be valid whole integers.');
        const a = pN.value, b = pD.value;
        if (b === 0n) return showError('Denominator cannot be zero.');

        const s = normalizeFrac(a, b);
        const simpStr = formatFracStr(s.num, s.den);
        const mixedStr = formatMixedStr(s.num, s.den);
        const decStr = formatDec(s.num, s.den);

        if (activeMode.id === 'simplify') {
          resLabel.textContent = `Simplify ${a}/${b}`;
          resValue.textContent = simpStr;
          resSub.textContent = s.gcd > 1n ? `Reduced by GCD = ${s.gcd}` : 'Fraction is already in lowest terms';
          resFormula.textContent = activeMode.formula;
          resSteps.textContent = `GCD(|${a}|, |${b}|) = ${s.gcd} → ${simpStr}`;
          resSec1.textContent = mixedStr;
          resSec2.textContent = decStr;
        } else if (activeMode.id === 'frac-to-dec') {
          resLabel.textContent = `${a}/${b} as Decimal`;
          resValue.textContent = decStr;
          resSub.textContent = `Simplified fraction: ${simpStr}`;
          resFormula.textContent = activeMode.formula;
          resSteps.textContent = `${a} ÷ ${b} = ${decStr}`;
          resSec1Label.textContent = 'Simplified';
          resSec1.textContent = simpStr;
          resSec2Label.textContent = 'Mixed Form';
          resSec2.textContent = mixedStr;
        } else {
          resLabel.textContent = `${a}/${b} as Mixed Number`;
          resValue.textContent = mixedStr;
          resSub.textContent = `Simplified improper fraction: ${simpStr}`;
          resFormula.textContent = activeMode.formula;
          const q = s.num / s.den;
          const r = bigAbs(s.num % s.den);
          resSteps.textContent = `${s.num} ÷ ${s.den} = ${q} remainder ${r} → ${mixedStr}`;
          resSec1Label.textContent = 'Improper Form';
          resSec1.textContent = simpStr;
          resSec2.textContent = decStr;
        }
        return;
      }

      if (activeMode.id === 'dec-to-frac') {
        const raw = decEl.value.trim();
        if (raw === '') return showError('Please enter a decimal number.');
        if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(raw)) {
          return showError('Please enter a valid finite decimal (e.g. 0.75 or -1.25).');
        }
        const neg = raw.startsWith('-');
        const clean = raw.replace(/^[+-]/, '');
        const parts = clean.split('.');
        const intPart = parts[0] || '0';
        const fracPart = parts[1] || '';
        const scale = 10n ** BigInt(fracPart.length);
        let rawNum = BigInt(intPart + fracPart);
        if (neg) rawNum = -rawNum;

        const s = normalizeFrac(rawNum, scale);
        const simpStr = formatFracStr(s.num, s.den);
        const mixedStr = formatMixedStr(s.num, s.den);

        resLabel.textContent = `${raw} as Fraction`;
        resValue.textContent = simpStr;
        resSub.textContent = `Mixed form: ${mixedStr}`;
        resFormula.textContent = activeMode.formula;
        resSteps.textContent = `${rawNum}/${scale} ÷ GCD(${s.gcd}) = ${simpStr}`;
        resSec1.textContent = mixedStr;
        resSec2.textContent = raw;
        return;
      }

      if (activeMode.id === 'mixed-to-improper') {
        const pW = parseStrictInt(mwEl.value);
        const pN = parseStrictInt(mnEl.value);
        const pD = parseStrictInt(mdEl.value);
        if (pW.empty || pN.empty || pD.empty) return showError('Please enter whole, numerator, and denominator.');
        if (pW.invalid || pN.invalid || pD.invalid) return showError('All mixed-number parts must be whole integers.');
        const w = pW.value, n = pN.value, d = pD.value;
        if (d === 0n) return showError('Denominator cannot be zero.');
        if (w !== 0n && n < 0n) return showError('Keep the negative sign on the whole number part.');

        const sign = w < 0n ? -1n : 1n;
        const rawNum = w === 0n ? n : sign * (bigAbs(w) * bigAbs(d) + n);
        const rawDen = d < 0n ? -d : d;
        const s = normalizeFrac(rawNum, rawDen);
        const simpStr = formatFracStr(s.num, s.den);

        resLabel.textContent = `${w} ${n}/${d} as Improper Fraction`;
        resValue.textContent = simpStr;
        resSub.textContent = `Decimal equivalent: ${formatDec(s.num, s.den)}`;
        resFormula.textContent = activeMode.formula;
        resSteps.textContent = `${w < 0n ? '−' : ''}(|${w}|×${rawDen} + ${n})/${rawDen} = ${rawNum}/${rawDen} → ${simpStr}`;
        resSec1Label.textContent = 'Unreduced';
        resSec1.textContent = `${rawNum}/${rawDen}`;
        resSec2.textContent = formatDec(s.num, s.den);
      }
    };

    document.querySelectorAll('[data-fracmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-fracmode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const id = btn.getAttribute('data-fracmode');
        activeMode = MODES.find(m => m.id === id) || MODES[0];

        if (activeMode.def.n1 !== undefined) {
          n1El.value = activeMode.def.n1;
          d1El.value = activeMode.def.d1;
          n2El.value = activeMode.def.n2;
          d2El.value = activeMode.def.d2;
        } else if (activeMode.def.sn !== undefined) {
          snEl.value = activeMode.def.sn;
          sdEl.value = activeMode.def.sd;
        } else if (activeMode.def.dec !== undefined) {
          decEl.value = activeMode.def.dec;
        } else if (activeMode.def.mw !== undefined) {
          mwEl.value = activeMode.def.mw;
          mnEl.value = activeMode.def.mn;
          mdEl.value = activeMode.def.md;
        }

        switchPanels();
        recalculate();
      });
    });

    [n1El, d1El, n2El, d2El, snEl, sdEl, decEl, mwEl, mnEl, mdEl].forEach(el => {
      el.addEventListener('input', recalculate);
    });

    document.getElementById('btnCopyFrac').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`${resLabel.textContent}: ${resValue.textContent}`);
      }
      Toast.show('Fraction result copied!');
    });

    document.getElementById('btnSaveFrac').addEventListener('click', () => {
      HistoryManager.add({
        calculatorTitle: 'Fractions Calculator',
        resultText: resValue.textContent,
        inputsSummary: resLabel.textContent
      });
    });

    switchPanels();
    recalculate();
  },

  // 11. Age Calculator Logic (calendar-accurate UTC-date arithmetic, zero DST shift)
  bindAgeCalculator() {
    const dobEl = document.getElementById('ageBirthDate');
    const refEl = document.getElementById('ageRefDate');
    const valMsg = document.getElementById('ageValidationMsg');
    const resLabel = document.getElementById('resAgeLabel');
    const resYears = document.getElementById('resAgeYears');
    const resMonthsDays = document.getElementById('resAgeMonthsDays');
    const resBreakdown = document.getElementById('resAgeBreakdown');
    const resTotalDays = document.getElementById('resAgeTotalDays');
    const resBornDay = document.getElementById('resAgeBornDay');
    const resNextBday = document.getElementById('resAgeNextBday');
    const resMilestones = document.getElementById('resAgeMilestones');

    const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const MS_PER_DAY = 86400000;

    const isLeapYear = (y) => (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);

    const parseStrictIsoDate = (raw, label) => {
      const s = (raw || '').trim();
      if (!s) return { error: `Please enter ${label}.` };
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
      if (!m) return { error: `${label} must be a valid YYYY-MM-DD date.` };
      const y = Number(m[1]);
      const mo = Number(m[2]);
      const d = Number(m[3]);
      if (mo < 1 || mo > 12 || d < 1 || d > 31) return { error: `${label} is not a valid calendar date.` };
      const dt = new Date(Date.UTC(y, mo - 1, d));
      if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) {
        return { error: `${label} is an impossible calendar date.` };
      }
      return { y, mo, d, utcMs: dt.getTime(), dt };
    };

    const formatUtcDate = (dt) => `${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`;

    const resolveBirthdayForYear = (birthMo, birthDay, targetYear) => {
      // Documented convention: Feb 29 birth dates observe non-leap birthdays on March 1
      if (birthMo === 2 && birthDay === 29 && !isLeapYear(targetYear)) {
        return new Date(Date.UTC(targetYear, 2, 1));
      }
      return new Date(Date.UTC(targetYear, birthMo - 1, birthDay));
    };

    const showError = (msg) => {
      valMsg.textContent = msg;
      valMsg.style.display = 'block';
      resLabel.textContent = 'Invalid Date Input';
      resYears.textContent = '—';
      resMonthsDays.textContent = msg;
      resBreakdown.textContent = 'Fix the highlighted date input to calculate exact calendar age.';
      resTotalDays.textContent = '—';
      resBornDay.textContent = '—';
      resNextBday.textContent = '—';
      resMilestones.textContent = '—';
    };

    const recalculate = () => {
      const dob = parseStrictIsoDate(dobEl.value, 'Date of Birth');
      if (dob.error) return showError(dob.error);

      const ref = parseStrictIsoDate(refEl.value, 'Calculate Age As Of date');
      if (ref.error) return showError(ref.error);

      if (ref.utcMs < dob.utcMs) {
        return showError('Calculation date cannot be earlier than Date of Birth.');
      }

      valMsg.style.display = 'none';
      valMsg.textContent = '';

      // 1. Exact calendar age (years, months, days) via clamped-month anchor
      let totalMonths = (ref.y - dob.y) * 12 + (ref.mo - dob.mo);
      const anchorForMonths = (tm) => {
        const y = dob.y + Math.floor((dob.mo - 1 + tm) / 12);
        const mo = ((dob.mo - 1 + tm) % 12) + 1;
        if (dob.mo === 2 && dob.d === 29 && mo === 2 && !isLeapYear(y)) {
          return Date.UTC(y, 2, 1); // March 1 convention for Feb 29 in non-leap years
        }
        const maxD = new Date(Date.UTC(y, mo, 0)).getUTCDate();
        return Date.UTC(y, mo - 1, Math.min(dob.d, maxD));
      };
      let anchorMs = anchorForMonths(totalMonths);
      if (anchorMs > ref.utcMs) {
        totalMonths -= 1;
        anchorMs = anchorForMonths(totalMonths);
      }
      const years = Math.floor(totalMonths / 12);
      const months = totalMonths % 12;
      const days = Math.round((ref.utcMs - anchorMs) / MS_PER_DAY);

      // 2. Total days & weeks lived (exact UTC calendar difference)
      const totalDays = Math.round((ref.utcMs - dob.utcMs) / MS_PER_DAY);
      const totalWeeks = Math.floor(totalDays / 7);
      const remDays = totalDays % 7;
      const totalCompletedMonths = years * 12 + months;

      // 3. Birth weekday
      const bornDay = WEEKDAYS[dob.dt.getUTCDay()];

      // 4. Next birthday
      let nextBdayDt = resolveBirthdayForYear(dob.mo, dob.d, ref.y);
      const isBirthdayToday = nextBdayDt.getTime() === ref.utcMs;
      if (nextBdayDt.getTime() <= ref.utcMs) {
        nextBdayDt = resolveBirthdayForYear(dob.mo, dob.d, ref.y + 1);
      }
      const daysUntilNextBday = Math.round((nextBdayDt.getTime() - ref.utcMs) / MS_PER_DAY);
      const nextBdayWeekday = WEEKDAYS[nextBdayDt.getUTCDay()];

      // 5. Day milestones (1,000, 5,000, 10,000 days)
      const milestoneLines = [1000, 5000, 10000].map(n => {
        const mDate = new Date(dob.utcMs + n * MS_PER_DAY);
        const status = totalDays >= n
          ? `Achieved on ${formatUtcDate(mDate)}`
          : `Upcoming on ${formatUtcDate(mDate)} (in ${(n - totalDays).toLocaleString('en-US')} days)`;
        return `<div><strong>${n.toLocaleString('en-US')} days:</strong> ${status}</div>`;
      }).join('');

      resLabel.textContent = `Exact Age on ${formatUtcDate(ref.dt)}`;
      resYears.textContent = `${years} ${years === 1 ? 'Year' : 'Years'}`;
      resMonthsDays.textContent = `${months} ${months === 1 ? 'month' : 'months'}, ${days} ${days === 1 ? 'day' : 'days'}`;
      resBreakdown.textContent = `${years.toLocaleString('en-US')} completed years (${totalCompletedMonths.toLocaleString('en-US')} completed months) · ${totalWeeks.toLocaleString('en-US')} weeks, ${remDays} ${remDays === 1 ? 'day' : 'days'} · ${totalDays.toLocaleString('en-US')} total days`;
      resTotalDays.textContent = totalDays.toLocaleString('en-US');
      resBornDay.textContent = bornDay;
      resNextBday.textContent = isBirthdayToday
        ? `Happy Birthday today! Next: ${formatUtcDate(nextBdayDt)} (${nextBdayWeekday}, in ${daysUntilNextBday} days)`
        : `${formatUtcDate(nextBdayDt)} (${nextBdayWeekday}) · ${daysUntilNextBday.toLocaleString('en-US')} ${daysUntilNextBday === 1 ? 'day' : 'days'} remaining`;
      resMilestones.innerHTML = milestoneLines;
    };

    dobEl.addEventListener('input', recalculate);
    dobEl.addEventListener('change', recalculate);
    refEl.addEventListener('input', recalculate);
    refEl.addEventListener('change', recalculate);

    document.getElementById('btnCopyAge').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`${resYears.textContent}, ${resMonthsDays.textContent} (${resTotalDays.textContent} days)`);
      }
      Toast.show('Age result copied to clipboard!');
    });

    document.getElementById('btnSaveAge').addEventListener('click', () => {
      HistoryManager.add({
        calculatorTitle: 'Age Calculator',
        resultText: `${resYears.textContent}, ${resMonthsDays.textContent}`,
        inputsSummary: `DOB: ${dobEl.value} | As of: ${refEl.value}`
      });
    });

    recalculate();
  },

  // 12. Discount Calculator Logic (6-in-1 parity across SPA and discount.html)
  bindDiscountCalculator() {
    const curr = this.activeCurrency || '₹';
    const fmtCur = (n) => MathEngine.formatCurrency(Math.max(0, n), curr);
    const fmtPct = (n) => MathEngine.formatPercent(n);

    const MODES = [
      { id: 'disc-amount', pill: 'Discount Amount', formula: 'Discount = Original × (Discount % / 100)', def: { p1: '1000', pct1: '20' } },
      { id: 'final-price', pill: 'Final Price', formula: 'Final Price = Original × (1 − Discount % / 100)', def: { p1: '2500', pct1: '10' } },
      { id: 'disc-percent', pill: 'Discount %', formula: 'Discount % = ((Original − Sale) / Original) × 100%' },
      { id: 'orig-price', pill: 'Original Price', formula: 'Original = Sale Price / (1 − Discount % / 100)' },
      { id: 'successive', pill: 'Successive Discounts', formula: 'Final = Original × (1 − d1/100) × (1 − d2/100)' },
      { id: 'disc-tax', pill: 'Discount + Tax', formula: 'Final = Original × (1 − d/100) × (1 + Tax % / 100)' }
    ];

    let activeMode = MODES[0];
    const panelStandard = document.getElementById('discPanelStandard');
    const panelPct = document.getElementById('discPanelPct');
    const panelOrig = document.getElementById('discPanelOrig');
    const panelSucc = document.getElementById('discPanelSucc');
    const panelTax = document.getElementById('discPanelTax');

    const p1El = document.getElementById('discPrice1');
    const pct1El = document.getElementById('discPct1');
    const origEl = document.getElementById('discOrigPrice');
    const saleEl = document.getElementById('discSalePrice');
    const saleOnlyEl = document.getElementById('discSaleOnly');
    const pctOnlyEl = document.getElementById('discPctOnly');
    const succPriceEl = document.getElementById('discSuccPrice');
    const succ1El = document.getElementById('discSucc1');
    const succ2El = document.getElementById('discSucc2');
    const taxOrigEl = document.getElementById('discTaxOrig');
    const taxPctEl = document.getElementById('discTaxPct');
    const taxRateEl = document.getElementById('discTaxRate');

    const valMsg = document.getElementById('discValidationMsg');
    const resLabel = document.getElementById('resDiscLabel');
    const resPrimary = document.getElementById('resDiscPrimary');
    const resSub = document.getElementById('resDiscSub');
    const resFormula = document.getElementById('resDiscFormula');
    const resSteps = document.getElementById('resDiscSteps');
    const resSec1Label = document.getElementById('resDiscSec1Label');
    const resSec1 = document.getElementById('resDiscSec1');
    const resSec2Label = document.getElementById('resDiscSec2Label');
    const resSec2 = document.getElementById('resDiscSec2');

    const parseNum = (el, label) => {
      const raw = el.value.trim();
      if (raw === '') return { error: `Please enter ${label}.` };
      const val = Number(raw);
      if (!Number.isFinite(val)) return { error: `${label} must be a valid finite number.` };
      return { value: val };
    };

    const showError = (msg) => {
      valMsg.textContent = msg;
      valMsg.style.display = 'block';
      resLabel.textContent = activeMode.pill;
      resPrimary.textContent = '—';
      resSub.textContent = msg;
      resFormula.textContent = activeMode.formula;
      resSteps.textContent = 'Fix the input values to compute.';
      resSec1.textContent = '—';
      resSec2.textContent = '—';
    };

    const clearError = () => {
      valMsg.style.display = 'none';
      valMsg.textContent = '';
    };

    const switchPanels = () => {
      panelStandard.style.display = 'none';
      panelPct.style.display = 'none';
      panelOrig.style.display = 'none';
      panelSucc.style.display = 'none';
      panelTax.style.display = 'none';

      if (activeMode.id === 'disc-amount' || activeMode.id === 'final-price') {
        panelStandard.style.display = 'block';
      } else if (activeMode.id === 'disc-percent') {
        panelPct.style.display = 'block';
      } else if (activeMode.id === 'orig-price') {
        panelOrig.style.display = 'block';
      } else if (activeMode.id === 'successive') {
        panelSucc.style.display = 'block';
      } else if (activeMode.id === 'disc-tax') {
        panelTax.style.display = 'block';
      }
    };

    const recalculate = () => {
      clearError();

      if (activeMode.id === 'disc-amount' || activeMode.id === 'final-price') {
        const p = parseNum(p1El, 'Original Price');
        const d = parseNum(pct1El, 'Discount Percentage');
        if (p.error) return showError(p.error);
        if (d.error) return showError(d.error);
        if (p.value < 0) return showError('Original price cannot be negative.');
        if (d.value < 0 || d.value > 100) return showError('Discount percentage must be between 0% and 100%.');

        const discAmt = (p.value * d.value) / 100;
        const finalPrice = Math.max(0, p.value - discAmt);

        resFormula.textContent = activeMode.formula;
        if (activeMode.id === 'disc-amount') {
          resLabel.textContent = `Discount Amount (${d.value}% off ${fmtCur(p.value)})`;
          resPrimary.textContent = fmtCur(discAmt);
          resSub.textContent = `Final price: ${fmtCur(finalPrice)}`;
          resSteps.textContent = `${fmtCur(p.value)} × ${d.value}% = ${fmtCur(discAmt)} saved; payable ${fmtCur(finalPrice)}.`;
          resSec1Label.textContent = 'Final Price';
          resSec1.textContent = fmtCur(finalPrice);
          resSec2Label.textContent = 'Discount Rate';
          resSec2.textContent = fmtPct(d.value);
        } else {
          resLabel.textContent = `Final Price (${d.value}% off ${fmtCur(p.value)})`;
          resPrimary.textContent = fmtCur(finalPrice);
          resSub.textContent = `Amount saved: ${fmtCur(discAmt)}`;
          resSteps.textContent = `${fmtCur(p.value)} × (1 − ${d.value}/100) = ${fmtCur(finalPrice)} (${fmtCur(discAmt)} saved).`;
          resSec1Label.textContent = 'Amount Saved';
          resSec1.textContent = fmtCur(discAmt);
          resSec2Label.textContent = 'Discount Rate';
          resSec2.textContent = fmtPct(d.value);
        }
        return;
      }

      if (activeMode.id === 'disc-percent') {
        const o = parseNum(origEl, 'Original Price');
        const s = parseNum(saleEl, 'Sale Price');
        if (o.error) return showError(o.error);
        if (s.error) return showError(s.error);
        if (o.value < 0 || s.value < 0) return showError('Original price and sale price cannot be negative.');
        if (o.value === 0) return showError('Division by zero: Original price must be greater than 0.');
        if (s.value > o.value) return showError('Sale price cannot exceed original price when computing a discount.');

        const discAmt = o.value - s.value;
        const discPct = (discAmt / o.value) * 100;

        resLabel.textContent = `Discount on ${fmtCur(o.value)} → ${fmtCur(s.value)}`;
        resPrimary.textContent = fmtPct(discPct);
        resSub.textContent = `Discount amount: ${fmtCur(discAmt)}`;
        resFormula.textContent = activeMode.formula;
        resSteps.textContent = `((${fmtCur(o.value)} − ${fmtCur(s.value)}) / ${fmtCur(o.value)}) × 100% = ${fmtPct(discPct)}.`;
        resSec1Label.textContent = 'Discount Amount';
        resSec1.textContent = fmtCur(discAmt);
        resSec2Label.textContent = 'Payable Ratio';
        resSec2.textContent = fmtPct(100 - discPct);
        return;
      }

      if (activeMode.id === 'orig-price') {
        const s = parseNum(saleOnlyEl, 'Sale Price');
        const d = parseNum(pctOnlyEl, 'Discount Percentage');
        if (s.error) return showError(s.error);
        if (d.error) return showError(d.error);
        if (s.value < 0) return showError('Sale price cannot be negative.');
        if (d.value < 0 || d.value > 100) return showError('Discount percentage must be between 0% and 100%.');
        if (d.value === 100) return showError('Division by zero: Original price cannot be determined from a 100% discount.');

        const orig = s.value / (1 - d.value / 100);
        const saved = Math.max(0, orig - s.value);

        resLabel.textContent = `Original Price before ${d.value}% off`;
        resPrimary.textContent = fmtCur(orig);
        resSub.textContent = `Amount saved: ${fmtCur(saved)}`;
        resFormula.textContent = activeMode.formula;
        resSteps.textContent = `${fmtCur(s.value)} / (1 − ${d.value}/100) = ${fmtCur(orig)} (${fmtCur(saved)} saved).`;
        resSec1Label.textContent = 'Amount Saved';
        resSec1.textContent = fmtCur(saved);
        resSec2Label.textContent = 'Sale Price';
        resSec2.textContent = fmtCur(s.value);
        return;
      }

      if (activeMode.id === 'successive') {
        const p = parseNum(succPriceEl, 'Original Price');
        const d1 = parseNum(succ1El, 'First Discount');
        const d2 = parseNum(succ2El, 'Second Discount');
        if (p.error) return showError(p.error);
        if (d1.error) return showError(d1.error);
        if (d2.error) return showError(d2.error);
        if (p.value < 0) return showError('Original price cannot be negative.');
        if (d1.value < 0 || d1.value > 100 || d2.value < 0 || d2.value > 100) {
          return showError('Both discount percentages must be between 0% and 100%.');
        }

        const after1 = Math.max(0, p.value * (1 - d1.value / 100));
        const after2 = Math.max(0, after1 * (1 - d2.value / 100));
        const totalSaved = Math.max(0, p.value - after2);
        const effPct = (1 - (1 - d1.value / 100) * (1 - d2.value / 100)) * 100;

        resLabel.textContent = `Successive ${d1.value}% + ${d2.value}% off ${fmtCur(p.value)}`;
        resPrimary.textContent = fmtCur(after2);
        resSub.textContent = `Effective discount: ${fmtPct(effPct)} (${fmtCur(totalSaved)} saved)`;
        resFormula.textContent = activeMode.formula;
        resSteps.textContent = `After ${d1.value}%: ${fmtCur(after1)} → After ${d2.value}%: ${fmtCur(after2)} (effective ${fmtPct(effPct)}).`;
        resSec1Label.textContent = 'After 1st Discount';
        resSec1.textContent = fmtCur(after1);
        resSec2Label.textContent = 'Effective Discount';
        resSec2.textContent = fmtPct(effPct);
        return;
      }

      if (activeMode.id === 'disc-tax') {
        const p = parseNum(taxOrigEl, 'Original Price');
        const d = parseNum(taxPctEl, 'Discount Percentage');
        const t = parseNum(taxRateEl, 'Tax Percentage');
        if (p.error) return showError(p.error);
        if (d.error) return showError(d.error);
        if (t.error) return showError(t.error);
        if (p.value < 0) return showError('Original price cannot be negative.');
        if (d.value < 0 || d.value > 100) return showError('Discount percentage must be between 0% and 100%.');
        if (t.value < 0 || t.value > 100) return showError('Tax percentage must be between 0% and 100%.');

        const eng = MathEngine.calculateDiscount({
          originalPrice: p.value,
          discountPercent: d.value,
          couponDollars: 0,
          taxPercent: t.value
        });
        const discountedPrice = Math.max(0, p.value - eng.discountAmt);

        resLabel.textContent = `${d.value}% off ${fmtCur(p.value)} + ${t.value}% tax`;
        resPrimary.textContent = fmtCur(eng.finalPrice);
        resSub.textContent = `Tax applied after discount: ${fmtCur(eng.taxAmt)}`;
        resFormula.textContent = activeMode.formula;
        resSteps.textContent = `Discount: ${fmtCur(eng.discountAmt)} → Discounted: ${fmtCur(discountedPrice)} → +${t.value}% tax (${fmtCur(eng.taxAmt)}) = ${fmtCur(eng.finalPrice)}.`;
        resSec1Label.textContent = 'Discounted Price';
        resSec1.textContent = fmtCur(discountedPrice);
        resSec2Label.textContent = 'Tax Amount';
        resSec2.textContent = fmtCur(eng.taxAmt);
      }
    };

    document.querySelectorAll('[data-discmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-discmode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const id = btn.getAttribute('data-discmode');
        activeMode = MODES.find(m => m.id === id) || MODES[0];
        if (activeMode.def) {
          p1El.value = activeMode.def.p1;
          pct1El.value = activeMode.def.pct1;
        }
        switchPanels();
        recalculate();
      });
    });

    [p1El, pct1El, origEl, saleEl, saleOnlyEl, pctOnlyEl, succPriceEl, succ1El, succ2El, taxOrigEl, taxPctEl, taxRateEl].forEach(el => {
      el.addEventListener('input', recalculate);
    });

    document.getElementById('btnCopyDisc').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`${resLabel.textContent}: ${resPrimary.textContent}`);
      }
      Toast.show('Discount result copied!');
    });

    document.getElementById('btnSaveDisc').addEventListener('click', () => {
      HistoryManager.add({
        calculatorTitle: 'Discount Calculator',
        resultText: resPrimary.textContent,
        inputsSummary: resLabel.textContent
      });
    });

    switchPanels();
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

  // 17. Calorie Calculator Logic (parity across SPA and calorie.html)
  bindCalorieCalculator() {
    const ACTIVITY_LEVELS = {
      '1.2': { factor: 1.2, label: 'Sedentary (little or no exercise)' },
      '1.375': { factor: 1.375, label: 'Lightly active (1–3 days/week)' },
      '1.55': { factor: 1.55, label: 'Moderately active (3–5 days/week)' },
      '1.725': { factor: 1.725, label: 'Very active (6–7 days/week)' },
      '1.9': { factor: 1.9, label: 'Extra active (very hard exercise/physical job)' }
    };
    const GOALS = {
      cut: { delta: -500, label: 'Weight loss (−500 kcal/day)' },
      maintain: { delta: 0, label: 'Maintain weight (TDEE)' },
      bulk: { delta: 300, label: 'Weight gain (+300 kcal/day)' }
    };

    const ageEl = document.getElementById('calAge');
    const genderEl = document.getElementById('calGender');
    const weightEl = document.getElementById('calWeight');
    const heightEl = document.getElementById('calHeight');
    const activityEl = document.getElementById('calActivity');
    const goalEl = document.getElementById('calGoal');

    const valMsg = document.getElementById('calValidationMsg');
    const resGoalLabel = document.getElementById('resCalGoalLabel');
    const resTarget = document.getElementById('resCalTarget');
    const resBmr = document.getElementById('resCalBmr');
    const resFormula = document.getElementById('resCalFormula');
    const resSteps = document.getElementById('resCalSteps');
    const resProt = document.getElementById('resCalProtein');
    const resCarbs = document.getElementById('resCalCarbs');
    const resFat = document.getElementById('resCalFat');

    const fmtWhole = (n) => Math.round(n).toLocaleString('en-US');
    const fmtExact = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const showError = (msg) => {
      valMsg.textContent = msg;
      valMsg.style.display = 'block';
      resGoalLabel.textContent = 'Invalid Input';
      resTarget.textContent = '—';
      resBmr.textContent = msg;
      resFormula.textContent = 'Mifflin-St Jeor: BMR = (10 × weight) + (6.25 × height) − (5 × age) + s';
      resSteps.textContent = 'Fix the highlighted input values to compute BMR, TDEE, and daily targets.';
      resProt.textContent = '—';
      resCarbs.textContent = '—';
      resFat.textContent = '—';
    };

    const recalculate = () => {
      const rawAge = ageEl.value.trim();
      const rawWeight = weightEl.value.trim();
      const rawHeight = heightEl.value.trim();
      const sex = genderEl.value;
      const actCfg = ACTIVITY_LEVELS[activityEl.value];
      const goalCfg = GOALS[goalEl.value];

      if (rawAge === '' || rawWeight === '' || rawHeight === '') {
        return showError('Please enter Age, Weight, and Height.');
      }
      const age = Number(rawAge);
      const weight = Number(rawWeight);
      const height = Number(rawHeight);

      if (!Number.isFinite(age) || !Number.isFinite(weight) || !Number.isFinite(height)) {
        return showError('Age, Weight, and Height must be valid numbers.');
      }
      if (!['male', 'female'].includes(sex)) {
        return showError('Please select a valid biological sex (Male or Female).');
      }
      if (age < 15 || age > 100) {
        return showError('Age must be between 15 and 100 years.');
      }
      if (weight <= 0 || weight > 500) {
        return showError('Weight must be greater than 0 and no more than 500 kg.');
      }
      if (height <= 0 || height > 300) {
        return showError('Height must be greater than 0 and no more than 300 cm.');
      }
      if (!actCfg) {
        return showError('Please select a valid activity level.');
      }
      if (!goalCfg) {
        return showError('Please select a valid calorie goal.');
      }

      valMsg.style.display = 'none';
      valMsg.textContent = '';

      const sexOffset = sex === 'male' ? 5 : -161;
      const bmrExact = (10 * weight) + (6.25 * height) - (5 * age) + sexOffset;
      const tdeeExact = bmrExact * actCfg.factor;
      const targetExact = Math.max(0, tdeeExact + goalCfg.delta);

      // Call shared engine for consistent macro calculation awareness
      if (window.MathEngine && typeof MathEngine.calculateCalorieTdee === 'function') {
        MathEngine.calculateCalorieTdee({
          gender: sex,
          age,
          weightKg: weight,
          heightCm: height,
          activityFactor: actCfg.factor,
          goal: goalEl.value
        });
      }

      const targetRounded = Math.round(targetExact);
      const proteinGrams = Math.round((targetRounded * 0.30) / 4);
      const carbGrams = Math.round((targetRounded * 0.40) / 4);
      const fatGrams = Math.round((targetRounded * 0.30) / 9);

      const adjText = goalCfg.delta === 0
        ? '0 kcal/day adjustment'
        : `${goalCfg.delta > 0 ? '+' : '−'}${Math.abs(goalCfg.delta)} kcal/day adjustment`;

      resGoalLabel.textContent = `${goalCfg.label} · ${actCfg.label}`;
      resTarget.textContent = `${fmtWhole(targetExact)} kcal/day`;
      resBmr.textContent = `BMR: ${fmtWhole(bmrExact)} kcal/day | TDEE: ${fmtWhole(tdeeExact)} kcal/day`;
      resFormula.textContent = `BMR = (10 × ${weight}) + (6.25 × ${height}) − (5 × ${age}) ${sexOffset >= 0 ? '+ 5' : '− 161'}; TDEE = BMR × ${actCfg.factor}`;
      resSteps.textContent = `BMR: ${fmtExact(bmrExact)} kcal/day × ${actCfg.factor} = TDEE ${fmtExact(tdeeExact)} kcal/day → Target: ${fmtExact(targetExact)} kcal/day (${adjText}).`;
      resProt.textContent = `${proteinGrams} g`;
      resCarbs.textContent = `${carbGrams} g`;
      resFat.textContent = `${fatGrams} g`;
    };

    ageEl.addEventListener('input', recalculate);
    genderEl.addEventListener('change', recalculate);
    weightEl.addEventListener('input', recalculate);
    heightEl.addEventListener('input', recalculate);
    activityEl.addEventListener('change', recalculate);
    goalEl.addEventListener('change', recalculate);

    document.getElementById('btnCopyCal').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(`${resGoalLabel.textContent}: ${resTarget.textContent} (${resBmr.textContent})`);
      }
      Toast.show('Calorie target copied!');
    });

    document.getElementById('btnSaveCal').addEventListener('click', () => {
      HistoryManager.add({
        calculatorTitle: 'Calorie & TDEE Calculator',
        resultText: resTarget.textContent,
        inputsSummary: `${weightEl.value}kg, ${heightEl.value}cm | ${goalEl.value}`
      });
    });

    recalculate();
  },

  // 19. Income Tax Calculator Logic (Multi-Year Indian Tax Provisions)
  bindIncomeTaxCalculator() {
      let employmentType = 'salaried';

      const selectFY = document.getElementById('taxFinancialYear');
      const inputGross = document.getElementById('taxGross');
      const sliderGross = document.getElementById('sliderTaxGross');
      const selectAge = document.getElementById('taxAgeGroup');

      const input80C = document.getElementById('tax80C');
      const input80D = document.getElementById('tax80D');
      const input80CCD = document.getElementById('tax80CCD');
      const input24b = document.getElementById('tax24b');
      const inputHRA = document.getElementById('taxHRA');
      const inputOther = document.getElementById('taxOther');
      const inputEmployerNPS = document.getElementById('taxEmployerNPS');

      const recalculate = () => {
        const financialYear = selectFY ? selectFY.value : '2025-26';
        const grossIncome = parseFloat(inputGross.value) || 0;
        const ageGroup = selectAge.value || 'below60';

        const deductions80C = parseFloat(input80C.value) || 0;
        const deductions80D = parseFloat(input80D.value) || 0;
        const deductions80CCD1B = parseFloat(input80CCD.value) || 0;
        const deductions24b = parseFloat(input24b.value) || 0;
        const hraExemption = parseFloat(inputHRA.value) || 0;
        const otherDeductions = parseFloat(inputOther.value) || 0;
        const employerNPS = inputEmployerNPS ? (parseFloat(inputEmployerNPS.value) || 0) : 0;

        const res = MathEngine.calculateIncomeTax({
          financialYear,
          grossIncome,
          employmentType,
          ageGroup,
          deductions80C,
          deductions80D,
          deductions80CCD1B,
          deductions24b,
          hraExemption,
          otherDeductions,
          employerNPS
        });

        // Dynamic Active Schedule Badge Update
        const schedEl = document.getElementById('taxScheduleText');
        if (schedEl) {
          if (financialYear === '2025-26') {
            schedEl.innerHTML = `<strong>Active Tax Schedule:</strong> <strong>FY 2025–26 (AY 2026–27)</strong>. Finance Act, 2025 slabs (₹4L, ₹8L, ₹12L, ₹16L, ₹20L, ₹24L), ₹75,000 standard deduction, and Section 87A rebate up to ₹12,00,000 taxable income (tax-free up to ₹12,75,000 for salaried).`;
          } else if (financialYear === '2024-25') {
            schedEl.innerHTML = `<strong>Active Tax Schedule:</strong> <strong>FY 2024–25 (AY 2025–26)</strong>. Finance (No. 2) Act, 2024 slabs (₹3L, ₹7L, ₹10L, ₹12L, ₹15L), ₹75,000 standard deduction, and Section 87A rebate up to ₹7,00,000 taxable income (tax-free up to ₹7,75,000 for salaried).`;
          } else {
            schedEl.innerHTML = `<strong>Active Tax Schedule:</strong> <strong>Tax Year 2026–27</strong>. Governed by Income-tax Act, 2025 (in force 1 April 2026). Schedule II slabs, Section 19 standard deduction (₹75,000), and Chapter III full rebate up to ₹12,00,000.`;
          }
        }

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
          recTitle.textContent = savings > 0 ? `${res.regimeTitleNew || 'New Tax Regime'} Saves ${MathEngine.formatInr(savings)}!` : 'Both Regimes Result in Equal Tax!';
          recSub.textContent = `Under ${res.regimeTitleNew || 'Section 115BAC'} with ₹${res.newRegime.standardDeduction.toLocaleString('en-IN')} standard deduction (${res.stdDedStatute || 'Sec 16(ia)'}), you pay ${MathEngine.formatInr(res.newRegime.totalTax)} total tax.`;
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
          primLabel.textContent = `Net Tax Payable (${res.regimeTitleNew || 'New Regime'})`;
          primVal.textContent = MathEngine.formatInr(res.newRegime.totalTax);
          const surchText = res.newRegime.surcharge > 0
            ? ` | Surcharge: ${MathEngine.formatInr(res.newRegime.surcharge)}${res.newRegime.marginalReliefSurcharge > 0 ? ' (Marginal Relief applied)' : ''}`
            : '';
          primSub.textContent = `Effective Tax Rate: ${res.newRegime.effectiveRate.toFixed(2)}%${surchText} | 4% Health & Education Cess Included`;
        } else {
          primLabel.textContent = 'Net Tax Payable (Old Tax Regime)';
          primVal.textContent = MathEngine.formatInr(res.oldRegime.totalTax);
          const surchText = res.oldRegime.surcharge > 0
            ? ` | Surcharge: ${MathEngine.formatInr(res.oldRegime.surcharge)}${res.oldRegime.marginalReliefSurcharge > 0 ? ' (Marginal Relief applied)' : ''}`
            : '';
          primSub.textContent = `Effective Tax Rate: ${res.oldRegime.effectiveRate.toFixed(2)}%${surchText} | Total Deductions: ${MathEngine.formatInr(res.oldRegime.totalDeductions)}`;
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
        document.getElementById('resDedNewText').textContent = `Deductions: ${MathEngine.formatInr(res.newRegime.totalDeductions)} (Std: ${MathEngine.formatInr(res.newRegime.standardDeduction)})`;

        document.getElementById('resTaxOldVal').textContent = MathEngine.formatInr(res.oldRegime.totalTax);
        document.getElementById('resTakeHomeOld').textContent = `In-Hand: ${MathEngine.formatInr(res.oldRegime.annualTakeHome)} (${MathEngine.formatInr(res.oldRegime.monthlyTakeHome)}/mo)`;
        document.getElementById('resDedOldText').textContent = `Total Deductions: ${MathEngine.formatInr(res.oldRegime.totalDeductions)}`;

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
              <td>Standard Deduction (${res.stdDedStatute || 'Section 16(ia)'})</td>
              <td>-${MathEngine.formatInr(res.newRegime.standardDeduction)}</td>
              <td>-${MathEngine.formatInr(res.oldRegime.standardDeduction)}</td>
            </tr>
            <tr>
              <td>Section 80C Deductions</td>
              <td><span style="color:var(--slate-400);">Not Allowed</span></td>
              <td>-${MathEngine.formatInr(res.oldRegime.deductions80C)}</td>
            </tr>
            <tr>
              <td>Section 80D Health Insurance</td>
              <td><span style="color:var(--slate-400);">Not Allowed</span></td>
              <td>-${MathEngine.formatInr(res.oldRegime.deductions80D)}</td>
            </tr>
            <tr>
              <td>Section 80CCD(1B) Self NPS</td>
              <td><span style="color:var(--slate-400);">Not Allowed</span></td>
              <td>-${MathEngine.formatInr(res.oldRegime.deductions80CCD1B)}</td>
            </tr>
            <tr>
              <td>Section 24(b) Home Loan Interest</td>
              <td><span style="color:var(--slate-400);">Not Allowed</span></td>
              <td>-${MathEngine.formatInr(res.oldRegime.deductions24b)}</td>
            </tr>
            <tr>
              <td>HRA &amp; Other Exemptions</td>
              <td><span style="color:var(--slate-400);">Not Allowed</span></td>
              <td>-${MathEngine.formatInr(res.oldRegime.hraExemption + res.oldRegime.otherDeductions)}</td>
            </tr>
            <tr>
              <td>Employer NPS (${res.financialYear === '2026-27' ? 'Sec 34/NPS' : 'Sec 80CCD(2)'})</td>
              <td>-${MathEngine.formatInr(res.newRegime.totalDeductions - res.newRegime.standardDeduction)}</td>
              <td><span style="color:var(--slate-400);">Included in other</span></td>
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
              <td>Tax Rebate (${res.rebateStatute || 'Section 87A'})</td>
              <td>-${MathEngine.formatInr(res.newRegime.rebate87A)}</td>
              <td>-${MathEngine.formatInr(res.oldRegime.rebate87A)}</td>
            </tr>
            <tr>
              <td>Surcharge ${res.newRegime.marginalReliefSurcharge > 0 || res.oldRegime.marginalReliefSurcharge > 0 ? '<span style="font-size:0.7rem; color:var(--emerald-600);">(Marginal Relief Applied)</span>' : ''}</td>
              <td>${MathEngine.formatInr(res.newRegime.surcharge)}</td>
              <td>${MathEngine.formatInr(res.oldRegime.surcharge)}</td>
            </tr>
            <tr>
              <td>Health &amp; Education Cess (4%)</td>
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

      // Synced slider and numeric input
      inputGross.addEventListener('input', () => {
        sliderGross.value = Math.min(inputGross.value, 5000000);
        recalculate();
      });
      sliderGross.addEventListener('input', () => {
        inputGross.value = sliderGross.value;
        recalculate();
      });

      if (selectFY) selectFY.addEventListener('change', recalculate);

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
          sliderGross.value = Math.min(val, 5000000);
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
      if (inputEmployerNPS) inputEmployerNPS.addEventListener('input', recalculate);

      // Reset button
      document.getElementById('btnResetTax').addEventListener('click', () => {
        if (selectFY) selectFY.value = '2025-26';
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
        if (inputEmployerNPS) inputEmployerNPS.value = 0;
        document.querySelectorAll('#taxGrossPresets [data-gross]').forEach(b => b.classList.remove('active'));
        document.querySelector('#taxGrossPresets [data-gross="1200000"]').classList.add('active');
        recalculate();
      });

      // Copy Result
      document.getElementById('btnCopyTax').addEventListener('click', () => {
        const fyVal = selectFY ? selectFY.options[selectFY.selectedIndex].text : 'FY 2025-26';
        const taxVal = document.getElementById('resTaxPayable').textContent;
        const inHand = document.getElementById('resTaxMonthlyPay').textContent;
        const annualPay = document.getElementById('resTaxAnnualPay').textContent;
        const taxNew = document.getElementById('resTaxNewVal').textContent;
        const taxOld = document.getElementById('resTaxOldVal').textContent;
        const savings = document.getElementById('resTaxSavings').textContent;
        const rec = document.getElementById('taxRecTitle').textContent;
        const summary = `Indian Income Tax Assessment (Calculate Fast)\n` +
          `--------------------------------------------------\n` +
          `Financial Period: ${fyVal}\n` +
          `Gross Annual Total Income: ${MathEngine.formatInr(parseFloat(inputGross.value) || 0)}\n` +
          `Employment Type: ${employmentType === 'salaried' ? 'Salaried (₹75k Std Ded)' : 'Self-Employed'}\n` +
          `Recommendation: ${rec}\n` +
          `Net Tax Payable: ${taxVal}\n` +
          `Monthly In-Hand Salary: ${inHand}\n` +
          `Annual Take-Home Pay: ${annualPay}\n` +
          `New Regime Tax: ${taxNew}\n` +
          `Old Regime Tax: ${taxOld}\n` +
          `Tax Savings: ${savings}\n` +
          `Calculate online: https://calculate-fast.com/income-tax.html`;
        navigator.clipboard.writeText(summary).then(() => {
          if (window.Toast) Toast.show('Tax calculation summary copied to clipboard!');
        });
      });

      // Save to History
      document.getElementById('btnSaveTax').addEventListener('click', () => {
        const taxVal = document.getElementById('resTaxPayable').textContent;
        const gross = inputGross.value;
        const monthly = document.getElementById('resTaxMonthlyPay').textContent;
        if (window.HistoryManager) {
          HistoryManager.add({
            calculatorTitle: 'Income Tax Calculator (FY 2024-25 & 2025-26)',
            resultText: `Tax: ${taxVal}`,
            inputsSummary: `Gross: ₹${Number(gross).toLocaleString('en-IN')} | In-Hand: ${monthly}`
          });
        }
      });

      // Initial Recalculation Mount
      recalculate();
  },
  bindPensionCalculator() {
      let currentMode = 'combined';

      const elAge = document.getElementById('pensionCurrentAge');
      const elSliderAge = document.getElementById('sliderPensionCurrentAge');
      const elRetireAge = document.getElementById('pensionRetireAge');

      const elSalary = document.getElementById('pensionSalary');
      const elSliderSalary = document.getElementById('sliderPensionSalary');
      const elSalaryHike = document.getElementById('pensionSalaryHike');
      const elEpfBalance = document.getElementById('pensionEpfBalance');
      const elEpfRate = document.getElementById('pensionEpfRate');

      const elEpsSalary = document.getElementById('epsPensionableSalary');
      const elEpsService = document.getElementById('epsPensionService');
      const elSliderEpsService = document.getElementById('sliderEpsPensionService');
      const elEpsAge = document.getElementById('epsPensionAge');

      const elNpsMonthly = document.getElementById('pensionNpsMonthly');
      const elSliderNpsMonthly = document.getElementById('sliderPensionNpsMonthly');
      const elNpsReturn = document.getElementById('pensionNpsReturn');
      const elNpsBalance = document.getElementById('pensionNpsBalance');
      const elAnnuityPct = document.getElementById('pensionAnnuityPct');
      const elAnnuityRate = document.getElementById('pensionAnnuityRate');

      const groupAge = document.getElementById('groupAgeParams');
      const groupEpf = document.getElementById('groupEpfParams');
      const groupEps = document.getElementById('groupEpsParams');
      const groupNps = document.getElementById('groupNpsParams');

      // Mode Switcher Function
      const setMode = (mode) => {
        currentMode = mode;
        document.querySelectorAll('#pensionModeSwitcher button').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-mode') === mode);
        });

        const noticeText = document.getElementById('pensionNoticeText');

        if (mode === 'epf') {
          groupAge.style.display = 'block';
          groupEpf.style.display = 'block';
          groupEps.style.display = 'none';
          groupNps.style.display = 'none';
          document.getElementById('cardPillarEpf').style.display = 'block';
          document.getElementById('cardPillarEps').style.display = 'none';
          document.getElementById('cardPillarNps').style.display = 'none';
          document.getElementById('pensionBreakdownWrap').style.display = 'none';
          document.getElementById('pensionScheduleWrap').style.display = 'block';
          if (noticeText) noticeText.innerHTML = '<strong>EPF Calculator Mode:</strong> Estimates 12% employee + 3.67% employer EPF contribution compounded at declared annual rate (8.25% p.a.). Tax-free upon exit after 5+ years of continuous service (Section 11 read with Schedule II of Income-tax Act, 2025). Annual interest on employee contributions above ₹2.5L is taxable.';
        } else if (mode === 'eps') {
          groupAge.style.display = 'none';
          groupEpf.style.display = 'none';
          groupEps.style.display = 'block';
          groupNps.style.display = 'none';
          document.getElementById('cardPillarEpf').style.display = 'none';
          document.getElementById('cardPillarEps').style.display = 'block';
          document.getElementById('cardPillarNps').style.display = 'none';
          document.getElementById('pensionBreakdownWrap').style.display = 'none';
          document.getElementById('pensionScheduleWrap').style.display = 'none';
          if (noticeText) noticeText.innerHTML = '<strong>EPS-95 Pension Mode:</strong> Statutory monthly pension = (Pensionable Salary × Pensionable Service) / 70. Statutory salary cap: ₹15,000/mo. Requires at least 10 years of EPFO-recognised contributory service and positive wage. Calculations reflect user-entered past/projected service years.';
        } else if (mode === 'nps') {
          groupAge.style.display = 'block';
          groupEpf.style.display = 'none';
          groupEps.style.display = 'none';
          groupNps.style.display = 'block';
          document.getElementById('cardPillarEpf').style.display = 'none';
          document.getElementById('cardPillarEps').style.display = 'none';
          document.getElementById('cardPillarNps').style.display = 'block';
          document.getElementById('pensionBreakdownWrap').style.display = 'block';
          document.getElementById('pensionScheduleWrap').style.display = 'none';
          if (noticeText) noticeText.innerHTML = '<strong>NPS Calculator Mode:</strong> Market-linked defined-contribution growth. Default 40% annuity represents the standard planning baseline. Actual mandatory annuity and lump-sum permissions depend on subscriber sector and corpus under PFRDA exit regulations (consolidated through July 2026 amendments), while statutory tax exemption on lump-sum withdrawal is capped at 60% of accumulated wealth under Section 11 read with Schedule II of the Income-tax Act, 2025.';
        } else {
          // Combined Mode
          groupAge.style.display = 'block';
          groupEpf.style.display = 'block';
          groupEps.style.display = 'none';
          groupNps.style.display = 'block';
          document.getElementById('cardPillarEpf').style.display = 'block';
          document.getElementById('cardPillarEps').style.display = 'block';
          document.getElementById('cardPillarNps').style.display = 'block';
          document.getElementById('pensionBreakdownWrap').style.display = 'block';
          document.getElementById('pensionScheduleWrap').style.display = 'block';
          if (noticeText) noticeText.innerHTML = '<strong>Comprehensive Retirement Mode:</strong> Synthesizes EPF accumulation, EPS-95 statutory pension, and NPS market-linked annuity. Assumes continuous eligible EPS membership and qualifying service from current age until superannuation age 58 (future contributory service only; does not include past unlinked EPFO service records; contributions cease at age 58 while EPF & NPS continue to selected retirement age).';
        }
        recalculate();
      };

      // Recalculation Engine Call & DOM Rendering
      const recalculate = () => {
        const curAge = Math.max(18, Math.min(65, parseFloat(elAge.value) || 28));
        const retAge = Math.max(curAge + 1, Math.min(75, parseFloat(elRetireAge.value) || 58));
        const basicSal = Math.max(0, parseFloat(elSalary.value) || 50000);
        const salHike = Math.max(0, parseFloat(elSalaryHike.value) || 7.0);
        const epfBal = Math.max(0, parseFloat(elEpfBalance.value) || 0);
        const epfRate = Math.max(0, parseFloat(elEpfRate.value) || 8.25);

        const epsSal = Math.max(0, parseFloat(elEpsSalary ? elEpsSalary.value : 15000) || 15000);
        const epsSvc = Math.max(0, parseFloat(elEpsService ? elEpsService.value : 25) || 25);
        const epsCommenceAge = Math.max(50, Math.min(60, parseFloat(elEpsAge ? elEpsAge.value : 58) || 58));

        const npsMonthly = Math.max(0, parseFloat(elNpsMonthly.value) || 0);
        const npsRetRate = Math.max(0, parseFloat(elNpsReturn.value) || 10.0);
        const npsBal = Math.max(0, parseFloat(elNpsBalance.value) || 0);
        const rawAnnuity = parseFloat(elAnnuityPct.value);
        const annuityPct = isNaN(rawAnnuity) ? 40 : Math.max(0, Math.min(100, rawAnnuity));
        const annuityRate = Math.max(0, parseFloat(elAnnuityRate.value) || 6.5);

        // Update live text labels
        document.getElementById('valPensionCurrentAge').textContent = `${curAge} Years`;
        document.getElementById('valPensionSalary').textContent = `${MathEngine.formatInr(basicSal)} / mo`;
        document.getElementById('valPensionSalaryHike').textContent = `${salHike.toFixed(1)}%`;
        document.getElementById('valPensionEpfBalance').textContent = MathEngine.formatInr(epfBal);
        document.getElementById('valPensionEpfRate').textContent = `${epfRate.toFixed(2)}%`;

        if (document.getElementById('valEpsSalary')) {
          document.getElementById('valEpsSalary').textContent = `${MathEngine.formatInr(epsSal)} / mo`;
        }
        if (document.getElementById('valEpsService')) {
          document.getElementById('valEpsService').textContent = `${epsSvc} Years`;
        }

        document.getElementById('valPensionNpsMonthly').textContent = `${MathEngine.formatInr(npsMonthly)} / mo`;
        document.getElementById('valPensionNpsReturn').textContent = `${npsRetRate.toFixed(1)}%`;
        document.getElementById('valPensionNpsBalance').textContent = MathEngine.formatInr(npsBal);
        document.getElementById('valPensionAnnuityPct').textContent = `${annuityPct}%`;
        document.getElementById('valPensionAnnuityRate').textContent = `${annuityRate.toFixed(1)}%`;

        // Execute verified pension calculation engine
        const res = MathEngine.calculatePension({
          currentAge: curAge,
          retirementAge: retAge,
          monthlyBasicSalary: basicSal,
          annualSalaryHike: salHike,
          epfInterestRate: epfRate,
          existingEpfBalance: epfBal,
          monthlyNpsContribution: npsMonthly,
          npsExpectedReturn: npsRetRate,
          existingNpsBalance: npsBal,
          npsAnnuityPercent: annuityPct,
          annuityReturnRate: annuityRate
        });

        // Dedicated EPS Calculation when in EPS standalone mode
        let effectiveEpsMonthly = res.eps.monthlyPension;
        let effectiveEpsService = res.eps.pensionableService;
        let isEpsEligible = res.eps.eligible;

        if (currentMode === 'eps') {
          const eligibleYears = Math.min(epsSvc, 35);
          const bonus = (eligibleYears >= 20 && epsCommenceAge >= 58) ? 2 : 0;
          effectiveEpsService = Math.min(35, eligibleYears + bonus);
          isEpsEligible = eligibleYears >= 10 && epsSal > 0;

          if (isEpsEligible) {
            let basePension = (epsSal * effectiveEpsService) / 70;
            // Early pension reduction: 3% per year before 58 (EPS-95 Para 12(7))
            if (epsCommenceAge < 58) {
              const yearsEarly = 58 - epsCommenceAge;
              basePension = basePension * (1 - (yearsEarly * 0.03));
            } else if (epsCommenceAge > 58) {
              // Deferred pension addition: 4% per year after 58 up to 60 (EPS-95 Para 12(7A))
              const yearsDeferred = epsCommenceAge - 58;
              basePension = basePension * (1 + (yearsDeferred * 0.04));
            }
            effectiveEpsMonthly = Math.max(1000, Math.round(basePension));
          } else {
            effectiveEpsMonthly = 0;
          }
        }

        // Render Primary Box and Secondary Metrics based on Mode
        const lblPrimary = document.getElementById('pensionResultLabel');
        const valPrimary = document.getElementById('resPensionMonthlyTotal');
        const subPrimary = document.getElementById('resPensionSub');

        const elLblCorpus = document.getElementById('lblMetricCorpus');
        const elLblLump = document.getElementById('lblMetricLumpSum');
        const elLblYears = document.getElementById('lblMetricYears');
        const elLblGrowth = document.getElementById('lblMetricGrowth');

        if (currentMode === 'epf') {
          lblPrimary.textContent = `Projected EPF Maturity Corpus at Age ${res.summary.retirementAge}`;
          valPrimary.textContent = MathEngine.formatInr(res.epf.finalBalance);
          subPrimary.textContent = `Eligible for 100% tax exemption under Section 11 / Schedule II after 5+ years continuous service. Total Interest: ${MathEngine.formatInr(res.epf.totalInterestEarned)}`;

          if (elLblCorpus) elLblCorpus.innerHTML = '<span class="metric-dot blue"></span>EPF Maturity Corpus';
          if (elLblLump) elLblLump.innerHTML = '<span class="metric-dot emerald"></span>Projected Lump Sum Cash*';
          if (elLblYears) elLblYears.innerHTML = '<span class="metric-dot amber"></span>Years to Retirement';
          if (elLblGrowth) elLblGrowth.innerHTML = '<span class="metric-dot indigo"></span>Total EPF Interest';

          document.getElementById('resTotalCorpus').textContent = MathEngine.formatInr(res.epf.finalBalance);
          document.getElementById('resTotalLumpSum').textContent = MathEngine.formatInr(res.epf.finalBalance);
          document.getElementById('resYearsToRetire').textContent = `${res.summary.yearsToRetire} Years`;
          document.getElementById('resTotalGrowth').textContent = MathEngine.formatInr(res.epf.totalInterestEarned);
        } else if (currentMode === 'eps') {
          lblPrimary.textContent = `Estimated Monthly EPS-95 Pension at Age ${epsCommenceAge}`;
          valPrimary.textContent = `${MathEngine.formatInr(effectiveEpsMonthly)} / mo`;
          const bonusLabel = (effectiveEpsService > epsSvc) ? ` (${epsSvc} contributory + 2-yr bonus)` : ` (${epsSvc} contributory)`;
          subPrimary.textContent = isEpsEligible
            ? `Guaranteed EPFO pension for life. Based on ${effectiveEpsService} pensionable service years${bonusLabel} & ₹${epsSal.toLocaleString('en-IN')} wage base (uses 35-yr calculator modelling benchmark; not an express statutory ceiling).`
            : (epsSal === 0
                ? `Projected pension is ₹0 based on ₹0 wage input. Determination of historical EPS-95 entitlement requires past wage and contribution records from EPFO.`
                : `Statutory minimum 10 years contributory service and positive wage required for monthly EPS-95 pension.`);

          if (elLblCorpus) elLblCorpus.innerHTML = '<span class="metric-dot blue"></span>Annual Pension Payout';
          if (elLblLump) elLblLump.innerHTML = '<span class="metric-dot emerald"></span>Pension Benefit Type';
          if (elLblYears) elLblYears.innerHTML = '<span class="metric-dot amber"></span>Pensionable Service';
          if (elLblGrowth) elLblGrowth.innerHTML = '<span class="metric-dot indigo"></span>Pensionable Wage Base';

          document.getElementById('resTotalCorpus').textContent = `${MathEngine.formatInr(effectiveEpsMonthly * 12)} / yr`;
          document.getElementById('resTotalLumpSum').textContent = isEpsEligible ? 'Lifelong Pension' : 'Withdrawal Benefit';
          document.getElementById('resYearsToRetire').textContent = `${effectiveEpsService} Yrs Pensionable`;
          document.getElementById('resTotalGrowth').textContent = `₹${epsSal.toLocaleString('en-IN')} / mo`;
        } else if (currentMode === 'nps') {
          lblPrimary.textContent = `Projected NPS Retirement Corpus at Age ${res.summary.retirementAge}`;
          valPrimary.textContent = MathEngine.formatInr(res.nps.totalCorpus);
          subPrimary.textContent = `Projected Lump Sum: ${MathEngine.formatInr(res.nps.lumpSumAmount)} (${res.nps.lumpSumPercent}%) + Monthly Annuity Pension: ${MathEngine.formatInr(res.nps.monthlyPension)}/mo (${res.nps.annuityPercent}%)*`;

          if (elLblCorpus) elLblCorpus.innerHTML = '<span class="metric-dot blue"></span>Total NPS Corpus';
          if (elLblLump) elLblLump.innerHTML = '<span class="metric-dot emerald"></span>Projected Lump Sum Cash*';
          if (elLblYears) elLblYears.innerHTML = '<span class="metric-dot amber"></span>Years to Retirement';
          if (elLblGrowth) elLblGrowth.innerHTML = '<span class="metric-dot indigo"></span>Total NPS Returns';

          document.getElementById('resTotalCorpus').textContent = MathEngine.formatInr(res.nps.totalCorpus);
          document.getElementById('resTotalLumpSum').textContent = MathEngine.formatInr(res.nps.lumpSumAmount);
          document.getElementById('resYearsToRetire').textContent = `${res.summary.yearsToRetire} Years`;
          document.getElementById('resTotalGrowth').textContent = MathEngine.formatInr(res.nps.wealthGain);
        } else {
          // Combined Mode
          lblPrimary.textContent = `Total Monthly Pension at Age ${res.summary.retirementAge}`;
          valPrimary.textContent = `${MathEngine.formatInr(res.summary.totalMonthlyPension)} / mo`;
          subPrimary.textContent = `Combined from EPS-95 Govt Pension (${MathEngine.formatInr(res.eps.monthlyPension)}/mo; assumes continuous qualifying service up to age 58) & NPS Life Annuity (${MathEngine.formatInr(res.nps.monthlyPension)}/mo)`;

          if (elLblCorpus) elLblCorpus.innerHTML = '<span class="metric-dot blue"></span>Total Accumulated Wealth';
          if (elLblLump) elLblLump.innerHTML = '<span class="metric-dot emerald"></span>Projected Lump Sum Cash*';
          if (elLblYears) elLblYears.innerHTML = '<span class="metric-dot amber"></span>Years to Retirement';
          if (elLblGrowth) elLblGrowth.innerHTML = '<span class="metric-dot indigo"></span>Total Interest & Growth';

          document.getElementById('resTotalCorpus').textContent = MathEngine.formatInr(res.epf.finalBalance + res.nps.totalCorpus);
          document.getElementById('resTotalLumpSum').textContent = MathEngine.formatInr(res.epf.finalBalance + res.nps.lumpSumAmount);
          document.getElementById('resYearsToRetire').textContent = `${res.summary.yearsToRetire} Years`;
          document.getElementById('resTotalGrowth').textContent = MathEngine.formatInr(res.epf.totalInterestEarned + res.nps.wealthGain);
        }

        // Update Pillar Cards
        document.getElementById('resEpfMaturity').textContent = MathEngine.formatInr(res.epf.finalBalance);
        document.getElementById('resEpfDesc').textContent = `Eligible for 100% tax-free withdrawal under Sec 11 / Sched II after 5+ yrs service. Compounded @ ${res.epf.currentInterestRate}% p.a. Total interest: ${MathEngine.formatInr(res.epf.totalInterestEarned)}.`;

        const epsSalaryDisplay = currentMode === 'eps' ? epsSal : res.eps.pensionableSalary;
        document.getElementById('resEpsMonthly').textContent = `${MathEngine.formatInr(effectiveEpsMonthly)} / mo`;
        const bonusDesc = (effectiveEpsService > (currentMode === 'eps' ? epsSvc : res.summary.yearsToRetire)) ? ` (incl. 2-yr bonus)` : ``;
        document.getElementById('resEpsDesc').textContent = isEpsEligible
          ? (currentMode === 'eps'
              ? `Guaranteed EPFO pension for life. Based on ${effectiveEpsService} pensionable service yrs${bonusDesc} & ₹${epsSalaryDisplay.toLocaleString('en-IN')} wage base (uses 35-yr calculator modelling benchmark; not an express statutory ceiling).`
              : `Guaranteed EPFO pension for life. Assumes continuous eligible EPS membership of ${effectiveEpsService} pensionable yrs${bonusDesc} up to age 58 & ₹${epsSalaryDisplay.toLocaleString('en-IN')} wage base (uses 35-yr calculator modelling benchmark; not an express statutory ceiling). Actual entitlement depends on EPFO records.`)
          : (epsSalaryDisplay === 0
              ? `Projected pension is ₹0 based on ₹0 wage input. Determination of historical EPS-95 entitlement requires past wage and contribution records from EPFO.`
              : `Statutory minimum 10 years contributory service and positive salary required for monthly EPS-95 pension.`);

        document.getElementById('resNpsMonthly').textContent = `${MathEngine.formatInr(res.nps.monthlyPension)} / mo`;
        document.getElementById('resNpsDesc').textContent = `From ${res.nps.annuityPercent}% annuity capital (${MathEngine.formatInr(res.nps.annuityAmount)}). Plus ${MathEngine.formatInr(res.nps.lumpSumAmount)} lump sum (${res.nps.lumpSumPercent}%, tax-exempt up to 60%).`;

        // Stacked Bar Allocation
        const totalWealth = res.epf.finalBalance + res.nps.totalCorpus;
        const lumpSumVal = res.epf.finalBalance + res.nps.lumpSumAmount;
        const annuityVal = res.nps.annuityAmount;

        const lumpPct = totalWealth > 0 ? Math.round((lumpSumVal / totalWealth) * 100) : 75;
        const annPct = Math.max(0, 100 - lumpPct);

        const barLump = document.getElementById('barPensionLumpSum');
        const barAnn = document.getElementById('barPensionAnnuity');
        if (barLump && barAnn) {
          barLump.style.width = `${lumpPct}%`;
          barAnn.style.width = `${annPct}%`;
          document.getElementById('pensionRatioText').textContent = `Lump Sum: ${lumpPct}% | Annuity Capital: ${annPct}%`;
        }

        // EPF Schedule Milestone Table
        const schedBody = document.getElementById('epfScheduleTableBody');
        if (schedBody && res.epf.schedule) {
          const schedule = res.epf.schedule;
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

      // 5. Bind User Input Event Listeners
      // Mode Switcher Buttons
      document.querySelectorAll('#pensionModeSwitcher button[data-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          setMode(btn.getAttribute('data-mode'));
        });
      });

      // Age Sync
      elAge.addEventListener('input', () => {
        elSliderAge.value = elAge.value;
        recalculate();
      });
      elSliderAge.addEventListener('input', () => {
        elAge.value = elSliderAge.value;
        recalculate();
      });

      // Retirement Age Pills
      document.querySelectorAll('#pensionRetireAgePills [data-retire]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#pensionRetireAgePills [data-retire]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          elRetireAge.value = btn.getAttribute('data-retire');
          recalculate();
        });
      });

      // Salary Sync & Presets
      elSalary.addEventListener('input', () => {
        elSliderSalary.value = elSalary.value;
        recalculate();
      });
      elSliderSalary.addEventListener('input', () => {
        elSalary.value = elSliderSalary.value;
        recalculate();
      });
      document.querySelectorAll('#pensionSalaryPresets [data-sal]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#pensionSalaryPresets [data-sal]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          elSalary.value = btn.getAttribute('data-sal');
          elSliderSalary.value = btn.getAttribute('data-sal');
          recalculate();
        });
      });

      // Salary Hike Presets
      elSalaryHike.addEventListener('input', recalculate);
      document.querySelectorAll('#pensionHikePresets [data-hike]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#pensionHikePresets [data-hike]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          elSalaryHike.value = btn.getAttribute('data-hike');
          recalculate();
        });
      });

      // EPF Balance & Rate
      elEpfBalance.addEventListener('input', recalculate);
      elEpfRate.addEventListener('input', recalculate);
      document.querySelectorAll('#pensionEpfRatePresets [data-rate]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#pensionEpfRatePresets [data-rate]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          elEpfRate.value = btn.getAttribute('data-rate');
          recalculate();
        });
      });

      // EPS Specific Inputs
      if (elEpsSalary) elEpsSalary.addEventListener('input', recalculate);
      document.querySelectorAll('#epsSalaryPresets [data-epssal]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#epsSalaryPresets [data-epssal]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (elEpsSalary) elEpsSalary.value = btn.getAttribute('data-epssal');
          recalculate();
        });
      });

      if (elEpsService) {
        elEpsService.addEventListener('input', () => {
          if (elSliderEpsService) elSliderEpsService.value = elEpsService.value;
          recalculate();
        });
      }
      if (elSliderEpsService) {
        elSliderEpsService.addEventListener('input', () => {
          if (elEpsService) elEpsService.value = elSliderEpsService.value;
          recalculate();
        });
      }

      document.querySelectorAll('#epsPensionAgePills [data-epsage]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#epsPensionAgePills [data-epsage]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          if (elEpsAge) elEpsAge.value = btn.getAttribute('data-epsage');
          recalculate();
        });
      });

      // NPS Sync & Presets
      elNpsMonthly.addEventListener('input', () => {
        elSliderNpsMonthly.value = elNpsMonthly.value;
        recalculate();
      });
      elSliderNpsMonthly.addEventListener('input', () => {
        elNpsMonthly.value = elSliderNpsMonthly.value;
        recalculate();
      });
      document.querySelectorAll('#pensionNpsPresets [data-nps]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#pensionNpsPresets [data-nps]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          elNpsMonthly.value = btn.getAttribute('data-nps');
          elSliderNpsMonthly.value = btn.getAttribute('data-nps');
          recalculate();
        });
      });

      elNpsReturn.addEventListener('input', recalculate);
      document.querySelectorAll('#pensionNpsReturnPresets [data-return]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#pensionNpsReturnPresets [data-return]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          elNpsReturn.value = btn.getAttribute('data-return');
          recalculate();
        });
      });

      elNpsBalance.addEventListener('input', recalculate);

      elAnnuityPct.addEventListener('input', recalculate);
      document.querySelectorAll('#pensionAnnuityPresets [data-annuity]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('#pensionAnnuityPresets [data-annuity]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          elAnnuityPct.value = btn.getAttribute('data-annuity');
          recalculate();
        });
      });

      elAnnuityRate.addEventListener('input', recalculate);

      // Reset Button
      const btnReset = document.getElementById('btnResetPension');
      if (btnReset) {
        btnReset.addEventListener('click', () => {
          elAge.value = 28;
          elSliderAge.value = 28;
          elRetireAge.value = 58;
          elSalary.value = 50000;
          elSliderSalary.value = 50000;
          elSalaryHike.value = 7.0;
          elEpfBalance.value = 200000;
          elEpfRate.value = 8.25;

          if (elEpsSalary) elEpsSalary.value = 15000;
          if (elEpsService) elEpsService.value = 25;
          if (elSliderEpsService) elSliderEpsService.value = 25;
          if (elEpsAge) elEpsAge.value = 58;

          elNpsMonthly.value = 5000;
          elSliderNpsMonthly.value = 5000;
          elNpsReturn.value = 10.0;
          elNpsBalance.value = 50000;
          elAnnuityPct.value = 40;
          elAnnuityRate.value = 6.5;

          document.querySelectorAll('#pensionAnnuityPresets [data-annuity]').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-annuity') === '40');
          });

          setMode('combined');
        });
      }

      // Calculate Button
      const btnCalc = document.getElementById('btnCalcPension');
      if (btnCalc) {
        btnCalc.addEventListener('click', () => {
          recalculate();
          if (window.Toast) {
            window.Toast.show('Pension & retirement wealth recalculated successfully.', 'success');
          }
        });
      }

      // Save to History Button
      const btnSave = document.getElementById('btnSavePension');
      if (btnSave) {
        btnSave.addEventListener('click', () => {
          if (typeof HistoryManager !== 'undefined') {
            const primaryVal = document.getElementById('resPensionMonthlyTotal').textContent;
            const corpusVal = document.getElementById('resTotalCorpus').textContent;
            HistoryManager.add({
              calculatorSlug: 'pension',
              calculatorTitle: 'Indian Pension & Retirement Planner',
              inputsSummary: `Age ${elAge.value} to ${elRetireAge.value} | Salary: ${MathEngine.formatInr(parseFloat(elSalary.value) || 0)}/mo | EPF + NPS`,
              resultText: `Pension: ${primaryVal} (Corpus: ${corpusVal})`,
              timestamp: Date.now()
            });
            if (window.Toast) {
              window.Toast.show('Pension calculation saved to history.', 'success');
            }
          }
        });
      }

      // Copy Pension Plan Button
      const btnCopy = document.getElementById('btnCopyPension');
      if (btnCopy) {
        btnCopy.addEventListener('click', () => {
          const primaryVal = document.getElementById('resPensionMonthlyTotal').textContent;
          const corpusVal = document.getElementById('resTotalCorpus').textContent;
          const lumpVal = document.getElementById('resTotalLumpSum').textContent;
          const epfVal = document.getElementById('resEpfMaturity').textContent;
          const epsVal = document.getElementById('resEpsMonthly').textContent;
          const npsVal = document.getElementById('resNpsMonthly').textContent;

          let modeTitle = 'Comprehensive Retirement Plan (EPF + EPS + NPS)';
          if (currentMode === 'epf') modeTitle = 'EPF Accumulation Plan';
          else if (currentMode === 'eps') modeTitle = 'EPS-95 Statutory Pension Plan';
          else if (currentMode === 'nps') modeTitle = 'NPS Retirement & Annuity Plan';

          let planSummary = `Indian Pension & Retirement Plan — ${modeTitle}\n` +
            `Source: Calculate Fast (https://calculate-fast.com/pension.html)\n` +
            `--------------------------------------------------\n`;

          if (currentMode === 'eps') {
            const bonusStr = (effectiveEpsService > epsSvc) ? ` (${epsSvc} contributory + 2-yr bonus)` : ` (${epsSvc} contributory)`;
            planSummary += `Pensionable Wage Base: ₹${epsSal.toLocaleString('en-IN')}/mo\n` +
              `Pensionable Service: ${effectiveEpsService} Years${bonusStr} (35-yr modelling benchmark applies)\n` +
              `Estimated Monthly EPS-95 Pension: ${primaryVal}\n` +
              `Annual Pension Payout: ${corpusVal}\n` +
              `Benefit Category: ${lumpVal}\n`;
          } else {
            planSummary += `Current Age: ${elAge.value} Yrs | Retirement Age: ${elRetireAge.value} Yrs\n` +
              `Monthly Basic Salary: ${MathEngine.formatInr(parseFloat(elSalary.value) || 0)}\n` +
              `Primary Projection: ${primaryVal}\n` +
              `Total Retirement Corpus: ${corpusVal}\n` +
              `Projected Lump Sum Cash: ${lumpVal} (Tax exemption rules apply)\n`;

            if (currentMode === 'combined') {
              planSummary += `Pillar 1 (EPF Maturity): ${epfVal}\n` +
                `Pillar 2 (EPS-95 Monthly Pension): ${epsVal} (Assumes continuous service up to age 58; future projection only)\n` +
                `Pillar 3 (NPS Monthly Annuity): ${npsVal}\n`;
            } else if (currentMode === 'epf') {
              planSummary += `EPF Maturity Balance: ${epfVal}\n` +
                `Tax Note: Subject to 5+ years continuous service under Sec 11 / Sched II.\n`;
            } else if (currentMode === 'nps') {
              planSummary += `NPS Monthly Annuity: ${npsVal}\n` +
                `Tax Note: Lump sum tax-exempt up to 60% under Sec 11 / Sched II (PFRDA withdrawal does not expand statutory tax exemption).\n`;
            }
          }

          planSummary += `--------------------------------------------------\n` +
            `*Disclaimer: Calculations are illustrative mathematical projections and do not constitute statutory or financial advice.`;

          navigator.clipboard.writeText(planSummary).then(() => {
            if (window.Toast) {
              window.Toast.show('Retirement plan copied to clipboard.', 'success');
            }
          }).catch(() => {
            if (window.Toast) {
              window.Toast.show('Failed to copy. Please copy manually.', 'warning');
            }
          });
        });
      }

      // 6. Parse URL Query Parameters on Initial Load
      const params = new URLSearchParams(window.location.search);
      const pType = params.get('type') || params.get('mode');
      const pAge = parseInt(params.get('age') || params.get('currentAge'), 10);
      const pRetire = parseInt(params.get('retire') || params.get('retirement') || params.get('retirementAge'), 10);
      const pSalary = parseFloat(params.get('salary') || params.get('basic'));
      const pHike = parseFloat(params.get('hike') || params.get('growth'));
      const pEpfBal = parseFloat(params.get('balance') || params.get('epfBalance'));
      const pEpfRate = parseFloat(params.get('rate') || params.get('epfRate'));
      const pEpsSal = parseFloat(params.get('epsSalary') || params.get('epsSal'));
      const pEpsSvc = parseInt(params.get('service') || params.get('epsService'), 10);
      const pEpsAge = parseInt(params.get('epsAge') || params.get('commenceAge'), 10);
      const pNpsMonthly = parseFloat(params.get('nps') || params.get('npsMonthly'));
      const pNpsReturn = parseFloat(params.get('npsReturn') || params.get('return'));
      const pAnnuity = parseFloat(params.get('annuity') || params.get('annuityPct'));

      if (!isNaN(pAge) && pAge >= 18 && pAge <= 65) {
        elAge.value = pAge;
        elSliderAge.value = pAge;
        elAge.setAttribute('value', String(pAge));
      }
      if (!isNaN(pRetire) && pRetire >= 45 && pRetire <= 75) {
        elRetireAge.value = pRetire;
        elRetireAge.setAttribute('value', String(pRetire));
      }
      if (!isNaN(pSalary) && pSalary >= 5000 && pSalary <= 1000000) {
        elSalary.value = pSalary;
        elSliderSalary.value = Math.min(pSalary, 250000);
        elSalary.setAttribute('value', String(pSalary));
      }
      if (!isNaN(pHike) && pHike >= 0 && pHike <= 20) {
        elSalaryHike.value = pHike;
        elSalaryHike.setAttribute('value', String(pHike));
      }
      if (!isNaN(pEpfBal) && pEpfBal >= 0 && pEpfBal <= 50000000) {
        elEpfBalance.value = pEpfBal;
        elEpfBalance.setAttribute('value', String(pEpfBal));
      }
      if (!isNaN(pEpfRate) && pEpfRate >= 6.0 && pEpfRate <= 10.0) {
        elEpfRate.value = pEpfRate;
        elEpfRate.setAttribute('value', String(pEpfRate));
      }
      if (!isNaN(pEpsSal) && pEpsSal >= 5000 && pEpsSal <= 150000 && elEpsSalary) {
        elEpsSalary.value = pEpsSal;
        elEpsSalary.setAttribute('value', String(pEpsSal));
      }
      if (!isNaN(pEpsSvc) && pEpsSvc >= 0 && pEpsSvc <= 40 && elEpsService) {
        elEpsService.value = pEpsSvc;
        if (elSliderEpsService) elSliderEpsService.value = Math.min(pEpsSvc, 35);
        elEpsService.setAttribute('value', String(pEpsSvc));
      }
      if (!isNaN(pEpsAge) && [50, 55, 58, 60].includes(pEpsAge) && elEpsAge) {
        elEpsAge.value = pEpsAge;
        document.querySelectorAll('#epsPensionAgePills [data-epsage]').forEach(b => {
          b.classList.toggle('active', parseInt(b.getAttribute('data-epsage'), 10) === pEpsAge);
        });
      }
      if (!isNaN(pNpsMonthly) && pNpsMonthly >= 0 && pNpsMonthly <= 500000) {
        elNpsMonthly.value = pNpsMonthly;
        elSliderNpsMonthly.value = Math.min(pNpsMonthly, 30000);
        elNpsMonthly.setAttribute('value', String(pNpsMonthly));
      }
      if (!isNaN(pNpsReturn) && pNpsReturn >= 5.0 && pNpsReturn <= 16.0) {
        elNpsReturn.value = pNpsReturn;
        elNpsReturn.setAttribute('value', String(pNpsReturn));
      }
      if (!isNaN(pAnnuity) && pAnnuity >= 0 && pAnnuity <= 100) {
        elAnnuityPct.value = pAnnuity;
        elAnnuityPct.setAttribute('value', String(pAnnuity));
      }

      // 7. Initial Mount & Mode Initialization
      const initialMode = (pType === 'epf' || pType === 'eps' || pType === 'nps') ? pType : 'combined';
      setMode(initialMode);
  },
  bindWordCounter() {
    const inputArea = document.getElementById('wordInputText');
    if (!inputArea) return;

    const graphemeSeg = (typeof Intl !== 'undefined' && Intl.Segmenter)
      ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
      : null;

    const countGraphemes = (str) => {
      if (!str) return 0;
      if (graphemeSeg) {
        let n = 0;
        for (const _ of graphemeSeg.segment(str)) n++;
        return n;
      }
      return Array.from(str).length;
    };

    const formatDurationText = (words, wpm) => {
      if (words === 0) return '0 sec';
      const sec = Math.round((words / wpm) * 60);
      if (sec < 60) return `${Math.max(1, sec)} sec`;
      const mins = Math.floor(sec / 60);
      const rem = sec % 60;
      return `${mins} min ${rem} sec`;
    };

    const analyze = (text) => {
      const raw = String(text || '');
      const trimmed = raw.trim();

      // Call shared engine as baseline
      if (window.MathEngine && typeof window.MathEngine.calculateWordCount === 'function') {
        window.MathEngine.calculateWordCount(raw);
      }

      const charsWithSpaces = countGraphemes(raw);
      const charsNoSpaces = countGraphemes(raw.replace(/\s+/g, ''));
      const lines = raw.length === 0 ? 0 : raw.split(/\r\n|\r|\n/).length;

      let tokens = [];
      if (trimmed) {
        tokens = trimmed.split(/\s+/).filter(tok => {
          try {
            return /[\p{L}\p{N}]/u.test(tok);
          } catch (e) {
            return /[A-Za-z0-9]/.test(tok);
          }
        });
      }
      const words = tokens.length;

      let avgWordLen = 0;
      if (words > 0) {
        const totalWordChars = tokens.reduce((sum, tok) => {
          let stripped = tok;
          try {
            stripped = tok.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
          } catch (e) {
            stripped = tok.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
          }
          return sum + countGraphemes(stripped || tok);
        }, 0);
        avgWordLen = Number((totalWordChars / words).toFixed(1));
      }

      let sentences = 0;
      if (trimmed && words > 0) {
        const matches = trimmed.match(/[^.!?।]+(?:[.!?।]+|$)/g) || [];
        sentences = matches.filter(seg => {
          try {
            return /[\p{L}\p{N}]/u.test(seg);
          } catch (e) {
            return /[A-Za-z0-9]/.test(seg);
          }
        }).length;
      }

      const paragraphs = trimmed
        ? trimmed.split(/\r?\n\s*\r?\n+/).filter(p => p.trim().length > 0).length
        : 0;

      return {
        words,
        charsWithSpaces,
        charsNoSpaces,
        sentences,
        paragraphs,
        lines,
        avgWordLen,
        readingTimeText: formatDurationText(words, 225),
        speakingTimeText: formatDurationText(words, 130)
      };
    };

    const recalculate = () => {
      const stats = analyze(inputArea.value || '');

      document.getElementById('resWordCount').textContent = stats.words.toLocaleString();
      document.getElementById('resCharCount').textContent = stats.charsWithSpaces.toLocaleString();
      document.getElementById('resCharNoSpaces').textContent = stats.charsNoSpaces.toLocaleString();
      document.getElementById('resSentenceCount').textContent = stats.sentences.toLocaleString();
      document.getElementById('resParagraphCount').textContent = stats.paragraphs.toLocaleString();
      const lineEl = document.getElementById('resLineCount');
      if (lineEl) lineEl.textContent = stats.lines.toLocaleString();
      const avgEl = document.getElementById('resAvgWordLen');
      if (avgEl) avgEl.textContent = stats.words === 0 ? '0' : `${stats.avgWordLen} chars`;

      document.getElementById('resReadingTime').textContent = stats.readingTimeText;
      document.getElementById('resSpeakingTime').textContent = stats.speakingTimeText;
      document.getElementById('resReadingTimeSub').textContent = `Estimated reading time: ${stats.readingTimeText}`;
      document.getElementById('valLiveWordCount').textContent = `${stats.words.toLocaleString()} words • ${stats.charsWithSpaces.toLocaleString()} characters`;
    };

    inputArea.addEventListener('input', recalculate);

    // Sample & Clear actions
    document.getElementById('btnSampleWordText')?.addEventListener('click', () => {
      inputArea.value = "Calculate Fast processes all text locally in your browser. Nothing is uploaded or stored on any server.\n\nWhether you are drafting an essay, checking social media character limits, or preparing a speech, instant word, sentence, and reading-time metrics help you write clearly!";
      recalculate();
      Toast.show('Sample text loaded');
    });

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

    // Safe clipboard helper
    const copyWithFeedback = (text, successMsg) => {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        Toast.show('Clipboard access is unavailable in this browser.', 'error');
        return;
      }
      navigator.clipboard.writeText(text)
        .then(() => Toast.show(successMsg))
        .catch(() => Toast.show('Clipboard permission denied.', 'error'));
    };

    // Copy text
    document.getElementById('btnCopyWordText')?.addEventListener('click', () => {
      if (!inputArea.value.trim()) {
        Toast.show('Text is empty to copy!');
        return;
      }
      copyWithFeedback(inputArea.value, 'Text copied to clipboard!');
    });

    // Copy statistics
    document.getElementById('btnCopyWordStats')?.addEventListener('click', () => {
      const words = document.getElementById('resWordCount').textContent;
      const chars = document.getElementById('resCharCount').textContent;
      const charsNoSp = document.getElementById('resCharNoSpaces').textContent;
      const sentences = document.getElementById('resSentenceCount').textContent;
      const paragraphs = document.getElementById('resParagraphCount').textContent;
      const lines = document.getElementById('resLineCount')?.textContent || '0';
      const readTime = document.getElementById('resReadingTime').textContent;
      const speakTime = document.getElementById('resSpeakingTime').textContent;
      copyWithFeedback(
        `Words: ${words} | Characters (with spaces): ${chars} | Characters (no spaces): ${charsNoSp} | Sentences: ${sentences} | Paragraphs: ${paragraphs} | Lines: ${lines} | Reading Time: ${readTime} | Speaking Time: ${speakTime}`,
        'Text statistics summary copied!'
      );
    });

    // Download text locally
    document.getElementById('btnDownloadWordText')?.addEventListener('click', () => {
      if (!inputArea.value) {
        Toast.show('Text is empty to download!');
        return;
      }
      const blob = new Blob([inputArea.value], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'word-counter-text.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      Toast.show('Text file downloaded!');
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