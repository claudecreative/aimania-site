/* 編集の体験：資料を場面に分け、言葉と見た目を直し、声つきで再生して、動画ファイルに書き出す。
   入れた資料は、この画面の中だけで使う。どこにも送らない。 */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], ED = $('#ed'); if (!ED) return;
  const W = 1280, H = 720, cv = $('#cv'), cx = cv.getContext('2d'), FN = '"RF","R","Hiragino Maru Gothic ProN","Hiragino Sans",sans-serif';
  const S = (h, c, bg = 'kaigi', t = 'r') => ({ h, c, bg, t, pg: null });
  const MI = {
    kenshu: () => [S('個人情報の\n守り方', 'きょうは、個人情報の守り方を学びます。'), S('画面を、人に見せない', 'お名前やご住所は、人に見せないようにします。', 'office', 'n'), S('すぐに相談', '困ったときは、ひとりで決めずに相談しましょう。', 'kon', 'l')],
    eigyo: () => [S('資料が、\nそのまま動画に', 'お手元のPDFを入れるだけで、説明の動画ができます。', 'kon'), S('会議で、そのまま流せます', '読みあげる声と字幕が、資料に合わせて入ります。', 'kaigi', 'n'), S('直すのも\nかんたん', '言葉を書きかえると、動画もすぐに変わります。', 'office', 'l')],
    saiyo: () => [S('入社までの\n流れ', '応募から入社までの流れを、ご案内します。', 'office'), S('会社説明会', 'はじめに、仕事の内容と職場のようすをお話しします。', 'kaigi', 'n'), S('面談', '面談では、やってみたいことを聞かせてください。', 'kaigi')],
    manual: () => [S('機械の\n始め方', 'きょうは、機械を安全に始める手順を確かめます。', 'kojo'), S('扉を閉めて、ボタンを押す', '扉を閉めてから、始めのボタンを押します。', 'kojo', 'n'), S('はなれて見守る', '動いているあいだは、扉に手をふれないでください。', 'kon', 'l')]
  };
  /* 収録したナレーション（文がそのままのときに使う）：文 → [ファイル, 秒] */
  const KO = {"きょうは、個人情報の守り方を学びます。": ["01", 3.0], "お名前やご住所は、人に見せないようにします。": ["02", 3.32], "困ったときは、ひとりで決めずに相談しましょう。": ["03", 3.34], "お手元のPDFを入れるだけで、説明の動画ができます。": ["04", 4.14], "読みあげる声と字幕が、資料に合わせて入ります。": ["05", 3.46], "言葉を書きかえると、動画もすぐに変わります。": ["06", 3.12], "応募から入社までの流れを、ご案内します。": ["07", 2.88], "はじめに、仕事の内容と職場のようすをお話しします。": ["08", 3.8], "面談では、やってみたいことを聞かせてください。": ["09", 2.86], "きょうは、機械を安全に始める手順を確かめます。": ["10", 3.7], "扉を閉めてから、始めのボタンを押します。": ["11", 3.12], "動いているあいだは、扉に手をふれないでください。": ["12", 3.28], "会議室の使い方を説明します。": ["13", 2.36], "予約は、前の日までに入れてください。": ["14", 2.54], "使い終わったら、机といすを元に戻します。": ["15", 3.46], "ここに、読みあげる文を入れます。": ["16", 2.36], "この画面を、ご説明します。": ["17", 1.78]};
  const rokuon = s => KO[s.c.trim()];
  let L = MI.kenshu(), now = 0, at = 0, play = false, raf = 0, last = 0, back = [], rec = false, spoke = -1, talking = false;
  const IM = {}; [['kaigi', 'img/t_kaigi.webp'], ['office', 'img/t_office.webp'], ['kojo', 'img/t_kojo.webp'], ['ko', 'img/t_koushi.webp']].forEach(([k, u]) => { const i = new Image(); i.onload = () => all(); i.src = u; IM[k] = i; });
  /* 実写の背景と、話す講師の映像。講師の映像は上半分が色、下半分が抜き型。近づいてから読む */
  const VD = {}; let GL = null; const load = () => { if (VD.ko) return; ['kaigi', 'office', 'kojo', 'koushi'].forEach(k => { const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.src = `img/t_${k}.mp4`; VD[k === 'koushi' ? 'ko' : k] = v; }); };
  const live = v => v && v.readyState >= 2 && v.videoWidth, roll = s => { load(); Object.entries(VD).forEach(([k, v]) => { const want = k === s.bg || (k === 'ko' && s.t !== 'n'); if (want && k !== 'ko') try { v.currentTime = 0; } catch (e) {} if (want && v.paused) { const p = v.play(); p && p.catch(() => {}); } else if (!want && !v.paused) v.pause(); }); }, still_ = () => Object.values(VD).forEach(v => v.pause());
  const teacher = () => { const v = VD.ko; if (!live(v)) return IM.ko; try {
    if (!GL) { const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight / 2; const g = c.getContext('webgl', { premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!g) return IM.ko; const sh = (t, x) => { const o = g.createShader(t); g.shaderSource(o, x); g.compileShader(o); return o; }, P = g.createProgram(); g.attachShader(P, sh(g.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}')); g.attachShader(P, sh(g.FRAGMENT_SHADER, 'precision mediump float;varying vec2 u;uniform sampler2D t;void main(){float y=clamp(u.y,.002,.998);vec3 c=texture2D(t,vec2(u.x,y*.5)).rgb;float a=smoothstep(.04,.96,texture2D(t,vec2(u.x,y*.5+.5)).r);gl_FragColor=vec4(c*a,a);}')); g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); const l = g.getAttribLocation(P, 'p'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0); g.bindTexture(g.TEXTURE_2D, g.createTexture()); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(a => g.texParameteri(g.TEXTURE_2D, ...a)); GL = { c, g }; }
    const { c, g } = GL; g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, v); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); return c; } catch (e) { return IM.ko; } };
  const SB = document.createElement('canvas'); SB.width = 256; SB.height = 144; const sb = SB.getContext('2d');
  const ok = i => i && (i.width > 0) && (i.complete !== false), dur = s => rokuon(s) ? Math.max(3.2, rokuon(s)[1] + .9) : Math.max(3.2, [...s.c].length / 6.6 + 1.3), sum = n => L.slice(0, n).reduce((a, s) => a + dur(s), 0), ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

  /* 言葉の途中で改行しない */
  const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('ja', { granularity: 'word' }) : null;
  const cut = t => { const a = seg ? [...seg.segment(t)].map(x => x.segment) : [...t], o = []; a.forEach(w => { const p = o[o.length - 1]; if (p !== undefined && (/^[、。，．！？!?）」』】・ー…]/.test(w) || (/^[ぁ-ん]{1,4}$/.test(w) && !/[、。]$/.test(p)) || /[「『（【]$/.test(p))) o[o.length - 1] += w; else o.push(w); }); return o; };
  const lines = (c, t, w) => { const o = []; t.split('\n').forEach(p => { let l = ''; cut(p).forEach(k => { if (l && c.measureText(l + k).width > w) { o.push(l); l = ''; } while (c.measureText(k).width > w) { let n = 1; while (n < k.length && c.measureText(k.slice(0, n + 1)).width <= w) n++; o.push(k.slice(0, n)); k = k.slice(n); } l += k; }); if (l) o.push(l); }); return o; };
  const fit = (c, t, w, max, z0, z1) => { let z = z0, a; do { c.font = `700 ${z}px ${FN}`; a = lines(c, t, w); z -= 4; } while (a.length > max && z >= z1); return [a.slice(0, max), z + 4]; };
  const box = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };

  function draw(c, s, t, still) {
    const D = dur(s), mv = !still && live(VD[s.bg]), b = mv ? VD[s.bg] : IM[s.bg], dk = s.bg === 'kon', a = still ? 1 : ease(t / .7), z = 1 + (still ? 0 : .045 * Math.min(1, t / D));
    c.save(); c.fillStyle = '#1E2A4A'; c.fillRect(0, 0, W, H);
    if (dk) { c.fillStyle = '#2A3963'; c.beginPath(); c.moveTo(W * .62, 0); c.lineTo(W, 0); c.lineTo(W, H); c.lineTo(W * .4, H); c.fill(); c.fillStyle = '#3CC8B4'; c.beginPath(); c.arc(s.t === 'l' ? 150 : W - 150, 210, 118, 0, 7); c.fill(); }
    else if (mv || ok(b)) { let q = b; const fl = s.t !== 'n' || s.pg; if (fl) { sb.drawImage(b, 0, 0, 256, 144); q = SB; } c.imageSmoothingQuality = 'high'; c.save(); c.translate(W / 2, H / 2); const y = mv ? 1.01 : z; c.scale(s.t === 'r' ? -y : y, y); c.drawImage(q, -W / 2, -H / 2, W, H); c.restore(); if (fl) { c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(0, 0, W, H); } }
    // 講師
    if (s.t !== 'n' && ok(IM.ko)) { const kk = still ? IM.ko : teacher(), h = 736, w = h * kk.width / kk.height, bob = 0; c.save(); if (s.t === 'l') { c.translate(W, 0); c.scale(-1, 1); } c.globalAlpha = a; c.drawImage(kk, W - w + 74 + (1 - a) * 90, H - h + 14 + bob, w, h); c.restore(); }
    // 資料と見出し
    const p = s.pg, side = s.t === 'n' ? 0 : s.t === 'r' ? -1 : 1; c.save(); c.globalAlpha = a; c.translate(side * (1 - a) * 60, 0);
    if (p) { const mw = side ? 590 : 980, mh = 500, r = Math.min(mw / p.width, mh / p.height), w = p.width * r, h = p.height * r, x = side < 0 ? 60 + (mw - w) / 2 : side > 0 ? W - 60 - mw + (mw - w) / 2 : (W - w) / 2, y = 44 + (mh - h) / 2; c.shadowColor = 'rgba(20,28,50,.35)'; c.shadowBlur = 34; c.shadowOffsetY = 12; c.fillStyle = '#fff'; c.fillRect(x, y, w, h); c.shadowColor = 'transparent'; c.drawImage(p, x, y, w, h); }
    else if (s.h.trim()) {
      const mw = side ? 520 : 900, [T, q] = fit(c, s.h.trim(), mw - 40, 3, side ? 80 : dk ? 96 : 62, 38), lh = q * 1.32; c.font = `700 ${q}px ${FN}`; const tw = Math.max(...T.map(l => c.measureText(l).width)), bw = tw + 84, bh = T.length * lh + 64, ph = !side && !dk, x = side < 0 || ph ? 58 : side > 0 ? W - 58 - bw : (W - bw) / 2, y = ph ? 560 - bh : 292 - bh / 2;
      if (!dk) { c.fillStyle = 'rgba(255,255,255,.95)'; box(c, x, y, bw, bh, 14); c.fill(); }
      c.fillStyle = '#FF6B6B'; c.fillRect(x + (dk ? 18 : 0), y + (dk ? 32 : 24), 9, bh - (dk ? 64 : 48)); c.fillStyle = dk ? '#fff' : '#1E2A4A'; c.textBaseline = 'middle'; T.forEach((l, i) => c.fillText(l, x + 46, y + 32 + lh * (i + .5) + q * .03));
    }
    c.restore();
    // 字幕：読むはやさに合わせて出る
    const k = s.c.trim(); if (k) { const [T, q] = fit(c, k, 1120, 2, 40, 28), lh = q * 1.42, bh = T.length * lh + 36; c.fillStyle = 'rgba(22,31,57,.93)'; c.fillRect(0, H - bh, W, bh); c.font = `700 ${q}px ${FN}`; c.textBaseline = 'middle'; c.textAlign = 'left'; let n = still ? 1e4 : Math.max(0, t - .25) * (rokuon(s) ? [...k].length / (rokuon(s)[1] - .3) : 9); T.forEach((l, i) => { const x = (W - c.measureText(l).width) / 2, y = H - bh + 18 + lh * (i + .5); const m = Math.min(l.length, Math.floor(n)); c.fillStyle = 'rgba(255,255,255,.42)'; c.fillText(l, x, y); c.fillStyle = '#fff'; c.fillText(l.slice(0, m), x, y); n -= l.length; }); }
    c.restore();
  }

  const mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  const show = still => { draw(cv.getContext('2d'), L[now], at, still); const T = sum(L.length), p = sum(now) + at; $('#sk').value = Math.round(p / T * 1000); $('#tm').textContent = mmss(p) + ' / ' + mmss(T); };
  const thumb = i => { const c = $$('#sc canvas')[i]; if (c) { const q = c.getContext('2d'); q.setTransform(c.width / W, 0, 0, c.height / H, 0, 0); draw(q, L[i], 0, true); } };
  const all = () => { L.forEach((_, i) => thumb(i)); if (!play) show(true); };
  const form = () => { const s = L[now]; if (document.activeElement !== $('#fh')) $('#fh').value = s.h; if (document.activeElement !== $('#fc')) $('#fc').value = s.c; $('#fh').parentElement.hidden = !!s.pg; $('#kn').hidden = !!rokuon(s) || !s.c.trim(); $$('#kbg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === s.bg)); $$('#kt button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === s.t)); $('#mb').disabled = !now; $('#mn_').disabled = now === L.length - 1; $('#rm').disabled = L.length < 2; $('#un').disabled = !back.length; $('#ad').disabled = L.length >= 10; $$('#sc li').forEach((l, i) => { l.classList.toggle('on', i === now); l.firstChild.setAttribute('aria-pressed', i === now); }); };
  const list = () => { $('#sc').replaceChildren(...L.map((s, i) => { const l = document.createElement('li'); l.innerHTML = `<button type="button" aria-label="${i + 1}番目の場面"><canvas width="316" height="178"></canvas><span><b>${i + 1}</b><i></i></span></button>`; l.querySelector('i').textContent = dur(s).toFixed(1) + '秒'; return l; })); form(); all(); };
  const pick = i => { stop();  now = Math.max(0, Math.min(L.length - 1, i)); at = 0; form(); show(true); const l = $$('#sc li')[now], b = $('.tln'); if (l) b.scrollTo({ left: l.offsetLeft - b.clientWidth / 2 + 80, behavior: 'smooth' }); };
  const keep = () => { back.push({ L: L.map(s => ({ ...s })), now }); if (back.length > 40) back.shift(); };
  const set = n => { stop(); L = n; now = 0; at = 0; list(); };

  /* 声：見本の文は収録したナレーション、書きかえた文はお使いの端末の読みあげ */
  const V = window.speechSynthesis; let voice = null; const vs = () => { if (V) voice = V.getVoices().filter(v => /^ja/i.test(v.lang)).sort((a, b) => /kyoko|o-?ren|haruka|nanami|google/i.test(b.name) - /kyoko|o-?ren|haruka|nanami|google/i.test(a.name))[0] || null; }; if (V) { vs(); V.addEventListener && V.addEventListener('voiceschanged', vs); }
  const AU = new Audio(), kurl = f => `koe/${f}.mp3`; AU.preload = 'auto'; AU.onended = AU.onerror = () => { talking = false; };
  const on = () => $('#vo').getAttribute('aria-pressed') === 'true', hush = () => { talking = false; AU.pause(); if (V) V.cancel(); };
  const device = s => { if (!V) return; const u = new SpeechSynthesisUtterance(s.c); u.lang = 'ja-JP'; if (voice) u.voice = voice; u.rate = 1.05; talking = true; u.onend = u.onerror = () => { if (say.u === u) talking = false; }; say.u = u; V.speak(u); };
  const say = s => { hush(); if (!on() || !s.c.trim()) return; const k = rokuon(s); if (!k) return device(s); talking = true; AU.src = kurl(k[0]); AU.currentTime = 0; const p = AU.play(); p && p.catch(() => { talking = false; }); };
  const yomu = () => L.forEach(s => { const k = rokuon(s); if (k) fetch(kurl(k[0])).catch(() => {}); });
  function stop() { play = false; cancelAnimationFrame(raf); hush(); still_(); spoke = -1; ED.classList.remove('play'); $('#pl span').textContent = '再生する'; }
  function tick(t) { if (!play) return; at += Math.min(.1, (t - last) / 1000); last = t; const D = dur(L[now]); if (spoke !== now) { spoke = now; say(L[now]); roll(L[now]); } if (at >= D && (!talking || at > D + 7)) { if (now < L.length - 1) { now++; at = 0; form(); } else { stop(); now = 0; at = 0; form(); show(true); return; } } show(false); raf = requestAnimationFrame(tick); }
  const go = () => { if (rec) return; if (play) { stop(); return; } play = true; ED.classList.add('play'); $('#pl span').textContent = '止める'; last = performance.now(); raf = requestAnimationFrame(tick); };
  $('#pl').onclick = $('#bp').onclick = e => { e.stopPropagation(); go(); };
  $('#vo').onclick = e => { const v = !on(); e.currentTarget.setAttribute('aria-pressed', v); if (!v) hush(); else if (play && at < .6) say(L[now]); };
  $('#sk').oninput = e => { stop(); let p = e.target.value / 1000 * sum(L.length), i = 0; while (i < L.length - 1 && p >= dur(L[i])) p -= dur(L[i++]); now = i; at = p; form(); draw(cx, L[now], at, !VD.ko); $('#tm').textContent = mmss(sum(now) + at) + ' / ' + mmss(sum(L.length)); };
  cv.onclick = e => { const r = cv.getBoundingClientRect(), f = (e.clientY - r.top) / r.height > .8 || L[now].pg ? $('#fc') : $('#fh'); stop(); show(true); f.focus({ preventScroll: innerWidth > 1180 }); f.select(); };

  /* 直す */
  let typing = 0; const edit = (k, v) => { if (!typing) keep(); clearTimeout(typing); typing = setTimeout(() => typing = 0, 900); if (play) stop(); L[now][k] = v; at = 0; $('#kn').hidden = !!rokuon(L[now]) || !L[now].c.trim(); show(true); thumb(now); const i = $$('#sc i')[now]; if (i) i.textContent = dur(L[now]).toFixed(1) + '秒'; $('#un').disabled = false; };
  $('#fh').oninput = e => edit('h', e.target.value); $('#fc').oninput = e => edit('c', e.target.value.replace(/\n/g, ''));
  [['#kbg', 'bg'], ['#kt', 't']].forEach(([q, k]) => $(q).onclick = e => { const b = e.target.closest('button'); if (!b) return; stop(); keep(); L[now][k] = b.dataset.v; at = 0; form(); show(true); thumb(now); });
  const move = (a, b) => { if (b < 0 || b >= L.length || a === b) return; stop(); keep(); L.splice(b, 0, L.splice(a, 1)[0]); now = b; at = 0; list(); };
  $('#mb').onclick = () => move(now, now - 1); $('#mn_').onclick = () => move(now, now + 1);
  $('#rm').onclick = () => { if (L.length < 2) return; stop(); keep(); L.splice(now, 1); now = Math.min(now, L.length - 1); at = 0; list(); };
  $('#ad').onclick = () => { if (L.length >= 10) return; stop(); keep(); L.splice(now + 1, 0, S('新しい場面', 'ここに、読みあげる文を入れます。', L[now].bg, L[now].t)); list(); pick(now + 1); $('#fh').focus({ preventScroll: true }); $('#fh').select(); };
  $('#un').onclick = () => { const b = back.pop(); if (!b) return; stop(); clearTimeout(typing); typing = 0; L = b.L; now = Math.min(b.now, L.length - 1); at = 0; document.activeElement.blur(); list(); };
  // 場面をつまんで並べかえる
  let g = null; $('#sc').addEventListener('pointerdown', e => { const l = e.target.closest('li'); if (l) g = { i: $$('#sc li').indexOf(l), x: e.clientX, l, m: false, touch: e.pointerType === 'touch' }; });
  addEventListener('pointermove', e => { if (!g || g.touch) return; const d = e.clientX - g.x; if (!g.m && Math.abs(d) > 8) { g.m = true; g.l.classList.add('drag'); } if (g.m) { g.l.style.transform = `translateX(${d}px)`; g.to = Math.max(0, Math.min(L.length - 1, g.i + Math.round(d / (g.l.offsetWidth + 12)))); $$('#sc li').forEach((l, i) => { if (l !== g.l) l.style.transform = i > g.i && i <= g.to ? `translateX(-${g.l.offsetWidth + 12}px)` : i < g.i && i >= g.to ? `translateX(${g.l.offsetWidth + 12}px)` : ''; }); } });
  addEventListener('pointerup', () => { if (!g) return; const q = g; g = null; if (q.m) { if (q.to !== q.i) move(q.i, q.to); else list(); } }); addEventListener('pointercancel', () => { if (g && g.m) list(); g = null; });
  $('#sc').onclick = e => { const l = e.target.closest('li'); if (l) pick($$('#sc li').indexOf(l)); };

  /* 資料を入れる */
  const mark = k => $$('.smp button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === k)), busy = t => { $('#busy').hidden = !t; $('#busy').textContent = t || ''; };
  const sample = k => { keep(); set(MI[k]()); mark(k); };
  $('.smp').onclick = e => { const b = e.target.closest('button'); if (b) sample(b.dataset.s); };
  document.addEventListener('click', e => { const a = e.target.closest('[data-try]'); if (a) sample(a.dataset.try); });
  const BG = ['kaigi', 'office', 'kon'], head = t => { const k = t.replace(/[。！？]$/, ''), a = k.split('、'); let h = a.length > 1 && a[0].length <= 4 ? a[1] : a[0]; h = h.replace(/(について|では|には|とは|から|まで|を|は|が|に|で|も|と|の)$/, ''); if (h.length <= 14) return h; let o = ''; for (const w of cut(h)) { if ((o + w).length > 14) break; o += w; } return o.replace(/(を|は|が|に|で|も|と|の)$/, '') || h.slice(0, 12); };
  $('#tx').onclick = () => { stop(); $('#ta').value = '会議室の使い方を説明します。予約は、前の日までに入れてください。使い終わったら、机といすを元に戻します。'; $('#dt_').showModal(); };
  $('#dt_ form').addEventListener('submit', e => { if (e.submitter && e.submitter.value === 'x') return; const a = $('#ta').value.replace(/([。！？])/g, '$1\n').split(/\n+/).map(x => x.trim()).filter(Boolean).slice(0, 10); if (!a.length) return; keep(); set(a.map((x, i) => S(head(x), x.slice(0, 90), BG[i % 3], i % 3 === 2 ? 'l' : 'r'))); mark(''); });
  $('#dt_').addEventListener('click', e => e.target === e.currentTarget && e.currentTarget.close());
  const shot = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return c; };
  async function pdf(f) {
    busy('資料を読みこんでいます'); const P = await import(new URL('pdf/pdf.min.mjs', document.baseURI).href); P.GlobalWorkerOptions.workerSrc = new URL('pdf/pdf.worker.min.mjs', document.baseURI).href;
    const d = await P.getDocument({ data: await f.arrayBuffer(), cMapUrl: new URL('pdf/cmaps/', document.baseURI).href, cMapPacked: true, isEvalSupported: false }).promise, o = [], n = Math.min(8, d.numPages);
    for (let i = 1; i <= n; i++) {
      busy(`${n}ページのうち、${i}ページ目を場面にしています`); const p = await d.getPage(i), v0 = p.getViewport({ scale: 1 }), v = p.getViewport({ scale: Math.min(1400 / v0.width, 1200 / v0.height) }), c = shot(v.width, v.height); await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise;
      const T = (await p.getTextContent()).items.filter(x => x.str && x.str.trim()), rows = []; T.forEach(x => { const y = x.transform[5], z = Math.hypot(x.transform[2], x.transform[3]), r = rows[rows.length - 1]; if (r && Math.abs(r.y - y) < z * .5) r.s += x.str; else rows.push({ y, z, s: x.str }); }); rows.forEach(r => r.s = r.s.replace(/[\u2E80-\u2FDF]/g, k => k.normalize('NFKC')));
      const big = rows.slice().sort((a, b) => b.z - a.z)[0], tt = big ? big.s.replace(/\s+/g, ' ').trim() : '', body = rows.filter(r => r !== big).map(r => r.s.trim()).join(''), st = (body.match(/[^。！？]{8,80}[。！？]/) || [])[0];
      o.push({ ...S(tt.slice(0, 40), (st || (tt ? tt.slice(0, 40) + 'について、ご説明します。' : `${i}ページ目を、ご説明します。`)).trim(), BG[(i - 1) % 3], i % 3 === 0 ? 'l' : 'r'), pg: c });
    }
    return o;
  }
  async function pic(f) { const u = URL.createObjectURL(f), i = new Image(); await new Promise((y, n) => { i.onload = y; i.onerror = n; i.src = u; }); const r = Math.min(1, 1400 / Math.max(i.naturalWidth, i.naturalHeight)), c = shot(i.naturalWidth * r, i.naturalHeight * r); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); return { ...S('', 'この画面を、ご説明します。'), pg: c }; }
  async function put(F) { F = [...F].filter(f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name) || f.type.startsWith('image/')); if (!F.length) { busy('PDFか画像を入れてください'); setTimeout(busy, 2200); return; } stop(); let o = []; try { for (const f of F) o = o.concat(f.type.startsWith('image/') ? [await pic(f)] : await pdf(f)); keep(); set(o.slice(0, 10)); mark(''); busy(); } catch (e) { busy('この資料は開けませんでした。別のPDFか画像でお試しください'); setTimeout(busy, 3400); } }
  $('#tf').onclick = () => $('#fi').click(); $('#fi').onchange = e => { put(e.target.files); e.target.value = ''; };
  let ov = 0; ED.addEventListener('dragenter', e => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) { e.preventDefault(); ov++; ED.classList.add('over'); } }); ED.addEventListener('dragover', e => e.preventDefault()); ED.addEventListener('dragleave', () => { if (ov && !--ov) ED.classList.remove('over'); }); ED.addEventListener('drop', e => { e.preventDefault(); ov = 0; ED.classList.remove('over'); if (e.dataTransfer.files.length) put(e.dataTransfer.files); });

  /* 書き出す */
  const NT = $('#nt').textContent, ty = window.MediaRecorder ? ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1.640028,opus', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)) : null;
  /* 書き出す動画に、収録したナレーションを重ねる（書きかえた文には声が入らない） */
  const koe = async X => { const AC = window.AudioContext || window.webkitAudioContext; if (!AC || !on() || !X.some(rokuon)) return null; const ctx = new AC(); try { await ctx.resume(); const out = ctx.createMediaStreamDestination(), B = await Promise.all(X.map(async s => { const k = rokuon(s); return k ? ctx.decodeAudioData(await (await fetch(kurl(k[0]))).arrayBuffer()) : null; })), z = ctx.createConstantSource(); z.offset.value = 0; z.connect(out); z.start(); return { ctx, out, go: () => { let t = ctx.currentTime + .15; B.forEach((b, i) => { if (b) { const n = ctx.createBufferSource(); n.buffer = b; n.connect(out); n.start(t); } t += dur(X[i]); }); } }; } catch (e) { ctx.close(); return null; } };
  $('#wr').onclick = async () => {
    if (rec) return; if (!ty || !cv.captureStream) { $('#nt').textContent = 'お使いのブラウザでは書き出せません。ほかのブラウザでお試しください。'; return; }
    stop(); rec = true; $('.e3_').classList.add('go'); const c = shot(W, H), q = c.getContext('2d'); draw(q, L[0], 0); let p0 = 0; const st = c.captureStream(30), X = L.map(s => ({ ...s })), kx = await koe(X); if (kx) kx.out.stream.getAudioTracks().forEach(t => st.addTrack(t)); const m = new MediaRecorder(st, { mimeType: ty, videoBitsPerSecond: 5e6 }), B = []; m.ondataavailable = e => e.data.size && B.push(e.data); const end = new Promise(r => m.onstop = r), T = sum(L.length); m.start(500); const t0 = performance.now(); if (kx) kx.go();
    await new Promise(r => { const id = setInterval(() => { let p = (performance.now() - t0) / 1000, i = 0; if (p >= T) { clearInterval(id); r(); return; } $('#nt').textContent = `書き出しています　${Math.floor(p / T * 100)}％`; while (i < X.length - 1 && p >= dur(X[i])) p -= dur(X[i++]); if (now !== i || !p0) { p0 = 1; now = i; roll(X[i]); form(); } draw(q, X[i], p); draw(cx, X[i], p); }, 1000 / 30); });
    m.stop(); await end; if (kx) kx.ctx.close(); still_(); now = 0; at = 0; form(); show(true); const u = URL.createObjectURL(new Blob(B, { type: ty.split(';')[0] })), a = document.createElement('a'); a.href = u; a.download = 'イロハナビ体験.' + (ty.includes('mp4') ? 'mp4' : 'webm'); a.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4);
    rec = false; $('.e3_').classList.remove('go'); $('#nt').textContent = '動画を保存しました。ダウンロードをご確認ください。'; setTimeout(() => $('#nt').textContent = NT, 7000);
  };
  document.addEventListener('visibilitychange', () => document.hidden && play && (stop(), show(true)));
  list(); // 書体は、体験の近くまで来てから読む
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); load(); yomu(); document.fonts && document.fonts.load(`700 40px RF`, 'あ').then(all).catch(() => {}); } }, { rootMargin: '1200px' }).observe(ED);
})();
