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

/* 最初の画面：ローラーで、橋と家に色が入る */
$$('.kv-2 figure').forEach(function (f, i) { var m = $('img', f), c = d.createElement('canvas'); f.appendChild(c); f.classList.add('un'); var q = getComputedStyle(m).objectPosition.split(' ').map(function (v) { return parseFloat(v) / 100; }), dr = painter(c, m.getAttribute('src'), { n: innerWidth < 761 ? 7 : 6, x: q[0], y: q[1] }), z = 0, w = new Image(); w.onload = function () { if (!z) { z = 1; setTimeout(function () { run(2600, dr, function () { f.classList.add('dn'); }); }, 700 + i * 900); } }; w.src = m.src; });
/* 豊水橋：スクロールした分だけ、緑になる */
var hy = $('.hy'); if (hy) { var hc = $('canvas', hy), hp = painter(hc, hc.dataset.src, { n: 11, x: .6, y: .5 }), hb = $('.hy-m b', hy), hs = $('.hy-m small', hy), hi = $('.hy-m i', hy), h2 = $('.b', hy), him = $('.hy-p', hy), hz = $('.hy-z', hy);
  add(hy, 1, function (p) { var q = seg(p, .08, .7); hp(q); hz.style.opacity = seg(p, .76, .92); hb.textContent = Math.round(q * 100); hs.textContent = q <= 0 ? '着工前' : q < 1 ? '塗装中' : '竣工'; hi.style.transform = 'scaleX(' + q + ')'; h2.style.clipPath = 'inset(-10% ' + (100 - 104 * ez(seg(p, .56, .74))) + '% -10% 0)'; him.style.transform = 'scale(' + mix(1.08, 1, p) + ')'; }); }
/* 施工前の写真を、塗って竣工にする */
$$('[data-pt]').forEach(function (b) { var m = $('img', b), c = d.createElement('canvas'), s = $('span', b), dr; b.classList.add('ptd'); b.style.setProperty('--b', 'url(../' + b.dataset.pt + ')'); b.appendChild(c); dr = painter(c, m.getAttribute('src'), { n: 8 }); s.textContent = '塗装中'; seen(b, function () { run(3400, dr, function () { b.classList.add('dn'); s.textContent = '竣工'; }); }, .45); });
wipe('.hs2.b .pr2>div', .14); wipe('.pc2 li', 0); wipe('.tm-g>img', 0); rise('.kc figure,.lj-3 div,.tm nav a', .09); rise('.ed .bd', 0);
})();
