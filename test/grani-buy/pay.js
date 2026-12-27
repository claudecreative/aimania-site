/* GRANI: Amazon Pay を主役に、公式の通常購入をサブに、モール3店を目立たせる。動きは控えめ。 */
(function(){
if(window.__gpay)return;window.__gpay=1;
var D=document;
/* 12/27：新しい見た目を先に見る用。?v=2 を付けて開いた人の、そのタブだけ（?v=1 で元に戻る） */
var V2=false;try{if(/[?&]v=2\b/.test(location.search))sessionStorage.gv='2';if(/[?&]v=1\b/.test(location.search))sessionStorage.removeItem('gv');V2=sessionStorage.gv==='2';}catch(e){V2=/[?&]v=2\b/.test(location.search);}
if(V2&&(D.getElementById('order')||D.getElementById('gxs')||/\/view\/cart/.test(location.pathname))){var z=D.createElement('script');z.src='https://aimania.tech/test/grani-buy/v2.js?'+Math.floor(Date.now()/60000);D.head.appendChild(z);return;}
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
})();
