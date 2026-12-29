// 更新画面（koshin.html）で入れた内容を、トップページに映す。体験版は、この端末の中だけに残る。
(() => {
  const KEY = 'nk-satori', q = s => document.querySelector(s), grid = q('.works-grid'), h1 = q('#catch'), sub = q('.hero-foot p');
  if (!grid || !h1) return;
  const H = h1.innerHTML, S = sub ? sub.innerHTML : '';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function put(d) {
    d = d || {};
    grid.querySelectorAll('.new').forEach(x => x.remove());
    (d.cases || []).slice().reverse().forEach(c => {
      const li = document.createElement('li'); li.className = 'new';
      const alt = [c.a, c.w, c.memo].filter(Boolean).join('　');
      li.innerHTML = `<button type="button" class="work"><img src="${esc(c.img)}" alt="${esc(alt)}" width="1000" height="1000"><span>${esc(c.w || '施工事例')}</span></button>`;
      grid.prepend(li);
    });
    let n = q('#news');
    if (d.news) { if (!n) { n = document.createElement('p'); n.id = 'news'; q('header').after(n); } n.textContent = d.news; } else if (n) n.remove();
    const t = d.text;
    h1.innerHTML = t && t.catch ? t.catch.split('\n').map(l => `<span>${esc(l)}</span>`).join('') : H;
    if (sub) sub.innerHTML = t && t.sub ? t.sub.split('\n').map(l => `<span>${esc(l)}</span>`).join('<br>') : S;
  }
  const inside = parent !== self;
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  put(read());
  addEventListener('message', e => {
    if (e.origin !== location.origin || !e.data || !e.data.nk) return;
    const m = e.data; if (m.data) put(m.data);
    if (m.to) { const el = q(m.to); if (el) scrollTo({ top: m.to === '#top' ? 0 : el.getBoundingClientRect().top + scrollY - (m.gap || 100), behavior: 'auto' }); }
  });
  if (inside) parent.postMessage({ nkReady: 1 }, location.origin);
})();
