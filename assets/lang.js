(function () {
  'use strict';
  const KEY = 'az_site_lang';
  function getLang() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'pt' || saved === 'en') return saved;
    } catch (e) {}
    const nav = (navigator.language || 'pt').toLowerCase();
    return nav.startsWith('pt') ? 'pt' : 'en';
  }
  function apply(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('[data-lang]').forEach(el => {
      el.hidden = el.getAttribute('data-lang') !== lang;
    });
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.textContent = lang === 'pt' ? 'EN / English' : 'PT / Português';
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', () => {
    let cur = getLang();
    apply(cur);
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        cur = cur === 'pt' ? 'en' : 'pt';
        apply(cur);
      });
    });
  });
})();
