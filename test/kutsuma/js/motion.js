(function () {
'use strict';
/* 動き：スクロールに合わせて進む場面と、見えたときの現れ方 */
var d = document, H = d.documentElement;
if (matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window)) return;
H.classList.add('mo');
var $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
var cl = function (v, a, b) { return Math.max(a == null ? 0 : a, Math.min(b == null ? 1 : b, v)); }, mix = function (a, b, t) { return a + (b - a) * t; };
var seg = function (p, a, b) { return cl((p - a) / (b - a)); }, ez = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }, eo = function (t) { return 1 - Math.pow(1 - t, 3); };
var S = [], on = 0;
/* pin：中の画面を止めたまま、0から1まで進む。view：画面を通りすぎるあいだ、0から1まで進む */
function tick() {
  on = 0; var more = 0, h = innerHeight;
  S.forEach(function (s) {
    var b = s.el.getBoundingClientRect(), t; s.near = b.bottom > -h * .4 && b.top < h * 1.4; if (!s.near && !s.first) return;
    if (s.pin) { var c = s.el.firstElementChild, top = parseFloat(getComputedStyle(c).top) || 0; t = cl((top - b.top) / Math.max(1, b.height - c.offsetHeight)); } else t = cl((h - b.top) / (h + b.height));
    var n = s.first ? t : s.p + (t - s.p) * .17; if (Math.abs(t - n) < .0005) n = t; if (n !== s.p || s.first) { s.p = n; s.fn(n, s); } s.first = 0; if (n !== t) more = 1;
  }); if (more) go();
}
function go() { if (!on) { on = 1; requestAnimationFrame(tick); } }
function add(el, pin, fn) { if (!el) return; S.push({ el: el, pin: pin, fn: fn, first: 1 }); go(); }
var redo = function () { S.forEach(function (s) { s.first = 1; }); go(); };
addEventListener('scroll', go, { passive: true }); addEventListener('resize', redo); addEventListener('load', redo);
function seen(el, fn, th) { if (el) new IntersectionObserver(function (e, o) { e.forEach(function (x) { if (x.isIntersecting) { o.unobserve(x.target); fn(x.target); } }); }, { threshold: th == null ? .15 : th, rootMargin: th === 0 ? '0px 0px -16% 0px' : '0px 0px -6% 0px' }).observe(el); }
function run(ms, fn, cb) { var t0 = performance.now(); (function f(t) { var p = cl((t - t0) / ms); fn(p); if (p < 1) requestAnimationFrame(f); else if (cb) cb(); })(t0); }
/* 見出し：1行ずつ、下から現れる */
$$('.p-top main h2').forEach(function (h) {
  if (h.closest('.stg,.kv') || h.matches('.vh') || h.closest('.bk-w')) return;
  h.innerHTML = h.innerHTML.split(/<br\s*\/?>/).map(function (l, i) { return '<span class="ml"><span style="transition-delay:' + i * .11 + 's">' + l + '</span></span>'; }).join('');
  h.classList.add('mh'); seen(h, function () { h.classList.add('go'); }, .3);
});
/* 写真：会社ごとに決めた向きに、めくれて現れる */
function wipe(sel, gap) { $$(sel).forEach(function (x) { x.classList.add('mw'); var k = [].indexOf.call(x.parentElement.children, x); x.style.setProperty('--d', (gap ? k * gap : 0) + 's'); seen(x, function () { x.classList.add('go'); }, 0); }); }
function rise(sel, gap) { $$(sel).forEach(function (x) { x.classList.add('mr'); var k = [].indexOf.call(x.parentElement.children, x); x.style.setProperty('--d', (gap || 0) * k + 's'); seen(x, function () { x.classList.add('go'); }, .1); }); }
/* 大きな写真：ゆっくりずれて、奥行きを出す */
function para(sel, n) { $$(sel).forEach(function (m) { m.classList.add('mp'); add(m.parentElement, 0, function (p) { m.style.transform = 'translate3d(0,' + mix(-n, n, p) + '%,0) scale(' + (1 + n / 42) + ')'; }); }); }
/* 塗る：ローラーのあとを残しながら、写真に色が入っていく */
function painter(cv, src, o) {
  var im = new Image(), x = cv.getContext('2d'), ok = 0, last = 0, B = [], n = o.n || 7, rnd = function (i) { var v = Math.sin(i * 91.7 + 13.1) * 43758.5; return v - Math.floor(v); };
  for (var i = 0; i < n; i++) { var q = []; for (var j = 0; j < 26; j++) q.push([rnd(i * 40 + j), rnd(i * 71 + j * 3 + 5), rnd(i * 13 + j * 7 + 2)]); B.push(q); }
  var draw = function (p) {
    last = p; if (!ok) return; var W = cv.clientWidth, Hh = cv.clientHeight, r = Math.min(1.5, devicePixelRatio || 1); if (!W) return; if (cv.width !== Math.round(W * r) || cv.height !== Math.round(Hh * r)) { cv.width = Math.round(W * r); cv.height = Math.round(Hh * r); }
    x.setTransform(r, 0, 0, r, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, Hh); x.fillStyle = '#000'; if (p <= 0) return;
    if (p >= 1) x.fillRect(0, 0, W, Hh); else { var bw = W / n, st = .5, tot = 1 + (n - 1) * st;
      for (var i = 0; i < n; i++) { var t = cl(p * tot - i * st); if (t <= 0) continue; t = ez(t); var up = i % 2, len = (Hh + 90) * t;
        B[i].forEach(function (q, j) { var w = bw * 1.24 / 26, X = i * bw - bw * .12 + j * w, e = j < 2 || j > 23 ? .35 + q[0] * .6 : 1, L = Math.max(0, len - q[1] * 54 - (e < 1 ? q[2] * 90 : 0)); x.globalAlpha = e; x.fillRect(X, up ? Hh - L : 0, w + .8, L); if (t < 1) { x.globalAlpha = .45 * e; x.fillRect(X, up ? Hh - L - 26 * q[2] : L, w * .8, 26 * q[2]); } }); x.globalAlpha = 1; } }
    x.globalCompositeOperation = 'source-in'; var k = Math.max(W / im.naturalWidth, Hh / im.naturalHeight), w2 = im.naturalWidth * k, h2 = im.naturalHeight * k; x.drawImage(im, (W - w2) * (o.x == null ? .5 : o.x), (Hh - h2) * (o.y == null ? .5 : o.y), w2, h2); x.globalCompositeOperation = 'source-over';
  };
  im.onload = function () { ok = 1; draw(last); }; im.src = src; addEventListener('resize', function () { draw(last); }); return draw;
}

/* 懐中電灯：光があたったところから、家がなおっていく */
var lt = $('.lt'); if (lt) { var bx = lt.firstElementChild, g = $('.lt-g', bx), A = $$('a', g), dk = $('.lt-d', bx), nn = $('.lt-n b', bx), sy = $('.lt-s', bx), nm = 0, hx = -1, hy = -1, tx = -1, ty = -1, own = 0, pp = 0, live = 0, fine = matchMedia('(hover:hover)').matches;
  var lk = $('.lt-k', bx), F = $$('.zy-r article').map(function (r) { var m = $$('img', r), D = $$('dd', r); return [m[1].getAttribute('src'), m[0].getAttribute('src'), r.dataset.n, D[1].innerHTML, D[2].innerHTML]; }), fw = $('.lt-w', bx), fb = $('.lb', bx), fa = $('.la', bx), fc = $('.lt-c', bx), cur = -1, tm = 0;
  /* いま、あかりが当たっている1件を、横に大きく出す */
  var feat = function (i, now) { if (i === cur || !F[i] || (!now && Date.now() - tm < 620)) return; cur = i; tm = Date.now(); nn.textContent = i + 1; A.forEach(function (a, k) { a.classList.toggle('cur', k === i); }); fb.src = F[i][0]; fa.src = F[i][1]; fa.alt = F[i][2] + '：工事のあと'; sy.innerHTML = F[i][3]; lk.dataset.c = i; fc.innerHTML = F[i][4]; fw.classList.remove('go'); void fw.offsetWidth; fw.classList.add('go'); [1, 2].forEach(function (z) { if (F[i + z]) new Image().src = F[i + z][1]; }); };
  var lit = function (x, y, R) { var bi = -1, bd = 1e9; A.forEach(function (a, i) { var l = a.offsetLeft + a.offsetWidth / 2, t = a.offsetTop + a.offsetHeight / 2, D = Math.hypot(l - x, t - y); if (D < bd) { bd = D; bi = i; } if (!a.on && D < R * .62) { a.on = 1; a.classList.add('go'); nm++; if (nm === A.length) bx.classList.add('all'); } }); if (bi >= 0 && pp < .9) feat(bi); };
  var vw_ = $('.lt-v', bx);
  var put = function () { var W = g.offsetWidth, h = g.offsetHeight, V = vw_.clientHeight, tall = h > V + 4, R = Math.max(96, Math.min(W, h) * .25) * (1 + seg(pp, .88, 1) * 9); if (tx < 0 || !own) { var q = seg(pp, .02, .9), n = tall ? 12 : 4, z = q * n, k = Math.min(n - 1, Math.floor(z)), f = z - k; tx = W * (k % 2 ? 1 - f : f) * .92 + W * .04; ty = h * (k + .5) / n; } hx = hx < 0 ? tx : hx + (tx - hx) * .16; hy = hy < 0 ? ty : hy + (ty - hy) * .16;
    g.style.transform = tall ? 'translateY(' + -Math.max(0, Math.min(h - V, hy - V * .5)) + 'px)' : ''; dk.style.background = 'radial-gradient(circle ' + R + 'px at ' + hx + 'px ' + hy + 'px,rgba(255,226,150,.12) 0,rgba(255,216,130,.06) 46%,rgba(9,22,18,.2) 76%,rgba(9,22,18,.42) 100%)'; lit(hx, hy, R); if (pp > .985) A.forEach(function (a) { if (!a.on) lit(a.offsetLeft + a.offsetWidth / 2, a.offsetTop + a.offsetHeight / 2, 9); });
    if (live && (Math.abs(tx - hx) > .6 || Math.abs(ty - hy) > .6)) requestAnimationFrame(put); else live = 0; }, kick = function () { if (!live) { live = 1; requestAnimationFrame(put); } };
  add(lt, 1, function (p) { pp = p; if (p > .86) own = 0; if (!own) tx = -1; kick(); });
  if (fine) { bx.addEventListener('pointermove', function (e) { if (pp > .86) return; var b = g.getBoundingClientRect(); own = 1; tx = e.clientX - b.left; ty = e.clientY - b.top; kick(); }); bx.addEventListener('pointerleave', function () { own = 0; }); }
  A.concat([lk]).forEach(function (a) { a.addEventListener('click', function (e) { var b = $$('.zy-l button')[+a.dataset.c]; if (!b) return; e.preventDefault(); if (b.parentElement.hidden) { var gg = b.parentElement.dataset.g.split(' ')[0]; $$('.zy-f button').forEach(function (x) { if (x.dataset.g === gg) x.click(); }); } b.click(); $('#karte').scrollIntoView({ behavior: 'smooth' }); }); });
}
/* 記録：工事の前の写真から、あとの写真へ */
$$('.zy-r article').forEach(function (a) { new MutationObserver(function () { if (!a.hidden) { a.classList.remove('in'); void a.offsetWidth; a.classList.add('in'); } }).observe(a, { attributes: true, attributeFilter: ['hidden'] }); });
wipe('.pj-p,.ed-p', 0); rise('.pj li,.fr ol li,.qa3 details', .07); para('.pd-p img', 6); rise('.pd figure', 0);
$$('.mg-g .n b').forEach(function (b) { var t = b.textContent; if (/^\d+$/.test(t)) return; }); $$('.mg-g i').forEach(function (i) { i.classList.add('bar'); seen(i, function () { i.classList.add('go'); }, .5); });
})();
