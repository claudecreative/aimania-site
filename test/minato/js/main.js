/* みなと会計事務所：メニュー・相談のノート・見本の小窓 */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const F = $('#fx'), sc = () => F.classList.toggle('on', scrollY > innerHeight * .55 || !$('.fv')); addEventListener('scroll', sc, { passive: true }); sc();
  const hm = $('.hm'), mn = $('#mn'), men = v => { mn.hidden = !v; hm.setAttribute('aria-expanded', v); hm.setAttribute('aria-label', v ? 'メニューを閉じる' : 'メニューを開く'); };
  hm.onclick = () => men(mn.hidden); mn.onclick = () => men(false); addEventListener('keydown', e => e.key === 'Escape' && men(false));
  // 困りごとを選ぶと、最初にうかがうことが書かれる
  const N = $('.no'); if (N) {
    const T = [['はじめて、確定申告をします', ['いつごろ、お仕事を始めましたか？', '領収書は、どんなふうに残していますか？', '帳簿は、つけていますか？'], 'そろっていなくても、大丈夫です。'], ['会社をつくるか、迷っています', ['いまのお仕事は、どんな内容ですか？', '会社にしたい理由は、ありますか？', '始めたい時期は、いつごろですか？'], '決まっていなくても、大丈夫です。'], ['毎月の数字を、見てほしいです', ['いまは、だれが記帳していますか？', '気になっている数字は、ありますか？', 'ご相談は、月に何回がよいですか？'], '途中からでも、大丈夫です。'], ['まだ、まとまっていません', ['いま、いちばん気がかりなことは？', 'いつまでに、決めたいですか？', 'これまでに、相談した方はいますか？'], 'お話ししながら、整理しましょう。']];
    const C = $$('.ch button'), kaku = (i, a) => { const [h, l, p] = T[i]; $('h4', N).textContent = h; $('ul', N).innerHTML = l.map(x => `<li>${x}</li>`).join(''); $('p', N).textContent = p; C.forEach((c, j) => { c.setAttribute('aria-checked', i === j); c.tabIndex = i === j ? 0 : -1; }); N.classList.remove('kk'); if (a) { void N.offsetWidth; N.classList.add('kk'); } };
    C.forEach((c, i) => { c.onclick = () => kaku(i, 1); c.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const j = (i + d + 4) % 4; kaku(j, 1); C[j].focus(); } }; }); kaku(0);
    $$('.en a').forEach(x => x.addEventListener('click', () => setTimeout(() => kaku(+x.dataset.n, 1), 500)));
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); N.classList.add('kk'); } }, { threshold: .5 }).observe(N);
  }
  // ご相談の流れ：スクロールで、夜の事務所から朝へ進む
  const A = $('.na'); if (A) {
    const G = $('.sg', A), I = $$('.sg>img', A), L = $$('li', A), B = $$('.st button', A); let now = 0, tick = 0;
    const span = () => A.offsetHeight - G.offsetHeight, top = () => parseFloat(getComputedStyle(G).top);
    const go = () => { tick = 0; const t = Math.max(0, Math.min(.9999, (top() - A.getBoundingClientRect().top) / span())) * 4, n = Math.floor(t); B.forEach((b, i) => b.style.setProperty('--p', Math.max(0, Math.min(1, t - i)))); if (n === now) return; now = n; I.forEach((x, i) => x.classList.toggle('on', i <= n)); L.forEach((x, i) => x.classList.toggle('on', i === n)); B.forEach((x, i) => i === n ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current')); };
    addEventListener('scroll', () => { tick = tick || requestAnimationFrame(go); }, { passive: true }); go();
    B.forEach((b, i) => b.onclick = () => scrollTo({ top: scrollY + A.getBoundingClientRect().top - top() + span() * (i + .15) / 4 }));
  }
  const D = $('#dl'), X = $$('label,#ds', D);
  document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (!b) return; const [k, p] = b.dataset.open.split(':'), tel = k === 'tel'; $('#dt').textContent = tel ? '電話で相談' : p ? p + 'のご相談' : 'お問い合わせフォーム'; $('#dp').textContent = tel ? '電話受付時間は、平日 9:00〜18:00です。この見本では、電話番号は入れていません。' : 'まとまっていなくても、大丈夫です。いまの状況をお聞かせください。'; X.forEach(x => x.hidden = tel); $('.mi', D).hidden = tel; D.showModal(); });
  $('form', D).addEventListener('submit', e => { if (e.submitter && e.submitter.value === 'x') return; e.preventDefault(); $('#dt').textContent = 'ありがとうございます'; $('#dp').textContent = 'この見本では、送信はしていません。'; X.forEach(x => x.hidden = true); $('.mi', D).hidden = true; });
  D.addEventListener('click', e => e.target === D && D.close());
})();
