/* 有限会社くつま住建　公式サイト */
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
  /* カルテ：5つの家の、症状と処方。めくると「なおりました」の判が押される */
  var k = $('.kt');
  if (k) {
    var cs = $$('.kt-c', k), bs = $$('.kt-n button', k), st = $('.st', k), at = 0, auto, tm;
    var show = function (n) { at = n; cs.forEach(function (c, i) { c.classList.toggle('on', i === n); }); bs.forEach(function (b, i) { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; }); st.classList.remove('on'); clearTimeout(tm); var r = $('input', cs[n]); if (still) { st.classList.add('on'); return; } var t0 = performance.now(); r.value = 100; (function go(t) { if (cs[n].dataset.on || at !== n) return; var p = Math.min(1, Math.max(0, t - t0 - 900) / 1300); r.value = 100 - 72 * (1 - Math.pow(1 - p, 3)); r.dispatchEvent(new Event('input')); if (p < 1) requestAnimationFrame(go); })(t0); tm = setTimeout(function () { st.classList.add('on'); }, 2500); };
    cs.forEach(function (c) { $('.ba', c).dataset.on = 1; $('input', c).addEventListener('pointerdown', function () { c.dataset.on = 1; clearInterval(auto); }); });
    bs.forEach(function (b, i) { b.addEventListener('click', function () { clearInterval(auto); delete cs[i].dataset.on; show(i); }); b.addEventListener('keydown', function (e) { var g = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (g) { e.preventDefault(); var n = (i + g + bs.length) % bs.length; bs[n].focus(); bs[n].click(); } }); });
    show(0); if (!still) { auto = setInterval(function () { show((at + 1) % cs.length); }, 6500); k.addEventListener('focusin', function () { clearInterval(auto); }); k.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') clearInterval(auto); }); }
  }
  /* 家のつくりと、間取り変更のしやすさ */
  var z = $('.kz-p'); if (z) { var zb = $$('.kz .tb button'); zb.forEach(function (b, i) { b.addEventListener('click', function () { zb.forEach(function (x, j) { x.setAttribute('aria-selected', j === i); }); $$('.kz-p > div').forEach(function (x, j) { x.hidden = j !== i; }); }); }); }
  /* 症状をえらぶと、右の記録がめくられる */
  var sy = $('.zy'); if (sy) { var li = $$('.zy-l li'), sb = $$('.zy-l button'), sa = $$('.zy-r article'), zr = $('.zy-r'), go = $('.zy-r .btn'), fb = $$('.zy-f button'), sm = matchMedia('(max-width:760px)'), cur = 0;
    var sh = function (n) { cur = n; sb.forEach(function (b, i) { b.setAttribute('aria-pressed', i === n); }); sa.forEach(function (a, i) { a.hidden = i !== n; }); var a = sa[n]; go.href = 'contact.html?s=' + encodeURIComponent(a.dataset.s) + '&t=' + encodeURIComponent(a.dataset.n) + '&i=' + a.dataset.m; if (sm.matches) li[n].appendChild(zr); else sy.appendChild(zr); };
    var fl = function (g) { fb.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === g); }); var f = -1; li.forEach(function (x, i) { var on = g ? x.dataset.g.split(' ').indexOf(g) >= 0 : x.classList.contains('fq'); x.hidden = !on; if (on && f < 0) f = i; }); if (li[cur].hidden && f >= 0) sh(f); };
    sb.forEach(function (b, i) { b.addEventListener('click', function () { sh(i); }); }); fb.forEach(function (b) { b.addEventListener('click', function () { fl(b.dataset.g); }); }); sm.addEventListener('change', function () { sh(cur); }); sh(0);
    $$('.kv-q a').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var n = +a.dataset.c; if (li[n].hidden) fl(''); sh(n); (sm.matches ? li[n] : $('#karte')).scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); sb[n].focus({ preventScroll: true }); }); }); }
});

})();
