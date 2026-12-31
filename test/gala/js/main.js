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
      dlg.innerHTML = '<button type="button" class="x" aria-label="閉じる"></button><div class="d-in"' + tint(x) + '><div class="d-pic">' + pic(id, x.n) + '</div><div class="d-t"><img class="d-logo" src="img/logo-' + x.b + '.webp" alt="' + G.b[x.b][0] + '"><h2>' + x.n + '</h2>' + (x.p ? '<p class="yen">' + x.p + '円<small>（税込・個人のお客様向け）</small></p>' : '') + '<ul class="d-f">' + x.f.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul><dl>' + row('JANコード', x.j) + row('商品コード', x.c) + row('本体サイズ', x.s) + row(bath ? '内容量' : '素材', esc(x.m)) + row('本体の重さ', x.w && x.w + 'g') + row(x.b === 'ionas' ? '10本入りの箱' : '外装サイズ', x.x) + row('外装こみの重さ', x.xg && x.xg + 'g') + '</dl>' + (x.a || x.r ? '<p class="d-rule">' + (x.a ? 'Amazonマーケットプレイスでは販売いただけません。' : '') + (x.r ? '値引きは、定価の15%までをお願いしています。' : '') + '</p>' : '') + '<div class="btns"><button type="button" class="btn line" data-add="' + id + '"></button><!-- 本番では、href="#" を この商品の卸サイトのページ に差し替えます --><a class="btn" href="#">卸サイトで仕入れる</a></div></div></div>';
      save(); show(dlg);
    };
    var drawer = function () {
      var ks = Object.keys(list); dr.setAttribute('aria-label', '相談リスト');
      dr.innerHTML = '<button type="button" class="x" aria-label="閉じる"></button><h2>相談リスト</h2>' + (ks.length ? '<ul>' + ks.map(function (k) { var x = by[k]; return '<li><span' + tint(x) + '>' + pic(k) + '</span><span>' + x.n + '<small>' + G.b[x.b][0] + '　' + x.j + '</small></span><span class="num"><button type="button" data-n="-1" data-k="' + k + '" aria-label="' + x.n + 'を1つ減らす">−</button><b>' + list[k] + '</b><button type="button" data-n="1" data-k="' + k + '" aria-label="' + x.n + 'を1つ増やす">＋</button></span></li>'; }).join('') + '</ul><div class="dr-foot"><a class="btn" href="contact.html">この内容で相談する</a><button type="button" class="btn line" data-copy>JANコードと数をコピー</button></div>' : '<p class="dr-none">まだ商品が入っていません。<br>商品を開いて「相談リストに入れる」を押すと、ここに並びます。</p><div class="dr-foot"><a class="btn" href="products.html">商品一覧を見る</a></div>');
      show(dr);
    };
    d.addEventListener('click', function (e) {
      var t = e.target.closest('[data-item],[data-add],[data-open-list],[data-n],[data-copy]'); if (!t) return;
      if (t.dataset.item) detail(t.dataset.item);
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
      var P = new URLSearchParams(location.search), st = { q: P.get('q') || '', b: G.b[P.get('b')] ? P.get('b') : '', z: P.get('z') === '1', s: '', v: 'grid' }, q = $('#q'), z = $('#z');
      var norm = function (s) { return s.normalize('NFKC').toLowerCase().replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 96); }).replace(/[\s・]/g, ''); };
      var keys = {}; G.d.forEach(function (x) { keys[x.id] = norm([x.n, x.e, G.b[x.b].join(''), x.j, x.c, x.m, x.f.join('')].join('')); });
      var vol = function (x) { return x.b === 'ionas' ? 998 : x.xh || 999; };
      var draw = function () {
        var ws = st.q.trim().split(/[\s　]+/).filter(Boolean).map(norm);
        var r = G.d.filter(function (x) { return (!st.b || x.b === st.b) && !(st.z && x.a) && ws.every(function (w) { return keys[x.id].indexOf(w) >= 0; }); });
        if (st.s === 'h') r.sort(function (a, b) { return vol(a) - vol(b); }); if (st.s === 'w') r.sort(function (a, b) { return (+a.w || 9999) - (+b.w || 9999); });
        $('.hits').textContent = r.length + '点'; $('.none').hidden = !!r.length; grid.hidden = st.v !== 'grid'; $('#table').hidden = st.v !== 'table' || !r.length;
        if (st.v === 'grid') grid.innerHTML = r.map(function (x) { return '<li class="item"><button type="button" data-item="' + x.id + '"><span class="item-pic"' + tint(x) + '>' + pic(x.id, x.n) + '</span><span class="item-b">' + G.b[x.b][0] + '</span><strong>' + x.n + '</strong>' + (x.p ? '<span class="yen">' + x.p + '円<small>（税込）</small></span>' : '') + '<span class="item-s">' + (x.x ? (x.b === 'ionas' ? '10本入りの箱 ' : '外装 ') + x.x : '本体 ' + x.s) + '</span></button></li>'; }).join('');
        else $('#table tbody').innerHTML = r.map(function (x) { return '<tr><td>' + pic(x.id) + '</td><td><button type="button" data-item="' + x.id + '">' + x.n + '</button><small>' + G.b[x.b][0] + '</small></td><td>' + x.j + '</td><td>' + (x.x ? x.x + (x.b === 'ionas' ? '<small>10本入りの箱</small>' : '') : '—') + '</td><td>' + (x.xg ? x.xg + 'g<small>外装こみ</small>' : x.w ? x.w + 'g<small>本体</small>' : '—') + '</td><td>' + (x.a ? '販売不可' : '—') + '</td><td><button type="button" class="add-s" data-add="' + x.id + '"></button></td></tr>'; }).join('');
        save();
      };
      q.value = st.q; z.checked = st.z;
      q.addEventListener('input', function () { st.q = q.value; draw(); }); q.form.addEventListener('submit', function (e) { e.preventDefault(); q.blur(); });
      z.addEventListener('change', function () { st.z = z.checked; draw(); }); $('#s').addEventListener('change', function () { st.s = this.value; draw(); });
      var on = function (g, k, v) { $$(g).forEach(function (b) { var y = b.dataset[k] === v; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); };
      $$('.chips button').forEach(function (b) { b.addEventListener('click', function () { st.b = b.dataset.b; on('.chips button', 'b', st.b); draw(); }); });
      $$('.view button').forEach(function (b) { b.addEventListener('click', function () { st.v = b.dataset.v; on('.view button', 'v', st.v); draw(); }); });
      on('.chips button', 'b', st.b); on('.view button', 'v', 'grid'); draw();
    }

    /* 5) 棚割り（数字はすべてmm） -------------------------------- */
    var rack = $('.rack');
    if (rack) {
      var tiers, W, GAP = 9, now = [], put = -1, mini = matchMedia('(max-width:767px)');
      var frame = function () { W = mini.matches ? 450 : 900; var n = mini.matches ? 3 : 2; rack.innerHTML = Array(n + 1).join('<div class="tier"></div>'); tiers = $$('.tier', rack); };
      var lay = function () {
        var mm = (rack.clientWidth) / W; rack.style.setProperty('--mm', mm); var use = tiers.map(function () { return GAP; }), out = [];
        tiers.forEach(function (t) { t.innerHTML = ''; });
        now.forEach(function (id, i) {
          var h = by[id].h, k = -1; for (var j = 0; j < tiers.length; j++) if (use[j] + h[2] + GAP <= W) { k = j; break; }
          if (k < 0) { out.push(i); return; }
          var b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', by[id].n + 'を棚から外す'); b.title = by[id].n; b.style.cssText = 'left:' + use[k] * mm + 'px;width:' + h[2] * mm + 'px;height:' + h[1] * mm + 'px;' + (put === -2 ? 'animation-delay:' + i * 35 + 'ms;animation-fill-mode:both' : i === put ? '' : 'animation:none'); b.innerHTML = '<img src="img/' + h[0] + '.webp" alt="">';
          b.addEventListener('click', function () { now.splice(i, 1); put = -1; $$('.pre .on').forEach(function (x) { x.classList.remove('on'); }); lay(); }); tiers[k].append(b); use[k] += h[2] + GAP;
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
      mini.addEventListener('change', function () { frame(); lay(); }); var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(lay, 120); });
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

    /* 7) 見えたときの動き ---------------------------------------- */
    var rv = $$('.rise');
    if (still || !('IntersectionObserver' in window)) rv.forEach(function (x) { x.classList.add('is-in'); });
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); rv.forEach(function (x) { io.observe(x); }); }
  });
})();
