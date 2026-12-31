/* 株式会社ガーラ　コーポレートサイト
   1) 箱のグラフィック（SVG）  2) 年齢確認  3) メニュー  4) 表示の動き  5) お問い合わせの見本 */
(function (root) {
  'use strict';

  /* ------------------------------------------------ 1) 箱のグラフィック */
  var BR = {
    olika: { n: 'OLIKA', c: '#D9A5A0', ink: '#4a2b28' },
    pagos: { n: 'Pagos', c: '#1F2A44', ink: '#e9dcc0' },
    fem: { n: 'GALA FEM', c: '#B5536B', ink: '#fbe9ea' },
    shotgear: { n: 'SHOTGEAR', c: '#2E2E2E', ink: '#f3efe8' },
    flode: { n: 'FLODE', c: '#8FB3C9', ink: '#1d3442' },
    ionas: { n: 'ionas', c: '#8A8F7A', ink: '#fbfaf4' },
    carton: { n: 'GALA', c: '#d8c39a', ink: '#3b3222' },
    ivory: { n: 'GALA', c: '#fffdf8', ink: '#111111' }
  };
  function f(n) { return Math.round(n * 100) / 100; }
  function hash(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }

  /* ブランドごとの柄。w×h の面いっぱいに描く。s は柄の大きさ */
  var ART = {
    olika: function (w, h, s) {
      var o = '', t = 34 * s, a = '', b = '';
      for (var j = 0; j * t < h; j++) for (var i = 0; i * t < w; i++) {
        var x = i * t, y = j * t, k = Math.floor(hash(i + 3, j + 7) * 4), c = [[x, y], [x + t, y], [x + t, y + t], [x, y + t]], p = c[k], q = c[(k + 2) % 4];
        [[p, k, 4], [q, (k + 2) % 4, 1]].forEach(function (m) {
          for (var r = 1; r <= m[2]; r++) {
            var R = t * r / 5, e = [[[R, 0], [0, R]], [[-R, 0], [0, R]], [[-R, 0], [0, -R]], [[R, 0], [0, -R]]][m[1]], sw = (m[1] === 0 || m[1] === 2) ? 1 : 0;
            var d = 'M' + f(m[0][0] + e[0][0]) + ' ' + f(m[0][1] + e[0][1]) + 'A' + f(R) + ' ' + f(R) + ' 0 0 ' + sw + ' ' + f(m[0][0] + e[1][0]) + ' ' + f(m[0][1] + e[1][1]);
            if (r === 2 || r === 3) a += d; else b += d;
          }
        });
      }
      return '<path d="' + a + '" fill="none" stroke="#fbeeea" stroke-width="' + f(2.6 * s) + '"/><path d="' + b + '" fill="none" stroke="#c0827c" stroke-width="' + f(1.5 * s) + '"/>';
    },
    pagos: function (w, h, s) {
      var o = '', R = Math.max(w, h) * 1.25, cx = w * 0.78, cy = h * 0.3, r;
      o += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R * 0.62) + '" fill="#273458"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R * 0.36) + '" fill="#31416c"/>';
      var d = '';
      for (r = 9 * s; r < R; r += 9 * s) d += 'M' + f(cx - r) + ' ' + f(cy) + 'a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(2 * r) + ' 0a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(-2 * r) + ' 0';
      o += '<path d="' + d + '" fill="none" stroke="#C8A96A" stroke-opacity=".62" stroke-width="' + f(0.9 * s) + '"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(18 * s) + '" fill="#C8A96A"/>';
      return o;
    },
    fem: function (w, h, s) {
      var r = 26 * s, a = '', p = '', dy = r * Math.sqrt(3) / 2;
      for (var j = -1; j * dy < h + r; j++) for (var i = -1; i * r < w + r; i++) {
        var x = i * r + (j % 2 ? r / 2 : 0), y = j * dy;
        a += 'M' + f(x - r) + ' ' + f(y) + 'a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(2 * r) + ' 0a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(-2 * r) + ' 0';
        for (var k = 0; k < 6; k++) if ((i * 2 + j + 60) % 3 === 0) {
          var t = k * Math.PI / 3 , ex = x + r * Math.cos(t), ey = y + r * Math.sin(t);
          p += 'M' + f(x) + ' ' + f(y) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(ex) + ' ' + f(ey) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x) + ' ' + f(y);
        }
      }
      return '<path d="' + p + '" fill="#cf7f92"/><path d="' + a + '" fill="none" stroke="#f0c5cd" stroke-opacity=".75" stroke-width="' + f(0.9 * s) + '"/>';
    },
    shotgear: function (w, h, s) {
      var o = '', x = -h, i = 0, W = [26, 7, 3, 14, 3, 40, 5, 9, 3, 20], C = ['#3b3b3b', '#4d4d4d', '#747474', '#222', '#8a8a8a', '#3b3b3b', '#E07A2E', '#1f1f1f', '#747474', '#454545'];
      while (x < w) { var b = W[i % 10] * s; o += '<path d="M' + f(x) + ' ' + f(h) + 'l' + f(h) + ' ' + f(-h) + 'h' + f(b) + 'l' + f(-h) + ' ' + f(h) + 'z" fill="' + C[i % 10] + '"/>'; x += b + 6 * s; i++; }
      return o;
    },
    flode: function (w, h, s) {
      var o = '', n = Math.ceil(h / (15 * s)) + 3, C = ['#a9c7d8', '#7da5bd', '#c6dbe6', '#8FB3C9', '#6b95ae'];
      for (var j = 0; j < n; j++) {
        var y = (j - 1) * 15 * s, A = (5 + 7 * Math.sin(j * 0.7)) * s, l = 58 * s, d = 'M' + f(-l + (j * 13 * s) % l) + ' ' + f(y);
        for (var x = -l + (j * 13 * s) % l; x < w + l; x += l) d += 'q' + f(l / 4) + ' ' + f(-A) + ' ' + f(l / 2) + ' 0t' + f(l / 2) + ' 0';
        o += '<path d="' + d + 'V' + f(h + 20) + 'H' + f(-l) + 'Z" fill="' + C[j % 5] + '"/>';
      }
      return o;
    },
    carton: function (w, h) { return '<rect x="' + f(w / 2 - 9) + '" width="18" height="' + h + '" fill="#C8A96A"/><path d="M' + f(w / 2 - 9) + ' 0V' + h + 'M' + f(w / 2 + 9) + ' 0V' + h + 'M0 ' + f(h / 2) + 'H' + w + '" stroke="#a88a4c" stroke-width=".8"/>'; },
    ivory: function (w, h) { if (w < 24 || h < 24) return ''; return '<path d="M10 10H' + f(w - 10) + 'V' + f(h - 10) + 'H10Z" fill="none" stroke="#C8A96A"/>'; },
    ionas: function (w, h, s) {
      var a = '', b = '', l = '', g = 15 * s, cx = w * 0.3, cy = h * 0.66, M = Math.hypot(w, h) * 0.75;
      for (var j = 0; j * g < h + g; j++) for (var i = 0; i * g < w + g; i++) {
        var x = i * g + (j % 2 ? g / 2 : 0), y = j * g, d = Math.hypot(x - cx, y - cy) / M, r = g * (0.43 * (1 - Math.min(1, d)) + 0.05);
        var c = 'M' + f(x - r) + ' ' + f(y) + 'a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(2 * r) + ' 0a' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(-2 * r) + ' 0';
        if (hash(i, j) > 0.84) b += c; else a += c;
      }
      return '<path d="' + a + '" fill="#b9bdab"/><path d="' + b + '" fill="#f3f1e4"/>';
    }
  };

  function face(b, w, h, kind, s) {
    var B = BR[b], o = '<rect width="' + w + '" height="' + h + '" fill="' + B.c + '"/>', m = Math.min(w, h), t;
    if (kind === 'front') {
      var ph = f(h > w * 0.62 ? h - Math.max(h * 0.2, Math.min(34, h * 0.32)) : h), pw = f(ph === f(h) ? w - Math.max(w * 0.3, Math.min(74, w * 0.42)) : w);
      o += '<svg width="' + pw + '" height="' + ph + '">' + '<rect width="100%" height="100%" fill="' + B.c + '"/>' + ART[b](pw, ph, s) + '</svg>';
      t = Math.max(9.5, Math.min(15, m * 0.12));
      if (pw === f(w)) o += '<path d="M0 ' + ph + 'H' + w + '" stroke="#C8A96A" stroke-width="1.2"/><text x="' + f(t) + '" y="' + f(ph + (h - ph) / 2 + t * 0.36) + '" font-size="' + f(t) + '" fill="' + B.ink + '" letter-spacing="' + f(t * 0.14) + '">' + B.n + '</text>';
      else o += '<path d="M' + pw + ' 0V' + h + '" stroke="#C8A96A" stroke-width="1.2"/><text x="' + f(pw + (w - pw) / 2) + '" y="' + f(h / 2 + t * 0.36) + '" font-size="' + f(Math.min(t, (w - pw) / (B.n.length * 0.85))) + '" text-anchor="middle" fill="' + B.ink + '" letter-spacing=".8">' + B.n + '</text>';
    } else if (kind === 'side') {
      t = Math.max(8.5, Math.min(13, m * 0.15));
      o += h > w ? '<text transform="translate(' + f(w / 2 - t * 0.34) + ' ' + f(t * 1.4) + ') rotate(90)" font-size="' + f(t) + '" fill="' + B.ink + '" letter-spacing="' + f(t * 0.16) + '">' + B.n + '</text>' : '<text x="' + f(t) + '" y="' + f(h / 2 + t * 0.36) + '" font-size="' + f(t) + '" fill="' + B.ink + '" letter-spacing="' + f(t * 0.16) + '">' + B.n + '</text>';
    } else {
      o += '<svg width="' + w + '" height="' + h + '">' + ART[b](w, h, s) + '</svg>';
    }
    return o;
  }

  var LT = (function () { var v = [-0.62, 1, 0.5], l = Math.hypot(v[0], v[1], v[2]); return v.map(function (x) { return x / l; }); })();
  function cam(o) {
    var cy = Math.cos(o.yaw), sy = Math.sin(o.yaw), cp = Math.cos(o.pitch), sp = Math.sin(o.pitch), k = o.k;
    return { rot: function (v) { return [v[0] * cy - v[2] * sy, v[1], v[0] * sy + v[2] * cy]; }, dir: function (v) { var r = this.rot(v); return [r[0] * k, (-r[1] * cp + r[2] * sp) * k]; }, pt: function (v) { var d = this.dir(v); return [o.x + d[0], o.y + d[1]]; }, dep: function (v) { var r = this.rot(v); return r[2] * cp + r[1] * sp; } };
  }
  function hull(p) {
    p = p.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function half(q) { var h = []; q.forEach(function (c) { while (h.length > 1) { var a = h[h.length - 2], b = h[h.length - 1]; if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) <= 0) h.pop(); else break; } h.push(c); }); h.pop(); return h; }
    return half(p).concat(half(p.slice().reverse()));
  }
  function poly(p) { return p.map(function (a) { return f(a[0]) + ',' + f(a[1]); }).join(' '); }
  /* 箱1つの形：底の中心 x,y,z、向き r、大きさ w,h,d */
  function geo(b, lift) {
    var c = Math.cos(b.r || 0), s = Math.sin(b.r || 0), X = [c, 0, s], Z = [-s, 0, c], y = b.y + (lift || 0);
    function P(i, j, k) { return [b.x + X[0] * i * b.w / 2 + Z[0] * k * b.d / 2, y + j * b.h, b.z + X[2] * i * b.w / 2 + Z[2] * k * b.d / 2]; }
    return { X: X, Z: Z, P: P, y0: y, y1: y + b.h };
  }
  /* 面：左上の点、横の向き、縦の向き、外向き */
  function faces(b, g) {
    var U = function (v, l) { return [v[0] * l, v[1] * l, v[2] * l]; }, D = [0, -b.h, 0], nX = U(g.X, -1), nZ = U(g.Z, -1);
    return [
      { k: 'front', o: g.P(-1, 1, 1), u: U(g.X, b.w), v: D, n: g.Z, w: b.w, h: b.h },
      { k: 'front', o: g.P(1, 1, -1), u: U(g.X, -b.w), v: D, n: nZ, w: b.w, h: b.h },
      { k: 'side', o: g.P(1, 1, 1), u: U(g.Z, -b.d), v: D, n: g.X, w: b.d, h: b.h },
      { k: 'side', o: g.P(-1, 1, -1), u: U(g.Z, b.d), v: D, n: nX, w: b.d, h: b.h },
      { k: 'top', o: g.P(-1, 1, -1), u: U(g.X, b.w), v: U(g.Z, b.d), n: [0, 1, 0], w: b.w, h: b.d }
    ];
  }
  /* どちらが手前か。間に入る平面で決めるので、重なりの順がくずれない */
  function order(B, G, C) {
    var n = B.length, front = B.map(function () { return []; }), deg = B.map(function () { return 0; });
    function cor(i) { var r = []; [-1, 1].forEach(function (a) { [-1, 1].forEach(function (c) { r.push(G[i].P(a, 0, c)); }); }); return r; }
    for (var a = 0; a < n; a++) for (var b = a + 1; b < n; b++) {
      var w = 0; if (G[a].y0 >= G[b].y1 - 0.5) w = 1; else if (G[b].y0 >= G[a].y1 - 0.5) w = -1;
      else [[a, b, 1], [b, a, -1]].some(function (t) {
        return [[G[t[0]].X, B[t[0]].w / 2], [G[t[0]].Z, B[t[0]].d / 2]].some(function (q) {
          return [1, -1].some(function (sg) {
            var N = [q[0][0] * sg, 0, q[0][2] * sg], c = N[0] * B[t[0]].x + N[2] * B[t[0]].z + q[1];
            if (!cor(t[1]).every(function (p) { return N[0] * p[0] + N[2] * p[2] >= c - 0.5; })) return false;
            w = C.dep(N) > 0 ? -t[2] : t[2]; return true;
          });
        });
      });
      if (w > 0) { front[b].push(a); deg[a]++; } else if (w < 0) { front[a].push(b); deg[b]++; }
    }
    var out = [], q = []; deg.forEach(function (d, i) { if (!d) q.push(i); });
    while (q.length) { var i = q.shift(); out.push(i); front[i].forEach(function (j) { if (!--deg[j]) q.push(j); }); }
    for (var z = 0; z < n; z++) if (out.indexOf(z) < 0) out.push(z);
    return out;
  }
  function state(sc, o) {
    var C = cam(o), B = sc.b, G = B.map(function (b, i) { return geo(b, o.lift ? o.lift[i] : 0); });
    var cy = Math.cos(o.yaw), sy = Math.sin(o.yaw), L = [LT[0] * cy + LT[2] * sy, LT[1], -LT[0] * sy + LT[2] * cy];
    function cast(i, y) { var p = []; [0, 1].forEach(function (j) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (c) { var q = G[i].P(c[0], j, c[1]), t = (q[1] - y) / L[1]; p.push(C.pt([q[0] - L[0] * t, y, q[2] - L[2] * t])); }); }); return hull(p); }
    return {
      order: order(B, G, C),
      box: B.map(function (b, i) {
        var top = b.on == null ? 0 : G[b.on].y1;
        return {
          floor: poly(cast(i, 0)), cast: b.on == null ? '' : poly(cast(i, top)),
          clip: b.on == null ? '' : poly([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (c) { return C.pt(G[b.on].P(c[0], 1, c[1])); })),
          foot: poly([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (c) { return C.pt(G[i].P(c[0], 0, c[1])); })),
          faces: faces(b, G[i]).map(function (q) {
            var O = C.pt(q.o), u = C.dir(q.u), v = C.dir(q.v), see = u[0] * v[1] - u[1] * v[0] > 0.01, I = Math.max(0, q.n[0] * L[0] + q.n[1] * L[1] + q.n[2] * L[2]);
            return { see: see, m: 'matrix(' + [u[0] / q.w, u[1] / q.w, v[0] / q.h, v[1] / q.h, O[0], O[1]].map(function (n) { return Math.round(n * 1e4) / 1e4; }).join(' ') + ')', dark: f(Math.max(0, 0.52 - I * 0.72)), lite: f(Math.max(0, I - 0.62) * 0.3) };
          })
        };
      })
    };
  }
  function scene(sc, o, cls, id) {
    var st = state(sc, o), s = '';
    s += '<g class="b-floor" filter="url(#g-soft)">' + st.box.map(function (b) { return '<polygon points="' + b.floor + '"/>'; }).join('') + '</g>';
    s += '<g class="b-foot" filter="url(#g-near)">' + st.box.map(function (b, i) { return sc.b[i].on == null ? '<polygon points="' + b.foot + '"/>' : ''; }).join('') + '</g>';
    s += '<g class="b-all">' + st.order.map(function (i) {
      var q = sc.b[i], b = st.box[i];
      return '<g class="b-box" data-i="' + i + '" data-b="' + q.b + '">' + (q.on == null ? '' : '<clipPath id="' + id + i + '"><polygon points="' + b.clip + '"/></clipPath><g clip-path="url(#' + id + i + ')"><polygon class="b-cast" filter="url(#g-near)" points="' + b.cast + '"/></g>') +
        faces(q, geo(q)).map(function (a, j) { var F = b.faces[j]; return '<g transform="' + F.m + '"' + (F.see ? '' : ' display="none"') + '>' + face(q.b, a.w, a.h, a.k, q.s || 1) + '<rect width="' + a.w + '" height="' + a.h + '" fill="#0b0a08" opacity="' + F.dark + '"/><rect width="' + a.w + '" height="' + a.h + '" fill="#fff" opacity="' + F.lite + '"/><rect width="' + a.w + '" height="' + a.h + '" fill="url(#g-sheen)"/><rect x=".5" y=".5" width="' + (a.w - 1) + '" height="' + (a.h - 1) + '" fill="none" stroke="#fff" stroke-opacity=".2"/></g>'; }).join('') + '</g>';
    }).join('') + '</g>';
    return '<svg class="' + cls + '" viewBox="0 0 ' + o.W + ' ' + o.H + '" role="img" aria-label="' + o.label + '">' + s + '</svg>';
  }

  var SC = {
    hero: { b: [
      { b: 'shotgear', w: 250, h: 92, d: 190, x: 46, y: 0, z: 30, r: -0.08, s: 1 },
      { b: 'pagos', w: 128, h: 272, d: 112, x: -150, y: 0, z: -30, r: 0.14, s: 1 },
      { b: 'flode', w: 214, h: 62, d: 150, x: 56, y: 92, z: 22, r: 0.16, s: 1, on: 0 },
      { b: 'olika', w: 124, h: 124, d: 114, x: 82, y: 154, z: 14, r: -0.2, s: 1, on: 2 },
      { b: 'fem', w: 74, h: 180, d: 66, x: -166, y: 0, z: 112, r: -0.24, s: 0.9 },
      { b: 'ionas', w: 92, h: 80, d: 92, x: -52, y: 0, z: 182, r: 0.34, s: 0.9 }
    ] }
  };
  ['olika', 'pagos', 'fem', 'shotgear', 'flode', 'ionas'].forEach(function (b) {
    var d = { olika: [130, 130, 104], pagos: [112, 176, 84], fem: [84, 178, 72], shotgear: [186, 104, 110], flode: [178, 84, 118], ionas: [126, 112, 112] }[b];
    SC[b] = { b: [{ b: b, w: d[0], h: d[1], d: d[2], x: 0, y: 0, z: 0, r: 0, s: 1 }] };
  });
  SC.row = { b: [['olika', 58, 58], ['pagos', 46, 104], ['fem', 40, 86], ['shotgear', 74, 44], ['flode', 70, 36], ['ionas', 50, 50]].map(function (a, i) { return { b: a[0], w: a[1], h: a[2], d: 48, x: [-150, -86, -32, 34, 116, 184][i] - 14, y: 0, z: [0, -8, 14, 0, 12, -4][i], r: [0.1, -0.08, 0.14, -0.05, 0.1, -0.16][i], s: 0.62 }; }) };
  SC.load = { b: [{ b: 'carton', w: 124, h: 74, d: 92, x: -44, y: 0, z: 0, r: 0 }, { b: 'carton', w: 104, h: 62, d: 84, x: 84, y: 0, z: 14, r: -0.12 }, { b: 'carton', w: 96, h: 56, d: 76, x: -36, y: 74, z: 0, r: 0.16, on: 0 }] };
  SC.check = { b: [{ b: 'ivory', w: 124, h: 116, d: 96, x: 0, y: 0, z: 0, r: 0 }] };
  var VIEW = {
    row: { yaw: 0.5, pitch: 0.4, k: 1, x: 196, y: 176, W: 400, H: 260, label: '6つのブランドの箱が並ぶ図' },
    load: { yaw: 0.6, pitch: 0.46, k: 1.22, x: 192, y: 186, W: 400, H: 260, label: '積み重ねた出荷用の箱' },
    check: { yaw: 0.6, pitch: 0.42, k: 1.26, x: 194, y: 190, W: 400, H: 260, label: '寸法を確かめている箱' },
    hero: { yaw: 0.56, pitch: 0.4, k: 1.3, x: 352, y: 474, W: 760, H: 700, label: '6つのブランドの色をまとった、箱の積み重ね' },
    one: { yaw: 0.6, pitch: 0.42, k: 1.12, x: 198, y: 212, W: 400, H: 300, label: 'ブランドの色をまとった箱' },
    big: { yaw: 0.58, pitch: 0.38, k: 1.9, x: 300, y: 430, W: 600, H: 560, label: 'ブランドの色をまとった箱' }
  };

  /* 展開図が箱になる図。t は 0（平ら）→ 1（箱） */
  function fold(t, W, H, col) {
    var a = 96, h = 78, C = cam({ yaw: 0.62, pitch: 0.66 - 0.14 * t, k: 0.98 + 0.5 * t, x: W / 2 - 34 * (1 - t), y: H / 2 + 62 + 8 * t }), q = Math.min(1, t / 0.7) * Math.PI / 2, l = Math.max(0, (t - 0.55) / 0.45) * Math.PI / 2, c = Math.cos(q), s = Math.sin(q), r = a / 2, F = [];
    function add(p, n) { F.push({ p: p, n: n, d: p.reduce(function (m, v) { return m + C.dep(v); }, 0) / p.length }); }
    add([[-r, 0, -r], [r, 0, -r], [r, 0, r], [-r, 0, r]], 0);
    [[0, 1], [1, 0], [0, -1], [-1, 0]].forEach(function (d, i) {
      var e = [d[0] * (r + h * c), h * s, d[1] * (r + h * c)], T = [-d[1] * r, 0, d[0] * r], b = [d[0] * r, 0, d[1] * r];
      add([[b[0] + T[0], 0, b[2] + T[2]], [b[0] - T[0], 0, b[2] - T[2]], [e[0] - T[0], e[1], e[2] - T[2]], [e[0] + T[0], e[1], e[2] + T[2]]], 1 + i);
      if (i === 2) { var ang = q + l, L = [d[0] * Math.cos(ang) * a, Math.sin(ang) * a, d[1] * Math.cos(ang) * a]; add([[e[0] + T[0], e[1], e[2] + T[2]], [e[0] - T[0], e[1], e[2] - T[2]], [e[0] - T[0] + L[0], e[1] + L[1], e[2] - T[2] + L[2]], [e[0] + T[0] + L[0], e[1] + L[1], e[2] + T[2] + L[2]]], 5); }
    });
    if (t > 0.98) F.sort(function (x, y) { return x.d - y.d; }); else F.sort(function (x, y) { return x.n === 0 ? -1 : y.n === 0 ? 1 : x.d - y.d; });
    return F.map(function (z) { var P = z.p.map(function (v) { return C.pt(v); }); return '<polygon points="' + poly(P) + '" fill="' + ['#232019', '#8f7747', '#b0935a', '#6f5d39', '#5a4b2f', '#C8A96A'][z.n] + '" fill-opacity="' + f(col ? 1 : 0.1 + 0.9 * t) + '" stroke="#C8A96A" stroke-width="1.2" stroke-linejoin="round"/>'; }).join('');
  }

  var API = { BR: BR, ART: ART, SC: SC, VIEW: VIEW, cam: cam, geo: geo, scene: scene, state: state, fold: fold };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }

  var d = document, still = root.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, e) { return (e || d).querySelector(s); }
  function $$(s, e) { return Array.prototype.slice.call((e || d).querySelectorAll(s)); }

  /* すでに置いてあるSVGに、動きをつける */
  function live(svg, sc, v) {
    var o = {}, k, box = []; for (k in v) o[k] = v[k];
    $$('.b-box', svg).forEach(function (g) { box[+g.dataset.i] = { g: g, faces: Array.prototype.filter.call(g.children, function (c) { return c.getAttribute('transform'); }), cast: $('.b-cast', g), clip: $('clipPath polygon', g) }; });
    var fl = $$('.b-floor polygon', svg), ft = $$('.b-foot polygon', svg), all = $('.b-all', svg), last = '';
    function draw() {
      var st = state(sc, o), key = st.order.join(), n = 0;
      if (key !== last) { last = key; st.order.forEach(function (i) { all.appendChild(box[i].g); }); }
      st.box.forEach(function (b, i) {
        fl[i].setAttribute('points', b.floor); if (sc.b[i].on == null) ft[n++].setAttribute('points', b.foot); else { box[i].cast.setAttribute('points', b.cast); box[i].clip.setAttribute('points', b.clip); }
        b.faces.forEach(function (F, j) { var g = box[i].faces[j], r = g.querySelectorAll(':scope > rect'), m = r.length; if (!F.see) { g.setAttribute('display', 'none'); return; } g.removeAttribute('display'); g.setAttribute('transform', F.m); r[m - 4].setAttribute('opacity', F.dark); r[m - 3].setAttribute('opacity', F.lite); });
      });
    }
    return { o: o, draw: draw, box: box };
  }
  /* 指やマウスで回す。手をはなすと、ゆっくり止まる */
  function spin(svg, L, base, amp) {
    var vel = 0, down = null, on = false, aim = 0, mx = 0, free = false, vis = true;
    if ('IntersectionObserver' in root) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) go(); }).observe(svg);
    function go() { if (!on) { on = true; requestAnimationFrame(tick); } }
    function tick() {
      if (!vis) { on = false; return; }
      if (down) vel *= 0.8; else if (free) { L.o.yaw += vel; vel *= 0.955; } else { aim += (mx - aim) * 0.06; L.o.yaw = base + aim * amp; }
      L.draw(); if (down || (free ? Math.abs(vel) > 0.0004 : Math.abs(mx - aim) > 0.002)) requestAnimationFrame(tick); else on = false;
    }
    svg.addEventListener('pointerdown', function (e) { down = { x: e.clientX, m: 0 }; vel = 0; svg.setPointerCapture(e.pointerId); svg.classList.add('is-drag'); });
    svg.addEventListener('pointermove', function (e) { if (!down) return; var x = (e.clientX - down.x) * 0.0075; down.m += Math.abs(e.clientX - down.x); down.x = e.clientX; if (down.m > 4) { free = true; L.o.yaw -= x; vel = -x; go(); } });
    ['pointerup', 'pointercancel'].forEach(function (t) { svg.addEventListener(t, function (e) { if (!down) return; var tap = down.m < 5 && t === 'pointerup'; down = null; svg.classList.remove('is-drag'); if (tap && svg.galaTap) svg.galaTap(e); else go(); }); });
    if (!still && matchMedia('(hover:hover)').matches) addEventListener('pointermove', function (e) { if (free) return; mx = e.clientX / innerWidth - 0.5; if (vis) go(); });
    return go;
  }

  d.documentElement.classList.add('js');
  addEventListener('DOMContentLoaded', function () {
    /* ---------------------------------------------- 2) 年齢確認 */
    var gate = $('.gate'), ok = false;
    try { ok = sessionStorage.getItem('gala_age') === 'yes'; } catch (e) {}
    var begin = function () {};
    if (gate) {
      if (ok) gate.remove();
      else {
        d.body.classList.add('is-gate'); var rest = $$('body > :not(.gate):not(script)'); rest.forEach(function (x) { x.inert = true; });
        $('.gate-in', gate).focus({ preventScroll: true });
        $('.gate-yes', gate).addEventListener('click', function () {
          try { sessionStorage.setItem('gala_age', 'yes'); } catch (e) {}
          rest.forEach(function (x) { x.inert = false; }); d.body.classList.remove('is-gate'); gate.classList.add('is-open'); begin();
          setTimeout(function () { gate.remove(); }, still ? 0 : 1300);
        });
        $('.gate-no', gate).addEventListener('click', function () { gate.classList.add('is-no'); $('.gate-stop', gate).hidden = false; $('.gate-ask', gate).hidden = true; $('.gate-stop', gate).focus(); });
      }
    }

    /* ---------------------------------------------- 1) 箱を動かす */
    var hero = $('.hero .boxes');
    if (hero) {
      var H = live(hero, SC.hero, VIEW.hero), go = spin(hero, H, VIEW.hero.yaw, 0.5), chips = $$('.hero-index a'), lift = SC.hero.b.map(function () { return 0; }), want = lift.slice(), run = false;
      H.o.lift = lift;
      var name = function (b) { chips.forEach(function (c) { c.classList.toggle('is-on', c.dataset.b === b); }); H.box.forEach(function (x) { x.g.classList.toggle('is-dim', !!b && x.g.dataset.b !== b); }); };
      hero.addEventListener('pointerover', function (e) { var g = e.target.closest('.b-box'); name(g ? g.dataset.b : ''); });
      hero.addEventListener('pointerleave', function () { name(''); });
      hero.galaTap = function (e) { var g = d.elementFromPoint(e.clientX, e.clientY); g = g && g.closest('.b-box'); if (g) location.href = 'brand-' + g.dataset.b + '.html'; };
      chips.forEach(function (c) { ['pointerenter', 'focus'].forEach(function (t) { c.addEventListener(t, function () { name(c.dataset.b); }); }); ['pointerleave', 'blur'].forEach(function (t) { c.addEventListener(t, function () { name(''); }); }); });
      /* はじめに、箱が1つずつ積まれる */
      var stack = function () {
        if (still) return;
        var t0 = performance.now(), at = [0, 260, 420, 760, 620, 940]; hero.classList.add('is-ready');
        (function step(t) {
          var end = true;
          lift.forEach(function (_, i) { var k = Math.max(0, Math.min(1, (t - t0 - at[i]) / 760)), e = 1 - Math.pow(1 - k, 3), b = k > 0.72 ? Math.sin((k - 0.72) / 0.28 * Math.PI) * 5 : 0; lift[i] = (1 - Math.min(1, e * 1.06)) * 560 + b; if (lift[i] < 0) lift[i] = 0; H.box[i].g.style.opacity = Math.min(1, k * 4); if (k < 1) end = false; else lift[i] = 0; });
          H.draw(); if (!end) requestAnimationFrame(step);
        })(t0);
      };
      if (!still) { H.box.forEach(function (x) { x.g.style.opacity = 0; }); hero.classList.add('is-wait'); }
      begin = stack; if (!gate || ok) stack();
    }
    $$('.boxes[data-one]').forEach(function (s) {
      var big = s.dataset.one === 'big', V = big ? VIEW.big : VIEW.one, L = live(s, SC[s.dataset.b], V);
      if (big) { spin(s, L, V.yaw, 0.9); return; }
      var card = s.closest('a'), aim = 0, now = 0, on = false; if (!card || still) return;
      function tick() { now += (aim - now) * 0.09; L.o.yaw = V.yaw + now; L.o.lift = [Math.min(14, Math.abs(now) * 12)]; L.draw(); if (Math.abs(aim - now) > 0.003) requestAnimationFrame(tick); else on = false; }
      ['pointerenter', 'focus', 'pointerleave', 'blur'].forEach(function (t, i) { card.addEventListener(t, function () { aim = i < 2 ? -1.18 : 0; if (!on) { on = true; requestAnimationFrame(tick); } }); });
    });

    /* ---------------------------------------------- 3) メニュー */
    var bt = $('.menu-button'), menu = $('.menu');
    if (bt) {
      var set = function (v) { d.body.classList.toggle('is-menu', v); bt.setAttribute('aria-expanded', v); $('.menu-label', bt).textContent = v ? '閉じる' : 'メニュー'; };
      bt.addEventListener('click', function () { set(!d.body.classList.contains('is-menu')); });
      addEventListener('keydown', function (e) { if (e.key === 'Escape' && d.body.classList.contains('is-menu')) { set(false); bt.focus(); } });
      $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
      matchMedia('(min-width:1024px)').addEventListener('change', function () { set(false); });
    }
    $$('a[href="#"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });
    var head = $('.head'), roll = function () { head.classList.toggle('is-roll', scrollY > 8); }; roll(); addEventListener('scroll', roll, { passive: true });

    /* ---------------------------------------------- 4) 見えたときの動き */
    var rv = $$('.rise');
    if (still || !('IntersectionObserver' in root)) rv.forEach(function (x) { x.classList.add('is-in'); });
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); rv.forEach(function (x) { io.observe(x); }); }
    /* 展開図が、順番に箱になる */
    var flow = $('.flow-steps');
    if (flow && !still && 'IntersectionObserver' in root) {
      var fg = $$('.fold', flow), to = fg.map(function (g) { return +g.dataset.t; }); fg.forEach(function (g) { g.innerHTML = fold(0, 400, 330); });
      new IntersectionObserver(function (e, o) {
        if (!e[0].isIntersecting) return; o.disconnect(); var t0 = performance.now();
        (function step(t) { var end = true; fg.forEach(function (g, i) { var k = Math.max(0, Math.min(1, (t - t0 - 500 - i * 350) / 1700)), s = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; if (k < 1) end = false; g.innerHTML = fold(to[i] * s, 400, 330); }); if (!end) requestAnimationFrame(step); })(t0);
      }, { threshold: 0.35 }).observe(flow);
    }

    /* ---------------------------------------------- 5) お問い合わせ（見本。送信はしない） */
    var form = $('.form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); $('.form-note', form).hidden = false; $('.form-note', form).focus(); });
  });
})(typeof window !== 'undefined' ? window : this);
