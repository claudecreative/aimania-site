/* GRANI: Amazon Pay を主役に、公式の通常購入をサブに、モール3店を目立たせる。動きは控えめ。 */
(function(){
if(window.__gpay)return;window.__gpay=1;
var D=document;
/* ブラウザの「黒くする」拡張機能（Dark Reader）に、このサイトの色は変えないでと伝える（志田さん 12/27） */
try{var lk=D.createElement('meta');lk.name='darkreader-lock';D.head.appendChild(lk);}catch(e){}
/* 12/27：新しい見た目（志田さんOK）。LP・商品ページ・カートは全員に。公式サイトは、志田さんのOKが出るまで、下の確認用だけ。
   ?v=1 を付けて開くと、そのタブだけ前の見た目に戻る。
   公式サイトは、?v=2（?v=3）で「細かいところだけ直した版」（tone）、?v=4 で全面リニューアル案（提案用・公開しない）。 */
var GV='';try{var gq=/[?&]v=([1234])\b/.exec(location.search);if(gq)sessionStorage.gv=gq[1];GV=sessionStorage.gv||'';}catch(e){}
var TOP=!!D.querySelector('main[data-view="top"]')&&!D.getElementById('order');
/* 公式サイト：GIFT を消す（志田さん 12/27） */
if(TOP){var gs=D.createElement('style');gs.textContent='#hd .gift,.dg-cta a.btn.ln:nth-of-type(3){display:none!important}';D.head.appendChild(gs);}
if(GV!=='1'&&(D.getElementById('order')||D.getElementById('gxs')||/\/view\/cart/.test(location.pathname)||(TOP&&GV==='4'&&D.documentElement.lang!=='en'))){
 try{g2();}catch(e){try{sessionStorage.gv='1';location.reload();}catch(x){}}
 return;
}
/* 12/27：LPを早く見せる。
   ・黒い読み込み画面を出さない
   ・最初の写真を先に読み込む。ほかの写真は、近くまでスクロールしたら読み込む
   ・隠してある部分（<div hidden>）の動画と写真は読み込まない */
(function(){try{
 var ld=D.getElementById('ld');if(ld)ld.style.setProperty('display','none','important');
 if(!D.getElementById('order'))return;
 var q=function(s,r){return [].slice.call((r||D).querySelectorAll(s));};
 q('div[hidden] video').forEach(function(v){v.removeAttribute('autoplay');v.preload='none';v.removeAttribute('src');v.removeAttribute('poster');try{v.load();}catch(e){}});
 if(!('IntersectionObserver' in window))return;
 var top=D.querySelector('#pin-story .st-ph img'),held=[];
 q('img').forEach(function(i){if(i===top||i.complete||!i.getAttribute('src'))return;i._s=i.getAttribute('src');i.removeAttribute('src');held.push(i);});
 var back=function(i){if(i._s){var u=i._s;i._s=null;i.src=u;}};
 var go=function(){if(go.d)return;go.d=1;
  q('#pin-story .st-ph img').forEach(back);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){back(e.target);io.unobserve(e.target);}});},{rootMargin:'1200px 0px 1200px 0px'});
  held.forEach(function(i){if(i._s&&!i.closest('div[hidden]'))io.observe(i);});
 };
 if(!top||top.complete)go();else{top.addEventListener('load',go);top.addEventListener('error',go);setTimeout(go,2500);}
}catch(e){q0();}
function q0(){[].forEach.call(D.querySelectorAll('img'),function(i){if(i._s){i.src=i._s;i._s=null;}});}
})();
var SP=matchMedia('(max-width:899px)').matches;
var TUBE='https://aimania.tech/test/grani-buy/tube.webp';
var MALL=[
 {k:'rk',n:'楽天市場',s:'GRANI 楽天市場店',u:'https://item.rakuten.co.jp/grani-beauty/grani-hm-001/'},
 {k:'az',n:'Amazon',s:'GRANI 公式ストア',u:'https://www.amazon.co.jp/dp/B0HCKTNK8C'},
 {k:'qo',n:'Qoo10',s:'GRANI 公式 Qoo10店',u:'https://www.qoo10.jp/g/1207680147'}
];
var css=''+
/* 動きを止める（見やすさ優先） */
'.gsp{animation:none!important;background:#FF2D8F!important}'+
'.gsp-in:after,.gcp:after,.gbar.cp a:after,#lpbar.gcpb a:after,.gxm .cta a:after{display:none!important}'+
'.gbar.cp,#lpbar.gcpb .in,.gb-lim,.gbar.cp a,#lpbar.gcpb a{animation:none!important}'+
'.gbar.cp,#lpbar.gcpb .in{box-shadow:0 0 0 2px #FF2D8F,0 10px 28px rgba(0,0,0,.25)!important}'+
'@media (max-width:899px){h1.hx-big .b2{padding-left:0!important;left:0!important;margin-left:0!important}}'+
'.rv{opacity:1!important;transform:none!important;transition:none!important}'+
'.gxm i.sp{display:none!important}.gs-card:hover{transform:none!important}'+
'.gsp-d,.gcp-t small{font-size:13px!important}.gbar p{font-size:12px!important}'+
'.gap{background:#FFF4C2;color:#17161A;border-top:1px solid #F2D45C;border-bottom:1px solid #F2D45C}'+
'.gap-in{max-width:1080px;margin:0 auto;padding:18px clamp(16px,4vw,40px);display:flex;align-items:center;gap:14px 22px;flex-wrap:wrap}'+
'.gap .pl{flex:none;font-family:Arial,Helvetica,sans-serif;font-weight:800;font-size:15px;background:#FFD814;border:1px solid #E5B800;border-radius:8px;padding:6px 12px}'+
'.gap h3{margin:0;font-weight:900;font-size:clamp(17px,2.1vw,21px);line-height:1.45}'+
'.gap ul{list-style:none;display:flex;flex-wrap:wrap;gap:6px 8px;margin:0;padding:0}'+
'.gap li{font-size:13px;font-weight:700;background:#fff;border-radius:99px;padding:5px 12px;border:1px solid #EAD27A}'+
'.gap li:before{content:"\\2713";margin-right:6px;color:#1A7F37;font-weight:900}'+
'.gap a{margin-left:auto;flex:none;display:inline-flex;align-items:center;height:44px;padding:0 20px;border-radius:99px;background:#17161A;color:#fff!important;font-weight:900;font-size:14px;text-decoration:none!important}'+
'.gap.in-pd{border:1px solid #F2D45C!important;border-radius:14px!important;margin:0 0 16px!important;padding:0!important}.gap.in-pd .gap-in{display:flex!important;flex-wrap:wrap!important;align-items:center!important;padding:14px 16px!important;gap:8px 12px!important}.gap.in-pd h3{font-size:16px!important;margin:0!important}'+
'.gap .pl{padding:6px 12px!important;border-radius:8px!important;margin:0!important;display:inline-block!important;background:#FFD814!important;box-shadow:none!important;border:1px solid #E5B800!important;color:#0F1111!important;background-image:none!important}.gap ul{display:flex!important;flex-wrap:wrap!important;gap:6px 8px!important;margin:6px 0 0!important;padding:0!important}.gap li{padding:5px 12px!important;border-radius:99px!important;margin:0!important}'+
'@media (max-width:720px){.gap-in{padding:16px 18px}.gap a{margin-left:0;width:100%;justify-content:center}}'+
'.gb-ap{display:inline-block;font-family:Arial,Helvetica,sans-serif;font-weight:800;font-size:11px;color:#0F1111;background:#FFD814;border-radius:4px;padding:1px 6px;margin-left:6px;vertical-align:2px}'+
/* Amazon Pay ボタン（カード内） */
'.gp-in{background:#FFD814!important;color:#0F1111!important;border:1px solid #F2C200!important;box-shadow:none!important}'+
'.gp-in .ap,.gp-btn .ap{font-family:Arial,Helvetica,sans-serif;font-weight:800;color:#0F1111;font-size:1.05em;letter-spacing:0;margin-right:6px}'+
'.gp-box{margin-top:12px;text-align:center}'+
'.gp-btn{display:flex!important;align-items:center;justify-content:center;gap:10px;height:56px;border-radius:12px;background:#FFD814;color:#0F1111!important;font-weight:900;font-size:16px;text-decoration:none!important;border:1px solid #F2C200;margin-top:14px;letter-spacing:.02em}'+
'.gp-btn:hover{background:#F7CA00}'+
'.gp-btn .ap{font-family:Arial,Helvetica,sans-serif;font-weight:700;font-size:17px;letter-spacing:0}'+
'.gp-btn .ar{font-weight:700}'+
'.gp-sub{display:inline-block!important;margin-top:8px;padding:8px 4px;text-align:center;font-size:14px;font-weight:700;color:#17161A!important;text-decoration:underline!important;text-underline-offset:3px}'+
'.gp-why{margin:8px 0 0;font-size:12.5px;line-height:1.6;color:#5E5B66;text-align:center}'+
/* Amazon Pay 案内（商品ページ） */
'.gp-note{display:flex;align-items:flex-start;gap:12px;margin:14px 0 0;padding:14px 16px;border-radius:12px;background:#FFF8D6;border:1px solid #F2D45C;color:#17161A;font-size:14px;line-height:1.6}'+
'.gp-note b{display:block;font-size:15px}.gp-note .tg{flex:none;font-family:Arial,Helvetica,sans-serif;font-weight:700;font-size:13px;background:#FFD814;border-radius:6px;padding:3px 8px;margin-top:2px}'+
/* モール */
'.gm{margin-top:28px}.gm-h{margin:0;font-weight:900;font-size:clamp(18px,2.2vw,22px);line-height:1.4}'+
'.gm-d{margin:6px 0 0;font-size:13px;color:inherit;opacity:.75}'+
'.gm-l{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}'+
'.gm-l a{display:flex;flex-direction:column;justify-content:center;min-height:76px;padding:14px 18px;border-radius:14px;background:#fff;color:#17161A!important;text-decoration:none!important;border:1px solid #E4E2E8;position:relative}'+
'.gm-l a:hover{border-color:#17161A}'+
'.gm-l a b{font-size:18px;font-weight:900;line-height:1.2}'+
'.gm-l a span{font-size:12.5px;color:#5E5B66;margin-top:3px}'+
'.gm-l a:after{content:"\\2192";position:absolute;right:16px;top:50%;transform:translateY(-50%);font-weight:700;font-size:18px}'+
'.gm-l a.rk b{color:#BF0000}.gm-l a.az b{color:#0F1111}.gm-l a.qo b{color:#E5326C}'+
'.gm-n{margin:10px 0 0;font-size:12px;opacity:.7}'+
'@media (max-width:720px){.gm-l{grid-template-columns:1fr}.gm-l a{min-height:64px}}'+
'.gp-note{margin:14px 0 0!important;padding:14px 16px!important}.gp-note>span{display:block!important;margin:0!important}.gp-note .tg{padding:3px 8px!important;margin:2px 0 0!important}'+
'.gm.gmpd{margin:22px 0 6px!important}.gm.gmpd .gm-l{grid-template-columns:1fr!important;gap:8px!important}.gm.gmpd .gm-l a{min-height:58px!important;padding:12px 44px 12px 16px!important;flex-direction:row!important;align-items:baseline!important;justify-content:flex-start!important;gap:12px}.gm.gmpd .gm-l a span{margin:0!important}.gm.gmpd .gm-h{font-size:17px!important}'+
'.gm.dk .gm-l a{border-color:transparent}.gs .gm-h,.gs .gm-d,.gs .gm-n{color:#fff}'+
/* 12/27：スマホで右にはみ出していた所（30%OFFの枠と、商品ページ全体） */
'@media (max-width:899px){#gxs{overflow-x:hidden;overflow-x:clip}#gxs .pd{grid-template-columns:minmax(0,1fr)!important}#gxs .ki-g{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;margin-left:0!important;margin-right:0!important;padding:0!important;overflow:visible!important}#gxs .ki-g>div{padding:20px 16px!important;min-width:0}.gsp.sm .gsp-in{grid-template-columns:minmax(0,1fr)!important}.gsp.sm .gsp-d span,.gsp.sm .gsp-t span{white-space:normal!important}.gsp.sm .gsp-off{font-size:58px!important}'+
/* 12/27：LPの下のバーに、商品を出す */
'#pin-story .st-prod .ps{display:none!important}#lpbar.gk{padding:0 10px calc(10px + env(safe-area-inset-bottom))}#lpbar.gk .in{position:relative;border-radius:26px!important;padding:10px 10px 10px 72px!important;gap:10px!important;width:100%}'+
'#lpbar.gk .gk-t{position:absolute;left:16px;bottom:8px;height:104px;width:auto;filter:drop-shadow(0 6px 12px rgba(0,0,0,.45));pointer-events:none;opacity:0;transition:opacity .25s}body.jk-bar #lpbar.gk .gk-t{opacity:1}'+
'#lpbar.gk .gb-o{display:none!important}#lpbar.gk .p{flex:1;min-width:0;margin:0!important}'+
'#lpbar.gk .gk-n{display:block;font-family:"Noto Sans JP",sans-serif;font-size:13px;font-weight:700;line-height:1.35;color:#fff;letter-spacing:0;white-space:nowrap}'+
'#lpbar.gk .gk-p{display:flex;align-items:baseline;gap:6px;margin-top:3px;font-family:Montserrat,Arial,sans-serif;font-weight:900;font-size:25px;line-height:1;color:#E8FF2E;letter-spacing:-.02em;white-space:nowrap}'+
'#lpbar.gk .gk-p s{font-size:13px;font-weight:700;color:rgba(255,255,255,.55);letter-spacing:0}#lpbar.gk .gk-p small{display:inline;font-family:"Noto Sans JP",sans-serif;font-size:11px;font-weight:500;color:rgba(255,255,255,.8);letter-spacing:0}'+
'#lpbar.gk .gk-l{display:block;margin-top:5px;font-family:"Noto Sans JP",sans-serif;font-size:12px;font-weight:700;line-height:1.3;color:#E8FF2E;letter-spacing:0;white-space:nowrap}'+
'#lpbar.gk a{flex:none!important;width:112px;height:62px!important;padding:0!important;border-radius:18px!important;font-size:17px!important;letter-spacing:.02em}'+
'}@media (max-width:384px){#lpbar.gk .in{padding-left:64px!important;gap:8px!important}#lpbar.gk .gk-t{left:12px;height:98px}#lpbar.gk .gk-p{font-size:22px;gap:4px}#lpbar.gk .gk-p s{font-size:11px}#lpbar.gk .gk-p small{font-size:10px}#lpbar.gk a{width:102px;font-size:16px!important}}'+
/* 12/27：30%OFFの帯に商品を出す（スマホ） */
'@media (max-width:899px){section.gcp.gk2 .gcp-in{display:grid!important;grid-template-columns:104px minmax(0,1fr);gap:0 18px;align-items:center;padding:26px 20px 24px!important}'+
'section.gcp.gk2 .gk-t{grid-row:2/span 5;grid-column:1;width:104px;height:auto;filter:drop-shadow(0 14px 22px rgba(0,0,0,.5))}'+
'section.gcp.gk2 .gcp-in>*:not(.gk-t):not(a):not(.gk-h):not(.gk-f){grid-column:2}'+
/* 12/27：「熱で、髪を補修」を前に出す */
'section.gcp.gk2 .gk-h{grid-column:1/-1;grid-row:1;margin:0 0 22px}section.gcp.gk2 .gk-h i{display:block;font-style:normal;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:11px;line-height:1.2;letter-spacing:.3em;color:#E8FF2E}'+
'section.gcp.gk2 .gk-h b{display:block;margin-top:10px;font-family:"Noto Sans JP",sans-serif;font-weight:900;font-size:min(11.4vw,50px);line-height:1.12;letter-spacing:-.02em;font-feature-settings:"palt" 1;white-space:nowrap;color:#fff}'+
'section.gcp.gk2 .gk-h em{font-style:normal;background:linear-gradient(95deg,#FF7A00,#FF3D5A 48%,#FF2D8F);-webkit-background-clip:text;background-clip:text;color:transparent}section.gcp.gk2 .gk-h sup{font-size:.34em;font-weight:500;vertical-align:super;line-height:0;margin:0 0 0 .12em}'+
'section.gcp.gk2 .gk-h span{display:block;margin-top:10px;font-size:14px;font-weight:700;line-height:1.6;color:rgba(255,255,255,.86)}'+
'section.gcp.gk2 .gk-f{grid-column:1/-1;margin:12px 0 0;font-size:11px;font-weight:400;line-height:1.5;color:rgba(255,255,255,.72);text-align:center}'+
'#lpbar.gk .gk-n sup{font-size:.62em;font-weight:500;vertical-align:.35em;line-height:0;margin:0 .05em}'+
'#pin-story .gk-c{display:none;position:absolute;left:84px;bottom:calc(98px + env(safe-area-inset-bottom));z-index:5;margin:0;font-size:10.5px;line-height:1.3;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.55)}body.jk-bar #pin-story .gk-c{display:block}'+
'section.gcp.gk2 .gcp-k{font-size:11px;letter-spacing:.18em;white-space:nowrap}section.gcp.gk2 .gcp-o{font-size:36px;margin-top:4px}'+
'section.gcp.gk2 .gk-n{display:block;margin-top:8px;font-size:16px;font-weight:900;line-height:1.45;color:#fff}'+
'section.gcp.gk2 .gcp-t{display:none}section.gcp.gk2 .gcp-p{margin-top:8px;font-size:32px;line-height:1.1;letter-spacing:-.02em}section.gcp.gk2 .gcp-p s{font-size:15px;letter-spacing:0}section.gcp.gk2 .gcp-p small{font-family:"Noto Sans JP",sans-serif;font-size:12px;font-weight:500;letter-spacing:0;margin-left:4px;color:rgba(255,255,255,.8)}'+
'section.gcp.gk2 .gk-l{display:block;margin-top:6px;font-size:13px;font-weight:700;line-height:1.5;color:#E8FF2E}'+
'section.gcp.gk2 a{grid-column:1/-1!important;margin-top:20px;height:58px;border-radius:18px;font-size:17px;background:linear-gradient(95deg,#FF7A00,#FF3D5A 48%,#FF2D8F)!important;color:#fff!important}'+
/* 12/27：商品ページの下に「カートに入れる」を固定 */
'.gkb{position:fixed;left:0;right:0;bottom:0;z-index:90;padding:0 10px calc(10px + env(safe-area-inset-bottom));transform:translateY(130%);transition:transform .35s cubic-bezier(.2,.8,.2,1);pointer-events:none;font-family:"Noto Sans JP",sans-serif}'+
'.gkb.on{transform:none}.gkb .in{pointer-events:auto;display:flex;align-items:center;gap:12px;background:#17161A;border-radius:26px;padding:10px 10px 10px 20px;box-shadow:0 0 0 2px #FF2D8F,0 10px 28px rgba(0,0,0,.25)}'+
'.gkb .tx{flex:1;min-width:0;color:#fff;text-align:left}.gkb .tx b{display:block;font-family:Montserrat,Arial,sans-serif;font-weight:900;font-size:25px;line-height:1;color:#E8FF2E;letter-spacing:-.02em;white-space:nowrap}.gkb .tx b s{font-size:13px;font-weight:700;color:rgba(255,255,255,.55);margin-right:6px;letter-spacing:0}.gkb .tx b small{font-family:"Noto Sans JP",sans-serif;font-size:11px;font-weight:500;color:rgba(255,255,255,.8);margin-left:4px;letter-spacing:0}'+
'.gkb .tx span{display:block;margin-top:6px;font-size:12px;font-weight:700;line-height:1.3;color:#E8FF2E;white-space:nowrap}'+
'.gkb button{flex:none;width:164px;height:62px;border:0;border-radius:18px;background:linear-gradient(95deg,#FF7A00,#FF3D5A 48%,#FF2D8F);color:#fff;font-family:"Noto Sans JP",sans-serif;font-weight:900;font-size:17px;letter-spacing:.02em;cursor:pointer;-webkit-appearance:none}'+
'body.gkb-has #gxs .lfx{display:none!important}}@media (max-width:384px){.gkb .in{padding-left:16px;gap:8px}.gkb .tx b{font-size:22px}.gkb .tx b s{font-size:11px;margin-right:4px}.gkb .tx b small{font-size:10px;margin-left:3px}.gkb .tx span{font-size:11.5px}.gkb button{width:148px;font-size:16px}#gxs .pt em{font-size:18px!important}}@media (max-width:440px){#gxs .pt{gap:8px!important;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)!important}#gxs .pt label>span{padding-left:12px!important;padding-right:8px!important}#gxs .pt em{letter-spacing:-.03em;white-space:nowrap}#gxs .pt em s{font-size:13px!important;margin-right:3px!important}#gxs .pt em small{letter-spacing:0;font-size:10px!important;margin-left:3px!important}}@media (min-width:900px){.gkb{display:none!important}}.gk-s sup{font-size:.62em;font-weight:500;vertical-align:.35em;line-height:0;margin:0 .05em}'+
/* 12/27：なぜ、熱で？（成分の説明） */
'.gwy{background:#0B0A0E;color:#fff;font-family:"Noto Sans JP",sans-serif;text-align:left}.gwy-in{max-width:1080px;margin:0 auto;padding:38px 20px 36px}'+
'.gwy i{display:block;font-style:normal;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:11px;line-height:1.2;letter-spacing:.3em;color:#FF2D8F}'+
'.gwy h2{margin:10px 0 0;font-size:min(11.4vw,50px);font-weight:900;line-height:1.15;letter-spacing:-.02em;font-feature-settings:"palt" 1;color:#fff}.gwy h2 em{font-style:normal;background:linear-gradient(95deg,#FF7A00,#FF3D5A 48%,#FF2D8F);-webkit-background-clip:text;background-clip:text;color:transparent}'+
'.gwy-l{margin:12px 0 0;font-size:17px;font-weight:700;line-height:1.6;color:#fff}'+
'.gwy figure{position:relative;margin:10px -6px 8px}.gwy figure:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 8px 4px #0B0A0E;pointer-events:none}.gwy dd span{display:inline-block}.gwy video{display:block;width:100%;height:auto;aspect-ratio:1/1;background:#0B0A0E}'+
'.gwy dl{margin:0}.gwy dl>div{padding:18px 0;border-top:1px solid rgba(255,255,255,.18)}.gwy dt{display:flex;align-items:center;gap:10px;font-size:19px;font-weight:900;line-height:1.3;color:#fff}.gwy dt b{flex:none;width:28px;height:28px;border-radius:50%;font-family:Montserrat,Arial,sans-serif;font-weight:900;font-size:14px;line-height:28px;text-align:center;color:#fff}.gwy .a{background:#FF2D8F}.gwy .b{background:#FF8A1F}'+
'.gwy dt span{margin-left:auto;font-size:13px;font-weight:700;color:rgba(255,255,255,.72);white-space:nowrap}.gwy dd{margin:8px 0 0;font-size:15px;font-weight:500;line-height:1.75;color:rgba(255,255,255,.88)}'+
'.gwy-n{margin:4px 0 0;font-size:11px;line-height:1.7;color:rgba(255,255,255,.66)}'+
'@media (min-width:900px){.gwy-in{display:grid;grid-template-columns:minmax(0,1fr) 460px;grid-template-rows:auto auto 1fr;column-gap:72px;align-items:start;padding:84px 24px}.gwy-h{grid-column:1;grid-row:1}.gwy figure{grid-column:2;grid-row:1/span 3;margin:0}.gwy dl{grid-column:1;grid-row:2;margin-top:28px}.gwy-n{grid-column:1;grid-row:3}}';
var st=D.createElement('style');st.id='gpay-css';st.textContent=css;D.head.appendChild(st);

function malls(dark){var d=D.createElement('div');d.className='gm'+(dark?' dk':'');
 d.innerHTML='<p class="gm-h">楽天市場・Amazon・Qoo10でも購入できます</p><p class="gm-d">いつも使っているストアのポイントで、お買い物いただけます。</p><div class="gm-l">'+
 MALL.map(function(m){return '<a class="'+m.k+'" href="'+m.u+'" target="_blank" rel="noopener"><b>'+m.n+'</b><span>'+m.s+'</span></a>';}).join('')+
 '</div><p class="gm-n">※30%OFFの特別価格は、公式オンラインショップ限定です。</p>';return d;}
function addq(h,v){try{var u=new URL(h,location.href);u.searchParams.set('gp',v);return u.toString();}catch(e){return h;}}
function apBtn(href){var a=D.createElement('a');a.className='gp-btn';a.href=addq(href,'ap');a.innerHTML='<span class="ap">amazon pay</span><span>で購入する</span><span class="ar">\u2192</span>';return a;}
function subLink(href,t){var a=D.createElement('a');a.className='gp-sub';a.href=addq(href,'cc');a.textContent=t||'クレジットカード・PayPay・後払いで購入する';return a;}
function why(){var p=D.createElement('p');p.className='gp-why';p.textContent='Amazonのアカウントでログインするだけ。住所やカード番号の入力はいりません。';return p;}


function apBand(href,pd){var d=D.createElement('section');d.className='gap'+(pd?' in-pd':'');
 d.innerHTML='<div class="gap-in"><b class="pl">amazon pay</b><div><h3>公式ショップは、<span style="white-space:nowrap">Amazon Payで</span><span style="white-space:nowrap">かんたんに</span><span style="white-space:nowrap">お買い物。</span></h3><ul><li>住所の入力いらず</li><li>カード番号の入力いらず</li><li>いつものAmazonアカウントで</li></ul></div>'+(href?'<a href="'+href+'">購入方法を見る \u2192</a>':'')+'</div>';return d;}
function barChip(){[].forEach.call(D.querySelectorAll('#lpbar .p .gb-pp, .gbar p b'),function(b){if(b.querySelector('.gb-ap'))return;var c=D.createElement('span');c.className='gb-ap';c.textContent='amazon pay';b.appendChild(c);});}


/* 文字化け修正：トステア?? → トステア® */
(function(){var w=D.createTreeWalker(D.body,NodeFilter.SHOW_TEXT,null);var n,a=[];while(n=w.nextNode()){if(n.nodeValue.indexOf('トステア??')>=0||n.nodeValue.indexOf('?? 2026')>=0)a.push(n);}a.forEach(function(t){t.nodeValue=t.nodeValue.split('トステア??').join('トステア\u00ae').replace('?? 2026','\u00a9 2026');});})();

/* LP：下の購入バーを最初の画面から出す（クリスマスの画面と、購入ボタンのある入り口では、そこを過ぎてから。注文欄では消す） */
function firstBar(hero){
 if(D.querySelector('.gxm'))return;
 var st=D.createElement('style');st.textContent='body.jk-bar #lpbar .in{transform:none!important}@media (max-width:899px){body.jk-bar #pin-story .beat:not(.last){bottom:max(15svh,calc('+(D.querySelector('#lpbar.gk')?142:120)+'px + env(safe-area-inset-bottom)))}body.jk-bar #pin-story .st-dots{opacity:0!important}body.jk-bar #pin-story .st-sc{bottom:calc(112px + env(safe-area-inset-bottom))!important}}';D.head.appendChild(st);
 var sb=D.querySelector('section.gcp.gk2 a');
 function bar(){var r=ord.getBoundingClientRect(),inO=r.top<innerHeight*.6&&r.bottom>0,past=!hero||hero.getBoundingClientRect().bottom<innerHeight*.35,q=sb&&sb.getBoundingClientRect(),inS=q&&q.top>60&&q.bottom<innerHeight-10;D.body.classList.toggle('jk-bar',past&&!inO&&!inS);}
 addEventListener('scroll',bar,{passive:true});bar();
}

/* 12/27：「洗い流さない」より「熱で、髪を補修」を前に出す（志田さん） */
var NOTE='※熱でキューティクルを整えること';
[['#buy p.lead','熱に反応するW成分を配合した、洗い流さないヘアミルク。','熱に反応するW成分で、髪を補修<sup>※</sup>するヘアミルク。'],
 ['p.cpj','熱を味方にする、洗い流さないヘアミルク。毎日のドライヤーを、いちばん贅沢なケアの時間に。','熱に反応する2つの成分で、髪を補修<sup>※</sup>するヘアミルク。毎日のドライヤーを、いちばん贅沢なケアの時間に。']].forEach(function(w){
 var e=D.querySelector(w[0]);if(!e||e.textContent.trim()!==w[1])return;
 e.className+=' gk-s';e.innerHTML=w[2]+'<small style="display:block;margin-top:4px;font-size:11px;line-height:1.5;opacity:.85">'+NOTE+'</small>';});

function whyHeat(){var s=D.createElement('section');s.className='gwy';
 s.innerHTML='<div class="gwy-in"><div class="gwy-h"><i>HOW IT WORKS</i><h2>なぜ、<em>熱で？</em></h2><p class="gwy-l">ドライヤーの熱が、<br>2つの成分のスイッチだから。</p></div>'+
 '<figure><video muted loop playsinline preload="none" width="720" height="720" aria-label="髪の断面図。熱をあてると、成分Aが内側のすき間を補修し、成分Bが表面をなめらかにするイメージ"></video></figure>'+
 '<dl><div><dt><b class="a">A</b>トステア\u00ae<span>髪の内側に</span></dt><dd><span>熱が加わると、</span><span>髪の中で新しい結びつきをつくり、</span><span>うねりや広がりをおさえます。</span></dd></div>'+
 '<div><dt><b class="b">B</b>γ-ドコサラクトン<span>髪の表面に</span></dt><dd><span>植物由来。</span><span>熱をきっかけに、</span><span>髪の表面をなめらかに整え、</span><span>ツヤを与えます。</span></dd></div></dl>'+
 '<p class="gwy-n">'+NOTE+'<br>図は、髪の断面のイメージ（模式図）です。</p></div>';
 var v=s.querySelector('video');v.muted=true;
 var still=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
 /* 最初の写真を先に出すため、絵はページが開いてから、動画は近づいてから読む。半分見えたら最初から流す */
 var pic=TUBE.replace('tube.webp','why.webp'),mov=TUBE.replace('tube.webp','why.mp4'),load=function(){if(!v.poster)v.poster=pic;if(!v.src&&!still){v.preload='auto';v.src=mov;}};
 var after=function(){setTimeout(function(){v.poster=pic;},300);};if(D.readyState==='complete')after();else addEventListener('load',after);
 if('IntersectionObserver' in window){
  var pre=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){pre.disconnect();load();}},{rootMargin:'250px 0px'});pre.observe(v);
  if(!still)new IntersectionObserver(function(es){if(es[es.length-1].intersectionRatio>=.5){load();var p=v.play();if(p&&p.catch)p.catch(function(){});}else if(v.src&&!v.paused)v.pause();},{threshold:[0,.5]}).observe(v);
 }
 return s;}

/* LP（#order） */
var ord=D.getElementById('order');
if(ord){
 var h=ord.querySelector('p.h2');if(h)h.innerHTML='公式ショップで、<br>お支払いは Amazon Pay で。';
 var one=ord.querySelector('.buy2 a.b2.rec')||ord.querySelector('.buy2 a.b2');
 if(one){
  var base=one.href;one.href=addq(base,'ap');
  var s1=one.querySelector('strong');if(s1){s1.className+=' gp-in';s1.innerHTML='<span class="ap">amazon pay</span>で購入する';}
  var buy=one.parentNode;var box=D.createElement('div');box.className='gp-box';
  box.appendChild(why());box.appendChild(subLink(base));
  buy.parentNode.insertBefore(box,buy.nextSibling);
 }
 var nt=ord.querySelector('.b2-nt');if(nt)nt.textContent='どのボタンも、公式オンラインショップ（grani-beauty.com）の商品ページに移動します。カートで「Amazon Pay」を選ぶと、Amazonに登録済みの住所・お支払い方法でそのまま購入できます。';
 var m=malls(true);m.style.marginTop='40px';if(buy&&buy.offsetWidth)m.style.maxWidth=buy.offsetWidth+'px';(nt||buy).parentNode.insertBefore(m,(nt||buy).nextSibling);
 var lb=D.querySelector('#lpbar a');if(lb)lb.textContent='購入する';
 var anc=D.querySelector('main section.gcp')||D.querySelector('section.hx');if(anc){var ab=apBand('#order'),aa=ab.querySelector('a');if(aa&&base){aa.textContent='Amazon Payで購入する \u2192';aa.href=addq(base,'ap');aa.addEventListener('click',function(){try{fbq('trackCustom','LPClickToShop',{plan:'appay'})}catch(e){}});}anc.parentNode.insertBefore(ab,anc.nextSibling);}
 var sale=D.querySelector('#lpbar.gcpb');
 if(SP)[].forEach.call(D.querySelectorAll('#pin-story .st-prod img'),function(i){i._s=null;i.src=TUBE;});
 if(SP&&sale){ /* 30%OFFの期間だけ */
  var lp=sale.querySelector('.p'),lin=sale.querySelector('.in');
  if(lp&&lin){sale.className+=' gk';
   lp.innerHTML='<span class="gk-n">熱で補修<sup>※</sup>するヘアミルク</span><span class="gk-p"><s>\u00a53,960</s>\u00a52,772<small>税込</small></span><span class="gk-l">30%OFF 1/12（火）まで</span>';
   var tb=D.createElement('img');tb.className='gk-t';tb.src=TUBE;tb.alt='';tb.width=300;tb.height=718;lin.insertBefore(tb,lin.firstChild);
   if(lb)lb.setAttribute('data-shop','bar');
  }
  var strip=D.querySelector('section.gcp'),pin=D.getElementById('pin-story');
  if(strip&&pin){strip.className+=' gk2';
   var gi=strip.querySelector('.gcp-in'),t2=D.createElement('img');t2.className='gk-t';t2.src=TUBE;t2.alt='GRANI シルキーモイスト ヘアミルク';t2.width=300;t2.height=718;gi.insertBefore(t2,gi.firstChild);
   var gp1=gi.querySelector('.gcp-p');
   if(gp1){gp1.insertAdjacentHTML('beforeend','<small>税込</small>');gp1.insertAdjacentHTML('beforebegin','<span class="gk-n">シルキーモイスト<br>ヘアミルク 200ml</span>');gp1.insertAdjacentHTML('afterend','<span class="gk-l">1/12（火）23:59まで<br>公式ショップだけの価格</span>');}
   gi.insertAdjacentHTML('afterbegin','<div class="gk-h"><i>HEAT COUTURE</i><b><em>熱で、</em>髪を補修<sup>※</sup>。</b><span>ドライヤーの熱で、2つの補修成分が動きだす。</span></div>');
   gi.insertAdjacentHTML('beforeend','<p class="gk-f">'+NOTE+'</p>');
   var stk=pin.querySelector('.stk');if(stk)stk.insertAdjacentHTML('beforeend','<p class="gk-c">'+NOTE+'</p>');
   var band=D.querySelector('section.gap');
   pin.parentNode.insertBefore(strip,pin.nextSibling);if(band)strip.parentNode.insertBefore(band,strip.nextSibling);
  }
 }else setTimeout(barChip,300);
 if(base){
  var wa=(SP&&D.querySelector('section.gcp.gk2'))||D.querySelector('section.hx')||D.getElementById('pin-story');if(wa)wa.parentNode.insertBefore(whyHeat(),wa.nextSibling);
  firstBar(null);
  [].forEach.call(D.querySelectorAll('section.gcp a[href="#order"],.gxm .cta a[href="#order"]'),function(a){a.href=addq(base,'ap');a.addEventListener('click',function(){try{fbq('trackCustom','LPClickToShop',{plan:'band'})}catch(e){}});});
 }
}

/* 商品ページ（a.atb） */
var atb=D.querySelector('a.atb');
if(atb){
 var row=atb.closest('.row')||atb.parentNode;
 var bz=atb.closest('.buy');if(bz){var gp0=bz.querySelector('.gip');var bd0=apBand(null,true);if(gp0)gp0.parentNode.insertBefore(bd0,gp0.nextSibling);else bz.insertBefore(bd0,bz.firstChild);}
 var n=D.createElement('div');n.className='gp-note';
 n.innerHTML='<span class="tg">amazon pay</span><span><b>Amazon Pay でお支払いできます</b>カートに入れたあと「Amazon Pay」ボタンを押すと、Amazonに登録済みの住所・お支払い方法でそのまま購入できます。</span>';
 row.parentNode.insertBefore(n,row.nextSibling);
 var mp=malls(false);mp.className+=' gmpd';n.parentNode.insertBefore(mp,n.nextSibling);
 try{if(/[?&]gp=ap/.test(location.search))n.style.boxShadow='0 0 0 2px #F2C200';}catch(e){}
 if(SP&&'IntersectionObserver' in window){
  var on30=D.querySelector('.gsp.gip'),kb=D.createElement('div');kb.className='gkb';
  kb.innerHTML='<div class="in"><div class="tx"><b></b><span></span></div><button type="button">カートに入れる</button></div>';
  D.body.appendChild(kb);
  var kbP=kb.querySelector('b'),kbL=kb.querySelector('span'),kbB=kb.querySelector('button');
  var kbSet=function(){var c=D.querySelector('.pt input:checked'),sub=c&&c.value==='sub';
   kbP.innerHTML=sub?'\u00a53,000<small>税込／回</small>':(on30?'<s>\u00a53,960</s>\u00a52,772<small>税込</small>':'\u00a53,960<small>税込</small>');
   kbL.textContent=sub?'定期便 毎回24%OFF':(on30?'30%OFF 1/12（火）まで':'GRANI ヘアミルク 200ml');
   kbB.textContent=sub?'定期便で申し込む':'カートに入れる';};
  kbSet();var ptg=D.querySelector('#gxs .pt');if(ptg)ptg.addEventListener('change',kbSet);
  kbB.addEventListener('click',function(){var t=[].slice.call(row.querySelectorAll('a.atb')).filter(function(a){return a.offsetParent;})[0]||atb;t.click();});
  D.body.classList.add('gkb-has');
  var kbShow=function(v){kb.classList.toggle('on',v);};
  [].forEach.call(D.querySelectorAll('.gx-hd a.gx-buy'),function(a){a.addEventListener('click',function(e){e.preventDefault();kbB.click();});});
  kbShow(true);
  new IntersectionObserver(function(es){es.forEach(function(e){kbShow(!e.isIntersecting);});},{rootMargin:'0px 0px -20px 0px'}).observe(row);
 }
}

/* トップ（#shop の gs-card） */
var shop=D.getElementById('shop');
if(shop&&!ord){
 var hs=D.querySelector('main section.gcp')||(D.querySelector('main')&&D.querySelector('main').firstElementChild);if(hs&&hs!==shop)hs.parentNode.insertBefore(apBand('#shop'),hs.nextSibling);
 setTimeout(barChip,300);
 var c1=shop.querySelector('.gs-card.one')||shop.querySelector('.gs-card');
 if(c1){var b0=c1.href;c1.href=addq(b0,'ap');var g=c1.querySelector('.go');if(g){g.className+=' gp-in';g.innerHTML='<span class="ap">amazon pay</span>で購入する';}
  var gc=c1.parentNode;var bx=D.createElement('div');bx.className='gp-box';
  var y=why();y.style.color='rgba(255,255,255,.8)';bx.appendChild(y);var sl=subLink(b0);sl.style.setProperty('color','#fff','important');bx.appendChild(sl);
  gc.parentNode.insertBefore(bx,gc.nextSibling);
  var mm=malls(true);mm.style.marginTop='44px';var pt=shop.querySelector('.gs-pt');(pt||bx).parentNode.insertBefore(mm,(pt||bx).nextSibling);}
}

/* カート：Amazon Pay を上に大きく、通常の手続きを下に */
if(/\/view\/cart/.test(location.pathname)){
 [].forEach.call(D.querySelectorAll('.gx-hd a.gx-buy'),function(x){x.style.setProperty('display','none','important');}); /* 12/27：カートでは、商品ページへ戻るだけの「購入する」を出さない */
 var tries=0;(function mv(){var ap=D.querySelector('[id^="amazonpay-button"]');var go=D.querySelector('a.checkout-btn')||[].slice.call(D.querySelectorAll('a,button,input')).find(function(e){return /お支払いへ進む/.test(e.innerText||e.value||'');});
  if(!ap||!go){if(++tries<25)setTimeout(mv,300);return;}
  var wrap=ap.parentElement;if(wrap.contains(go))wrap=ap;
  go.parentNode.insertBefore(wrap,go);
  wrap.style.setProperty('width','100%','important');wrap.style.setProperty('display','flex','important');wrap.style.setProperty('flex-direction','column','important');wrap.style.setProperty('align-items','center','important');
  ap.style.setProperty('width','100%','important');ap.style.setProperty('max-width','560px','important');ap.style.setProperty('height','56px','important');
  var t=D.createElement('p');t.className='gp-why';t.style.margin='12px 0 22px';t.textContent='Amazonのアカウントで、住所・カード番号の入力なしで購入できます。';wrap.parentNode.insertBefore(t,go);
  go.textContent='クレジットカード・その他のお支払いで購入';
  [['background','#fff'],['color','#17161A'],['border','1px solid #17161A'],['max-width','560px'],['margin-left','auto'],['margin-right','auto']].forEach(function(k){go.style.setProperty(k[0],k[1],'important');});
 })();
}

if(TOP&&GV!=='1'&&GV!=='4'){try{tone();}catch(e){}}

/* ==================== 公式サイト：細かいところだけを直す ====================
   志田さん 12/27 14:08「クライアントの許可をまだ取っていないので、完全リニューアルではなく、見やすさ・カラーなどのディテールの修正にとどめる」
   構成・内容・写真・動きは変えない。色・書体・文字の大きさ・重なりだけ。30〜40代の、美容意識の高い女性に向けた落ち着いた見た目に。 */
function tone(){
var B='https://aimania.tech/test/grani-buy/',$=function(s,r){return (r||D).querySelector(s);},$$=function(s,r){return [].slice.call((r||D).querySelectorAll(s));};
var EN=D.documentElement.lang==='en',MJ='"Hiragino Mincho ProN","Noto Serif JP","Yu Mincho",serif',GT='"Hiragino Sans","Noto Sans JP",sans-serif',IN='Inter,"Helvetica Neue",Arial,sans-serif',BM='"Bodoni Moda","Bodoni 72",Didot,serif';
var GR='linear-gradient(95deg,#FF7A00,#FF3D5A 48%,#FF2D8F)',GL=GR;
D.body.classList.add('tn','pop');
var l=D.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,400;6..96,500;6..96,600&family=Inter:wght@300;400;500;600;700'+(/iPhone|iPad|Macintosh/.test(navigator.userAgent)?'':'&family=Noto+Serif+JP:wght@500;600')+'&display=swap';D.head.appendChild(l);
var clip='-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important;',plain='background:none!important;-webkit-text-fill-color:currentColor!important;';
var c=''+
/* 色：蛍光の黄色 → アイボリー、ピンク → 深いローズ、グラデ → 少し深い赤オレンジ */
'body.tn{--yel:#E8FF2E;--pink:#FF2D8F;--grad:'+GR+';--bg:#ECEBEE;--ink:#17161A;background:#ECEBEE}'+
/* 書体：大きな見出しは明朝、大きな英字と数字は細く */
'.tn main h2,.tn main .h2,.tn .gs-h,.tn .hs-t,.tn .lnb-h,.tn .gm-h,.tn .hx2-h,.tn .tips,.tn .dg-q,.tn .dg-tn,.tn .hz-card h3{font-family:'+MJ+'!important;font-weight:500!important;letter-spacing:.04em!important;line-height:1.5!important;font-feature-settings:"palt" 1}'+
'.tn .stack,.tn .hs-hc,.tn .hc,.tn .bigw,.tn .ig .at,.tn .hz-c,.tn .hz-card .n,.tn .rvw-big b,.tn .rvw-big span,.tn .hwu-n,.tn .hwu-st li>b,.tn .hwu-st b,.tn main .n,.tn .tm,.tn .cf h3{font-family:'+IN+'!important;font-weight:200!important;letter-spacing:-.01em!important}'+
'.tn .k{font-family:'+IN+'!important;font-weight:400!important;font-size:11px!important;letter-spacing:.24em!important}.tn main .k:before{height:1px!important;width:24px!important}.tn main .k:not(.matou):after{display:none!important}'+
'.tn .btn{border-radius:4px!important;font-weight:500!important;font-size:15px!important}.tn .btn.ln{box-shadow:inset 0 0 0 1px currentColor!important}'+
'.tn .lead,.tn .intro-l,.tn .hs-l{font-size:15px!important;line-height:2!important;font-weight:400!important;letter-spacing:.02em!important}'+
/* 文字のならび：見出しと本文がばらばらだったのを、左にそろえる */
'.tn main,.tn .salon,.tn .lnb,.tn footer{text-align:left!important}.tn main p,.tn main h1,.tn main h2,.tn main h3,.tn main li,.tn .salon p,.tn .salon h2,.tn .salon h3,.tn .salon li,.tn footer p,.tn footer a,.tn footer address{text-align:inherit}.tn .tips,.tn .ba-nt,.tn .sweep .tg.r{text-align:center!important}.tn .rail{display:none!important}'+
/* 上の帯 */
'.tn #hd{background:rgba(247,245,242,.96)!important;border-bottom:1px solid rgba(27,25,30,.1)}.tn #hd nav a:not(.buy){font-family:'+GT+'!important;font-weight:500!important;font-size:14px!important;letter-spacing:.04em!important}.tn #hd .buy{border-radius:4px!important;font-weight:600!important;background:var(--pink)!important;color:#fff!important}.tn .lang{border-radius:4px!important}.tn .lang span.on{color:var(--ink)!important}'+
/* 最初の画面 */
'.tn .hx-r:after,.tn .hx-l:after{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(0deg,rgba(20,18,23,.72) 0,rgba(20,18,23,.38) 38%,rgba(20,18,23,0) 72%)}.tn .hx-dots{z-index:4}'+
'.tn h1.hx-big{font-family:'+MJ+'!important;font-weight:500!important;letter-spacing:.03em!important;line-height:1.36!important;text-align:left!important;color:#fff!important}.tn h1.hx-big span{'+plain+'color:#fff!important;-webkit-text-fill-color:#fff!important;animation:none!important;padding:0!important;left:0!important;margin:0!important;filter:none!important;text-shadow:0 1px 24px rgba(20,18,23,.35)}.tn h1.hx-big em{font-style:normal;background-image:'+GL+'!important;'+clip+'text-shadow:none}'+
'.tn .hx-mark{background:rgba(20,18,23,.28)!important;border:1px solid rgba(255,255,255,.5);box-shadow:none!important;border-radius:4px!important;padding:7px 18px 7px 9px!important}.tn .hx-mark .hcm{width:32px!important;height:32px!important}.tn .hcw b{font-family:'+GT+'!important;font-weight:600!important;font-size:15px!important;letter-spacing:.06em!important}.tn .hcw small{font-weight:400!important;font-size:11px!important;letter-spacing:.06em!important;color:rgba(255,255,255,.86)!important}'+
'.tn .hx-sub span{background:none!important;padding:0!important;font-weight:500!important;font-size:14px!important;letter-spacing:.06em}'+
'.tn .tick{background:#1B191E!important}.tn .tick b{background:none!important;color:#fff!important;font-weight:400!important;letter-spacing:.08em}.tn .tick span{font-family:'+IN+'!important;font-weight:400!important;font-size:11px;letter-spacing:.2em;color:rgba(255,255,255,.5)}'+
'.tn .seal{background:rgba(27,25,30,.92)!important;box-shadow:none!important}.tn .seal b{font-family:'+IN+'!important;font-weight:400!important;background:'+GL+'!important;'+clip+'}'+
/* 30%OFFの帯。Amazon Payの大きな案内は出さない（購入のところには残す） */
'.tn .gap{display:none!important}.tn .gcp{background:#1B191E!important}.tn .gcp:before,.tn .gcp:after{display:none!important}.tn .gcp-k{color:rgba(255,255,255,.72)!important;font-family:'+IN+'!important;font-weight:400!important;letter-spacing:.2em}.tn .gcp-o{font-family:'+IN+'!important;font-weight:500!important;letter-spacing:-.02em;background:'+GL+'!important;'+clip+'}.tn .gcp-t{font-weight:600!important}.tn .gcp-t small{color:rgba(255,255,255,.8)!important}.tn .gcp-p{font-family:'+IN+'!important;font-weight:500!important}.tn .gcp a{border-radius:4px!important;font-weight:600!important;font-size:15px!important}'+
/* 熱を、まとう。 */
'.tn .intro .stk{background:#E7E3DA!important}.tn .stack{color:#1B191E!important;opacity:calc(1 - var(--k,0))!important;line-height:.98!important}.tn .intro .bx span,.tn .ba-head .bx span{background:none!important;padding:0!important}.tn .bx.tag span{color:var(--pink)!important;font-weight:500!important;letter-spacing:.2em}.tn .bx.big2 span{color:var(--ink)!important;font-family:'+MJ+'!important;font-weight:500!important;letter-spacing:.04em;line-height:1.5}.tn .intro-l{background:none!important}.tn .intro-ph.iv video{-webkit-mask-image:linear-gradient(transparent,#000 6%,#000 90%,transparent),linear-gradient(90deg,transparent,#000 14%)!important;mask-image:linear-gradient(transparent,#000 6%,#000 90%,transparent),linear-gradient(90deg,transparent,#000 14%)!important}'+
/* ビフォーアフター */
'.tn .ba-head .bx.q span{color:#fff!important;font-family:'+IN+'!important;font-weight:400!important;font-size:11px!important;letter-spacing:.24em}.tn .ba-head .bx.big span{color:#fff!important;font-family:'+MJ+'!important;font-weight:500!important;letter-spacing:.04em;line-height:1.5}.tn .ba-head .bx span{color:#fff!important;font-weight:400!important}'+
'.tn .bas2 .lab b{background:none!important;padding:0!important;font-family:'+IN+'!important;font-weight:400!important;font-size:14px!important;letter-spacing:.22em!important}.tn .bas2 .lab small{background:none!important;padding:0!important;font-weight:500!important;font-size:13px!important}.tn .sweep .tg.r{font-family:'+IN+'!important;font-weight:500!important;letter-spacing:.14em!important;opacity:calc(1 - var(--z,0)*3)}.tn .sweep .tg.r{border-radius:3px!important}.tn .tips{bottom:38%!important;font-size:clamp(19px,2vw,30px)!important;text-shadow:0 1px 18px rgba(11,10,13,.85)!important}.tn .ba-nt{font-size:11px!important;color:rgba(255,255,255,.86)!important}'+
/* 声 */
'.tn .rvw{background:linear-gradient(118deg,#DD4D1C 0,#CD3049 52%,#AE2469 100%)!important}.tn .rvw:before{display:none!important}.tn .rvw-k{font-family:'+IN+'!important;font-weight:400!important}.tn .rvw-big b{letter-spacing:-.04em!important}.tn .rvw-lab{font-weight:500!important;font-size:15px!important}.tn .rvw-meter{height:2px!important}.tn .rvw-s{font-size:12px!important;opacity:.92!important}.tn .rvw-tr blockquote{font-family:'+MJ+'!important;font-weight:500!important;font-size:17px!important;line-height:1.9!important}.tn .rvw-tr blockquote:before{font-family:'+MJ+'!important;font-weight:500!important}.tn .rvw-tr figcaption{font-size:13px!important}.tn .rvw-cta small{font-size:12px!important;opacity:.92!important}'+
/* 購入 */
'.tn .gs{background:#1B191E!important}.tn .gs:before{background:radial-gradient(circle,rgba(228,59,78,.2),transparent 62%)!important}.tn .gs .gs-k{font-family:'+IN+'!important;font-weight:400!important;font-size:11px!important;letter-spacing:.24em!important;color:rgba(255,255,255,.7)!important}'+
'.tn .gsp{background:rgba(255,255,255,.2)!important;padding:1px!important;border-radius:6px!important;animation:none!important}.tn .gsp-in{background:#1B191E!important;border-radius:5px!important}.tn .gsp-in:after{display:none!important}.tn .gsp-off{font-family:'+IN+'!important;font-weight:300!important;letter-spacing:-.05em!important;background:'+GL+'!important;'+clip+'}.tn .gsp-off small{font-weight:300!important}.tn .gsp-k{font-family:'+IN+'!important;font-weight:400!important;letter-spacing:.22em!important;color:rgba(255,255,255,.7)!important}.tn .gsp-t{font-weight:600!important;font-size:18px!important}.tn .gsp-d{font-size:13px!important;line-height:1.8!important;color:rgba(255,255,255,.82)!important}.tn .gsp-p i{font-size:12px!important;color:rgba(255,255,255,.7)!important}.tn .gsp-p s{font-family:'+IN+'!important;font-weight:400!important;color:rgba(255,255,255,.7)!important}.tn .gsp-p b{font-family:'+IN+'!important;font-weight:500!important}.tn .gsp-p small{color:rgba(255,255,255,.82)!important}'+
'.tn .gs-card,.tn .gs-card.cp{border-radius:6px!important;padding:30px 28px 28px!important;box-shadow:none!important;gap:8px!important}.tn .gs-card:hover{transform:none!important;box-shadow:0 14px 36px rgba(0,0,0,.35)!important}.tn .gs-card .t{background:none!important;color:var(--pink)!important;padding:0!important;border-radius:0!important;font-size:13px!important;font-weight:700!important;letter-spacing:.02em!important}.tn .gs-card b{font-weight:600!important;font-size:20px!important;margin-top:0!important}.tn .gs-card .gs-pr em{font-family:'+IN+'!important;font-weight:500!important;letter-spacing:-.03em!important;background:none!important;color:#1B191E!important;-webkit-text-fill-color:#1B191E!important}.tn .gs-card .gs-pr s{font-family:'+IN+'!important;font-weight:400!important}.tn .gs-card .gs-pr small,.tn .gs-card .d{font-size:13px!important}'+
'.tn .gs-card .go{height:58px!important;margin-top:16px!important;border:0!important;border-radius:4px!important;font-weight:600!important;font-size:16px!important;letter-spacing:.04em;color:#fff!important}.tn .gs-card.one .go{background:'+GR+'!important}.tn .gs-card.sub .go{background:#1B191E!important}'+
'.tn .gp-box{display:none!important}.tn .gs-pt{justify-content:flex-start!important}.tn .gs-pt li:before{background:rgba(255,255,255,.5)!important;width:4px!important;height:4px!important;vertical-align:4px!important}.tn .gm-l a{border-radius:4px!important}.tn .gm-l a b{font-weight:600!important;font-size:17px!important}.tn .gm-h{font-size:20px!important}'+
/* 診断 */
'.tn #shindan h2 .g,.tn main h2 .g,.tn main .h2 .g{background:'+GL+'!important;'+clip+'}.tn .dg::before{background:radial-gradient(circle,rgba(207,44,116,.24),rgba(240,86,28,.07) 45%,transparent 70%)!important}.tn .dg-box{border-radius:6px!important}.tn .dg-n{font-family:'+IN+'!important;font-weight:400!important}.tn .dg .tmp{border:0!important;padding:0!important;font-size:12px!important;color:rgba(255,255,255,.7)!important}.tn .dg-o button{border-radius:4px!important;font-weight:500!important}'+
/* 使い方 */
'.tn .hwu .pk{background:'+GL+'!important;'+clip+'}.tn .hwu-lb,.tn .hwu-sub{font-family:'+IN+'!important;font-weight:400!important;font-size:12px!important;letter-spacing:.2em!important;color:rgba(255,255,255,.8)!important}.tn .hwu-lb span,.tn .hwu-sub span{font-family:'+GT+'!important;font-weight:600!important;font-size:16px!important;letter-spacing:.04em!important;color:#fff!important}.tn .hwu-tg{border-radius:3px!important;font-weight:500!important;font-size:13px!important;padding:5px 12px!important}.tn .hwu-ic .a{stroke:#EE5A63!important}.tn .hwu-a b{font-weight:600!important;font-size:17px!important}.tn .hwu-a span{font-size:15px!important}.tn .hwu-nt{font-size:12px!important;color:rgba(255,255,255,.7)!important}.tn .hwu-st h3{font-weight:600!important;font-size:16px!important}.tn .hwu-sc article{border-radius:6px!important}.tn .hwu-sc article p{font-size:15px!important;line-height:1.95!important}.tn .hwu-n,.tn .hwu-st b{color:#fff!important}'+
/* 熱で、美しくなる。 */
'.tn .hs-t{height:3.15em!important}.tn .hs-hc{letter-spacing:.01em!important;margin:8px 0 12px!important}@supports (color:color-mix(in srgb,#000 50%,#fff)){.tn #pin-heat .hs-l,.tn #pin-heat .hs-m{color:color-mix(in srgb,#1B191E calc(100% - var(--h,0)*100%),#fff)!important}.tn #pin-heat .hs-m b{background:color-mix(in srgb,#1B191E calc(100% - var(--h,0)*100%),#fff)!important}.tn #pin-heat .k{color:color-mix(in srgb,#CF2C74 calc(100% - var(--h,0)*100%),#fff)!important}.tn #pin-heat .k:before{background:currentColor!important}}.tn .hs-m{font-family:'+IN+'!important;font-weight:400!important}.tn .hs-m i{height:2px!important}'+
/* 4つの強み */
'.tn .hz-card{border-radius:4px!important}.tn .hz-card .n{color:#fff!important}.tn .hz-card p:last-child{opacity:1!important}.tn .hz-c b{font-weight:200!important}'+
/* 成分 */
'.tn .sci .k{color:rgba(255,255,255,.82)!important}.tn .sci .k:before{background:rgba(255,255,255,.6)!important}.tn .sci .lead{color:rgba(255,255,255,.92)!important}.tn .sci .nt{color:rgba(255,255,255,.76)!important;font-size:12px!important}'+
/* 商品 */
'.tn .pkbg,.tn .pkbg .im{background:#EDE6E1!important}'+
/* Instagram */
'.tn .ig{text-align:left!important}.tn .ig .k{justify-content:flex-start!important}.tn .ig .lead span{white-space:nowrap}.tn .ig .btns{justify-content:flex-start!important}.tn .ig-row{gap:4px!important;grid-template-columns:repeat(6,1fr)!important}.tn .ig-row a{display:block;aspect-ratio:3/4;overflow:hidden;background:#ddd8d1}.tn .ig-row a img{transition:opacity .3s}.tn .ig-row a:hover img{opacity:.8}'+
/* LINE・プロの方へ・フッター */
'.tn .lnb-k{font-family:'+IN+'!important;font-weight:400!important}.tn .lnb-bg{display:none!important}.tn .lnb-o b,.tn .lnb-o em{font-family:'+IN+'!important;font-weight:300!important}.tn .lnb-c{font-size:17px!important}.tn .lnb-o{font-family:'+IN+'!important;font-weight:300!important;background:'+GL+'!important;'+clip+'}.tn .lnb-b{border-radius:4px!important;font-weight:600!important}'+
'.tn .salon h2{font-family:'+MJ+'!important;font-weight:500!important;letter-spacing:.04em!important;line-height:1.5!important}.tn .perk b{font-family:'+IN+'!important;font-weight:400!important;font-size:12px!important}.tn .perk strong{font-weight:600!important}.tn .salon h2 em{background:none!important;color:inherit!important;padding:0!important}.tn .salon .k{color:rgba(255,255,255,.72)!important}.tn .salon .lead{color:rgba(255,255,255,.88)!important}.tn .salon .tmp{margin:16px 0 18px!important;color:rgba(255,255,255,.8)!important;font-size:14px!important;line-height:1.9!important;border:0!important;padding:0!important;opacity:1!important}.tn .salon .tmp a{color:#fff!important;text-decoration:underline;text-underline-offset:3px}.tn .salon .bigw{letter-spacing:-.02em!important;box-sizing:border-box!important;width:100%!important;max-width:none!important;margin-left:0!important;padding-left:max(20px,calc((100% - 1112px)/2))!important;padding-right:0!important;left:0!important;font-size:min(11.7vw,168px)!important}.tn .price s,.tn .bo-p s{font-weight:400!important;font-size:.56em!important;color:#8b8691!important;margin-right:.45em;-webkit-text-fill-color:#8b8691}.tn .bo-p s{color:rgba(255,255,255,.66)!important;-webkit-text-fill-color:rgba(255,255,255,.66)}.tn .cf{border-image:none!important;border-top:1px solid rgba(255,255,255,.3)!important}.tn .cf .btn{background:none!important;color:#fff!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.7)!important}.tn .cf .cs,.tn .cf .note,.tn .cf .note a{color:rgba(255,255,255,.8)!important;font-size:13px!important}'+
'.tn footer .fw{align-items:start!important}.tn footer .fa{font-family:'+GT+'!important;font-style:normal!important;font-size:12px!important;line-height:2!important;opacity:1!important}.tn footer .fc a{font-size:13px!important}.tn .hx-nt{background:none!important;color:rgba(255,255,255,.86)!important;font-size:11px!important;z-index:4!important}'+
/* ブランドCM（24秒。音は、押したときだけ） */
'.tn #shindan{display:none!important}.tn #pin-intro{height:180vh!important}.tn #pin-ba{height:220vh!important}.tn #pin-heat{height:210vh!important}.tn #pin-hz{height:260vh!important}'+
'.tn-film{position:relative;margin:0;background:#141217;overflow:hidden;line-height:0}.tn-film video{display:block;width:100%;height:min(56.25vw,100vh);object-fit:cover}'+
'.tn-snd{position:absolute;left:clamp(18px,3vw,44px);bottom:clamp(18px,3vw,40px);z-index:2;display:inline-flex;align-items:center;gap:11px;min-height:46px;padding:0 20px 0 16px;border:1px solid rgba(255,255,255,.62);border-radius:999px;background:rgba(14,12,16,.46);color:#fff;font:500 14px/1 '+GT+';letter-spacing:.1em;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .25s,border-color .25s}.tn-snd:hover{background:rgba(14,12,16,.78);border-color:#fff}.tn-snd:focus-visible{outline:2px solid #fff;outline-offset:3px}.tn-snd svg{width:20px;height:20px;flex:none}.tn-snd .on{display:none}.tn-snd[aria-pressed="true"] .on{display:inline}.tn-snd[aria-pressed="true"] .off{display:none}'+
'.tn-fn{position:absolute;left:calc(clamp(18px,3vw,44px) + 160px);bottom:calc(clamp(18px,3vw,40px) + 15px);z-index:2;margin:0!important;color:rgba(255,255,255,.74)!important;font:400 11px/1.6 '+GT+'!important;letter-spacing:.04em}'+
'.tn footer .fl{color:#fff!important;font-size:34px!important;letter-spacing:.01em!important;line-height:1.2!important}.tn footer .fc a,.tn footer .fa,.tn footer .fa a,.tn footer .fb span{color:rgba(255,255,255,.82)!important}'+
/* 下のバー：右のボタンが切れていたのを直す */
'.tn .gbar{background:#FAF8F5!important;border:1px solid rgba(27,25,30,.12);border-radius:6px!important;box-shadow:0 8px 30px rgba(20,18,23,.16)!important;gap:18px!important;padding:10px 10px 10px 20px!important}.tn .gbar .gb-o,.tn .gbar .gb-ap{display:none!important}.tn .gbar p{font-size:12px!important;display:flex;flex-direction:column-reverse;min-width:0;color:var(--ink)!important}.tn .gbar p b{font-family:'+IN+'!important;font-weight:600!important;color:var(--ink)!important;font-size:25px!important;letter-spacing:-.01em!important;line-height:1.1!important}.tn .gbar p b s{color:#8b8691!important;font-weight:400!important}.tn .gbar p b small{display:none!important}.tn .gb-lim{background:none!important;color:var(--pink)!important;padding:0!important;font-size:12.5px!important;font-weight:700!important;line-height:1.5!important;white-space:nowrap}.tn .gbar a{flex:none;background:var(--pink)!important;border-radius:4px!important;font-weight:700!important;letter-spacing:.08em}'+
/* スマホ */
'@media (max-width:899px){.tn .salon .bigw{font-size:min(19.4vw,150px)!important}.tn-film video{height:177.78vw;max-height:100vh;max-height:100svh}.tn-snd{left:auto;right:14px;top:82px;bottom:auto;width:44px;height:44px;min-height:44px;padding:0;justify-content:center;white-space:nowrap}.tn-snd span{display:none}.tn-snd.pl{width:auto;padding:0 17px 0 13px}.tn-snd.pl span{display:inline}.tn-fn{right:0;left:0;bottom:14px;text-align:center!important}.tn .hs-img{height:37%!important}.tn .gsp-in{padding:26px 22px!important}.tn .gsp-p{text-align:left!important}.tn .gs-card,.tn .gs-card.cp{padding:26px 22px 22px!important}.tn .gs-pt{flex-direction:column;gap:6px!important}.tn .hwu-amt{gap:18px!important}.tn footer .fw{gap:34px 20px!important}.tn main h2,.tn main .h2,.tn .gs-h{font-size:min(7.8vw,34px)!important;text-align:left!important}.tn .lead,.tn .intro-l,.tn .hs-l,.tn .hwu-sc article,.tn .hwu-sc article p,.tn .salon .lead,.tn .salon .tmp,.tn .perk li,.tn .cf p,.tn .cf h3,.tn .cf .cs,.tn .dg-lead,.tn .ig .at,.tn .hs-t,.tn .sci-co p,.tn .split .co p,.tn .hwu-nt,.tn main .nt{text-align:left!important}.tn .btns{justify-content:flex-start!important}'+
 '.tn h1.hx-big{left:22px!important;right:16px!important;top:auto!important;bottom:calc(58px + 3vh + 122px)!important;transform:none!important;font-size:min(11.4vw,52px)!important}.tn .hx-main{left:22px!important}.tn .hx-fl{top:auto!important;bottom:120px!important;right:5vw!important;width:19vw!important}'+
 '.tn .bx.big2 span{font-size:min(8.4vw,38px)!important}.tn .intro-co{padding-left:26px!important;padding-right:26px!important}.tn .stack{font-size:19vw!important}.tn .ba-head{left:20px!important}.tn .ba-head .bx.big span{font-size:min(8vw,36px)!important}.tn .hs-t{font-size:min(9.4vw,42px)!important}'+
 '.tn .rvw-big b{font-size:22vw!important}.tn .hz-head .h2{font-size:min(6.6vw,28px)!important}.tn .ig .at{font-size:min(9.4vw,38px)!important}.tn .ig-row{grid-template-columns:repeat(3,1fr)!important;margin-left:-20px;margin-right:-20px;gap:3px!important}'+
 '.tn .sci:after{background:linear-gradient(0deg,rgba(11,10,13,.97) 34%,rgba(11,10,13,.5) 62%,rgba(11,10,13,.1) 88%)!important}'+
 '.tn .gbar{left:0!important;right:0!important;bottom:0!important;width:auto!important;max-width:none!important;border-width:1px 0 0!important;border-radius:0!important;box-shadow:none!important;padding:11px 12px calc(11px + env(safe-area-inset-bottom)) 20px!important}.tn .gbar p{flex:1}.tn .gbar p b s{font-size:12px!important}.tn .gbar a{width:46vw;height:56px!important;font-size:17px!important}'+
 '.tn footer{padding-bottom:130px!important}'+
 '.tn-tab{position:absolute;left:0;right:0;top:100%;display:grid;grid-template-columns:.7fr 1.5fr 1fr;height:42px;background:rgba(247,245,242,.96);border-top:1px solid rgba(27,25,30,.1);border-bottom:1px solid rgba(27,25,30,.1);transition:opacity .25s,visibility .25s}.tn-tab a{position:relative;display:flex;align-items:center;justify-content:center;font:500 13px/1 '+GT+';letter-spacing:.02em;color:rgba(27,25,30,.66)!important;text-decoration:none}.tn-tab a.on{color:var(--ink)!important;font-weight:700}.tn-tab a.on:after{content:"";position:absolute;left:14%;right:14%;bottom:-1px;height:2px;background:var(--pink)}.tn-tab.off{opacity:0;visibility:hidden}}'+
/* パソコン */
'@media (min-width:900px){html.en .tn h1.hx-big span.b1{margin-left:.26em!important}.tn-tab{display:none}.tn .gs .gs-k,.tn .gs .gs-h,.tn .gm-h,.tn .gm-d,.tn .gm-n{text-align:center!important}.tn .gs-pt{justify-content:center!important}.tn .sci::after{background:linear-gradient(90deg,rgba(11,10,13,.95) 0,rgba(11,10,13,.88) 34%,rgba(11,10,13,.34) 62%,rgba(11,10,13,0) 84%)!important}.tn main h2,.tn main .h2{font-size:clamp(32px,3.2vw,48px)!important}.tn .hz-head .h2{font-size:clamp(30px,3vw,44px)!important}.tn .hs-t{font-size:clamp(40px,4.6vw,76px)!important}.tn .bx.big2 span{font-size:clamp(32px,3.4vw,54px)!important}.tn .ba-head .bx.big span{font-size:clamp(30px,3vw,46px)!important}.tn h1.hx-big{left:4vw!important;right:auto!important;top:auto!important;bottom:calc(70px + 5vh + 128px)!important;transform:none!important;font-size:min(5.8vw,96px)!important}.tn .hx-main{left:4vw!important}.tn .rvw-big b{font-size:clamp(100px,13vw,200px)!important}.tn .ig .at{font-size:56px!important}.tn .gbar a{height:54px!important;padding:0 34px!important}.tn .gbar p b{font-size:26px!important}}';
/* 色だけを、前のビビッドなピンク・黄色に戻す。形・書体・余白・CM・短くした長さは、いまの洗練された見た目のまま（12/27 17:48 クライアントの希望、17:50〜17:54 志田さん）。大きな英字は、CMと同じ書体に */
c+='body.tn.pop .stack,body.tn.pop .hs-hc,body.tn.pop .hc,body.tn.pop .bigw,body.tn.pop .ig .at,body.tn.pop .hz-c,body.tn.pop .hz-c b,body.tn.pop .hz-card .n,body.tn.pop .rvw-big b,body.tn.pop .rvw-big span,body.tn.pop .hwu-n,body.tn.pop .hwu-st li>b,body.tn.pop .hwu-st b,body.tn.pop main .n,body.tn.pop .tm,body.tn.pop .cf h3{font-family:'+BM+'!important;font-weight:400!important;letter-spacing:.01em!important;font-optical-sizing:auto}body.tn.pop .gsp-off,body.tn.pop .gsp-off small,body.tn.pop .gcp-o,body.tn.pop .lnb-o,body.tn.pop .lnb-o b,body.tn.pop .lnb-o em{font-weight:500!important;letter-spacing:-.04em!important}body.tn.pop .seal b{font-family:'+BM+'!important;font-weight:600!important;letter-spacing:0!important}body.tn.pop .hz .k,body.tn.pop .hz .k:before{color:var(--ink)!important}@media (max-width:899px){body.tn.pop .salon .bigw{font-size:min(17.4vw,140px)!important}}body.tn.pop .hz .k:before{background:var(--ink)!important}body.tn.pop .k,body.tn.pop .gs .gs-k,body.tn.pop .gsp-k,body.tn.pop .gcp-k,body.tn.pop .rvw-k,body.tn.pop .lnb-k,body.tn.pop .hwu-lb,body.tn.pop .hwu-sub,body.tn.pop .ba-head .bx.q span,body.tn.pop .bas2 .lab b{font-weight:500!important}body.tn.pop #hd,body.tn.pop .tn-tab{background:rgba(255,255,255,.97)!important}body.tn.pop .lang span.on{color:var(--pink)!important}body.tn.pop .gbar{background:#fff!important}body.tn.pop .tick{background:var(--yel)!important}body.tn.pop .tick b{color:var(--ink)!important;font-weight:600!important}body.tn.pop .tick span{color:rgba(23,22,26,.5)!important}body.tn.pop .gcp{background:#17161A!important}body.tn.pop .gcp-k,body.tn.pop .gcp-t small{color:var(--yel)!important}body.tn.pop .gcp a{background:var(--pink)!important;color:#fff!important}body.tn.pop .intro .stk{background:var(--yel)!important}body.tn.pop .stack{color:var(--ink)!important}body.tn.pop .bx.tag span{color:var(--ink)!important}body.tn.pop .rvw{background:var(--pink)!important}body.tn.pop .rvw:before{display:block!important}body.tn.pop .gs{background:#17161A!important}body.tn.pop .gs:before{background:radial-gradient(circle,rgba(255,45,143,.28),transparent 62%)!important}body.tn.pop .gsp{background:var(--pink)!important}body.tn.pop .gsp-in{background:#17161A!important}body.tn.pop .gsp-k{color:var(--yel)!important}body.tn.pop .gs-card.sub .go{background:#17161A!important}body.tn.pop .hwu .k,body.tn.pop .hwu-lb,body.tn.pop .hwu-sub{color:var(--yel)!important}body.tn.pop .hwu-n{color:var(--pink)!important}body.tn.pop .hwu-st b,body.tn.pop .hwu-st li>b{color:var(--yel)!important}body.tn.pop .hwu-ic .a{stroke:var(--pink)!important}body.tn.pop .hz-card .n{color:var(--yel)!important}body.tn.pop .sci .k{color:var(--yel)!important}body.tn.pop .sci .k:before{background:var(--yel)!important}body.tn.pop .pkbg,body.tn.pop .pkbg .im{background:#F9C4DA!important}body.tn.pop .salon .k{color:var(--yel)!important}body.tn.pop .salon h2 em{color:var(--yel)!important}body.tn.pop .cf .btn{background:var(--yel)!important;color:var(--ink)!important;box-shadow:none!important}@supports (color:color-mix(in srgb,#000 50%,#fff)){body.tn.pop #pin-heat .k{color:color-mix(in srgb,#FF2D8F calc(100% - var(--h,0)*100%),#fff)!important}}';
var s=D.createElement('style');s.textContent=c;D.head.appendChild(s);
/* 英語に切り替えたとき、こちらで足した文・書きかえた文も英語になるように（サイトの辞書に足すだけ） */
var IE={'熱':'heat','で、':'\u200b','トップ':'Top','商品・使い方':'Hair Milk','使い方':'How to use','お知らせ':'News','お問い合わせ':'Contact','映像はイメージです（一部、生成映像）。':'Images are for illustration. Some footage is AI-generated.','\u00a52,772で購入する':'Buy for \u00a52,772','\u00a52,772で購入する\u3000\u2192':'Buy for \u00a52,772','新しいお知らせは、Instagramで。':'Our latest news is on Instagram.','#ヒートクチュール':'#HeatCouture','1回だけ':'One-time purchase','1回だけ購入する':'Buy once','定期便で購入する':'Subscribe','今すぐ購入':'Shop now','今すぐ購入する\u3000\u2192':'Shop now','今すぐ購入する':'Shop now','購入方法を見る \u2192':'See options','購入方法を見る':'See options','税込・公式限定':'tax incl., official shop only','公式オンラインショップ限定':'Official online shop only','期間限定！1.12（火）まで':'Until Jan 12 (Tue)','年末年始スペシャルプライス\u30001.12（火）23:59まで':'Holiday special price, until Jan 12 (Tue) 23:59 JST','オンラインストア':'Online store','お問い合わせフォームへ':'Contact form','お問い合わせフォームへ \u2192':'Contact form','カート':'Cart','マイページ':'My account','会社概要':'Company','プライバシーポリシー':'Privacy policy','特定商取引法に基づく表記':'Legal notice','一部の写真は生成画像です':'Some images are AI-generated'};
if(window.I18N)for(var ik in IE)if(!window.I18N[ik])window.I18N[ik]=IE[ik];
var tr=function(){if(window.LANG!=='en'||!window.I18N)return;var w=D.createTreeWalker(D.body,4),n;while((n=w.nextNode())){if(n.parentNode&&/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.nodeName))continue;if(n.__ja===undefined){if(!/[\u3040-\u30ff\u4e00-\u9fff]/.test(n.nodeValue))continue;n.__ja=n.nodeValue;}var k=n.__ja.trim(),e=window.I18N[k];if(e)n.nodeValue=n.__ja.replace(k,e);}};
/* 見出しの「熱」だけ、赤オレンジのグラデ */
if(!EN)$$('h1.hx-big span').forEach(function(e){if(e.innerHTML.indexOf('<em')<0)e.innerHTML=e.innerHTML.replace('熱','<em>熱</em>');});
/* メニューを日本語に。スマホは、いちばん上にいるときだけ3つの切り替えを出す */
if(!EN){var N={'top':'トップ','heat-couture':'ヒートクチュールとは','hair-milk':'商品・使い方'};$$('#hd nav a[data-nav]').forEach(function(a){if(N[a.getAttribute('data-nav')])a.textContent=N[a.getAttribute('data-nav')];});
 var hd=$('#hd'),t=D.createElement('div');t.className='tn-tab';t.innerHTML=['top','heat-couture','hair-milk'].map(function(k){return '<a href="#'+k+'" data-k="'+k+'">'+N[k]+'</a>';}).join('');if(hd){hd.appendChild(t);var cur=function(){var v=$('main.on[data-view]');v=v?v.getAttribute('data-view'):'top';$$('a',t).forEach(function(a){a.classList.toggle('on',a.getAttribute('data-k')===v);});t.classList.toggle('off',scrollY>60);};addEventListener('scroll',function(){t.classList.toggle('off',scrollY>60);},{passive:true});addEventListener('hashchange',function(){setTimeout(cur,60);});cur();}}
/* フッターも日本語に */
if(!EN){var F={'#top':'トップ','#heat-couture':'ヒートクチュールとは','#hair-milk':'ヘアミルク','#how-to-use':'使い方','#contact':'お問い合わせ'};$$('footer .fc a').forEach(function(a){var h=a.getAttribute('href')||'',n=F[h]||(/news\/list/.test(h)?'お知らせ':'');if(n)a.textContent=n;});}
/* 購入ボタンは、「1回だけ／定期便」を選べる商品ページへ（志田さん 12/27 14:17） */
var IT='https://grani-beauty.com/view/item/000000000001?utm_source=site&utm_medium=';
[['.gbar a','bar'],['.gcp a','strip'],['.split.pkbg .btn.pkb','product']].forEach(function(x){$$(x[0]).forEach(function(a){if(a.getAttribute('href')!=='#shop')return;a.href=IT+x[1];a.addEventListener('click',function(){try{fbq('trackCustom','SiteClickToShop',{plan:x[1]});}catch(e){}});});});
$$('.gs-card.sub').forEach(function(a){if(!/gp=sub/.test(a.href))a.href=a.href+(a.href.indexOf('?')<0?'?':'&')+'gp=sub';});
if(!EN)$$('.gs-card.one').forEach(function(a){var b=$('b',a),g=$('.go',a);if(b)b.textContent='1回だけ';if(g){g.className='go';g.textContent='1回だけ購入する';}});
if(!EN)$$('.gs-card.sub .go').forEach(function(g){g.textContent='定期便で購入する';});
/* 楽天・Amazonのリンクが検索結果に飛んでいた所を、商品ページに */
$$('a.st-b').forEach(function(a){if(/search\.rakuten/.test(a.href))a.href='https://item.rakuten.co.jp/grani-beauty/grani-hm-001/';else if(/amazon\.co\.jp\/s\?/.test(a.href))a.href='https://www.amazon.co.jp/dp/B0HCKTNK8C';});
/* ボタンの矢印が2つ並んでいた所 */
$$('.btn').forEach(function(b){var t=b.lastChild;if(t&&t.nodeType===3&&/[\s\u3000]*\u2192[\s\u3000]*$/.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(/[\s\u3000]*\u2192[\s\u3000]*$/,'');});
$$('.ig .lead').forEach(function(p){p.innerHTML=p.innerHTML.replace('#ヒートクチュール','<span>#ヒートクチュール</span>');});
/* サイトが長すぎるので、髪質の診断は出さない（志田さん 12/27 17:12）。診断へ飛ぶボタンも一緒に */
$$('a[href="#shindan"]').forEach(function(a){var q=a.parentNode;(q&&q.children.length===1?q:a).style.setProperty('display','none','important');});
/* 「HEAT COUTURE」の大きな文字は、見出しが出るところで消えていく */
var pi=$('#pin-intro');if(pi){var sk=pi.firstElementChild,kf=function(){var r=pi.getBoundingClientRect(),q=-r.top/Math.max(1,pi.offsetHeight-innerHeight);sk.style.setProperty('--k',Math.max(0,Math.min(1,(q+.04)/.18)).toFixed(3));};addEventListener('scroll',kf,{passive:true});addEventListener('resize',kf);kf();}
/* 商品のところの価格：30%OFFの間（〜1/12 23:59）は、下のバーと同じ価格に */
if(Date.now()<Date.parse('2027-01-13T00:00:00+09:00'))$$('p.price b,p.bo-p b').forEach(function(b){if(/^\u00a53,960$/.test(b.textContent.trim()))b.innerHTML='<s>\u00a53,960</s>\u00a52,772';});
/* ブランドCM：近づいたら読み込み、見えている間だけ動かす。音は押したときだけ、最初から。英語ページは文字なしの映像 */
var bf=$('main[data-view="top"] .hx');if(bf&&!$('.tn-film')){var fs=D.createElement('section'),mq=matchMedia('(max-width:899px)'),fv=D.createElement('video'),nm=function(){return (EN?'brand_':'cm_')+(mq.matches?'sp':'pc');},fn=nm();fs.className='tn-film';fs.setAttribute('aria-label',EN?'GRANI brand film':'GRANI ブランドCM');fv.muted=true;fv.loop=true;fv.setAttribute('muted','');fv.setAttribute('playsinline','');fv.preload='none';fv.poster=B+fn+'.jpg';fs.appendChild(fv);bf.parentNode.insertBefore(fs,bf.nextSibling);
 var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,ld=function(){if(!fv.src){fv.src=B+fn+'.mp4';fv.load();}},pl=function(){var p=fv.play();if(p&&p.catch)p.catch(function(){});};
 var sw=function(){var n=nm();if(n===fn)return;fn=n;fv.poster=B+fn+'.jpg';if(fv.src){var t=fv.currentTime,on=!fv.paused;fv.src=B+fn+'.mp4';fv.load();fv.addEventListener('loadedmetadata',function f(){fv.removeEventListener('loadedmetadata',f);try{fv.currentTime=t;}catch(e){}if(on)pl();});}};if(mq.addEventListener)mq.addEventListener('change',sw);else if(mq.addListener)mq.addListener(sw);
 if(!EN){var sb=D.createElement('button');sb.type='button';sb.className='tn-snd';sb.setAttribute('aria-pressed','false');sb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.4L12 18.5v-13L7.4 9.5z"/><path class="off" d="M16 9.6l4.8 4.8M20.8 9.6L16 14.4"/><path class="on" d="M15.4 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4"/></svg><span></span>';var st=$('span',sb),lb=function(){var en=window.LANG==='en';st.textContent=still&&fv.paused?(en?'Play':'再生する'):fv.muted?(en?'Sound on':'音を出す'):(en?'Sound off':'音を消す');sb.setAttribute('aria-pressed',String(!fv.muted));sb.setAttribute('aria-label',st.textContent);sb.classList.toggle('pl',!!(still&&fv.paused));};lb();var lg=$('#lang');if(lg)lg.addEventListener('click',lb);
  sb.addEventListener('click',function(){ld();if(fv.muted){fv.muted=false;try{fv.currentTime=0;}catch(e){}pl();}else fv.muted=true;lb();});fs.appendChild(sb);
  var nt=D.createElement('p');nt.className='tn-fn';nt.textContent='映像はイメージです（一部、生成映像）。';fs.appendChild(nt);}
 if(!still&&'IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e.some(function(z){return z.isIntersecting;})){o.disconnect();ld();}},{rootMargin:'1200px 0px'}).observe(fs);
  new IntersectionObserver(function(e){e.forEach(function(z){if(z.isIntersecting)pl();else fv.pause();});},{threshold:.15}).observe(fs);}}
/* 蛍光の黄色が焼きこまれた動画を、同じ場面のアイボリー版に */
var v=$('.intro-ph.iv video');if(v){v.src=B+'windy.mp4';v.muted=true;v.loop=true;v.setAttribute('playsinline','');var p=v.play();if(p&&p.catch)p.catch(function(){});}
/* クチコミの注記など、暗い背景に沈んでいた文字の色は上のスタイルで直す。Instagramは本物の最新の投稿に */
var ig=$('main[data-view="top"] .ig')||$('.ig'),row=ig&&$('.ig-row',ig);
if(row){var at=$('.at',ig);if(at)at.textContent='@grani.beauty';
 var go=function(){if(go.d)return;go.d=1;fetch(B+'ig.json?'+Math.floor(Date.now()/600000)).then(function(r){return r.json();}).then(function(j){if(!j||!j.length)return;row.innerHTML=j.slice(0,6).map(function(x){return '<a href="'+x.u+'" target="_blank" rel="noopener"><img src="'+B+'ig/'+x.i+'" width="480" height="640" alt="'+String(x.t||'Instagramの投稿').replace(/[<>"&]/g,'')+'" loading="lazy"></a>';}).join('');}).catch(function(){});};
 if('IntersectionObserver' in window)new IntersectionObserver(function(e,o){if(e.some(function(z){return z.isIntersecting;})){o.disconnect();go();}},{rootMargin:'900px 0px'}).observe(row);else go();}
tr();
}

/* ==================== 新しい見た目 ==================== */
function g2(){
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
'.g2 img,.g2 video{display:block;width:100%;height:auto}.g2 picture{display:block}.g2 a{color:inherit;text-decoration:none}'+
'.g2 h1,.g2 h2,.g2 .q-mj{font-family:var(--mj);font-weight:500;letter-spacing:.05em;line-height:1.5;font-feature-settings:"palt" 1}'+
'.g2 h2{font-size:29px}.g2 sup{font-size:.36em;font-family:var(--gt);vertical-align:super;line-height:0;letter-spacing:0;margin-left:.1em}'+
'.g2 .q-ey{display:flex;align-items:center;gap:12px;font-family:var(--en);font-weight:400;font-size:11px;line-height:1;letter-spacing:.32em;color:var(--pk);margin-bottom:22px}.g2 .q-ey:before{content:"";width:20px;height:1px;background:currentColor}'+
'.g2 .q-nt{font-size:11px;line-height:1.7;letter-spacing:.02em;color:var(--sub)}'+
'.g2 .q-bt,.g2b .q-bt{display:flex;align-items:center;justify-content:center;width:100%;height:64px;border:0;border-radius:3px;background:var(--cta);color:#fff!important;font-family:var(--gt);font-weight:700;font-size:18px;letter-spacing:.12em;text-indent:.12em;cursor:pointer;-webkit-appearance:none;transition:opacity .2s}.g2 .q-bt.q-ln{height:56px;font-weight:500;font-size:16px;background:none;border:1px solid var(--ink);color:var(--ink)!important}.q-bt[aria-busy=true]{opacity:.55;pointer-events:none}'+
'.g2 .q-pr{display:flex;align-items:baseline;gap:8px;font-family:var(--en);font-weight:300;font-size:36px;line-height:1.1;letter-spacing:0}.g2 .q-pr small{font-family:var(--gt);font-size:12px;font-weight:400;letter-spacing:.04em}.g2 .q-pr s{font-size:15px;color:var(--sub);margin-left:4px}'+
'.g2 .q-sale{margin-top:10px;font-size:14px;line-height:1.7;color:var(--pk)}'+
/* 最初の画面 */
'.g2-hd{position:fixed;left:0;right:0;top:0;z-index:90;display:flex;align-items:center;justify-content:space-between;height:60px;padding:0 12px 0 20px;background:#F7F5F2;border-bottom:1px solid rgba(42,39,48,.1)}.g2 .g2-hd a{color:var(--ink)}.g2-hd .q-lg{font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:21px;line-height:1;letter-spacing:.02em}.g2-hd .q-ct{display:flex;align-items:center;justify-content:center;width:44px;height:44px}.g2-hd svg{width:23px;height:23px;display:block}.g2-hd .q-bu{display:none}'+
'.g2-hero{position:relative;margin-top:60px;height:calc(100svh - 60px);min-height:500px;max-height:880px;overflow:hidden;background:#8d8b90}.g2-hero .q-sl{position:absolute;inset:0;opacity:0;transition:opacity 1.4s ease}.g2-hero .q-sl.on{opacity:1}.g2-hero .q-sl img{width:100%;height:100%;object-fit:cover}.g2-hero:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(24,22,28,0) 44%,rgba(24,22,28,.62) 100%)}.g2-hero .q-dt{position:absolute;right:12px;top:42%;z-index:2;display:grid;gap:7px}.g2-hero .q-dt i{width:2px;height:20px;background:rgba(255,255,255,.5);transition:background .4s,height .4s}.g2-hero .q-dt i.on{height:34px;background:#fff}'+
'.g2-hero .q-tx{position:absolute;left:26px;right:26px;bottom:calc(80px + 28px + env(safe-area-inset-bottom));z-index:2;color:#fff}.g2-hero h1{font-size:min(11.6vw,54px);line-height:1.36}.g2-hero .q-sb{margin-top:12px;font-size:14px;letter-spacing:.08em}.g2-hero .q-nt{margin-top:10px;color:rgba(255,255,255,.82)}.g2-hero .q-rv{display:flex;align-items:baseline;gap:7px;margin:20px 0 0;padding:0;border:0;background:none;color:inherit;font-family:inherit;font-size:13px;line-height:1;letter-spacing:.03em;text-align:left;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}.g2-hero .q-rv b{font-family:var(--en);font-weight:300;font-size:30px;line-height:1;letter-spacing:-.01em}.g2-hero .q-rv i{font-family:var(--en);font-style:normal;font-weight:400;font-size:13px;margin-right:5px}'+
/* ビフォーアフター */
'.g2-ba{padding:84px 26px 78px}.g2 .g2-ba picture{display:contents}.g2-ba source{display:none}.g2-ba .q-ba{position:relative;margin:28px -26px 14px;aspect-ratio:4/5;overflow:hidden;background:#f2b63e;touch-action:pan-y;cursor:ew-resize;-webkit-user-select:none;user-select:none}.g2-ba .q-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}.g2-ba .q-af{-webkit-clip-path:inset(0 0 0 var(--x));clip-path:inset(0 0 0 var(--x))}.g2-ba .q-hl{position:absolute;top:0;bottom:0;left:var(--x);width:1px;background:#fff}.g2-ba .q-hl:after{content:"";position:absolute;left:50%;top:56%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.94) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 46 46%27 fill=%27none%27 stroke=%27%232A2730%27 stroke-width=%271.3%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M18 17l-6 6 6 6M28 17l6 6-6 6%27/%3E%3C/svg%3E") center/46px}.g2-ba .q-lb{position:absolute;left:18px;top:16px;font-size:13px;line-height:1.6;color:var(--ink)}.g2-ba .q-lb b{display:block;font-family:var(--en);font-weight:400;font-size:11px;letter-spacing:.24em}.g2-ba .q-lb.q-r{left:auto;right:18px;text-align:right}.g2-ba .q-lb.q-r b{margin-right:-.24em}'+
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
'@media (min-width:900px){.g2 h2{font-size:42px;line-height:1.55}.g2 .q-ey{margin-bottom:26px}'+
'.g2-hd{height:72px;padding:0 4vw}.g2-hd .q-lg{font-size:23px;margin-right:auto}.g2-hd .q-bu{display:flex;align-items:center;gap:22px;margin-right:16px}.g2-hd .q-bu p{display:flex;align-items:baseline;gap:5px;color:var(--ink);line-height:1}.g2-hd .q-bu b{font-family:var(--en);font-weight:600;font-size:23px;letter-spacing:-.01em}.g2-hd .q-bu small{font-size:11px}.g2-hd .q-bu span{margin-left:12px;font-size:13px;font-weight:700;color:var(--cta)}.g2-hd .q-bu .q-bt{width:168px;height:46px;font-size:16px}.g2lp .g2b{display:none!important}'+
'.g2-hero{margin-top:72px;height:calc(100vh - 72px);min-height:520px;max-height:900px;background:var(--iv)}.g2-hero:after{display:none}.g2-hero .q-ph{position:absolute;left:46%;right:0;top:0;bottom:0;overflow:hidden}.g2-hero .q-dt{right:22px}.g2-hero .q-tx{left:7vw;right:auto;bottom:auto;top:50%;transform:translateY(-54%);color:var(--ink)}.g2-hero h1{font-size:min(5.8vw,96px)}.g2-hero .q-sb{margin-top:22px;font-size:17px}.g2-hero .q-nt{margin-top:14px;color:var(--sub)}.g2-hero .q-rv{margin-top:34px;font-size:14px}.g2-hero .q-rv b{font-size:40px}.g2-hero .q-rv i{font-size:16px}'+
'.g2-item,.g2-how{display:grid;grid-template-columns:54% 46%;align-items:stretch}.g2-how{grid-template-columns:46% 54%}.g2-item picture,.g2-how picture{position:relative;display:block;min-height:min(100vh - 72px,780px)}.g2-item picture img,.g2-how picture img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.g2-how picture{order:2}.g2-how picture img{object-position:50% 22%}.g2-item .q-in,.g2-how .q-in{align-self:center;width:min(430px,36vw);margin:0 auto;padding:56px 0}.g2-item h2{font-size:32px}.g2-item .q-of{font-size:min(7.4vw,104px)}.g2-item .q-pr{font-size:min(4.4vw,62px)}.g2-how li{font-size:17px;padding:16px 0}'+
'.g2-ba{padding:0;background:#fff}.g2-ba .q-w{display:grid;grid-template-columns:1fr auto;grid-template-rows:1fr auto;height:min(100vh - 72px,820px);min-height:540px}.g2-ba .q-hd{align-self:end;padding:0 3vw 0 7vw}.g2-ba .q-nt{align-self:end;padding:0 3vw 44px 7vw}.g2-ba .q-hd{align-self:center;margin-top:60px}.g2-ba .q-ba{grid-column:2;grid-row:1/span 2;margin:0;aspect-ratio:4/3;height:100%;max-width:70vw;display:grid;grid-template-columns:1fr 1fr;gap:2px;cursor:default;background:#fff}.g2-ba .q-ba img{position:relative;height:100%;min-height:0;object-position:50% 0}.g2-ba .q-af{-webkit-clip-path:none;clip-path:none}.g2-ba .q-hl{display:none}.g2-ba .q-lb{left:26px;top:24px;font-size:14px}.g2-ba .q-lb.q-r{left:calc(50% + 27px);right:auto;text-align:left}'+
'.g2-why{padding:86px 0}.g2-vo,.g2-or,.g2-qa{padding:110px 0}.g2-why .q-w,.g2-vo .q-w,.g2-or .q-w,.g2-qa .q-w{width:min(1120px,86vw);margin:0 auto}.g2-why .q-w{display:grid;grid-template-columns:1fr min(540px,40vw,calc(100vh - 190px));grid-template-rows:auto auto 1fr;column-gap:7vw;align-items:start}.g2-why .q-hd{grid-column:1;grid-row:1}.g2-why figure{grid-column:2;grid-row:1/span 3;margin:0;align-self:center}.g2-why dl{grid-column:1;grid-row:2;margin-top:36px}.g2-why .q-nt{grid-column:1;grid-row:3}'+
'.g2-vo .q-sc{font-size:84px}.g2-vo .q-bq{display:grid;grid-template-columns:repeat(3,1fr);gap:56px;margin-top:20px}.g2-vo blockquote p{font-size:19px}'+
'.g2-or .q-ops{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:40px}.g2-or .q-op,.g2-or .q-op.q-mn{display:flex;flex-direction:column;margin:0!important;padding:38px 40px 40px;border:1px solid var(--ln);border-radius:4px}.g2-or .q-op.q-mn{border:2px solid var(--cta);padding:37px 39px 39px}.g2-or .q-mn+.q-op{border-top:1px solid var(--ln);padding-top:38px}.g2-or .q-op .q-pr,.g2-or .q-mn .q-pr{font-size:48px}.g2-or .q-op .q-bt{height:64px;margin-top:auto}.g2-or .q-op .q-bt:before{content:none}.g2-or .q-op>*:nth-last-child(2){margin-bottom:26px}.g2-or .q-ml{margin-top:40px}.g2-qa .q-w{max-width:860px}'+
'.g2b .q-in{padding:14px 24px}}';

function style(t){var s=D.createElement('style');s.textContent=t;D.head.appendChild(s);}
function fonts(all){ /* 使う文字だけを読む（iPhoneは最初から入っている明朝を使う） */
 var a=D.createElement('link');a.rel='stylesheet';a.href='https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&display=swap&text='+encodeURIComponent((all?'JZabcdefghijklmnopqrstuvwxyz@':'')+'ABCDEFGHIKLMNOPQRSTUVWXY0123456789¥,.%/ ×&');D.head.appendChild(a);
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
var HOW='<section class="g2-how"><picture><img src="'+B+'how.jpg" width="1067" height="1334" alt="濡れた髪に手をあてるモデル" loading="lazy"></picture><div class="q-in"><p class="q-ey">HOW TO USE</p><h2>濡れ髪に、<br>これだけ。</h2><ol><li><b>1</b>タオルドライ</li><li><b>2</b>髪全体になじませる</li><li><b>3</b>ドライヤーで乾かす</li></ol><p class="q-am">1回の量は、<span class="q-nb">ミディアムでパール1〜2粒、</span><span class="q-nb">ロングで500円玉ほど。</span></p></div></section>'+
 '<section class="g2-vo"><div class="q-w"><p class="q-ey">VOICE</p><p class="q-sc">5.7<small>/ 7</small></p><p class="q-sd">@cosme クチコミ187件の平均</p><div class="q-bq">'+
  '<blockquote><p><span class="q-nb">乳液のように</span><span class="q-nb">なめらかに伸びて、</span><span class="q-nb">熱を当てると</span><span class="q-nb">まとまりやすい。</span></p><cite>40代・@cosme</cite></blockquote><blockquote><p><span class="q-nb">乾かしたあとの</span><span class="q-nb">収まりがよく、</span><span class="q-nb">雨の日も</span><span class="q-nb">なめらかなまま。</span></p><cite>40代・購入品</cite></blockquote><blockquote><p><span class="q-nb">みずみずしいクリーム。</span><span class="q-nb">ドライヤーのあと、</span><span class="q-nb">しっとり自然なツヤ。</span></p><cite>30代・@cosme</cite></blockquote></div>'+
  '<p class="q-nt">クチコミを要約して掲載しています（原文ではありません）。<span class="q-nb">個人の感想です。</span></p></div></section>';
var ITEMS='<section class="g2-item"><picture><source media="(min-width:900px)" srcset="'+B+'item_pc.jpg"><img src="'+B+'item.jpg" width="1068" height="1335" alt="GRANI シルキーモイスト ヘアミルク" loading="lazy"></picture><div class="q-in"><h2>シルキーモイスト<br>ヘアミルク</h2><p class="q-vol">200ml</p>'+
  (SALE?'<p class="q-of">30%OFF</p><p class="q-od">年末年始だけ。1/12（火）23:59まで</p>':'')+'<p class="q-pr">\u00a5'+PR+'<small>税込</small>'+(SALE?'<s>\u00a53,960</s>':'')+'</p><p class="q-fr">'+FREE+'</p><button type="button" class="q-bt" data-g2="item">購入する</button><p class="q-ap">Amazon Payなら、<span class="q-nb">住所もカード番号も入力なし。</span></p></div></section>';
function ORDER(u){return '<section class="g2-or" id="g2-order"><div class="q-w"><p class="q-ey">ORDER</p><h2>ご購入</h2><div class="q-ops"><div class="q-op q-mn"><p class="q-nm">1回だけ</p><p class="q-pr">\u00a5'+PR+'<small>税込</small>'+(SALE?'<s>\u00a53,960</s>':'')+'</p>'+(SALE?'<p class="q-ds">30%OFF　1/12（火）23:59まで</p>':'<p class="q-ds">まずは1本、試したい方に</p>')+'<p class="q-fr">'+FREE+'</p><button type="button" class="q-bt" data-g2="order">購入する</button></div>'+
  '<div class="q-op"><p class="q-nm">定期便</p><p class="q-pr">\u00a53,000<small>税込／回</small></p><p class="q-ds">自動でお届け。毎回24%OFF・送料無料</p><a class="q-bt q-ln" href="'+u+'" data-g2sub>定期便を見る</a></div></div>'+
  '<p class="q-ml">ほかのお店でも買えます<br><a href="https://item.rakuten.co.jp/grani-beauty/grani-hm-001/" target="_blank" rel="noopener">楽天市場</a><span>|</span><a href="https://www.amazon.co.jp/dp/B0HCKTNK8C" target="_blank" rel="noopener">Amazon</a><span>|</span><a href="https://www.qoo10.jp/g/1207680147" target="_blank" rel="noopener">Qoo10</a></p></div></section>';}
var BAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8.5h14l-1 12H6z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/></svg>';
var BA='<section class="g2-ba"><div class="q-w"><div class="q-hd"><p class="q-ey">BEFORE / AFTER</p><h2>パサつきから、<br>まとまる髪へ。</h2></div><figure class="q-ba" style="--x:50%"><picture><source media="(min-width:900px)" srcset="'+B+'bn1_pc.jpg"><img src="'+B+'bn1.jpg" alt="ドライヤー前：パサついて広がった髪のイメージ" loading="lazy" draggable="false"></picture><picture><source media="(min-width:900px)" srcset="'+B+'bn2_pc.jpg"><img class="q-af" src="'+B+'bn2.jpg" alt="ドライヤー後：まとまったツヤのある髪のイメージ" loading="lazy" draggable="false"></picture><span class="q-lb"><b>BEFORE</b>ドライヤー前</span><span class="q-lb q-r"><b>AFTER</b>ドライヤー後</span><span class="q-hl"></span></figure><p class="q-nt">写真はイメージです（ドライヤー前の髪は生成画像）。<span class="q-nb">仕上がりには個人差があります。</span></p></div></section>';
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
 fonts();style(css+'body{background:#F4F1ED!important}#hd,#lpbar,.rail,.prog,#ld,main[data-view]:not(.g2){display:none!important}main.g2{display:block!important}.lpft{background:#2A2730!important;padding:64px 26px 130px!important}.lpft .lgo{background:none!important;color:#fff!important;-webkit-text-fill-color:#fff;font-weight:800!important;font-size:20px!important;margin:0!important}.lpft nav{display:flex;flex-direction:column;align-items:flex-start;gap:12px!important;margin:30px 0!important}.lpft nav button{border:0!important;background:none!important;padding:0!important;font-size:13px!important;font-weight:400!important;color:rgba(255,255,255,.78)!important;border-radius:0!important}.lpft address{font-size:12px!important;line-height:1.9;letter-spacing:.02em}.lpft .lgo,.lpft nav,.lpft address,.lpft .cp{padding-left:0!important}@media (min-width:900px){.lpft{padding:70px 7vw 60px!important}}');
 D.body.classList.add('g2lp');
 var m=D.createElement('main');m.className='g2';
 m.innerHTML=
 '<header class="g2-hd"><a class="q-lg" href="https://grani-beauty.com/">GRANI</a><div class="q-bu"><p><b>\u00a5'+PR+'</b><small>税込</small>'+(SALE?'<span>30%OFF　1/12（火）まで</span>':'')+'</p><button type="button" class="q-bt" data-g2="head">購入する</button></div><a class="q-ct" href="'+CART+'" aria-label="カート">'+BAG+'</a></header>'+
 '<section class="g2-hero"><div class="q-ph">'+[['h0664','68% 20%','長い黒髪を広げたモデル'],['h1093','50% 25%',''],['h1316','50% 30%',''],['h1035','62% 25%','']].map(function(x,i){return '<div class="q-sl'+(i?'':' on')+'"><img '+(i?'data-s':'fetchpriority="high" src')+'="'+P+x[0]+'.jpg" alt="'+x[2]+'" style="object-position:'+x[1]+'"></div>';}).join('')+'<div class="q-dt" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div></div>'+
  '<div class="q-tx"><h1>熱で、<br>髪を補修<sup>※</sup>。</h1><p class="q-sb">乾かす時間が、ケアになる。</p><p class="q-nt">'+NOTE+'</p><button type="button" class="q-rv" aria-label="@cosme クチコミ187件の平均 7点中5.7。クチコミを読む"><b>5.7</b><i>/ 7</i><span>@cosme クチコミ187件の平均</span></button></div></section>'+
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
 slides($('.g2-hero'));wipe();clip($('.g2-hero img'));var rvb=$('.g2-hero .q-rv');if(rvb)rvb.addEventListener('click',function(){var t=$('.g2-vo');if(t)scrollTo({top:t.getBoundingClientRect().top+scrollY-20,behavior:'smooth'});});
 $$('.lpft .cp span').forEach(function(s){s.textContent=s.textContent.replace('?? 2026','\u00a9 2026');});
}

/* ---------- 商品ページ ---------- */
function item(){
 var g=$('#gxs'),buy=$('.buy',g),row=$('.ms-row',buy),pt=$('.pt',buy),one=$('a.atb.ms-one',row)||$('a.atb',row),sb=$('a.atb.ms-sub',row);
 fonts();D.body.classList.add('g2i');shopHead(2);
 style(css+SHD+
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

/* ショップ共通の上の帯：LP・公式と同じ、細い日本語のメニューにそろえる（商品ページ・カート） */
var SHD='.gx-hd{box-sizing:border-box;height:69px!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:#F7F5F2!important;border-bottom:1px solid rgba(27,25,30,.1)!important;box-shadow:none!important}.gx-hd>.gx-in,.gx-hd>.gx-dr{display:none!important}'+
 '.gh{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;height:68px;padding:0 10px 0 16px}.gh a,.gh-t a{text-decoration:none!important}.gh-lg{font:900 24px/1.9 Montserrat,"Helvetica Neue",Arial,sans-serif!important;letter-spacing:.01em!important;color:#CF2C74!important}.gh-r,.gh-i{display:flex;align-items:center}.gh-n{display:none}'+
 '.gh-i a{display:flex;align-items:center;justify-content:center;width:44px;height:44px;color:#1B191E!important}.gh-i a:hover{color:#CF2C74!important}.gh-i svg{display:block;width:23px;height:23px;stroke-width:1.4}'+
 '.gh-t{position:absolute;left:0;right:0;top:68px;display:grid;grid-template-columns:.7fr 1.5fr 1fr;height:42px;background:#F7F5F2;border-top:1px solid rgba(27,25,30,.1);border-bottom:1px solid rgba(27,25,30,.1);transition:opacity .25s,visibility .25s}.gh-t.off{opacity:0;visibility:hidden}.gh-t a{position:relative;display:flex;align-items:center;justify-content:center;font:500 13px/1 "Hiragino Sans","Noto Sans JP",sans-serif;letter-spacing:.02em;color:rgba(27,25,30,.66)!important}.gh-t a.on{color:#1B191E!important;font-weight:700}.gh-t a.on:after{content:"";position:absolute;left:14%;right:14%;bottom:-1px;height:2px;background:#CF2C74}'+
 '.gx-ft{background:#1B191E!important}.gx-ft .gx-fl{color:#fff!important;font-weight:900!important;font-size:34px!important;line-height:1.2!important;letter-spacing:.01em!important;text-align:left!important}'+
 '@media (max-width:899px){body.g2i,body.g2c{padding-top:51px!important}}'+
 '@media (min-width:900px){.gh{padding:0 52px 0 64px}.gh-t{display:none}.gh-r{gap:28px}.gh-n{display:flex;align-items:center;gap:clamp(18px,2.6vw,36px)}.gh-n a{position:relative;padding:4px 0;font:500 14px/1.9 "Hiragino Sans","Noto Sans JP",sans-serif;letter-spacing:.04em;color:#1B191E!important}.gh-n a:after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;background:#CF2C74;transform:scaleX(0);transform-origin:left;transition:transform .3s}.gh-n a.on:after,.gh-n a:hover:after{transform:none}}';
/* お店のページ（商品・カート）のヘッダーを、公式サイトのいまのヘッダーと同じ形にそろえる（志田さん 12/27 14:33） */
function shopHead(on){var N={'/':'トップ','/#heat-couture':'ヒートクチュールとは','/view/item/000000000001':'ヘアミルク','/view/news/list':'お知らせ','/view/member/mypage':'マイページ','/view/cart':'カート'},h=$('.gx-hd');
 $$('.gx-ft .gx-fc:first-of-type a').forEach(function(a){var u=a.getAttribute('href')||'',n=N[u]||(/email/.test(u)?'お問い合わせ':'');if(n)a.textContent=n;});
 if(!h||$('.gh',h))return;
 var L=[['/','トップ'],['/#heat-couture','ヒートクチュールとは'],['/#hair-milk','商品・使い方']].map(function(x,i){return '<a href="'+x[0]+'"'+(on===i?' class="on"':'')+'>'+x[1]+'</a>';}).join(''),d=D.createElement('div'),t=D.createElement('nav');
 d.className='gh';d.innerHTML='<a class="gh-lg" href="/">GRANI</a><div class="gh-r"><nav class="gh-n" aria-label="メニュー">'+L+'</nav><div class="gh-i"></div></div>';
 t.className='gh-t';t.setAttribute('aria-label','メニュー');t.innerHTML=L;h.appendChild(d);h.appendChild(t);
 $$('.gx-ic a[aria-label]',h).forEach(function(a){$('.gh-i',d).appendChild(a);});
 var f=function(){t.classList.toggle('off',scrollY>60);};addEventListener('scroll',f,{passive:true});f();}

/* ---------- カート ---------- */
function cart(){
 fonts();D.body.classList.add('g2c');
 style(css+SHD+'body.g2c{background:#F4F1ED!important;--ink:#2A2730;--sub:#6A6570;--cta:#E0247D;--ln:rgba(42,39,48,.16);--gt:"Hiragino Sans","Noto Sans JP",sans-serif;--en:Inter,"Helvetica Neue",Arial,sans-serif;color:var(--ink)}#makeshop-amazon-button-floating-widget{display:none!important}'+
 '.g2c .main-contents{width:auto!important;max-width:1120px!important;margin:0 auto!important;padding:0 20px 70px!important;font-family:var(--gt)!important}.g2c .main-contents *{box-sizing:border-box}'+
 '.g2c .cart-title{display:block!important;width:auto!important;margin:30px 0 18px!important;padding:0!important;text-align:left!important;border:0!important}.g2c .cart-title:before,.g2c .cart-title:after,.g2c .section-title-deco:before,.g2c .section-title-deco:after{content:none!important;display:none!important}.g2c .section-title-deco{display:block!important;margin:0!important;padding:0!important;font-family:"Hiragino Mincho ProN","Noto Serif JP",serif!important;font-weight:500!important;font-size:27px!important;line-height:1.5!important;letter-spacing:.05em!important;color:var(--ink)!important;text-align:left!important}'+
 '.g2c .cart-inner-list{display:block;margin:0!important;padding:0!important;border:0!important}.g2c .cart-list-head{display:none!important}.g2c .cart-list{list-style:none;margin:0!important;padding:0!important;border:0!important;border-top:1px solid var(--ln)!important}'+
 /* 商品の行：写真｜名前・数量｜金額 */
 '.g2c .cart-list-item{display:grid!important;grid-template-columns:104px minmax(0,1fr) auto;grid-template-areas:"im nm nm" "im qt pr" "im dl dl";gap:6px 18px;align-items:center;width:auto!important;margin:0!important;padding:22px 0 18px!important;border:0!important;border-bottom:1px solid var(--ln)!important;background:none!important}.g2c .cart-list-info,.g2c .cart-list-wrap,.g2c .cart-list-unit-wrap{display:contents!important}'+
 '.g2c .cart-list-image{grid-area:im;align-self:start;width:104px!important;height:auto!important;margin:0!important;padding:0!important;border:0!important;background:#ECE8E2}.g2c .cart-list-image img{display:block!important;width:104px!important;height:130px!important;max-width:none!important;max-height:none!important;object-fit:cover!important;border:0!important}'+
 '.g2c .cart-list-detail{grid-area:nm;width:auto!important;margin:0!important;padding:0!important}.g2c .cart-list-name,.g2c .cart-list-name a{margin:0!important;font-family:var(--gt)!important;font-weight:500!important;font-size:15.5px!important;line-height:1.6!important;letter-spacing:.02em!important;color:var(--ink)!important;text-decoration:none!important}.g2c-u{margin:4px 0 0!important;font-size:13px!important;line-height:1.6!important;color:var(--sub)!important}.g2c-u s{margin-left:.6em;opacity:.8}'+
 '.g2c .cart-list-quantity{grid-area:qt;display:flex!important;align-items:center!important;justify-content:flex-start!important;width:auto!important;margin:8px 0 0!important;padding:0!important}.g2c-q{display:flex;height:44px;border:1px solid rgba(42,39,48,.34);border-radius:3px;background:#fff;overflow:hidden}.g2c-q button{width:42px;border:0;background:none;font:300 21px/1 var(--en);color:var(--ink);cursor:pointer}.g2c-q button:disabled{color:rgba(42,39,48,.28);cursor:default}.g2c-q label{display:block!important;width:38px!important;margin:0!important;padding:0!important}.g2c-q input{display:block!important;width:38px!important;height:42px!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background:none!important;font:500 17px/42px var(--en)!important;text-align:center!important;color:var(--ink)!important}.g2c .cart-quantity-btn{position:absolute!important;width:1px!important;height:1px!important;min-width:0!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;padding:0!important;border:0!important}.g2c-b{opacity:.45;pointer-events:none}'+
 '.g2c .cart-list-price{grid-area:pr;width:auto!important;margin:8px 0 0!important;padding:0!important;text-align:right!important}.g2c .cart-list-total-price{margin:0!important;font-family:var(--en)!important;font-weight:500!important;font-size:21px!important;line-height:1.3!important;letter-spacing:-.01em!important;color:var(--ink)!important}.g2c .cart-list-unit-price{display:none!important}'+
 '.g2c .cart-list-delete{grid-area:dl;position:static!important;width:auto!important;margin:6px 0 0!important;padding:0!important;text-align:left!important}.g2c .cart-delete-btn{position:static!important;display:inline-block!important;width:auto!important;height:auto!important;margin:0!important;padding:4px 0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;font:400 13px/1.5 var(--gt)!important;letter-spacing:.04em!important;color:var(--sub)!important;text-decoration:underline!important;text-underline-offset:3px}'+
 /* 合計とお支払い */
 '.g2c .cart-list-foot{display:block!important;width:auto!important;margin:22px 0 0!important;padding:22px 20px 0!important;border:0!important;border-radius:4px 4px 0 0;background:#fff!important;box-shadow:none!important}.g2c-dl{margin:0 0 14px;padding:0 0 14px;border-bottom:1px solid var(--ln)}.g2c-dl div{display:flex;justify-content:space-between;gap:16px;padding:4px 0;font-size:14px;line-height:1.7}.g2c-dl dt,.g2c-dl dd{margin:0}.g2c-dl dd{text-align:right;font-family:var(--en)}.g2c-dl .q-of{color:var(--cta);font-weight:700}.g2c-dl small{display:block;font-size:11.5px;color:var(--sub);line-height:1.6}'+
 '.g2c .cart-total{display:flex!important;align-items:baseline!important;justify-content:space-between!important;float:none!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;background:none!important}.g2c .cart-total label{flex:none!important;width:auto!important;text-align:left!important;margin:0!important;font-family:var(--gt)!important;font-weight:500!important;font-size:15px!important;letter-spacing:.04em!important;color:var(--ink)!important}.g2c .cart-total label small{font-size:12px;font-weight:400;margin-left:6px;color:var(--sub)}.g2c .cart-total-price{margin:0!important;font-family:var(--en)!important;font-weight:500!important;font-size:31px!important;line-height:1.2!important;letter-spacing:-.02em!important;color:var(--ink)!important}'+
 '.g2c .checkout-btn-wrap{display:block!important;width:auto!important;margin:0!important;padding:20px 20px 22px!important;border:0!important;border-radius:0 0 4px 4px;background:#fff!important;text-align:center}.g2c .checkout-btn{display:block!important;height:58px!important;margin:18px 0 0!important;padding:0!important;border-radius:3px!important;font-family:var(--gt)!important;font-size:15px!important;font-weight:500!important;line-height:56px!important;letter-spacing:.06em!important}.g2c-w{margin:12px 0 0!important;font-size:12.5px!important;line-height:1.7!important;text-align:center;color:var(--sub)}.g2c .cart-continue{margin:20px 0 0!important;padding:0!important}.g2c .cart-continue a{font-size:13.5px!important;color:var(--ink)!important;text-underline-offset:4px}'+
 '.g2c-t{list-style:none;margin:26px 0 0;padding:0;font-size:13px;line-height:2;color:var(--sub)}.g2c-t b{font-weight:500;color:var(--ink);margin-right:.8em}.g2c .incart-total-item{padding:60px 0 24px!important;text-align:center!important;font-size:16px!important}.g2c .noitem-btn-wrap{text-align:center!important}'+
 '@media (min-width:900px){.g2c .main-contents{padding:0 40px 110px!important}.g2c .cart-title{margin:56px 0 26px!important}.g2c .section-title-deco{font-size:34px!important}.g2c .cart-inner-list.g2c-on{display:grid!important;grid-template-columns:minmax(0,1fr) 384px;grid-template-rows:auto auto 1fr;gap:0 72px;align-items:start}.g2c-on .g2c-l{grid-column:1;grid-row:1/span 3}.g2c-on .cart-list-foot{grid-column:2;grid-row:1;margin:0!important;padding:28px 30px 0!important}.g2c-on .checkout-btn-wrap{grid-column:2;grid-row:2;padding:22px 30px 30px!important}'+
  '.g2c .cart-list-item{grid-template-columns:148px minmax(0,1fr) auto;grid-template-areas:"im nm pr" "im qt pr" "im dl pr";grid-template-rows:auto auto 1fr;gap:4px 32px;padding:32px 0!important}.g2c .cart-list-image{width:148px!important}.g2c .cart-list-image img{width:148px!important;height:185px!important}.g2c .cart-list-name,.g2c .cart-list-name a{font-size:18px!important}.g2c-u{font-size:14px!important}.g2c .cart-list-price{align-self:start;margin:0!important}.g2c .cart-list-total-price{font-size:24px!important}.g2c .cart-list-quantity{margin:16px 0 0!important}.g2c .cart-list-delete{align-self:start;margin:12px 0 0!important}}');
 shopHead();
 var rows=$$('.cart-list-item'),yen=function(t){return parseInt(String(t||'').replace(/[^\d]/g,''),10)||0;},fmt=function(n){return '\u00a5'+String(n).replace(/\B(?=(\d{3})+$)/g,',');};
 if(!rows.length){try{sessionStorage.removeItem('g2cart');}catch(e){}return;}
 var box=$('.cart-inner-list');box.classList.add('g2c-on');var norm=0,off=0,sub=false;
 rows.forEach(function(r){
  var im=$('.cart-list-image img',r),nm=$('.cart-list-name a',r),up=yen(($('.cart-list-unit-price',r)||{}).textContent),q=$('.cart-list-quantity',r),inp=$('input',q),go=$('.cart-quantity-btn',q),del=$('.cart-delete-btn',r),isS=/定期/.test(r.textContent);
  if(isS)sub=true;if(im&&/000000000001/.test((im.parentElement||{}).href||''))im.src=B+'cart_item.jpg';
  if(nm)nm.innerHTML='GRANI <span style="display:inline-block">シルキーモイスト</span> <span style="display:inline-block">ヘアミルク</span>';
  var hit=SALE&&up===2772,u=D.createElement('p');u.className='g2c-u';u.innerHTML='200ml　'+fmt(up)+(isS?'／回':'')+(hit?'<s>\u00a53,960</s>':'');var dt=$('.cart-list-detail',r);if(dt&&up)dt.insertBefore(u,$('.cart-list-name',dt).nextSibling);
  if(del)del.textContent='削除';
  if(!inp||!go)return;var n=yen(inp.value)||1;norm+=(hit?3960:up)*n;if(hit)off+=1188*n;
  /* 数量：−と＋。変えたら、ショップの「変更」を代わりに押す */
  var w=D.createElement('div');w.className='g2c-q';w.setAttribute('role','group');w.setAttribute('aria-label','数量');var a=D.createElement('button'),b=D.createElement('button');a.type=b.type='button';a.textContent='\u2212';b.textContent='+';a.setAttribute('aria-label','1つ減らす');b.setAttribute('aria-label','1つ増やす');
  var lb=inp.closest('label')||inp;q.insertBefore(w,q.firstChild);w.appendChild(a);w.appendChild(lb);w.appendChild(b);a.disabled=n<2;inp.setAttribute('inputmode','numeric');
  var tm=0,send=function(){clearTimeout(tm);tm=setTimeout(function(){var v=Math.max(1,yen(inp.value));inp.value=v;if(v===n)return;box.classList.add('g2c-b');go.click();setTimeout(function(){box.classList.remove('g2c-b');},8000);},650);},st=function(d){inp.value=Math.max(1,(yen(inp.value)||1)+d);a.disabled=+inp.value<2;send();};
  a.addEventListener('click',function(){st(-1);});b.addEventListener('click',function(){st(1);});inp.addEventListener('change',send);
 });
 /* 合計の内訳。計算が合うときだけ出す */
 var tp=$('.cart-total-price'),tot=yen((tp||{}).textContent),ft=$('.cart-list-foot'),lab=$('.cart-total label');if(lab)lab.innerHTML='合計<small>税込</small>';if(tp)tp.textContent=fmt(tot);$$('.cart-list-total-price').forEach(function(e){e.textContent=fmt(yen(e.textContent));});
 if(ft){var dl=D.createElement('dl');dl.className='g2c-dl';dl.innerHTML=(off&&norm-off===tot?'<div><dt>通常価格</dt><dd>'+fmt(norm)+'</dd></div><div class="q-of"><dt>30%OFF</dt><dd>\u2212'+fmt(off)+'</dd></div>':'')+'<div><dt>送料</dt><dd>無料'+(sub?'':'<small>北海道は1,200円、沖縄は2,200円</small>')+'</dd></div>';ft.insertBefore(dl,ft.firstChild);}
 var lw=D.createElement('div'),cl=$('.cart-list',box);lw.className='g2c-l';cl.parentNode.insertBefore(lw,cl);lw.appendChild(cl);var ul=D.createElement('ul');ul.className='g2c-t';ul.innerHTML='<li><b>会員登録</b>なしで購入できます</li><li><b>お支払い</b>Amazon Pay・カード・PayPay・後払い</li><li><b>お問い合わせ</b><a href="tel:0367210015" style="color:inherit">03-6721-0015</a></li>';(innerWidth<900?box:lw).appendChild(ul);
 /* お支払い：Amazon Payを上、そのほかを下に */
 var k=0;(function mv(){var ap=$('.checkout-btn-wrap [id^="amazonpay-button"]'),go=$('a.checkout-btn');if(!go)return;if(!ap){if(++k<30)setTimeout(mv,300);return;}
  var w=ap.parentElement;if(w.contains(go))w=ap;go.parentNode.insertBefore(w,go);
  [['width','100%'],['display','flex'],['flex-direction','column'],['align-items','center'],['margin','0']].forEach(function(x){w.style.setProperty(x[0],x[1],'important');});
  [['width','100%'],['max-width','none'],['height','56px']].forEach(function(x){ap.style.setProperty(x[0],x[1],'important');});
  var t=D.createElement('p');t.className='g2c-w';t.textContent='住所もカード番号も入力なしで買えます';w.parentNode.insertBefore(t,go);
  go.textContent='そのほかのお支払い方法で進む';[['background','#fff'],['color','#2A2730'],['border','1px solid #2A2730'],['max-width','none'],['width','100%']].forEach(function(x){go.style.setProperty(x[0],x[1],'important');});
 })();
}

/* ---------- 公式サイト：要素はそのまま、動きを減らして、黒を基調に見やすく（志田さん 12/27 13:05〜13:26） ---------- */
function top(){
 var m=$('main[data-view="top"]'),hx=$('.hx',m);if(!hx)return;
 fonts(1);D.body.classList.add('g2t');
 var MJ='"Hiragino Mincho ProN","Noto Serif JP","Yu Mincho",serif',EN='Inter,"Helvetica Neue",Arial,sans-serif',GT='"Hiragino Sans","Noto Sans JP",sans-serif';
 [].slice.call(m.children).forEach(function(e){if(e.id==='shindan'||e.classList.contains('ig'))return;$$('img,video',e).forEach(function(i){i.removeAttribute('autoplay');i.removeAttribute('src');i.removeAttribute('srcset');});e.style.setProperty('display','none','important');if(e.id)e.id=e.id+'-old';});
 style(css+
 'body.g2t{--yel:#EFEAE3;--pink:#C9256F;--bg:#F4F1ED;--grad:linear-gradient(95deg,#F4581C,#EE3A50 48%,#E0247D);background:#141217!important}'+
 '#ld,.g2t #hd,.g2t .gbar,.g2t .rail,.g2t .prog,.g2t .salon .bigw,.g2t .lnb-bg{display:none!important}'+
 /* 上の帯とメニュー */
 '.o-hd{position:fixed;left:0;right:0;top:0;z-index:92;background:#141217;color:#fff;font-family:'+GT+'}.o-hd *{box-sizing:border-box}.o-hd a{color:#fff;text-decoration:none}.o-r{display:flex;align-items:center;height:54px;padding:0 10px 0 20px}.o-r .q-lg{margin-right:auto;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:21px;line-height:1;letter-spacing:.02em}.o-r .q-ct{display:flex;align-items:center;justify-content:center;width:44px;height:44px}.o-r svg{width:23px;height:23px;display:block}'+
 '.o-hd #lang{display:flex!important;align-items:center;gap:0;margin:0 6px 0 0!important;padding:0!important;height:30px;border:1px solid rgba(255,255,255,.45)!important;border-radius:3px!important;background:none!important;box-shadow:none!important;overflow:hidden;cursor:pointer}.o-hd #lang i{display:none!important}.o-hd #lang span{display:block;padding:0 9px;font:400 11px/28px '+GT+'!important;letter-spacing:.02em!important;color:rgba(255,255,255,.72)!important;background:none!important}.o-hd #lang span.on{background:#fff!important;color:#141217!important}'+
 '.o-nav{display:grid;grid-template-columns:.7fr 1.5fr 1fr;height:44px;border-top:1px solid rgba(255,255,255,.16);border-bottom:1px solid rgba(255,255,255,.16)}.o-nav a{display:flex;align-items:center;justify-content:center;position:relative;font-size:13px;line-height:1;letter-spacing:.02em;color:rgba(255,255,255,.68)}.o-nav a[aria-current]{color:#fff;font-weight:700}.o-nav a[aria-current]:after{content:"";position:absolute;left:14%;right:14%;bottom:-1px;height:2px;background:#fff}.o-hd .q-bt{display:none}'+
 'body.g2t main[data-view]{padding-top:98px}'+
 /* 共通 */
 '.o3{background:#141217}.o3 .o-s{padding:84px 26px 80px;color:#fff}.o3 .o-s.lt{background:var(--iv);color:var(--ink)}.o3 .o-s.wh{background:#fff;color:var(--ink)}.o3 .q-ey{color:rgba(255,255,255,.66)}.o3 .lt .q-ey,.o3 .wh .q-ey{color:var(--pk)}.o3 h2{font-size:min(8vw,34px);line-height:1.55}.o3 .q-bd{margin-top:20px;font-size:15px;line-height:2;letter-spacing:.03em}.o3 .q-nt{color:rgba(255,255,255,.6)}.o3 .lt .q-nt,.o3 .wh .q-nt{color:var(--sub)}.o3 .q-bt.q-ln{border-color:rgba(255,255,255,.7);color:#fff!important}.o3 .lt .q-bt.q-ln,.o3 .wh .q-bt.q-ln{border-color:var(--ink);color:var(--ink)!important}.o3 .q-mo{color:#fff}.o3 .lt .q-mo,.o3 .wh .q-mo{color:var(--ink)}.g2 .q-mo{display:table;margin-top:24px;padding:4px 0;border-bottom:1px solid currentColor;font-size:14px;letter-spacing:.04em}'+
 '.o3 .q-rv{opacity:0;transform:translateY(18px);transition:opacity .9s ease,transform .9s cubic-bezier(.2,.7,.2,1)}.o3 .q-rv.on{opacity:1;transform:none}'+
 /* 最初の画面 */
 '.o3 .g2-hero{margin-top:0;height:calc(100svh - 98px);min-height:480px}.o3 .g2-hero .q-tx{bottom:34px}.o3 .g2-hero h1{font-size:min(9.3vw,44px);line-height:1.42}.o3 .g2-hero .q-sb{margin-top:14px;font-size:14px;line-height:1.8;letter-spacing:.04em}.o3 .g2-hero .q-sb a{border-bottom:1px solid rgba(255,255,255,.7);padding-bottom:2px}.o3 .g2-hero .q-cs{display:inline-flex;align-items:baseline;gap:6px;margin-top:16px;padding:9px 14px 10px;border:1px solid rgba(255,255,255,.6);font-size:12px;line-height:1.2;letter-spacing:.04em}.o3 .g2-hero .q-cs b{font-family:var(--en);font-weight:400;font-size:20px;line-height:1}'+
 /* 30%OFF */
 '.o-sale{background:var(--cta);color:#fff;padding:40px 26px 42px}.o-sale .q-ey{color:#fff!important;margin-bottom:18px}.o-sale .q-of{font-family:var(--en);font-weight:500;font-size:min(19vw,88px);line-height:.86;letter-spacing:-.045em;margin-left:-.03em}.o-sale .q-od{margin-top:18px;font-size:15px;font-weight:700;line-height:1.7}.o-sale .q-pr{margin-top:16px;font-size:min(12.6vw,56px)!important;font-weight:500!important;letter-spacing:-.02em!important;line-height:1!important}.o-sale .q-pr s{order:-1;margin:0 6px 0 0!important;font-size:19px!important;font-weight:400;letter-spacing:0;color:rgba(255,255,255,.82)!important}.o-sale .q-bt{margin-top:24px;height:66px!important;background:#fff!important;color:#2A2730!important;font-size:19px!important}'+
 /* 細い帯・動画・Instagram・お知らせ */
 '.o-strip{display:flex;align-items:center;gap:12px;padding:15px 20px 15px 26px;background:var(--cta);color:#fff!important}.o-strip span{flex:1;min-width:0;font-size:12.5px;font-weight:700;line-height:1.6;letter-spacing:.02em}.o-strip b{font-family:var(--en);font-weight:600;font-size:22px;line-height:1.1;letter-spacing:-.01em;margin-right:6px}.o-strip em{flex:none;font-style:normal;font-family:var(--en);font-weight:600;font-size:22px;line-height:1;letter-spacing:-.01em}.o-strip em small{font-family:var(--gt);font-size:11px;margin-left:3px}.o-strip:after{content:"";flex:none;width:9px;height:9px;border-top:1.5px solid #fff;border-right:1.5px solid #fff;transform:rotate(45deg)}'+
 '.o-mv .q-pl{position:relative;display:block;width:100%;margin-top:30px;padding:0;border:0;aspect-ratio:9/16;background:#000;overflow:hidden;cursor:pointer;-webkit-appearance:none}.o-mv .q-pl img,.o-mv .q-pl video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.o-mv .q-pl i{position:absolute;left:50%;top:50%;width:78px;height:78px;margin:-39px 0 0 -39px;border:1px solid #fff;border-radius:50%;background:rgba(20,18,23,.35)}.o-mv .q-pl i:after{content:"";position:absolute;left:31px;top:26px;border-left:20px solid #fff;border-top:13px solid transparent;border-bottom:13px solid transparent}.o-mv .q-nt{margin-top:14px}'+
 '.o3 .o-vo,.o3 .o-ig{border-top:1px solid rgba(255,255,255,.14)}.o-ig .q-at{font-family:var(--en);font-weight:200;font-size:min(9.4vw,38px);line-height:1.2;letter-spacing:.01em}.o-ig .q-gr{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin:28px -26px 0}.o-ig .q-gr a{position:relative;display:block;aspect-ratio:3/4;background:#1E1B22;overflow:hidden}.o-ig .q-gr img{width:100%;height:100%;object-fit:cover;transition:opacity .3s}.o-ig .q-gr a:hover img{opacity:.78}.o-ig .q-gr i{position:absolute;right:9px;top:9px;width:20px;height:20px;border:1px solid #fff;border-radius:4px;background:rgba(20,18,23,.3)}.o-ig .q-gr i:after{content:"";position:absolute;left:7px;top:4.5px;border-left:7px solid #fff;border-top:4.5px solid transparent;border-bottom:4.5px solid transparent}.o-ig .q-bt{margin-top:28px}'+
 '.o-sl{position:relative;display:block;margin-top:44px;padding:24px 34px 26px 0;border-top:1px solid rgba(255,255,255,.26);border-bottom:1px solid rgba(255,255,255,.26);color:#fff!important}.o-sl small{display:block;font-size:12.5px;letter-spacing:.06em;color:rgba(255,255,255,.7)}.o-sl span{display:block;margin-top:8px;font-family:var(--mj);font-size:18px;line-height:1.8;letter-spacing:.04em}.o-sl:after{content:"";position:absolute;right:4px;top:50%;width:10px;height:10px;margin-top:-6px;border-top:1.2px solid #fff;border-right:1.2px solid #fff;transform:rotate(45deg)}.g2b.hold{transform:translateY(110%)!important}'+
 /* 熱を、まとう。 */
 '.o3 .o-s.o-in{padding:0 0 74px;background:#E8E3DC;color:var(--ink)}.o-in video{aspect-ratio:1/1;object-fit:cover;object-position:46% 50%;background:#E8E3DC}.o-in .q-w{padding:34px 26px 0}.o-in .q-ey{color:var(--pk)!important}'+
 /* ビフォーアフター */
 '.o3 .g2-ba{background:#141217;color:#fff}.o3 .g2-ba .q-lb{color:#2A2730}.o3 .g2-ba .q-ba{background:#cfcac4}'+
 /* 声 */
 '.o-vo .q-nm{display:flex;gap:34px;align-items:flex-end}.o-vo .q-nm p{font-family:var(--en);font-weight:200;font-size:66px;line-height:1;letter-spacing:-.02em}.o-vo .q-nm small{font-family:var(--gt);font-size:14px;font-weight:400;letter-spacing:.02em;margin-left:6px}.o-vo .q-nm span{display:block;margin-top:12px;font-family:var(--gt);font-size:13px;font-weight:400;line-height:1.4;letter-spacing:.04em;color:rgba(255,255,255,.72)}.o-vo .q-sr{margin-top:16px;font-size:11px;line-height:1.7;color:rgba(255,255,255,.6)}.o-vo ul{list-style:none;display:flex;gap:10px;margin:30px -26px 0;padding:0 26px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:26px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.o-vo ul::-webkit-scrollbar{display:none}.o-vo li{flex:0 0 76%;scroll-snap-align:start;padding:24px 22px 22px;border:1px solid rgba(255,255,255,.26);border-radius:3px}.o-vo li p{font-family:var(--mj);font-size:16.5px;line-height:1.9;letter-spacing:.03em}.o-vo li cite{display:block;margin-top:8px;font-style:normal;font-size:12px;color:rgba(255,255,255,.62)}.o-vo .q-bt{margin-top:30px}.o-vo .q-nt{margin-top:16px}'+
 /* 購入 */
 '.o3 .g2-or{padding:84px 26px 78px}.o3 .g2-or .q-ey{color:var(--pk)}.o3 .g2-or .q-bt.q-ln{border-color:var(--ink);color:var(--ink)!important}.o3 .g2-or h2{font-size:min(7.6vw,32px)}.o-pt{list-style:none;margin:26px 0 24px;font-size:13px;line-height:2.1;color:var(--sub)}'+
 /* 診断 */
 '.g2t #shindan{display:block!important;background:#141217!important;padding:84px 0 80px!important;border-top:1px solid rgba(255,255,255,.14)}.g2t #shindan:before{display:none!important}.g2t #shindan .w{padding:0 26px!important;width:auto!important;max-width:none!important;margin:0!important}.g2t #shindan *{text-align:left}.g2t #shindan .k{justify-content:flex-start!important;gap:12px!important;font:400 11px/1 '+EN+'!important;letter-spacing:.32em!important;color:rgba(255,255,255,.66)!important;margin:0 0 22px!important}.g2t #shindan .k:before{width:20px!important;height:1px!important;background:currentColor!important}.g2t #shindan .k:after{display:none!important}.g2t #shindan h2{font-family:'+MJ+'!important;font-weight:500!important;font-size:min(8vw,34px)!important;line-height:1.55!important;letter-spacing:.05em!important;color:#fff!important;font-feature-settings:"palt" 1}.g2t #shindan h2 .g{background:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important}.g2t #shindan .dg-lead{font-size:15px!important;line-height:2!important;color:rgba(255,255,255,.86)!important;margin-top:20px!important}'+
 '.g2t .dg-box{margin-top:28px!important;padding:26px 20px 28px!important;border:1px solid rgba(255,255,255,.28)!important;border-radius:4px!important;background:#1E1B22!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;min-height:0!important}.g2t .dg-bar{gap:4px!important}.g2t .dg-bar i{height:2px!important;border-radius:0!important}.g2t .dg-bar i.on{background:#fff!important}.g2t .dg-n{font:400 12px/1 '+EN+'!important;letter-spacing:.2em!important;color:rgba(255,255,255,.7)!important}.g2t .dg-q{font-family:'+MJ+'!important;font-weight:500!important;font-size:24px!important;line-height:1.5!important;margin:12px 0 20px!important;color:#fff!important}.g2t .dg-o{gap:8px!important}.g2t .dg-o button{padding:17px 18px!important;border:1px solid rgba(255,255,255,.4)!important;border-radius:3px!important;background:none!important;color:#fff!important;font:500 16px/1.4 '+GT+'!important;transform:none!important}.g2t .dg-o button:hover{background:#fff!important;color:#141217!important}.g2t .dg-in{animation:none!important}.g2t .dg-type{font:200 54px/1 '+EN+'!important;letter-spacing:0!important;background:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important}.g2t .dg-tn{font-family:'+MJ+'!important;font-weight:500!important;color:#fff!important}.g2t .dg-hw{font:400 12px/1.4 '+EN+'!important;color:rgba(255,255,255,.7)!important}.g2t .dg-tips li{font-weight:400!important;font-size:15px!important;line-height:1.85!important;padding:16px 0 16px 40px!important;color:#fff!important}.g2t .dg-tips li:before{font:300 18px/1.5 '+EN+'!important;color:#fff!important}.g2t .dg-dry{background:none!important;border:1px solid rgba(255,255,255,.28)!important;border-radius:3px!important;color:#fff!important}.g2t .dg-dry b{color:rgba(255,255,255,.7)!important;font:400 11px/1.4 '+EN+'!important}.g2t .dg-cta .btn{border-radius:3px!important;font-weight:700!important;background:#E0247D!important;color:#fff!important}.g2t .dg-cta .btn.ln{background:none!important;font-weight:500!important}.g2t #shindan .tmp{border:0!important;padding:0!important;font-size:11px!important;line-height:1.7!important;color:rgba(255,255,255,.6)!important}'+
 /* 使い方 */
 '.o-us .q-sc{margin-top:34px;border-top:1px solid var(--ln)}.o-us .q-sc>div{display:grid;grid-template-columns:64px 1fr;gap:0 14px;padding:26px 0;border-bottom:1px solid var(--ln)}.o-us .q-sc b{font-family:var(--mj);font-weight:500;font-size:34px;line-height:1.2}.o-us .q-sc h3{font-size:16px;font-weight:700;line-height:1.6}.o-us .q-sc h3 small{display:block;font-size:12.5px;font-weight:400;color:var(--pk)}.o-us .q-sc p{margin-top:8px;font-size:14.5px;line-height:1.95}.o-us h3.q-h3{margin-top:52px;font-family:var(--mj);font-weight:500;font-size:22px;line-height:1.5;letter-spacing:.05em}.o-us .q-am2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.o-us .q-am2 p{background:#fff;padding:20px 16px 22px;font-size:13px;line-height:1.6}.o-us .q-am2 b{display:block;margin-top:4px;font-size:17px;font-weight:700;line-height:1.5}.o-us .q-nt{margin-top:12px}.o-us ol{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:22px 10px;margin-top:20px}.o-us li{font-size:14px;line-height:1.6}.o-us li img{aspect-ratio:4/5;object-fit:cover;margin-bottom:12px}.o-us li i{font:300 15px/1 var(--en);margin-right:8px}'+
 /* ヒートクチュールとは */
 '.o3 .o-s.o-hc{padding:0 0 80px}.o-hc>.q-w{padding:44px 26px 0}.o-hc img{aspect-ratio:1/1;object-fit:cover}.o-hc h2 s{color:rgba(255,255,255,.5);text-decoration-thickness:1px}.o-hc .q-en{margin-top:18px;font-family:var(--en);font-weight:200;font-size:min(9.4vw,46px);line-height:1;letter-spacing:.04em}.o-hc .q-bt{margin-top:28px}'+
 /* 4つの強み */
 '.o-st .q-g4{display:grid;grid-template-columns:1fr 1fr;gap:28px 10px;margin-top:30px}.o-st .q-g4 a{display:block}.o-st .q-g4 img{aspect-ratio:4/5;object-fit:cover;margin-bottom:14px}.o-st .q-g4 i{display:block;font:300 15px/1 var(--en);color:var(--pk)}.o-st .q-g4 b{display:block;margin-top:8px;font-family:var(--mj);font-weight:500;font-size:19px;line-height:1.5;letter-spacing:.03em}.o-st .q-g4 span{display:block;margin-top:6px;font-size:13px;line-height:1.75;color:var(--sub)}.o-st .q-nt{margin-top:24px}'+
 /* 商品 */
 '.o3 .o-s.o-pd{padding:0 0 80px}.o-pd>.q-w{padding:44px 26px 0}.o-pd .q-bt{margin-top:28px;font-size:17px;letter-spacing:.06em}'+
 /* Instagram・LINE・プロの方へ・フッター */
 '.g2t main[data-view="top"] .ig{display:none!important}.g2t .ig{background:#141217!important;color:#fff!important;padding:84px 0 80px!important;text-align:left!important;border-top:1px solid rgba(255,255,255,.14)}.g2t .ig .k,.g2t .salon .k{justify-content:flex-start!important;width:auto!important;max-width:none!important;gap:12px!important;font:400 11px/1.4 '+EN+'!important;letter-spacing:.32em!important;margin:0 0 20px!important;color:rgba(255,255,255,.66)!important}.g2t .ig .k:after,.g2t .salon .k:after{display:none!important}.g2t .ig .k:before,.g2t .salon .k:before{width:20px!important;height:1px!important;background:currentColor!important}.g2t .ig .at{font:300 32px/1.2 '+EN+'!important;letter-spacing:0!important;text-align:left!important;color:#fff!important}.g2t .ig .lead{text-align:left!important;margin-top:14px!important;font-size:14px!important;line-height:1.9!important;color:rgba(255,255,255,.8)!important}.g2t .ig-row{margin-top:24px!important;gap:6px!important}.g2t .ig-row div{border-radius:0!important}.g2t .ig .btns{justify-content:flex-start!important;margin-top:26px!important}.g2t .ig .btn{border-radius:3px!important;font-weight:500!important;font-size:15px!important;background:none!important;color:#fff!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.7)!important}'+
 '.g2t .lnb{background:#F4F1ED!important;color:#2A2730!important;padding:64px 0!important}.g2t .lnb-in{align-items:center!important;gap:26px!important}.g2t .lnb-k{color:#6A6570!important;font:400 11px/1.6 '+EN+'!important;letter-spacing:.2em!important}.g2t .lnb-k i{box-shadow:none!important}.g2t .lnb-h{display:block!important;margin-top:14px!important;font-family:'+MJ+'!important;font-weight:500!important;font-size:22px!important;line-height:1.7!important;letter-spacing:.05em!important;color:#2A2730!important;text-align:left!important}.g2t .lnb-h *{display:inline!important;font:inherit!important;letter-spacing:inherit!important;color:inherit!important;background:none!important;-webkit-text-fill-color:currentColor!important;padding:0!important;margin:0!important}.g2t .lnb-b{background:none!important;border:1px solid #2A2730!important;border-radius:3px!important;box-shadow:none!important;color:#2A2730!important;font-weight:500!important;font-size:15px!important}'+
 '.g2t .salon{background:#141217!important;padding:84px 0!important}.g2t .salon .w{padding-top:0!important}.g2t .salon,.g2t .salon p,.g2t .salon h2,.g2t .salon li,.g2t .salon span{text-align:left!important}.g2t .salon .k{letter-spacing:.12em!important;font-family:'+GT+'!important;font-size:12px!important}.g2t .salon h2{font-family:'+MJ+'!important;font-weight:500!important;font-size:min(8vw,34px)!important;line-height:1.55!important;letter-spacing:.05em!important}.g2t .salon h2 em{background:none!important;color:#fff!important;padding:0!important}.g2t .salon .lead,.g2t .salon .tmp,.g2t .salon .perk li span,.g2t .cf p{font-size:15px!important;line-height:2!important;color:rgba(255,255,255,.84)!important}.g2t .salon .tmp{border:0!important;padding:0!important;margin:14px 0 26px!important;opacity:1!important}.g2t .salon .tmp a,.g2t .cf a:not(.btn){color:#fff!important;white-space:nowrap}.g2t .salon .perk b{color:rgba(255,255,255,.7)!important;font-family:'+EN+'!important;font-weight:300!important}.g2t .salon .perk strong{font-weight:700!important;color:#fff!important}.g2t .cf{background:none!important;border:0!important;border-image:none!important;border-top:1px solid rgba(255,255,255,.24)!important;padding:34px 0 0!important}.g2t .cf h3{display:none!important}.g2t .cf .btn{background:none!important;border:1px solid rgba(255,255,255,.7)!important;border-radius:3px!important;color:#fff!important;font-weight:500!important;font-size:15px!important}.g2t .cf .btn:after{display:none!important}'+
 '.g2t footer{background:#0C0B0E!important;padding:64px 0 130px!important}.g2t footer *{text-align:left!important}.g2t footer .fl{color:#fff!important;font-weight:800!important;font-size:20px!important;letter-spacing:.02em!important;line-height:1!important}.g2t footer .fc a{color:rgba(255,255,255,.86)!important;opacity:1!important}.g2t footer .fa{font:400 12px/1.95 '+GT+'!important;color:rgba(255,255,255,.7)!important}.g2t footer .fa a{margin:0!important}'+
 /* 中のページ：文字と色だけそろえる */
 '.g2t main[data-view]{background:#F4F1ED}.g2t main[data-view] section:not(.o-s):not(.ig):not(#shindan) h2,.g2t main[data-view] .h2,.g2t main[data-view] .hx2-h{font-family:'+MJ+'!important;font-weight:500!important;letter-spacing:.04em!important;line-height:1.55!important}.g2t main[data-view] .hc{font:200 min(14vw,120px)/1.12 '+EN+'!important;letter-spacing:.02em!important;background:none!important;color:#2A2730!important;-webkit-text-fill-color:#2A2730!important}.g2t main:not([data-view="top"]) .k,.g2t .hx2-k{font:400 11px/1.5 '+EN+'!important;letter-spacing:.16em!important}.g2t main:not([data-view="top"]) .k:before{height:1px!important;width:20px!important}.g2t main:not([data-view="top"]) .k:after{display:none!important}.g2t main:not([data-view="top"]) .btn{border-radius:3px!important;font-weight:500!important}.g2t main:not([data-view="top"]) .btn:not(.ln):not(.wt){background:#2A2730!important}.g2t main[data-view] .bgword,.g2t main[data-view] .heatbar{display:none!important}.g2t main:not([data-view="top"]) .n,.g2t main:not([data-view="top"]) .hwu-n,.g2t main:not([data-view="top"]) .hwu-st li>b,.g2t main:not([data-view="top"]) .tm,.g2t main:not([data-view="top"]) .price b{font-family:'+EN+'!important;font-weight:300!important}.g2t main:not([data-view="top"]) h3{font-weight:700!important}.g2t main:not([data-view="top"]) :is(h1,h2,.h2,.lead,.tx,.nt,.tmp){text-align:left!important}.g2t main:not([data-view="top"]) .px,.g2t main:not([data-view="top"]) .prod img{transform:none!important;animation:none!important;inset:0!important;height:100%!important}.g2t main:not([data-view="top"]) .rv{opacity:1!important;transform:none!important;transition:none!important}.g2t main:not([data-view="top"]) :is(.hwu-sc article,.heat-row,.tl li,.spec dd,.hwu-a,.hwu-st li,.hx2-txt,.hwu-amt,.ht-use,.bo,.vc-wrap),.g2t main:not([data-view="top"]) :is(.hwu-sc article,.heat-row,.tl li,.spec dd,.hwu-a,.hwu-st li,.hx2-txt,.hwu-amt,.ht-use) *{text-align:left!important}.g2t main:not([data-view="top"]) .hwu-lb{justify-content:flex-start!important}.g2t main:not([data-view="top"]) .hwu-sc article{border-radius:3px!important;background:none!important;padding:26px 22px!important}.g2t main:not([data-view="top"]) .hwu-tg{display:inline-block!important;margin-left:0!important}.g2t .sci .g{background:none!important;color:#fff!important;-webkit-text-fill-color:#fff!important}.g2t .sci .k{color:rgba(255,255,255,.8)!important}.g2t main .st-b{min-width:0!important;padding-left:10px!important;padding-right:10px!important;gap:6px!important}.g2t main .st-b .st-ar{display:none!important}.g2t #pin-ing{height:200vh!important}.g2-was{margin:0 .6em;font:400 14px '+EN+';opacity:.7}'+
 '@media (max-width:899px){.g2t .ig .w,.g2t .lnb .w,.g2t .salon .w,.g2t footer .w{padding-left:26px!important;padding-right:26px!important;width:auto!important;max-width:none!important;margin:0!important}.g2t .lnb-b{width:100%!important;justify-content:center!important}.o-hd{transition:transform .3s}.o-hd.up .o-nav{visibility:hidden}.o-hd .o-nav{transition:visibility .2s,opacity .2s}.o-hd.up .o-nav{opacity:0;pointer-events:none;position:absolute;left:0;right:0}}'+
 /* 広い画面 */
 '@media (min-width:900px){.o-hd{display:flex;align-items:center;height:76px;padding:0 4vw}.o-r{order:2;height:auto;padding:0;margin-left:auto}.o-r .q-lg{display:none}.o-hd>.q-lg{display:block!important;font-family:Montserrat,Arial,sans-serif;font-weight:800;font-size:23px;letter-spacing:.02em;margin-right:56px}.o-nav{display:flex;gap:40px;height:76px;border:0}.o-nav a{height:76px;font-size:15px}.o-nav a[aria-current]:after{left:0;right:0;bottom:22px}.o-hd #lang{margin-right:20px!important}.o-hd .q-bt{display:flex;width:168px;height:46px;margin-right:12px;border:0;border-radius:3px;background:#E0247D;color:#fff;align-items:center;justify-content:center;font:700 16px/1 '+GT+';letter-spacing:.12em;cursor:pointer}body.g2t main[data-view]{padding-top:76px}'+
  '.o3 h2{font-size:42px}.o3 .q-bd{font-size:16px}.o3 .o-s{padding:120px 7vw}'+
  '.o3 .g2-hero{height:calc(100vh - 76px);background:#141217}.o3 .g2-hero .q-ph{left:48%}.o3 .g2-hero .q-tx{color:#fff;bottom:auto;left:7vw}.o3 .g2-hero h1{font-size:min(4.3vw,76px);line-height:1.5}.o3 .g2-hero .q-sb{font-size:16px}.o3 .g2-hero .q-nt{color:rgba(255,255,255,.66)}.o3 .g2-hero .q-cs{margin-top:26px;font-size:13px;padding:12px 18px 13px}'+
  '.o-sale{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:0 5vw;padding:44px 7vw}.o-sale .q-l,.o-sale .q-m{min-width:0}.o-sale .q-ey{margin-bottom:14px}.o-sale .q-of{font-size:min(7.4vw,108px)}.o-sale .q-od{margin-top:0}.o-sale .q-pr{font-size:min(4.2vw,60px)!important}.o-sale .q-bt{margin:0;width:280px}'+
  '.o3 .o-s.o-in{display:grid;grid-template-columns:38% 62%;align-items:center;padding:0;min-height:min(100vh - 76px,760px)}.o-in video{order:2;aspect-ratio:auto;height:100%;min-height:min(100vh - 76px,760px);object-position:50% 50%}.o-in .q-w{padding:0 2vw 0 7vw}'+
  '.o3 .g2-ba .q-ba{aspect-ratio:8/5;max-width:64vw;background:#141217}.o3 .g2-ba .q-ba img{object-position:50% 40%}'+
  '.o-vo .q-w{display:grid;grid-template-columns:34% 1fr;gap:0 6vw;align-items:start}.o-vo .q-nm p{font-size:92px}.o-vo ul{margin:0;padding:0;overflow:visible;grid-column:2;grid-row:1/span 5;display:grid;grid-template-columns:1fr 1fr;gap:16px}.o-vo li{padding:28px 28px 26px}.o-vo .q-bt{max-width:300px}'+
  '.o3 .g2-or{padding:110px 7vw}.o3 .g2-or .q-w{width:auto}.o3 .g2-or h2{font-size:42px}.o-pt{columns:2}'+
  '.g2t #shindan .w{padding:0 7vw!important}.g2t #shindan{padding:120px 0!important}.g2t #shindan h2,.g2t .salon h2{font-size:42px!important}.g2t .dg-box{max-width:860px;padding:44px 48px!important}'+
  '.o-us .q-sc{display:grid;grid-template-columns:repeat(3,1fr);gap:0 40px;border:0;margin-top:44px}.o-us .q-sc>div{display:block;border-top:1px solid var(--ln);border-bottom:0}.o-us .q-sc b{display:block;margin-bottom:16px;font-size:44px}.o-us .q-am2{max-width:640px}.o-us ol{grid-template-columns:repeat(4,1fr);gap:20px}'+
  '.o3 .o-s.o-hc{display:grid;grid-template-columns:54% 46%;align-items:center;padding:0;min-height:min(100vh - 76px,760px)}.o-hc img{aspect-ratio:auto;height:100%;min-height:min(100vh - 76px,760px)}.o-hc>.q-w{padding:60px 7vw 60px 5vw}.o-hc .q-en{font-size:min(4.2vw,64px)}.o-hc .q-bt{max-width:320px}'+
  '.o-strip{justify-content:center;gap:28px;padding:16px 7vw}.o-strip span{flex:none;font-size:15px}.o-strip b{font-size:26px;margin:0 10px}.o-strip em{font-size:26px}.o-strip br{display:none}'+
  '.o3 .o-s.o-mv{display:grid;grid-template-columns:1fr auto;grid-template-rows:1fr 1fr;column-gap:6vw;padding:90px 15vw 90px 7vw}.o-mv .q-hd{align-self:end}.o-mv .q-nt{align-self:start;margin-top:22px}.o-mv .q-pl{grid-column:2;grid-row:1/span 2;width:auto;height:min(80vh,720px);margin:0}'+
  '.o-ig .q-at{font-size:56px}.o-ig .q-gr{grid-template-columns:repeat(6,1fr);gap:6px;margin:40px 0 0}.o-ig .q-bt{max-width:320px}.o-sl{grid-column:1/-1;display:flex;align-items:baseline;gap:40px;margin-top:64px;padding:30px 50px 32px 0}.o-sl span{margin:0;font-size:22px}'+
  '.o-st .q-g4{grid-template-columns:repeat(4,1fr);gap:20px;margin-top:44px}.o-st .q-g4 b{font-size:21px}.o-st .q-g4 b br{display:none}.o-st .q-g4 span{font-size:14px}'+
  '.o3 .o-s.o-pd{display:grid;grid-template-columns:46% 54%;align-items:center;padding:0;min-height:min(100vh - 76px,720px)}.o-pd img{order:2;aspect-ratio:auto;height:100%;min-height:min(100vh - 76px,720px);object-fit:cover}.o-pd>.q-w{padding:0 4vw 0 7vw}.o-pd .q-bt{max-width:320px}'+
  '.g2t .lnb-h{font-size:28px!important}.g2t .ig .at{font-size:44px!important}.g2t .ig .w,.g2t .lnb .w,.g2t .salon .w,.g2t footer .w{padding-left:7vw!important;padding-right:7vw!important;width:auto!important;max-width:none!important;margin:0!important}.g2t footer{padding-bottom:60px!important}.g2t .g2b{display:none!important}}');
 /* 熱の色：前のサイトの赤オレンジのグラデを、少し深くして要所に残す。大きな動きは2か所（志田さん 12/27 13:53「リッチ感・グラデ・ダイナミックな動きは残して、見やすさと高級感を軸に」） */
 style('body.g2t{--gr:linear-gradient(95deg,#F4581C,#EE3A50 48%,#E0247D);--gx:linear-gradient(95deg,#FF8038,#FF4F60 50%,#FF4A9E)}.g2.o3{overflow:visible}'+
 '.o3 .q-g,.g2t #shindan h2 .q-g{font-style:normal;background:var(--gx)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important}.o3 .o-in .q-g,.o3 .g2-or .q-g,.o3 .lt .q-g,.o3 .o-st .q-g4 i{background:var(--gr)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important}'+
 '.o3 .q-ey:before{width:26px;background:var(--gx)}.o-strip{background:var(--gr)}.o3 .g2-ba .q-hl{width:2px;margin-left:-1px;background:linear-gradient(180deg,#FF8038,#FF4F60 50%,#FF4A9E)}.g2t .dg-bar i.on{background:var(--gx)!important}.g2t .dg-type{background:var(--gx)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important}'+
 '.o-hd .q-pg{position:absolute;left:0;right:0;bottom:-2px;height:2px;background:var(--gx);transform:scaleX(0);transform-origin:0 0;pointer-events:none}'+
 /* 見出しを、熱が通りぬける（開いたときに一度だけ） */
 '@keyframes o-hw{from{background-position:100% 0}to{background-position:0 0}}@keyframes o-hg{from{background-position:0 0}to{background-position:100% 0}}'+
 '.o3 h1 .q-hw{background:linear-gradient(100deg,#fff 0 38%,#FFD0AE 44%,#FF8038 49%,#FF4F70 54%,#fff 62% 100%) 0 0/300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:o-hw 2s .5s cubic-bezier(.35,0,.25,1) both}.o3 h1 .q-hw.q-n2{animation-delay:1.35s;animation-duration:2.4s}'+
 '.o3 h1 .q-hg{background:linear-gradient(95deg,#fff 0 34%,#FF8038 66%,#FF4F60 83%,#FF4A9E) 100% 0/300% 100%!important;-webkit-background-clip:text!important;background-clip:text!important;animation:o-hg 1.3s 1.25s ease-out both}'+
 /* HEAT COUTURE の大きな文字が、スクロールで流れる */
 '.o-fl{background:#141217;padding:15vw 0 17vw;overflow:hidden;pointer-events:none;-webkit-user-select:none;user-select:none}.o-fl p{width:max-content;white-space:nowrap;font-family:var(--en);font-weight:200;font-size:25vw;line-height:1.02;letter-spacing:-.03em;color:#38323F;will-change:transform}.o-fl p.q-m{background:linear-gradient(95deg,#FF8038,#FF4F60 25%,#FF4A9E 50%,#FF4F60 75%,#FF8038) 0 0/170vw 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}'+
 /* 熱で、傷む。→ 熱で、美しくなる。（画面が赤オレンジに染まる） */
 '.o3 .o-s.o-hc{display:block;position:relative;padding:0;height:235vh;height:235svh;min-height:0;background:#141217;--s:0;--h:0;--a:1;--c:0;--e:0;--b:0}.o-hc .q-pin{position:sticky;top:54px;height:calc(100vh - 54px);height:calc(100svh - 54px);overflow:hidden}.o-hc .q-im{position:absolute;inset:0}.o-hc .q-im img{position:absolute;inset:0;width:100%;height:100%;min-height:0;aspect-ratio:auto;object-fit:cover;object-position:62% 0}.o-hc .q-im .q-gy{filter:grayscale(1);opacity:calc(1 - var(--h))}.o-hc .q-im:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(20,18,23,.94) 0,rgba(20,18,23,.72) 36%,rgba(20,18,23,0) 72%)}'+
 '.o-hc .q-fd{position:absolute;inset:0;background:linear-gradient(0deg,#BF1D6C 0,#D62C4A 28%,#E8500F 50%,rgba(238,92,24,0) 82%);transform:translateY(calc((1 - var(--h))*100%))}.o-hc .q-tw{position:absolute;left:26px;right:26px;bottom:calc(82px + 26px + env(safe-area-inset-bottom));padding:0;color:#fff}.o-hc .q-ey{color:#fff!important;margin-bottom:16px}.o-hc .q-ey:before{background:#fff}'+
 '.o-hc .q-hh{display:grid}.o-hc .q-hh>*{grid-area:1/1;align-self:end;font-size:min(9.6vw,42px);line-height:1.42}.o-hc .q-hh .q-h1{opacity:var(--a)}.o-hc .q-hh .q-h2{opacity:var(--c);transform:translateY(calc((1 - var(--c))*18px))}.o-hc .q-h1 s{position:relative;display:inline-block;color:inherit;text-decoration:none;opacity:calc(1 - .45*var(--s))}.o-hc .q-h1 s:after{content:"";position:absolute;left:-.05em;right:.5em;top:54%;height:2px;background:#FF6A45;transform:scaleX(var(--s));transform-origin:0 50%}'+
 '.o-hc .q-en{margin-top:12px;font-weight:200;font-size:min(10.6vw,46px);line-height:1.05;letter-spacing:.01em;white-space:nowrap;-webkit-clip-path:inset(0 calc((1 - var(--e))*100%) 0 0);clip-path:inset(0 calc((1 - var(--e))*100%) 0 0)}.o3 .o-hc .q-bd{margin-top:12px;font-size:14.5px;font-weight:500;line-height:1.9;opacity:var(--b)}.o3 .o-hc .q-mo{margin-top:12px;color:#fff;opacity:var(--b)}'+
 '.o-vo .q-nm p b{font-weight:200}'+
 '@media (min-width:900px){.o3 .g2-hero .q-ph{left:33%}.o3 .g2-hero .q-ph:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#141217 0,rgba(20,18,23,.72) 16%,rgba(20,18,23,0) 46%)}.o-fl{padding:5vw 0 6.5vw}.o-fl p{font-size:14.6vw}'+
  '.o3 .o-s.o-hc{height:240vh}.o-hc .q-pin{top:76px;height:calc(100vh - 76px)}.o-hc .q-im{left:46%}.o-hc .q-im:after{display:none}.o-hc .q-im img{object-position:50% 30%}.o-hc .q-fd{right:54%;background:linear-gradient(118deg,#EE5A12,#D92C48 54%,#BF1D6C);transform:translateX(calc((var(--h) - 1)*100%))}.o-hc .q-tw{left:7vw;right:auto;width:36vw;bottom:auto;top:50%;transform:translateY(-50%)}.o-hc .q-ey{margin-bottom:26px}.o-hc .q-hh>*{font-size:min(4.4vw,66px)}.o-hc .q-en{font-size:min(4.7vw,72px);margin-top:18px}.o3 .o-hc .q-bd{margin-top:24px;font-size:16px;line-height:2}.o3 .o-hc .q-mo{margin-top:26px;font-size:15px}}'+
 '@media (prefers-reduced-motion:reduce){.o3 h1 .q-hw,.o3 h1 .q-hg{animation:none}.o3 .o-s.o-hc{height:auto}.o-hc .q-pin{position:relative;top:0}}');
 /* 上の帯：いま見ているページがわかるように */
 var hd=D.createElement('header');hd.className='o-hd';
 hd.innerHTML='<a class="q-lg" href="#top" style="display:none">GRANI</a><div class="o-r"><a class="q-lg" href="#top">GRANI</a><button type="button" class="q-bt" data-g2="head">購入する</button><a class="q-ct" href="'+CART+'" aria-label="カート">'+BAG+'</a></div><nav class="o-nav" aria-label="ページの切り替え"><a href="#top" data-o="top">トップ</a><a href="#heat-couture" data-o="heat-couture">ヒートクチュールとは</a><a href="#hair-milk" data-o="hair-milk">商品・使い方</a></nav><i class="q-pg"></i>';
 D.body.appendChild(hd);
 var lg=$('#lang');if(lg){var sp=$$('span',lg);if(sp[0])sp[0].textContent='日本語';if(sp[1])sp[1].textContent='English';$('.o-r',hd).insertBefore(lg,$('.o-r .q-bt',hd));lg.addEventListener('click',function(){setTimeout(function(){location.reload();},60);});}
 var cur=function(){var v=$('main.on[data-view]');v=v?v.getAttribute('data-view'):'top';$$('.o-nav a',hd).forEach(function(a){if(a.getAttribute('data-o')===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});};
 addEventListener('hashchange',function(){setTimeout(cur,0);});cur();
 var ly=0;addEventListener('scroll',function(){var y=scrollY;if(Math.abs(y-ly)<8)return;hd.classList.toggle('up',y>ly&&y>160);ly=y;},{passive:true});
 /* 中身 */
 var u=ITEM+(location.search?location.search+'&':'?')+'gp=sub',buy='<button type="button" class="q-bt" data-g2="',d=D.createElement('div');d.className='g2 o3';
 var V=[['熱を味方にする、という考え方が新鮮。多めになじませると、しっとりまとまる。','40代・乾燥肌'],['ベタつかず、重くないミルク。ドライヤー前に使うと、毛先までしっとり。','40代・普通肌'],['たっぷり入っていて、オイルだけでは足りないロングヘアにちょうどいい。','30代・普通肌'],['乾かしたあとの収まりがよく、雨の日もなめらかなまま。','40代・乾燥肌'],['甘すぎない、フレッシュで落ち着いた香りが好み。','30代・乾燥肌'],['うねりやすい季節の味方。ドライヤーやアイロンの熱がケアの時間になる。','40代・普通肌']];
 var G='https://gigaplus.makeshop.jp/Fleetwood/grani/grani-site/p/';
 var A='<section class="g2-hero"><div class="q-ph">'+[['h0664','68% 20%','長い黒髪を広げたモデル'],['@o_pd','50% 40%','GRANI シルキーモイスト ヘアミルク'],['h1093','50% 25%',''],['h1035','62% 25%','']].map(function(x,i){return '<div class="q-sl'+(i?'':' on')+'"><img '+(i?'data-s':'fetchpriority="high" src')+'="'+(x[0].charAt(0)==='@'?B+x[0].slice(1):G+x[0])+'.jpg" alt="'+x[2]+'" style="object-position:'+x[1]+'"></div>';}).join('')+'<div class="q-dt" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div></div>'+
   '<div class="q-tx"><h1><span class="q-hw">ドライヤーの</span><em class="q-g q-hg">熱</em><span class="q-hw q-n2">で、<br>成分が浸透<sup>※</sup>。</span></h1><p class="q-sb">この熱の効果を、<a href="#heat-couture">ヒートクチュール</a><br>W成分配合のヘアミルク</p><p class="q-nt">※毛髪の内部まで</p><a class="q-cs" href="#voice">@cosme 平均<b>5.7</b>/ 7　187件</a></div></section>'+
  (SALE?'<a class="o-strip" href="#shop"><span>公式限定<b>30%OFF</b><br>1/12（火）23:59まで</span><em>\u00a52,772<small>税込</small></em></a>':'')+
  '<div class="o-fl" aria-hidden="true"><p>HEAT COUTURE HEAT COUTURE HEAT COUTURE</p><p class="q-m">HEAT COUTURE HEAT COUTURE HEAT COUTURE</p><p>HEAT COUTURE HEAT COUTURE HEAT COUTURE</p></div>'+
  '<section class="o-s o-in"><video muted loop playsinline preload="none" poster="'+B+'wind2.jpg" data-v="'+B+'wind2.mp4" width="1280" height="720" aria-label="ドライヤーの風で髪がなびくモデル"></video><div class="q-w q-rv"><p class="q-ey">熱を、まとう。</p><h2><span class="q-nb">熱で傷む髪から、</span><br><span class="q-nb"><em class="q-g">熱</em>で美しくなる髪へ。</span></h2><p class="q-bd">毎日のドライヤーの熱を、ケアのきっかけに。熱に反応する2つの成分が、乾かすたびに髪を仕立てる。それが、ヒートクチュール。</p></div></section>'+
  BA.replace('<h2>パサつきから、<br>まとまる髪へ。</h2>','<h2><em class="q-g">熱</em>で、潤いUP。</h2><p class="q-bd">パサつきから、まとまるへ。</p>').replace(/bn1_pc|bn1/g,'ba1').replace(/bn2_pc|bn2/g,'ba2').replace('（ドライヤー前の髪は生成画像）','（生成画像）')+
  '<section class="o-s o-hc"><div class="q-pin"><div class="q-im"><img src="'+B+'o_hc.jpg" width="1400" height="1400" alt="濡れた髪をかき上げるモデル" loading="lazy"><img class="q-gy" src="'+B+'o_hc.jpg" width="1400" height="1400" alt="" loading="lazy"></div><div class="q-fd"></div><div class="q-tw"><p class="q-ey">WHAT IS HEAT COUTURE</p><div class="q-hh"><p class="q-mj q-h1">熱で、<s>傷む。</s></p><h2 class="q-h2">熱で、<br>美しくなる。</h2></div><p class="q-en">HEAT COUTURE</p><p class="q-bd"><span class="q-nb">ヒートクチュールとは、</span><span class="q-nb">ドライヤーやアイロンの熱で、</span><span class="q-nb">髪を美しく仕立てるケアのこと。</span></p><a class="q-mo" href="#heat-couture">ヒートクチュールをくわしく</a></div></div></section>'+
  WHY.replace('WHY HEAT','HEAT ACTIVE SCIENCE').replace('<h2>なぜ、熱で？</h2>','<h2><em class="q-g">熱</em>が、スイッチ。</h2>').replace('ドライヤーの熱が、<br>2つの成分のスイッチだから。','ドライヤーの熱をきっかけに、<br>2つの成分が髪にはたらきかけます。').replace('（模式図）です。</p>','（模式図）です。<a class="q-mo" href="#heat-couture">成分をくわしく見る</a></p>')+
  '<section class="o-s lt o-st"><div class="q-w"><p class="q-ey">4 STRENGTHS</p><h2>GRANIの、<br>4つの強み。</h2><div class="q-g4">'+[['1','熱が味方','ドライヤーの熱で、成分が浸透※。','heat-couture'],['2','W成分','熱に反応する、2つの成分。','heat-couture'],['3','24時間、<br>保湿・補正','夜も、朝も、日中も。','hair-milk'],['4','静電気から<br>守る','潤いをキープして、1日中。','hair-milk']].map(function(x){return '<a href="#'+x[3]+'"><img src="'+B+'o_s'+x[0]+'.jpg" width="720" height="900" alt="" loading="lazy"><i>0'+x[0]+'</i><b>'+x[1]+'</b><span>'+x[2]+'</span></a>';}).join('')+'</div><p class="q-nt">※毛髪の内部まで</p></div></section>'+
  (SALE?'<section class="o-s o-mv"><div class="q-hd"><p class="q-ey">MOVIE</p><h2>主演、<br>あなたの髪。</h2><p class="q-bd">髪が、持ち主に話しかける。<br>58秒の、小さなドラマです。</p></div><button type="button" class="q-pl" aria-label="動画を再生する"><img src="'+B+'film.jpg" width="720" height="1280" alt="ドラマ「主演、あなたの髪。」" loading="lazy"><i></i></button><p class="q-nt">音が出ます。映像はイメージです。</p></section>':'')+
  '<section class="o-s lt o-us" id="use"><div class="q-w"><p class="q-ey">HOW TO USE</p><h2>夜・朝・日中。<br>24時間、これ1本。</h2><p class="q-bd">GRANIは、24時間シェイプケアを目指した専用の美容乳液です。</p><div class="q-sc">'+
   '<div><b>夜</b><div><h3><small>補修・保湿</small>夜のケア</h3><p>タオルドライ後の濡れた髪に適量を伸ばして、ドライヤーで乾かす。熱をきっかけに成分が毛髪にはたらきかけ、翌朝のまとまりやすい髪へ導きます。</p></div></div>'+
   '<div><b>朝</b><div><h3><small>まとまり・熱保護</small>朝のスタイリング</h3><p>スタイリング前の乾いた髪に少量を手のひらでなじませ、ドライヤーやアイロンで仕上げる。熱を活用してキューティクルをなめらかに整え、まとまりやすい状態へ導きます。</p></div></div>'+
   '<div><b>日中</b><div><h3><small>広がり・湿気ブロック</small>日中の保護</h3><p>外出前や日中のパサつきが気になるタイミングでなじませる。湿気が気になる場面でも、なめらかなまとまり感をサポートします。</p></div></div></div>'+
   '<h3 class="q-h3">1回に使う量</h3><div class="q-am2"><p>ミディアム<b>パール1〜2粒分</b></p><p>ロング<b>500円玉大1個分</b></p></div><p class="q-nt">少量から始めて、様子を見ながら足していただくのがおすすめです。上記は目安量となります。</p>'+
   '<h3 class="q-h3">夜のケアの流れ</h3><ol>'+[['1','シャンプー'],['2','タオルドライ'],['3','濡れた髪に適量を伸ばす'],['4','ドライヤーで乾かす']].map(function(x){return '<li><img src="'+B+'o_n'+x[0]+'.jpg" width="640" height="800" alt="'+x[1]+'" loading="lazy"><i>'+x[0]+'</i>'+x[1]+'</li>';}).join('')+'</ol><p class="q-nt">写真はイメージです。</p></div></section>';
 var E2='<section class="o-s o-vo"><div class="q-w"><p class="q-ey">VOICE</p><div class="q-nm"><p><b class="q-g" data-n="5.7">5.7</b><small>/ 7</small><span>@cosme 平均評価</span></p><p><b class="q-g" data-n="187">187</b><small>件</small><span>のクチコミ</span></p></div><p class="q-sr">@cosme　GRANIシルキーモイストヘアミルク<br>（2026年11月21日時点）</p><ul>'+V.map(function(x){return '<li><p>'+x[0]+'</p><cite>'+x[1]+'</cite></li>';}).join('')+'</ul><a class="q-bt q-ln" href="#voice">すべての声を見る</a><p class="q-nt">クチコミを要約して掲載しています。「モニター」の投稿を含みます。</p><a class="o-sl" href="/view/news/20260822205806"><small>美容室でも</small><span>銀座の髪質改善ヘアサロンと、関東圏の美容室6店舗に導入されました。</span></a></div></section>'+
  '<section class="o-s o-ig" id="instagram"><div class="q-w"><p class="q-ey">INSTAGRAM</p><p class="q-at">@grani.beauty</p><p class="q-bd">毎日の髪のこと、使い方、漫画も。　<span class="q-nb">#ヒートクチュール</span></p><div class="q-gr"></div><a class="q-bt q-ln" href="https://www.instagram.com/grani.beauty/" target="_blank" rel="noopener">Instagramを見る</a></div></section>'+
  '<section class="o-s lt o-pd"><img src="'+B+'o_pd.jpg" width="1200" height="1300" alt="GRANI シルキーモイスト ヘアミルク" loading="lazy"><div class="q-w q-rv"><p class="q-ey">HAIR MILK</p><h2>GRANI<br>シルキーモイスト<br>ヘアミルク</h2><p class="q-bd">夜も、朝も、日中も。1本で24時間。<br>ほのかに香る、ピュアリネン。</p>'+buy+'pd">\u00a5'+PR+'で購入する</button></div></section>'+
  ORDER(u).replace('<h2>ご購入</h2>','<h2><em class="q-g">熱</em>を、味方に。<br>今夜から、GRANI。</h2>').replace('<p class="q-ml">','<ul class="o-pt"><li>会員登録なしで購入できます</li><li>Amazon Pay・カード・PayPay・後払いに対応</li><li>200mlで約3か月分（目安）</li></ul><p class="q-ml">');
 d.innerHTML=A;var d2=D.createElement('div');d2.className='g2 o3';d2.innerHTML=E2;
 $('.g2-or',d2).id='shop';var dg=$('#shindan',m);m.insertBefore(d,m.firstChild);if(dg)m.insertBefore(dg,d.nextSibling);m.insertBefore(d2,(dg||d).nextSibling);
 D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#shop"]');if(a){e.preventDefault();e.stopPropagation();$('.g2-or').scrollIntoView();}},true);
 $$('.ig-row img',m).forEach(function(i){i.removeAttribute('src');});
 $$('a[href="#voice"]',d).concat($$('a[href="#voice"]',d2)).forEach(function(a){a.addEventListener('click',function(){var on=true,off=function(){on=false;};$$('main[data-view="hair-milk"] img').forEach(function(i){i.loading='eager';});['wheel','touchstart','keydown'].forEach(function(n){addEventListener(n,off,{once:true,passive:true});});[350,900,1800].forEach(function(t){setTimeout(function(){var v=$('#voice');if(on&&v&&v.offsetHeight){var y=v.getBoundingClientRect().top-hd.offsetHeight;if(Math.abs(y)>4)scrollBy({top:y,behavior:'auto'});}},t);});});});
 /* Instagram：実際の投稿を新しい順に（ig.json は test/grani-buy/ig_feed.py が作る） */
 var gr=$('.o-ig .q-gr',d2),feed=function(){if(feed.d)return;feed.d=1;fetch(B+'ig.json?'+Math.floor(Date.now()/600000)).then(function(r){return r.json();}).then(function(j){gr.innerHTML=j.map(function(x){return '<a href="'+x.u+'" target="_blank" rel="noopener"><img src="'+B+'ig/'+x.i+'" width="480" height="640" alt="'+String(x.t||'Instagramの投稿').replace(/[<>"&]/g,'')+'" loading="lazy">'+(x.v?'<i></i>':'')+'</a>';}).join('');}).catch(function(){gr.style.display='none';});};
 /* 動画：押したときだけ読んで、音つきで流す */
 var pl=$('.o-mv .q-pl',d);if(pl)pl.addEventListener('click',function(){if($('video',pl))return;var v=D.createElement('video');v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');v.poster=B+'film.jpg';v.src=B+'film.mp4';pl.innerHTML='';pl.appendChild(v);var p=v.play();if(p&&p.catch)p.catch(function(){});ev('SiteFilmPlay',{});});
 if(SALE)$$('main[data-view="hair-milk"] b,main[data-view="hair-milk"] p').forEach(function(e){if(e.children.length||!/^\s*[\u00a5\uffe5]3,960\s*$/.test(e.textContent))return;e.textContent='\u00a52,772';var o=D.createElement('s');o.className='g2-was';o.textContent='\u00a53,960';e.parentNode.insertBefore(o,e.nextSibling);});
 $$('.bo-t').forEach(function(e){e.textContent=e.textContent.replace('ギフト・','');});
 var gb=bar($$('.g2 .q-bt[data-g2]'),'<p class="q-t"><b>\u00a5'+PR+'<small>税込</small></b><span>'+(SALE?'30%OFF　1/12（火）まで':'GRANI ヘアミルク 200ml')+'</span></p><button type="button" class="q-bt" data-g2="bar">購入する</button>');
 $$('[data-g2]').forEach(function(b){b.addEventListener('click',function(){ev('SiteClickToShop',{plan:b.getAttribute('data-g2')});toCart(b);});});
 var sh=$('#shindan h2',m);if(sh&&!$('.q-g',sh))sh.innerHTML=sh.innerHTML.replace('熱','<em class="q-g">熱</em>');
 /* スクロールに合わせた動き：進みの線・流れる文字・染まる場面 */
 var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,pg=$('.q-pg',hd),fl=$('.o-fl',d),fp=$$('p',fl),hc=$('.o-hc',d),pin=$('.q-pin',hc),tick=0,
  ss=function(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x);},
  heat=function(p){var v={s:ss(.04,.2,p),h:ss(.2,.56,p),a:1-ss(.3,.42,p),c:ss(.42,.55,p),e:ss(.52,.7,p),b:ss(.6,.74,p)};for(var k in v)hc.style.setProperty('--'+k,v[k].toFixed(4));},
  move=function(){tick=0;var H=innerHeight,W=innerWidth,E=D.documentElement;pg.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,E.scrollHeight-H)).toFixed(4)+')';if(still||!d.offsetParent&&!d.offsetHeight)return;
   var r=fl.getBoundingClientRect();if(r.bottom>-50&&r.top<H+50){var t=(H-r.top)/(H+r.height);[[-.04,-.62],[-1.05,-.3],[-.3,-.95]].forEach(function(z,i){fp[i].style.transform='translate3d('+((z[0]+(z[1]-z[0])*t)*W).toFixed(1)+'px,0,0)';});}
   r=hc.getBoundingClientRect();var q=pin.offsetHeight;if(r.bottom>-50&&r.top<H+50)heat((H-q-r.top)/Math.max(1,r.height-q));};
 addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(move);},{passive:true});addEventListener('resize',move);addEventListener('hashchange',function(){setTimeout(move,30);});if(still)heat(1);move();
 /* クチコミの数字は、見えたら一度だけ数え上がる */
 if(!still&&'IntersectionObserver' in window)$$('.o-vo [data-n]',d2).forEach(function(b){var n=b.getAttribute('data-n'),f=n.indexOf('.')>0?1:0;new IntersectionObserver(function(es,o){if(!es.some(function(e){return e.isIntersecting;}))return;o.disconnect();var t0=0;requestAnimationFrame(function go(t){if(!t0)t0=t;var x=Math.min(1,(t-t0)/1300);x=1-Math.pow(1-x,3);b.textContent=(n*x).toFixed(f);if(x<1)requestAnimationFrame(go);else b.textContent=n;});},{threshold:.6}).observe(b);});
 var hold=function(){gb.classList.toggle('hold',scrollY<innerHeight*.55&&(!location.hash||location.hash==='#top'));};addEventListener('scroll',hold,{passive:true});addEventListener('hashchange',hold);hold();
 slides($('.g2-hero',d));wipe();clip($('.g2-hero img',d));
 /* 映像と、文字の出方（静かに一度だけ） */
 var wv=$('.o-in video',d);
 if('IntersectionObserver' in window){new IntersectionObserver(function(es){if(es[es.length-1].isIntersecting){if(!wv.src){wv.addEventListener('loadedmetadata',function(){try{wv.currentTime=1.1;}catch(e){}},{once:true});wv.src=wv.getAttribute('data-v');}wv.muted=true;var p=wv.play();if(p&&p.catch)p.catch(function(){});}else if(wv.src)wv.pause();},{rootMargin:'200px 0px'}).observe(wv);
  new IntersectionObserver(function(es,o){if(es.some(function(e){return e.isIntersecting;})){o.disconnect();feed();}},{rootMargin:'900px 0px'}).observe(gr);
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});$$('.o3 .q-rv').forEach(function(e){io.observe(e);});
 }else{feed();wv.src=wv.getAttribute('data-v');$$('.o3 .q-rv').forEach(function(e){e.classList.add('on');});}
 if(location.hash==='#shindan'&&dg)setTimeout(function(){dg.scrollIntoView();},120);
}

if($('main[data-view="top"]')&&$('#order'))lp();
else if($('main[data-view="top"]')){if(D.documentElement.lang!=='en')top();}
else if($('#gxs')&&$('#gxs .buy a.atb'))item();
else if(/\/view\/cart/.test(location.pathname))cart();
}
})();
