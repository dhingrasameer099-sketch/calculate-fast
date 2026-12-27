/**
 * Calculate Fast - Cookie Consent & Preferences Manager
 * Manages versioned user consent, accessible banner/modal UI, and consent-gated third-party scripts.
 */
(function () {
  const STORAGE_KEY = 'calculate_fast_cookie_consent';
  const CONSENT_VERSION = '1.0';
  let inMemoryConsent = null;
  let lastFocusedEl = null;
  let adSenseLoaded = false;

  const defaultConsent = () => ({
    version: CONSENT_VERSION,
    status: 'unset',
    necessary: true,
    functional: false,
    analytics: false,
    advertising: false,
    timestamp: null
  });

  const isValidConsent = (obj) => {
    return Boolean(
      obj &&
      typeof obj === 'object' &&
      obj.version === CONSENT_VERSION &&
      obj.necessary === true &&
      typeof obj.functional === 'boolean' &&
      typeof obj.analytics === 'boolean' &&
      typeof obj.advertising === 'boolean' &&
      (obj.status === 'accepted_all' || obj.status === 'rejected_optional' || obj.status === 'customized') &&
      typeof obj.timestamp === 'string' &&
      obj.timestamp.length > 0
    );
  };

  const readStoredConsent = () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return inMemoryConsent;
      const parsed = JSON.parse(raw);
      return isValidConsent(parsed) ? parsed : null;
    } catch (e) {
      return inMemoryConsent;
    }
  };

  const writeStoredConsent = (record) => {
    inMemoryConsent = record;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch (e) {
      // localStorage unavailable or blocked; in-memory fallback preserves session state
    }
  };

  const getAdSenseClient = () => {
    const ins = document.querySelector('ins.adsbygoogle[data-ad-client]');
    if (!ins) return null;
    const client = (ins.getAttribute('data-ad-client') || '').trim();
    if (!client || client.includes('XXXX')) return null;
    return client;
  };

  const applyConsent = (record) => {
    if (!record) return;
    window.CookieConsent.adSenseConsentGranted = Boolean(record.advertising);
    window.CookieConsent.analyticsConsentGranted = Boolean(record.analytics);
    window.CookieConsent.functionalConsentGranted = Boolean(record.functional);

    if (record.advertising && !adSenseLoaded) {
      const client = getAdSenseClient();
      if (client && !document.querySelector('script[data-cf-adsense="true"]')) {
        const script = document.createElement('script');
        script.async = true;
        script.crossOrigin = 'anonymous';
        script.setAttribute('data-cf-adsense', 'true');
        script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
        document.head.appendChild(script);
        adSenseLoaded = true;
      }
    }

    try {
      window.dispatchEvent(new CustomEvent('cf:cookie-consent-updated', { detail: record }));
    } catch (e) {
      // Ignore CustomEvent issues in legacy environments
    }
  };

  const buildBannerHtml = () => `
    <div class="cf-cookie-banner" id="cfCookieBanner" role="dialog" aria-modal="false" aria-labelledby="cfCookieBannerTitle" aria-describedby="cfCookieBannerDesc">
      <div class="cf-cookie-banner-inner">
        <div class="cf-cookie-banner-copy">
          <div class="cf-cookie-banner-title" id="cfCookieBannerTitle">We Value Your Privacy</div>
          <p class="cf-cookie-banner-desc" id="cfCookieBannerDesc">
            Calculate Fast uses essential cookies to ensure the website works properly. With your permission, we may also use optional cookies to improve your experience, understand website usage, and support advertising. You can accept all cookies, reject optional cookies, or customize your preferences.
          </p>
        </div>
        <div class="cf-cookie-banner-actions">
          <button type="button" class="cf-cookie-btn cf-cookie-btn-ghost" id="cfCookieCustomize">Customize</button>
          <button type="button" class="cf-cookie-btn cf-cookie-btn-secondary" id="cfCookieRejectOptional">Reject Optional</button>
          <button type="button" class="cf-cookie-btn cf-cookie-btn-primary" id="cfCookieAcceptAll">Accept All</button>
        </div>
      </div>
    </div>
  `;

  const buildModalHtml = () => `
    <div class="cf-cookie-modal-backdrop" id="cfCookieModalBackdrop" aria-hidden="true">
      <div class="cf-cookie-modal" id="cfCookieModal" role="dialog" aria-modal="true" aria-labelledby="cfCookieModalTitle" aria-describedby="cfCookieModalIntro">
        <div class="cf-cookie-modal-header">
          <div>
            <h2 class="cf-cookie-modal-title" id="cfCookieModalTitle">Cookie Preferences</h2>
            <p class="cf-cookie-modal-intro" id="cfCookieModalIntro">Manage your privacy preferences for Calculate Fast. Essential cookies remain active to keep the site functional.</p>
          </div>
          <button type="button" class="cf-cookie-modal-close" id="cfCookieModalClose" aria-label="Close cookie preferences">&times;</button>
        </div>

        <div class="cf-cookie-modal-body">
          <div class="cf-cookie-category">
            <div class="cf-cookie-cat-head">
              <div>
                <div class="cf-cookie-cat-title">Strictly Necessary Cookies</div>
                <span class="cf-cookie-badge-always">Always Enabled</span>
              </div>
              <label class="cf-switch" aria-label="Strictly Necessary Cookies always enabled">
                <input type="checkbox" id="cfToggleNecessary" checked disabled>
                <span class="cf-switch-slider"></span>
              </label>
            </div>
            <p class="cf-cookie-cat-desc">Required for essential website functionality, security, and remembering your cookie consent preferences. Cannot be disabled.</p>
          </div>

          <div class="cf-cookie-category">
            <div class="cf-cookie-cat-head">
              <div class="cf-cookie-cat-title">Functional Cookies</div>
              <label class="cf-switch" for="cfToggleFunctional">
                <input type="checkbox" id="cfToggleFunctional">
                <span class="cf-switch-slider"></span>
              </label>
            </div>
            <p class="cf-cookie-cat-desc">Optional. Used for additional convenience and enhanced functionality where applicable. Disabled by default until consent is provided.</p>
          </div>

          <div class="cf-cookie-category">
            <div class="cf-cookie-cat-head">
              <div class="cf-cookie-cat-title">Analytics Cookies</div>
              <label class="cf-switch" for="cfToggleAnalytics">
                <input type="checkbox" id="cfToggleAnalytics">
                <span class="cf-switch-slider"></span>
              </label>
            </div>
            <p class="cf-cookie-cat-desc">Optional. Used to understand website traffic, visitor behavior, and website performance when analytics tools are enabled. Disabled by default.</p>
          </div>

          <div class="cf-cookie-category">
            <div class="cf-cookie-cat-head">
              <div class="cf-cookie-cat-title">Advertising Cookies</div>
              <label class="cf-switch" for="cfToggleAdvertising">
                <input type="checkbox" id="cfToggleAdvertising">
                <span class="cf-switch-slider"></span>
              </label>
            </div>
            <p class="cf-cookie-cat-desc">Optional. Used for advertising-related functionality, personalization, and measurement via Google AdSense where applicable. Disabled by default.</p>
          </div>
        </div>

        <div class="cf-cookie-modal-footer">
          <button type="button" class="cf-cookie-btn cf-cookie-btn-secondary" id="cfCookieModalRejectOptional">Reject Optional</button>
          <button type="button" class="cf-cookie-btn cf-cookie-btn-ghost" id="cfCookieSavePrefs">Save My Preferences</button>
          <button type="button" class="cf-cookie-btn cf-cookie-btn-primary" id="cfCookieModalAcceptAll">Accept All</button>
        </div>
      </div>
    </div>
  `;

  const ensureUiMounted = () => {
    if (!document.getElementById('cfCookieModalBackdrop')) {
      document.body.insertAdjacentHTML('beforeend', buildModalHtml());
      bindModalEvents();
    }
  };

  const hideBanner = () => {
    const banner = document.getElementById('cfCookieBanner');
    if (banner) {
      banner.classList.remove('open');
      banner.style.display = 'none';
    }
  };

  const showBanner = () => {
    if (!document.getElementById('cfCookieBanner')) {
      document.body.insertAdjacentHTML('beforeend', buildBannerHtml());
      document.getElementById('cfCookieAcceptAll')?.addEventListener('click', () => CookieConsent.acceptAll());
      document.getElementById('cfCookieRejectOptional')?.addEventListener('click', () => CookieConsent.rejectOptional());
      document.getElementById('cfCookieCustomize')?.addEventListener('click', () => CookieConsent.openPreferences());
    }
    const banner = document.getElementById('cfCookieBanner');
    if (banner) {
      banner.style.display = 'block';
      banner.classList.add('open');
    }
  };

  const closePreferences = () => {
    const backdrop = document.getElementById('cfCookieModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  };

  const bindModalEvents = () => {
    const backdrop = document.getElementById('cfCookieModalBackdrop');
    if (!backdrop) return;

    document.getElementById('cfCookieModalClose')?.addEventListener('click', closePreferences);
    document.getElementById('cfCookieSavePrefs')?.addEventListener('click', () => {
      const f = Boolean(document.getElementById('cfToggleFunctional')?.checked);
      const a = Boolean(document.getElementById('cfToggleAnalytics')?.checked);
      const ad = Boolean(document.getElementById('cfToggleAdvertising')?.checked);
      CookieConsent.savePreferences({ functional: f, analytics: a, advertising: ad });
    });
    document.getElementById('cfCookieModalAcceptAll')?.addEventListener('click', () => CookieConsent.acceptAll());
    document.getElementById('cfCookieModalRejectOptional')?.addEventListener('click', () => CookieConsent.rejectOptional());

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePreferences();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) {
        closePreferences();
      }
    });
  };

  const injectFooterTrigger = () => {
    const legalLinks = document.querySelector('.footer-legal-links');
    if (legalLinks && !document.getElementById('cfFooterCookiePrefs')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'cfFooterCookiePrefs';
      btn.className = 'footer-link cf-cookie-prefs-trigger';
      btn.textContent = 'Cookie Preferences';
      btn.setAttribute('data-open-cookie-preferences', 'true');
      legalLinks.appendChild(btn);
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-cookie-preferences]');
      if (trigger) {
        e.preventDefault();
        CookieConsent.openPreferences();
      }
    });
  };

  const CookieConsent = {
    STORAGE_KEY,
    CONSENT_VERSION,
    adSenseConsentGranted: false,
    analyticsConsentGranted: false,
    functionalConsentGranted: false,

    getConsent() {
      return readStoredConsent() || defaultConsent();
    },

    hasConsent() {
      return isValidConsent(readStoredConsent());
    },

    acceptAll() {
      const record = {
        version: CONSENT_VERSION,
        status: 'accepted_all',
        necessary: true,
        functional: true,
        analytics: true,
        advertising: true,
        timestamp: new Date().toISOString()
      };
      writeStoredConsent(record);
      applyConsent(record);
      hideBanner();
      closePreferences();
      if (window.Toast) window.Toast.show('All cookie preferences saved.');
      return record;
    },

    rejectOptional() {
      const record = {
        version: CONSENT_VERSION,
        status: 'rejected_optional',
        necessary: true,
        functional: false,
        analytics: false,
        advertising: false,
        timestamp: new Date().toISOString()
      };
      writeStoredConsent(record);
      applyConsent(record);
      hideBanner();
      closePreferences();
      if (window.Toast) window.Toast.show('Optional cookies rejected. Only essential cookies active.');
      return record;
    },

    savePreferences({ functional = false, analytics = false, advertising = false } = {}) {
      const record = {
        version: CONSENT_VERSION,
        status: 'customized',
        necessary: true,
        functional: Boolean(functional),
        analytics: Boolean(analytics),
        advertising: Boolean(advertising),
        timestamp: new Date().toISOString()
      };
      writeStoredConsent(record);
      applyConsent(record);
      hideBanner();
      closePreferences();
      if (window.Toast) window.Toast.show('Cookie preferences saved.');
      return record;
    },

    clearConsent() {
      inMemoryConsent = null;
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        // Ignore storage errors
      }
      this.adSenseConsentGranted = false;
      this.analyticsConsentGranted = false;
      this.functionalConsentGranted = false;
      showBanner();
    },

    openPreferences() {
      ensureUiMounted();
      const current = this.getConsent();
      const elF = document.getElementById('cfToggleFunctional');
      const elA = document.getElementById('cfToggleAnalytics');
      const elAd = document.getElementById('cfToggleAdvertising');
      if (elF) elF.checked = Boolean(current.functional);
      if (elA) elA.checked = Boolean(current.analytics);
      if (elAd) elAd.checked = Boolean(current.advertising);

      lastFocusedEl = document.activeElement;
      const backdrop = document.getElementById('cfCookieModalBackdrop');
      if (backdrop) {
        backdrop.classList.add('open');
        backdrop.setAttribute('aria-hidden', 'false');
        document.getElementById('cfCookieModalClose')?.focus();
      }
    },

    init() {
      ensureUiMounted();
      injectFooterTrigger();
      const saved = readStoredConsent();
      if (isValidConsent(saved)) {
        applyConsent(saved);
        hideBanner();
      } else {
        showBanner();
      }
    }
  };

  window.CookieConsent = CookieConsent;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => CookieConsent.init());
  } else {
    CookieConsent.init();
  }
})();
