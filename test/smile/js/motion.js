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

/* いちにちの映画：時計の針と、部屋の光が、スクロールで進む */
var fm = $('.film'); if (fm) { var P = $$('.fm-p', fm), Q = $$('.fm-s', fm), hh = $('.h', fm), hm = $('.m', fm), nb = $('.fm-n b', fm), li = $('.fm-l', fm), ov = $('.fm-o', fm), ck = $('.fm-c', fm), T = [420, 600, 900, 1080, 1260], N = P.length, C = $$('.fm-r', fm);
  var L = [[255, 226, 150, .34], [255, 246, 214, .22], [255, 238, 196, .26], [255, 138, 60, .42], [40, 60, 130, .0]], D = [[60, 40, 10, .0], [60, 40, 10, 0], [60, 40, 10, .04], [70, 24, 10, .05], [12, 18, 54, .2]], mx = function (a, b, t) { return a.map(function (v, i) { return mix(v, b[i], t); }); }, rg = function (c) { return 'rgba(' + c.slice(0, 3).map(Math.round).join() + ',' + c[3].toFixed(3) + ')'; };
  add(fm, 1, function (p) { var v = Math.min(p * (N - .3), N - .001), k = Math.min(N - 1, Math.floor(v)), f = v - k, t = ez(seg(f, .62, .9)), n = Math.round(mix(T[k], T[Math.min(N - 1, k + 1)], t) / 5) * 5, u = mix(T[k], T[Math.min(N - 1, k + 1)], t), k1 = Math.min(N - 1, k + 1);
    P.forEach(function (x, i) { var o = i < k ? 0 : i === k ? 1 : i === k + 1 ? 1 : 0; x.style.visibility = o ? 'visible' : 'hidden'; x.style.clipPath = i === k + 1 ? 'circle(' + t * 142 + '% at ' + mix(12, 88, (u - 420) / 840) + '% ' + (74 - Math.sin((u - 420) / 840 * 3.14) * 66) + '%)' : 'none'; x.firstElementChild.style.transform = 'scale(' + (1.13 - .1 * (i === k ? .5 + f * .5 : i === k + 1 ? f * .5 : 0)) + ')'; });
    Q.forEach(function (x, i) { var a = i === k ? (k === N - 1 ? 1 : 1 - seg(f, .58, .68)) : i === k + 1 ? seg(f, .84, .96) : 0; x.style.opacity = a; x.style.transform = 'translate3d(0,' + (i === k ? (k === N - 1 ? 0 : -46 * seg(f, .58, .68)) : 46 * (1 - eo(seg(f, .84, .96)))) + 'px,0)'; x.style.visibility = a > .01 ? 'visible' : 'hidden'; });
    var sp = innerWidth < 761, pn = 0; C.forEach(function (x, i) { var a = i === k ? eo(seg(f, .06, .22)) * (k === N - 1 ? 1 : 1 - ez(seg(f, .54, .66))) : 0, b = $('.fr-b', x), e = $('em', x), w = ez(seg(f, .26, .46)); if (a > pn) pn = a; x.style.visibility = a > .004 ? 'visible' : 'hidden'; x.style.clipPath = sp ? 'inset(' + (1 - a) * 100 + '% 0 0 0)' : 'inset(0 0 0 ' + (1 - a) * 100 + '%)'; $('.fr-p', x).style.transform = sp ? 'translateY(' + (1 - a) * 60 + 'px)' : 'translateX(' + (1 - a) * 90 + 'px)'; if (b) { b.style.clipPath = 'inset(0 0 0 ' + w * 100 + '%)'; e.textContent = w > .5 ? '施工後' : '施工前'; e.classList.toggle('af', w > .5); } });
    P.forEach(function (x) { x.style.translate = sp ? '0 ' + -pn * 21 + '%' : -pn * 20 + '% 0'; }); ck.style.translate = sp ? '' : -pn * 46 + 'vw 0';
    nb.textContent = Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); hh.style.transform = 'rotate(' + u / 720 * 360 + 'deg)'; hm.style.transform = 'rotate(' + u % 60 * 6 + 'deg)'; var c = mx(L[k], L[k1], t), e = mx(D[k], D[k1], t); li.style.background = 'radial-gradient(circle at ' + mix(4, 96, (u - 420) / 840) + '% ' + (46 - Math.sin((u - 420) / 840 * 3.14) * 52) + '%,' + rg(c) + ',transparent 58%)'; ov.style.backgroundColor = rg(e); });
}
/* 最初の画面：窓からの光が、壁をゆっくり横切る */
var kp = $('.kv-p'); if (kp) { var su = d.createElement('i'); su.className = 'sun'; kp.appendChild(su); para('.kv-p img', 2.4); }
wipe('.sc-r .af,.sc-b figure', 0); wipe('.sh-p', 0); rise('.sc header', 0); rise('.on li,.fw ol li', .09); rise('.qa2 details', .05); para('.ed-p img', 5);
$$('.on li b').forEach(function (b) { var m = b.textContent.match(/^(\d+)(.*)/); if (m) seen(b, function () { b.classList.add('pop'); }, .6); });

/* 場所のボタン：その場面まで、すぐに進む */
if (fm) $$('.pm a[data-k]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var c = fm.firstElementChild, t = parseFloat(getComputedStyle(c).top) || 0, p = (+a.dataset.k + .5) / (N - .3); scrollTo({ top: fm.getBoundingClientRect().top + scrollY - t + p * (fm.offsetHeight - c.offsetHeight), behavior: 'smooth' }); }); });
})();
