/**
 * Calculate Fast - Unified Search System
 * Real-time instant autocomplete for the homepage hero search box
 * and keyboard-driven spotlight search modal (Ctrl+K / '/').
 */

const SearchModal = {
  activeFilter: 'all',
  highlightedIndex: 0,
  currentResults: [],
  heroFilter: 'all',
  heroHighlightedIndex: 0,
  heroResults: [],

  init() {
    this.bindModalEvents();
    this.bindHeroSearchEvents();
    this.bindGlobalKeyboard();
  },

  bindGlobalKeyboard() {
    // Global listener for Ctrl+K, Cmd+K, and '/'
    window.addEventListener('keydown', (e) => {
      const isInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const heroInput = document.getElementById('heroSearchInput');
        const viewHome = document.getElementById('viewHome');
        const isHomeVisible = viewHome && viewHome.style.display !== 'none';

        if (heroInput && isHomeVisible) {
          heroInput.focus();
          heroInput.select();
          this.openHeroDropdown();
        } else {
          this.toggleModal();
        }
      } else if (e.key === '/' && !isInput) {
        e.preventDefault();
        const heroInput = document.getElementById('heroSearchInput');
        const viewHome = document.getElementById('viewHome');
        const isHomeVisible = viewHome && viewHome.style.display !== 'none';

        if (heroInput && isHomeVisible) {
          heroInput.focus();
          heroInput.select();
          this.openHeroDropdown();
        } else {
          this.openModal();
        }
      }
    });
  },

  /* ==========================================================================
     1. Homepage Hero Search Box with Instant Autocomplete
     ========================================================================== */
  bindHeroSearchEvents() {
    const input = document.getElementById('heroSearchInput');
    const dropdown = document.getElementById('heroSearchDropdown');
    const clearBtn = document.getElementById('heroSearchClear');
    const wrapper = document.getElementById('heroSearchWrapper');
    const searchBtn = document.getElementById('heroSearchBtn');
    if (!input || !dropdown) return;

    // Focus & Input
    input.addEventListener('focus', () => {
      this.openHeroDropdown();
    });

    input.addEventListener('input', (e) => {
      const val = e.target.value;
      if (clearBtn) clearBtn.style.display = val ? 'flex' : 'none';
      this.queryHero(val);
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        input.value = '';
        clearBtn.style.display = 'none';
        input.focus();
        this.queryHero('');
      });
    }

    if (searchBtn) {
      searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.heroResults.length > 0) {
          const target = this.heroResults[this.heroHighlightedIndex] || this.heroResults[0];
          if (target) {
            const targetHref = window.getCalculatorHref ? window.getCalculatorHref(target.slug) : `#/calculator/${target.slug}`;
            if (targetHref.startsWith('#')) {
              window.location.hash = targetHref;
            } else {
              window.location.href = targetHref;
            }
            this.closeHeroDropdown();
          }
        } else {
          input.focus();
        }
      });
    }

    // Keyboard navigation
    input.addEventListener('keydown', (e) => {
      this.handleHeroKeyboard(e);
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (wrapper && !wrapper.contains(e.target)) {
        this.closeHeroDropdown();
      }
    });

    // Category filter tags in dropdown
    const filterTags = document.querySelectorAll('#heroSearchFilters .search-filter-tag');
    filterTags.forEach(tag => {
      tag.addEventListener('click', (e) => {
        e.stopPropagation();
        filterTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        this.heroFilter = tag.getAttribute('data-cat') || 'all';
        this.queryHero(input.value);
      });
    });

    // Quick suggestion chips in dropdown
    const chips = document.querySelectorAll('.hero-suggestion-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        e.stopPropagation();
        const term = chip.getAttribute('data-search') || chip.textContent.trim();
        input.value = term;
        if (clearBtn) clearBtn.style.display = 'flex';
        input.focus();
        this.queryHero(term);
      });
    });
  },

  openHeroDropdown() {
    const dropdown = document.getElementById('heroSearchDropdown');
    const input = document.getElementById('heroSearchInput');
    if (dropdown) {
      dropdown.style.display = 'block';
      this.queryHero(input ? input.value : '');
    }
  },

  closeHeroDropdown() {
    const dropdown = document.getElementById('heroSearchDropdown');
    if (dropdown) dropdown.style.display = 'none';
  },

  queryHero(searchTerm) {
    const term = (searchTerm || '').trim().toLowerCase();
    const list = document.getElementById('heroSearchResults');
    const suggestionsWrap = document.getElementById('heroQuickSuggestions');
    if (!list || !window.CALCULATORS) return;

    if (suggestionsWrap) {
      suggestionsWrap.style.display = term ? 'none' : 'flex';
    }

    let filtered = window.CALCULATORS.filter(calc => {
      if (this.heroFilter !== 'all' && calc.category !== this.heroFilter) {
        return false;
      }
      if (!term) return true;

      const titleMatch = calc.title.toLowerCase().includes(term);
      const shortMatch = calc.shortTitle && calc.shortTitle.toLowerCase().includes(term);
      const descMatch = calc.description.toLowerCase().includes(term);
      const tagMatch = calc.tags && calc.tags.some(t => t.toLowerCase().includes(term));
      const catMatch = calc.category.toLowerCase().includes(term);
      return titleMatch || shortMatch || descMatch || tagMatch || catMatch;
    });

    // Prioritize popular calculators
    if (!term) {
      const topSlugs = ['sip', 'income-tax', 'mortgage', 'loan', 'standard', 'bmi', 'percentage', 'length-converter'];
      filtered.sort((a, b) => {
        const aIndex = topSlugs.indexOf(a.slug);
        const bIndex = topSlugs.indexOf(b.slug);
        if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
        if (aIndex !== -1) return -1;
        if (bIndex !== -1) return 1;
        return 0;
      });
      filtered = filtered.slice(0, 8);
    } else {
      filtered = filtered.slice(0, 10);
    }

    this.heroResults = filtered;
    this.heroHighlightedIndex = 0;

    if (filtered.length === 0) {
      list.innerHTML = `
        <div style="padding:1.75rem 1rem; text-align:center; color:var(--slate-400);">
          <div style="font-size:1.4rem; margin-bottom:0.35rem;">🔍</div>
          <p style="font-weight:700; color:var(--slate-700); font-size:0.92rem; margin-bottom:0.25rem;">No calculators found</p>
          <p style="font-size:0.82rem; color:var(--slate-500);">Try searching "SIP", "Income Tax", "Loan EMI", "BMI", "Tape", or "Length".</p>
        </div>
      `;
      return;
    }

    list.innerHTML = filtered.map((calc, idx) => {
      // Highlight matching keyword
      let displayTitle = calc.title;
      if (term) {
        const regex = new RegExp(`(${term.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&')})`, 'gi');
        displayTitle = calc.title.replace(regex, '<span style="color:var(--blue-600); font-weight:800; text-decoration:underline;">$1</span>');
      }

      return `
        <a href="${window.getCalculatorHref ? window.getCalculatorHref(calc.slug) : `#/calculator/${calc.slug}`}" class="header-search-item ${idx === 0 ? 'highlighted' : ''}" data-index="${idx}">
          <div class="search-item-icon">${calc.icon}</div>
          <div class="search-item-info">
            <div class="search-item-title-row">
              <span class="search-item-title">${displayTitle}</span>
              <span class="search-item-cat">${calc.category}</span>
            </div>
            <div class="search-item-desc">${calc.description}</div>
          </div>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--slate-400); flex-shrink:0; margin-top:4px;"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </a>
      `;
    }).join('');

    list.querySelectorAll('.header-search-item').forEach(item => {
      item.addEventListener('click', () => {
        this.closeHeroDropdown();
      });
    });
  },

  handleHeroKeyboard(e) {
    const items = document.querySelectorAll('#heroSearchResults .header-search-item');
    if (!items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.heroHighlightedIndex = (this.heroHighlightedIndex + 1) % items.length;
      this.updateHeroHighlight(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.heroHighlightedIndex = (this.heroHighlightedIndex - 1 + items.length) % items.length;
      this.updateHeroHighlight(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[this.heroHighlightedIndex]) {
        items[this.heroHighlightedIndex].click();
        this.closeHeroDropdown();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      this.closeHeroDropdown();
    }
  },

  updateHeroHighlight(items) {
    items.forEach((item, idx) => {
      if (idx === this.heroHighlightedIndex) {
        item.classList.add('highlighted');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('highlighted');
      }
    });
  },

  /* ==========================================================================
     2. Spotlight Modal (Mobile, Navbar Search Button & Shortcuts)
     ========================================================================== */
  bindModalEvents() {
    const backdrop = document.getElementById('searchModalBackdrop');
    const input = document.getElementById('searchModalInput');
    const triggers = document.querySelectorAll('.js-open-search');
    const escBtn = document.getElementById('btnSearchEsc');

    triggers.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openModal();
      });
    });

    if (escBtn) escBtn.addEventListener('click', () => this.closeModal());
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.closeModal();
      });
    }

    if (input) {
      input.addEventListener('input', (e) => this.queryModal(e.target.value));
      input.addEventListener('keydown', (e) => this.handleModalKeyboard(e));
    }

    const filterPills = document.querySelectorAll('.search-filter-pill');
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        filterPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.activeFilter = pill.getAttribute('data-cat') || 'all';
        if (input) this.queryModal(input.value);
      });
    });
  },

  openModal() {
    const backdrop = document.getElementById('searchModalBackdrop');
    const input = document.getElementById('searchModalInput');
    if (!backdrop) return;
    backdrop.classList.add('open');
    if (input) {
      input.value = '';
      input.focus();
      this.queryModal('');
    }
  },

  closeModal() {
    const backdrop = document.getElementById('searchModalBackdrop');
    if (backdrop) backdrop.classList.remove('open');
  },

  toggleModal() {
    const backdrop = document.getElementById('searchModalBackdrop');
    if (backdrop && backdrop.classList.contains('open')) {
      this.closeModal();
    } else {
      this.openModal();
    }
  },

  queryModal(searchTerm) {
    const term = (searchTerm || '').trim().toLowerCase();
    const resultsContainer = document.getElementById('searchModalResults');
    if (!resultsContainer || !window.CALCULATORS) return;

    let filtered = window.CALCULATORS.filter(calc => {
      if (this.activeFilter !== 'all' && calc.category !== this.activeFilter) {
        return false;
      }
      if (!term) return true;
      const titleMatch = calc.title.toLowerCase().includes(term);
      const shortMatch = calc.shortTitle && calc.shortTitle.toLowerCase().includes(term);
      const descMatch = calc.description.toLowerCase().includes(term);
      const tagMatch = calc.tags && calc.tags.some(t => t.toLowerCase().includes(term));
      const catMatch = calc.category.toLowerCase().includes(term);
      return titleMatch || shortMatch || descMatch || tagMatch || catMatch;
    });

    this.currentResults = filtered;
    this.highlightedIndex = 0;

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `
        <div style="text-align:center; padding:2.5rem 1rem; color:var(--slate-400);">
          <p style="font-weight:700; color:var(--slate-700); margin-bottom:0.25rem;">No calculators found</p>
          <p style="font-size:0.85rem;">Try searching for "SIP", "Tax", "Loan", "BMI", "Percentage", or "Unit Converter".</p>
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = filtered.map((calc, idx) => `
      <a href="${window.getCalculatorHref ? window.getCalculatorHref(calc.slug) : `#/calculator/${calc.slug}`}" class="search-result-item ${idx === 0 ? 'highlighted' : ''}" data-index="${idx}">
        <div class="search-result-left">
          <div class="search-result-icon">${calc.icon}</div>
          <div>
            <div class="search-result-title">${calc.title}</div>
            <div class="search-result-desc">${calc.description}</div>
          </div>
        </div>
        <span class="search-result-tag">${calc.category}</span>
      </a>
    `).join('');

    resultsContainer.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        this.closeModal();
      });
    });
  },

  handleModalKeyboard(e) {
    const items = document.querySelectorAll('.search-result-item');
    if (!items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.highlightedIndex = (this.highlightedIndex + 1) % items.length;
      this.updateModalHighlight(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.highlightedIndex = (this.highlightedIndex - 1 + items.length) % items.length;
      this.updateModalHighlight(items);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (items[this.highlightedIndex]) {
        items[this.highlightedIndex].click();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      this.closeModal();
    }
  },

  updateModalHighlight(items) {
    items.forEach((item, idx) => {
      if (idx === this.highlightedIndex) {
        item.classList.add('highlighted');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('highlighted');
      }
    });
  }
};

if (typeof window !== 'undefined') {
  window.SearchModal = SearchModal;
}
