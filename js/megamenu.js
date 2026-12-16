/**
 * Calculate Fast - Mega-Menu & Navigation Interactions
 * Full World Currency System supporting currencies of every country.
 */

const Navigation = {
  activeCurrency: '$',
  activeCurrencyCode: 'USD',

  init() {
    this.initScrollListener();
    this.initMegaMenu();
    this.initMobileDrawer();
    this.initCurrencyPreference();
    this.initFAQ();
  },

  initFAQ() {
    const faqButtons = document.querySelectorAll('.faq-question-btn');
    if (!faqButtons.length) return;

    faqButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const isOpen = item.classList.contains('open');
        item.classList.toggle('open');
        btn.setAttribute('aria-expanded', !isOpen);
      });
    });
  },

  initScrollListener() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  },

  initMegaMenu() {
    const dropdowns = document.querySelectorAll('.nav-item-dropdown');
    if (!dropdowns.length) return;

    dropdowns.forEach(dropdown => {
      dropdown.addEventListener('mouseenter', () => {
        dropdowns.forEach(d => { if (d !== dropdown) d.classList.remove('open'); });
        dropdown.classList.add('open');
      });

      dropdown.addEventListener('mouseleave', () => {
        dropdown.classList.remove('open');
      });

      // Click on dropdown link closes it after navigation
      const links = dropdown.querySelectorAll('a');
      links.forEach(l => {
        l.addEventListener('click', () => {
          dropdown.classList.remove('open');
        });
      });
    });

    // Close all dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-item-dropdown')) {
        dropdowns.forEach(d => d.classList.remove('open'));
      }
    });
  },

  initMobileDrawer() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    const closeBtn = document.getElementById('btnCloseMobileNav');

    if (!mobileBtn || !mobileDrawer) return;
    if (mobileDrawer.dataset.drawerBound === '1') return;
    mobileDrawer.dataset.drawerBound = '1';

    let savedBodyOverflow = '';
    let savedHtmlOverflow = '';

    mobileBtn.setAttribute('aria-controls', 'mobileNavDrawer');
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('role', 'dialog');
    mobileDrawer.setAttribute('aria-modal', 'true');
    if (!mobileDrawer.getAttribute('aria-label')) {
      mobileDrawer.setAttribute('aria-label', 'Mobile Navigation');
    }
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileDrawer.inert = true;

    const openDrawer = () => {
      if (mobileDrawer.classList.contains('open')) return;
      savedBodyOverflow = document.body.style.overflow || '';
      savedHtmlOverflow = document.documentElement.style.overflow || '';
      mobileDrawer.classList.add('open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      mobileDrawer.inert = false;
      mobileBtn.setAttribute('aria-expanded', 'true');
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const focusTarget = closeBtn || mobileDrawer.querySelector('a, button, [tabindex]:not([tabindex="-1"])');
      if (focusTarget) {
        setTimeout(() => focusTarget.focus(), 50);
      }
    };

    const closeDrawer = (restoreFocus = true) => {
      if (!mobileDrawer.classList.contains('open')) return;
      mobileDrawer.classList.remove('open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      mobileDrawer.inert = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
      document.documentElement.style.overflow = savedHtmlOverflow;
      document.body.style.overflow = savedBodyOverflow;

      if (restoreFocus && typeof mobileBtn.focus === 'function') {
        mobileBtn.focus();
      }
    };

    mobileBtn.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('open')) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        closeDrawer(true);
      });
    }

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) {
        closeDrawer(true);
      }
    });

    mobileDrawer.addEventListener('wheel', (e) => {
      if (mobileDrawer.classList.contains('open') && !e.target.closest('.history-drawer')) {
        e.preventDefault();
      }
    }, { passive: false });

    mobileDrawer.addEventListener('touchmove', (e) => {
      if (mobileDrawer.classList.contains('open') && !e.target.closest('.history-drawer')) {
        e.preventDefault();
      }
    }, { passive: false });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        e.preventDefault();
        closeDrawer(true);
      }
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeDrawer(false);
      });
    });
  },

  initCurrencyPreference() {
    const savedCode = localStorage.getItem('calc_fast_currency_code') || 'INR';
    const currencies = window.WORLD_CURRENCIES || [];
    const activeCurr = currencies.find(c => c.code === savedCode) || currencies.find(c => c.code === 'USD') || currencies[0] || { symbol: '₹', code: 'INR', flag: '🇮🇳', name: 'Indian Rupee', country: 'India' };

    this.activeCurrency = activeCurr.symbol;
    this.activeCurrencyCode = activeCurr.code;

    this.updateHeaderPill(activeCurr);
    this.populateSelect(currencies);
    this.initCurrencyModal(currencies);
  },

  updateHeaderPill(curr) {
    const flagEl = document.getElementById('headerCurrencyFlag');
    const textEl = document.getElementById('headerCurrencyText');
    if (flagEl) flagEl.textContent = curr.flag;
    if (textEl) textEl.textContent = `${curr.symbol} ${curr.code}`;

    const selectEl = document.getElementById('currencySelector');
    if (selectEl && selectEl.value !== curr.code) {
      selectEl.value = curr.code;
    }
  },

  setCurrency(code) {
    const currencies = window.WORLD_CURRENCIES || [];
    const found = currencies.find(c => c.code === code);
    if (!found) return;

    this.activeCurrency = found.symbol;
    this.activeCurrencyCode = found.code;
    localStorage.setItem('calc_fast_currency', found.symbol);
    localStorage.setItem('calc_fast_currency_code', found.code);

    this.updateHeaderPill(found);

    if (window.Toast) {
      Toast.show(`${found.flag} Currency set to ${found.country}: ${found.name} (${found.symbol} ${found.code})`, 'success');
    }

    // Update active currency in CalculatorUI & re-trigger live recalculation
    if (window.CalculatorUI) {
      window.CalculatorUI.activeCurrency = found.symbol;
      if (typeof window.CalculatorUI.updateCurrencyAcrossDom === 'function') {
        window.CalculatorUI.updateCurrencyAcrossDom(found.symbol, found.code);
      }
    }

    if (window.AppRouter && window.AppRouter.activeCalculator) {
      window.CalculatorUI.render(window.AppRouter.activeCalculator);
    }
  },

  initCurrencyModal(currencies) {
    const btnOpen = document.getElementById('btnOpenCurrencyModal');
    const modalBackdrop = document.getElementById('currencyModalBackdrop');
    const btnClose = document.getElementById('btnCloseCurrencyModal');
    const searchInput = document.getElementById('currencySearchInput');
    const gridContainer = document.getElementById('currencyModalGrid');
    const tabsContainer = document.getElementById('currencyRegionTabs');
    const countEl = document.getElementById('currencyModalCount');

    if (!btnOpen || !modalBackdrop || !gridContainer) return;

    let currentRegion = 'all';
    let searchQuery = '';

    // Bind featured quick-pick chips
    const bindFeaturedChips = () => {
      const featuredChips = document.querySelectorAll('.currency-featured-chip');
      featuredChips.forEach(chip => {
        const code = chip.dataset.code;
        if (code === this.activeCurrencyCode) {
          chip.classList.add('active');
        } else {
          chip.classList.remove('active');
        }
        chip.onclick = (e) => {
          e.preventDefault();
          this.setCurrency(code);
          closeModal();
        };
      });
    };

    const renderGrid = () => {
      bindFeaturedChips();
      const q = searchQuery.toLowerCase().trim();
      const filtered = currencies.filter(c => {
        // Region filter
        if (currentRegion === 'popular' && !c.isPopular) return false;
        if (currentRegion !== 'all' && currentRegion !== 'popular' && c.region !== currentRegion) return false;

        // Search filter
        if (q) {
          const matchCode = c.code.toLowerCase().includes(q);
          const matchName = c.name.toLowerCase().includes(q);
          const matchCountry = c.country.toLowerCase().includes(q);
          const matchSymbol = c.symbol.toLowerCase().includes(q);
          return matchCode || matchName || matchCountry || matchSymbol;
        }
        return true;
      });

      if (countEl) {
        countEl.textContent = `${filtered.length} Currencies Available`;
      }

      if (filtered.length === 0) {
        gridContainer.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 2.5rem 1rem; color: var(--slate-400);">
            <div style="font-size: 2.2rem; margin-bottom: 0.5rem;">🔍</div>
            <div style="font-weight: 600; color: var(--slate-700);">No currencies match "${searchQuery}"</div>
            <div style="font-size: 0.85rem; margin-top: 0.25rem;">Try searching by country name, currency code (e.g. USD, EUR, INR) or symbol.</div>
          </div>
        `;
        return;
      }

      gridContainer.innerHTML = filtered.map(c => {
        const isActive = c.code === this.activeCurrencyCode;
        return `
          <button type="button" class="currency-card ${isActive ? 'active' : ''}" data-code="${c.code}" data-symbol="${c.symbol}" data-flag="${c.flag}" data-country="${c.country}" data-name="${c.name}">
            <span class="currency-card-flag">${c.flag}</span>
            <div class="currency-card-info">
              <div class="currency-card-row1">
                <span class="currency-card-code">${c.code}</span>
                <span class="currency-card-symbol">${c.symbol}</span>
              </div>
              <div class="currency-card-country" title="${c.country}">${c.country}</div>
            </div>
            <svg class="currency-card-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </button>
        `;
      }).join('');

      // Bind card clicks
      gridContainer.querySelectorAll('.currency-card').forEach(card => {
        card.addEventListener('click', () => {
          const code = card.dataset.code;
          this.setCurrency(code);
          closeModal();
        });
      });
    };

    const openModal = () => {
      modalBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
        setTimeout(() => searchInput.focus(), 80);
      }
      renderGrid();
    };

    const closeModal = () => {
      modalBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    };

    btnOpen.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });

    if (btnClose) {
      btnClose.addEventListener('click', closeModal);
    }

    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
        closeModal();
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderGrid();
      });
    }

    if (tabsContainer) {
      tabsContainer.querySelectorAll('.currency-region-tab').forEach(tab => {
        tab.addEventListener('click', () => {
          tabsContainer.querySelectorAll('.currency-region-tab').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          currentRegion = tab.dataset.region || 'all';
          renderGrid();
        });
      });
    }

    // Initial render
    renderGrid();
  },

  populateSelect(currencies) {
    const currencySelect = document.getElementById('currencySelector');
    if (!currencySelect || currencies.length === 0) return;

    const popularList = currencies.filter(c => c.isPopular);
    const otherList = [...currencies].sort((a, b) => a.country.localeCompare(b.country));

    currencySelect.innerHTML = `
      <optgroup label="🌟 Most Popular">
        ${popularList.map(c => `
          <option value="${c.code}" ${c.code === this.activeCurrencyCode ? 'selected' : ''}>
            ${c.flag} ${c.code} (${c.symbol}) - ${c.country}
          </option>
        `).join('')}
      </optgroup>
      <optgroup label="🌍 All World Countries (160+)">
        ${otherList.map(c => `
          <option value="${c.code}" ${c.code === this.activeCurrencyCode ? 'selected' : ''}>
            ${c.flag} ${c.country}: ${c.code} (${c.symbol} - ${c.name})
          </option>
        `).join('')}
      </optgroup>
    `;

    currencySelect.value = this.activeCurrencyCode;

    currencySelect.addEventListener('change', (e) => {
      this.setCurrency(e.target.value);
    });
  }
};

if (typeof window !== 'undefined') {
  window.Navigation = Navigation;
}
