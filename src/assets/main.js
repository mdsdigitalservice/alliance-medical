// Interações leves: cabeçalho (submenu de Soluções, Especialidades, busca, menu mobile),
// revelação ao rolar e galeria do produto.
(() => {
  const ah = document.querySelector('.ah');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  // ----- Soluções (mega) e Especialidades (dropdown)
  const solBtn = $('#sol-btn'), mega = $('#mega');
  const specBtn = $('#spec-btn'), specMenu = $('#spec-menu');
  const toggle = (btn, panel, open) => {
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  };
  const scrim = $('#scrim');
  const isMobile = matchMedia('(max-width: 960px)');
  const syncSheet = () => {
    const open = !mega.hidden && isMobile.matches;
    scrim.hidden = !open;
    document.body.classList.toggle('no-scroll', open);
  };
  const closePanels = () => { toggle(solBtn, mega, false); toggle(specBtn, specMenu, false); syncSheet(); };

  solBtn.addEventListener('click', () => {
    const open = mega.hidden;
    closePanels();
    toggle(solBtn, mega, open);
    syncSheet();
  });
  specBtn.addEventListener('click', () => {
    const open = specMenu.hidden;
    closePanels();
    toggle(specBtn, specMenu, open);
  });
  // No desktop, abrir ao passar o mouse sobre "Soluções" e manter aberto até sair da faixa
  const hoverOK = matchMedia('(hover: hover) and (min-width: 961px)');
  const band = $('.band');
  solBtn.addEventListener('mouseenter', () => { if (hoverOK.matches) { closePanels(); toggle(solBtn, mega, true); } });
  band.addEventListener('mouseleave', () => { if (hoverOK.matches) closePanels(); });

  // Grupos do submenu (esquerda) controlam a lista (direita)
  const groups = $$('.mega__group');
  const showGroup = (i) => {
    groups.forEach((g, k) => g.setAttribute('aria-selected', String(k === i)));
    $$('.mega__items').forEach((p, k) => { p.hidden = k !== i; });
  };
  groups.forEach((g, i) => {
    g.addEventListener('click', () => showGroup(i));
    g.addEventListener('mouseenter', () => { if (hoverOK.matches) showGroup(i); });
    g.addEventListener('focus', () => showGroup(i));
  });

  document.addEventListener('click', (e) => { if (!e.target.closest('.band, .mega')) closePanels(); });
  scrim.addEventListener('click', closePanels);
  $('.mega__close').addEventListener('click', closePanels);
  isMobile.addEventListener('change', syncSheet);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closePanels(); setMenu(false); setSearch(false); results.hidden = true;
  });
  $$('.mega a, .spec__menu a').forEach((a) => a.addEventListener('click', closePanels));

  // ----- Menu mobile e busca mobile
  const burger = $('.burger'), searchToggle = $('.search-toggle');
  const setMenu = (open) => {
    ah.classList.toggle('is-menu', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  const setSearch = (open) => {
    ah.classList.toggle('is-search', open);
    searchToggle.setAttribute('aria-expanded', String(open));
    if (open) $('#busca').focus();
  };
  burger.addEventListener('click', () => setMenu(!ah.classList.contains('is-menu')));
  searchToggle.addEventListener('click', () => setSearch(!ah.classList.contains('is-search')));
  $$('.utility a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  matchMedia('(min-width: 961px)').addEventListener('change', (m) => { if (m.matches) { setMenu(false); setSearch(false); } });

  // ----- Busca nos equipamentos do catálogo desta prévia (dados do próprio HTML)
  const input = $('#busca'), results = $('#resultados');
  const items = $$('a[data-q]', results), empty = $('.results__empty', results);
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  input.addEventListener('input', () => {
    const q = norm(input.value.trim());
    if (!q) { results.hidden = true; return; }
    let n = 0;
    items.forEach((a) => { const hit = norm(a.dataset.q).includes(q); a.hidden = !hit; if (hit) n++; });
    empty.hidden = n > 0;
    results.hidden = false;
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.catalog-search')) results.hidden = true; });

  // Sombra na faixa de atalhos quando ela gruda no topo
  const onScroll = () => {
    ah.classList.toggle('is-stuck', band.getBoundingClientRect().top <= 0);
    ah.classList.toggle('is-scrolled', scrollY > 8);
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // Aba ativa conforme a seção visível (Serviços / Suporte)
  const tabs = { servicos: $('.band a[href$="#servicos"]'), contato: $('.band a[href$="#contato"]') };
  if ('IntersectionObserver' in window && $('#servicos')) {
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      const tab = tabs[e.target.id];
      if (!tab) return;
      if (e.isIntersecting) tab.setAttribute('aria-current', 'true'); else tab.removeAttribute('aria-current');
    }), { rootMargin: '-45% 0px -45% 0px' });
    Object.keys(tabs).forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  // ----- Revelação ao rolar (respeita prefers-reduced-motion)
  const reveals = $$('.reveal');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  if (still) reveals.forEach((el) => el.classList.add('is-in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  }

  // ----- Galeria do produto
  const main = document.getElementById('gmain');
  $$('.thumb').forEach((t) => t.addEventListener('click', () => {
    main.src = t.dataset.src; main.alt = t.dataset.alt;
    $$('.thumb').forEach((o) => o.setAttribute('aria-pressed', String(o === t)));
  }));
})();
