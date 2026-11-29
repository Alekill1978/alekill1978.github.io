(function () {
  'use strict';
  const KEY = 'az_site_lang';
  const LANGS = ['pt', 'en', 'es'];

  // Tradução automática de menus, botões e links fixos da barra superior e cartões
  const UI_DICT = {
    'Início': { en: 'Home', es: 'Inicio' },
    'Suporte': { en: 'Support', es: 'Soporte' },
    'Privacidade': { en: 'Privacy', es: 'Privacidad' },
    'Página do Jogo': { en: 'Game Page', es: 'Página del Juego' },
    'Ver jogo & gameplay': { en: 'View Game & Gameplay', es: 'Ver juego y gameplay' },
    'Ver projeto': { en: 'View Project', es: 'Ver proyecto' },
    'Abrir site': { en: 'Open Site', es: 'Abrir sitio' },
    'Ação · Plataforma · Cyberpunk': { en: 'Action · Platformer · Cyberpunk', es: 'Acción · Plataformas · Cyberpunk' },
    'Metroidvania · Aventura 2D': { en: 'Metroidvania · 2D Adventure', es: 'Metroidvania · Aventura 2D' },
    '3D · Ação & Resgate · Em Desenvolvimento': { en: '3D · Action & Rescue · In Development', es: '3D · Acción y Rescate · En Desarrollo' },
    '← Voltar ao STRYPE': { en: '← Back to STRYPE', es: '← Volver a STRYPE' },
    '← Voltar a Alma e Floquinho': { en: '← Back to Alma e Floquinho', es: '← Volver a Alma y Floquinho' },
    '← Voltar a Planeta Zero Dawn': { en: '← Back to Planeta Zero Dawn', es: '← Volver a Planeta Zero Dawn' },
    '← Voltar ao Hora Zero': { en: '← Back to Hora Zero', es: '← Volver a Hora Zero' }
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (e) {}
    const nav = (navigator.language || 'pt').toLowerCase().slice(0, 2);
    return nav === 'pt' ? 'pt' : nav === 'es' ? 'es' : 'en';
  }

  function translateMenus(lang) {
    document.querySelectorAll('nav a, .card .btn, .card .tag, footer a').forEach(el => {
      if (el.closest('[data-lang]')) return;
      if (!el.dataset.origText) el.dataset.origText = el.textContent.trim();
      const orig = el.dataset.origText;
      if (lang === 'pt') {
        el.textContent = orig;
      } else if (UI_DICT[orig] && UI_DICT[orig][lang]) {
        el.textContent = UI_DICT[orig][lang];
      }
    });
  }

  function apply(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    // Agrupa blocos [data-lang] por container pai para garantir fallback limpo
    const parents = new Set();
    document.querySelectorAll('[data-lang]').forEach(el => { if (el.parentElement) parents.add(el.parentElement); });
    parents.forEach(parent => {
      const children = [...parent.children].filter(c => c.hasAttribute('data-lang'));
      if (!children.length) return;
      const langsPresent = children.map(c => c.getAttribute('data-lang'));
      const chosen = langsPresent.includes(lang) ? lang : (lang === 'es' && langsPresent.includes('en') ? 'en' : langsPresent[0]);
      children.forEach(c => { c.hidden = c.getAttribute('data-lang') !== chosen; });
    });

    translateMenus(lang);

    document.querySelectorAll('[data-pick-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-pick-lang') === lang);
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Substitui o botão único por 3 botões diretos: PT | EN | ES
    document.querySelectorAll('[data-lang-btn]').forEach(oldBtn => {
      const wrap = document.createElement('span');
      wrap.className = 'lang-switch';
      for (const code of LANGS) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'lang-btn';
        b.setAttribute('data-pick-lang', code);
        b.textContent = code.toUpperCase();
        b.addEventListener('click', () => apply(code));
        wrap.appendChild(b);
      }
      oldBtn.replaceWith(wrap);
    });
    apply(getLang());
  });
})();
