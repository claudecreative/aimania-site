/* 株式会社ガーラ　コーポレートサイト
   1) 年齢確認  2) メニュー  3) 商品の詳細と相談リスト  4) 商品一覧  5) 棚割り  6) 検品  7) 見えたときの動き */
(function () {
  'use strict';
  var d = document, G = window.GALA, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var by = {}; G.d.forEach(function (x) { by[x.id] = x; });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var store = { get: function (k, w) { try { return window[w || 'localStorage'].getItem(k); } catch (e) { return null; } }, set: function (k, v, w) { try { window[w || 'localStorage'].setItem(k, v); } catch (e) {} } };
  var pic = function (f, alt) { return '<img src="img/' + f + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">'; };
  var tint = function (x) { return ' style="--t:var(--' + x.b + '-t)"'; };
  d.documentElement.classList.add('js');
  var yen = function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ',') + '円'; };
  var norm = function (s) { return s.normalize('NFKC').toLowerCase().replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 96); }).replace(/[\s・]/g, ''); };
  var keys = {}; G.d.forEach(function (x) { keys[x.id] = norm([x.n, x.e, G.b[x.b].join(''), x.j, x.c, x.m, x.f.join('')].join('')); });
  var hit = function (q) { var w = q.trim().split(/[\s　]+/).filter(Boolean).map(norm); return function (x) { return w.every(function (k) { return keys[x.id].indexOf(k) >= 0; }); }; };
  /* JANコード（13けた）を、本物のバーコードにする */
  var ean = function (c) {
    var L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'], inv = function (x) { return x.replace(/./g, function (y) { return y === '0' ? '1' : '0'; }); }, Q = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'][+c[0]], b = '101', i, p = '';
    for (i = 1; i < 7; i++) b += Q[i - 1] === 'L' ? L[+c[i]] : inv(L[+c[i]]).split('').reverse().join(''); b += '01010'; for (i = 7; i < 13; i++) b += inv(L[+c[i]]); b += '101';
    for (i = 0; i < 95; i++) if (b[i] === '1') p += 'M' + (i + 9) + ' 0h1v34h-1z';
    return '<svg class="ean" viewBox="0 0 113 44"><rect width="113" height="44" fill="#fff"/><path d="' + p + '"/><text x="56.5" y="43" font-size="8.6" text-anchor="middle" letter-spacing="1.6" font-family="Arial,sans-serif">' + c + '</text></svg>';
  };

  addEventListener('DOMContentLoaded', function () {
    /* 1) 年齢確認 ------------------------------------------------ */
    var gate = $('.gate'), wall = $('.wall'), ok = store.get('gala_age', 'sessionStorage') === 'yes';
    if (wall) { $$('.st', wall).forEach(function (s, i) { s.style.setProperty('--i', i); }); if (!still) wall.classList.add('wait'); }
    var open = function (wait) { if (wall) setTimeout(function () { wall.classList.remove('wait'); wall.classList.add('go'); }, still ? 0 : wait); };
    if (ok) { gate.remove(); open(120); }
    else {
      d.body.classList.add('is-gate'); var rest = $$('body > :not(.gate):not(script)'); rest.forEach(function (x) { x.inert = true; });
      $('.gate-in').focus({ preventScroll: true });
      $('.gate-yes').addEventListener('click', function () {
        store.set('gala_age', 'yes', 'sessionStorage'); rest.forEach(function (x) { x.inert = false; }); d.body.classList.remove('is-gate'); gate.classList.add('is-open'); open(480);
        setTimeout(function () { gate.remove(); }, still ? 0 : 1300);
      });
      $('.gate-no').addEventListener('click', function () { gate.classList.add('is-no'); $('.gate-ask').hidden = true; $('.gate-stop').hidden = false; $('.gate-stop').focus(); });
    }

    /* 2) メニュー ------------------------------------------------ */
    var bt = $('.menu-button'), menu = $('.menu');
    var setMenu = function (v) { d.body.classList.toggle('is-menu', v); bt.setAttribute('aria-expanded', v); $('.menu-label').textContent = v ? '閉じる' : 'メニュー'; };
    bt.addEventListener('click', function () { setMenu(!d.body.classList.contains('is-menu')); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && d.body.classList.contains('is-menu')) { setMenu(false); bt.focus(); } });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    matchMedia('(min-width:1081px)').addEventListener('change', function () { setMenu(false); });
    d.addEventListener('click', function (e) { var a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });
    var head = $('.head'), roll = function () { head.classList.toggle('is-roll', scrollY > 8); }; roll(); addEventListener('scroll', roll, { passive: true });

    /* 3) 商品の詳細と相談リスト ---------------------------------- */
    var list = {}; try { list = JSON.parse(store.get('gala_list')) || {}; } catch (e) {}
    Object.keys(list).forEach(function (k) { if (!by[k] || !(list[k] > 0)) delete list[k]; });
    var dlg = d.createElement('dialog'), dr = d.createElement('dialog'); dlg.className = 'dlg'; dr.className = 'drawer'; d.body.append(dlg, dr);
    [dlg, dr].forEach(function (x) { x.addEventListener('click', function (e) { if (e.target === x || e.target.closest('.x')) x.close(); }); x.addEventListener('close', function () { if (!dlg.open && !dr.open) d.body.classList.remove('is-dlg'); }); });
    var show = function (x) { if (!x.open) x.showModal(); d.body.classList.add('is-dlg'); x.scrollTop = 0; };
    var kinds = function () { return Object.keys(list).length; };
    var save = function (pop) {
      store.set('gala_list', JSON.stringify(list)); $$('[data-count]').forEach(function (n) { n.textContent = kinds(); if (pop) { n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); } });
      $$('[data-add]').forEach(function (b) { var on = !!list[b.dataset.add]; b.classList.toggle('in', on); b.textContent = b.classList.contains('add-s') ? (on ? '入っています' : 'リストに入れる') : (on ? '相談リストに入っています' : '相談リストに入れる'); });
    };
    var toggle = function (id) { if (list[id]) delete list[id]; else list[id] = 1; save(true); };
    var row = function (t, v) { return v ? '<div><dt>' + t + '</dt><dd>' + v + '</dd></div>' : ''; };
    var detail = function (id) {
      var x = by[id], bath = x.b === 'flode'; if (!x) return;
      dlg.setAttribute('aria-label', x.n);
      dlg.innerHTML = '<button type="button" class="x" aria-label="閉じる"></button><div class="d-in"' + tint(x) + '><div class="d-pic">' + pic(id, x.n) + '</div><div class="d-t"><img class="d-logo" src="img/logo-' + x.b + '.webp" alt="' + G.b[x.b][0] + '"><h2>' + x.n + '</h2>' + (x.p ? '<p class="yen">' + x.p + '円<small>（税込・個人のお客様向け）</small></p>' : '') + '<ul class="d-f">' + x.f.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><dl>' + row('JANコード', x.j) + row('商品コード', x.c) + row('本体サイズ', x.s) + row(bath ? '内容量' : '素材', esc(x.m)) + row('本体の重さ', x.w && x.w + 'g') + row(x.b === 'ionas' ? '10本入りの箱' : '外装サイズ', x.x) + row('外装こみの重さ', x.xg && x.xg + 'g') + '</dl>' + (x.a || x.r ? '<p class="d-rule">' + (x.a ? 'Amazonマーケットプレイスでは販売いただけません。' : '') + (x.r ? '値引きは、定価の15%までをお願いしています。' : '') + '</p>' : '') + '<a class="more" href="item-' + id + '.html">写真と寸法をくわしく見る</a><div class="btns"><button type="button" class="btn line" data-add="' + id + '"></button><!-- 本番では、href="#" を この商品の卸サイトのページ に差し替えます --><a class="btn" href="#">卸サイトで仕入れる</a></div></div></div>';
      save(); show(dlg);
    };
    var drawer = function () {
      var ks = Object.keys(list); dr.setAttribute('aria-label', '相談リスト');
      dr.innerHTML = '<button type="button" class="x" aria-label="閉じる"></button><h2>相談リスト</h2>' + (ks.length ? '<ul>' + ks.map(function (k) { var x = by[k]; return '<li><span' + tint(x) + '>' + pic(k) + '</span><span>' + x.n + '<small>' + G.b[x.b][0] + '　' + x.j + '</small></span><span class="num"><button type="button" data-n="-1" data-k="' + k + '" aria-label="' + x.n + 'を1つ減らす">−</button><b>' + list[k] + '</b><button type="button" data-n="1" data-k="' + k + '" aria-label="' + x.n + 'を1つ増やす">＋</button></span></li>'; }).join('') + '</ul><div class="dr-foot"><a class="btn" href="contact.html">この内容で相談する</a><button type="button" class="btn line" data-copy>JANコードと数をコピー</button></div>' : '<p class="dr-none">まだ商品が入っていません。<br>商品を開いて「相談リストに入れる」を押すと、ここに並びます。</p><div class="dr-foot"><a class="btn" href="products.html">商品一覧を見る</a></div>');
      show(dr);
    };
    d.addEventListener('click', function (e) {
      var t = e.target.closest('[data-item],[data-add],[data-open-list],[data-n][data-k],[data-copy]'); if (!t) return;
      if (t.dataset.item) { if (t.tagName === 'A') { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); } detail(t.dataset.item); }
      else if (t.dataset.add) toggle(t.dataset.add);
      else if (t.dataset.n) { var k = t.dataset.k; list[k] = (list[k] || 0) + +t.dataset.n; if (list[k] < 1) delete list[k]; save(true); drawer(); picked(); }
      else if ('copy' in t.dataset) {
        var tx = Object.keys(list).map(function (k) { return by[k].j + '\t' + by[k].n + '\t' + list[k]; }).join('\n'), done = function () { t.textContent = 'コピーしました'; };
        if (navigator.clipboard) navigator.clipboard.writeText(tx).then(done, function () { t.textContent = 'コピーできませんでした'; }); else t.textContent = 'コピーできませんでした';
      } else drawer();
    });
    var picked = function () { var p = $('.picked'); if (!p) return; var ks = Object.keys(list); p.hidden = !ks.length; $('ul', p).innerHTML = ks.map(function (k) { return '<li><span>' + G.b[by[k].b][0] + '　' + by[k].n + '</span><span>' + list[k] + '</span></li>'; }).join(''); };
    save(); picked();

    /* 4) 商品一覧 ------------------------------------------------ */
    var grid = $('#grid');
    if (grid) {
      var P = new URLSearchParams(location.search), st = { q: P.get('q') || '', b: G.b[P.get('b')] ? P.get('b') : '', z: P.get('z') === '1', s: '', v: P.get('v') === 'table' ? 'table' : 'grid', k: {}, h: 32 }, q = $('#q'), z = $('#z'), hh = $('#hh');
      var is = { usb: function (x) { return /USB/.test(x.f.join('')); }, rem: function (x) { return /リモコン/.test(x.f.join('') + x.n); } };
      var now = []; var vol = function (x) { return x.b === 'ionas' ? 998 : x.xh || 999; };
      var draw = function () {
        var ok2 = hit(st.q), r = now = G.d.filter(function (x) { return (!st.b || x.b === st.b) && !(st.z && x.a) && (!st.k.usb || is.usb(x)) && (!st.k.rem || is.rem(x)) && (st.h >= 32 || (x.xh && x.b !== 'ionas' && x.xh <= st.h * 10)) && ok2(x); });
        if (st.s === 'h') r.sort(function (a, b) { return vol(a) - vol(b); }); if (st.s === 'w') r.sort(function (a, b) { return (+a.w || 9999) - (+b.w || 9999); });
        $('.hits').textContent = r.length + '点'; $('.none').hidden = !!r.length; grid.hidden = st.v !== 'grid'; $('#table').hidden = st.v !== 'table' || !r.length;
        if (st.v === 'grid') grid.innerHTML = r.map(function (x) { return '<li class="item"><a href="item-' + x.id + '.html" data-item="' + x.id + '"><span class="item-pic"' + tint(x) + '>' + pic(x.id, x.n) + '</span><span class="item-b">' + G.b[x.b][0] + '</span><strong>' + x.n + '</strong>' + (x.p ? '<span class="yen">' + x.p + '円<small>（税込）</small></span>' : '') + '<span class="item-s">' + (x.x ? (x.b === 'ionas' ? '10本入りの箱 ' : '外装 ') + x.x : '本体 ' + x.s) + '</span></a></li>'; }).join('');
        else $('#table tbody').innerHTML = r.map(function (x) { return '<tr><td>' + pic(x.id) + '</td><td><button type="button" data-item="' + x.id + '">' + x.n + '</button><small>' + G.b[x.b][0] + '</small></td><td>' + x.j + '</td><td>' + (x.x ? x.x + (x.b === 'ionas' ? '<small>10本入りの箱</small>' : '') : '—') + '</td><td>' + (x.xg ? x.xg + 'g<small>外装こみ</small>' : x.w ? x.w + 'g<small>本体</small>' : '—') + '</td><td>' + (x.a ? '販売不可' : '—') + '</td><td><button type="button" class="add-s" data-add="' + x.id + '"></button></td></tr>'; }).join('');
        save();
      };
      q.value = st.q; z.checked = st.z;
      q.addEventListener('input', function () { st.q = q.value; draw(); }); q.form.addEventListener('submit', function (e) { e.preventDefault(); q.blur(); });
      $$('input[data-k]').forEach(function (c) { c.addEventListener('change', function () { st.k[c.dataset.k] = c.checked; draw(); }); });
      hh.addEventListener('input', function () { st.h = +hh.value; hh.nextElementSibling.textContent = st.h >= 32 ? '指定なし' : st.h + 'cmまで'; draw(); });
      $('[data-csv]').addEventListener('click', function () {
        var q2 = function (v) { return '"' + String(v || '').replace(/"/g, '""') + '"'; }, t = [['ブランド', '商品名', '商品コード', 'JANコード', '外装サイズ', '本体サイズ', '重さ(g)', '外装こみ(g)', '素材・内容', 'Amazon']].concat(now.map(function (x) { return [G.b[x.b][0], x.n, x.c, x.j, x.x, x.s, x.w, x.xg, x.m, x.a ? '販売不可' : '']; })).map(function (r) { return r.map(q2).join(','); }).join('\r\n');
        var a = d.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + t], { type: 'text/csv' })); a.download = 'gala_products.csv'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      });
      z.addEventListener('change', function () { st.z = z.checked; draw(); }); $('#s').addEventListener('change', function () { st.s = this.value; draw(); });
      var on = function (g, k, v) { $$(g).forEach(function (b) { var y = b.dataset[k] === v; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); };
      $$('.chips button').forEach(function (b) { b.addEventListener('click', function () { st.b = b.dataset.b; on('.chips button', 'b', st.b); draw(); }); });
      $$('.view button').forEach(function (b) { b.addEventListener('click', function () { st.v = b.dataset.v; on('.view button', 'v', st.v); draw(); }); });
      on('.chips button', 'b', st.b); on('.view button', 'v', st.v); draw();
    }

    /* 5) 棚割り（数字はすべてmm） -------------------------------- */
    var rack = $('.rack');
    if (rack) {
      var tiers, mini = matchMedia('(max-width:767px)'), W = mini.matches ? 450 : 900, N = mini.matches ? 3 : 2, GAP = 9, now = [], put = -1, at = [];
      var mark = function () { $$('[data-w]').forEach(function (b) { b.classList.toggle('on', +b.dataset.w * 10 === W); }); $$('[data-tier]').forEach(function (b) { b.classList.toggle('on', +b.dataset.n === N); }); };
      var frame = function () { rack.innerHTML = Array(N + 1).join('<div class="tier"></div>'); tiers = $$('.tier', rack); rack.style.maxWidth = W < 900 ? Math.max(W * 1.25, 480) + 'px' : ''; mark(); };
      var lay = function () {
        var mm = (rack.clientWidth) / W; rack.style.setProperty('--mm', mm); var use = tiers.map(function () { return GAP; }), out = []; at = tiers.map(function () { return []; });
        tiers.forEach(function (t) { t.innerHTML = ''; });
        now.forEach(function (id, i) {
          var h = by[id].h, k = -1; for (var j = 0; j < tiers.length; j++) if (use[j] + h[2] + GAP <= W) { k = j; break; }
          if (k < 0) { out.push(i); return; }
          var b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', by[id].n + 'を棚から外す'); b.title = by[id].n; b.style.cssText = 'left:' + use[k] * mm + 'px;width:' + h[2] * mm + 'px;height:' + h[1] * mm + 'px;' + (put === -2 ? 'animation-delay:' + i * 35 + 'ms;animation-fill-mode:both' : i === put ? '' : 'animation:none'); b.innerHTML = '<img src="img/' + h[0] + '.webp" alt="">';
          b.addEventListener('click', function () { now.splice(i, 1); put = -1; $$('.pre .on').forEach(function (x) { x.classList.remove('on'); }); lay(); }); tiers[k].append(b); var tg = d.createElement('span'); tg.className = 'tag'; tg.textContent = by[id].c; tg.style.left = (use[k] + h[2] / 2) * mm + 'px'; tiers[k].append(tg); at[k].push(id); use[k] += h[2] + GAP;
        });
        now = now.filter(function (_, i) { return out.indexOf(i) < 0; });
        tiers.forEach(function (t, j) { var s = d.createElement('span'); s.className = 'ruler'; s.textContent = 'あと ' + Math.max(0, Math.floor((W - use[j]) / 10)) + 'cm'; t.append(s); });
        var c = {}; now.forEach(function (id) { c[id] = 1; });
        $('.room').textContent = (out.length && put >= 0 ? '棚がいっぱいで、入りませんでした。' : '') + '幅' + W / 10 + 'cmの棚に、' + Object.keys(c).length + '種類・' + now.length + '点が並んでいます。'; put = -1;
      };
      var preset = function (b) { now = b.dataset.pre ? b.dataset.pre.split(',').map(Number) : []; put = -2; $$('.pre button').forEach(function (x) { x.classList.toggle('on', x === b); }); lay(); };
      var tray = function (br) { $$('.tray-tab button').forEach(function (x) { x.classList.toggle('on', x.dataset.tray === br); }); $('.tray-list').innerHTML = G.d.filter(function (x) { return x.b === br && x.h; }).map(function (x) { return '<li><button type="button" data-put="' + x.id + '">' + pic(x.h[0]) + '<span>' + x.n + '</span><small>' + (x.h[3] === '箱' ? '幅' : '見本 幅') + (x.h[4] / 10).toFixed(1) + 'cm</small></button></li>'; }).join(''); };
      $$('.pre button').forEach(function (b) { b.addEventListener('click', function () { preset(b); }); }); $$('.tray-tab button').forEach(function (b) { b.addEventListener('click', function () { tray(b.dataset.tray); }); });
      $('.tray-list').addEventListener('click', function (e) { var b = e.target.closest('[data-put]'); if (!b) return; now.push(+b.dataset.put); put = now.length - 1; $$('.pre .on').forEach(function (x) { x.classList.remove('on'); }); lay(); });
      $('[data-shelf-list]').addEventListener('click', function () { now.forEach(function (id) { list[id] = 0; }); now.forEach(function (id) { list[id]++; }); save(true); drawer(); });
      frame(); tray($('.tray-tab .on').dataset.tray); var first = $('.pre .on'); preset(first);
      if (!still && 'IntersectionObserver' in window) { now = []; lay(); new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); if (!now.length) preset(first); } }, { threshold: 0.25 }).observe(rack); }
      mini.addEventListener('change', function () { W = mini.matches ? 450 : 900; N = mini.matches ? 3 : 2; frame(); lay(); });
      $$('[data-w]').forEach(function (b) { b.addEventListener('click', function () { W = b.dataset.w * 10; frame(); lay(); }); }); $$('[data-tier]').forEach(function (b) { b.addEventListener('click', function () { N = +b.dataset.n; var keep = now.slice(); frame(); now = keep; lay(); }); });
      $('[data-plan]').addEventListener('click', function () {
        var k = 180 / W, el = d.createElement('div'); el.className = 'plan'; var all = {}; now.forEach(function (id) { all[id] = (all[id] || 0) + 1; });
        el.innerHTML = '<h1>棚割り表</h1><p class="pl-h"><span>幅' + W / 10 + 'cm・' + N + '段</span><span>' + Object.keys(all).length + '種類・' + now.length + '点</span><span>GALA</span></p>' + at.map(function (r, i) { var x = GAP; return '<div class="pl-t" style="height:' + 300 * k + 'mm"><b>' + (i + 1) + '段目</b>' + r.map(function (id) { var h = by[id].h, o = '<span style="left:' + x * k + 'mm;width:' + h[2] * k + 'mm;height:' + h[1] * k + 'mm"><img src="img/' + h[0] + '.webp" alt=""><i>' + by[id].c + '</i></span>'; x += h[2] + GAP; return o; }).join('') + '</div>'; }).join('') + '<table><tr><th>段</th><th>商品コード</th><th>商品名</th><th>外装サイズ</th><th>JANコード</th><th>数</th></tr>' + at.map(function (r, i) { var c = {}; r.forEach(function (id) { c[id] = (c[id] || 0) + 1; }); return Object.keys(c).map(function (id) { var x = by[id]; return '<tr><td>' + (i + 1) + '</td><td>' + x.c + '</td><td>' + G.b[x.b][0] + '　' + x.n + '</td><td>' + (x.x || '—') + '</td><td>' + ean(x.j) + '</td><td>' + c[id] + '</td></tr>'; }).join(''); }).join('') + '</table><p class="pl-f">寸法は、卸サイトに載っている外装サイズ（mm）です。</p>';
        $$('.plan').forEach(function (o) { o.remove(); }); d.body.append(el); var im = $$('img', el); Promise.all(im.map(function (x) { return x.decode ? x.decode().catch(function () {}) : 0; })).then(function () { window.print(); });
      }); var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(lay, 120); });
    }

    /* 6) 検品 ---------------------------------------------------- */
    var stage = $('.check-stage');
    if (stage) {
      var auto, go = function (n) { stage.dataset.s = n; $$('.check-t button').forEach(function (b) { var y = b.dataset.step === String(n); b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); };
      $$('.check-t button').forEach(function (b) { b.addEventListener('click', function () { clearInterval(auto); go(b.dataset.step); }); }); go(1);
      if (!still && 'IntersectionObserver' in window) new IntersectionObserver(function (e, o) { if (!e[0].isIntersecting) return; o.disconnect(); auto = setInterval(function () { var n = +stage.dataset.s + 1; go(n); if (n >= 5) clearInterval(auto); }, 2600); }, { threshold: 0.5 }).observe(stage);
    }
    /* 商品の列は、つかんで動かせる */
    $$('.lane').forEach(function (l) {
      var s = null; l.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') s = { x: e.clientX, l: l.scrollLeft, m: 0 }; });
      addEventListener('pointermove', function (e) { if (!s) return; s.m = Math.max(s.m, Math.abs(e.clientX - s.x)); if (s.m > 4) { l.classList.add('is-drag'); l.scrollLeft = s.l - (e.clientX - s.x); } });
      addEventListener('pointerup', function () { if (!s) return; var m = s.m; s = null; l.classList.remove('is-drag'); if (m > 4) { l.addEventListener('click', stop, true); setTimeout(function () { l.removeEventListener('click', stop, true); }, 0); } });
      function stop(e) { e.stopPropagation(); e.preventDefault(); } l.addEventListener('dragstart', function (e) { e.preventDefault(); });
    });
    /* お問い合わせ（見本。送信はしない） */
    var form = $('.form'); if (form) form.addEventListener('submit', function (e) { e.preventDefault(); var n = $('.form-note'); n.hidden = false; n.focus(); });

    /* 商品をさがす（どのページからでも） */
    var fd = d.createElement('dialog'); fd.className = 'find-d'; fd.setAttribute('aria-label', '商品をさがす'); fd.innerHTML = '<form class="search" action="products.html"><div><input name="q" type="search" placeholder="商品名・JANコード・商品コード" autocomplete="off" aria-label="商品をさがす"><button type="button" class="x" aria-label="閉じる"></button></div></form><ul></ul>'; d.body.append(fd);
    var fi = $('input', fd), sug = function () { var r = fi.value.trim() ? G.d.filter(hit(fi.value)) : [572, 637, 573, 1106, 1242, 620].map(function (i) { return by[i]; }); $('ul', fd).innerHTML = (fi.value.trim() ? '' : '<li class="fh">よく見られている商品</li>') + (r.length ? r.slice(0, 7).map(function (x) { return '<li><a href="item-' + x.id + '.html"><span' + tint(x) + '>' + pic(x.id) + '</span><b>' + x.n + '<small>' + G.b[x.b][0] + '　' + x.j + '</small></b></a></li>'; }).join('') + (r.length > 7 ? '<li class="fm"><a href="products.html?q=' + encodeURIComponent(fi.value) + '">' + r.length + '点をすべて見る</a></li>' : '') : '<li class="fh">あてはまる商品がありません。言葉を短くしてみてください。</li>'); };
    fi.addEventListener('input', sug); $('.x', fd).addEventListener('click', function () { fd.close(); }); fd.addEventListener('click', function (e) { if (e.target === fd) fd.close(); });
    $$('[data-open-find]').forEach(function (b) { b.addEventListener('click', function () { setMenu(false); fi.value = ''; sug(); fd.showModal(); fi.focus(); }); });
    addEventListener('keydown', function (e) { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !d.querySelector('dialog[open]') && !gateOn()) { e.preventDefault(); $('[data-open-find]').click(); } });
    function gateOn() { return d.body.classList.contains('is-gate'); }
    /* ブランドの一覧（マウスをのせると開く） */
    var mg = $('.mega'), nb = $('.nav a[href$="#brands"]'), mt; if (mg && nb) { var mo = function (v) { clearTimeout(mt); mt = setTimeout(function () { mg.classList.toggle('is-on', v); }, v ? 60 : 220); }; [nb, mg].forEach(function (x) { x.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') mo(true); }); x.addEventListener('pointerleave', function () { mo(false); }); }); nb.addEventListener('focus', function () { mo(true); }); mg.addEventListener('focusout', function (e) { if (!mg.contains(e.relatedTarget)) mo(false); }); addEventListener('scroll', function () { mg.classList.remove('is-on'); }, { passive: true }); }
    /* 明かり */
    var lp = $('.lamp'); if (lp) $('.lamp-b').addEventListener('click', function () { var v = lp.dataset.on !== '1'; lp.dataset.on = v ? '1' : '0'; this.setAttribute('aria-pressed', v); this.setAttribute('aria-label', v ? '明かりを消す' : '明かりをつける'); $('.lamp-h').textContent = v ? 'つきました' : 'さわってみてください'; });
    /* 商品の写真 */
    var gm = $('.gal-m'); if (gm) {
      $$('[data-g]').forEach(function (b) { b.addEventListener('click', function () { $('img', gm).src = 'img/' + b.dataset.g + '.webp'; $$('[data-g]').forEach(function (x) { x.classList.toggle('on', x === b); }); }); });
      gm.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var r = gm.getBoundingClientRect(); gm.style.setProperty('--zx', (e.clientX - r.left) / r.width * 100 + '%'); gm.style.setProperty('--zy', (e.clientY - r.top) / r.height * 100 + '%'); });
      $('[data-jan]').addEventListener('click', function () { var t = this; if (navigator.clipboard) navigator.clipboard.writeText(t.dataset.jan).then(function () { t.textContent = 'コピーしました'; }); });
    }
    /* 送料の計算（税込。16,500円以上で送料と代引き手数料が無料、沖縄・一部離島は55,000円以上） */
    var jp = $('.jp'); if (jp) {
      var amt = $('#amt'), sel = $('[data-pref="東京都"]'), out = function (k) { return $('[data-o="' + k + '"]'); };
      var calc = function () { var a = +amt.value, ok = sel.dataset.pref === '沖縄県', line = ok ? 55000 : 16500, fee = a >= line ? 0 : +sel.dataset.fee, cod = ok ? null : a >= 16500 ? 0 : a >= 11000 ? 440 : 330; amt.nextElementSibling.textContent = yen(a); $('#pref').value = sel.dataset.pref; out('fee').textContent = fee ? yen(fee) : '無料'; out('cod').textContent = cod === null ? '銀行振込だけ' : cod ? yen(cod) : '無料'; $('.gauge i').style.width = Math.min(100, a / line * 100) + '%'; $('.calc-n').textContent = a >= line ? '送料が無料になりました。' : 'あと' + yen(line - a) + 'で、送料が無料になります。'; $('.calc').classList.toggle('is-free', a >= line); $$('[data-pref]').forEach(function (b) { var y = b === sel; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); };
      jp.addEventListener('click', function (e) { var b = e.target.closest('[data-pref]'); if (b) { sel = b; calc(); } }); amt.addEventListener('input', calc); var ps = $('#pref'); ps.addEventListener('change', function () { sel = $('[data-pref="' + ps.value + '"]'); calc(); }); calc();
    }

    /* 7) 見えたときの動き ---------------------------------------- */
    var rv = $$('.rise');
    if (still || !('IntersectionObserver' in window)) rv.forEach(function (x) { x.classList.add('is-in'); });
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); rv.forEach(function (x) { io.observe(x); }); }
  });
})();
