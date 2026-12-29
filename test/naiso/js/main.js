/* ATELIER FIT-OUT: menu, drawing-to-room steps, project filter, sample dialogs */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hm = $('.hm'), mn = $('#mn'), men = v => { mn.hidden = !v; hm.setAttribute('aria-expanded', v); hm.setAttribute('aria-label', v ? 'Close menu' : 'Open menu'); };
  hm.onclick = () => men(mn.hidden); mn.onclick = () => men(false); addEventListener('keydown', e => e.key === 'Escape' && men(false));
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
    const V = $('#vw'); M.addEventListener('click', e => { const c = e.target.closest('.cd'); if (!c) return; e.preventDefault(); const i = $('img', c); $('img', V).src = i.src; $('img', V).alt = i.alt; $('p', V).textContent = i.alt; V.showModal(); }); V.onclick = e => { if (e.target === V || e.target.closest('.x')) V.close(); };
  }
  const D = $('#dl'), F = $$('label,#ds', D), T = { quote: ['Request a Quote', 'Tell us about your space. We will reply with the next step.'], chat: ['Chat with us', 'Ask us anything about design, fit-out or repair.'], soc: ['Follow the studio', 'Social pages will be linked here when the site goes live.'] };
  document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (!b) return; const k = b.dataset.open; [$('#dt').textContent, $('#dp').textContent] = T[k]; F.forEach(x => x.hidden = k === 'soc'); $('.sm', D).hidden = k === 'soc'; D.showModal(); });
  $('form', D).addEventListener('submit', e => { if (e.submitter && e.submitter.value === 'x') return; e.preventDefault(); $('#dt').textContent = 'Thank you'; $('#dp').textContent = 'This is a design sample, so nothing was sent.'; F.forEach(x => x.hidden = true); $('.sm', D).hidden = true; });
  D.addEventListener('click', e => e.target === D && D.close());
})();
