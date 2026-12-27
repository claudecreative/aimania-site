/* GRANI：情報を減らし、写真と余白で見せる版（志田さん 12/27「ごちゃごちゃして見にくい」「安っぽい」「なんか使いにくい」） */
(function(){
if(window.__g2)return;window.__g2=1;
var D=document,B='https://aimania.tech/test/grani-buy/',P='https://aimania.tech/test/grani-lp/p/';
var SALE=Date.now()<Date.parse('2027-01-13T00:00:00+09:00');
var PR=SALE?'2,772':'3,960';
var NOTE='※熱でキューティクルを整えること',FREE='送料無料<small>（北海道・沖縄を除く）</small>';
var ITEM='/view/item/000000000001',CART='/view/cart';
function $(s,r){return (r||D).querySelector(s);}
function $$(s,r){return [].slice.call((r||D).querySelectorAll(s));}
function ev(n,p){try{fbq('trackCustom',n,p);}catch(e){}}

/* ---------- 文字と色（全ページ共通） ---------- */
var css=''+
'.g2,.g2b,.g2c,#gxs{--iv:#F4F1ED;--ink:#2A2730;--sub:#6A6570;--pk:#C9256F;--cta:#E0247D;--ln:rgba(42,39,48,.16);--mj:"Hiragino Mincho ProN","Noto Serif JP","Yu Mincho",serif;--gt:"Hiragino Sans","Noto Sans JP",sans-serif;--en:Inter,"Helvetica Neue",Arial,sans-serif}'+
'.g2 *,.g2b *{box-sizing:border-box;margin:0;padding:0}.g2{background:var(--iv);color:var(--ink);font-family:var(--gt);font-size:15px;line-height:1.95;letter-spacing:.03em;text-align:left;-webkit-font-smoothing:antialiased;overflow:hidden}'+
'.g2 img,.g2 video{display:block;width:100%;height:auto}.g2 a{color:inherit;text-decoration:none}'+
'.g2 h1,.g2 h2,.g2 .q-mj{font-family:var(--mj);font-weight:500;letter-spacing:.05em;line-height:1.5;font-feature-settings:"palt" 1}'+
'.g2 h2{font-size:29px}.g2 sup{font-size:.36em;font-family:var(--gt);vertical-align:super;line-height:0;letter-spacing:0;margin-left:.1em}'+
'.g2 .q-ey{display:flex;align-items:center;gap:12px;font-family:var(--en);font-weight:400;font-size:11px;line-height:1;letter-spacing:.32em;color:var(--pk);margin-bottom:22px}.g2 .q-ey:before{content:"";width:20px;height:1px;background:currentColor}'+
'.g2 .q-nt{font-size:11px;line-height:1.7;letter-spacing:.02em;color:var(--sub)}'+
'.g2 .q-bt,.g2b .q-bt{display:flex;align-items:center;justify-content:center;width:100%;height:64px;border:0;border-radius:3px;background:var(--cta);color:#fff!important;font-family:var(--gt);font-weight:700;font-size:18px;letter-spacing:.12em;text-indent:.12em;cursor:pointer;-webkit-appearance:none;transition:opacity .2s}.g2 .q-bt.q-ln{height:56px;font-weight:500;font-size:16px;background:none;border:1px solid var(--ink);color:var(--ink)!important}.q-bt[aria-busy=true]{opacity:.55;pointer-events:none}'+
'.g2 .q-pr{display:flex;align-items:baseline;gap:8px;font-family:var(--en);font-weight:300;font-size:36px;line-height:1.1;letter-spacing:0}.g2 .q-pr small{font-family:var(--gt);font-size:12px;font-weight:400;letter-spacing:.04em}.g2 .q-pr s{font-size:15px;color:var(--sub);margin-left:4px}'+
'.g2 .q-sale{margin-top:10px;font-size:14px;line-height:1.7;color:var(--pk)}'+
/* 最初の画面 */
'.g2-hd{position:fixed;left:0;right:0;top:0;z-index:90;display:flex;align-items:center;justify-content:space-between;height:60px;padding:0 12px 0 20px;background:#F7F5F2;border-bottom:1px solid rgba(42,39,48,.1)}.g2 .g2-hd a{color:var(--ink)}.g2-hd .q-lg{font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:21px;line-height:1;letter-spacing:.02em}.g2-hd .q-ct{display:flex;align-items:center;justify-content:center;width:44px;height:44px}.g2-hd svg{width:23px;height:23px;display:block}'+
'.g2-hero{position:relative;margin-top:60px;height:calc(100svh - 60px);min-height:500px;max-height:880px;overflow:hidden;background:#8d8b90}.g2-hero .q-sl{position:absolute;inset:0;opacity:0;transition:opacity 1.4s ease}.g2-hero .q-sl.on{opacity:1}.g2-hero .q-sl img{width:100%;height:100%;object-fit:cover}.g2-hero:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(24,22,28,0) 44%,rgba(24,22,28,.62) 100%)}.g2-hero .q-dt{position:absolute;right:12px;top:42%;z-index:2;display:grid;gap:7px}.g2-hero .q-dt i{width:2px;height:20px;background:rgba(255,255,255,.5);transition:background .4s,height .4s}.g2-hero .q-dt i.on{height:34px;background:#fff}'+
'.g2-hero .q-tx{position:absolute;left:26px;right:26px;bottom:calc(80px + 28px + env(safe-area-inset-bottom));z-index:2;color:#fff}.g2-hero h1{font-size:min(11.6vw,54px);line-height:1.36}.g2-hero .q-sb{margin-top:12px;font-size:14px;letter-spacing:.08em}.g2-hero .q-nt{margin-top:10px;color:rgba(255,255,255,.82)}'+
/* ビフォーアフター */
'.g2-ba{padding:84px 26px 78px}.g2-ba .q-ba{position:relative;margin:28px -26px 14px;aspect-ratio:4/5;overflow:hidden;background:#cfcac4;touch-action:pan-y;cursor:ew-resize;-webkit-user-select:none;user-select:none}.g2-ba .q-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}.g2-ba .q-af{-webkit-clip-path:inset(0 0 0 var(--x));clip-path:inset(0 0 0 var(--x))}.g2-ba .q-hl{position:absolute;top:0;bottom:0;left:var(--x);width:1px;background:#fff}.g2-ba .q-hl:after{content:"";position:absolute;left:50%;top:56%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.94) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 46 46%27 fill=%27none%27 stroke=%27%232A2730%27 stroke-width=%271.3%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M18 17l-6 6 6 6M28 17l6 6-6 6%27/%3E%3C/svg%3E") center/46px}.g2-ba .q-lb{position:absolute;left:18px;top:16px;font-size:13px;line-height:1.6;color:var(--ink)}.g2-ba .q-lb b{display:block;font-family:var(--en);font-weight:400;font-size:11px;letter-spacing:.24em}.g2-ba .q-lb.q-r{left:auto;right:18px;text-align:right}.g2-ba .q-lb.q-r b{margin-right:-.24em}'+
/* なぜ、熱で？ */
'.g2-why{background:#0B0A0E;color:#fff;padding:84px 26px 78px}.g2-why .q-ey{color:rgba(255,255,255,.7)}.g2-why .q-ld{margin-top:16px;font-size:15px;color:rgba(255,255,255,.86)}.g2-why figure{position:relative;margin:26px -14px 22px}.g2-why figure:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 8px 4px #0B0A0E;pointer-events:none}.g2-why video{aspect-ratio:1/1;background:#0B0A0E}'+
'.g2-why dl>div{padding:20px 0;border-top:1px solid rgba(255,255,255,.18)}.g2-why dt{display:flex;align-items:center;gap:12px;font-size:16px;font-weight:500;line-height:1.4}.g2-why dt i{flex:none;width:22px;height:22px;border:1px solid #E8559C;border-radius:50%;font:500 11px/20px var(--en);text-align:center;letter-spacing:0}.g2-why dl>div+div dt i{border-color:#FF9A3D}.g2-why dd{margin-top:8px;padding-left:34px;font-size:14px;line-height:1.85;color:rgba(255,255,255,.8)}.g2-why dd span,.g2 .q-nb{display:inline-block}.g2-why .q-nt{color:rgba(255,255,255,.58);margin-top:4px}'+
/* 商品と値段 */
'.g2-item{background:var(--cta)}.g2-item .q-in{padding:44px 26px 50px;color:#fff}.g2-item h2{font-size:25px}.g2-item .q-vol{margin-top:4px;font-size:13px;color:rgba(255,255,255,.86)}.g2-item .q-of{margin-top:24px;padding-top:30px;border-top:1px solid rgba(255,255,255,.4);font-family:var(--en);font-weight:500;font-size:min(19.6vw,92px);line-height:.8;letter-spacing:-.045em;margin-left:-.03em}.g2-item .q-od{margin-top:18px;font-size:15px;font-weight:700;line-height:1.6;letter-spacing:.02em}'+
'.g2-item .q-pr{margin-top:20px;font-size:min(13.4vw,60px);font-weight:500;letter-spacing:-.02em;line-height:1}.g2-item .q-pr small{font-size:14px;font-weight:500}.g2-item .q-pr s{order:-1;margin:0 6px 0 0;font-size:20px;font-weight:400;letter-spacing:0;color:rgba(255,255,255,.82)}.g2 .q-fr{margin-top:12px;font-size:16px;font-weight:700;line-height:1.6;letter-spacing:.02em}.g2 .q-fr small{font-size:12.5px;font-weight:400;margin-left:2px}.g2-item .q-bt{margin-top:26px;height:68px;background:#fff;color:#2A2730!important;font-size:20px}.g2-item .q-ap{margin-top:16px;font-size:14px;font-weight:500;line-height:1.8;text-align:center;color:#fff}'+
/* 使い方 */
'.g2-how{background:#fff}.g2-how .q-in{padding:52px 26px 84px}.g2-how ol{list-style:none;margin-top:26px}.g2-how li{display:flex;align-items:baseline;gap:22px;padding:14px 0;font-size:16px;line-height:1.6}.g2-how li b{flex:none;width:22px;font-family:var(--en);font-weight:200;font-size:34px;line-height:1}.g2-how .q-am{margin-top:16px;padding-top:18px;border-top:1px solid var(--ln);font-size:13px;line-height:1.9;color:var(--sub)}'+
/* 声 */
'.g2-vo{padding:84px 26px 78px}.g2-vo .q-sc{display:flex;align-items:baseline;gap:10px;font-family:var(--en);font-weight:200;font-size:64px;line-height:1;letter-spacing:-.01em}.g2-vo .q-sc small{font-size:17px;font-weight:300}.g2-vo .q-sd{margin-top:12px;font-size:13px;color:var(--sub)}.g2-vo blockquote{margin-top:30px;padding-top:28px;border-top:1px solid var(--ln)}.g2-vo blockquote p{font-family:var(--mj);font-size:18px;line-height:1.95;letter-spacing:.04em}.g2-vo cite{display:block;margin-top:10px;font-style:normal;font-size:12px;color:var(--sub)}.g2-vo .q-nt{margin-top:30px}'+
/* ご購入 */
'.g2-or{background:#fff;padding:84px 26px 78px}.g2-or .q-op{padding:30px 0 32px;border-top:1px solid var(--ln)}.g2-or .q-op:first-of-type{margin-top:30px}.g2-or .q-nm{font-size:16px;font-weight:500;line-height:1.6}.g2-or .q-op .q-pr{margin-top:10px;font-size:32px}.g2-or .q-op.q-mn{margin:26px -8px 34px!important;padding:26px 20px 24px;border:2px solid var(--cta);border-radius:4px}.g2-or .q-mn .q-pr{font-weight:500;font-size:44px;letter-spacing:-.02em}.g2-or .q-mn .q-pr s{letter-spacing:0;font-weight:400}.g2-or .q-op.q-mn .q-ds{color:var(--cta);font-weight:700;font-size:14px}.g2-or .q-fr{margin-top:4px;font-size:14px}.g2-or .q-mn+.q-op{border-top:0;padding-top:0}.g2-or .q-ds{margin-top:10px;font-size:13.5px;line-height:1.8;color:var(--sub)}.g2-or .q-op .q-bt{margin-top:20px}.g2-or .q-ml{padding-top:26px;border-top:1px solid var(--ln);font-size:13px;line-height:2;color:var(--sub)}.g2-or .q-ml a{color:var(--ink);border-bottom:1px solid rgba(42,39,48,.4);padding-bottom:1px}.g2-or .q-ml span{margin:0 10px;color:var(--ln)}'+
/* 質問 */
'.g2-qa{padding:84px 26px 90px}.g2-qa details{border-top:1px solid var(--ln)}.g2-qa details:last-of-type{border-bottom:1px solid var(--ln)}.g2-qa h2{margin-bottom:26px}.g2-qa summary{position:relative;list-style:none;padding:20px 34px 20px 0;font-size:15px;line-height:1.7;cursor:pointer}.g2-qa summary::-webkit-details-marker{display:none}.g2-qa summary:after{content:"";position:absolute;right:4px;top:50%;width:12px;height:1px;background:var(--ink);box-shadow:none}.g2-qa summary:before{content:"";position:absolute;right:9.5px;top:calc(50% - 5.5px);width:1px;height:12px;background:var(--ink);transition:transform .25s}.g2-qa details[open] summary:before{transform:scaleY(0)}.g2-qa details p{padding:0 0 22px;font-size:14px;line-height:1.95;color:var(--sub)}'+
/* 下のバー */
'.g2b{position:fixed;left:0;right:0;bottom:0;z-index:95;background:#FAF8F5;border-top:1px solid rgba(42,39,48,.12);transform:translateY(110%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}.g2b.on{transform:none}.g2b .q-in{display:flex;align-items:center;gap:16px;max-width:1080px;margin:0 auto;padding:11px 12px calc(11px + env(safe-area-inset-bottom)) 20px}.g2b .q-t{flex:1;min-width:0;text-align:left;color:var(--ink);font-family:var(--gt)}.g2b .q-t b{display:block;font-family:var(--en);font-weight:600;font-size:27px;line-height:1.05;letter-spacing:-.01em}.g2b .q-t b small{font-family:var(--gt);font-size:11px;margin-left:5px}.g2b .q-t span{display:block;margin-top:6px;font-size:12.5px;font-weight:700;line-height:1.3;letter-spacing:0;color:var(--cta);white-space:nowrap}.g2b .q-bt{flex:none;width:min(47vw,260px);height:58px;font-size:18px}'+
/* 広い画面 */
'@media (min-width:900px){.g2 h2{font-size:40px}.g2-hd{height:68px;padding:0 4vw}.g2-hero{margin-top:68px;height:calc(100svh - 68px);background:var(--iv)}.g2-hero:after{display:none}.g2-hero .q-ph{position:absolute;left:50%;right:0;top:0;bottom:0;overflow:hidden}.g2-hero .q-tx{left:6.6vw;right:auto;bottom:auto;top:50%;transform:translateY(-58%);color:var(--ink)}.g2-hero h1{font-size:min(5.6vw,88px)}.g2-hero .q-sb{font-size:16px}.g2-hero .q-nt{color:var(--sub)}.g2-ba{padding:130px 0}.g2-ba .q-w{width:min(1080px,86vw);margin:0 auto;display:grid;grid-template-columns:1fr 520px;column-gap:90px;align-content:center}.g2-ba .q-hd{align-self:center}.g2-ba .q-ba{grid-column:2;grid-row:1/span 2;margin:0}.g2-ba .q-nt{align-self:end}'+
'.g2-why,.g2-vo,.g2-or,.g2-qa{padding:130px 0}.g2-why .q-w,.g2-vo .q-w,.g2-or .q-w,.g2-qa .q-w{width:min(1080px,86vw);margin:0 auto}.g2-why .q-w{display:grid;grid-template-columns:1fr 480px;grid-template-rows:auto auto 1fr;column-gap:90px}.g2-why .q-hd{grid-column:1;grid-row:1}.g2-why figure{grid-column:2;grid-row:1/span 3;margin:0}.g2-why dl{grid-column:1;grid-row:2;margin-top:36px}.g2-why .q-nt{grid-column:1;grid-row:3}'+
'.g2-item,.g2-how{display:grid;grid-template-columns:1fr 1fr;align-items:center}.g2-item>img,.g2-how>img{height:min(92vh,860px);object-fit:cover}.g2-item .q-in,.g2-how .q-in{width:min(420px,38vw);margin:0 auto;padding:60px 0}.g2-item h2{font-size:34px}.g2-how>img{order:2}'+
'.g2-vo .q-bq{display:grid;grid-template-columns:repeat(3,1fr);gap:48px}.g2-or .q-ops{display:grid;grid-template-columns:1fr 1fr;gap:64px}.g2-or .q-op:first-of-type{margin-top:0}.g2-or .q-ops{margin-top:40px}.g2b .q-in{padding:14px 24px}}';

function style(t){var s=D.createElement('style');s.textContent=t;D.head.appendChild(s);}
function fonts(){ /* 使う文字だけを読む（iPhoneは最初から入っている明朝を使う） */
 var a=D.createElement('link');a.rel='stylesheet';a.href='https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&display=swap&text='+encodeURIComponent('ABCDEFGHIKLMNOPQRSTUVWXY0123456789¥,.%/ ×&');D.head.appendChild(a);
 if(!/iPhone|iPad|Macintosh/.test(navigator.userAgent)){var b=D.createElement('link');b.rel='stylesheet';b.href='https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@500&display=swap';D.head.appendChild(b);}
}

/* ---------- カートに入れて、カートの画面へ ---------- */
function toCart(btn,sub){
 var keep=btn.textContent;btn.setAttribute('aria-busy','true');btn.textContent='カートへ進みます';
 var has=false;try{has=sessionStorage.g2cart==='1';}catch(e){}
 var back=function(){location.href=ITEM+location.search;};
 setTimeout(function(){btn.removeAttribute('aria-busy');btn.textContent=keep;},9000);
 if(has&&!sub){location.href=CART;return;}
 fetch('/api/cart/',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','Accept':'application/json, text/javascript, */*; q=0.01','X-Requested-With':'XMLHttpRequest'},
  body:JSON.stringify({action:'add',source:'#makeshop-item-cart-entry-url:1',element_index:0,item_code:'000000000001',option_list:[],quantity:1,is_subscription:false,name_print:[],custom_select_list:[]})})
 .then(function(r){return r.json();}).then(function(j){
  if(!j||!j.result)throw 0;
  try{sessionStorage.g2cart='1';}catch(e){}
  try{fbq('track','AddToCart',{currency:'JPY',value:+PR.replace(',',''),content_type:'product',content_ids:['000000000001']});}catch(e){}
  try{if(window.gtag&&j.ga4)gtag('event',j.ga4.event,j.ga4.parameters);}catch(e){}
  setTimeout(function(){location.href=CART;},250);
 }).catch(back);
}

/* ---------- LPと商品ページで同じもの ---------- */
var WHY='<section class="g2-why"><div class="q-w"><div class="q-hd"><p class="q-ey">WHY HEAT</p><h2>なぜ、熱で？</h2><p class="q-ld">ドライヤーの熱が、<br>2つの成分のスイッチだから。</p></div>'+
  '<figure><video muted loop playsinline preload="none" width="720" height="720" aria-label="髪の断面図。熱をあてると、成分Aが内側のすき間を補修し、成分Bが表面をなめらかにするイメージ"></video></figure>'+
  '<dl><div><dt><i>A</i>トステア\u00ae</dt><dd><span>髪の内側へ。</span><span>うねりや広がりをおさえます。</span></dd></div><div><dt><i>B</i>γ-ドコサラクトン</dt><dd><span>髪の表面へ。</span><span>なめらかに整え、ツヤを与えます。</span></dd></div></dl>'+
  '<p class="q-nt">'+NOTE+'<br>図は、髪の断面のイメージ（模式図）です。</p></div></section>';
var HOW='<section class="g2-how"><img src="'+B+'how.jpg" width="1067" height="1334" alt="濡れた髪に手をあてるモデル" loading="lazy"><div class="q-in"><p class="q-ey">HOW TO USE</p><h2>濡れ髪に、<br>これだけ。</h2><ol><li><b>1</b>タオルドライ</li><li><b>2</b>髪全体になじませる</li><li><b>3</b>ドライヤーで乾かす</li></ol><p class="q-am">1回の量は、<span class="q-nb">ミディアムでパール1〜2粒、</span><span class="q-nb">ロングで500円玉ほど。</span></p></div></section>'+
 '<section class="g2-vo"><div class="q-w"><p class="q-ey">VOICE</p><p class="q-sc">5.7<small>/ 7</small></p><p class="q-sd">@cosme クチコミ187件の平均</p><div class="q-bq">'+
  '<blockquote><p><span class="q-nb">乳液のように</span><span class="q-nb">なめらかに伸びて、</span><span class="q-nb">熱を当てると</span><span class="q-nb">まとまりやすい。</span></p><cite>40代・@cosme</cite></blockquote><blockquote><p><span class="q-nb">乾かしたあとの</span><span class="q-nb">収まりがよく、</span><span class="q-nb">雨の日も</span><span class="q-nb">なめらかなまま。</span></p><cite>40代・購入品</cite></blockquote><blockquote><p><span class="q-nb">みずみずしいクリーム。</span><span class="q-nb">ドライヤーのあと、</span><span class="q-nb">しっとり自然なツヤ。</span></p><cite>30代・@cosme</cite></blockquote></div>'+
  '<p class="q-nt">クチコミを要約して掲載しています（原文ではありません）。<span class="q-nb">個人の感想です。</span></p></div></section>';
var ITEMS='<section class="g2-item"><img src="'+B+'item.jpg" width="1068" height="1335" alt="GRANI シルキーモイスト ヘアミルク" loading="lazy"><div class="q-in"><h2>シルキーモイスト<br>ヘアミルク</h2><p class="q-vol">200ml</p>'+
  (SALE?'<p class="q-of">30%OFF</p><p class="q-od">年末年始だけ。1/12（火）23:59まで</p>':'')+'<p class="q-pr">\u00a5'+PR+'<small>税込</small>'+(SALE?'<s>\u00a53,960</s>':'')+'</p><p class="q-fr">'+FREE+'</p><button type="button" class="q-bt" data-g2="item">購入する</button><p class="q-ap">Amazon Payなら、<span class="q-nb">住所もカード番号も入力なし。</span></p></div></section>';
function ORDER(u){return '<section class="g2-or" id="g2-order"><div class="q-w"><p class="q-ey">ORDER</p><h2>ご購入</h2><div class="q-ops"><div class="q-op q-mn"><p class="q-nm">1回だけ</p><p class="q-pr">\u00a5'+PR+'<small>税込</small>'+(SALE?'<s>\u00a53,960</s>':'')+'</p>'+(SALE?'<p class="q-ds">30%OFF　1/12（火）23:59まで</p>':'<p class="q-ds">まずは1本、試したい方に</p>')+'<p class="q-fr">'+FREE+'</p><button type="button" class="q-bt" data-g2="order">購入する</button></div>'+
  '<div class="q-op"><p class="q-nm">定期便</p><p class="q-pr">\u00a53,000<small>税込／回</small></p><p class="q-ds">自動でお届け。毎回24%OFF・送料無料</p><a class="q-bt q-ln" href="'+u+'" data-g2sub>定期便を見る</a></div></div>'+
  '<p class="q-ml">ほかのお店でも買えます<br><a href="https://item.rakuten.co.jp/grani-beauty/grani-hm-001/" target="_blank" rel="noopener">楽天市場</a><span>|</span><a href="https://www.amazon.co.jp/dp/B0HCKTNK8C" target="_blank" rel="noopener">Amazon</a><span>|</span><a href="https://www.qoo10.jp/g/1207680147" target="_blank" rel="noopener">Qoo10</a></p></div></section>';}
var BAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8.5h14l-1 12H6z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>';
var BA='<section class="g2-ba"><div class="q-w"><div class="q-hd"><p class="q-ey">BEFORE / AFTER</p><h2>パサつきから、<br>まとまる髪へ。</h2></div><figure class="q-ba" style="--x:50%"><img src="'+B+'ba1.jpg" alt="ドライヤー前：パサついて広がった髪のイメージ（後ろ姿）" loading="lazy" draggable="false"><img class="q-af" src="'+B+'ba2.jpg" alt="ドライヤー後：まとまったツヤのある髪のイメージ（後ろ姿）" loading="lazy" draggable="false"><span class="q-lb"><b>BEFORE</b>ドライヤー前</span><span class="q-lb q-r"><b>AFTER</b>ドライヤー後</span><span class="q-hl"></span></figure><p class="q-nt">写真はイメージです（生成画像）。<span class="q-nb">仕上がりには個人差があります。</span></p></div></section>';
function wipe(){ /* ビフォーアフター：指で動かせる。見えたら一度だけ、ゆっくり動いて見せる */
 var f=$('.q-ba');if(!f)return;var on=false,hand=false,set=function(v){f.style.setProperty('--x',Math.max(0,Math.min(100,v)).toFixed(2)+'%');},at=function(e){var r=f.getBoundingClientRect();set((e.clientX-r.left)/r.width*100);};
 f.addEventListener('pointerdown',function(e){hand=on=true;at(e);try{f.setPointerCapture(e.pointerId);}catch(x){}});
 f.addEventListener('pointermove',function(e){if(on)at(e);});
 ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){f.addEventListener(n,function(){on=false;});});
 if(!('IntersectionObserver' in window)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
 var K=[[0,50],[1100,90],[3300,10],[4600,50]],io=new IntersectionObserver(function(es){if(es[es.length-1].intersectionRatio<.6)return;io.disconnect();var t0=0;
  requestAnimationFrame(function go(t){if(hand)return;if(!t0)t0=t;var d=t-t0,i=1;while(i<K.length-1&&d>K[i][0])i++;var p=Math.min(1,(d-K[i-1][0])/(K[i][0]-K[i-1][0]));p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;set(K[i-1][1]+(K[i][1]-K[i-1][1])*p);if(d<K[K.length-1][0])requestAnimationFrame(go);});},{threshold:[.6]});
 io.observe(f);
}
function slides(h){ /* 最初の写真が出てから、残りを読む。5秒ごとに、ゆっくり入れかわる */
 var sl=$$('.q-sl',h),dt=$$('.q-dt i',h),n=0,vis=true,first=$('img',sl[0]);
 var go=function(){if(go.d)return;go.d=1;setTimeout(function(){sl.slice(1).forEach(function(x){var i=$('img',x);i.src=i.getAttribute('data-s');});
  setInterval(function(){if(D.hidden||!vis)return;var k=(n+1)%sl.length,i=$('img',sl[k]);if(!i.complete||!i.naturalWidth)return;sl[n].classList.remove('on');dt[n].className='';n=k;sl[n].classList.add('on');dt[n].className='on';},5000);},1200);};
 if(first.complete)go();else{first.addEventListener('load',go);setTimeout(go,5000);}
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[es.length-1].isIntersecting;}).observe(h);
}
function clip(after){ /* 動画：近づいたら読み、半分見えたら流す */
 var v=$('.g2-why video');if(!v)return;v.muted=true;
 var load=function(){if(!v.src){v.poster=B+'why2.webp';v.preload='auto';v.src=B+'why2.mp4';}};
 if(!('IntersectionObserver' in window)){load();return;}
 var pre=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){pre.disconnect();load();}},{rootMargin:'300px 0px'}),go=function(){if(go.d)return;go.d=1;pre.observe(v);};
 if(!after||after.complete)go();else{after.addEventListener('load',go);setTimeout(go,2500);}
 new IntersectionObserver(function(es){if(es[es.length-1].intersectionRatio>=.5){load();var p=v.play();if(p&&p.catch)p.catch(function(){});}else if(v.src&&!v.paused)v.pause();},{threshold:[0,.5]}).observe(v);
}
function bar(btns,html){ /* 下のバー：同じボタンが画面に出ている間は消す */
 var b=D.createElement('div');b.className='g2b';b.innerHTML='<div class="q-in">'+html+'</div>';D.body.appendChild(b);b.classList.add('on');
 if('IntersectionObserver' in window){var seen=[],io=new IntersectionObserver(function(es){es.forEach(function(e){var i=seen.indexOf(e.target);if(e.isIntersecting&&i<0)seen.push(e.target);if(!e.isIntersecting&&i>=0)seen.splice(i,1);});b.classList.toggle('on',!seen.length);},{rootMargin:'0px 0px -30px 0px'});btns.forEach(function(x){io.observe(x);});}
 return b;
}

/* ---------- LP ---------- */
function lp(){
 var old=$('main[data-view="top"]'),base=($('.buy2 a.b2[data-shop="sub"]')||$('.buy2 a.b2')||{}).href||ITEM;
 var sub=base+(base.indexOf('?')<0?'?':'&')+'gp=sub';
 $$('img,video',old).forEach(function(m){m.removeAttribute('autoplay');if(m.getAttribute('src')&&!/h0664/.test(m.src))m.removeAttribute('src');});
 fonts();style(css+'body{background:#F4F1ED!important}#hd,#lpbar,.rail,.prog,#ld,main[data-view]:not(.g2){display:none!important}main.g2{display:block!important}.lpft{background:#2A2730!important;padding:64px 26px 130px!important}.lpft .lgo{background:none!important;color:#fff!important;-webkit-text-fill-color:#fff;font-weight:800!important;font-size:20px!important;margin:0!important}.lpft nav{display:flex;flex-direction:column;align-items:flex-start;gap:12px!important;margin:30px 0!important}.lpft nav button{border:0!important;background:none!important;padding:0!important;font-size:13px!important;font-weight:400!important;color:rgba(255,255,255,.78)!important;border-radius:0!important}.lpft address{font-size:12px!important;line-height:1.9;letter-spacing:.02em}.lpft .lgo,.lpft nav,.lpft address,.lpft .cp{padding-left:0!important}');
 var m=D.createElement('main');m.className='g2';
 m.innerHTML=
 '<header class="g2-hd"><a class="q-lg" href="https://grani-beauty.com/">GRANI</a><a class="q-ct" href="'+CART+'" aria-label="カート">'+BAG+'</a></header>'+
 '<section class="g2-hero"><div class="q-ph">'+[['h0664','68% 20%','長い黒髪を広げたモデル'],['h1093','50% 25%',''],['h1316','50% 30%',''],['h1035','62% 25%','']].map(function(x,i){return '<div class="q-sl'+(i?'':' on')+'"><img '+(i?'data-s':'fetchpriority="high" src')+'="'+P+x[0]+'.jpg" alt="'+x[2]+'" style="object-position:'+x[1]+'"></div>';}).join('')+'<div class="q-dt" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div></div>'+
  '<div class="q-tx"><h1>熱で、<br>髪を補修<sup>※</sup>。</h1><p class="q-sb">乾かす時間が、ケアになる。</p><p class="q-nt">'+NOTE+'</p></div></section>'+
 ITEMS+
 BA+
 WHY+
 HOW+
 ORDER(sub)+
 '<section class="g2-qa"><div class="q-w"><p class="q-ey">Q&amp;A</p><h2>よくある質問</h2><details><summary>ベタつきませんか？</summary><p>軽いミルクなので、手も髪もベタつきにくい使用感です。つけすぎた場合は量を減らしてください。</p></details><details><summary>香りは強いですか？</summary><p>ほのかに香るピュアリネンです。香水とぶつかりにくい控えめな香りです。</p></details><details><summary>アイロンを使う日も使えますか？</summary><p>使えます。乾いた髪に少量をなじませてから、ドライヤーやアイロンで仕上げてください。</p></details></div></section>';
 old.parentNode.insertBefore(m,old);
 bar($$('.g2 .q-bt[data-g2]'),'<p class="q-t"><b>\u00a5'+PR+'<small>税込</small></b><span>'+(SALE?'30%OFF　1/12（火）まで':'GRANI ヘアミルク 200ml')+'</span></p><button type="button" class="q-bt" data-g2="bar">購入する</button>');
 $$('[data-g2]').forEach(function(b){b.addEventListener('click',function(){ev('LPClickToShop',{plan:b.getAttribute('data-g2')});toCart(b);});});
 $$('[data-g2sub]').forEach(function(a){a.addEventListener('click',function(){ev('LPClickToShop',{plan:'sub'});});});
 slides($('.g2-hero'));wipe();clip($('.g2-hero img'));
 $$('.lpft .cp span').forEach(function(s){s.textContent=s.textContent.replace('?? 2026','\u00a9 2026');});
}

/* ---------- 商品ページ ---------- */
function item(){
 var g=$('#gxs'),buy=$('.buy',g),row=$('.ms-row',buy),pt=$('.pt',buy),one=$('a.atb.ms-one',row)||$('a.atb',row),sb=$('a.atb.ms-sub',row);
 fonts();D.body.classList.add('g2i');
 style(css+
 '.gx-ft{background:#2A2730!important}.gx-ft .gx-fl{color:#fff!important;font-weight:800!important;font-size:20px!important;text-align:left!important;letter-spacing:.02em!important}body.g2i{background:#F4F1ED!important}.g2i .gx-hd{background:#F7F5F2!important;border-bottom-color:rgba(42,39,48,.1)!important}.g2i .gx-logo{color:#2A2730!important;font-weight:800!important;font-size:20px!important}.g2i .gx-hd .gx-buy,.g2i .lfx{display:none!important}'+
 '#gxs{background:#F4F1ED!important;color:var(--ink)!important}#gxs .hw,#gxs .ki,#gxs .rv,#gxs .dt,#gxs .lnb{display:none!important}#gxs .buy>*:not(.g2-top):not(.pt):not(.pt-n):not(.ms-row):not(.g2-un){display:none!important}#gxs .gal figcaption{display:none}#gxs .buy{padding:34px 0 64px!important}'+
 '#gxs .g2-top h1{font-family:var(--mj);font-weight:500;font-size:28px;line-height:1.5;letter-spacing:.05em;font-feature-settings:"palt" 1}#gxs .g2-top .q-vl{margin-top:8px;font-size:13px;line-height:1.8;color:var(--sub)}#gxs .g2-top .q-cl{margin-top:22px;font-family:var(--gt);font-size:15px;line-height:1.95;letter-spacing:.03em}#gxs .g2-top .q-cl sup{font-size:.6em;line-height:0;vertical-align:super}#gxs .g2-top .q-nt{margin-top:4px;font-size:11px;color:var(--sub)}'+
 '#gxs .pt{display:block!important;margin:26px 0 0!important;border-top:1px solid var(--ln)}#gxs .pt label{display:block!important;position:relative;border-bottom:1px solid var(--ln);cursor:pointer}#gxs .pt input{position:absolute!important;left:2px;top:27px;width:18px!important;height:18px!important;margin:0!important;opacity:1!important;-webkit-appearance:none!important;appearance:none!important;border:1px solid var(--ink)!important;border-radius:50%!important;background:none!important}#gxs .pt input:checked{background:radial-gradient(circle,var(--ink) 0 4.5px,transparent 5px)!important}#gxs .pt o-w{display:grid;grid-template-columns:1fr auto;gap:4px 12px;align-items:baseline;padding:20px 0 20px 36px}#gxs .pt o-r{grid-column:1/-1;display:flex;justify-content:space-between;align-items:baseline;gap:10px}#gxs .pt o-n{font-size:16px;font-weight:500;line-height:1.5}#gxs .pt o-p{font-family:var(--en);font-weight:600;font-size:26px;line-height:1.3;white-space:nowrap;text-align:right}#gxs .pt o-t{font-family:var(--gt);font-size:11px;margin-left:4px}#gxs .pt o-d{font-size:13px;font-weight:700;line-height:1.6;color:var(--cta)}#gxs .pt o-s{font-family:var(--en);font-size:13px;color:var(--sub);text-decoration:line-through;text-align:right}'+
 '#gxs .pt-n{margin-top:12px!important;font-size:12.5px!important;line-height:1.8;color:var(--sub)}#gxs .ms-row{margin-top:24px!important}#gxs .atb{height:66px!important;border-radius:3px!important;background:var(--cta)!important;font-family:var(--gt)!important;font-weight:700!important;font-size:19px!important;letter-spacing:.1em!important}#gxs .atb:before{display:none!important}'+
 '#gxs .g2-un{margin-top:18px;font-size:13px;line-height:1.9;color:var(--ink)}#gxs .g2-un .q-ap{text-align:center}#gxs .g2-un details{border-bottom:1px solid var(--ln)}#gxs .g2-un details:first-of-type{margin-top:30px;border-top:1px solid var(--ln)}#gxs .g2-un summary{position:relative;list-style:none;padding:18px 30px 18px 0;font-size:14.5px;line-height:1.7;cursor:pointer}#gxs .g2-un summary::-webkit-details-marker{display:none}#gxs .g2-un summary:after{content:"";position:absolute;right:4px;top:50%;width:12px;height:1px;background:var(--ink)}#gxs .g2-un summary:before{content:"";position:absolute;right:9.5px;top:calc(50% - 5.5px);width:1px;height:12px;background:var(--ink);transition:transform .25s}#gxs .g2-un details[open] summary:before{transform:scaleY(0)}#gxs .g2-un .q-bd{padding:0 0 20px;font-size:13.5px;line-height:1.95;color:var(--sub)}#gxs .g2-un .q-bd ol{padding-left:1.4em}#gxs .g2-un .q-bd dl{display:grid;grid-template-columns:auto 1fr;gap:4px 18px}#gxs .g2-un .q-ml{margin-top:24px;color:var(--sub);line-height:2.1}#gxs .g2-un .q-ml a{color:var(--ink);text-decoration:none;border-bottom:1px solid rgba(42,39,48,.4);padding-bottom:1px}#gxs .g2-un .q-ml span{margin:0 10px;color:var(--ln)}'+
 '@media (max-width:899px){#gxs .pd{padding:0!important}#gxs .gal{margin:0!important;gap:0!important;scrollbar-width:none}#gxs .gal::-webkit-scrollbar{display:none}#gxs .gal figure{flex:0 0 100%!important;margin:0!important;aspect-ratio:1/1.08!important}#gxs .buy{padding-left:26px!important;padding-right:26px!important}.g2-dt{display:flex;justify-content:center;gap:8px;padding:14px 0 0}.g2-dt i{width:6px;height:6px;border-radius:50%;background:rgba(42,39,48,.2)}.g2-dt i.on{background:#2A2730}.g2i .gx-ft{padding-bottom:110px!important}}@media (min-width:900px){.g2-dt{display:none}#gxs .g2-top h1{font-size:34px}}');
 var t=D.createElement('div');t.className='g2-top';
 t.innerHTML='<h1>シルキーモイスト<br>ヘアミルク</h1><p class="q-vl">200ml　@cosme 5.7 / 7（187件）</p><p class="q-cl">熱で、髪を補修<sup>※</sup>。<br>ドライヤーの熱が、2つの成分のスイッチです。</p><p class="q-nt">'+NOTE+'</p>';
 buy.insertBefore(t,buy.firstChild);
 $$('label',pt).forEach(function(l){var i=$('input',l),sp=[].slice.call(l.children).filter(function(c){return c!==i;}),n=D.createElement('o-w');
  n.innerHTML=i.value==='sub'?'<o-n>定期便</o-n><o-p>\u00a53,000<o-t>税込／回</o-t></o-p><o-r><o-d>自動でお届け・毎回24%OFF</o-d></o-r>':'<o-n>1回だけ</o-n><o-p>\u00a5'+PR+'<o-t>税込</o-t></o-p>'+(SALE?'<o-r><o-d>30%OFF　1/12（火）23:59まで</o-d><o-s>\u00a53,960</o-s></o-r>':'<o-r><o-d>まずは1本、試したい方に</o-d></o-r>');
  sp.forEach(function(c){c.style.setProperty('display','none','important');});l.appendChild(n);});
 /* くわしい説明は、開いたときだけ出す */
 var pn=$$('.dt .tp',g),q=function(i){return pn[i]?pn[i].innerHTML:'';},u=D.createElement('div');u.className='g2-un';
 u.innerHTML='<p class="q-ap"><b>送料無料</b>（北海道・沖縄を除く）<br>Amazon Payなら、<span class="q-nb" style="display:inline-block">住所もカード番号も入力なし。</span></p>'+
  '<details><summary>成分と香り</summary><div class="q-bd">熱に反応するトステア\u00aeとγ-ドコサラクトン（どちらも毛髪補修成分）に、シルク、コラーゲン、カシミヤケラチン、植物由来オイルを加えました。香りは、ほのかなピュアリネンです。</div></details>'+
  '<details><summary>お届けと返品</summary><div class="q-bd">ご注文受付後、7日以内にお届けします。送料は無料です（1回だけのご購入で、北海道へは1,200円、沖縄へは2,200円かかります）。返品・交換は、初期不良・発送商品間違いの場合に承ります（当店着払い）。くわしくは<a href="/view/contract">特定商取引法に基づく表記</a>をご確認ください。</div></details>'+
  (q(0)?'<details><summary>全成分</summary><div class="q-bd">'+q(0)+'</div></details>':'')+(q(1)?'<details><summary>使用上の注意</summary><div class="q-bd">'+q(1)+'</div></details>':'')+
  '<p class="q-ml"><a href="https://lin.ee/6NXg6k3" target="_blank" rel="noopener">LINEの友だち登録で、10%OFFクーポン</a></p><p class="q-ml" style="margin-top:8px">ほかのお店：<a href="https://item.rakuten.co.jp/grani-beauty/grani-hm-001/" target="_blank" rel="noopener">楽天市場</a><span>|</span><a href="https://www.amazon.co.jp/dp/B0HCKTNK8C" target="_blank" rel="noopener">Amazon</a><span>|</span><a href="https://www.qoo10.jp/g/1207680147" target="_blank" rel="noopener">Qoo10</a></p>';
 row.parentNode.insertBefore(u,row.nextSibling);
 var m=D.createElement('div');m.className='g2';m.innerHTML=WHY+HOW;g.parentNode.insertBefore(m,g.nextSibling);clip();
 /* 写真：1枚ずつ、点で枚数がわかるように */
 var gal=$('.gal',g),fg=$$('figure',gal),dt=D.createElement('div');dt.className='g2-dt';dt.innerHTML=fg.map(function(x,i){return '<i'+(i?'':' class="on"')+'></i>';}).join('');gal.parentNode.insertBefore(dt,gal.nextSibling);
 gal.addEventListener('scroll',function(){var i=Math.round(gal.scrollLeft/gal.clientWidth);$$('i',dt).forEach(function(d,k){d.className=k===i?'on':'';});},{passive:true});
 var isSub=function(){var c=$('input:checked',pt);return !!c&&c.value==='sub';};
 var b=bar([row],'<p class="q-t"><b></b><span></span></p><button type="button" class="q-bt"></button>'),bb=$('b',b),bs=$('span',b),bt=$('button',b);
 var set=function(){var x=isSub();bb.innerHTML=(x?'\u00a53,000<small>税込／回</small>':'\u00a5'+PR+'<small>税込</small>');bs.textContent=x?'定期便　毎回24%OFF':(SALE?'30%OFF　1/12（火）まで':'GRANI ヘアミルク 200ml');bt.textContent=x?'定期便で申し込む':'カートに入れる';bt.style.letterSpacing='.06em';};
 pt.addEventListener('change',set);
 if(/[?&]gp=sub\b/.test(location.search)){var r=$('input[value=sub]',pt);if(r&&!r.checked){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));}}
 set();
 bt.addEventListener('click',function(){(isSub()&&sb?sb:one).click();});
}

/* ---------- カート：合計と支払いが、1画面で見えるように ---------- */
function cart(){
 fonts();D.body.classList.add('g2c');
 style(css+'.gx-ft{background:#2A2730!important}.gx-ft .gx-fl{color:#fff!important;font-weight:800!important;font-size:20px!important;text-align:left!important;letter-spacing:.02em!important}body.g2c{background:#F4F1ED!important}.g2c .gx-hd{background:#F7F5F2!important;border-bottom-color:rgba(42,39,48,.1)!important}.g2c .gx-logo{color:#2A2730!important;font-weight:800!important;font-size:20px!important}.g2c .gx-hd .gx-buy,#makeshop-amazon-button-floating-widget{display:none!important}'+
 '.g2c .cart-title{display:block!important;width:auto!important;margin:28px 0 14px!important;padding:0 4px!important;text-align:left!important;border:0!important}.g2c .cart-title:before,.g2c .cart-title:after,.g2c .section-title-deco:before,.g2c .section-title-deco:after{content:none!important;display:none!important}.g2c .section-title-deco{display:block!important;margin:0!important;padding:0!important;font-family:"Hiragino Mincho ProN","Noto Serif JP",serif!important;font-weight:500!important;font-size:26px!important;line-height:1.5!important;letter-spacing:.05em!important;color:#2A2730!important;text-align:left!important}.g2c .main-contents{padding-top:0!important}'+
 '.g2c .cart-total-price,.g2c .cart-list-price{font-family:Inter,"Helvetica Neue",Arial,sans-serif!important;font-weight:400!important;letter-spacing:0!important}.g2c .cart-list-price *{font-family:inherit!important;font-weight:400!important}.g2c .cart-list-foot{border:0!important;background:none!important;box-shadow:none!important;margin:0!important;padding:18px 4px 22px!important}.g2c .cart-total{margin:0!important;padding:0!important;border:0!important;background:none!important}.g2c .checkout-btn-wrap{margin-top:0!important;padding-top:0!important}.g2c .checkout-btn{height:58px!important;line-height:56px!important;padding:0!important;border-radius:2px!important;font-size:15px!important;font-weight:500!important;letter-spacing:.08em!important}'+
 '.g2c-w{margin:10px 0 18px!important;font-size:12.5px!important;line-height:1.7!important;text-align:center;color:#6A6570}');
 if(!$('.cart-list-item')){try{sessionStorage.removeItem('g2cart');}catch(e){}}
 var n=0;(function mv(){var ap=$('.checkout-btn-wrap [id^="amazonpay-button"]'),go=$('a.checkout-btn');if(!ap||!go){if(++n<30)setTimeout(mv,300);return;}
  var w=ap.parentElement;if(w.contains(go))w=ap;go.parentNode.insertBefore(w,go);
  [['width','100%'],['display','flex'],['flex-direction','column'],['align-items','center']].forEach(function(k){w.style.setProperty(k[0],k[1],'important');});
  [['width','100%'],['max-width','560px'],['height','56px']].forEach(function(k){ap.style.setProperty(k[0],k[1],'important');});
  var t=D.createElement('p');t.className='g2c-w';t.textContent='住所もカード番号も入力なしで買えます。';w.parentNode.insertBefore(t,go);
  go.textContent='そのほかのお支払い方法で進む';[['background','#fff'],['color','#2A2730'],['border','1px solid #2A2730'],['max-width','560px'],['margin-left','auto'],['margin-right','auto']].forEach(function(k){go.style.setProperty(k[0],k[1],'important');});
 })();
}

/* ---------- 公式サイト：骨組みはそのまま、重なっている説明と派手な色をなくす ---------- */
function top(){
 var m=$('main[data-view="top"]'),hx=$('.hx',m);if(!hx)return;
 fonts();D.body.classList.add('g2t');
 ['.gcp','#pin-intro','#pin-ba','#rvw','#shop','#use','#pin-heat','#pin-hz','.sci','.split.rev.pkbg'].forEach(function(x){var e=$(x,m);if(!e)return;$$('img,video',e).forEach(function(i){i.removeAttribute('autoplay');i.removeAttribute('src');i.removeAttribute('srcset');});e.style.setProperty('display','none','important');if(e.id==='shop')e.id='shop-old';});
 style(css+
 'body.g2t{--yel:#EFEAE3;--pink:#C9256F;--bg:#F4F1ED;--grad:linear-gradient(95deg,#C9256F,#C9256F);background:#F4F1ED!important}'+
 '#ld,.g2t .gbar,.g2t .rail,.g2t .prog,.g2t .hx .tick,.g2t .hx .seal,.g2t .hx-fl,.g2t .salon .bigw,.g2t .lnb-bg,.g2t .hcm,.g2t #hd .gift,.g2t #shindan:not(.g2-on),.g2t .hx-sub{display:none!important}'+
 /* 上の帯 */
 '.g2t #hd{background:#F7F5F2!important;box-shadow:0 1px 0 rgba(42,39,48,.1)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.g2t #hd .logo{color:#2A2730!important;background:none!important;-webkit-text-fill-color:#2A2730;font-weight:800!important}.g2t #hd .buy{background:#E0247D!important;border-radius:3px!important}.g2t #hd .lang{border:0!important;background:none!important;box-shadow:none!important;padding:8px 4px!important;font-weight:500!important}.g2t #hd .lang span{font-weight:500!important;color:rgba(42,39,48,.5)!important}.g2t #hd .lang span.on{color:#2A2730!important}.g2t #hd nav a.g2-ct{display:flex!important;align-items:center;justify-content:center;width:44px;height:44px;margin:0 -10px 0 2px!important;padding:0!important;color:#2A2730!important}.g2-ct svg{width:23px;height:23px;display:block}'+
 /* 最初の画面 */
 '.g2t .hx:after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,rgba(24,22,28,0) 44%,rgba(24,22,28,.6) 100%)}.g2t .hx-big{top:auto!important;transform:none!important;text-align:left!important;pointer-events:none}.g2t .hx-big span{display:block!important;background:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font-family:"Hiragino Mincho ProN","Noto Serif JP",serif!important;font-weight:500!important;letter-spacing:.05em!important;line-height:1.36!important;animation:none!important;clip-path:none!important;opacity:1!important;transform:none!important;padding:0!important;margin:0!important}.g2t .hx-big sup{font-size:.36em!important;font-family:"Hiragino Sans","Noto Sans JP",sans-serif;vertical-align:super;top:0!important;letter-spacing:0;margin-left:.1em}'+
 '.g2t .hx-main,.g2t .hx-main *{text-align:left!important}.g2t .hx-main{z-index:2!important;display:block!important;width:auto!important;margin:0!important;padding:0!important}.g2t .hx-main .hx-nt2{margin:0;font-size:11px;line-height:1.7;letter-spacing:.02em;color:rgba(255,255,255,.82)}.g2t .hx-mark{display:inline-flex!important;margin:0 0 12px!important;background:none!important;box-shadow:none!important;padding:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;animation:none!important;opacity:1!important;transform:none!important}.g2t .hcw{flex-direction:row!important;align-items:baseline!important;gap:0!important}.g2t .hcw small:not(.pre){display:none!important}.g2t .hcw .pre,.g2t .hcw b{font-family:"Hiragino Sans","Noto Sans JP",sans-serif!important;font-weight:400!important;font-size:14px!important;line-height:1.8!important;letter-spacing:.06em!important;color:#fff!important;margin:0!important;text-align:left!important}.g2t .hcw b{border-bottom:1px solid rgba(255,255,255,.7)}.g2t .hx-nt{display:none!important}'+
 '.g2-was{margin:0 .6em;font:400 14px Inter,"Helvetica Neue",Arial,sans-serif;opacity:.7}.g2 .q-mo{display:table;margin-top:24px;padding:4px 0;border-bottom:1px solid currentColor;font-size:14px;letter-spacing:.04em;color:var(--ink)}.g2-why .q-mo{color:#fff}'+
 /* Instagram */
 '.g2t .ig{background:#fff!important;padding:84px 0 78px!important;text-align:left!important}.g2t .ig .k,.g2t .salon .k{justify-content:flex-start!important;width:auto!important;max-width:none!important;gap:12px!important;font-family:Inter,"Helvetica Neue",Arial,sans-serif!important;font-weight:400!important;font-size:11px!important;letter-spacing:.32em!important;margin:0 0 20px!important}.g2t .ig .k:after,.g2t .salon .k:after{display:none!important}.g2t .ig .k:before,.g2t .salon .k:before{width:20px!important;height:1px!important}.g2t .ig .at{font-family:Inter,"Helvetica Neue",Arial,sans-serif!important;font-weight:300!important;font-size:32px!important;letter-spacing:0!important;text-align:left!important}.g2t .ig .lead{display:none!important}.g2t .ig-row{margin-top:26px!important;gap:6px!important}.g2t .ig-row div{border-radius:0!important}.g2t .ig .btns{justify-content:flex-start!important;margin-top:26px!important}.g2t .ig .btn{border-radius:3px!important;font-weight:500!important;font-size:15px!important;box-shadow:inset 0 0 0 1px #2A2730!important}'+
 /* LINE */
 '.g2t .lnb{background:#F4F1ED!important;color:#2A2730!important;padding:64px 0!important}.g2t .lnb-in{align-items:center!important;gap:26px!important}.g2t .lnb-k{color:#6A6570!important;font:400 11px/1.6 Inter,"Helvetica Neue",Arial,sans-serif!important;letter-spacing:.2em!important}.g2t .lnb-k i{box-shadow:none!important}.g2t .lnb-h{display:block!important;margin-top:14px!important;font-family:"Hiragino Mincho ProN","Noto Serif JP",serif!important;font-weight:500!important;font-size:22px!important;line-height:1.7!important;letter-spacing:.05em!important;color:#2A2730!important;text-align:left!important}.g2t .lnb-h *{display:inline!important;font:inherit!important;letter-spacing:inherit!important;color:inherit!important;background:none!important;-webkit-text-fill-color:currentColor!important;padding:0!important;margin:0!important}.g2t .lnb-b{background:none!important;border:1px solid #2A2730!important;border-radius:3px!important;box-shadow:none!important;color:#2A2730!important;font-weight:500!important;font-size:15px!important}'+
 /* 中のページ：文字だけそろえる */
 '.g2t main[data-view] h2,.g2t main[data-view] .h2,.g2t main[data-view] .hx2-h,.g2t #shindan .dg-q{font-family:"Hiragino Mincho ProN","Noto Serif JP",serif!important;font-weight:500!important;letter-spacing:.04em!important;line-height:1.55!important}.g2t main[data-view] .hc{font-family:Inter,"Helvetica Neue",Arial,sans-serif!important;font-weight:200!important;letter-spacing:.02em!important;line-height:1.15!important;background:none!important;color:#2A2730!important;-webkit-text-fill-color:#2A2730!important}.g2t main[data-view] .k,.g2t .hx2-k{font-family:Inter,"Helvetica Neue",Arial,sans-serif!important;font-weight:400!important;letter-spacing:.2em!important}.g2t main[data-view] .k:before{height:1px!important;width:20px!important}.g2t main[data-view] .k:after{display:none!important}.g2t main[data-view] .btn{border-radius:3px!important;font-weight:500!important}.g2t main[data-view] .btn:not(.ln):not(.wt){background:#2A2730!important}.g2t main[data-view] .bgword{display:none!important}.g2t main[data-view] .n,.g2t main[data-view] .hwu-n,.g2t main[data-view] .hwu-st li>b,.g2t main[data-view] .tm,.g2t main[data-view] .price b{font-family:Inter,"Helvetica Neue",Arial,sans-serif!important;font-weight:300!important}.g2t main[data-view] h3{font-weight:500!important}'+
 /* プロの方へ・フッター */
 '.g2t .salon{background:#2A2730!important;padding:84px 0!important}.g2t .salon .w{padding-top:0!important}.g2t .salon,.g2t .salon p,.g2t .salon h2,.g2t .salon li,.g2t .salon span{text-align:left!important}.g2t .salon .k{letter-spacing:.12em!important;color:rgba(255,255,255,.75)!important;font-family:"Hiragino Sans","Noto Sans JP",sans-serif!important;font-size:12px!important}.g2t .salon .k:before{background:rgba(255,255,255,.5)!important}.g2t .salon h2{font-family:"Hiragino Mincho ProN","Noto Serif JP",serif!important;font-weight:500!important;font-size:27px!important;line-height:1.6!important;letter-spacing:.05em!important}.g2t .salon h2 em{background:none!important;color:#fff!important;padding:0!important}.g2t .salon .lead,.g2t .salon .tmp,.g2t .salon .perk li span,.g2t .cf p{font-size:14px!important;line-height:1.95!important;color:rgba(255,255,255,.8)!important}.g2t .salon .tmp{border:0!important;padding:0!important;margin:14px 0 26px!important;opacity:1!important}.g2t .salon .tmp a,.g2t .cf a:not(.btn){color:#fff!important}.g2t .salon .perk b{color:rgba(255,255,255,.6)!important;font-family:Inter,"Helvetica Neue",Arial,sans-serif!important;font-weight:300!important}.g2t .salon .perk strong{font-weight:500!important;color:#fff!important}.g2t .cf{background:none!important;border:0!important;border-image:none!important;border-top:1px solid rgba(255,255,255,.2)!important;padding:34px 0 0!important}.g2t .cf h3{display:none!important}.g2t .cf .btn{background:none!important;border:1px solid rgba(255,255,255,.7)!important;border-radius:3px!important;color:#fff!important;font-weight:500!important;font-size:15px!important}.g2t .cf .btn:after{display:none!important}'+
 '.g2t footer{background:#211E26!important;padding:64px 0 130px!important}.g2t footer *{text-align:left!important}.g2t footer .fl{color:#fff!important;font-weight:800!important;font-size:20px!important;letter-spacing:.02em!important;line-height:1!important}.g2t footer .fa{font:400 12px/1.95 "Hiragino Sans","Noto Sans JP",sans-serif!important;color:rgba(255,255,255,.6)!important}.g2t footer .fa a{margin:0!important}'+
 '@media (max-width:899px){.g2t .g2-ct{flex:none}.g2t #hd .buy{display:none!important}.g2t .hx-big{left:26px!important;right:20px!important;bottom:calc(178px + env(safe-area-inset-bottom))!important}.g2t .hx-big span{font-size:min(11.6vw,54px)!important}.g2t .hx-main{left:26px!important;right:26px!important;bottom:calc(106px + env(safe-area-inset-bottom))!important}.g2t .ig .w,.g2t .lnb .w,.g2t .salon .w,.g2t footer .w{padding-left:26px!important;padding-right:26px!important;width:auto!important;max-width:none!important;margin:0!important}.g2t .lnb-b{width:100%!important;justify-content:center!important}}'+
 '@media (min-width:900px){.g2t .hx:after,.g2t .hx-l img{display:none!important}.g2t .hx-l{background:#F4F1ED!important}.g2t .hx-big{left:6.6vw!important;right:auto!important;bottom:auto!important;top:50%!important;transform:translateY(-62%)!important}.g2t .hx-big span{font-size:min(5.6vw,88px)!important;color:#2A2730!important;-webkit-text-fill-color:#2A2730!important}.g2t .hx-main{left:6.6vw!important;right:auto!important;bottom:auto!important;top:calc(50% + min(6.4vw,104px))!important}.g2t .hcw .pre,.g2t .hcw b{color:#2A2730!important;font-size:16px!important}.g2t .hcw b{border-bottom-color:rgba(42,39,48,.5)}.g2t .hx-main .hx-nt2{color:#6A6570}.g2t .salon h2{font-size:38px!important}.g2t .lnb-h{font-size:28px!important}.g2t .ig .at{font-size:44px!important}}');
 /* 最初の言葉を、LPや投稿とそろえる */
 $('.hx-big',hx).innerHTML='<span>熱で、</span><span>髪を補修<sup>※</sup>。</span>';
 var hm=$('.hx-main',hx),nt=D.createElement('p');nt.className='hx-nt2';nt.textContent=NOTE;if(hm)hm.appendChild(nt);
 /* Instagram：正しい名前と、落ち着いた4枚 */
 var at=$('.ig .at',m);if(at)at.textContent='@grani.beauty';
 $$('.ig-row img',m).slice(0,4).forEach(function(i,k){i.src=B+'ig'+(k+1)+'.jpg';});
 /* 中のページの値段も、いまの値段にそろえる */
 if(SALE)$$('main[data-view="hair-milk"] b,main[data-view="hair-milk"] .pr,main[data-view="hair-milk"] p').forEach(function(e){if(e.children.length||!/^\s*[\u00a5\uffe5]3,960\s*$/.test(e.textContent))return;e.textContent='\u00a52,772';var o=D.createElement('s');o.className='g2-was';o.textContent='\u00a53,960';e.parentNode.insertBefore(o,e.nextSibling);});
 var li=$('.hx-l img',hx);if(li&&!matchMedia('(max-width:899px)').matches)li.removeAttribute('src');
 /* カートへの入口 */
 var nv=$('#hd nav');if(nv){var ct=D.createElement('a');ct.className='g2-ct';ct.href=CART;ct.setAttribute('aria-label','カート');ct.innerHTML=BAG;nv.appendChild(ct);}
 var lg=$('#lang');if(lg)lg.addEventListener('click',function(){setTimeout(function(){location.reload();},60);}); /* 英語は今までのページで見せる */
 var u=ITEM+(location.search?location.search+'&':'?')+'gp=sub',d=D.createElement('div');d.className='g2';
 d.innerHTML=ITEMS+WHY.replace('（模式図）です。</p>','（模式図）です。<a class="q-mo" href="#heat-couture">ヒートクチュールとは</a></p>')+HOW.replace('個人の感想です。</span></p>','個人の感想です。</span><a class="q-mo" href="#voice">クチコミをもっと見る</a></p>')+ORDER(u);
 $('.g2-or',d).id='shop';hx.parentNode.insertBefore(d,hx.nextSibling);
 D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#shop"]');if(a){e.preventDefault();e.stopPropagation();$('.g2-or').scrollIntoView({behavior:'smooth'});}},true);
 /* 髪質診断：そこへのリンクから来たときだけ出す */
 var dg=$('#shindan'),dgo=function(){if(!dg)return;var on=location.hash==='#shindan';dg.classList.toggle('g2-on',on);if(on)setTimeout(function(){dg.scrollIntoView();},90);};
 addEventListener('hashchange',dgo);dgo();
 bar($$('.g2 .q-bt[data-g2]'),'<p class="q-t"><b>\u00a5'+PR+'<small>税込</small></b><span>'+(SALE?'30%OFF　1/12（火）まで':'GRANI ヘアミルク 200ml')+'</span></p><button type="button" class="q-bt" data-g2="bar">購入する</button>');
 $$('[data-g2]').forEach(function(b){b.addEventListener('click',function(){ev('SiteClickToShop',{plan:b.getAttribute('data-g2')});toCart(b);});});
 clip($('.hx-sl img',m)||$('.hx img',m));
}

if($('main[data-view="top"]')&&$('#order'))lp();
else if($('main[data-view="top"]')){if(D.documentElement.lang!=='en')top();}
else if($('#gxs')&&$('#gxs .buy a.atb'))item();
else if(/\/view\/cart/.test(location.pathname))cart();
})();
