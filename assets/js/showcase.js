// showcase.js — renders the project gallery from window.__PROJECTS__.
(() => {
  'use strict';
  const DATA = (window.__PROJECTS__ || []).slice();
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // ---- Stats ----
  const reactN = DATA.filter((p) => p.type === 'React/Vite/TS').length;
  const staticN = DATA.filter((p) => p.type === 'Static HTML').length;
  const libs = new Set();
  DATA.forEach((p) => (p.stack || []).forEach((s) => libs.add(s.label)));
  $('#st-total').textContent = DATA.length;
  $('#st-react').textContent = reactN;
  $('#st-static').textContent = staticN;
  $('#st-stack').textContent = libs.size;
  $('#proj-count').textContent = `${DATA.length} projects`;

  // ---- Hero tech pills (gallery's aggregate tech) ----
  const HERO = ['HTML5', 'SCSS', 'JavaScript', 'Vite 6', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Lucide Icons', 'Google Fonts'];
  $('#hero-tech').innerHTML = HERO.map((t) => `<span class="pill">${t}</span>`).join('');

  // ---- Category chips ----
  const cats = [...new Set(DATA.map((p) => p.category))].sort();
  $('#cat-chips').innerHTML = cats.map((c) => `<button class="chip" data-filter-cat="${escAttr(c)}">${esc(c)}</button>`).join('');

  // ---- State ----
  let typeF = 'all', catF = 'all', query = '';

  // ---- Helpers ----
  function esc(s) { return String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }
  function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }

  function initials(name) {
    const words = name.replace(/[^A-Za-z0-9 &]/g, '').split(/\s+/).filter(Boolean);
    if (!words.length) return '?';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function cardHTML(p) {
    const stack = (p.stack || []).slice(0, 6);
    const fonts = (p.fonts || []).join(', ');
    const c2 = p.accent + '55';
    return `
    <article class="card" data-type="${escAttr(p.type)}" data-cat="${escAttr(p.category)}"
             data-search="${escAttr((p.name + ' ' + p.tagline + ' ' + p.category + ' ' + (p.stack || []).map(s => s.label).join(' ') + ' ' + (p.fonts || []).join(' ')).toLowerCase())}">
      <div class="thumb" style="--c1:${escAttr(p.accent)};--c2:${escAttr(c2)}">
        <span class="initial" aria-hidden="true">${esc(initials(p.name))}</span>
        <span class="type-tag">${p.type === 'React/Vite/TS' ? 'React / Vite' : 'Static'}</span>
      </div>
      <div class="body">
        <h3>${esc(p.name)}</h3>
        <p class="tagline">${esc(p.tagline)}</p>
        <div class="meta" aria-label="Tech stack">
          ${stack.map((s) => `<span class="t" title="${escAttr(s.label + (s.version ? ' ' + s.version : ''))}">${esc(s.label)}</span>`).join('')}
        </div>
        ${fonts ? `<p class="fonts"><strong>Fonts:</strong> ${esc(fonts)}</p>` : ''}
        ${p.cdn && p.cdn.length ? `<div class="meta" aria-label="CDN sources">${p.cdn.map((c) => `<span class="t" data-kind="cdn">${esc(c)}</span>`).join('')}</div>` : ''}
        <div class="actions">
          <button class="btn primary" data-view="${escAttr(p.slug)}">View project</button>
          <a class="btn" href="./projects/${escAttr(p.slug)}/" target="_blank" rel="noopener">Open ↗</a>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const grid = $('#grid');
    const items = DATA.filter((p) => {
      if (typeF !== 'all' && p.type !== typeF) return false;
      if (catF !== 'all' && p.category !== catF) return false;
      if (query && !(p.name + ' ' + p.tagline + ' ' + p.category + ' ' + (p.stack || []).map((s) => s.label).join(' ') + ' ' + (p.fonts || []).join(' ')).toLowerCase().includes(query)) return false;
      return true;
    });
    grid.innerHTML = items.map(cardHTML).join('');
    $('#empty').hidden = items.length !== 0;
    $('#proj-count').textContent = `${items.length} / ${DATA.length} projects`;
  }

  // ---- Events ----
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    if (b.dataset.filterType) {
      typeF = b.dataset.filterType;
      $$('.chip[data-filter-type]').forEach((c) => c.classList.toggle('active', c === b));
    } else if (b.dataset.filterCat) {
      catF = b.dataset.filterCat;
      $$('.chip[data-filter-cat]').forEach((c) => c.classList.toggle('active', c === b));
    }
    render();
  });

  let t;
  $('#search').addEventListener('input', (e) => {
    clearTimeout(t);
    t = setTimeout(() => { query = e.target.value.trim().toLowerCase(); render(); }, 120);
  });

  // ---- Modal viewer ----
  const modal = $('#modal'), frame = $('#modal-frame'), titleEl = $('#modal-title'),
        urlEl = $('#modal-url'), extEl = $('#modal-ext'), closeBtn = $('#modal-close');
  let lastFocus = null;

  function openProject(slug) {
    const p = DATA.find((d) => d.slug === slug);
    if (!p) return;
    lastFocus = document.activeElement;
    const url = `./projects/${slug}/`;
    titleEl.textContent = p.name;
    urlEl.textContent = url;
    extEl.href = url;
    frame.src = url;
    modal.hidden = false;
    requestAnimationFrame(() => { modal.classList.add('open'); closeBtn.focus(); });
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    setTimeout(() => { modal.hidden = true; frame.src = 'about:blank'; }, 180);
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  $('#grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-view]');
    if (btn) openProject(btn.dataset.view);
  });
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  // ---- Render ----
  render();
})();
