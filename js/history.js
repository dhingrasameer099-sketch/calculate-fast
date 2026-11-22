/**
 * Calculate Fast - History Manager & Toast System
 * Stores calculation records in localStorage and provides toast notifications.
 */

const HistoryManager = {
  STORAGE_KEY: 'calc_fast_history_v1',
  maxItems: 30,

  getAll() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('Could not read history from localStorage', e);
      return [];
    }
  },

  add({ calculatorTitle, resultText, inputsSummary }) {
    const list = this.getAll();
    const entry = {
      id: Date.now().toString(),
      calculatorTitle,
      resultText,
      inputsSummary,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    list.unshift(entry);
    if (list.length > this.maxItems) {
      list.pop();
    }

    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(list));
      this.updateBadge();
      this.renderDrawer();
      Toast.show(`Saved to history`, 'success');
    } catch (e) {
      console.warn('Could not write history to localStorage', e);
    }
  },

  clear() {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      this.updateBadge();
      this.renderDrawer();
      Toast.show('History cleared');
    } catch (e) {
      console.warn(e);
    }
  },

  updateBadge() {
    const badge = document.getElementById('historyBadge');
    if (badge) {
      const count = this.getAll().length;
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  },

  renderDrawer() {
    const container = document.getElementById('historyDrawerList');
    if (!container) return;

    const list = this.getAll();
    if (list.length === 0) {
      container.innerHTML = `
        <div class="history-empty">
          <svg class="history-empty-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 14 14"></polyline>
          </svg>
          <p style="font-weight:600; color:var(--slate-600); margin-bottom:0.25rem;">No calculations yet</p>
          <p style="font-size:0.8rem;">Your recent calculations will be automatically saved here.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(item => `
      <div class="history-item">
        <div class="history-item-top">
          <span class="history-item-title">${item.calculatorTitle}</span>
          <span class="history-item-time">${item.timestamp}</span>
        </div>
        <div class="history-item-val">${item.resultText}</div>
        <div class="history-item-inputs">${item.inputsSummary || ''}</div>
      </div>
    `).join('');
  },

  init() {
    this.updateBadge();
    this.renderDrawer();

    const drawerBackdrop = document.getElementById('historyDrawerBackdrop');
    const triggerBtn = document.getElementById('btnOpenHistory');
    const closeBtn = document.getElementById('btnCloseHistory');
    const clearBtn = document.getElementById('btnClearHistory');

    if (triggerBtn && drawerBackdrop) {
      triggerBtn.addEventListener('click', () => {
        drawerBackdrop.classList.add('open');
        this.renderDrawer();
      });
    }

    if (closeBtn && drawerBackdrop) {
      closeBtn.addEventListener('click', () => {
        drawerBackdrop.classList.remove('open');
      });
    }

    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', (e) => {
        if (e.target === drawerBackdrop) {
          drawerBackdrop.classList.remove('open');
        }
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        this.clear();
      });
    }
  }
};

const Toast = {
  show(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 200ms ease';
      setTimeout(() => toast.remove(), 250);
    }, 2400);
  }
};

if (typeof window !== 'undefined') {
  window.HistoryManager = HistoryManager;
  window.Toast = Toast;
}
