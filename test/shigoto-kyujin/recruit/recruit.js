/* 求人ページ：見出しのうしろに間取り図の線を引く／一日の流れの線をのばす。動かなくても、文章と写真はすべて読めます。 */
(function () {
  var page = document.querySelector('.recruit-page');
  if (!page) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function width() { page.style.setProperty('--recruit-vw', document.documentElement.clientWidth + 'px'); }
  width();
  addEventListener('resize', width);

  /* 待合室／作業机／骨組み／打ち合わせ／受付／玄関／診察室 */
  var plans = [
    'M0 0H420V240H0V0M8 8H250M306 8H412V232H8V8M306 8A56 56 0 0 0 250 64V8M60 60H190V84H60V60M60 104H190V128H60V104M290 130H380V190H290V130M300 140H370M40 190C120 160 210 220 270 150M340 40A18 18 0 1 0 340 76A18 18 0 1 0 340 40',
    'M20 20H400V220H20V20M50 50H250V190H50V50M70 70H150V130H70V70M150 100H230V170H110V130M280 60L380 60L330 190L280 60M296 76L364 76L330 164L296 76M250 205L360 205',
    'M20 220V30L210 0L400 30V220M20 60H400M115 220V46M210 220V34M305 220V46M20 60L115 160M400 60L305 160M20 160H400M0 220H420',
    'M0 0H420V240H0V60M8 8H412V232H8V60M130 80H290V160H130V80M150 50H190V72H150V50M230 50H270V72H230V50M150 168H190V190H150V168M230 168H270V190H230V168M0 60A52 52 0 0 0 52 8',
    'M0 0H420V240H0V0M8 8H412V232H8V8M8 90H240V8M8 98H232M260 60H330V110H260V60M276 72H314V98H276V72M60 150H200M60 166H200M60 182H200M412 150A60 60 0 0 1 352 210H412',
    'M0 0H420V240H250M170 240H0V0M8 8H412V232H250M170 232H8V8M170 232A80 80 0 0 1 250 152V240M170 240H250M60 40H130V200H60V40M60 60H130M60 80H130M60 100H130M60 120H130M60 140H130M60 160H130M60 180H130',
    'M0 0H420V240H0V0M8 8H200V232H8V8M208 8H412V112H208V8M208 120H412V232H208V120M70 70H140V170H70V70M250 40H370V70H250V40M250 160H370V190H250V160M200 120A44 44 0 0 1 156 76'
  ];
  var ns = 'http://www.w3.org/2000/svg';
  var arts = [];
  page.querySelectorAll('.recruit-heading').forEach(function (h, i) {
    if (h.closest('.recruit-entry')) return;
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '-2 -2 424 244');
    s.setAttribute('class', 'recruit-plan');
    s.setAttribute('aria-hidden', 'true');
    plans[i % plans.length].split(/(?=M)/).forEach(function (d) {
      var p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      p.setAttribute('pathLength', '1');
      s.appendChild(p);
    });
    h.appendChild(s);
    arts.push(s);
  });
  if (still || !('IntersectionObserver' in window)) {
    arts.forEach(function (s) { s.classList.add('recruit-on'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('recruit-on'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -18% 0px' });
    arts.forEach(function (s) { io.observe(s); });
  }

  var line = page.querySelector('.recruit-timeline');
  if (line && !still) {
    var tick = false;
    var draw = function () {
      tick = false;
      var r = line.getBoundingClientRect();
      line.style.setProperty('--recruit-p', Math.max(0, Math.min(1, (innerHeight * 0.72 - r.top) / r.height)));
    };
    draw();
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(draw); } }, { passive: true });
    addEventListener('resize', draw);
  }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function button(cls, text) { var b = el('button', cls, text); b.type = 'button'; return b; }
  function all(sel, root) { return Array.prototype.slice.call((root || page).querySelectorAll(sel)); }
  function ease(k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; }
  function onceSeen(node, rate, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: rate });
    o.observe(node);
  }

  /* 1. 最初の画面：鉛筆のスケッチが、写真に変わる。そのあとは、マウスのまわりだけスケッチが見える */
  (function () {
    var hero = page.querySelector('.recruit-hero'), sketch = hero && hero.querySelector('.recruit-hero-sketch');
    if (!sketch || still) return;
    var im = sketch.querySelector('img'), l = el('span', 'recruit-line');
    l.appendChild(document.createElement('i')).style.display = 'none';
    sketch.after(l);
    hero.style.setProperty('--recruit-wipe', '0%');
    var start = function () {
      setTimeout(function () {
        var t0 = performance.now(), T = 2600;
        hero.style.setProperty('--recruit-lineon', 1);
        (function step(t) {
          var k = Math.min(1, Math.max(0, (t - t0) / T));
          hero.style.setProperty('--recruit-wipe', ease(k) * 100 + '%');
          if (k < 1) { requestAnimationFrame(step); return; }
          hero.style.setProperty('--recruit-lineon', 0);
          if (matchMedia('(hover:hover) and (min-width:768px)').matches) lens();
        })(t0);
      }, 1100);
    };
    var lens = function () {
      sketch.classList.add('recruit-lens');
      var r = 0, want = 0, x = 0, y = 0, tx = 0, ty = 0, on = false;
      hero.addEventListener('pointermove', function (e) { var b = hero.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; if (!r) { x = tx; y = ty; } want = 150; if (!on) { on = true; requestAnimationFrame(run); } });
      hero.addEventListener('pointerleave', function () { want = 0; });
      function run() {
        r += (want - r) * 0.12; x += (tx - x) * 0.16; y += (ty - y) * 0.16;
        sketch.style.setProperty('--recruit-lr', r.toFixed(1) + 'px'); sketch.style.setProperty('--recruit-lx', x.toFixed(1) + 'px'); sketch.style.setProperty('--recruit-ly', y.toFixed(1) + 'px');
        if (want || r > 1) requestAnimationFrame(run); else { on = false; r = 0; sketch.style.setProperty('--recruit-lr', '0px'); }
      }
    };
    if (im.complete) start(); else { im.addEventListener('load', start); im.addEventListener('error', function () { sketch.remove(); l.remove(); }); }
  })();

  /* 3. 空き地から、開院の日まで */
  (function () {
    var box = page.querySelector('.recruit-stages'); if (!box) return;
    var st = all('.recruit-stage', box); if (st.length < 2) return;
    var n = st.length - 1, screen = el('div', 'recruit-screen'), l = el('span', 'recruit-line'), ctl = el('div', 'recruit-control'), rg = el('input'), names = el('div', 'recruit-names');
    var ph = st.map(function (s) { var f = s.querySelector('.recruit-stage-photo'); screen.appendChild(f); f.querySelector('img').loading = 'eager'; return f; });
    var short = ['空き地', '線', '模型', '骨組み', '完成', '開院', '10年後'];
    names.style.setProperty('--recruit-n', n);
    l.appendChild(el('i')); screen.appendChild(l);
    rg.type = 'range'; rg.min = 0; rg.max = n; rg.step = 0.01; rg.setAttribute('aria-label', '建物ができるまで');
    st.forEach(function (s, i) { var b = button('', short[i] || String(i + 1)); b.style.setProperty('--recruit-i', i); b.onclick = function () { go(i); }; names.appendChild(b); });
    ctl.appendChild(rg); ctl.appendChild(names);
    var first = st[0]; first.parentNode.insertBefore(screen, first); first.parentNode.insertBefore(ctl, first);
    box.classList.add('recruit-live');
    var v = 0, raf = 0, bs = all('button', names);
    function set(x) {
      v = Math.max(0, Math.min(n, x)); var i = Math.min(n - 1, Math.floor(v)), f = v - i, near = Math.round(v);
      ph.forEach(function (p, j) { p.style.zIndex = j; p.style.visibility = j === i || (j === i + 1 && f > 0) ? 'visible' : 'hidden'; p.style.clipPath = j === i + 1 ? 'inset(0 ' + (1 - f) * 100 + '% 0 0)' : 'none'; });
      l.style.left = f * 100 + '%'; l.style.opacity = f > 0.004 && f < 0.996 ? 1 : 0;
      rg.value = v; rg.setAttribute('aria-valuetext', short[near] || '');
      st.forEach(function (s, j) { s.hidden = j !== near; }); bs.forEach(function (b, j) { b.setAttribute('aria-pressed', j === near); });
    }
    function go(to, ms) {
      cancelAnimationFrame(raf); if (still) { set(to); return; }
      var a = v, t0 = performance.now(), T = ms || Math.min(2600, 700 + Math.abs(to - a) * 700);
      (function step(t) { var k = Math.min(1, Math.max(0, (t - t0) / T)); set(a + (to - a) * ease(k)); if (k < 1) raf = requestAnimationFrame(step); })(t0);
    }
    rg.addEventListener('input', function () { cancelAnimationFrame(raf); set(+rg.value); });
    var d = null;
    screen.addEventListener('pointerdown', function (e) { if (e.button) return; cancelAnimationFrame(raf); d = { x: e.clientX, v: v }; screen.setPointerCapture(e.pointerId); });
    screen.addEventListener('pointermove', function (e) { if (d) set(d.v + (e.clientX - d.x) / screen.clientWidth); });
    ['pointerup', 'pointercancel'].forEach(function (t) { screen.addEventListener(t, function (e) { if (d && t === 'pointerup' && Math.abs(e.clientX - d.x) < 5) go(Math.min(n, Math.floor(v + 0.001) + 1)); d = null; }); });
    set(still ? n : 0);
    if (!still) onceSeen(screen, 0.55, function () { setTimeout(function () { if (v === 0 && !d) go(1.46, 3000); }, 500); });
    box.recruitGo = go;
  })();

  /* 4. 模型の部屋 */
  (function () {
    var body = page.querySelector('.recruit-inside-body'); if (!body) return;
    var ol = body.querySelector('.recruit-rooms'), fig = body.querySelector('.recruit-inside-photo'), li = all('li', ol);
    var pos = [[53.6, 61], [35.7, 64], [38, 45.6], [40.5, 25], [71.4, 58.7], [70.8, 36.4], [21.4, 64], [47.6, 87]], pins = [];
    li.forEach(function (it, i) {
      var name = it.querySelector('strong'); if (!name) return;
      var b = button(''), fold = el('span', 'recruit-fold'), inner = el('span');
      Array.prototype.slice.call(it.childNodes).forEach(function (c) { if (c !== name && c.nodeName !== 'BR') inner.appendChild(c); else if (c.nodeName === 'BR') c.remove(); });
      b.appendChild(name); fold.appendChild(inner); it.appendChild(b); it.appendChild(fold);
      b.onclick = function () { pick(i); };
      if (pos[i]) { var p = button('recruit-pin'); p.style.left = pos[i][0] + '%'; p.style.top = pos[i][1] + '%'; p.appendChild(el('span', '', String(i + 1))); p.setAttribute('aria-label', name.textContent); p.onclick = function () { pick(i); }; fig.appendChild(p); pins.push(p); }
    });
    ol.classList.add('recruit-live');
    function pick(i) { li.forEach(function (x, j) { x.classList.toggle('recruit-now', i === j); x.querySelector('button').setAttribute('aria-expanded', i === j); }); pins.forEach(function (p, j) { p.setAttribute('aria-pressed', i === j); }); }
    pick(0);
  })();

  /* 5. 人・犬・猫の目線 */
  (function () {
    var box = page.querySelector('.recruit-views'); if (!box) return;
    var vs = all('.recruit-view', box), panel = el('div', 'recruit-panel'), tabs = el('div', 'recruit-eye-tabs'), bs = [];
    vs.forEach(function (w, i) {
      var h = w.querySelector('.recruit-view-title'), t = w.querySelector('.recruit-view-text'), b = button('', h.textContent.replace('の目線', ''));
      w.recruitText = [h, t]; b.onclick = function () { touched = true; pick(i); }; tabs.appendChild(b); bs.push(b);
    });
    panel.appendChild(tabs); vs.forEach(function (w) { w.recruitText.forEach(function (x) { panel.appendChild(x); }); }); box.appendChild(panel); box.classList.add('recruit-live');
    var touched = false;
    function pick(i) { vs.forEach(function (w, j) { w.classList.toggle('recruit-now', i === j); w.recruitText.forEach(function (x) { x.hidden = i !== j; }); }); bs.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j); }); }
    pick(0);
    if (!still) onceSeen(box, 0.6, function () { setTimeout(function () { if (!touched) pick(1); }, 1500); });
  })();

  /* 5-2. 床を選ぶ：押した床が、犬の足もとから広がる */
  (function () {
    var sec = page.querySelector('.recruit-floor'); if (!sec) return;
    var it = all('.recruit-floor-item', sec), box = sec.querySelector('.recruit-floors'), head = sec.querySelector('.recruit-floor-head'), stage = el('div', 'recruit-floor-stage'), panel = el('div', 'recruit-floor-panel'), row = el('div', 'recruit-swatches'), bs = [], now = -1, z = 1, touched = false;
    var ph = it.map(function (x) { var f = x.querySelector('.recruit-floor-photo'); stage.appendChild(f); return f; });
    it.forEach(function (x, i) {
      var b = button('recruit-swatch'), s = el('span', 'recruit-chip');
      s.style.backgroundImage = 'url("' + ph[i].querySelector('img').src + '")';
      b.appendChild(s); b.appendChild(el('span', '', x.querySelector('.recruit-floor-title').textContent));
      b.onclick = function () { touched = true; pick(i); }; row.appendChild(b); bs.push(b);
    });
    panel.appendChild(row); it.forEach(function (x) { panel.appendChild(x); });
    box.appendChild(stage); box.appendChild(panel); sec.classList.add('recruit-live');
    function pick(i) {
      if (i === now) return;
      var f = ph[i]; f.style.zIndex = ++z;
      if (now >= 0 && !still && f.animate) f.animate([{ clipPath: 'circle(0% at 68% 76%)' }, { clipPath: 'circle(120% at 68% 76%)' }], { duration: 1300, easing: 'cubic-bezier(.5,0,.2,1)' });
      now = i; it.forEach(function (x, j) { x.hidden = i !== j; }); bs.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j); });
    }
    pick(0);
    if (!still) onceSeen(stage, 0.6, function () { setTimeout(function () { if (!touched) pick(1); }, 1300); });
  })();

  /* 6. やってみる：真上から見た待合室。犬のベンチ・猫のベンチ・緑の仕切りを動かす */
  (function () {
    var board = page.querySelector('.recruit-board'); if (!board) return;
    var me = document.querySelector('script[src*="recruit.js"]'), base = me ? me.src.replace(/recruit\.js.*$/, 'images/') : 'images/';
    function svg(t, a, p) { var e = document.createElementNS(ns, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
    function pic(n, x, y, w, h, p) { return svg('image', { href: base + 'recruit-top-' + n + '.webp', x: x, y: y, width: w, height: h, preserveAspectRatio: 'none' }, p); }
    var INK = '#2b2b2b', GR = '#4f7a64', L = 64, T = 64, R = 1136, B = 736;
    var wrap = el('div', 'recruit-game'), S = svg('svg', { viewBox: '0 0 1200 800', role: 'group', 'aria-label': '真上から見た待合室の図面' }), side = el('div');
    var defs = svg('defs', {}, S), gr = svg('radialGradient', { id: 'recruit-look', gradientUnits: 'userSpaceOnUse', r: 820 }, defs);
    svg('stop', { offset: 0, 'stop-color': '#fff6da', 'stop-opacity': 1 }, gr); svg('stop', { offset: 1, 'stop-color': '#f7efd9', 'stop-opacity': 0.72 }, gr);
    var fl = svg('filter', { id: 'recruit-shade', x: '-20%', y: '-20%', width: '150%', height: '160%' }, defs); svg('feDropShadow', { dx: 7, dy: 11, stdDeviation: 9, 'flood-color': '#3a352c', 'flood-opacity': 0.34 }, fl);
    /* 床 */
    svg('rect', { x: 50, y: 50, width: 1100, height: 700, fill: '#cfcec7' }, S);
    var g = svg('g', { stroke: '#c2c1b9', 'stroke-width': 1.4 }, S), i;
    for (i = L + 134; i < R; i += 134) svg('path', { d: 'M' + i + ' ' + T + 'V' + B }, g);
    for (i = T + 134; i < B; i += 134) svg('path', { d: 'M' + L + ' ' + i + 'H' + R }, g);
    var seen = svg('path', { fill: 'url(#recruit-look)', 'fill-opacity': 0.92 }, S);
    /* 壁・窓・扉 */
    svg('path', { d: 'M520 750H50V50H800V64H64V736H520ZM920 50H1150V750H680V736H1136V64H920Z', fill: INK }, S);
    svg('path', { d: 'M50 250H64V510H50Z', fill: '#fff', stroke: INK, 'stroke-width': 2 }, S); svg('path', { d: 'M57 250V510', stroke: INK, 'stroke-width': 1.4 }, S);
    svg('path', { d: 'M520 743V663A80 80 0 0 1 600 743M680 743V663A80 80 0 0 0 600 743M800 57V177A120 120 0 0 0 920 57', stroke: INK, 'stroke-width': 1.6, fill: 'none' }, S);
    var way = svg('path', { fill: 'none', stroke: INK, 'stroke-width': 3, 'stroke-dasharray': '1 11', 'stroke-linecap': 'round' }, S), look = [0, 1].map(function () { return svg('path', { fill: 'none', stroke: GR, 'stroke-width': 1.8 }, S); });
    var still1 = svg('g', { filter: 'url(#recruit-shade)' }, S); pic('desk', 984, 318, 128, 300, still1); pic('tree', 66, 604, 122, 115, still1);
    function label(x, y, t, a) { var e = svg('text', { x: x, y: y, 'text-anchor': a || 'middle' }, S); e.textContent = t; return e; }
    label(600, 790, '玄関'); label(860, 36, '診察室へ'); label(1048, 660, '受付');
    var START = { dog: [420, 250], cat: [330, 560], wall: [800, 390] }, size = { dog: [115, 44], cat: [115, 44], wall: [26, 130] }, P = {}, G = {};
    function piece(k, name) {
      var w = size[k][0] * 2, h = size[k][1] * 2, q = svg('g', { 'class': 'recruit-piece', tabindex: 0, role: 'button', 'aria-label': name + '。矢印キーで動かせます' }, S);
      svg('rect', { 'class': 'recruit-halo', x: -w / 2 - 14, y: -h / 2 - 14, width: w + 28, height: h + 28, rx: 8 }, q);
      pic(k, -w / 2, -h / 2, w, h, svg('g', { filter: 'url(#recruit-shade)' }, q)); G[k] = q;
    }
    piece('dog', '犬のベンチ'); piece('cat', '猫のベンチ'); piece('wall', '緑の仕切り');
    var eye = svg('path', { fill: 'none', stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round', 'pointer-events': 'none' }, S);
    var grip = svg('g', { 'class': 'recruit-grip', 'pointer-events': 'none' }, G.wall); svg('circle', { r: 25, fill: '#fff', stroke: INK, 'stroke-width': 1.6 }, grip); svg('path', { d: 'M-6 -7L-13 0L-6 7M6 -7L13 0L6 7', fill: 'none', stroke: INK, 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, grip);
    var ul = el('ul', 'recruit-wish'), wish = ['犬と猫の目が合わない', '犬が、猫のすぐ前を通らない', '受付から、どちらのようすも見える'].map(function (t) { return ul.appendChild(el('li', '', t)); });
    var key = el('p', 'recruit-key', '犬に見えているところ'), res = el('p', 'recruit-result'), again = button('recruit-again', 'はじめに戻す'); res.setAttribute('aria-live', 'polite');
    side.appendChild(key); side.appendChild(ul); side.appendChild(res); side.appendChild(again); wrap.appendChild(S); wrap.appendChild(side);
    var note = board.querySelector('.recruit-board-note'); if (note) note.parentNode.insertBefore(wrap, note); else board.appendChild(wrap);
    function cross(p, q, r, s) { function o(x, y, z) { return (y[0] - x[0]) * (z[1] - x[1]) - (y[1] - x[1]) * (z[0] - x[0]); } return o(p, q, r) * o(p, q, s) < 0 && o(r, s, p) * o(r, s, q) < 0; }
    function sides() { var w = P.wall, x = 15, y = 124, a = [w[0] - x, w[1] - y], b = [w[0] + x, w[1] - y], c = [w[0] + x, w[1] + y], d = [w[0] - x, w[1] + y]; return [[a, b], [b, c], [c, d], [d, a]]; }
    function hit(p, q) { return sides().some(function (s) { return cross(p, q, s[0], s[1]); }); }
    function dist(p, q, r) { var x = r[0] - q[0], y = r[1] - q[1], t = Math.max(0, Math.min(1, ((p[0] - q[0]) * x + (p[1] - q[1]) * y) / (x * x + y * y || 1))); return Math.hypot(p[0] - q[0] - t * x, p[1] - q[1] - t * y); }
    /* 犬の目から、部屋と仕切りの角へ線をのばして、見えている形をつくる */
    function view(o) {
      var room = [[L, T], [R, T], [R, B], [L, B]], seg = sides().concat(room.map(function (p, j) { return [p, room[(j + 1) % 4]]; })), an = [], out = [];
      seg.forEach(function (s) { var t = Math.atan2(s[0][1] - o[1], s[0][0] - o[0]); an.push(t - 1e-4, t, t + 1e-4); });
      an.sort(function (x, y) { return x - y; }).forEach(function (t) {
        var dx = Math.cos(t), dy = Math.sin(t), best = 1e9;
        seg.forEach(function (s) { var ex = s[1][0] - s[0][0], ey = s[1][1] - s[0][1], d = dx * ey - dy * ex; if (Math.abs(d) < 1e-9) return; var u = ((s[0][0] - o[0]) * ey - (s[0][1] - o[1]) * ex) / d, v = ((s[0][0] - o[0]) * dy - (s[0][1] - o[1]) * dx) / d; if (u > 0 && v >= -1e-6 && v <= 1 + 1e-6 && u < best) best = u; });
        if (best < 1e9) out.push((o[0] + dx * best).toFixed(1) + ' ' + (o[1] + dy * best).toFixed(1));
      });
      return 'M' + out.join('L') + 'Z';
    }
    /* 仕切りにぶつかる道は、近いほうの端をまわる */
    function route(p, q) {
      if (!hit(p, q)) return [p, q];
      var w = P.wall, d = p[0] < q[0] ? -48 : 48, best = null;
      [w[1] - 170, w[1] + 170].forEach(function (y) { if (y < T + 24 || y > B - 24) return; var r = [p, [w[0] + d, y], [w[0] - d, y], q], n = 0; for (var i = 1; i < 4; i++) n += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1]); if (!best || n < best[0]) best = [n, r]; });
      return best ? best[1] : [p, q];
    }
    function nearest(c, r) { var m = 1e9; for (var i = 1; i < r.length; i++) m = Math.min(m, dist(c, r[i - 1], r[i])); return m; }
    var goal = page.querySelector('.recruit-button a'), join = el('a', 'recruit-join', 'この仕事に応募する'); if (goal) { join.href = goal.href; side.insertBefore(join, again); }
    var moved = false;
    function check() {
      var D = [P.dog[0] + 88, P.dog[1] + 20], C = [P.cat[0] - 82, P.cat[1] + 2], E = [1086, 468], IN = [600, 730], EX = [860, 90], see = !hit(D, C), w1 = route(IN, P.dog), w2 = route(P.dog, EX), near = Math.min(nearest(C, w1), nearest(C, w2)), dr = !hit(E, D), cr = !hit(E, C);
      gr.setAttribute('cx', D[0]); gr.setAttribute('cy', D[1]); seen.setAttribute('d', view(D));
      way.setAttribute('d', 'M' + w1.concat(w2.slice(1)).join('L'));
      eye.setAttribute('d', 'M' + D + 'L' + C); eye.style.opacity = see ? 1 : 0;
      look[0].setAttribute('d', 'M' + E + 'L' + D); look[1].setAttribute('d', 'M' + E + 'L' + C); look[0].style.opacity = dr ? 0.75 : 0; look[1].style.opacity = cr ? 0.75 : 0;
      var ok = [!see, near > 215, dr && cr], sum = ok.filter(Boolean).length; ok.forEach(function (x, j) { wish[j].classList.toggle('recruit-ok', x); });
      wrap.classList.toggle('recruit-done', moved && sum === 3); wrap.classList.toggle('recruit-moved', moved);
      res.textContent = !moved ? '太い線は、犬と猫の目が合っているしるしです。緑の仕切りを、引っぱってみてください。' : sum === 3 ? 'できました。3つの都合を、1枚の図面でまとめる。それが、わたしたちの毎日の仕事です。' : !ok[0] ? 'まだ、犬と猫の目が合っています。明るい所から、猫を外してください。' : !ok[2] ? '仕切りで、受付から見えない席ができました。少しだけ、ずらしてみてください。' : '犬が、猫のすぐ前を通っています。点線は、犬の歩く道です。';
      board.recruitOk = sum;
    }
    /* 家具どうしは重ならない。ぶつかったら、すべらせる */
    function clash(k, a) { return Object.keys(size).some(function (o) { return o !== k && P[o] && Math.abs(a[0] - P[o][0]) < size[k][0] + size[o][0] + 4 && Math.abs(a[1] - P[o][1]) < size[k][1] + size[o][1] + 4; }); }
    function move(k, x, y) { var a = fit(k, x, y), n = P[k]; if (clash(k, a)) { if (!clash(k, [a[0], n[1]])) a = [a[0], n[1]]; else if (!clash(k, [n[0], a[1]])) a = [n[0], a[1]]; else a = n; } P[k] = a; G[k].setAttribute('transform', 'translate(' + a + ')'); }
    function fit(k, x, y) { var z = size[k]; return [Math.max(70 + z[0], Math.min((k === 'wall' ? 960 : 970) - z[0], x)), Math.max(72 + z[1], Math.min(728 - z[1], y))]; }
    function put(k, x, y) { P[k] = fit(k, x, y); G[k].setAttribute('transform', 'translate(' + P[k] + ')'); }
    function reset() { for (var k in START) put(k, START[k][0], START[k][1]); moved = false; check(); }
    Object.keys(START).forEach(function (k) {
      var d = null, q = G[k];
      function at(e) { var m = S.getScreenCTM().inverse(); return [e.clientX * m.a + e.clientY * m.c + m.e, e.clientX * m.b + e.clientY * m.d + m.f]; }
      q.addEventListener('pointerdown', function (e) { var p = at(e); d = [p[0] - P[k][0], p[1] - P[k][1]]; q.setPointerCapture(e.pointerId); e.preventDefault(); q.focus({ preventScroll: true }); });
      q.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
      q.addEventListener('pointermove', function (e) { if (!d) return; var p = at(e); moved = true; move(k, p[0] - d[0], p[1] - d[1]); check(); });
      q.addEventListener('pointerup', function () { d = null; }); q.addEventListener('pointercancel', function () { d = null; });
      q.addEventListener('keydown', function (e) { var m = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (!m) return; e.preventDefault(); moved = true; move(k, P[k][0] + m[0], P[k][1] + m[1]); check(); });
    });
    again.onclick = reset; reset();
    board.recruitPut = function (o) { moved = true; for (var k in o) put(k, o[k][0], o[k][1]); check(); return board.recruitOk; };
  })();

  /* 9. 一日の流れ：PCでは、大きな写真が時間といっしょに変わる */
  (function () {
    var tl = page.querySelector('.recruit-timeline'); if (!tl || !('IntersectionObserver' in window)) return;
    var ms = all('.recruit-moment', tl), stage = el('div', 'recruit-day-stage'), list = el('div', 'recruit-day-list'), ph = [];
    stage.setAttribute('aria-hidden', 'true');
    ms.forEach(function (m) { var f = m.querySelector('.recruit-moment-photo img'); if (f) { var c = f.cloneNode(); c.alt = ''; stage.appendChild(c); ph.push(c); } });
    ms[0].parentNode.insertBefore(stage, ms[0]); ms[0].parentNode.insertBefore(list, ms[0]); ms.forEach(function (m) { list.appendChild(m); });
    tl.classList.add('recruit-live');
    function pick(i) { ms.forEach(function (m, j) { m.classList.toggle('recruit-now', i === j); }); ph.forEach(function (p, j) { p.classList.toggle('recruit-now', j <= i); }); }
    pick(0);
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) pick(ms.indexOf(e.target)); }); }, { rootMargin: '-50% 0px -50% 0px' });
    ms.forEach(function (m) { io2.observe(m); });
  })();

  /* 14. 最後の画面：昼の病院に、夕方のあかりがともる */
  (function () {
    var en = page.querySelector('.recruit-entry'); if (!en || !en.querySelector('.recruit-entry-dusk')) return;
    onceSeen(en, 0.6, function () { setTimeout(function () { en.classList.add('recruit-evening'); }, still ? 0 : 900); });
  })();

  /* 案内役の犬：いま読んでいる部屋まで歩く。スマホでは、応募ボタンの上を歩く */
  (function () {
    var rooms = [['仕事を知る', '.recruit-work'], ['建てる', '.recruit-build'], ['目線をかえる', '.recruit-inside'], ['手を動かす', '.recruit-floor'], ['一緒に働く', '.recruit-people'], ['応募する', '.recruit-outline']].map(function (r) { return [r[0], page.querySelector(r[1])]; }).filter(function (r) { return r[1]; });
    if (rooms.length < 2) return;
    var at = [[0, 0], [1, 0], [2, 0], [2, 1], [1, 1], [0, 1]], dogs = '<svg viewBox="0 0 40 28" width="27" height="19" aria-hidden="true"><g class="recruit-leg"><path d="M11 15L9.6 26.4M27.6 15L28.8 26.4"/></g><g class="recruit-leg recruit-leg-b"><path d="M13.6 15L14.8 26.4M30 15L28.6 26.4"/></g><path d="M7.6 12.6C5 11.4 2.2 9 3 5.6C3.6 3 7.2 2.4 8 4.8C8.6 6.6 6.6 7.2 8 8.6C13 9.6 20 9.4 25.4 8.4C27.4 7.4 28.2 5.6 29 3.6L29.6.6L32.4 3C34.4 3.2 35.6 4.4 36.2 6L39 7.2C39.6 9 38 10.2 36 10.2C34.4 10.4 33.4 11.4 33 13.4C32.4 16.4 31 18 29 18.2C23 17 17 17.4 12.6 18.2C9.6 18 8 15.6 7.6 12.6Z"/></svg>';
    var nav = el('nav', 'recruit-guide'), dog = el('span', 'recruit-dog'), name = el('p', 'recruit-guide-name'), plan = el('div', 'recruit-guide-plan'), bs = [];
    nav.setAttribute('aria-label', 'ページの案内図'); dog.innerHTML = dogs;
    rooms.forEach(function (r, i) { var b = button(''); b.setAttribute('aria-label', r[0]); b.title = r[0]; b.style.gridArea = (at[i][1] + 1) + '/' + (at[i][0] + 1); b.onclick = function () { r[1].scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); }; plan.appendChild(b); bs.push(b); });
    plan.appendChild(dog); nav.appendChild(plan); nav.appendChild(name); page.appendChild(nav);
    var bar = document.querySelector('.recruit-fixed'), pup = null, hero = page.querySelector('.recruit-hero'), entry = page.querySelector('.recruit-entry');
    if (bar) { pup = el('span', 'recruit-dog recruit-pup'); pup.innerHTML = dogs; bar.appendChild(pup); }
    var now = -1, last = 0, rest = 0, wait = false;
    function walk(d, back) { d.classList.add('recruit-walk'); d.classList.toggle('recruit-back', back); clearTimeout(d.recruitT); d.recruitT = setTimeout(function () { d.classList.remove('recruit-walk'); }, 700); }
    function run() {
      wait = false; var y = innerHeight * 0.45, i = 0;
      rooms.forEach(function (r, j) { if (r[1].getBoundingClientRect().top < y) i = j; });
      nav.classList.toggle('recruit-show', hero.getBoundingClientRect().bottom < innerHeight * 0.4 && (!entry || entry.getBoundingClientRect().top > innerHeight * 0.75));
      if (i !== now) { var back = now >= 0 && at[i][0] < at[now][0]; now = i; bs.forEach(function (b, j) { b.setAttribute('aria-current', i === j ? 'true' : 'false'); }); name.textContent = rooms[i][0]; dog.style.transform = 'translate(' + at[i][0] * 31 + 'px,' + at[i][1] * 27 + 'px)'; walk(dog, back); }
      if (pup) { var r = page.getBoundingClientRect(), k = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight || 1))); if (Math.abs(k - last) > 0.0008) { walk(pup, k < last); last = k; } pup.style.setProperty('--recruit-k', k.toFixed(4)); }
    }
    run(); addEventListener('scroll', function () { if (!wait) { wait = true; requestAnimationFrame(run); } }, { passive: true }); addEventListener('resize', run);
  })();
})();
