/* 株式会社プレシャス　コーポレートサイト
   1) 年齢確認  2) メニュー  3) 発送日の案内板とカレンダー  4) ベルトコンベア  5) 商品の詳細・相談リスト・FAX注文書  6) 取扱商品  7) OEMの流れ */
(function () {
  'use strict';
  var d = document, G = window.PRE, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var by = {}; G.d.forEach(function (x) { by[x.id] = x; });
  var store = { get: function (k, w) { try { return window[w || 'localStorage'].getItem(k); } catch (e) { return null; } }, set: function (k, v, w) { try { window[w || 'localStorage'].setItem(k, v); } catch (e) {} } };
  var pic = function (f, alt) { return '<img src="img/' + f + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">'; };
  var full = function (x) { return x.n + (x.v ? '　' + x.v : ''); }, yen = function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ','); };
  var norm = function (s) { return s.normalize('NFKC').toLowerCase().replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 96); }).replace(/[\s・]/g, ''); }, keys = {};
  G.d.forEach(function (x) { keys[x.id] = norm([x.n, x.v, x.t, x.k, x.j, G.c[x.c], x.c === 's' ? 'ソープせっけん' : ''].join('')); });
  var words = function (v) { return v.trim().split(/[\s　]+/).filter(Boolean).map(norm); }, hit = function (w) { return function (x) { return w.every(function (y) { return keys[x.id].indexOf(y) >= 0; }); }; };
  /* JANコードの線 */
  var ean = function (c) {
    var L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'], inv = function (x) { return x.replace(/./g, function (y) { return y === '0' ? '1' : '0'; }); }, Q = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'][+c[0]], b = '101', i, p = '';
    for (i = 1; i < 7; i++) b += Q[i - 1] === 'L' ? L[+c[i]] : inv(L[+c[i]]).split('').reverse().join(''); b += '01010'; for (i = 7; i < 13; i++) b += inv(L[+c[i]]); b += '101';
    for (i = 0; i < 95; i++) if (b[i] === '1') p += 'M' + (i + 9) + ' 0h1v34h-1z';
    return '<svg class="ean" viewBox="0 0 113 44"><rect width="113" height="44" fill="#fff"/><path d="' + p + '"/><text x="56.5" y="43" font-size="8.6" text-anchor="middle" letter-spacing="1.6" font-family="Arial,sans-serif">' + c + '</text></svg>';
  };
  d.documentElement.classList.add('js');

  /* 営業日のきまり（卸サイトのお知らせから）
     休み：日曜・祝日・年末年始（12/30〜1/3）、2027年1月23日からは第2・第4・第5土曜も。14時までの注文は、その日に発送 */
  var HOL = ['2027-01-11', '2027-02-11', '2027-02-23', '2027-03-22', '2027-04-29', '2027-05-03', '2027-05-04', '2027-05-05'], LAST = '2027-06-30', W = '日月火水木金土', CUT = 14;
  var two = function (n) { return (n < 10 ? '0' : '') + n; }, key = function (t) { return t.getUTCFullYear() + '-' + two(t.getUTCMonth() + 1) + '-' + two(t.getUTCDate()); };
  var jst = function () { return new Date(Date.now() + 9 * 3600e3); }, day = function (t, n) { return new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() + (n || 0))); };
  var open = function (t) { var k = key(t), md = k.slice(5), w = t.getUTCDay(); if (w === 0 || HOL.indexOf(k) >= 0 || md >= '12-30' || md <= '01-03') return false; if (w === 6 && k >= '2027-01-23') { var n = Math.ceil(t.getUTCDate() / 7); return n === 1 || n === 3; } return true; };
  var next = function (t, inc) { var x = day(t, inc ? 0 : 1); while (!open(x)) x = day(x, 1); return x; };
  var ship = function (now) { return open(now) && now.getUTCHours() < CUT ? day(now) : next(now); };
  var name = function (t) { return (t.getUTCMonth() + 1) + '月' + t.getUTCDate() + '日（' + W[t.getUTCDay()] + '）'; };

  addEventListener('DOMContentLoaded', function () {
    /* 1) 年齢確認 ------------------------------------------------ */
    var gate = $('.gate'), ok = store.get('precious_age', 'sessionStorage') === 'yes', begin = [];
    var start = function (w) { setTimeout(function () { begin.forEach(function (f) { f(); }); }, w); };
    if (ok) { gate.remove(); start(60); }
    else {
      d.body.classList.add('is-gate'); var rest = $$('body > :not(.gate):not(script)'); rest.forEach(function (x) { x.inert = true; });
      $('.gate-in').focus({ preventScroll: true });
      $('.gate-yes').addEventListener('click', function () { store.set('precious_age', 'yes', 'sessionStorage'); rest.forEach(function (x) { x.inert = false; }); d.body.classList.remove('is-gate'); gate.classList.add('is-open'); start(420); setTimeout(function () { gate.remove(); }, still ? 0 : 950); });
      $('.gate-no').addEventListener('click', function () { gate.classList.add('is-no'); $('.gate-ask').hidden = true; $('.gate-stop').hidden = false; $('.gate-stop').focus(); });
    }

    /* 2) メニュー ------------------------------------------------ */
    var bt = $('.menu-button'), menu = $('.menu');
    var setMenu = function (v) { d.body.classList.toggle('is-menu', v); bt.setAttribute('aria-expanded', v); $('.menu-label').textContent = v ? '閉じる' : 'メニュー'; };
    bt.addEventListener('click', function () { setMenu(!d.body.classList.contains('is-menu')); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && d.body.classList.contains('is-menu')) { setMenu(false); bt.focus(); } });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    matchMedia('(min-width:1121px)').addEventListener('change', function () { setMenu(false); });
    d.addEventListener('click', function (e) { var a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });
    var head = $('.head'), roll = function () { head.classList.toggle('is-roll', scrollY > 8); }; roll(); addEventListener('scroll', roll, { passive: true });

    /* 3) 発送日の案内板 ------------------------------------------ */
    var board = $('.board');
    if (board) {
      var shown = '', tell = function () {
        var n = jst(), s = ship(n), k = key(s); if (key(n) > LAST) { board.hidden = true; return; }
        var ms = Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate(), CUT) - n.getTime(), h = Math.floor(ms / 3600e3), dd = Math.floor(h / 24);
        $('.left').textContent = (dd ? dd + '日と' : '') + (dd ? h % 24 : h) + '時間' + two(Math.floor(ms / 6e4) % 60) + '分';
        if (k === shown) return; shown = k;
        var v = { m: String(s.getUTCMonth() + 1), d: String(s.getUTCDate()), w: W[s.getUTCDay()] }; $('.bd-h').textContent = key(n) === k ? 'いまご注文いただくと、今日' : 'いまご注文いただくと';
        $$('.flap').forEach(function (f, i) {
          var to = v[f.dataset.f]; if (still) { f.textContent = to; return; } var c = 0, m = 9 + i * 5;
          (function go() { f.classList.remove('turn'); void f.offsetWidth; f.classList.add('turn'); setTimeout(function () { c++; f.textContent = c >= m ? to : f.dataset.f === 'w' ? W[c % 7] : f.dataset.f === 'm' ? c % 12 + 1 : c * 7 % 31 + 1; }, 80); if (c < m - 1) setTimeout(go, 165); })();
        });
        var o = ''; for (var i = 0; i < 10; i++) { var t = day(n, i); o += '<li class="' + (key(t) === k ? 's' : open(t) ? '' : 'x') + '"><small>' + W[t.getUTCDay()] + '</small>' + t.getUTCDate() + '</li>'; } $('.days').innerHTML = o;
      };
      begin.push(function () { tell(); setInterval(tell, 15000); });
    }
    /* 発送カレンダー */
    var ms = $('.months');
    if (ms) {
      var n0 = jst(), base = 0, sel = null, first = function (i) { return new Date(Date.UTC(n0.getUTCFullYear(), n0.getUTCMonth() + i, 1)); };
      if (n0.getUTCDate() > 24) base = 1; var lo = 0, hi = function () { var i = 0; while (key(first(i + 1)) <= LAST) i++; return i; }();
      var say = function (t) { var s = t ? (open(t) ? day(t) : next(t)) : ship(jst()), b = $('.cal-out b'), p = $('.cal-out p'); if (!t) { b.textContent = name(s) + 'に発送します'; p.textContent = 'いまご注文いただいた場合です。'; } else if (open(t)) { b.textContent = 'その日のうちに発送します'; p.textContent = name(t) + 'の14時までのご注文です。14時を過ぎると、' + name(next(t)) + 'の発送になります。'; } else { b.textContent = name(s) + 'に発送します'; p.textContent = name(t) + 'はお休みです。次の営業日に発送します。'; } return key(s); };
      var cal = function () {
        var k = say(sel), td = key(jst()), o = '';
        for (var m = 0; m < 2; m++) { var f = first(base + m); if (key(f) > LAST) break; o += '<div class="mon"><h3>' + (f.getUTCMonth() + 1) + '<small>月　' + f.getUTCFullYear() + '年</small></h3><div>' + W.split('').map(function (w) { return '<span>' + w + '</span>'; }).join('') + Array(f.getUTCDay() + 1).join('<span></span>'); for (var t = f; t.getUTCMonth() === f.getUTCMonth(); t = day(t, 1)) { var q = key(t); o += '<button type="button" data-d="' + q + '" class="' + (open(t) ? '' : 'x') + (q < td ? ' past' : '') + (q === k ? ' ship' : '') + (sel && key(sel) === q ? ' sel' : '') + '" aria-label="' + name(t) + (open(t) ? '' : ' お休み') + '"' + (q < td ? ' disabled' : '') + '>' + t.getUTCDate() + '</button>'; } o += '</div></div>'; }
        ms.innerHTML = o; $('[data-m="-1"]').disabled = base <= lo; $('[data-m="1"]').disabled = base >= hi;
      };
      ms.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; var a = b.dataset.d.split('-').map(Number); sel = new Date(Date.UTC(a[0], a[1] - 1, a[2])); cal(); var z = $('[data-d="' + b.dataset.d + '"]'); if (z) z.focus({ preventScroll: true }); });
      $$('[data-m]').forEach(function (b) { b.addEventListener('click', function () { base = Math.max(lo, Math.min(hi, base + +b.dataset.m)); cal(); }); });
      if (key(n0) > LAST) $('.cal').hidden = true; else cal();
    }

    /* 4) ベルトコンベア（つかんで動かせる。さわると止まる） -------- */
    var belt = $('.belt');
    if (belt && !still) {
      var run = $('.run'), rail = $('.rail'), x = 0, vel = 0, hold = false, dn = null, vis = true, L = 0, last = 0, on = false;
      var size = function () { L = $('.set').getBoundingClientRect().width; }; size(); addEventListener('resize', size); addEventListener('load', size);
      var scan = $('.scan'), gs = $('.gate-s'), pos = [], cur = '', at = 0;
      var measure = function () { pos = $$('.set:first-child .bi').map(function (b) { return { id: b.dataset.item, a: b.offsetLeft, z: b.offsetLeft + b.offsetWidth }; }); at = gs.offsetLeft + gs.offsetWidth / 2; };
      var read = function () { var p = (x + at) % L, f = pos.filter(function (q) { return p >= q.a && p <= q.z; })[0]; gs.classList.toggle('on', !!f); if (!f || f.id === cur) return; cur = f.id; var y = by[cur]; $('.sc-n').textContent = full(y); $('.sc-k').textContent = y.k; $('.sc-c').innerHTML = y.j ? ean(y.j) : ''; scan.href = 'item-' + cur + '.html'; };
      measure(); addEventListener('resize', measure); addEventListener('load', measure);
      var put = function () { x = ((x % L) + L) % L; if (L) read(); run.style.transform = 'translate3d(' + -x + 'px,0,0)'; rail.style.setProperty('--x', -x % 33 + 'px'); };
      var tick = function (t) { var s = Math.min(50, t - last); last = t; if (!dn) { vel *= 0.94; x += (hold ? 0 : 0.046 * s) + vel; put(); } if (vis) requestAnimationFrame(tick); else on = false; };
      begin.push(function () { size(); on = true; last = performance.now(); requestAnimationFrame(tick); });
      new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis && !on && last) { on = true; last = performance.now(); requestAnimationFrame(tick); } }).observe(belt);
      belt.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hold = true; }); belt.addEventListener('pointerleave', function () { hold = false; }); belt.addEventListener('focusin', function () { hold = true; }); belt.addEventListener('focusout', function () { hold = false; });
      belt.addEventListener('pointerdown', function (e) { dn = { x: e.clientX, m: 0 }; vel = 0; });
      addEventListener('pointermove', function (e) { if (!dn) return; var g = e.clientX - dn.x; dn.x = e.clientX; dn.m += Math.abs(g); if (dn.m > 5) belt.classList.add('is-drag'); x -= g; vel = -g * 0.6; put(); });
      ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function () { if (!dn) return; var m = dn.m; dn = null; belt.classList.remove('is-drag'); if (m > 5) { var s = function (e) { e.stopPropagation(); e.preventDefault(); }; belt.addEventListener('click', s, true); setTimeout(function () { belt.removeEventListener('click', s, true); }, 0); } }); });
      belt.addEventListener('dragstart', function (e) { e.preventDefault(); });
    }

    /* 5) 商品の詳細・相談リスト・FAX注文書 ----------------------- */
    var list = {}; try { list = JSON.parse(store.get('precious_list')) || {}; } catch (e) {}
    Object.keys(list).forEach(function (k) { if (!by[k] || !(list[k] > 0)) delete list[k]; });
    var ks = function () { return G.d.filter(function (x) { return list[x.id]; }); };
    var dlg = d.createElement('dialog'), dr = d.createElement('dialog'); dlg.className = 'dlg'; dr.className = 'drawer'; d.body.append(dlg, dr);
    [dlg, dr].forEach(function (x) { x.addEventListener('click', function (e) { if (e.target === x || e.target.closest('.x-b')) x.close(); }); x.addEventListener('close', function () { if (!dlg.open && !dr.open) d.body.classList.remove('is-dlg'); }); });
    var show = function (x) { if (!x.open) x.showModal(); d.body.classList.add('is-dlg'); x.scrollTop = 0; };
    var save = function (pop) {
      store.set('precious_list', JSON.stringify(list)); $$('[data-count]').forEach(function (n) { n.textContent = ks().length; if (pop) { n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); } });
      $$('[data-add]').forEach(function (b) { var y = !!list[b.dataset.add]; b.classList.toggle('in', y); b.textContent = b.classList.contains('add-s') ? (y ? '入っています' : 'リストに入れる') : (y ? '相談リストに入っています' : '相談リストに入れる'); });
    };
    var row = function (t, v) { return v ? '<div><dt>' + t + '</dt><dd>' + v + '</dd></div>' : ''; };
    var detail = function (id) {
      var x = by[id]; if (!x) return; dlg.setAttribute('aria-label', x.n);
      dlg.innerHTML = '<button type="button" class="x-b" aria-label="閉じる"></button><div class="d-in"><div class="d-pic">' + pic(id, x.n) + '</div><div class="d-t"><small>' + G.c[x.c] + '</small><h2>' + x.n + '</h2><dl>' + row('内容', x.v) + row('特長', x.t) + row('商品コード', x.k) + row('JANコード', x.j) + row('卸価格', '会員登録のあと、卸サイトで') + '</dl><button type="button" class="btn line" data-add="' + id + '"></button><a class="btn" href="item-' + id + '.html">商品のページを見る</a></div></div>'; save(); show(dlg);
    };
    var drawer = function () {
      var a = ks(); dr.setAttribute('aria-label', '相談リスト');
      dr.innerHTML = '<button type="button" class="x-b" aria-label="閉じる"></button><h2>相談リスト</h2>' + (a.length ? '<ul>' + a.map(function (x) { return '<li>' + pic(x.id) + '<span>' + full(x) + '<small>' + x.k + '</small></span><span class="num"><button type="button" data-n="-1" data-k="' + x.id + '" aria-label="' + x.n + 'を1つ減らす">−</button><b>' + list[x.id] + '</b><button type="button" data-n="1" data-k="' + x.id + '" aria-label="' + x.n + 'を1つ増やす">＋</button></span></li>'; }).join('') + '</ul><div class="dr-foot"><a class="btn" href="contact.html">この内容で相談する</a><button type="button" class="btn line" data-fax>FAX注文書を印刷する</button></div>' : '<p class="dr-none">まだ商品が入っていません。<br>商品を開いて「相談リストに入れる」を押すと、ここに並びます。</p><div class="dr-foot"><a class="btn" href="products.html">取扱商品を見る</a></div>'); show(dr);
    };
    var fax = function () { $('.fax').innerHTML = '<h1>FAX注文書</h1><p class="to"><span>株式会社プレシャス 行</span><b>FAX 04-2936-8880</b></p><table class="in"><tr><th>会社名・店舗名</th><td></td></tr><tr><th>お名前</th><td></td></tr><tr><th>お届け先</th><td></td></tr><tr><th>TEL ／ FAX</th><td></td></tr></table><table><tr><th>商品コード</th><th>商品名</th><th>JANコード</th><th class="q">数</th></tr>' + ks().map(function (x) { return '<tr><td>' + x.k + '</td><td>' + full(x) + '</td><td class="j">' + (x.j ? ean(x.j) : '—') + '</td><td class="q">' + list[x.id] + '</td></tr>'; }).join('') + '</table><p>休日を除き、14時までのご注文はその日に発送します。お問い合わせ TEL 04-2936-8888</p>'; dr.close(); window.print(); };
    var picked = function () { var p = $('.picked'); if (!p) return; var a = ks(); p.hidden = !a.length; $('ul', p).innerHTML = a.map(function (x) { return '<li><span>' + full(x) + '</span><span>' + list[x.id] + '</span></li>'; }).join(''); };
    d.addEventListener('click', function (e) {
      var t = e.target.closest('[data-item],[data-add],[data-open-list],[data-n][data-k],[data-fax],[data-set],[data-copy]'); if (!t) return;
      if (t.dataset.set) { t.dataset.set.split(' ').forEach(function (i) { if (!list[i]) list[i] = 1; }); save(true); drawer(); return; }
      if (t.dataset.copy) { var o = t.textContent; if (navigator.clipboard) navigator.clipboard.writeText(t.dataset.copy).then(function () { t.textContent = 'コピーしました'; setTimeout(function () { t.textContent = 'コピー'; }, 1600); }, function () {}); return; }
      if (t.dataset.item) detail(t.dataset.item); else if (t.dataset.add) { if (list[t.dataset.add]) delete list[t.dataset.add]; else list[t.dataset.add] = 1; save(true); }
      else if (t.dataset.n) { var k = t.dataset.k; list[k] = (list[k] || 0) + +t.dataset.n; if (list[k] < 1) delete list[k]; save(true); drawer(); picked(); }
      else if ('fax' in t.dataset) fax(); else drawer();
    });
    save(); picked();

    /* 6) 取扱商品 ------------------------------------------------ */
    var grid = $('#grid');
    if (grid) {
      var U = new URLSearchParams(location.search), st = { c: G.c[U.get('c')] ? U.get('c') : '', q: U.get('q') || '' }, q = $('#q'), now = []; q.value = st.q;
      var draw = function () {
        var h = hit(words(st.q)), r = G.d.filter(function (x) { return (!st.c || x.c === st.c) && h(x); }); now = r;
        $('.hits').textContent = r.length + '点'; $('.none').hidden = !!r.length;
        grid.innerHTML = r.map(function (x) { return '<li class="item"><a href="item-' + x.id + '.html"><span class="ip">' + pic(x.id, x.n) + (x.v ? '<i>' + x.v + '</i>' : '') + '</span><strong>' + x.n + '</strong><small>' + x.k + '</small></a><button type="button" class="add-s" data-add="' + x.id + '"></button></li>'; }).join('');
        $$('.chips button').forEach(function (b) { var y = b.dataset.c === st.c; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); save();
      };
      q.addEventListener('input', function () { st.q = q.value; draw(); }); q.form.addEventListener('submit', function (e) { e.preventDefault(); q.blur(); });
      $$('.chips button').forEach(function (b) { b.addEventListener('click', function () { st.c = b.dataset.c; draw(); }); }); draw();
      $('[data-csv]').addEventListener('click', function () {
        var c = function (v) { return '"' + String(v || '').replace(/"/g, '""') + '"'; }, t = '\ufeff' + [['種類', '商品名', '内容', '特長', '商品コード', 'JANコード']].concat(now.map(function (x) { return [G.c[x.c], x.n, x.v, x.t, x.k, x.j]; })).map(function (l) { return l.map(c).join(','); }).join('\r\n');
        var a = d.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv' })); a.download = 'precious_products.csv'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      });
    }

    /* 7) OEMの流れ ----------------------------------------------- */
    var stage = $('.stage');
    if (stage) {
      var CAP = ['手描きの絵', '3Dの設計データ', '3Dプリンタの試作品', '基板の組み立て', '所沢の倉庫'], auto, go = function (n) { stage.dataset.s = n; $('.sg-cap').textContent = CAP[n - 1]; $$('.osteps button').forEach(function (b) { var y = b.dataset.step === String(n); b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); };
      $$('.osteps button').forEach(function (b) { b.addEventListener('click', function () { clearInterval(auto); go(+b.dataset.step); }); }); go(1);
      if (!still) new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting) return; o.disconnect(); auto = setInterval(function () { var n = +stage.dataset.s + 1; go(n); if (n >= 5) clearInterval(auto); }, 2800); }, { threshold: 0.5 }).observe(stage);
    }
    /* 商品の列は、つかんで動かせる */
    $$('.lane').forEach(function (l) {
      var s = null; l.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') s = { x: e.clientX, l: l.scrollLeft, m: 0 }; });
      addEventListener('pointermove', function (e) { if (!s) return; s.m = Math.max(s.m, Math.abs(e.clientX - s.x)); if (s.m > 4) { l.classList.add('is-drag'); l.scrollLeft = s.l - (e.clientX - s.x); } });
      addEventListener('pointerup', function () { if (!s) return; var m = s.m; s = null; l.classList.remove('is-drag'); if (m > 4) { l.addEventListener('click', stop, true); setTimeout(function () { l.removeEventListener('click', stop, true); }, 0); } });
      function stop(e) { e.stopPropagation(); e.preventDefault(); } l.addEventListener('dragstart', function (e) { e.preventDefault(); });
    });
    /* 商品ページ：写真・発送日・何日もつか ------------------------ */
    $$('[data-ship]').forEach(function (e) { var n = jst(); if (key(n) <= LAST) e.textContent = 'いまご注文いただくと、' + name(ship(n)) + 'に発送します'; });
    $$('.it-th button').forEach(function (b) { b.addEventListener('click', function () { var m = $('.it-m img'); m.src = b.dataset.src; m.classList.toggle('mu', 'mu' in b.dataset); $$('.it-th button').forEach(function (y) { y.classList.toggle('on', y === b); }); }); });
    var keep = $('.keep');
    if (keep) {
      var kq = 1, kv = function (n) { return +$('[data-k="' + n + '"]', keep).value; }, bars = $('.k-b');
      bars.innerHTML = Array(13).join('<i></i>');
      var kc = function () {
        var u = kv('u'), n = kv('n'), all = keep.dataset.ml * keep.dataset.x * kq, dy = Math.floor(all / (u * n));
        $('[data-o="u"]', keep).textContent = u + 'ml'; $('[data-o="n"]', keep).textContent = n + '回'; $('[data-o="q"]', keep).textContent = kq; $('.k-d b').textContent = yen(dy);
        var t0 = jst(), end = day(t0, dy), b = day(end, -3), rich = key(end) <= LAST;
        $('.k-t').textContent = dy > 365 ? '1年以上もちます。' : (end.getUTCFullYear() > t0.getUTCFullYear() ? end.getUTCFullYear() + '年' : '') + (end.getUTCMonth() + 1) + '月' + end.getUTCDate() + '日ごろに、なくなる計算です。';
        while (rich && !open(b)) b = day(b, -1);
        $('.k-n').textContent = dy < 5 ? '数を増やすと、注文の回数を減らせます。' : rich ? '次のご注文は、' + name(b) + 'の14時までが目安です。' : '';
        var step = Math.max(1, Math.ceil(dy / 12)); $$('i', bars).forEach(function (e, i) { var p = Math.max(0, 1 - i * step / Math.max(1, dy)); e.style.setProperty('--p', p); });
        bars.dataset.a = '今日'; bars.dataset.z = yen(step * 11) + '日後';
      };
      $$('input', keep).forEach(function (e) { e.addEventListener('input', kc); }); $$('[data-kq]', keep).forEach(function (e) { e.addEventListener('click', function () { kq = Math.max(1, Math.min(99, kq + +e.dataset.kq)); kc(); }); }); kc();
    }
    /* お店の種類から選ぶ */
    var tabs = $$('.sh-tabs button');
    tabs.forEach(function (t, i) {
      var pick = function (n) { tabs.forEach(function (y, k) { var on = k === n; y.setAttribute('aria-selected', on); y.tabIndex = on ? 0 : -1; $('#' + y.getAttribute('aria-controls')).hidden = !on; }); };
      t.addEventListener('click', function () { pick(i); }); t.addEventListener('keydown', function (e) { var g = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!g) return; e.preventDefault(); var n = (i + g + tabs.length) % tabs.length; pick(n); tabs[n].focus(); });
    });
    /* 送料をしらべる */
    var fee = $('.fee');
    if (fee) {
      var far = 0, box = 1, amt = $('#amt'), out = function (k, v) { $('[data-o="' + k + '"]', fee).textContent = v; };
      var fc = function () {
        var a = +amt.value, over = a >= 10000; out('a', yen(a) + '円'); out('b', box); $('.fe-g i').style.setProperty('--p', Math.min(1, a / 10000)); $('.fe-r').classList.toggle('ok', over && !far);
        out('s', far ? yen(1700 + 1400 * (box - 1)) + '円' : over ? '無料' : '実費'); out('c', far ? (over ? 'お問い合わせください' : '別にかかります') : over ? '無料' : '別にかかります');
        out('t', far ? '1つ目の荷物が1,700円、2つ目からは1つにつき1,400円です。1万円以上の送料無料は、対象外です。' : over ? '送料も、代引手数料もかかりません。' : 'あと' + yen(10000 - a) + '円（税別）で、送料も代引手数料も無料になります。');
      };
      amt.addEventListener('input', fc); $$('[data-area]').forEach(function (b) { b.addEventListener('click', function () { far = +b.dataset.area; $$('[data-area]').forEach(function (y) { y.setAttribute('aria-pressed', y === b); }); fc(); }); });
      $$('[data-box]').forEach(function (b) { b.addEventListener('click', function () { box = Math.max(1, Math.min(20, box + +b.dataset.box)); fc(); }); }); fc();
      var fq = $('#fq'), fs = function () { var w = words(fq.value), n = 0; $$('.fq-g').forEach(function (g) { var c = 0; $$('details', g).forEach(function (x) { var y = w.every(function (v) { return norm(x.textContent).indexOf(v) >= 0; }); x.hidden = !y; if (y) c++; x.open = !!w.length && y; }); g.hidden = !c; n += c; }); $('.g-faq .none').hidden = !!n; };
      fq.addEventListener('input', fs); fq.form.addEventListener('submit', function (e) { e.preventDefault(); });
    }
    /* OEMの相談シート */
    var brief = $('.br-in');
    if (brief) {
      var qi = 0, ans = [[], [], [], [], []], fs2 = $$('fieldset', brief), dd = $$('.br-s dd'), num = $$('.br-n li');
      var bd = function () { fs2.forEach(function (f, i) { f.hidden = i !== qi; $$('button', f).forEach(function (b) { b.setAttribute('aria-pressed', ans[i].indexOf(b.dataset.o) >= 0); }); }); dd.forEach(function (x, i) { var v = ans[i].join('、'); if (x.textContent !== v) { x.textContent = v; x.classList.remove('wr'); void x.offsetWidth; x.classList.add('wr'); } }); num.forEach(function (x, i) { x.className = i === qi ? 'on' : ans[i].length ? 'ok' : ''; }); $('[data-back]').disabled = !qi; $('[data-next]').hidden = qi === 4; $('[data-brief]').hidden = !ans.some(function (a) { return a.length; }); };
      brief.addEventListener('click', function (e) {
        var b = e.target.closest('[data-o]'); if (b && b.tagName === 'BUTTON') { var a = ans[qi], i = a.indexOf(b.dataset.o); if ('multi' in b.dataset) { if (i < 0) a.push(b.dataset.o); else a.splice(i, 1); } else { ans[qi] = i < 0 ? [b.dataset.o] : []; if (i < 0 && qi < 4) setTimeout(function () { qi++; bd(); }, still ? 0 : 320); } bd(); }
        if (e.target.closest('[data-next]')) { qi = Math.min(4, qi + 1); bd(); } if (e.target.closest('[data-back]')) { qi = Math.max(0, qi - 1); bd(); }
        if (e.target.closest('[data-brief]')) store.set('precious_brief', $$('.br-s dl > div').map(function (x) { var v = $('dd', x).textContent; return v ? '・' + $('dt', x).textContent + '：' + v : ''; }).filter(Boolean).join('\n'), 'sessionStorage');
      }); bd();
    }
    if ($('.form')) { var br = store.get('precious_brief', 'sessionStorage'); if (/[?&]k=oem/.test(location.search)) { $$('.form [name=k]')[1].checked = true; if (br) $('.form textarea').value = '【OEMの相談】\n' + br + '\n\n'; } }
    /* 商品をさがす（「/」キーでも開く） */
    var fd = d.createElement('dialog'); fd.className = 'find'; fd.setAttribute('aria-label', '商品をさがす'); d.body.append(fd);
    fd.innerHTML = '<div class="fi"><input type="search" placeholder="商品名・容量・商品コード" aria-label="商品名・容量・商品コード" autocomplete="off"><button type="button" class="x-b" aria-label="閉じる"></button></div><ul></ul><p></p>';
    var fi = $('input', fd), fl = function () { var w = words(fi.value), a = w.length ? G.d.filter(hit(w)) : ['00008609', '00008275', '00008254', '60033468', '60041383'].map(function (i) { return by[i]; }); $('ul', fd).innerHTML = a.slice(0, 7).map(function (x) { return '<li><a href="item-' + x.id + '.html">' + pic(x.id) + '<span>' + full(x) + '<small>' + G.c[x.c] + '　' + x.k + '</small></span></a></li>'; }).join(''); $('p', fd).innerHTML = !w.length ? '' : a.length ? '<a class="more" href="products.html?q=' + encodeURIComponent(fi.value) + '">' + a.length + '点をすべて見る</a>' : 'あてはまる商品がありません。言葉を短くしてみてください。'; };
    var fo = function () { if (d.body.classList.contains('is-gate') || $('dialog[open]')) return; fl(); fd.showModal(); d.body.classList.add('is-dlg'); fi.focus(); fi.select(); };
    fi.addEventListener('input', fl); fi.addEventListener('keydown', function (e) { if (e.isComposing) return; if (e.key === 'Escape') { e.preventDefault(); fd.close(); return; } var a = $$('li a', fd); if (e.key === 'Enter' && a[0] && fi.value.trim()) location.href = a[0].href; if (e.key === 'ArrowDown' && a[0]) { e.preventDefault(); a[0].focus(); } });
    fd.addEventListener('click', function (e) { if (e.target === fd || e.target.closest('.x-b')) fd.close(); }); fd.addEventListener('close', function () { d.body.classList.remove('is-dlg'); });
    $$('[data-find]').forEach(function (b) { b.addEventListener('click', fo); }); addEventListener('keydown', function (e) { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(d.activeElement.tagName)) { e.preventDefault(); fo(); } });
    /* 取扱商品のメニュー */
    var mg = $('.mega'), ma = $('.nav a[href="products.html"]'), mt;
    if (mg && ma) { var mo = function (v) { clearTimeout(mt); mt = setTimeout(function () { d.body.classList.toggle('is-mega', v); }, v ? 90 : 220); }; [ma, mg].forEach(function (x) { x.addEventListener('mouseenter', function () { mo(true); }); x.addEventListener('mouseleave', function () { mo(false); }); }); ma.addEventListener('focus', function () { if (ma.matches(':focus-visible')) mo(true); }); mg.addEventListener('focusin', function () { mo(true); }); mg.addEventListener('focusout', function () { mo(false); }); addEventListener('keydown', function (e) { if (e.key === 'Escape') mo(false); }); }
    /* お問い合わせ（見本。送信はしない） */
    var form = $('.form'); if (form) form.addEventListener('submit', function (e) { e.preventDefault(); var n = $('.form-note'); n.hidden = false; n.focus(); });

    /* 7) 見えたときの動き ---------------------------------------- */
    var rv = $$('.rise');
    if (still || !('IntersectionObserver' in window)) rv.forEach(function (x) { x.classList.add('is-in'); });
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); rv.forEach(function (x) { io.observe(x); }); }
  });
})();
