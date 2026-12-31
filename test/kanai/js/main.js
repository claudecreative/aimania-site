/* カナケンホーム（有限会社カナイハウジング）　公式サイト */
(function () {
'use strict';
/* 共通の動き：メニュー、施工前後のくらべ、しぼりこみ、フォーム（見本・送信なし）、見えたときの動き */
var d = document, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
var $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
d.documentElement.classList.add('js');
var seen = function (el, fn, th) { if (!el) return; if (still || !('IntersectionObserver' in window)) return fn(el); new IntersectionObserver(function (e, o) { e.forEach(function (x) { if (x.isIntersecting) { o.unobserve(x.target); fn(x.target); } }); }, { threshold: th || .3 }).observe(el); };
addEventListener('DOMContentLoaded', function () {
  var bt = $('.menu-button'), menu = $('.menu'), head = $('.head');
  var set = function (v) { d.body.classList.toggle('is-menu', v); bt.setAttribute('aria-expanded', v); $('.menu-label').textContent = v ? '閉じる' : 'メニュー'; menu.inert = !v; };
  if (bt) { set(false); bt.addEventListener('click', function () { set(!d.body.classList.contains('is-menu')); }); addEventListener('keydown', function (e) { if (e.key === 'Escape' && d.body.classList.contains('is-menu')) { set(false); bt.focus(); } }); $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { set(false); }); }); matchMedia('(min-width:1081px)').addEventListener('change', function () { set(false); }); }
  var roll = function () { head.classList.toggle('is-roll', scrollY > 10); }; roll(); addEventListener('scroll', roll, { passive: true });
  $$('.ba').forEach(function (b) {
    var r = $('input', b), put = function () { b.style.setProperty('--x', r.value + '%'); $('.lb', b).style.opacity = r.value < 18 ? 0 : 1; $('.la', b).style.opacity = r.value > 82 ? 0 : 1; };
    r.addEventListener('input', put); put();
    if (!still) seen(b, function () { var t0 = performance.now(); (function go(t) { var p = Math.min(1, (t - t0) / 1700); if (b.dataset.on) return; r.value = 50 + Math.sin(p * Math.PI * 2) * 26 * (1 - p * .3); put(); if (p < 1) requestAnimationFrame(go); else { r.value = 50; put(); } })(t0); }, .6);
    r.addEventListener('pointerdown', function () { b.dataset.on = 1; });
  });
  $$('[data-tabs]').forEach(function (g) { var bs = $$('button', g); bs.forEach(function (b, i) { b.addEventListener('click', function () { bs.forEach(function (x, k) { var on = k === i; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; var p = d.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; }); }); b.addEventListener('keydown', function (e) { var n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); n = bs[(i + n + bs.length) % bs.length]; n.focus(); n.click(); } }); }); });
  var fs = $$('[data-f]'); fs.forEach(function (b) { b.addEventListener('click', function () { fs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $$('[data-k]').forEach(function (x) { x.hidden = b.dataset.f && x.dataset.k.split(' ').indexOf(b.dataset.f) < 0; }); }); });
  if (fs.length) { var h = location.hash.slice(1), hb = fs.filter(function (b) { return b.dataset.f === h; })[0]; if (hb && h) hb.click(); }
  var f = $('.form'); if (f) { var ps = new URLSearchParams(location.search), k = ps.get('s') || ps.get('k'), pt = ps.get('t'), pi = ps.get('i'); if (pt) { var pb = d.createElement('div'); pb.className = 'pick'; if (pi && /^[\w-]+$/.test(pi)) { var pm = new Image(); pm.src = 'img/' + pi + '.webp'; pm.alt = ''; pb.appendChild(pm); } var px = d.createElement('p'), pn = d.createElement('small'), pw = d.createElement('b'), pc = d.createElement('button'); pn.textContent = 'ご相談の内容'; pw.textContent = pt; px.appendChild(pn); px.appendChild(pw); pb.appendChild(px); pc.type = 'button'; pc.textContent = '取り消す'; pc.addEventListener('click', function () { pb.remove(); }); pb.appendChild(pc); f.insertBefore(pb, f.firstChild); } if (k) $$('[name=k]', f).forEach(function (x) { if (x.value === k) x.checked = true; }); f.addEventListener('submit', function (e) { e.preventDefault(); var n = $('.form-note'); n.hidden = false; n.focus(); }); }
  $$('.rise').forEach(function (x) { seen(x, function () { x.classList.add('is-in'); }, .08); });
});

addEventListener('DOMContentLoaded', function () {
  /* ヘッダーの下に、読んだぶんだけ木がのびる */
  var h = $('.head'), p = function () { h.style.setProperty('--p', Math.min(1, scrollY / Math.max(1, d.documentElement.scrollHeight - innerHeight))); }; p(); addEventListener('scroll', p, { passive: true });
  /* 建て方：柱が立ち、梁がかかる */
  var f = $('.fr');
  if (f && !still) { $$('.po', f).forEach(function (x, i) { x.style.transitionDelay = .15 + i * .16 + 's'; }); $$('.bm', f).forEach(function (x, i) { x.style.transitionDelay = [1.15, 1.4, .95][i] + 's'; }); $$('.bay', f).forEach(function (x, i) { x.style.transitionDelay = (i ? 1.7 + i * .16 : .1) + 's'; }); f.classList.add('wait'); setTimeout(function () { f.classList.remove('wait'); }, 80); setTimeout(function () { $$('.bay,.bm,.po', f).forEach(function (x) { x.style.transitionDelay = ''; }); }, 3600); }
  /* 4寸角：画面の大きさに合わせる */
  var c = $('.cal input'); if (c) { var root = $('.sun'), z = 1; try { z = +localStorage.getItem('kanai_z') || 1; } catch (e) {} c.value = z; var put = function () { root.style.setProperty('--z', c.value); }; put(); c.addEventListener('input', function () { put(); try { localStorage.setItem('kanai_z', c.value); } catch (e) {} }); }
  /* 耐震：いつ建てた家か */
  var t = $('.ts input');
  if (t) {
    var M = [['旧耐震基準の時代の家です', '1981年​（昭和56年）より​前は、​耐震性能の​きまりが、​いまより​甘い​時代でした。​相模原市には、​この時代の​木造住宅を​対象にした、​耐震診断と​改修工事の​助成制度があります。​手続きの​代行も​お受けします。​最新の​内容は、​ご相談のときに​一緒に​確かめましょう。'], ['新耐震基準になった年です', '確認申請の​時期によって、​旧基準のことが​あります。​建てたときの​書類が​あれば、​お持ちください。​なくても、​お調べします。'], ['新耐震基準のあとの家です', '助成制度の​対象には​なりませんが、​増改築をした​家や、​長く​手を​入れていない​家は、​点検を​おすすめします。​中古住宅を​買うときの​「耐震基準適合証明書」も​お出しできます。']];
    var show = function () { var y = +t.value, w = y < 1981 ? 0 : y > 1981 ? 2 : 1; $('.ts-y b').textContent = y; $('.ts-y i').textContent = y >= 2019 ? '令和' + (y - 2018 === 1 ? '元' : y - 2018) + '年' : y >= 1989 ? '平成' + (y - 1988 === 1 ? '元' : y - 1988) + '年' : '昭和' + (y - 1925) + '年'; $('.ts-m b').textContent = M[w][0]; $('.ts-m p').textContent = M[w][1]; var ta = $('#tk-a'); if (ta) ta.href = 'contact.html?s=' + encodeURIComponent('耐震') + '&t=' + encodeURIComponent(y + '年に建てた家'); };
    t.addEventListener('input', show); show(); $$('.ts-d').forEach(function (b) { b.addEventListener('click', function () { t.value = +t.value + +b.dataset.d; show(); }); });
  }
  $$('.cs .th button').forEach(function (b) { b.addEventListener('click', function () { var a = b.closest('article'); $('.big', a).src = $('img', b).getAttribute('src'); $$('.th button', a).forEach(function (x) { x.classList.toggle('on', x === b); }); }); });
  /* 木の展示室：縦のスクロールで、壁が横へ流れる */
  var gl = $('.gl'); if (gl) { var gr = $('.gl-r'), gw = 0, gs = function () { if (innerWidth <= 760) { gr.style.transform = ''; return; } gw = Math.max(0, gr.scrollWidth - innerWidth); gl.style.setProperty('--gw', gw + 'px'); gm(); }, gm = function () { if (innerWidth <= 760) return; var b = gl.getBoundingClientRect(); gr.style.transform = 'translate3d(' + -Math.max(0, Math.min(gw, -b.top)) + 'px,0,0)'; }; addEventListener('scroll', gm, { passive: true }); addEventListener('resize', gs); addEventListener('load', gs); gs(); setTimeout(gs, 900); $$('a,figure', gr).forEach(function (a) { a.addEventListener('focus', function () { if (innerWidth > 760) scrollTo({ top: gl.offsetTop + Math.min(gw, a.offsetLeft - 200) }); }); }); }
});

})();
