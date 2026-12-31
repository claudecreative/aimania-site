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
/* 鉋をかけると、下から次の画面が現れる */
var pl = $('.pl'); if (pl) {
  var kv = $('.kv', pl), cv = $('canvas.kz', pl), cx = cv.getContext('2d'), G = []; for (var i = 0; i < 46; i++) G.push([Math.random() * 6.283, .25 + Math.random() * .75, Math.random() * 6]);
  add(pl, 1, function (p) {
    var W = cv.clientWidth, h = cv.clientHeight, r = Math.min(1.5, devicePixelRatio || 1), q = seg(p, .1, .94); q = q * q * (3 - 2 * q); if (cv.width !== Math.round(W * r)) { cv.width = Math.round(W * r); cv.height = Math.round(h * r); }
    var R = mix(18, Math.min(130, W * .13), Math.sqrt(q)), tl = Math.min(110, W * .1), X = mix(-R * 2.4 - tl, W + R * 1.4 + tl, q), a = X + tl, b = X - tl; kv.style.clipPath = 'polygon(' + a + 'px 0,100% 0,100% 100%,' + b + 'px 100%)';
    kv.style.visibility = q >= 1 ? 'hidden' : ''; cx.setTransform(r, 0, 0, r, 0, 0); cx.clearRect(0, 0, W, h); if (q <= 0 || q >= 1) return;
    cx.save(); cx.transform(1, 0, -2 * tl / h, 1, a, 0); /* 辺にそって傾ける */
    var g = cx.createLinearGradient(-R * 1.6, 0, 0, 0); g.addColorStop(0, 'rgba(60,40,15,0)'); g.addColorStop(1, 'rgba(60,40,15,.42)'); cx.fillStyle = g; cx.fillRect(-R * 1.6, 0, R * 1.6, h);
    g = cx.createLinearGradient(R * 2, 0, R * 3.4, 0); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.fillRect(R * 1.8, 0, R * 1.6, h);
    g = cx.createLinearGradient(0, 0, R * 2, 0); [[0, '#a08a66'], [.13, '#cdb48a'], [.36, '#f2e6c9'], [.52, '#fffaea'], [.7, '#e6d2ab'], [.88, '#b59a6d'], [1, '#7d6743']].forEach(function (c) { g.addColorStop(c[0], c[1]); }); cx.fillStyle = g; cx.fillRect(0, 0, R * 2, h);
    var ro = X / R * .9; G.forEach(function (v) { var t = (v[0] + ro) % 6.283; if (t < 0) t += 6.283; if (t > 3.1416) return; var x = R - Math.cos(t) * R, w = Math.sin(t); cx.strokeStyle = 'rgba(120,74,28,' + (.12 + .34 * v[1]) * w + ')'; cx.lineWidth = (.6 + v[1] * 1.8) * (.3 + w); cx.beginPath(); cx.moveTo(x, 0); for (var y = 0; y <= h; y += h / 7) cx.lineTo(x + Math.sin(y / h * 3 + v[2]) * 3.2 * w, y); cx.stroke(); });
    /* もう一巻き、うすく重なる */
    g = cx.createLinearGradient(R * .5, 0, R * 1.72, 0); g.addColorStop(0, 'rgba(255,246,222,0)'); g.addColorStop(.12, 'rgba(255,246,222,.7)'); g.addColorStop(.5, 'rgba(255,240,205,.25)'); g.addColorStop(1, 'rgba(160,110,50,0)'); cx.fillStyle = g; cx.fillRect(R * .5, 0, R * 1.25, h); cx.fillStyle = 'rgba(105,68,28,.5)'; cx.fillRect(R * .5 - 1, 0, 1.6, h);
    cx.restore();
  });
}
/* 2027から1953へ、年がもどる */
var yb = $('.kv h1 b'); if (yb && scrollY < 200) { yb.style.minWidth = yb.offsetWidth + 'px'; run(1900, function (p) { yb.textContent = Math.round(mix(new Date().getFullYear(), 1953, eo(p))); }); }
/* ふすまが開いて、二間がひとつになる */
var fs = $('.fs'); if (fs) { var fl = $('.fs-l', fs), fr = $('.fs-r', fs), fa = $('.fs-a img', fs), f1 = $('.fs-h .a', fs), f2 = $('.fs-h .b', fs), ft = $('.fs-t', fs), fb = $('.fs-b', fs);
  add(fs, 1, function (p) { var q = ez(seg(p, .2, .78)), u = seg(p, .7, .92); fl.style.transform = 'translate3d(' + -q * 100 + '%,0,0)'; fr.style.transform = 'translate3d(' + q * 100 + '%,0,0)'; fa.style.transform = 'scale(' + mix(1.16, 1, q) + ')'; f1.style.opacity = 1; f2.style.opacity = seg(p, .42, .62); f2.style.transform = 'translateY(' + mix(40, 0, eo(seg(p, .42, .66))) + 'px)'; ft.style.opacity = u; ft.style.transform = 'translateY(' + mix(30, 0, eo(u)) + 'px)'; ft.style.pointerEvents = u > .5 ? '' : 'none'; fb.textContent = q > .5 ? '施工後' : '施工前'; });
}
wipe('.r2-s figure', .16); wipe('.bk-1,.bk-2,.ks-g img,.ix-p,.nk-p', .12); rise('.nk li', .07); rise('.bk-t,.r2-s h3,.qa details', .06); para('.hand>img', 7); para('.en-p img', 5);
})();
