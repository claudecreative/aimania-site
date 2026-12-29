/* LUMIÈRE SERUM　見本のため、注文も送信も行わない */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // 映像は、画面に入ったときだけ読んで動かす
  const see = new IntersectionObserver(list => list.forEach(({ target: v, isIntersecting }) => {
    if (!isIntersecting) return v.pause();
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(() => {});
  }), { threshold: .15 });
  if (!calm) $$('video').forEach(v => see.observe(v));

  // 使い方：しずくが、読む速さに合わせて落ちる
  const line = $('.st'), drop = $('.dr'), step = $$('.st li');
  let wait = false;
  const fall = () => {
    wait = false;
    const b = line.getBoundingClientRect(), end = step.at(-1).offsetTop + 4;
    const y = calm ? end : Math.max(0, Math.min(end, innerHeight * .56 - b.top));
    drop.style.transform = `translateY(${y - 8}px)`;
    step.forEach(l => l.classList.toggle('ue', y >= l.offsetTop + 2));
  };

  // 下の購入ボタン：最初の画面と、最後の購入の場所では出さない
  const bar = $('#ba'), top = $('.fv'), last = $('#kounyu .bt'), links = $$('.pc nav a'), parts = links.map(a => $(a.hash));
  const move = () => {
    if (!wait) { wait = true; requestAnimationFrame(fall); }
    const l = last.getBoundingClientRect(), on = top.getBoundingClientRect().bottom < innerHeight * .3 && l.top > innerHeight - 20;
    bar.classList.toggle('on', on); bar.inert = !on;
    let n = -1; parts.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .45) n = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === n));
  };
  addEventListener('scroll', move, { passive: true }); addEventListener('resize', move); move();

  // 注文の流れ
  const box = $('#dl'), page = ['.p1', '.p2', '.p3'].map(s => $(s, box)), title = $('#dh'), PRICE = 2980;
  let count = 1;
  const yen = n => n.toLocaleString('ja-JP');
  const show = i => { page.forEach((p, j) => p.hidden = j !== i); title.textContent = ['ご注文', 'ご注文内容', 'ありがとうございます'][i]; box.scrollTop = 0; title.focus({ preventScroll: true }); };
  const tally = () => { $('#n').textContent = count; $('#s').textContent = yen(count * PRICE); $('[data-n="-1"]').disabled = count === 1; $('[data-n="1"]').disabled = count === 9; };
  $$('[data-buy]').forEach(b => b.onclick = () => { count = 1; tally(); show(0); box.showModal(); });
  $$('[data-n]').forEach(b => b.onclick = () => { count += +b.dataset.n; tally(); });
  $('.nx').onclick = () => {
    const pay = $('[name=p]:checked', box).value;
    $('.p2 dl').replaceChildren(...[['商品', 'LUMIÈRE SERUM 30ml'], ['個数', count + '個'], ['お支払い方法', pay], ['商品の合計', yen(count * PRICE) + '円（税込）']].map(([a, b]) => {
      const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = a; v.textContent = b; d.append(t, v); return d;
    }));
    show(1);
  };
  $('.ok').onclick = () => show(2); $('.bk').onclick = () => show(0);
  $$('.xx, .en').forEach(b => b.onclick = () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
})();
