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
    var short = ['空き地', 'スケッチ', '模型', '骨組み', '完成', '開院'];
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

  /* 6. やってみる：犬のベンチ・猫のベンチ・仕切りを動かす */
  (function () {
    var board = page.querySelector('.recruit-board'); if (!board) return;
    function svg(t, a, p) { var e = document.createElementNS(ns, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
    var wrap = el('div', 'recruit-game'), S = svg('svg', { viewBox: '0 0 1200 800', role: 'group', 'aria-label': '待合室の図面' }), side = el('div');
    var INK = '#2b2b2b', GR = '#4f7a64';
    /* 床の方眼 */
    var g = svg('g', { stroke: '#e3e4df', 'stroke-width': 1 }, S), i;
    for (i = 60; i <= 1140; i += 60) svg('path', { d: 'M' + i + ' 60V740' }, g);
    for (i = 60; i <= 740; i += 60) svg('path', { d: 'M60 ' + i + 'H1140' }, g);
    /* 壁・窓・扉 */
    svg('path', { d: 'M520 750H50V50H800M920 50H1150V750H680M520 736H64V64H800M920 64H1136V736H680M520 736V750M680 736V750M800 50V64M920 50V64', fill: 'none', stroke: INK, 'stroke-width': 2.4 }, S);
    svg('path', { d: 'M50 240H64M50 520H64M57 240V520', stroke: INK, 'stroke-width': 1.4, fill: 'none' }, S);
    svg('path', { d: 'M520 750V670A80 80 0 0 1 600 750M680 750V670A80 80 0 0 0 600 750M800 57V177A120 120 0 0 0 920 57', stroke: INK, 'stroke-width': 1.4, fill: 'none' }, S);
    /* 受付 */
    svg('path', { d: 'M1010 330H1070V610H1010Z', fill: '#e3d3bb', stroke: INK, 'stroke-width': 2 }, S);
    svg('circle', { cx: 1104, cy: 470, r: 21, fill: '#fff', stroke: INK, 'stroke-width': 2 }, S);
    function label(x, y, t, a) { var e = svg('text', { x: x, y: y, 'text-anchor': a || 'middle' }, S); e.textContent = t; }
    label(600, 790, '玄関'); label(860, 36, '診察室へ'); label(1040, 650, '受付'); label(88, 388, '窓', 'start');
    var way = [svg('path', { fill: 'none', stroke: '#9a9e97', 'stroke-width': 2.4, 'stroke-dasharray': '3 11', 'stroke-linecap': 'round' }, S)];
    var eye = svg('path', { fill: 'none', 'stroke-width': 3 }, S), look = [svg('path', { fill: 'none', stroke: '#9a9e97', 'stroke-width': 1.4 }, S), svg('path', { fill: 'none', stroke: '#9a9e97', 'stroke-width': 1.4 }, S)];
    var START = { dog: [420, 300], cat: [230, 460], wall: [820, 330] }, P = {}, G = {};
    function piece(k, w, h, name) {
      var q = svg('g', { 'class': 'recruit-piece', tabindex: 0, role: 'button', 'aria-label': name + '。矢印キーで動かせます' }, S);
      svg('rect', { 'class': 'recruit-halo', x: -w / 2 - 14, y: -h / 2 - 14, width: w + 28, height: h + 28, rx: 6 }, q); G[k] = q; return q;
    }
    var a = piece('dog', 170, 84, '犬のベンチ');
    svg('rect', { x: -85, y: -42, width: 170, height: 84, fill: '#d9bf98', stroke: INK, 'stroke-width': 2 }, a); svg('path', { d: 'M-85 -26H85', stroke: INK, 'stroke-width': 1.4 }, a);
    svg('path', { d: 'M-34 26C-38 6 -30 -8 -16 -10L-12 -22L0 -14C12 -14 22 -10 26 -2L38 2C36 10 28 12 22 12L20 28', fill: '#fff', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' }, a); svg('circle', { cx: 12, cy: -3, r: 2.4, fill: INK }, a);
    var c = piece('cat', 170, 84, '猫のベンチ');
    svg('rect', { x: -85, y: -42, width: 170, height: 84, fill: '#d9bf98', stroke: INK, 'stroke-width': 2 }, c); svg('path', { d: 'M-85 -26H85', stroke: INK, 'stroke-width': 1.4 }, c);
    svg('path', { d: 'M-24 28C-32 10 -26 -4 -20 -8L-22 -24L-9 -15H9L22 -24L20 -8C28 0 30 14 24 28Z', fill: '#fff', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' }, c); svg('path', { d: 'M-9 0V3M9 0V3M-3 9L0 12L3 9', stroke: INK, 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round' }, c);
    var W = piece('wall', 26, 220, '背の高い仕切り');
    svg('rect', { x: -13, y: -110, width: 26, height: 220, fill: '#8d9b8f', stroke: INK, 'stroke-width': 2 }, W); svg('path', { d: 'M0 -100V100', stroke: '#fff', 'stroke-width': 1.4 }, W);
    var size = { dog: [85, 42], cat: [85, 42], wall: [13, 110] };
    var ul = el('ul', 'recruit-wish'), wish = ['犬と猫の目が合わない', '犬が、猫のすぐ前を通らない', '受付から、どちらのようすも見える'].map(function (t) { return ul.appendChild(el('li', '', t)); });
    var res = el('p', 'recruit-result'), again = button('recruit-again', 'はじめに戻す'); res.setAttribute('aria-live', 'polite');
    side.appendChild(ul); side.appendChild(res); side.appendChild(again); wrap.appendChild(S); wrap.appendChild(side); var note = board.querySelector('.recruit-board-note'); if (note) note.parentNode.insertBefore(wrap, note); else board.appendChild(wrap);
    function cross(p, q, r, s) { function o(x, y, z) { return (y[0] - x[0]) * (z[1] - x[1]) - (y[1] - x[1]) * (z[0] - x[0]); } return o(p, q, r) * o(p, q, s) < 0 && o(r, s, p) * o(r, s, q) < 0; }
    function hit(p, q) { var w = P.wall; return cross(p, q, [w[0], w[1] - 110], [w[0], w[1] + 110]); }
    function dist(p, q, r) { var x = r[0] - q[0], y = r[1] - q[1], t = Math.max(0, Math.min(1, ((p[0] - q[0]) * x + (p[1] - q[1]) * y) / (x * x + y * y || 1))); return Math.hypot(p[0] - q[0] - t * x, p[1] - q[1] - t * y); }
    var moved = false;
    function check() {
      var D = P.dog, C = P.cat, R = [1104, 470], IN = [600, 740], EX = [860, 80], see = !hit(D, C), near = Math.min(dist(C, IN, D), dist(C, D, EX)), dr = !hit(R, D), cr = !hit(R, C);
      way[0].setAttribute('d', 'M' + IN + 'L' + D + 'L' + EX);
      eye.setAttribute('d', 'M' + D + 'L' + C); eye.setAttribute('stroke', see ? INK : GR); eye.setAttribute('stroke-dasharray', see ? 'none' : '2 12'); eye.setAttribute('stroke-linecap', 'round'); eye.style.opacity = see ? 0.85 : 0.6;
      look[0].setAttribute('d', 'M' + R + 'L' + D); look[1].setAttribute('d', 'M' + R + 'L' + C); look[0].style.opacity = dr ? 0.9 : 0.15; look[1].style.opacity = cr ? 0.9 : 0.15;
      var ok = [!see, near > 215, dr && cr], sum = ok.filter(Boolean).length; ok.forEach(function (x, j) { wish[j].classList.toggle('recruit-ok', x); });
      res.textContent = !moved ? '太い線は、犬と猫の視線です。まず、仕切りを引っぱってみてください。' : sum === 3 ? 'できました。3つの都合を、1枚の図面でまとめる。それが、わたしたちの毎日の仕事です。' : !ok[0] ? 'まだ、犬と猫の目が合っています。仕切りを、視線の間へ。' : !ok[2] ? '仕切りで、受付から見えない席ができました。少しだけ、ずらしてみてください。' : '犬が、猫のすぐ前を通っています。点線は、犬の歩く道です。';
      board.recruitOk = sum;
    }
    function put(k, x, y) { var z = size[k]; P[k] = [Math.max(70 + z[0], Math.min((k === 'wall' ? 990 : 1000) - z[0], x)), Math.max(70 + z[1], Math.min(730 - z[1], y))]; G[k].setAttribute('transform', 'translate(' + P[k] + ')'); }
    function reset() { for (var k in START) put(k, START[k][0], START[k][1]); moved = false; check(); }
    Object.keys(START).forEach(function (k) {
      var d = null, q = G[k];
      function at(e) { var m = S.getScreenCTM().inverse(); return [e.clientX * m.a + e.clientY * m.c + m.e, e.clientX * m.b + e.clientY * m.d + m.f]; }
      q.addEventListener('pointerdown', function (e) { var p = at(e); d = [p[0] - P[k][0], p[1] - P[k][1]]; q.setPointerCapture(e.pointerId); e.preventDefault(); q.focus({ preventScroll: true }); });
      q.addEventListener('touchstart', function (e) { e.preventDefault(); }, { passive: false });
      q.addEventListener('pointermove', function (e) { if (!d) return; var p = at(e); moved = true; put(k, p[0] - d[0], p[1] - d[1]); check(); });
      q.addEventListener('pointerup', function () { d = null; }); q.addEventListener('pointercancel', function () { d = null; });
      q.addEventListener('keydown', function (e) { var m = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (!m) return; e.preventDefault(); moved = true; put(k, P[k][0] + m[0], P[k][1] + m[1]); check(); });
    });
    again.onclick = reset; reset();
    board.recruitPut = function (o) { moved = true; for (var k in o) put(k, o[k][0], o[k][1]); check(); return board.recruitOk; };
  })();
})();
