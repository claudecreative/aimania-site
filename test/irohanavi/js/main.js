/* イロハナビ：PDFが動画になる見せ場・メニュー・料金の横送り・見本の小窓 */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion:reduce)').matches || /[?&]shot/.test(location.search);
  // 見せ場
  const L = $('#demo'), T = $('.tl', L); let id = 0, raf = 0;
  const at = x => { T.style.setProperty('--x', x); L.dataset.c = x < .3 ? 0 : x < .7 ? 1 : 2; };
  const wait = (ms, k) => new Promise(r => setTimeout(() => k === id && r(), ms));
  async function play() {
    const k = ++id; cancelAnimationFrame(raf); L.dataset.s = 0; at(0);
    await wait(700, k); L.dataset.s = 1;
    await wait(1400, k); L.dataset.s = 2;
    await wait(2100, k); L.dataset.s = 3;
    const t0 = performance.now(), D = 9000;
    (function f(t) { if (k !== id) return; const x = Math.min(1, (t - t0) / D); at(x); if (x < 1) raf = requestAnimationFrame(f); else setTimeout(() => k === id && at(.16), 900); })(t0);
  }
  at(.16);
  if (!RM) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: .35 }).observe(L);
  $('#rp').onclick = play;
  // 上と下の固定
  const H = $('.hdr'), F = $('#fx'), sc = () => { H.classList.toggle('on', scrollY > 10); F.classList.toggle('on', scrollY > innerHeight * .9 && scrollY + innerHeight < document.body.scrollHeight - 40); };
  addEventListener('scroll', sc, { passive: true }); sc();
  const hm = $('.hm'), mn = $('#mn'), men = v => { mn.hidden = !v; hm.setAttribute('aria-expanded', v); hm.setAttribute('aria-label', v ? 'メニューを閉じる' : 'メニューを開く'); };
  hm.onclick = () => men(mn.hidden); mn.onclick = () => men(false); addEventListener('keydown', e => e.key === 'Escape' && men(false));
  // 料金：スマホは真ん中の「おすすめ」から見せる
  const P = $('.ps'), dt = $$('.dots i'), cs = $$('.pc'), mk = () => { const c = P.scrollLeft + P.clientWidth / 2; let b = 0; cs.forEach((e, i) => { if (Math.abs(e.offsetLeft + e.offsetWidth / 2 - c) < Math.abs(cs[b].offsetLeft + cs[b].offsetWidth / 2 - c)) b = i; }); dt.forEach((d, i) => d.classList.toggle('on', i === b)); };
  const mid = () => { if (P.scrollWidth > P.clientWidth + 4) P.scrollLeft = cs[1].offsetLeft - (P.clientWidth - cs[1].offsetWidth) / 2; mk(); };
  P.style.position = 'relative'; P.addEventListener('scroll', mk, { passive: true }); mid(); addEventListener('load', mid); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; mid(); } });
  // 見本の小窓（送信はしない）
  const D = $('#dl'), TX = { doc: ['資料ダウンロード', 'サービスの資料をお送りします。'], try: ['無料で試してみる', 'お試しのご案内をお送りします。'], ask: ['お問い合わせ', 'ご質問やご相談をお聞かせください。'] };
  document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (!b) return; const [k, p] = b.dataset.open.split(':'), t = p ? [p + 'プランのご相談', '使い方をうかがって、お見積りします。'] : TX[k]; $('#dt').textContent = t[0]; $('#dp').textContent = t[1]; $$('label,#ds', D).forEach(x => x.hidden = false); D.showModal(); });
  $('form', D).addEventListener('submit', e => { if (e.submitter && e.submitter.value === 'x') return; e.preventDefault(); $('#dt').textContent = 'ありがとうございます'; $('#dp').textContent = 'この見本では、送信はしていません。'; $$('label,#ds', D).forEach(x => x.hidden = true); });
  D.addEventListener('click', e => e.target === D && D.close());
})();
