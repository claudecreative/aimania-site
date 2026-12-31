/* 有限会社磯山建装工業　公式サイト */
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
  /* 豊水橋：左から右へ塗られていく。止まったら、手で動かせる */
  var h = $('.hb');
  if (h) {
    var r = $('input', h), st = $('.bd p', h), own = 0, put = function () { h.style.setProperty('--x', r.value + '%'); var t = r.value < 14 ? '着工前' : r.value < 97 ? '塗装中' : '竣工'; if (st.textContent !== t) st.textContent = t; $('.hb-l', h).style.opacity = r.value > 99 ? 0 : 1; };
    r.step = .1; r.addEventListener('input', function () { own = 1; put(); }); r.addEventListener('pointerdown', function () { own = 1; });
    if (still) { r.value = 60; put(); } else { put(); var t0 = 0, D = 3600; requestAnimationFrame(function go(t) { if (own) return; t0 = t0 || t; var p = Math.min(1, Math.max(0, t - t0 - 900) / D); r.value = 100 * (p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2); put(); if (p < 1) requestAnimationFrame(go); else setTimeout(function () { if (own) return; var s = performance.now(); (function bk(n) { if (own) return; var q = Math.min(1, (n - s) / 1300); q = 1 - Math.pow(1 - q, 3); r.value = 100 - 26 * q; put(); st.textContent = '竣工'; if (q < 1) requestAnimationFrame(bk); })(s); }, 1500); }); }
  }
  /* 歩道橋：なぞったところだけ、施工前の写真がはがれて、オレンジの橋になる */
  var p = $('.pt');
  if (p) {
    var P = [[9.6, 78.6], [17.3, 69.7], [21.2, 73.1], [25.0, 69.6], [28.8, 69.2], [32.7, 69.1], [36.5, 62.8], [48.1, 55.5], [51.9, 54.5], [55.8, 54.7], [59.6, 55.0], [63.5, 55.8], [67.3, 54.6], [71.2, 56.4], [75.0, 56.1], [78.8, 57.6], [82.7, 59.9], [90.4, 64.3]], c = $('canvas', p), x = c.getContext('2d'), im = new Image(), rl = $('.rl', p), done = [], last = null, fin = 0, sig = $('.bd p i', p), pc = $('.pc', p), W = 1400, H, run = 0, used = 0;
    var tell = function () { var n = done.filter(Boolean).length, v = fin ? 100 : Math.min(99, Math.round(n / P.length * 100)); pc.textContent = v; sig.textContent = fin ? '竣工' : v > 0 ? '塗装中' : '着工前'; };
    var reset = function () { run++; fin = 0; last = null; done = P.map(function () { return 0; }); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.drawImage(im, 0, 0, W, H); c.style.transition = 'none'; c.style.opacity = 1; tell(); };
    var end = function () { if (fin) return; fin = 1; c.style.transition = 'opacity .8s'; c.style.opacity = 0; tell(); };
    var dab = function (a, b) { var R = W * .043; x.globalCompositeOperation = 'destination-out'; x.lineCap = 'round';
      for (var i = -5; i <= 5; i++) { var o = i / 5 * R, e = Math.sqrt(1 - i * i / 30); x.globalAlpha = i % 2 ? .82 : 1; x.lineWidth = R / 5 * (1 + ((i * 7 + 40) % 5) / 9); x.beginPath(); x.moveTo(a.x - R * .3 * e, a.y + o); x.lineTo(b.x + R * .3 * e, b.y + o + .1); x.stroke(); x.beginPath(); x.moveTo(a.x + o, a.y - R * .3 * e); x.lineTo(b.x + o, b.y + R * .3 * e); x.stroke(); } x.globalAlpha = 1;
      P.forEach(function (q, k) { if (done[k]) return; var X = q[0] / 100 * W, Y = q[1] / 100 * H, dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((X - a.x) * dx + (Y - a.y) * dy) / L)); if (Math.hypot(X - a.x - dx * t, Y - a.y - dy * t) < R * 1.25) done[k] = 1; }); tell(); if (done.filter(Boolean).length >= P.length * .93) end(); };
    var move = function (X, Y) { var b = c.getBoundingClientRect(); rl.style.transform = 'translate(' + (X / W * b.width + b.left - p.getBoundingClientRect().left - rl.clientWidth / 2) + 'px,' + (Y / H * b.height + b.top - p.getBoundingClientRect().top - rl.clientWidth * .22) + 'px)'; };
    var at = function (e) { var b = c.getBoundingClientRect(); return { x: (e.clientX - b.left) / b.width * W, y: (e.clientY - b.top) / b.height * H }; };
    var auto = function (to, ms, cb) { var me = ++run, a = null, t0 = performance.now(); p.classList.add('is-on'); (function go(t) { if (me !== run) return; var q = Math.min(1, (t - t0) / ms), f = q * to * (P.length - 1), i = Math.floor(f), A = P[i], B = P[Math.min(P.length - 1, i + 1)], u = f - i, n = { x: (A[0] + (B[0] - A[0]) * u) / 100 * W, y: (A[1] + (B[1] - A[1]) * u) / 100 * H + Math.sin(q * to * 60) * H * .05 }; dab(a || n, n); a = n; move(n.x, n.y); if (q < 1 && !fin) requestAnimationFrame(go); else { p.classList.remove('is-on'); if (cb) cb(); } })(t0); };
    im.onload = function () {
      H = Math.round(W * im.naturalHeight / im.naturalWidth); c.width = W; c.height = H; reset();
      if (!still) seen(p, function () { if (!used) auto(.34, 1700); }, .5);
      p.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { run++; used = 1; p.classList.add('is-on'); last = null; } });
      p.addEventListener('pointerleave', function () { p.classList.remove('is-on'); last = null; });
      p.addEventListener('pointerdown', function (e) { run++; used = 1; last = at(e); p.classList.add('is-on'); move(last.x, last.y); if (!fin) dab(last, last); });
      p.addEventListener('pointermove', function (e) { var n = at(e); move(n.x, n.y); if (!fin && (e.pointerType !== 'mouse' || last)) dab(last || n, n); last = n; });
      p.addEventListener('pointercancel', function () { last = null; p.classList.remove('is-on'); });
    };
    im.src = 'img/asahi-b.webp';
    $('.all').addEventListener('click', function () { used = 1; if (fin) return; if (still) end(); else auto(1, 2800, end); }); $('.re').addEventListener('click', function () { used = 1; reset(); });
  }
  /* お問い合わせ：書いた内容が、工事看板に入る */
  var s = $('.s-n'); if (s) { var I = $$('.form input:not([type=radio])'), k = function () { s.textContent = I[0].value.trim() ? I[0].value.trim() + ' 様邸' : 'あなたの家'; $('.s-p').textContent = I[3].value.trim() || '　'; var q = $('.form [name=k]:checked'); if (q) $('.s-k').textContent = q.value; }; $('.form').addEventListener('input', k); $('.form').addEventListener('change', k); setTimeout(k); }
});

})();
