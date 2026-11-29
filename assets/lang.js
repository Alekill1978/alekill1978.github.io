(function () {
  'use strict';
  const KEY = 'az_site_lang';
  const LANGS = ['pt', 'en', 'es'];
  const LABELS = { pt: 'PT', en: 'EN', es: 'ES' };

  function getLang() {
    try {
      const saved = localStorage.getItem(KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (e) {}
    const nav = (navigator.language || 'pt').toLowerCase().slice(0, 2);
    return nav === 'pt' ? 'pt' : nav === 'es' ? 'es' : 'en';
  }

  function apply(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.querySelectorAll('[data-lang]').forEach(el => {
      const hasTarget = el.parentElement && el.parentElement.querySelector('[data-lang="' + lang + '"]');
      const effective = hasTarget ? lang : (lang === 'es' && el.parentElement?.querySelector('[data-lang="en"]') ? 'en' : 'pt');
      el.hidden = el.getAttribute('data-lang') !== effective;
    });
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
      btn.textContent = LABELS[lang] + ' ▾ (' + LABELS[next] + ')';
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    let cur = getLang();
    apply(cur);
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        cur = LANGS[(LANGS.indexOf(cur) + 1) % LANGS.length];
        apply(cur);
      });
    });
  });
})();
