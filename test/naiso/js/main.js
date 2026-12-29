/* ATELIER FIT-OUT: menu, drawing-to-room steps, project filter, sample dialogs */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hm = $('.hm'), mn = $('#mn'), men = v => { mn.hidden = !v; hm.setAttribute('aria-expanded', v); hm.setAttribute('aria-label', document.documentElement.lang === 'ja' ? (v ? 'メニューを閉じる' : 'メニューを開く') : v ? 'Close menu' : 'Open menu'); };
  hm.onclick = () => men(mn.hidden); mn.onclick = () => men(false); addEventListener('keydown', e => e.key === 'Escape' && men(false));
  // Hero film: loads and plays only while on screen
  const V = $('.fv video'); if (V && !matchMedia('(prefers-reduced-motion:reduce)').matches) new IntersectionObserver(([e]) => { if (!e.isIntersecting) return V.pause(); if (!V.src) V.src = V.dataset.src; V.play().catch(() => {}); }).observe(V);
  // The drawing turns into the finished room, one step at a time
  const R = $('#dr'); if (R) {
    const L = $$('.ap li'), X = [0, 34, 68, 100]; let t = [];
    const go = i => { R.style.setProperty('--x', X[i]); L.forEach((l, j) => l.classList.toggle('on', j <= i)); };
    L.forEach((l, i) => $('button', l).onclick = () => { t.forEach(clearTimeout); go(i); });
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches || /[?&]shot/.test(location.search);
    if (still) go(2); else { go(0); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); t = [1, 2, 3].map(i => setTimeout(() => go(i), i * 1500)); } }, { threshold: .55 }).observe(R); }
  }
  // Swipe row dots
  const A = $('.as'); if (A) { const D = $$('.dots i'), m = () => { const n = Math.round(A.scrollLeft / Math.max(1, (A.scrollWidth - A.clientWidth) / 2)); D.forEach((d, i) => d.classList.toggle('on', i === (n || 0))); }; A.addEventListener('scroll', m, { passive: true }); m(); }
  // Masonry with a working filter
  const M = $('#ms'); if (M) {
    const C = $$('.cd', M), B = $$('.tb button'); let now = 'all';
    const lay = () => { const n = innerWidth <= 820 ? 2 : 3, H = Array(n).fill(0), K = H.map(() => { const d = document.createElement('div'); d.className = 'co'; return d; }); C.filter(c => now === 'all' || c.dataset.t === now).forEach(c => { const i = H.indexOf(Math.min(...H)); K[i].append(c); H[i] += +c.dataset.r + .16; }); M.replaceChildren(...K); };
    const set = t => { now = t; B.forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t)); lay(); };
    B.forEach(b => b.onclick = () => set(b.dataset.t)); const q = new URLSearchParams(location.search).get('t'); set(B.some(b => b.dataset.t === q) ? q : 'all');
    let w = innerWidth <= 820; addEventListener('resize', () => { const v = innerWidth <= 820; if (v !== w) { w = v; lay(); } });
  }
  // Material points: photo and list light up together
  const H = $('.hx'); if (H) { const B = $$('[data-i]', H), on = i => B.forEach(b => b.classList.toggle('on', b.dataset.i === i)); B.forEach(b => { b.onclick = () => on(b.dataset.i); b.onmouseenter = b.onfocus = () => on(b.dataset.i); }); on('0'); }
  // Enquiry form: choose, check, done. Nothing leaves the page
  const F = $('#cf'); if (F) {
    const A = $('.fm', F), C = $('.cn', F), N = $('.dn', F), E = $('.er', F), k = new URLSearchParams(location.search).get('k'), q = k && $(`[data-k="${k}"]`, F); if (q) q.checked = true;
    const show = x => { [A, C, N].forEach(y => y.hidden = y !== x); const h = $('h2', x); if (h) h.focus({ preventScroll: true }); F.scrollIntoView({ block: 'start' }); };
    F.addEventListener('submit', e => { e.preventDefault(); const v = n => (F.elements[n].value || '').trim(); if (!v('n') || !v('m') || !F.elements.m.checkValidity()) { E.textContent = F.dataset.er; E.hidden = false; (v('n') ? F.elements.m : F.elements.n).focus(); return; } E.hidden = true; const T = $$('legend', F).map(x => x.textContent).concat($$('.fl', F).map(x => x.firstChild.textContent)); $('dl', C).replaceChildren(...['a', 'b', 'c', 'd', 'n', 'm'].map((n, i) => { const d = document.createElement('div'), t = document.createElement('dt'), w = document.createElement('dd'); t.textContent = T[i]; w.textContent = v(n) || F.dataset.non; d.append(t, w); return d; })); show(C); });
    $('#bk').onclick = () => show(A); $('#ok').onclick = () => show(N);
  }
  const D = $('#ch'), P0 = $('p', D).textContent; $$('[data-chat]').forEach(b => b.onclick = () => { $('p', D).textContent = P0; $('.cq', D).hidden = false; D.showModal(); });
  D.addEventListener('click', e => { if (e.target === D || e.target.closest('.x')) D.close(); else if (e.target.closest('.cq')) { $('p', D).textContent = D.dataset.done; $('.cq', D).hidden = true; } });
})();
