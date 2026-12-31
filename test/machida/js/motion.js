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
/* 最初の1棟から、3,500棟の町へ：カメラが引いていく */
var dt = $('.dots'); if (dt) { var tb = d.createElement('div'), tc = d.createElement('canvas'), tn = $('h2 b', dt), tp = 0, tdraw = null, tbase = (d.currentScript || {}).src || new URL('js/motion.js', location.href).href; tc.className = 'tw-c'; tc.setAttribute('role', 'img'); tc.setAttribute('aria-label', '最初の​赤い​屋根の​家から、​3,500棟の​町へ​広がっていく模型'); $('canvas', dt).remove(); while (dt.firstChild) tb.appendChild(dt.firstChild); tb.insertBefore(tc, tb.firstChild); dt.appendChild(tb); dt.classList.add('stg', 'tw');
  var cnt = function (p) { return Math.max(1, Math.round(3500 * Math.pow(seg(p, .1, .84), 2.6))); };
  add(dt, 1, function (p) { tp = p; tn.textContent = String(cnt(p)).replace(/\B(?=(\d{3})+$)/g, ','); dt.classList.toggle('full', cnt(p) >= 3500); dt.classList.toggle('many', cnt(p) > 150); if (tdraw) tdraw(p, cnt(p)); });
  new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting) return; o.disconnect(); import(new URL('three.module.min.js', tbase).href).then(function (T) { tdraw = town(T, tc); tdraw(tp, cnt(tp)); }).catch(function () { dt.classList.add('no3'); }); }, { rootMargin: '1600px 0px' }).observe(dt); }
function town(T, cv) {
  var re = new T.WebGLRenderer({ canvas: cv, antialias: true }); re.shadowMap.enabled = true; re.shadowMap.type = T.PCFSoftShadowMap; re.toneMapping = T.ACESFilmicToneMapping; re.toneMappingExposure = 1.16; re.outputColorSpace = T.SRGBColorSpace;
  var bg = new T.Color('#1a1814'), sc = new T.Scene(); sc.background = bg; sc.fog = new T.Fog(bg, 60, 200); var cam = new T.PerspectiveCamera(30, 1, .1, 600), sun = new T.DirectionalLight('#ffe3bd', 3.3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0008; sun.shadow.normalBias = .03; sun.shadow.radius = 4; sc.add(sun, sun.target, new T.HemisphereLight('#f3ead9', '#6b4d2e', 1.05));
  var S = 1953, R = function () { S = (S * 16807) % 2147483647; return S / 2147483647; };
  /* 家：箱と、軒の出た切妻屋根 */
  var box = new T.BoxGeometry(1, 1, 1); box.translate(0, .5, 0); var sh = new T.Shape(); sh.moveTo(-.62, -.06); sh.lineTo(0, .44); sh.lineTo(.62, -.06); sh.lineTo(.62, .02); sh.lineTo(0, .53); sh.lineTo(-.62, .02); sh.closePath(); var rf = new T.ExtrudeGeometry(sh, { depth: 1.2, bevelEnabled: false }); rf.translate(0, 0, -.6); (function () { var u = rf.attributes.uv, o = rf.attributes.position; for (var i = 0; i < u.count; i++) u.setXY(i, o.getZ(i) * 1.1, Math.abs(o.getX(i)) * -1.5); })(); var gs = new T.Shape(); gs.moveTo(-.5, 0); gs.lineTo(0, .42); gs.lineTo(.5, 0); gs.closePath(); var ga = new T.ExtrudeGeometry(gs, { depth: 1, bevelEnabled: false }); ga.translate(0, 0, -.5);
  /* 窓のあかり入りの壁 */
  var k = d.createElement('canvas'); k.width = 256; k.height = 128; var x = k.getContext('2d'), wm = function (lit) { x.fillStyle = lit ? '#000' : '#e2c79c'; x.fillRect(0, 0, 256, 128); if (!lit) { for (var i = 0; i < 26; i++) { x.fillStyle = 'rgba(120,76,34,' + (.06 + R() * .16) + ')'; x.fillRect(i * 10, 0, 1.4, 128); } } [[34, 20], [104, 20], [178, 20], [34, 76], [150, 76]].forEach(function (w, i) { var W = i > 3 ? 74 : 42; x.fillStyle = lit ? (i === 1 ? '#3a2410' : '#ffb75a') : '#4a3018'; x.fillRect(w[0], w[1], W, 32); if (!lit) { x.fillStyle = '#6b4826'; x.fillRect(w[0] + 3, w[1] + 5, W - 3, 27); } x.fillStyle = lit ? '#000' : '#c9b48d'; x.fillRect(w[0] + W / 2 - 1.5, w[1], 3, 32); }); var c2 = d.createElement('canvas'); c2.width = 256; c2.height = 128; c2.getContext('2d').drawImage(k, 0, 0); var t = new T.CanvasTexture(c2); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }, wt = wm(0), we = wm(1);
  var mw = new T.MeshStandardMaterial({ map: wt, roughness: .9 }), mg = new T.MeshStandardMaterial({ color: '#dcc094', roughness: .9 }), mr = new T.MeshStandardMaterial({ color: '#ffffff', roughness: .62, map: (function () { var c = d.createElement('canvas'); c.width = c.height = 256; var y = c.getContext('2d'); y.fillStyle = '#fff'; y.fillRect(0, 0, 256, 256); for (var i = 0; i < 16; i++) { var g = y.createLinearGradient(0, i * 16, 0, i * 16 + 16); g.addColorStop(0, 'rgba(0,0,0,.42)'); g.addColorStop(.22, 'rgba(0,0,0,.02)'); g.addColorStop(1, 'rgba(0,0,0,.14)'); y.fillStyle = g; y.fillRect(0, i * 16, 256, 16); for (var j = 0; j < 16; j++) { y.fillStyle = 'rgba(0,0,0,' + (R() * .13) + ')'; y.fillRect(j * 16 + (i % 2) * 8, i * 16, 15, 16); } } var t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; })() });
  /* 町なみ：4棟ずつの区画と、道 */
  var L = []; for (var a = -44; a <= 44; a++) for (var b = -44; b <= 44; b++) { var X = a * 1.75 + Math.floor(a / 4) * 1.5 + Math.floor((a + 6) / 12) * 4.2, Z = b * 1.95 + Math.floor(b / 2) * 1.35 + Math.floor((b + 5) / 10) * 3.8, h = Math.hypot(X * .82, Z); L.push([X, Z, h + R() * 5]); } L.sort(function (p, q) { return p[2] - q[2]; }); L = L.filter(function (v, i) { return i < 1 || R() > .06; }).slice(0, 3500); var o0 = L.findIndex(function (v) { return Math.hypot(v[0], v[1]) < 2.4; }), f0 = L.splice(o0, 1)[0]; L.unshift(f0);
  var N = L.length, A = new T.InstancedMesh(box, [mw, mw, mg, mg, mw, mw], N), B = new T.InstancedMesh(rf, mr, N), C = new T.InstancedMesh(ga, mg, N), col = new T.Color(), P = ['#8a5f3a', '#9c6f45', '#7a5232', '#b0855a', '#6c472b', '#a57a50', '#c49a6c', '#87603f']; [A, B, C].forEach(function (m) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; sc.add(m); });
  L.forEach(function (v, i) { v[3] = i ? 1.02 + R() * .3 : 1.24; v[4] = i ? .98 + R() * .34 : 1.4; v[5] = i ? (R() > .4 ? .95 + R() * .22 : .56 + R() * .1) : .98; var ox = v[0], oz = v[1]; v[0] = ox + Math.sin(oz / 11) * 1.9 + Math.sin(oz / 27) * 3; v[1] = oz + Math.sin(ox / 13) * 1.7; v[7] = -Math.cos(ox / 13) * .13; v[6] = (R() > .5 ? 0 : Math.PI / 2) + v[7] + (R() - .5) * .08; if (!i) { v[0] = ox; v[1] = oz; v[6] = 0; v[7] = 0; } v[0] += (R() - .5) * .16; v[1] += (R() - .5) * .16; col.set(i ? P[Math.floor(R() * P.length)] : '#c23a20'); B.setColorAt(i, col); col.set(i ? ['#ffffff', '#f6ead6', '#ead6b6', '#dcc29a'][Math.floor(R() * 4)] : '#fff'); A.setColorAt(i, col); C.setColorAt(i, col); });
  var gr = new T.Mesh(new T.PlaneGeometry(700, 700), new T.MeshStandardMaterial({ color: '#a98a60', roughness: 1 })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; sc.add(gr);
  var LT = new T.InstancedMesh(new T.PlaneGeometry(1.86, 2.02), new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1 }), N); LT.receiveShadow = true; LT.frustumCulled = false; sc.add(LT); var lm = new T.Matrix4(), lq = new T.Quaternion().setFromEuler(new T.Euler(-Math.PI / 2, 0, 0)), l1 = new T.Vector3(1, 1, 1); L.forEach(function (v, i) { lq.setFromEuler(new T.Euler(-Math.PI / 2, 0, v[7])); lm.compose(new T.Vector3(v[0], .012 + (i % 5) * .002, v[1]), lq, l1); LT.setMatrixAt(i, lm); col.set(['#c8a878', '#bf9d6c', '#d0b385', '#b8966a', '#c4a57a'][Math.floor(R() * 5)]); LT.setColorAt(i, col); });
  var WG = new T.InstancedMesh(box, mg, N), WR = new T.InstancedMesh((function () { var g = new T.BoxGeometry(1.16, .07, 1.16); g.translate(0, .035, 0); return g; })(), mr, N); [WG, WR].forEach(function (m) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; sc.add(m); }); L.forEach(function (v, i) { v[8] = i && R() > .46 ? (R() > .5 ? 1 : -1) : 0; v[9] = .34 + R() * .24; col.set(P[Math.floor(R() * P.length)]); WR.setColorAt(i, col); });
  /* 木立 */
  var tg = (function () { var g = new T.IcosahedronGeometry(.3, 3), o = g.attributes.position; for (var i = 0; i < o.count; i++) { var x = o.getX(i), y = o.getY(i), z = o.getZ(i), n = 1 + .16 * Math.sin(x * 23 + 1) * Math.sin(y * 19) + .12 * Math.sin(z * 31 + x * 17); o.setXYZ(i, x * n, y * n, z * n); } g.computeVertexNormals(); return g; })(), tm = new T.InstancedMesh(tg, new T.MeshStandardMaterial({ color: '#8d8a58', roughness: 1 }), 1400), m4 = new T.Matrix4(), q4 = new T.Quaternion(), e4 = new T.Euler(), p4 = new T.Vector3(), s4 = new T.Vector3(), TR = []; for (var i = 0; i < 1400; i++) { var v = L[Math.floor(R() * N)]; TR.push([v[0] + (R() > .5 ? .92 : -.92), v[1] + (R() - .5) * 1.3, .5 + R() * .7, Math.min(N, L.indexOf(v) + 3)]); } tm.castShadow = tm.receiveShadow = true; tm.frustumCulled = false; sc.add(tm);
  /* 大きな通りの並木と、緑地 */
  var GP = [], gg = new T.CircleGeometry(1, 28), gm = new T.InstancedMesh(gg, new T.MeshStandardMaterial({ color: '#8f9160', roughness: 1 }), 46), gq = new T.Quaternion().setFromEuler(new T.Euler(-Math.PI / 2, 0, 0)); for (i = 0; i < 46; i++) { var ga = Math.round((R() - .5) * 7) * (12 * 1.75 + 4.5 + 4.2) + 12.6 + (R() - .5) * 2, gz = (R() - .5) * 200, gx = ga + Math.sin(gz / 11) * 1.9 + Math.sin(gz / 27) * 3; m4.compose(new T.Vector3(gx, .03 + i * .0004, gz), gq, new T.Vector3(1.5 + R() * 1.4, 3 + R() * 6, 1)); gm.setMatrixAt(i, m4); GP.push([gx, gz]); } gm.receiveShadow = true; gm.frustumCulled = false; sc.add(gm);
  for (i = 0; i < 620; i++) { var gp = GP[Math.floor(R() * GP.length)], tx = gp[0] + (R() - .5) * 2.6, tz = gp[1] + (R() - .5) * 11, tn = 1; for (var tj = 1; tj < N; tj++) if (Math.hypot(L[tj][0] - tx, L[tj][1] - tz) < 6) { tn = tj; break; } TR[i] = [tx, tz, .8 + R() * .9, tn]; }
  var pv = new T.Vector3(), lab = d.createElement('span'); lab.className = 'tw-l'; lab.innerHTML = '<b>最初の1棟</b>'; cv.parentElement.appendChild(lab);
  var last = -1, vw = 0, vh = 0, back = function (t) { var c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }, tar = new T.Vector3();
  return function (p, n) {
    var w = cv.clientWidth, h = cv.clientHeight, mob = w < 760; if (!w) return; if (w !== vw || h !== vh) { vw = w; vh = h; re.setPixelRatio(Math.min(mob ? 1.6 : 1.5, devicePixelRatio || 1)); re.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    if (n !== last) { last = n; var win = Math.max(4, n * .16); for (var i = 0; i < N; i++) { var v = L[i], g = i ? cl((n - i) / win + (n >= 3500 ? 1 : 0)) : 1, y = g <= 0 ? .0001 : Math.max(.001, back(g)), dn = g <= 0 ? -40 : 0; q4.setFromEuler(e4.set(0, v[6], 0)); m4.compose(p4.set(v[0], dn, v[1]), q4, s4.set(v[3], v[5] * y, v[4])); A.setMatrixAt(i, m4); m4.compose(p4.set(v[0], v[5] * y + dn, v[1]), q4, s4.set(v[3], y * .92, v[4])); B.setMatrixAt(i, m4); C.setMatrixAt(i, m4); var wv = v[8] && g > 0, wx = v[0] + Math.cos(v[6]) * v[8] * v[3] * .62, wz = v[1] - Math.sin(v[6]) * v[8] * v[3] * .62, wh = v[5] * v[9] * y; m4.compose(p4.set(wx, wv ? 0 : -40, wz), q4, s4.set(v[3] * .42, Math.max(.001, wh), v[4] * .72)); WG.setMatrixAt(i, m4); m4.compose(p4.set(wx, wv ? wh : -40, wz), q4, s4.set(v[3] * .42, 1, v[4] * .72)); WR.setMatrixAt(i, m4); } WG.instanceMatrix.needsUpdate = WR.instanceMatrix.needsUpdate = A.instanceMatrix.needsUpdate = B.instanceMatrix.needsUpdate = C.instanceMatrix.needsUpdate = true; q4.identity(); TR.forEach(function (t, i) { var g = cl((n - t[3]) / win + (n >= 3500 ? 1 : 0)) * t[2]; m4.compose(p4.set(t[0], g ? g * .42 : -40, t[1]), q4, s4.set(g + .0001, g * 1.25 + .0001, g + .0001)); tm.setMatrixAt(i, m4); }); tm.instanceMatrix.needsUpdate = true; }
    var z = ez(seg(p, .06, .92)), D = Math.exp(mix(Math.log(mob ? 9.5 : 6.4), Math.log(mob ? 185 : 128), z)), el = mix(.24, .74, z), az = mix(.62, -.34, z); tar.set(f0[0], mix(.75, 0, z), f0[1]); cam.position.set(tar.x + Math.sin(az) * Math.cos(el) * D, tar.y + Math.sin(el) * D, tar.z + Math.cos(az) * Math.cos(el) * D); cam.lookAt(tar);
    cam.setViewOffset(w, h, mob ? 0 : -w * mix(.2, .1, z), -h * mix(mob ? .12 : .06, mob ? .06 : .1, z), w, h);
    sc.fog.near = D * 1.02; sc.fog.far = D * mix(4.2, 1.95, z); var r = Math.min(110, D * .9 + 3); sun.position.set(tar.x + r * .86, r * .6, tar.z + r * .5); sun.target.position.copy(tar); var c = sun.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.near = .1; c.far = r * 3; c.updateProjectionMatrix(); sun.shadow.normalBias = .02 + D * .0006;
    re.render(sc, cam); cam.updateMatrixWorld(); pv.set(f0[0], mix(1.6, 1.3, z), f0[1]).project(cam); lab.style.transform = 'translate3d(' + (pv.x * .5 + .5) * w + 'px,' + (-pv.y * .5 + .5) * h + 'px,0)'; lab.classList.toggle('on', n > 600);
  };
}

/* スマホ：えらんだ家の名前のすぐ下に、写真と入口を出す */
var ig = $('.ix-g'); if (ig && innerWidth < 761) { var ib = $('.ix-p', ig), im2 = d.createElement('p'), ia = $$('li a', ig), mv = function (a) { im2.innerHTML = '<a href="' + a.getAttribute('href') + '">この家をくわしく見る</a>'; ib.classList.add('in'); a.parentElement.appendChild(ib); a.parentElement.appendChild(im2); }; im2.className = 'ix-m'; ia.forEach(function (a, i) { a.addEventListener('click', function (e) { if (a.dataset.i && !a.parentElement.contains(ib)) { e.preventDefault(); a.dispatchEvent(new Event('focus')); mv(a); } }); }); mv(ia[0]); setTimeout(function () { ia[0].dispatchEvent(new Event('focus')); }, 60); }
})();
