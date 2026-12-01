(() => {
  const SUPPORTED_LANGS = ['kk', 'ru', 'en'];
  const DEFAULT_LANG = 'en';
  let currentTranslations = {};

  function getBasePath() {
    return window.location.pathname.includes('/pages/') ? '../' : './';
  }

  function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  async function loadTranslations(lang) {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    const url = `${getBasePath()}i18n/${safeLang}.json`;
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (err) {
      console.error('Failed to load translations:', err);
      return null;
    }
  }

  function applyTranslations(dict, lang) {
    if (!dict) return;
    currentTranslations = dict;
    document.documentElement.lang = lang;

    const pageKey = document.body.dataset.page || 'home';
    const pageTitle = getNestedValue(dict, `meta.${pageKey}.title`);
    const pageDesc = getNestedValue(dict, `meta.${pageKey}.description`);
    if (pageTitle) document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && pageDesc) metaDesc.setAttribute('content', pageDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getNestedValue(dict, key);
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = getNestedValue(dict, key);
      if (val !== null) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isSelected = btn.dataset.lang === lang;
      btn.setAttribute('aria-pressed', String(isSelected));
    });
  }

  function safeGetLang() {
    try {
      return localStorage.getItem('lang') || DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  }

  function safeSetLang(lang) {
    try {
      localStorage.setItem('lang', lang);
    } catch {
      // Ignore storage errors when third-party storage is blocked
    }
  }

  async function setLanguage(lang) {
    const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    safeSetLang(safeLang);
    const dict = await loadTranslations(safeLang);
    applyTranslations(dict, safeLang);
  }

  function initMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form || !status) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      status.className = 'form-status';
      if (!name || !email || !message) {
        status.textContent = getNestedValue(currentTranslations, 'contact.validation.empty') || 'Please fill in all fields.';
        status.classList.add('error');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        status.textContent = getNestedValue(currentTranslations, 'contact.validation.email') || 'Please enter a valid email.';
        status.classList.add('error');
        return;
      }

      status.textContent = getNestedValue(currentTranslations, 'contact.validation.success') || 'Message validated! Please use email or LinkedIn to reach me directly.';
      status.classList.add('success');
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initContactForm();

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    const savedLang = safeGetLang();
    setLanguage(savedLang);
  });
})();
