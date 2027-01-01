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
/* 建て方：スクロールで、土台、柱、梁、屋根の順に組み上がる */
var hk = $('.hk'); if (hk) { var hp = 0, draw3 = null, li = $$('.hk li', hk), hx = $$('.hk-x p', hk), base = (d.currentScript || {}).src || new URL('js/motion.js', location.href).href;
  add(hk, 1, function (p) { hp = p; var q = seg(p, .03, .88) * 1.05, n = p < .03 ? -1 : q < .2 ? 0 : q < .4 ? 1 : q < .6 ? 2 : q < .705 ? 3 : 4; li.forEach(function (x, i) { x.classList.toggle('on', i <= n); x.classList.toggle('now', i === n && p < .9); }); var m = p > .9 ? 6 : n + 1; hx.forEach(function (x, i) { x.classList.toggle('on', i === m); }); if (draw3) draw3(p); });
  new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting) return; o.disconnect(); import(new URL('three.module.min.js', base).href).then(function (T) { draw3 = make(T, $('canvas', hk)); draw3(hp); }).catch(function () { hk.classList.add('no3'); }); }, { rootMargin: '1400px 0px' }).observe(hk); }
function make(T, cv) {
  var re = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); re.shadowMap.enabled = true; re.shadowMap.type = T.PCFSoftShadowMap; re.toneMapping = T.ACESFilmicToneMapping; re.toneMappingExposure = 1.12; re.outputColorSpace = T.SRGBColorSpace;
  var sc = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 200), sun = new T.DirectionalLight('#fff0d6', 4.1); sun.position.set(-9, 15, 9); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); var c = sun.shadow.camera; c.left = c.bottom = -11; c.right = c.top = 11; c.near = 1; c.far = 40; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 5; sc.add(sun, new T.HemisphereLight('#fdf6ea', '#a98d6c', 1.35)); var fi = new T.DirectionalLight('#cfe0ff', .7); fi.position.set(8, 5, -7); sc.add(fi);
  /* 木の肌：年輪の筋を、長さの向きに描く */
  var tex = function (seed, end) { var k = d.createElement('canvas'), w = k.width = end ? 128 : 1024, h = k.height = 128, x = k.getContext('2d'), R = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; x.fillStyle = end ? '#d9b684' : '#dcb887'; x.fillRect(0, 0, w, h);
    if (end) { for (var r = 4; r < 130; r += 3.5 + R() * 3) { x.strokeStyle = 'rgba(140,86,38,' + (.2 + R() * .3) + ')'; x.lineWidth = 1 + R(); x.beginPath(); x.arc(56, 70, r, 0, 7); x.stroke(); } } else { for (var i = 0; i < 70; i++) { var y = R() * h, a = 2 + R() * 7, f = R() * 6; x.strokeStyle = 'rgba(' + (R() > .5 ? '150,96,46,' : '244,214,166,') + (.07 + R() * .22) + ')'; x.lineWidth = .6 + R() * 2.4; x.beginPath(); for (var q = 0; q <= w; q += 32) x.lineTo(q, y + Math.sin(q / w * 5 + f) * a); x.stroke(); } for (i = 0; i < 3; i++) { var X = R() * w, Y = 20 + R() * 88; x.fillStyle = 'rgba(110,62,26,.7)'; x.beginPath(); x.ellipse(X, Y, 9, 5, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(140,86,40,.4)'; for (var z = 1; z < 5; z++) { x.beginPath(); x.ellipse(X, Y, 9 + z * 7, 5 + z * 3, 0, 0, 7); x.stroke(); } } }
    var t = new T.CanvasTexture(k); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; };
  var W = [11, 223, 907, 5021].map(function (s, i) { return new T.MeshStandardMaterial({ map: tex(s), roughness: .74, color: ['#ffffff', '#f7ebd9', '#fff6ea', '#f3e2cb'][i] }); }), E = new T.MeshStandardMaterial({ map: tex(77, 1), roughness: .8 }), co = new T.MeshStandardMaterial({ color: '#b9b4ab', roughness: .95 }), W2 = W.map(function (m) { var c = m.clone(); c.color.set('#9a7a58'); return c; }), E2 = E.clone(); E2.color.set('#9a7a58');
  var M = [], g = new T.Group(), n = 0; sc.add(g);
  /* 1本：両はしの点と太さ。steps は組む順番 */
  var bar = function (a, b, w, h, t, from) { var A = new T.Vector3().fromArray(a), B = new T.Vector3().fromArray(b), L = A.distanceTo(B), ge = new T.BoxGeometry(L, h, w), uv = ge.attributes.uv, m = W[n % 4], o = (n * .37) % 1; for (var i = 0; i < uv.count; i++) { if (i > 7) uv.setXY(i, uv.getX(i) * L / 3.4 + o, uv.getY(i) * (h < .13 ? .5 : 1) + o); } var me = new T.Mesh(ge, [E, E, m, m, m, m]); me.position.copy(A).add(B).multiplyScalar(.5); me.quaternion.setFromUnitVectors(new T.Vector3(1, 0, 0), B.clone().sub(A).normalize()); me.castShadow = me.receiveShadow = true; g.add(me); M.push({ a: me.material, b: [E2, E2, W2[n % 4], W2[n % 4], W2[n % 4], W2[n % 4]], s: t < .2 ? 0 : t < .4 ? 1 : t < .6 ? 2 : t < .705 ? 3 : 4, m: me, p: me.position.clone(), t: t, f: from || [0, 4.2, 0] }); n++; };
  var U = .91, X = [-4, -2, 0, 2, 4].map(function (v) { return v * U; }), Z = [-3, -1, 1, 3].map(function (v) { return v * U; }), y0 = .46, H1 = 2.75, H2 = 2.6, y1 = y0 + .12 + H1, y2 = y1 + .24 + H2, k = .12, i, j;
  var fb = new T.Mesh(new T.BoxGeometry(8 * U + .5, .1, 6 * U + .5), co); fb.position.y = .05; fb.receiveShadow = true; g.add(fb); [[X[0], X[4], 1], [Z[0], Z[3], 0]].forEach(function (r) { (r[2] ? Z : X).forEach(function (v) { var ge = new T.BoxGeometry(r[2] ? r[1] - r[0] + .15 : .15, .4, r[2] ? .15 : r[1] - r[0] + .15), m = new T.Mesh(ge, co); m.position.set(r[2] ? 0 : v, .26, r[2] ? v : 0); m.castShadow = m.receiveShadow = true; g.add(m); }); });
  Z.forEach(function (z, a) { bar([X[0] - .06, y0 + .06, z], [X[4] + .06, y0 + .06, z], k, k, a * .02, [-5, .6, 0]); }); X.forEach(function (x, a) { bar([x, y0 + .06, Z[0] + .06], [x, y0 + .06, Z[3] - .06], k, k, .06 + a * .016, [0, .6, 5]); });
  var c0 = 0; X.forEach(function (x, a) { Z.forEach(function (z, b) { if (a % 2 && b % 3 && a !== 1) return; bar([x, y0 + .12, z], [x, y1, z], k, k, .2 + c0++ * .0088, [0, 3.6, 0]); }); });
  /* 間柱と、筋かい */
  [Z[0], Z[3]].forEach(function (z, b) { for (i = 0; i < 4; i++) bar([X[i] + U, y0 + .12, z], [X[i] + U, y1, z], .105, .04, .33 + i * .008 + b * .01, [0, 3, 0]); }); [[X[0], X[1], Z[3]], [X[4], X[3], Z[3]], [X[0], X[1], Z[0]]].forEach(function (r, i) { bar([r[0], y0 + .16, r[2]], [r[1], y1 - .04, r[2]], .045, .09, .37 + i * .01, [0, 2, r[2] > 0 ? 3 : -3]); });
  Z.forEach(function (z, a) { bar([X[0] - .06, y1 + .12, z], [X[4] + .06, y1 + .12, z], k, .24, .4 + a * .02, [0, 4.4, 0]); }); X.forEach(function (x, a) { bar([x, y1 + .12, Z[0] + .06], [x, y1 + .12, Z[3] - .06], k, .24, .47 + a * .014, [0, 4.4, 0]); });
  for (i = 0; i < 17; i++) bar([X[0] + i * U / 2 + .001, y1 + .285, Z[0]], [X[0] + i * U / 2 + .001, y1 + .285, Z[3]], .045, .09, .535 + i * .003, [0, 2.6, 0]);
  c0 = 0; X.forEach(function (x, a) { Z.forEach(function (z, b) { if (a % 2 && b % 3) return; bar([x, y1 + .24, z], [x, y2, z], k, k, .6 + c0++ * .0066, [0, 3.4, 0]); }); });
  Z.forEach(function (z, a) { bar([X[0] - .7, y2 + .09, z], [X[4] + .7, y2 + .09, z], k, .18, .7 + a * .012, [0, 4, 0]); }); X.forEach(function (x, a) { bar([x, y2 + .1, Z[0]], [x, y2 + .1, Z[3]], k, .2, .73 + a * .008, [0, 4, 0]); });
  var pt = .46, rh = function (z) { return y2 + .24 + (Z[3] - Math.abs(z)) * pt; }; [0, 2, 4].forEach(function (a, i) { bar([X[a], y2 + .2, 0], [X[a], rh(0) - .06, 0], k, k, .78 + i * .008, [0, 3, 0]); [-1, 1].forEach(function (s) { bar([X[a], y2 + .2, s * 1.5 * U], [X[a], rh(1.5 * U) - .06, s * 1.5 * U], .1, .1, .79 + i * .008, [0, 3, 0]); }); });
  bar([X[0] - .7, rh(0), 0], [X[4] + .7, rh(0), 0], k, .18, .82, [0, 4.6, 0]); [-1, 1].forEach(function (s) { bar([X[0] - .7, rh(1.5 * U), s * 1.5 * U], [X[4] + .7, rh(1.5 * U), s * 1.5 * U], .1, .1, .835, [0, 4, 0]); });
  for (i = 0; i <= 20; i++) [-1, 1].forEach(function (s) { var x = X[0] - .66 + i * (8 * U + 1.32) / 20, zz = Z[3] + .75; bar([x, rh(0) + .13, 0], [x, rh(0) + .13 - zz * pt, s * zz], .045, .09, .855 + i * .0042, [0, 2.4, s * 2.2]); });
  var fl = new T.Mesh(new T.PlaneGeometry(90, 90), new T.ShadowMaterial({ opacity: .3, color: '#4a2f16' })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; sc.add(fl);
  return function (p) {
    var w = cv.clientWidth, h = cv.clientHeight, r = Math.min(1.75, devicePixelRatio || 1); if (!w) return; if (cv.dataset.s !== w + 'x' + h) { re.setPixelRatio(r); re.setSize(w, h, false); cam.aspect = w / h; cv.dataset.s = w + 'x' + h; }
    var q = seg(p, .03, .88) * 1.05, now = p > .9 || p < .03 ? -1 : q < .2 ? 0 : q < .4 ? 1 : q < .6 ? 2 : q < .705 ? 3 : 4; M.forEach(function (o) { var on = o.s === now; if (o.on !== on) { o.on = on; o.m.material = on ? o.b : o.a; } var t = cl((q - o.t) / .055), e = 1 - Math.pow(1 - t, 3.2); o.m.visible = t > 0; o.m.position.set(o.p.x + o.f[0] * (1 - e), o.p.y + o.f[1] * (1 - e), o.p.z + o.f[2] * (1 - e)); });
    var an = mix(-.98, -.4, p), sp = w < 760, ds = (sp ? 28 : 22.5) * mix(.88, 1.16, seg(p, 0, .8)), cy = mix(1.7, 3.05, seg(p, .1, .8)), el = mix(.3, .2, p); cam.position.set(Math.sin(an) * Math.cos(el) * ds, cy + Math.sin(el) * ds, Math.cos(an) * Math.cos(el) * ds); cam.lookAt(0, cy, 0); if (sp) cam.setViewOffset(w, h, 0, -h * .03, w, h); else cam.setViewOffset(w, h, -w * .17, h * .02, w, h); re.render(sc, cam);
  };
}
wipe('.w1,.wd-g figure,.kc-g img', 0); wipe('.ry figure>div', .16); rise('.hi li,.wd-g figcaption', .07); para('.te-p img', 6); para('.ed-p img', 5);
var ko = $('.hs-k'); if (ko) { ko.classList.add('ko'); seen(ko, function () { ko.classList.add('go'); }, .3); }
})();
