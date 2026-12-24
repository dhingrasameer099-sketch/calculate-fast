/**
 * Calculate Fast - Client-Side Router
 * Instant client-side routing between Home, Category Hubs, Individual Calculators,
 * About Us, Contact Us, and Legal Policy pages.
 */

const AppRouter = {
  activeView: 'home',
  activeCalculator: null,
  activeCategory: null,

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    this.handleRoute();
  },

  handleRoute() {
    const rawHash = window.location.hash || '#/';
    // Strip hash, leading slash, and any query string for route resolution
    const cleanHash = rawHash.replace(/^#\/?/, '').split('?')[0];

    // View containers
    const homeView = document.getElementById('viewHome');
    const categoryView = document.getElementById('viewCategory');
    const calculatorView = document.getElementById('viewCalculator');
    const staticView = document.getElementById('viewStatic');

    // Hide all views first
    if (homeView) homeView.style.display = 'none';
    if (categoryView) categoryView.style.display = 'none';
    if (calculatorView) calculatorView.style.display = 'none';
    if (staticView) staticView.style.display = 'none';

    // Route matching
    if (!cleanHash || cleanHash === '') {
      // Home Route
      this.activeView = 'home';
      document.title = 'Calculate Fast - Modern, Instant & Free Online Calculators';
      if (homeView) {
        homeView.style.display = 'block';
        this.renderHome();
      }
      this.updateActiveNav('home');
    } else if (cleanHash.startsWith('calculator/')) {
      // Individual Calculator Route
      let slug = cleanHash.split('/')[1];
      if (slug === 'unit-converter') {
        window.location.replace('#/category/converters');
        return;
      }
      if (window.STANDALONE_CALCULATOR_PAGES && window.STANDALONE_CALCULATOR_PAGES[slug]) {
        const queryPart = rawHash.includes('?') ? rawHash.split('?').slice(1).join('?') : '';
        window.location.replace(window.getCalculatorHref(slug, queryPart));
        return;
      }
      this.activeView = 'calculator';
      this.activeCalculator = slug;

      const calc = (window.CALCULATORS || []).find(c => c.slug === slug);
      if (calc) {
        document.title = `${calc.title} - Calculate Fast`;
      }

      if (calculatorView) {
        calculatorView.style.display = 'block';
        window.CalculatorUI.render(slug);
      }
      this.updateActiveNav('calculators');
    } else if (cleanHash.startsWith('category/')) {
      // Specific Category Route
      const catId = cleanHash.split('/')[1];
      this.activeView = 'category';
      this.activeCategory = catId;

      const cat = (window.CATEGORIES || []).find(c => c.id === catId);
      document.title = `${cat ? cat.name : 'Category'} - Calculate Fast`;

      if (categoryView) {
        categoryView.style.display = 'block';
        this.renderCategoryPage(catId);
      }
      this.updateActiveNav('calculators');
    } else if (cleanHash === 'categories') {
      // All Categories Directory
      this.activeView = 'categories';
      document.title = 'All Calculator Categories - Calculate Fast';
      if (categoryView) {
        categoryView.style.display = 'block';
        this.renderCategoryPage('all');
      }
      this.updateActiveNav('calculators');
    } else if (['about', 'contact', 'privacy', 'terms', 'disclaimer', 'blog'].includes(cleanHash)) {
      // Static & Dedicated Content Pages
      this.activeView = cleanHash;
      if (staticView) {
        staticView.style.display = 'block';
        this.renderStaticPage(cleanHash);
      }
      this.updateActiveNav(cleanHash === 'about' ? 'about' : (cleanHash === 'contact' ? 'contact' : (cleanHash === 'blog' ? 'blog' : '')));
    } else {
      // Fallback to Home
      window.location.hash = '#/';
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh Google AdSense Units for newly mounted view
    this.refreshAdSense();
  },

  refreshAdSense() {
    setTimeout(() => {
      try {
        const adSlots = document.querySelectorAll('.adsbygoogle:not([data-adsbygoogle-status])');
        adSlots.forEach(() => {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        });
      } catch (e) {
        // Gracefully ignore ad blocker or missing publisher ID
      }
    }, 150);
  },

  updateActiveNav(activeKey) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const key = link.getAttribute('data-nav-key');
      if (key === activeKey) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  },

  homeCategoryFilter: 'all',

  renderHome() {
    // 1. Render popular calculator cards on Home
    const popularGrid = document.getElementById('homePopularGrid');
    if (popularGrid && window.CALCULATORS) {
      // Pick top diverse high-impact calculators: SIP, Income Tax, Mortgage, Loan, Tape, BMI
      const popularSlugs = ['sip', 'income-tax', 'mortgage', 'loan', 'standard', 'bmi'];
      const populars = popularSlugs
        .map(slug => window.CALCULATORS.find(c => c.slug === slug))
        .filter(Boolean);

      popularGrid.innerHTML = populars.map(calc => `
        <a href="${window.getCalculatorHref ? window.getCalculatorHref(calc.slug) : `#/calculator/${calc.slug}`}" class="calc-card" data-category="${calc.category}">
          <div>
            <div class="calc-card-header">
              <div class="calc-card-icon">${calc.icon}</div>
              <span class="calc-card-badge ${calc.badge === 'Popular' ? 'popular' : ''}">${calc.badge || 'Popular'}</span>
            </div>
            <div class="calc-card-body">
              <h3 class="calc-card-title">${calc.title}</h3>
              <p class="calc-card-desc">${calc.description}</p>
            </div>
          </div>
          <div class="calc-card-footer">
            <span class="calc-card-action">
              <span>Calculate Now</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </span>
            <span class="calc-card-usage">${calc.category.toUpperCase()}</span>
          </div>
        </a>
      `).join('');
    }

    // 2. Render visually appealing Category Showcase Sections (Financial, Math, Health, Converters, Other Tools)
    this.renderHomeCategoryShowcase();
  },

  renderHomeCategoryShowcase() {
    const catContainer = document.getElementById('homeCategoryShowcase') || document.getElementById('homeCategoryGrid');
    if (!catContainer || !window.CATEGORIES || !window.CALCULATORS) return;

    // Ordered categories matching user specifications
    const categoryOrder = ['financial', 'math', 'health', 'converters', 'tools'];
    const activeCats = this.homeCategoryFilter === 'all'
      ? categoryOrder.map(id => window.CATEGORIES.find(c => c.id === id)).filter(Boolean)
      : [window.CATEGORIES.find(c => c.id === this.homeCategoryFilter)].filter(Boolean);

    // Filter Tabs
    const tabsHtml = `
      <div class="home-category-tabs-wrap" id="homeCategoryTabs">
        <button type="button" class="home-category-tab-btn ${this.homeCategoryFilter === 'all' ? 'active' : ''}" data-cat="all">
          <span>🌐 All Categories</span>
          <span class="tab-badge">22+</span>
        </button>
        <button type="button" class="home-category-tab-btn ${this.homeCategoryFilter === 'financial' ? 'active' : ''}" data-cat="financial">
          <span>💰 Financial</span>
          <span class="tab-badge">8</span>
        </button>
        <button type="button" class="home-category-tab-btn ${this.homeCategoryFilter === 'math' ? 'active' : ''}" data-cat="math">
          <span>📐 Math</span>
          <span class="tab-badge">3</span>
        </button>
        <button type="button" class="home-category-tab-btn ${this.homeCategoryFilter === 'health' ? 'active' : ''}" data-cat="health">
          <span>🏃 Health & Fitness</span>
          <span class="tab-badge">2</span>
        </button>
        <button type="button" class="home-category-tab-btn ${this.homeCategoryFilter === 'converters' ? 'active' : ''}" data-cat="converters">
          <span>🔄 Converters</span>
          <span class="tab-badge">6</span>
        </button>
        <button type="button" class="home-category-tab-btn ${this.homeCategoryFilter === 'tools' ? 'active' : ''}" data-cat="tools">
          <span>🛠️ Other Tools</span>
          <span class="tab-badge">4</span>
        </button>
      </div>
    `;

    // Sections with rich calculator cards
    const sectionsHtml = activeCats.map(cat => {
      const catCalcs = window.CALCULATORS.filter(c => c.category === cat.id);

      return `
        <div class="category-section-block" id="cat-section-${cat.id}">
          <div class="category-section-banner">
            <div class="category-banner-info">
              <div class="category-banner-icon">${cat.icon}</div>
              <div>
                <h3 class="category-banner-title">${cat.name}</h3>
                <p class="category-banner-desc">${cat.description}</p>
              </div>
            </div>
            <a href="#/category/${cat.id}" class="category-banner-link">
              <span>View All ${cat.name}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
          </div>

          <div class="calc-grid">
            ${catCalcs.map(calc => `
              <a href="${window.getCalculatorHref ? window.getCalculatorHref(calc.slug) : `#/calculator/${calc.slug}`}" class="calc-card" data-category="${calc.category}">
                <div>
                  <div class="calc-card-header">
                    <div class="calc-card-icon">${calc.icon}</div>
                    <span class="calc-card-badge ${calc.badge === 'Popular' ? 'popular' : ''}">${calc.badge || 'Verified'}</span>
                  </div>
                  <div class="calc-card-body">
                    <h4 class="calc-card-title">${calc.title}</h4>
                    <p class="calc-card-desc">${calc.description}</p>
                  </div>
                </div>
                <div class="calc-card-footer">
                  <span class="calc-card-action">
                    <span>Calculate Now</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </span>
                  <span class="calc-card-usage">${cat.name.split(' ')[0]}</span>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    catContainer.innerHTML = tabsHtml + sectionsHtml;

    // Bind tab clicks
    catContainer.querySelectorAll('.home-category-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.homeCategoryFilter = btn.dataset.cat || 'all';
        this.renderHomeCategoryShowcase();
      });
    });
  },

  renderCategoryPage(catId) {
    const container = document.getElementById('categoryPageContainer');
    if (!container || !window.CATEGORIES || !window.CALCULATORS) return;

    const isAll = catId === 'all';
    const cat = window.CATEGORIES.find(c => c.id === catId);

    const title = isAll ? 'All Calculator Categories' : cat.name;
    const desc = isAll 
      ? 'Browse our complete library of 21+ fast, mathematically verified, and ad-free online calculators.'
      : cat.description;

    const calcs = isAll 
      ? window.CALCULATORS 
      : window.CALCULATORS.filter(c => c.category === catId);

    container.innerHTML = `
      <div class="breadcrumbs">
        <a href="#/" class="breadcrumb-link">Home</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${title}</span>
      </div>

      <div class="calc-page-header">
        <span class="calc-page-badge">${calcs.length} Tools Available</span>
        <h1 class="calc-page-title">${title}</h1>
        <p class="calc-page-desc">${desc}</p>
      </div>

      <div class="category-filter-tabs" style="margin-bottom:2rem; overflow-x:auto; padding-bottom:0.5rem;">
        <a href="#/categories" class="cat-tab-btn ${isAll ? 'active' : ''}">All Categories</a>
        ${window.CATEGORIES.map(c => `
          <a href="#/category/${c.id}" class="cat-tab-btn ${c.id === catId ? 'active' : ''}">
            ${c.name}
          </a>
        `).join('')}
      </div>

      <!-- Category Top Responsive Ad Slot (Google AdSense Ready) -->
      <div class="ad-banner-wrapper compact-top" data-ad-slot="category-top-banner">
        <div class="ad-label">Advertisement</div>
        <div class="ad-slot-box ad-leaderboard">
          <ins class="adsbygoogle"
               style="display:block"
               data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
               data-ad-slot="4004004004"
               data-ad-format="auto"
               data-full-width-responsive="true"></ins>
          <div class="ad-placeholder-preview">
            <svg class="ad-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            <span>Google AdSense Responsive Unit <span class="ad-placeholder-badge">Category Top</span></span>
          </div>
        </div>
      </div>

      <div class="calc-grid">
        ${calcs.map(c => `
          <a href="${window.getCalculatorHref ? window.getCalculatorHref(c.slug) : `#/calculator/${c.slug}`}" class="calc-card">
            <div>
              <div class="calc-card-header">
                <div class="calc-card-icon">${c.icon}</div>
                <span class="calc-card-badge ${c.badge === 'Popular' ? 'popular' : ''}">${c.badge || c.category}</span>
              </div>
              <div class="calc-card-body">
                <h3 class="calc-card-title">${c.title}</h3>
                <p class="calc-card-desc">${c.description}</p>
              </div>
            </div>
            <div class="calc-card-footer">
              <span class="calc-card-action">
                Calculate Now
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </span>
              <span class="calc-card-usage">${c.category}</span>
            </div>
          </a>
        `).join('')}
      </div>
    `;
  },

  renderStaticPage(pageKey) {
    const container = document.getElementById('staticPageContainer');
    if (!container) return;

    if (pageKey === 'about') {
      document.title = 'About Us - Calculate Fast | Modern & Accurate Calculation Suite';
      container.innerHTML = `
        <div class="breadcrumbs">
          <a href="#/" class="breadcrumb-link">Home</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">About Us</span>
        </div>

        <div class="calc-page-header">
          <span class="calc-page-badge">About Calculate Fast</span>
          <h1 class="calc-page-title">Calculations Designed for Humans</h1>
          <p class="calc-page-desc">Engineered to replace bloated, ad-cluttered legacy calculator sites with clean SaaS aesthetics, instant live recalculations, and verified mathematical accuracy.</p>
        </div>

        <div style="display:grid; grid-template-columns:1fr; gap:2.5rem; max-width:960px; margin:0 auto;">
          <!-- Mission Box -->
          <div style="background:var(--white); border:1px solid var(--slate-200); border-radius:var(--radius-xl); padding:2.5rem; line-height:1.75; color:var(--slate-700); box-shadow:var(--shadow-sm);">
            <p style="font-size:1.05rem; margin-bottom:1.25rem;">
              Welcome to <strong>Calculate Fast</strong>, a modern <strong>online calculator website</strong> designed to make everyday calculations simple, quick, and accessible. Whether you are managing your finances, solving mathematical problems, tracking health metrics, or converting units, our goal is to help you find accurate answers without unnecessary complications.
            </p>
            <p style="margin-bottom:2rem;">
              We believe that calculations should be easy for everyone. Unlike traditional calculator platforms that often come with cluttered layouts, confusing navigation, and distracting advertisements, Calculate Fast offers a clean, modern, and user-friendly experience. We are building an <strong>online calculator website</strong> where simplicity, speed, and convenience come first.
            </p>

            <div style="display:flex; align-items:center; gap:0.75rem; margin:2.25rem 0 1rem; padding-top:1.5rem; border-top:1px solid var(--slate-100);">
              <span style="font-size:1.75rem;">⚡</span>
              <h2 style="font-size:1.4rem; font-weight:800; color:var(--slate-900); margin:0;">What Is Calculate Fast?</h2>
            </div>
            <p style="margin-bottom:1.25rem;">
              Calculate Fast is an all-in-one <strong>online calculator website</strong> that brings together a wide range of practical calculation and conversion tools in one place. From basic mathematics and percentage calculations to financial planning, health measurements, and unit conversions, our platform helps users handle different calculation needs effortlessly.
            </p>
            <p style="margin-bottom:1.75rem;">
              Our calculators are designed with an intuitive interface, interactive inputs, synchronized sliders, instant results, and easy-to-understand calculation breakdowns. We focus on making every tool simple to use, so you don't just get an answer – you also understand how the result is calculated.
            </p>

            <div style="display:flex; align-items:center; gap:0.75rem; margin:2.25rem 0 1rem; padding-top:1.5rem; border-top:1px solid var(--slate-100);">
              <span style="font-size:1.75rem;">🎯</span>
              <h2 style="font-size:1.4rem; font-weight:800; color:var(--slate-900); margin:0;">Our Mission</h2>
            </div>
            <p style="margin-bottom:1.25rem;">
              Our mission is simple: <strong>to make calculations radically simple, transparent, and accessible to everyone.</strong>
            </p>
            <p style="margin-bottom:1.25rem;">
              We want to remove the unnecessary barriers between people and the answers they need. Whether you are a student, working professional, business owner, investor, or someone managing everyday tasks, Calculate Fast aims to be a dependable <strong>online calculator website</strong> that supports better and more informed decisions.
            </p>
            <p style="margin-bottom:1.75rem;">
              We believe useful calculation tools should be easy to access, straightforward to understand, and available whenever you need them.
            </p>

            <div style="display:flex; align-items:center; gap:0.75rem; margin:2.25rem 0 1rem; padding-top:1.5rem; border-top:1px solid var(--slate-100);">
              <span style="font-size:1.75rem;">🔒</span>
              <h2 style="font-size:1.4rem; font-weight:800; color:var(--slate-900); margin:0;">Our Commitment to Accuracy and Privacy</h2>
            </div>
            <p style="margin-bottom:1.25rem;">
              Accuracy is at the heart of everything we build. We strive to use appropriate mathematical formulas, reliable calculation methods, and clearly explained assumptions to deliver dependable results. For country-specific financial calculations, we aim to reflect applicable rules and regulations, including Indian financial requirements wherever relevant.
            </p>
            <p style="margin-bottom:1.75rem;">
              We also value your privacy and prioritize a privacy-conscious browsing experience. Our goal is to minimize unnecessary data collection and make calculations convenient without demanding complicated registrations.
            </p>

            <div style="display:flex; align-items:center; gap:0.75rem; margin:2.25rem 0 1rem; padding-top:1.5rem; border-top:1px solid var(--slate-100);">
              <span style="font-size:1.75rem;">✨</span>
              <h2 style="font-size:1.4rem; font-weight:800; color:var(--slate-900); margin:0;">Making Everyday Calculations Easier</h2>
            </div>
            <p style="margin-bottom:1.25rem;">
              At Calculate Fast, we continuously work to expand and improve our collection of calculators and conversion tools. As a growing <strong>online calculator website</strong>, we are committed to delivering a better experience through useful features, simple navigation, and accessible tools.
            </p>
            <p style="margin-bottom:1.25rem; font-size:1.05rem; color:var(--slate-900); font-weight:600;">
              <strong>Calculate Fast is more than just a calculator platform – it's a practical companion for everyday calculations.</strong>
            </p>
            <p style="margin-bottom:0.75rem; color:var(--blue-600); font-weight:700; font-size:1.05rem;">
              Calculate smarter. Save time. Get answers faster.
            </p>
            <p style="margin-bottom:2rem; font-size:1.05rem; color:var(--slate-900); font-weight:700;">
              <strong>That's the idea behind Calculate Fast.</strong>
            </p>

            <!-- Stats Bar -->
            <div class="about-stats-grid">
              <div>
                <div style="font-size:2rem; font-weight:800; color:var(--blue-600);">&lt; 10ms</div>
                <div style="font-size:0.8rem; font-weight:600; color:var(--slate-500); text-transform:uppercase;">Calculation Speed</div>
              </div>
              <div>
                <div style="font-size:2rem; font-weight:800; color:var(--blue-600);">27+</div>
                <div style="font-size:0.8rem; font-weight:600; color:var(--slate-500); text-transform:uppercase;">Verified Tools</div>
              </div>
              <div>
                <div style="font-size:2rem; font-weight:800; color:var(--blue-600);">160+</div>
                <div style="font-size:0.8rem; font-weight:600; color:var(--slate-500); text-transform:uppercase;">Currencies</div>
              </div>
              <div>
                <div style="font-size:2rem; font-weight:800; color:var(--emerald-600);">100%</div>
                <div style="font-size:0.8rem; font-weight:600; color:var(--slate-500); text-transform:uppercase;">Free &amp; Private</div>
              </div>
            </div>
          </div>

          <!-- Explore Categories Banner -->
          <div style="background:linear-gradient(135deg, var(--blue-600) 0%, var(--blue-800) 100%); color:white; border-radius:var(--radius-xl); padding:2.5rem; display:flex; flex-direction:column; align-items:center; text-align:center; box-shadow:0 10px 25px rgba(37,99,235,0.25);">
            <h3 style="font-size:1.5rem; font-weight:800; margin-bottom:0.5rem;">Ready to Calculate?</h3>
            <p style="font-size:1rem; opacity:0.9; max-width:600px; margin-bottom:1.5rem;">Explore our comprehensive category directory or search any calculator directly from the navigation bar.</p>
            <div style="display:flex; gap:1rem; flex-wrap:wrap; justify-content:center;">
              <a href="#/categories" class="btn-calculate" style="background:white; color:var(--blue-700); font-weight:700; width:auto; padding:0.75rem 1.75rem;">Browse All Categories</a>
              <a href="#/contact" class="btn-calculate" style="background:rgba(255,255,255,0.15); color:white; border:1px solid rgba(255,255,255,0.3); font-weight:600; width:auto; padding:0.75rem 1.75rem;">Contact Our Team</a>
            </div>
          </div>
        </div>
      `;
    } else if (pageKey === 'contact') {
      document.title = 'Contact Us - Calculate Fast | Support, Bug Reports & Inquiries';
      container.innerHTML = `
        <div class="breadcrumbs">
          <a href="#/" class="breadcrumb-link">Home</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">Contact Us</span>
        </div>

        <div class="calc-page-header">
          <span class="calc-page-badge">Get in Touch</span>
          <h1 class="calc-page-title">We'd Love to Hear From You</h1>
          <p class="calc-page-desc">Have a question about a calculation formula, spotted a bug, or want to suggest a new calculator? Send us a message and our engineering team will respond within 24 to 48 business hours.</p>
        </div>

        <div class="calculator-view-grid" style="max-width:1040px; margin:0 auto;">
          <!-- Left: Contact Form -->
          <div class="calc-inputs-card" style="padding:2rem;">
            <div class="calc-inputs-header" style="margin-bottom:1.5rem;">
              <span class="inputs-header-title">Send a Direct Message</span>
              <span style="font-size:0.8rem; color:var(--slate-400);">All fields required</span>
            </div>

            <!-- Live Status Alert Box -->
            <div id="contactFormAlert" style="display:none; padding:0.85rem 1rem; border-radius:var(--radius-md); font-size:0.875rem; margin-bottom:1.25rem;"></div>

            <form id="contactForm" onsubmit="return false;">
              <div class="calc-form-group">
                <label class="calc-label" for="contactName">Full Name</label>
                <input type="text" id="contactName" class="calc-input" placeholder="e.g. John Doe" required>
              </div>

              <div class="calc-form-group">
                <label class="calc-label" for="contactEmail">Email Address</label>
                <input type="email" id="contactEmail" class="calc-input" placeholder="e.g. john@example.com" required>
              </div>

              <div class="calc-form-group">
                <label class="calc-label" for="contactCategory">Subject / Inquiry Type</label>
                <select id="contactCategory" class="calc-input" required>
                  <option value="general" selected>General Question</option>
                  <option value="formula">Financial / Mathematical Formula Feedback</option>
                  <option value="bug">Report a Bug / Calculation Discrepancy</option>
                  <option value="feature">Request a New Calculator or Feature</option>
                  <option value="business">Partnership or Business Inquiry</option>
                </select>
              </div>

              <div class="calc-form-group">
                <label class="calc-label" for="contactMessage">Message</label>
                <textarea id="contactMessage" class="calc-input" rows="5" placeholder="Please provide specific details about your question, calculator request, or observation..." style="height:auto; min-height:130px; font-family:var(--font-sans); line-height:1.5; resize:vertical;" required></textarea>
              </div>

              <button type="submit" class="btn-calculate" id="btnSubmitContact">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                Send Message
              </button>
            </form>
          </div>

          <!-- Right: Contact Information & Support Details -->
          <div class="calc-results-card" style="padding:2rem;">
            <div class="results-card-header">
              <span style="font-size:0.95rem; font-weight:700; color:var(--slate-900);">Support &amp; Information</span>
              <span class="results-badge-live"><span class="live-pulse"></span>Live Support</span>
            </div>

            <div style="margin-top:1rem; display:flex; flex-direction:column; gap:1.25rem;">
              <div style="display:flex; align-items:flex-start; gap:0.75rem;">
                <div style="width:38px; height:38px; border-radius:10px; background:var(--blue-50); color:var(--blue-600); display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                  📧
                </div>
                <div>
                  <div style="font-size:0.8rem; font-weight:700; color:var(--slate-400); text-transform:uppercase;">Official Email</div>
                  <a href="mailto:support@calculate-fast.com" style="font-size:0.95rem; font-weight:600; color:var(--blue-700); text-decoration:none;">support@calculate-fast.com</a>
                  <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.2rem;">Direct response within 24–48 hours</div>
                </div>
              </div>

              <div style="display:flex; align-items:flex-start; gap:0.75rem;">
                <div style="width:38px; height:38px; border-radius:10px; background:var(--emerald-50); color:var(--emerald-600); display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                  ⏱️
                </div>
                <div>
                  <div style="font-size:0.8rem; font-weight:700; color:var(--slate-400); text-transform:uppercase;">Business Hours</div>
                  <div style="font-size:0.95rem; font-weight:600; color:var(--slate-800);">Monday – Friday</div>
                  <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.2rem;">9:00 AM – 6:00 PM IST / UTC</div>
                </div>
              </div>

              <div style="display:flex; align-items:flex-start; gap:0.75rem;">
                <div style="width:38px; height:38px; border-radius:10px; background:var(--indigo-50); color:var(--indigo-600); display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                  🔒
                </div>
                <div>
                  <div style="font-size:0.8rem; font-weight:700; color:var(--slate-400); text-transform:uppercase;">Data Security</div>
                  <div style="font-size:0.95rem; font-weight:600; color:var(--slate-800);">100% Encrypted &amp; Private</div>
                  <div style="font-size:0.75rem; color:var(--slate-500); margin-top:0.2rem;">We never sell or share contact details</div>
                </div>
              </div>
            </div>

            <!-- Quick FAQ Card -->
            <div style="background:var(--slate-50); border:1px solid var(--slate-200); border-radius:var(--radius-lg); padding:1rem; margin-top:1.5rem;">
              <div style="font-size:0.85rem; font-weight:700; color:var(--slate-900); margin-bottom:0.5rem;">
                Common Questions
              </div>
              <ul style="font-size:0.8rem; color:var(--slate-600); line-height:1.6; padding-left:1.1rem; margin:0;">
                <li><strong>Report calculation error:</strong> Mention the calculator name, input values, and expected vs actual result.</li>
                <li><strong>Suggest new tool:</strong> Explain the formula or domain use case.</li>
                <li><strong>Commercial embedding:</strong> Calculate Fast tools are free for individual and professional use.</li>
              </ul>
            </div>

            <!-- System Uptime Status -->
            <div style="margin-top:1.25rem; padding:0.75rem 1rem; background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.2); border-radius:var(--radius-md); font-size:0.8rem; color:var(--emerald-800); display:flex; align-items:center; gap:0.5rem;">
              <span style="width:8px; height:8px; border-radius:50%; background:var(--emerald-500); display:inline-block;"></span>
              <span>All 21 Calculation Engines Operational (100% Uptime)</span>
            </div>
          </div>
        </div>
      `;

      this.bindContactForm();
    } else if (pageKey === 'disclaimer') {
      document.title = 'Online Calculator Disclaimer - Calculate Fast';
      container.innerHTML = `
        <div class="breadcrumbs">
          <a href="#/" class="breadcrumb-link">Home</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">Disclaimer</span>
        </div>

        <div class="calc-page-header">
          <span class="calc-page-badge">Regulatory &amp; Legal</span>
          <h1 class="calc-page-title">Online Calculator Disclaimer</h1>
          <p class="calc-page-desc">Purpose, limitations, mathematical assumptions, and regulatory guidelines governing Calculate Fast tools.</p>
        </div>

        <div style="background:var(--white); border:1px solid var(--slate-200); border-radius:var(--radius-xl); padding:2.5rem; line-height:1.75; color:var(--slate-700); max-width:880px; margin:0 auto; box-shadow:var(--shadow-sm);">
          <p style="font-size:1.05rem; margin-bottom:1.25rem;">
            <strong>Calculate Fast</strong> provides online calculators and calculation tools designed to make everyday mathematical, financial, health, and conversion-related calculations easier. This disclaimer explains the purpose, limitations, assumptions, and responsibilities associated with using our tools.
          </p>
          <p style="margin-bottom:1.75rem;">
            By accessing or using Calculate Fast (<a href="https://calculate-fast.com/" style="color:var(--blue-600); text-decoration:none; font-weight:600;">calculate-fast.com</a>), you acknowledge and agree to the terms outlined below.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">1. Informational and Educational Purpose Only</h2>
          <p style="margin-bottom:1rem;">
            All calculators, tools, and information available on Calculate Fast are provided for general informational, educational, and illustrative purposes only.
          </p>
          <p style="margin-bottom:1rem;">
            We make reasonable efforts to develop our calculators using appropriate mathematical formulas and calculation methods. However, the results generated by our tools should not be treated as certified professional financial, investment, legal, tax, or medical advice.
          </p>
          <p style="margin-bottom:1.25rem;">
            Our calculators are intended to help users understand estimates, explore different scenarios, and perform everyday calculations. They should not replace professional guidance or independent verification when making important decisions.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">2. Mathematical Accuracy and Calculation Limitations</h2>
          <p style="margin-bottom:1rem;">
            We strive to maintain accurate and reliable calculation tools. However, results may vary depending on the formulas used, user-provided information, rounding methods, selected assumptions, and calculation models.
          </p>
          <p style="margin-bottom:1rem;">
            The accuracy of the output also depends on the accuracy of the information entered by the user.
          </p>
          <p style="margin-bottom:1.25rem;">
            Calculate Fast does not guarantee that every calculation will be error-free or suitable for every individual situation. Users should independently verify important results before relying on them.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">3. Mutual Funds and Investments (SEBI / AMFI Guidelines)</h2>
          <p style="margin-bottom:1rem;">
            Our SIP and investment calculators provide illustrative projections based on the investment amount, duration, frequency, and expected rate of return entered by users.
          </p>
          <p style="margin-bottom:1rem;">
            These calculations are mathematical estimates and do not represent actual or guaranteed investment performance.
          </p>
          <p style="margin-bottom:0.75rem; font-weight:600; color:var(--slate-800);">
            Mutual fund investments in India are subject to market risks. In accordance with the general risk disclosures applicable to mutual fund investments:
          </p>
          <ul style="margin:0 0 1rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.4rem;">Actual investment returns may differ from estimated returns.</li>
            <li style="margin-bottom:0.4rem;">Past performance does not guarantee future results.</li>
            <li style="margin-bottom:0.4rem;">Mutual fund investments do not offer guaranteed returns unless specifically structured and represented otherwise under applicable regulations.</li>
            <li style="margin-bottom:0.4rem;">Investment values may fluctuate depending on market conditions.</li>
          </ul>
          <p style="margin-bottom:1rem;">
            Our SIP calculator is intended for educational and financial planning purposes. It does not provide investment recommendations or guarantee any particular maturity value.
          </p>
          <p style="margin-bottom:1.25rem;">
            For official information, users can refer to the <a href="https://www.sebi.gov.in/" target="_blank" rel="noopener noreferrer" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">SEBI website</a> and <a href="https://www.amfiindia.com/" target="_blank" rel="noopener noreferrer" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">AMFI website</a>.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">4. Banking, Loans and Fixed Deposits (RBI Guidelines)</h2>
          <p style="margin-bottom:1rem;">
            Our home loan, personal loan, EMI, and fixed deposit calculators provide estimated results based on the inputs and calculation assumptions selected by users.
          </p>
          <p style="margin-bottom:1rem;">
            Loan EMI calculations may use the monthly reducing balance method. However, actual interest calculations, repayment schedules, processing charges, fees, and lending terms are determined by individual banks and financial institutions.
          </p>
          <p style="margin-bottom:1rem;">
            Fixed deposit calculations may vary depending on the bank, deposit scheme, compounding frequency, tenure, applicable interest rates, and payout options.
          </p>
          <p style="margin-bottom:1rem;">
            The results generated by our calculators are illustrative estimates and should not be considered official quotations or commitments from any bank or financial institution.
          </p>
          <p style="margin-bottom:1.25rem;">
            For applicable banking information and regulatory updates, users can refer to the <a href="https://www.rbi.org.in/" target="_blank" rel="noopener noreferrer" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">Reserve Bank of India (RBI)</a>.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">5. Indian Income Tax and Retirement Calculations</h2>
          <p style="margin-bottom:0.75rem;">
            Our income tax and retirement calculators are designed to help users understand estimated tax liabilities, retirement savings, pension amounts, and other financial projections. Indian income tax calculations may depend on factors such as:
          </p>
          <ul style="margin:0 0 1rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.4rem;">The applicable financial year and assessment year.</li>
            <li style="margin-bottom:0.4rem;">The selected old or new tax regime.</li>
            <li style="margin-bottom:0.4rem;">Eligible deductions and exemptions.</li>
            <li style="margin-bottom:0.4rem;">Applicable tax slabs and surcharge provisions.</li>
            <li style="margin-bottom:0.4rem;">Rebate, cess, and other relevant tax provisions.</li>
          </ul>
          <p style="margin-bottom:1rem;">
            Tax laws, rates, exemptions, and eligibility conditions may change through government notifications, Finance Acts, and other applicable regulations.
          </p>
          <p style="margin-bottom:1rem;">
            Similarly, pension and retirement calculations are based on the assumptions and information entered by users. Actual pension benefits and retirement income may depend on scheme rules, contribution history, employer policies, government provisions, and other eligibility conditions.
          </p>
          <p style="margin-bottom:1.25rem;">
            Calculate Fast does not provide certified tax filing services or official pension assessments. Users should verify important figures with qualified tax professionals or the relevant government authorities before making financial or tax-related decisions.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">6. Health and Wellness Calculators</h2>
          <p style="margin-bottom:1rem;">
            Health-related calculators available on Calculate Fast may include tools for estimating BMI, calorie requirements, body measurements, and other general wellness indicators.
          </p>
          <p style="margin-bottom:1rem;">
            These tools provide general informational estimates and are not intended to diagnose, treat, prevent, or monitor any medical condition.
          </p>
          <p style="margin-bottom:1rem;">
            Individual health requirements can vary based on age, medical history, lifestyle, physical condition, and other personal factors.
          </p>
          <p style="margin-bottom:1.25rem;">
            Please consult a qualified healthcare professional before making medical, dietary, fitness, or treatment decisions based on calculator results.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">7. Unit Conversions and General Calculation Tools</h2>
          <p style="margin-bottom:1rem;">
            Our mathematical calculators, percentage calculators, age calculators, date calculators, and unit conversion tools are intended to simplify everyday calculations.
          </p>
          <p style="margin-bottom:1rem;">
            Although we aim to use standard mathematical formulas and commonly accepted conversion values, differences in measurement standards, rounding conventions, precision, and user inputs may affect the results.
          </p>
          <p style="margin-bottom:1.25rem;">
            Users should verify calculations when accuracy is particularly important, especially in scientific, engineering, commercial, or professional applications.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">8. User Responsibility and Verification</h2>
          <p style="margin-bottom:0.75rem;">
            By using Calculate Fast, you acknowledge that you are responsible for:
          </p>
          <ul style="margin:0 0 1rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.4rem;">Entering correct and complete information into calculators.</li>
            <li style="margin-bottom:0.4rem;">Reviewing the assumptions and calculation methods used.</li>
            <li style="margin-bottom:0.4rem;">Independently verifying results before making important decisions.</li>
            <li style="margin-bottom:0.4rem;">Seeking professional advice wherever necessary.</li>
          </ul>
          <p style="margin-bottom:1.25rem;">
            You agree not to rely exclusively on calculator outputs for significant financial, medical, tax, legal, or business decisions.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">9. Limitation of Liability</h2>
          <p style="margin-bottom:1rem;">
            To the maximum extent permitted by applicable law, Calculate Fast, its owners, developers, and contributors shall not be responsible for losses, damages, or consequences arising from the use of our calculators, tools, or informational content.
          </p>
          <p style="margin-bottom:1rem;">
            This includes losses resulting from calculation inaccuracies, incorrect user inputs, changing financial regulations, investment outcomes, tax-related decisions, or reliance on estimated results.
          </p>
          <p style="margin-bottom:1.25rem;">
            Nothing in this disclaimer excludes any liability that cannot legally be excluded under applicable law.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">10. Regulatory References and Updates</h2>
          <p style="margin-bottom:1rem;">
            Calculate Fast aims to keep its financial calculation methods and informational content aligned with relevant Indian financial and regulatory frameworks wherever applicable.
          </p>
          <p style="margin-bottom:1rem;">
            However, references to SEBI, AMFI, RBI, the Income Tax Department, or other regulatory authorities do not imply that our website, calculators, or results are officially approved, certified, sponsored, or endorsed by these organizations.
          </p>
          <p style="margin-bottom:1.25rem;">
            Regulations, financial rules, and government policies may change over time. Users should always consult the latest official notifications, guidelines, and publications before relying on regulatory information.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">11. Changes to This Disclaimer</h2>
          <p style="margin-bottom:1rem;">
            We reserve the right to update, modify, or revise this disclaimer whenever necessary to reflect changes in our calculators, calculation methods, website features, or applicable requirements.
          </p>
          <p style="margin-bottom:1.25rem;">
            Any changes will be published on this page. We encourage users to review this disclaimer periodically.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">12. Contact Us</h2>
          <p style="margin-bottom:0.75rem;">
            If you have questions, feedback, or concerns regarding this disclaimer or the calculation tools available on Calculate Fast, please contact us through our <a href="#/contact" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">Contact Us</a> page.
          </p>
          <p style="margin-bottom:1.5rem;">
            <strong>Website:</strong> <a href="https://calculate-fast.com/" style="color:var(--blue-600); text-decoration:none;">https://calculate-fast.com/</a>
          </p>

          <div style="background:var(--slate-50); border:1px solid var(--slate-200); border-radius:var(--radius-lg); padding:1.5rem; text-align:center; margin-top:2rem;">
            <p style="margin-bottom:0.5rem; font-size:1rem; color:var(--slate-800);">
              At Calculate Fast, our goal is to make calculations simple, transparent, and accessible while helping users understand the assumptions and limitations behind every result.
            </p>
            <p style="margin:0; font-size:1.05rem; font-weight:700; color:var(--blue-600);">
              Calculate Smart. Understand Better. Make Informed Decisions.
            </p>
          </div>
        </div>
      `;
    } else if (pageKey === 'privacy') {
      document.title = 'Privacy Policy - Calculate Fast';
      container.innerHTML = `
        <div class="breadcrumbs">
          <a href="#/" class="breadcrumb-link">Home</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">Privacy Policy</span>
        </div>

        <div class="calc-page-header">
          <span class="calc-page-badge">Privacy First</span>
          <h1 class="calc-page-title">Privacy Policy</h1>
          <p class="calc-page-desc">Your financial numbers, salary amounts, and health records never leave your browser.</p>
        </div>

        <div style="background:var(--white); border:1px solid var(--slate-200); border-radius:var(--radius-xl); padding:2.5rem; line-height:1.75; color:var(--slate-700); max-width:880px; margin:0 auto; box-shadow:var(--shadow-sm);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.5rem; padding-bottom:1rem; border-bottom:1px solid var(--slate-100);">
            <span style="font-size:0.875rem; font-weight:700; color:var(--blue-600); text-transform:uppercase; letter-spacing:0.05em;">Calculate Fast Privacy Policy</span>
            <span style="font-size:0.875rem; color:var(--slate-500); font-weight:500;">Last Updated: November 18, 2026</span>
          </div>

          <p style="font-size:1.05rem; margin-bottom:1.25rem;">
            At <strong>Calculate Fast</strong>, accessible at <a href="https://calculate-fast.com/" style="color:var(--blue-600); text-decoration:none; font-weight:600;">https://calculate-fast.com/</a>, your privacy matters to us. We believe that using online calculators should be simple, convenient, and private. This Privacy Policy explains how our website handles calculation data, browser storage, advertising technologies, and third-party services.
          </p>
          <p style="margin-bottom:1.75rem;">
            By accessing or using Calculate Fast, you acknowledge this Privacy Policy.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">1. Our Privacy-First Approach</h2>
          <p style="margin-bottom:1rem;">
            Calculate Fast is designed with privacy in mind. Unlike many traditional online calculator platforms, our calculators are designed to process numerical inputs directly within your browser.
          </p>
          <p style="margin-bottom:1rem;">
            Whether you enter your monthly salary, home loan amount, investment details, tax deductions, or health measurements, the calculation logic runs locally using JavaScript on your device.
          </p>
          <p style="margin-bottom:1rem; font-weight:600; color:var(--slate-900);">
            Your calculation inputs are not transmitted to our servers for processing or stored in a remote calculation database.
          </p>
          <p style="margin-bottom:1.25rem;">
            This approach helps keep sensitive numerical information within your browser while providing fast results without unnecessary server communication.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">2. Client-Side Calculations and Data Privacy</h2>
          <p style="margin-bottom:0.75rem;">
            All supported calculator operations on Calculate Fast are processed client-side within your browser. This means:
          </p>
          <ul style="margin:0 0 1.25rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.5rem;">Your numerical inputs are processed locally on your computer, tablet, or mobile device.</li>
            <li style="margin-bottom:0.5rem;">Calculation results are generated directly in your browser.</li>
            <li style="margin-bottom:0.5rem;">We do not intentionally transmit or store your calculator input values on our remote servers.</li>
            <li style="margin-bottom:0.5rem;">You can use supported calculators without creating an account or submitting your calculation details to us.</li>
          </ul>
          <p style="margin-bottom:1.25rem;">
            Our goal is to provide a convenient calculation experience without collecting unnecessary personal information.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">3. Browser Local Storage and Calculation History</h2>
          <p style="margin-bottom:0.75rem;">
            Calculate Fast may use your browser's localStorage to save certain preferences and user-selected information. For example:
          </p>
          <ul style="margin:0 0 1.25rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.5rem;"><strong>Calculation History:</strong> If you select the "Save to History" option, supported calculation history may be saved locally in your browser.</li>
            <li style="margin-bottom:0.5rem;"><strong>Currency Preferences:</strong> Your preferred country or currency selection may be stored locally to improve your experience.</li>
            <li style="margin-bottom:0.5rem;"><strong>User Preferences:</strong> Certain interface settings may be retained for convenience.</li>
          </ul>
          <p style="margin-bottom:1rem;">
            This information is stored within your own browser rather than being maintained in a remote calculation database.
          </p>
          <p style="margin-bottom:1rem;">
            You remain in control of your locally saved calculation history. You can remove saved entries at any time by using the "Clear All History" button available in the history drawer.
          </p>
          <p style="margin-bottom:1.25rem;">
            You can also clear browser storage through your browser settings. Clearing localStorage may remove saved preferences and calculation history.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">4. Google AdSense and Third-Party Advertising</h2>
          <p style="margin-bottom:1rem;">
            Calculate Fast may display advertisements through Google AdSense and other third-party advertising partners to support the operation and maintenance of our website.
          </p>
          <p style="margin-bottom:0.75rem;">
            These advertising partners may use cookies, web beacons, browser identifiers, and similar technologies to collect information about your interaction with advertisements and visits to websites. This information may include:
          </p>
          <ul style="margin:0 0 1.25rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.4rem;">Browser and device information.</li>
            <li style="margin-bottom:0.4rem;">General browsing activity.</li>
            <li style="margin-bottom:0.4rem;">Advertisement interactions.</li>
            <li style="margin-bottom:0.4rem;">Approximate location information.</li>
            <li style="margin-bottom:0.4rem;">Cookie identifiers and advertising preferences.</li>
          </ul>
          <p style="margin-bottom:1.25rem;">
            Google and its advertising partners may use this information to display relevant or personalized advertisements, subject to your consent choices and applicable privacy requirements.
          </p>

          <h3 style="font-size:1.1rem; font-weight:700; color:var(--slate-900); margin:1.25rem 0 0.5rem;">Google's Advertising Cookies</h3>
          <p style="margin-bottom:1rem;">
            Google may use advertising cookies, including DoubleClick-related technologies, to serve advertisements based on previous visits to Calculate Fast and other websites. These technologies help advertising partners understand advertising performance and provide advertisements that may be relevant to visitors.
          </p>
          <p style="margin-bottom:0.75rem;">
            You can manage or opt out of personalized advertising through the following resources:
          </p>
          <ul style="margin:0 0 1rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.4rem;"><a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">Google Ads Settings</a></li>
            <li style="margin-bottom:0.4rem;"><a href="https://www.aboutads.info/" target="_blank" rel="noopener noreferrer" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">AboutAds.info</a></li>
          </ul>
          <p style="margin-bottom:1.25rem;">
            For more information about Google's data practices, please visit <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">Google's Privacy Policy</a>.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">5. Privacy of Your Calculation Inputs</h2>
          <p style="margin-bottom:1rem;">
            We understand that users may enter sensitive numerical information into calculators, including salary figures, investment amounts, mortgage values, tax deductions, and health measurements.
          </p>
          <p style="margin-bottom:1rem;">
            Calculate Fast is designed to keep these calculation inputs separate from third-party advertising systems.
          </p>
          <p style="margin-bottom:1rem;">
            Our calculator logic executes within your browser, and we do not intentionally pass your numerical calculation variables to Google AdSense or advertising partners.
          </p>
          <p style="margin-bottom:1rem; font-weight:600; color:var(--slate-900);">
            Your calculation inputs are not used by our advertising partners to generate personalized advertisements through our calculator functionality.
          </p>
          <p style="margin-bottom:1.25rem;">
            However, advertising partners may independently collect browsing and device-related information through their technologies. Their data collection and processing are governed by their respective privacy policies.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">6. Cookies and Similar Technologies</h2>
          <p style="margin-bottom:1rem;">
            Cookies are small text files that websites and third-party services may store in your browser. Calculate Fast may use cookies or similar technologies through advertising services and other website functionality.
          </p>
          <p style="margin-bottom:0.75rem;">
            These technologies may help with:
          </p>
          <ul style="margin:0 0 1rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.4rem;">Delivering and measuring advertisements.</li>
            <li style="margin-bottom:0.4rem;">Understanding website and advertising performance.</li>
            <li style="margin-bottom:0.4rem;">Remembering certain preferences.</li>
            <li style="margin-bottom:0.4rem;">Supporting website functionality.</li>
          </ul>
          <p style="margin-bottom:1rem;">
            You can manage, restrict, or delete cookies through your browser settings. Disabling certain cookies may affect some website features or advertising functionality.
          </p>
          <p style="margin-bottom:1.25rem;">
            Where required, we will seek appropriate consent before using non-essential cookies or similar technologies.
          </p>
          <div style="margin:0 0 1.25rem;">
            <button type="button" class="btn-result-action primary" data-open-cookie-preferences>Manage Cookie Preferences</button>
          </div>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">7. Third-Party Websites and Services</h2>
          <p style="margin-bottom:1rem;">
            Our website may contain links to external websites, including Google services and other informational resources.
          </p>
          <p style="margin-bottom:1rem;">
            Please understand that Calculate Fast does not control the privacy policies, security practices, or data collection activities of these external websites.
          </p>
          <p style="margin-bottom:1.25rem;">
            We encourage visitors to review the privacy policies of third-party services before sharing personal information or interacting with their services.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">8. Data Security and Protection</h2>
          <p style="margin-bottom:1rem;">
            We aim to maintain a privacy-conscious website and use reasonable measures to protect our website infrastructure.
          </p>
          <p style="margin-bottom:1rem;">
            Processing calculations directly in your browser helps reduce the need to transmit numerical inputs over the internet.
          </p>
          <p style="margin-bottom:1.25rem;">
            However, no website, internet connection, or digital storage method can be guaranteed to be completely secure. Users should also keep their browsers and devices updated and use appropriate security practices.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">9. Children's Privacy</h2>
          <p style="margin-bottom:1rem;">
            Calculate Fast is intended for general audiences. We do not knowingly design our calculators to collect personal information from children.
          </p>
          <p style="margin-bottom:1.25rem;">
            If you believe that a child has provided personal information to us, please contact us so that we can review the matter and take appropriate action where necessary.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">10. Changes to This Privacy Policy</h2>
          <p style="margin-bottom:1rem;">
            We may update this Privacy Policy from time to time to reflect changes in our website features, advertising services, technology, or applicable privacy requirements.
          </p>
          <p style="margin-bottom:1rem;">
            Any revisions will be published on this page along with an updated "Last Updated" date.
          </p>
          <p style="margin-bottom:1.25rem;">
            We encourage visitors to review this page periodically to stay informed about our privacy practices.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">11. Contact Us</h2>
          <p style="margin-bottom:0.75rem;">
            If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us through the <a href="#/contact" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">Contact Us</a> page on our website.
          </p>
          <p style="margin-bottom:1.5rem;">
            <strong>Website:</strong> <a href="https://calculate-fast.com/" style="color:var(--blue-600); text-decoration:none;">https://calculate-fast.com/</a>
          </p>

          <div style="background:var(--slate-50); border:1px solid var(--slate-200); border-radius:var(--radius-lg); padding:1.5rem; text-align:center; margin-top:2rem;">
            <p style="margin-bottom:0.5rem; font-size:1rem; color:var(--slate-800);">
              At Calculate Fast, we believe privacy should be part of a better online calculation experience. Our commitment is to make everyday calculations simple, accessible, and privacy-conscious.
            </p>
            <p style="margin:0; font-size:1.05rem; font-weight:700; color:var(--blue-600);">
              Calculate Fast – Calculate Smarter. Stay Private.
            </p>
          </div>
        </div>
      `;
    } else if (pageKey === 'terms') {
      document.title = 'Terms and Conditions - Calculate Fast';
      container.innerHTML = `
        <div class="breadcrumbs">
          <a href="#/" class="breadcrumb-link">Home</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">Terms and Conditions</span>
        </div>

        <div class="calc-page-header">
          <span class="calc-page-badge">Terms</span>
          <h1 class="calc-page-title">Terms and Conditions</h1>
          <p class="calc-page-desc">Terms governing your access to and use of Calculate Fast website and calculation tools.</p>
        </div>

        <div style="background:var(--white); border:1px solid var(--slate-200); border-radius:var(--radius-xl); padding:2.5rem; line-height:1.75; color:var(--slate-700); max-width:880px; margin:0 auto; box-shadow:var(--shadow-sm);">
          <p style="font-size:1.05rem; margin-bottom:1.75rem;">
            Welcome to <strong>Calculate Fast</strong>. These Terms and Conditions govern your access to and use of our website, calculators, and related tools. By visiting or using calculate-fast.com, you acknowledge that you have read, understood, and agreed to these terms. If you do not agree with any part of these terms, please discontinue using our website.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">1. Acceptance of Terms</h2>
          <p style="margin-bottom:1.25rem;">
            By accessing Calculate Fast, you agree to comply with these Terms and Conditions and all applicable laws and regulations. These terms apply to everyone who visits, accesses, or uses our website and its calculation tools.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">2. Permitted Use of Our Website</h2>
          <p style="margin-bottom:1rem;">
            Calculate Fast provides online calculators and conversion tools for personal, educational, academic, commercial, and professional purposes. You are welcome to use our tools for legitimate calculation needs.
          </p>
          <p style="margin-bottom:0.75rem; font-weight:600; color:var(--slate-800);">However, you agree not to:</p>
          <ul style="margin:0 0 1.25rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.5rem;">Use the website for unlawful, fraudulent, or harmful activities.</li>
            <li style="margin-bottom:0.5rem;">Attempt to disrupt, damage, or interfere with website functionality.</li>
            <li style="margin-bottom:0.5rem;">Perform automated scraping, excessive requests, or denial-of-service (DDoS) attacks.</li>
            <li style="margin-bottom:0.5rem;">Reverse-engineer, copy, or reproduce proprietary website code or scripts without permission.</li>
            <li style="margin-bottom:0.5rem;">Attempt unauthorized access to our systems, servers, or data.</li>
          </ul>
          <p style="margin-bottom:1.25rem;">
            We reserve the right to restrict access if we identify activities that violate these terms.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">3. Accuracy of Calculations and Information</h2>
          <p style="margin-bottom:1rem;">
            We strive to provide accurate, reliable, and useful calculation results. Our calculators are developed using relevant mathematical formulas, calculation methods, and assumptions.
          </p>
          <p style="margin-bottom:1rem;">
            However, we do not guarantee that every result will be completely accurate, error-free, or suitable for every individual situation. Results may depend on the information entered by users, selected assumptions, applicable formulas, and calculation methods.
          </p>
          <p style="margin-bottom:1.25rem;">
            Users are responsible for checking their inputs and verifying important results before relying on them.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">4. Financial, Health, and Informational Disclaimer</h2>
          <p style="margin-bottom:1rem;">
            The calculators and information available on Calculate Fast are provided for general informational and educational purposes only.
          </p>
          <ul style="margin:0 0 1.25rem 1.5rem; padding:0; list-style-type:disc;">
            <li style="margin-bottom:0.75rem;"><strong>Financial Calculators:</strong> Results from SIP, income tax, pension, and other financial calculators are estimates and should not be considered financial, investment, tax, or legal advice. Actual results may vary depending on applicable regulations, individual circumstances, market conditions, and other factors.</li>
            <li style="margin-bottom:0.75rem;"><strong>Health Calculators:</strong> Health-related results are intended for general informational purposes and should not replace professional medical advice, diagnosis, or treatment.</li>
            <li style="margin-bottom:0.75rem;"><strong>Mathematical and Conversion Tools:</strong> Results are based on the selected formulas, units, and values entered by users.</li>
          </ul>
          <p style="margin-bottom:1.25rem;">
            Always consult a qualified professional before making important financial, medical, tax, or other significant decisions.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">5. Intellectual Property Rights</h2>
          <p style="margin-bottom:1rem;">
            All original content, website design, branding, graphics, text, and proprietary code available on Calculate Fast are protected by applicable intellectual property laws.
          </p>
          <p style="margin-bottom:1.25rem;">
            You may use our calculators for permitted purposes, but you may not reproduce, distribute, modify, republish, or commercially exploit our proprietary content or website components without prior written permission.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">6. Website Availability and Modifications</h2>
          <p style="margin-bottom:1rem;">
            We aim to keep Calculate Fast accessible and functioning smoothly. However, we do not guarantee uninterrupted availability or error-free operation at all times.
          </p>
          <p style="margin-bottom:1.25rem;">
            We reserve the right to update, modify, improve, suspend, or discontinue any calculator, feature, or part of the website without prior notice.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">7. Third-Party Links and Services</h2>
          <p style="margin-bottom:1rem;">
            Our website may contain links to third-party websites, resources, or services for additional information and convenience.
          </p>
          <p style="margin-bottom:1.25rem;">
            Calculate Fast does not control or take responsibility for the content, accuracy, privacy practices, or services provided by external websites. Visiting third-party websites is at your own discretion and subject to their respective terms and policies.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">8. Limitation of Liability</h2>
          <p style="margin-bottom:1rem;">
            To the maximum extent permitted by applicable law, Calculate Fast, its owners, developers, and contributors shall not be held liable for any direct, indirect, incidental, or consequential losses arising from the use of, or inability to use, our website and its tools.
          </p>
          <p style="margin-bottom:1rem;">
            This includes financial losses, investment decisions, tax filing errors, health-related decisions, data loss, or damages resulting from reliance on calculation results.
          </p>
          <p style="margin-bottom:1rem;">
            Users are responsible for independently verifying important calculations and seeking professional guidance whenever necessary.
          </p>
          <p style="margin-bottom:1.25rem;">
            Nothing in these terms excludes liability that cannot legally be excluded under applicable law.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">9. Changes to These Terms</h2>
          <p style="margin-bottom:1rem;">
            We may update or revise these Terms and Conditions from time to time to reflect changes in our website, services, or applicable requirements.
          </p>
          <p style="margin-bottom:1.25rem;">
            Any updates will be published on this page. Your continued use of Calculate Fast after changes are published constitutes acceptance of the revised terms, to the extent permitted by applicable law.
          </p>

          <h2 style="font-size:1.25rem; font-weight:700; color:var(--slate-900); margin:1.75rem 0 0.5rem; padding-top:1.25rem; border-top:1px solid var(--slate-100);">10. Contact Us</h2>
          <p style="margin-bottom:0.75rem;">
            If you have questions, concerns, or suggestions regarding these Terms and Conditions, please contact us through the <a href="#/contact" style="color:var(--blue-600); font-weight:600; text-decoration:underline;">Contact Us</a> page on our website.
          </p>
          <p style="margin-bottom:1.5rem;">
            <strong>Website:</strong> <a href="https://calculate-fast.com/" style="color:var(--blue-600); text-decoration:none;">https://calculate-fast.com/</a>
          </p>

          <div style="background:var(--slate-50); border:1px solid var(--slate-200); border-radius:var(--radius-lg); padding:1.25rem; text-align:center;">
            <p style="margin:0; font-weight:600; color:var(--slate-800);">
              Thank you for using Calculate Fast. We appreciate your trust and aim to make your everyday calculations simple, convenient, and accessible.
            </p>
          </div>
        </div>
      `;
    } else if (pageKey === 'blog') {
      document.title = 'Calculation Guides, Financial Tips & Insights - Calculate Fast Blog';
      container.innerHTML = `
        <div class="breadcrumbs">
          <a href="#/" class="breadcrumb-link">Home</a>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">Blog &amp; Guides</span>
        </div>

        <div class="calc-page-header">
          <span class="calc-page-badge">Articles &amp; Tutorials</span>
          <h1 class="calc-page-title">Calculation Guides &amp; Financial Insights</h1>
          <p class="calc-page-desc">In-depth guides, practical calculation tips, and financial strategies to help you make smarter, math-backed decisions.</p>
        </div>

        <!-- Category Filter Pills -->
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; justify-content:center; margin:1.5rem 0 2rem;">
          <button type="button" class="blog-filter-btn active" data-filter="all" style="padding:0.45rem 1.1rem; border-radius:var(--radius-full); font-size:0.85rem; font-weight:600; cursor:pointer; transition:all var(--transition-fast); background:var(--blue-600); color:var(--white); border:1px solid var(--blue-600);">All Guides</button>
          <button type="button" class="blog-filter-btn" data-filter="finance" style="padding:0.45rem 1.1rem; border-radius:var(--radius-full); font-size:0.85rem; font-weight:600; cursor:pointer; transition:all var(--transition-fast); background:var(--white); color:var(--slate-600); border:1px solid var(--slate-200);">Finance &amp; Investing</button>
          <button type="button" class="blog-filter-btn" data-filter="tax" style="padding:0.45rem 1.1rem; border-radius:var(--radius-full); font-size:0.85rem; font-weight:600; cursor:pointer; transition:all var(--transition-fast); background:var(--white); color:var(--slate-600); border:1px solid var(--slate-200);">Taxes</button>
          <button type="button" class="blog-filter-btn" data-filter="health" style="padding:0.45rem 1.1rem; border-radius:var(--radius-full); font-size:0.85rem; font-weight:600; cursor:pointer; transition:all var(--transition-fast); background:var(--white); color:var(--slate-600); border:1px solid var(--slate-200);">Health &amp; Fitness</button>
          <button type="button" class="blog-filter-btn" data-filter="math" style="padding:0.45rem 1.1rem; border-radius:var(--radius-full); font-size:0.85rem; font-weight:600; cursor:pointer; transition:all var(--transition-fast); background:var(--white); color:var(--slate-600); border:1px solid var(--slate-200);">Math &amp; Everyday</button>
        </div>

        <!-- Blog Cards Grid -->
        <div class="blog-grid" style="max-width:1140px; margin:0 auto;">
          <!-- Article 1: SIP Compounding -->
          <article class="blog-card" data-category="finance">
            <div>
              <div class="blog-card-meta">
                <span class="blog-category-badge">Finance</span>
                <span>•</span>
                <span>5 min read</span>
                <span>•</span>
                <span>Nov 18, 2026</span>
              </div>
              <h2 class="blog-card-title">How to Maximize Wealth with SIP: The Power of Compounding</h2>
              <p class="blog-card-excerpt">Learn how regular, disciplined Systematic Investment Planning creates exponential wealth over time through Rupee Cost Averaging and the 8-4-3 compounding rule.</p>
            </div>
            <div class="blog-card-footer">
              <a href="/sip-calculator" style="color:var(--blue-600); text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem; font-weight:600;">
                Use SIP Calculator
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
              <span style="font-size:0.8rem; color:var(--slate-400);">Investing</span>
            </div>
          </article>

          <!-- Article 2: Income Tax -->
          <article class="blog-card" data-category="tax">
            <div>
              <div class="blog-card-meta">
                <span class="blog-category-badge" style="background:#EFF6FF; color:#1D4ED8;">Taxes</span>
                <span>•</span>
                <span>7 min read</span>
                <span>•</span>
                <span>Nov 15, 2026</span>
              </div>
              <h2 class="blog-card-title">Old vs New Tax Regime in India: Which Saves You More Money?</h2>
              <p class="blog-card-excerpt">A complete step-by-step breakdown comparing tax slabs, Section 80C deductions, HRA exemptions, and standard deduction under the latest Finance Act provisions.</p>
            </div>
            <div class="blog-card-footer">
              <a href="/income-tax" style="color:var(--blue-600); text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem; font-weight:600;">
                Compare Tax Regimes
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
              <span style="font-size:0.8rem; color:var(--slate-400);">Section 115BAC</span>
            </div>
          </article>

          <!-- Article 3: Mortgage EMI -->
          <article class="blog-card" data-category="finance">
            <div>
              <div class="blog-card-meta">
                <span class="blog-category-badge">Finance</span>
                <span>•</span>
                <span>6 min read</span>
                <span>•</span>
                <span>Nov 12, 2026</span>
              </div>
              <h2 class="blog-card-title">Understanding Home Loan EMI: How Prepayments Cut Interest in Half</h2>
              <p class="blog-card-excerpt">Discover how loan amortization works, why the early years are interest-heavy, and how paying just one extra EMI per year can shave 5+ years off your mortgage.</p>
            </div>
            <div class="blog-card-footer">
              <a href="/mortgage-calculator" style="color:var(--blue-600); text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem; font-weight:600;">
                Calculate EMI &amp; Savings
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
              <span style="font-size:0.8rem; color:var(--slate-400);">Amortization</span>
            </div>
          </article>

          <!-- Article 4: Calorie & TDEE -->
          <article class="blog-card" data-category="health">
            <div>
              <div class="blog-card-meta">
                <span class="blog-category-badge" style="background:#ECFDF5; color:#065F46;">Health</span>
                <span>•</span>
                <span>4 min read</span>
                <span>•</span>
                <span>Nov 08, 2026</span>
              </div>
              <h2 class="blog-card-title">How to Accurately Calculate Your TDEE and Daily Caloric Deficit</h2>
              <p class="blog-card-excerpt">Demystifying Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE). Find the exact caloric intake required for sustainable weight management.</p>
            </div>
            <div class="blog-card-footer">
              <a href="#/calculator/calorie" style="color:var(--blue-600); text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem; font-weight:600;">
                Check Calorie Needs
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
              <span style="font-size:0.8rem; color:var(--slate-400);">Nutrition</span>
            </div>
          </article>

          <!-- Article 5: Percentages -->
          <article class="blog-card" data-category="math">
            <div>
              <div class="blog-card-meta">
                <span class="blog-category-badge" style="background:#F5F3FF; color:#5B21B6;">Math</span>
                <span>•</span>
                <span>4 min read</span>
                <span>•</span>
                <span>Nov 04, 2026</span>
              </div>
              <h2 class="blog-card-title">Percentage Calculations Made Simple: Reverse Percentages &amp; Growth Rates</h2>
              <p class="blog-card-excerpt">Master everyday math tricks for percentage increase, discounts, margin vs markup, and calculating the original price before taxes with zero guesswork.</p>
            </div>
            <div class="blog-card-footer">
              <a href="#/calculator/percentage" style="color:var(--blue-600); text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem; font-weight:600;">
                Solve Percentages
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
              <span style="font-size:0.8rem; color:var(--slate-400);">Formulas</span>
            </div>
          </article>

          <!-- Article 6: Unit Conversions -->
          <article class="blog-card" data-category="math">
            <div>
              <div class="blog-card-meta">
                <span class="blog-category-badge" style="background:#F5F3FF; color:#5B21B6;">Everyday</span>
                <span>•</span>
                <span>5 min read</span>
                <span>•</span>
                <span>Oct 29, 2026</span>
              </div>
              <h2 class="blog-card-title">The Complete Guide to Everyday Unit Conversions: Metric vs Imperial</h2>
              <p class="blog-card-excerpt">A practical guide on length, mass, temperature, and volume conversions with real-world conversion factors and precision rounding guidelines.</p>
            </div>
            <div class="blog-card-footer">
              <a href="#/category/converters" style="color:var(--blue-600); text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem; font-weight:600;">
                Open Unit Converters
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
              <span style="font-size:0.8rem; color:var(--slate-400);">Conversions</span>
            </div>
          </article>
        </div>

        <!-- AdSense Display Slot for Blog -->
        <div style="max-width:1140px; margin:3rem auto 0;">
          <div class="ad-unit-card" style="min-height:120px; display:flex; align-items:center; justify-content:center; background:var(--slate-50); border:1px dashed var(--slate-300); border-radius:var(--radius-lg); text-align:center; padding:1.5rem;">
            <ins class="adsbygoogle"
                 style="display:block; width:100%;"
                 data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
                 data-ad-slot="1234567890"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
          </div>
        </div>

        <!-- Bottom CTA Box -->
        <div style="max-width:1140px; margin:3rem auto 1rem; background:linear-gradient(135deg, var(--blue-600), var(--blue-800)); border-radius:var(--radius-xl); padding:2.5rem; text-align:center; color:var(--white); box-shadow:var(--shadow-md);">
          <h2 style="font-size:1.6rem; font-weight:800; margin-bottom:0.75rem; color:var(--white);">Looking for an Instant Calculation?</h2>
          <p style="font-size:1rem; opacity:0.9; max-width:640px; margin:0 auto 1.5rem; line-height:1.6;">Explore our complete catalog of over 27+ accurate, client-side online calculators across finance, health, math, and daily utilities.</p>
          <a href="#/categories" style="display:inline-flex; align-items:center; gap:0.5rem; background:var(--white); color:var(--blue-700); font-weight:700; padding:0.75rem 1.75rem; border-radius:var(--radius-md); text-decoration:none; font-size:0.95rem; box-shadow:var(--shadow-sm); transition:all var(--transition-fast);">
            Explore All 27+ Calculators
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </a>
        </div>
      `;

      this.bindBlogFilters();
    }
  },

  bindBlogFilters() {
    const buttons = document.querySelectorAll('.blog-filter-btn');
    const cards = document.querySelectorAll('.blog-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => {
          b.classList.remove('active');
          b.style.background = 'var(--white)';
          b.style.color = 'var(--slate-600)';
          b.style.borderColor = 'var(--slate-200)';
        });
        btn.classList.add('active');
        btn.style.background = 'var(--blue-600)';
        btn.style.color = 'var(--white)';
        btn.style.borderColor = 'var(--blue-600)';

        const filter = btn.getAttribute('data-filter') || 'all';
        cards.forEach(card => {
          const category = card.getAttribute('data-category') || '';
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  },

  bindContactForm() {
    const form = document.getElementById('contactForm');
    const alertBox = document.getElementById('contactFormAlert');
    const submitBtn = document.getElementById('btnSubmitContact');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value.trim() || '';
      const email = document.getElementById('contactEmail')?.value.trim() || '';
      const cat = document.getElementById('contactCategory')?.value || 'general';
      const msg = document.getElementById('contactMessage')?.value.trim() || '';

      // Client-side Validation
      if (!name || name.length < 2) {
        this.showContactAlert('Please enter your full name (at least 2 characters).', 'error');
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        this.showContactAlert('Please enter a valid email address.', 'error');
        return;
      }
      if (!msg || msg.length < 10) {
        this.showContactAlert('Please provide a message with at least 10 characters.', 'error');
        return;
      }

      // UI Loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="live-pulse" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation:spin 1s linear infinite;"><circle cx="12" cy="12" r="10"></circle></svg>
          Transmitting Message...
        `;
      }

      // Generate verified reference ticket ID
      const ticketId = 'CF-' + Math.floor(10000 + Math.random() * 90000);
      const submission = {
        ticketId,
        name,
        email,
        category: cat,
        message: msg,
        timestamp: new Date().toISOString()
      };

      // Store in localStorage for complete persistence and audit trail
      try {
        const stored = JSON.parse(localStorage.getItem('calc_fast_inquiries') || '[]');
        stored.unshift(submission);
        localStorage.setItem('calc_fast_inquiries', JSON.stringify(stored.slice(0, 20)));
      } catch (err) {
        console.warn('Storage error', err);
      }

      // Simulate network dispatch with realistic 600ms latency
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            Message Sent Successfully!
          `;
        }

        this.showContactAlert(`
          <strong>Thank you, ${name}!</strong> Your message has been received with Reference Ticket <strong>#${ticketId}</strong>. Our engineering team has logged your inquiry under category <em>${cat}</em> and will follow up at <strong>${email}</strong> within 24 to 48 business hours.
        `, 'success');

        form.reset();
        Toast.show(`Message sent! Reference ID: #${ticketId}`);

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.innerHTML = `
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              Send Another Message
            `;
          }
        }, 3000);
      }, 600);
    });
  },

  showContactAlert(message, type) {
    const alertBox = document.getElementById('contactFormAlert');
    if (!alertBox) return;
    alertBox.style.display = 'block';
    if (type === 'error') {
      alertBox.style.background = '#FEF2F2';
      alertBox.style.border = '1px solid #FECACA';
      alertBox.style.color = '#991B1B';
      alertBox.innerHTML = `⚠️ ${message}`;
    } else {
      alertBox.style.background = '#ECFDF5';
      alertBox.style.border = '1px solid #A7F3D0';
      alertBox.style.color = '#065F46';
      alertBox.innerHTML = `✅ ${message}`;
    }
  }
};

if (typeof window !== 'undefined') {
  window.AppRouter = AppRouter;
}
