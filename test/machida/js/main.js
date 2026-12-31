/* 株式会社町田工務店　公式サイト */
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
  /* はじまりの6畳：畳が1枚ずつ、手がけた家の写真に変わる */
  var room = $('.room');
  if (room && !still) { room.classList.add('wait'); $$('.mat img', room).forEach(function (m, i) { m.style.transitionDelay = (.7 + i * .28) + 's, 0s'; }); var go = function () { requestAnimationFrame(function () { requestAnimationFrame(function () { room.classList.remove('wait'); }); }); }; setTimeout(go, 200); }
  /* 3,500棟：屋根1つが1棟 */
  var c = $('.dots canvas:not(.tw-c)');
  if (c) {
    var N = 3500, num = $('.dots h2 b, .dots b'), draw = function (n) {
      var w = c.clientWidth, h = c.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (c.width !== w * r) { c.width = w * r; c.height = h * r; }
      var x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h);
      var s = Math.sqrt(w * h / N), co = Math.ceil(w / s); while (Math.ceil(N / co) * s > h) { s *= .995; co = Math.floor(w / s); } s = w / co; var u = s * .36;
      for (var i = 0; i < n; i++) { var a = (i % co + .5) * s, b = (Math.floor(i / co) + .6) * s; x.fillStyle = i ? 'rgba(233,226,212,' + (.5 + (i * 37 % 10) / 22) + ')' : '#e0563a'; x.beginPath(); x.moveTo(a - u, b); x.lineTo(a, b - u); x.lineTo(a + u, b); x.lineTo(a + u * .72, b); x.lineTo(a + u * .72, b + u * .8); x.lineTo(a - u * .72, b + u * .8); x.lineTo(a - u * .72, b); x.closePath(); x.fill(); }
    }, done = still ? N : 1;
    draw(done); addEventListener('resize', function () { draw(done); });
    if (!still) { num.textContent = '1'; seen(c, function () { var t0 = performance.now(); (function go(t) { var p = Math.min(1, Math.max(0, t - t0) / 2600); done = Math.max(1, Math.round(N * p * p * (3 - 2 * p))); draw(done); num.textContent = String(done).replace(/\B(?=(\d{3})+$)/g, ','); if (p < 1) requestAnimationFrame(go); })(t0); }, .35); }
  }
  /* 検査の順に、家が建っていく */
  var ins = $('.ins svg');
  if (ins) {
    var bs = $$('.ins-s button'), at = 0, auto, show = function (n) { at = n; bs.forEach(function (b, i) { b.classList.toggle('on', i === n); b.setAttribute('aria-pressed', i === n); }); $$('[data-l]', ins).forEach(function (g) { g.classList.toggle('on', +g.dataset.l <= n); }); };
    bs.forEach(function (b, i) { b.addEventListener('click', function () { clearInterval(auto); show(i); }); });
    if (still) show(bs.length - 1); else { show(0); seen(ins, function () { auto = setInterval(function () { if (at >= bs.length - 1) return clearInterval(auto); show(at + 1); }, 1500); }, .5); }
  }
  /* あゆみ：スクロールで年代が入れかわる */
  var ys = $('.ys'); if (ys) { var ya = $$('.ys-a'), yn = $$('.ys-n li'), yc = -1, yr = function () { if (innerWidth <= 760) return; var b = ys.getBoundingClientRect(), n = Math.max(0, Math.min(ya.length - 1, Math.floor(-b.top / (b.height - innerHeight) * ya.length))); if (n === yc) return; yc = n; [ya, yn].forEach(function (g) { g.forEach(function (x, i) { x.classList.toggle('on', i === n); }); }); }; addEventListener('scroll', yr, { passive: true }); yr(); }
  /* 索引：家の名前に合わせて、写真が入れかわる */
  var il = $$('.ix li a'), ip = $$('.ix-p a'); if (il.length) { var iz = 0, ish = function (n) { iz = n; il.forEach(function (x, i) { x.classList.toggle('on', i === n); }); ip.forEach(function (x, i) { x.classList.toggle('on', i === n); }); }, iu; il.forEach(function (a, i) { ['pointerenter', 'focus'].forEach(function (e) { a.addEventListener(e, function () { clearInterval(iu); ish(i); }); }); }); ish(0); if (!still) iu = setInterval(function () { ish((iz + 1) % il.length); }, 3200); }
  /* 大きな写真を、少しだけゆっくり動かす */
  var pw = $('.bk-w img'); if (pw && !still) addEventListener('scroll', function () { var b = pw.parentElement.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) pw.style.transform = 'translateY(' + Math.max(-10.5, Math.min(0, (b.top / innerHeight - 1) * 5.2)) + '%)'; }, { passive: true });
  /* 施工事例の写真の切りかえ */
  $$('.cs .th button').forEach(function (b) { b.addEventListener('click', function () { var a = b.closest('article'); $('.big', a).src = $('img', b).getAttribute('src'); $$('.th button', a).forEach(function (x) { x.classList.toggle('on', x === b); }); }); });
});

})();
