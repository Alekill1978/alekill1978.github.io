(function () {
  'use strict';
  const KEY = 'az_site_lang';
  const LANGS = ['pt', 'en', 'es'];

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
    "Shoot'em Up · Sci-Fi": { en: "Shoot'em Up · Sci-Fi", es: "Shoot'em Up · Ciencia Ficción" },
    '3D · Ação & Resgate · Em Desenvolvimento': { en: '3D · Action & Rescue · In Development', es: '3D · Acción y Rescate · En Desarrollo' },
    'Suporte / Support': { en: 'Support', es: 'Soporte' },
    'Privacidade / Privacy': { en: 'Privacy', es: 'Privacidad' },
    '← Voltar ao STRYPE': { en: '← Back to STRYPE', es: '← Volver a STRYPE' },
    '← Voltar a Alma e Floquinho': { en: '← Back to Alma e Floquinho', es: '← Volver a Alma y Floquinho' },
    '← Voltar a Colônia Zero Down': { en: '← Back to Colônia Zero Down', es: '← Volver a Colônia Zero Down' },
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
    // Traduz sufixo SUPORTE / PRIVACIDADE no cabeçalho
    document.querySelectorAll('.brand').forEach(b => {
      if (!b.dataset.origHtml) b.dataset.origHtml = b.innerHTML;
      let html = b.dataset.origHtml;
      if (lang === 'en') html = html.replace('SUPORTE', 'SUPPORT').replace('PRIVACIDADE', 'PRIVACY');
      else if (lang === 'es') html = html.replace('SUPORTE', 'SOPORTE').replace('PRIVACIDADE', 'PRIVACIDAD');
      b.innerHTML = html;
    });
    // Atualiza <title> da aba com base no H1 visível
    const visH1 = [...document.querySelectorAll('h1')].find(h => !h.closest('[hidden]'));
    if (visH1) document.title = visH1.textContent.trim() + ' — Alexandre Zanetti';
  }

  function apply(lang) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    const parents = new Set();
    document.querySelectorAll('[data-lang]').forEach(el => { if (el.parentElement) parents.add(el.parentElement); });
    parents.forEach(parent => {
      const children = [...parent.children].filter(c => c.hasAttribute('data-lang'));
      if (!children.length) return;
      const langsPresent = children.map(c => c.getAttribute('data-lang'));
      const chosen = langsPresent.includes(lang) ? lang : (lang === 'es' && langsPresent.includes('en') ? 'en' : langsPresent[0]);
      children.forEach(c => { c.hidden = c.getAttribute('data-lang') !== chosen; });
    });

    // Pausa vídeos que ficaram ocultos ao trocar idioma
    document.querySelectorAll('video').forEach(v => {
      if (v.closest('[hidden]')) { try { v.pause(); } catch {} }
    });

    translateMenus(lang);

    document.querySelectorAll('[data-pick-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-pick-lang') === lang);
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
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
    // Garante que qualquer link #gameplay role até o bloco visível de vídeo/gameplay
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href="#gameplay"]');
      if (!a) return;
      e.preventDefault();
      const target = [...document.querySelectorAll('.video-box, [data-gameplay-sec]')].find(el => !el.closest('[hidden]'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    apply(getLang());
  });
})();
