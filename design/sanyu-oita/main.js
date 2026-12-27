// 共通の動き：受付時間、メニュー、フォーム、見くらべ、タブ、更新の反映。会社ごとの動きは、このあとに続く部分
window.NK=(()=>{
const D=document,E=D.documentElement,B=D.body,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const Q=new URLSearchParams(location.search),SHOT=Q.has('shot'),RM=SHOT||matchMedia('(prefers-reduced-motion:reduce)').matches,PV=parent!==self;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`,esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
if(SHOT)E.classList.add('shot');
const FORM_URL=B.dataset.form||'',TEL=B.dataset.tel||'',KEY=B.dataset.key||'nk-koshin';

/* 受付時間（日本時間）。data-hours：w=日〜土の[はじめ,おわり]（分）、h=1なら祝日も休み、all=1なら24時間 */
const HOL='260101 260112 260211 260223 260320 260429 260503 260504 260505 260506 260720 260811 260921 260922 260923 261012 261103 261123 270101 270111 270211 270223 270321 270322 270429 270503 270504 270505 270719 270811 270920 270923 271011 271103 271123 280101 280110 280211 280223 280320 280429 280503 280504 280505 280717 280811 280918 280922 281009 281103 281123 290101 290108 290211 290212 290223 290320 290429 290430 290503 290504 290505 290716 290811 290917 290923 290924 291008 291103 291123 300101 300114 300211 300223 300320 300429 300503 300504 300505 300506 300715 300811 300812 300916 300923 301014 301103 301104 301123'.split(' ');
const H=JSON.parse(B.dataset.hours||'{"all":1}');let DT={},FEED=(window.NURIKEN_DATA||{}).feed||[];
/* 12/31〜1/3：年中無休・24時間と書いていない会社は、休みとして出す（更新画面で「開ける日」を入れれば、その日は開く） */
const NY=!H.all&&(H.ny||H.w&&H.w.some(x=>!x)),ny=k=>NY&&/(1231|010[123])$/.test(k)&&![DT.off,DT.open,H.off].some(x=>(x||[]).includes(k));
const day=t=>{const k=t.toISOString().slice(2,10).replace(/-/g,'');return H.all?[0,1440]:(DT.off||[]).includes(k)?null:(DT.open||[]).includes(k)?H.o||[540,1020]:ny(k)?null:(H.h&&HOL.includes(k))||(H.off||[]).includes(k)?null:H.w[t.getUTCDay()]};
const state=()=>{const t=new Date(Date.now()+324e5),m=t.getUTCHours()*60+t.getUTCMinutes(),d=day(t),on=SHOT||(!DT.shut&&!!d&&m>=d[0]&&m<d[1]);let nx='',nw='',nn=0;
if(!on)for(let i=0;i<14;i++){const u=new Date(t.getTime()+i*864e5),x=day(u);if(ny(u.toISOString().slice(2,10).replace(/-/g,'')))nn=1;if(!x||(!i&&(DT.shut||m>=x[1])))continue;if(nn){nx=nw='休み明け';break}const hm=`${x[0]/60|0}:${String(x[0]%60).padStart(2,'0')}`;nx=(i?i===1?'明日':`${u.getUTCMonth()+1}/${u.getUTCDate()}（${'日月火水木金土'[u.getUTCDay()]}）`:'今日')+hm;nw=(i?i===1?'明日':i<7?'日月火水木金土'[u.getUTCDay()]+'曜':`${u.getUTCMonth()+1}/${u.getUTCDate()} `:'')+hm;break}return{on,nx,nw,m,t,shut:!!DT.shut,today:!!d}};
/* いまの状況：更新画面で押すと出る。3時間で自動で消える */
const st=()=>DT.st&&Date.now()-DT.st.at<108e5?DT.st.t:'';
const now=()=>{const s=state();s.st=s.on||PV&&!DT.shut?st():'';const o=s.on||!!s.st;$$('[data-now]').forEach(e=>{e.classList.toggle('on',o);const x=e.lastElementChild||e;x.textContent=o?s.st?`いま、${s.st}`:e.dataset.on||'ただいま電話受付中':e.dataset.nx?DT.shut?'本日は臨時休業です':e.dataset.nx.replace('{}',s.nx||''):(DT.shut?'本日は臨時休業です。':e.dataset.off||'いまは受付時間外です。')+(s.nx?`次は${s.nx}から`:'')});E.classList.toggle('closed',!s.on);E.dataset.nx=s.on?'':s.nx||'';E.dataset.nw=s.on?'':s.nw||'';D.dispatchEvent(new CustomEvent('nk:now',{detail:s}))};

/* 文字の大きさ */
const big=v=>{E.classList.toggle('big',v);$$('[data-fs]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.fs==='2')===v)))};
$$('[data-fs]').forEach(b=>b.onclick=()=>{big(b.dataset.fs==='2');store.set('nk-big',b.dataset.fs==='2')});if(store.get('nk-big'))big(true);

/* メニュー：パソコンのメニューから、スマホ用をつくる */
const hd=$('.hd'),sm=$('#sm'),mb=$('.mb'),fx=$('#fx');
if(sm){$('.sml',sm).innerHTML=$$('.gn>ul>li').map(li=>{const a=li.firstElementChild,m=$('.mg',li);return m?`<li><details><summary>${a.innerHTML}</summary><div><a class="tp" href="${a.getAttribute('href')}">このページで見る</a>${m.innerHTML}</div></details></li>`:`<li><a href="${a.getAttribute('href')}">${a.innerHTML}</a></li>`}).join('')}
const menu=o=>{if(!sm)return;sm.hidden=!o;mb.setAttribute('aria-expanded',String(o));E.classList.toggle('mo',o)};if(mb){mb.onclick=()=>menu(sm.hidden);sm.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})}
D.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const cta=$('#soudan'),scr=()=>{const y=scrollY;hd&&hd.classList.toggle('sl',y>90);if(fx){const r=cta?cta.getBoundingClientRect():{top:9e9,bottom:9e9};fx.classList.toggle('on',y>innerHeight*.7&&!(r.top<innerHeight*.8&&r.bottom>innerHeight*.15)&&!E.classList.contains('mo'))}};
addEventListener('scroll',scr,{passive:true});scr();

/* 入ってきたら見せる */
$$('ul,ol').forEach(u=>[...u.children].filter(c=>c.classList.contains('rv')).forEach((c,i)=>c.style.setProperty('--i',i)));
const io=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -9% 0px',threshold:.06});
$$('.rv').forEach(e=>SHOT||PV?e.classList.add('on'):io.observe(e));
const seen=(e,f,th=.35)=>e&&(SHOT?f():new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();f()}},{threshold:th}).observe(e));

/* 見くらべ（施工前と施工後） */
const compare=x=>{const r=$('input',x),l=$('.bl.l',x),q=$('.bl.r',x);let used=false;const set=v=>{x.style.setProperty('--x',v+'%');if(l)l.style.opacity=v<18?0:1;if(q)q.style.opacity=v>82?0:1};
r.addEventListener('input',()=>{used=true;set(+r.value)});x.addEventListener('pointerdown',e=>{used=true;const m=v=>{const b=x.getBoundingClientRect();r.value=Math.max(0,Math.min(100,(v.clientX-b.left)/b.width*100));set(+r.value)};if(e.pointerType==='mouse'){m(e);const u=()=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u)};addEventListener('pointermove',m);addEventListener('pointerup',u)}});
const sway=()=>{if(RM)return;used=false;const t0=performance.now(),K=[50,80,24,50],f=t=>{if(used)return;const p=Math.min(1,(t-t0)/2600),q=p*3,i=Math.min(2,q|0),u=q-i;set(K[i]+(K[i+1]-K[i])*u*u*(3-2*u));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};x.sway=()=>{r.value=50;set(50);sway()};set(50);seen(x,()=>setTimeout(sway,300),.5)};
$$('.ba').forEach(compare);

/* 切りかえ：data-tabs="名前" の中の button[data-k] と、[data-pane="名前:キー"] */
const tab=(n,k)=>{$$(`[data-tabs="${n}"] [data-k]`).forEach(b=>b.setAttribute('aria-selected',String(b.dataset.k===k)));$$(`[data-pane^="${n}:"]`).forEach(p=>p.hidden=p.dataset.pane!==n+':'+k);D.dispatchEvent(new CustomEvent('nk:tab',{detail:{n,k}}))};
$$('[data-tabs]').forEach(t=>$$('[data-k]',t).forEach(b=>b.addEventListener('click',()=>tab(t.dataset.tabs,b.dataset.k))));

/* かんたん依頼フォーム */
const fm=$('#irai');let goForm=()=>{},pick=()=>{};
if(fm){const FS=$$('fieldset',fm),bar=$('.fp i',fm),er=$('.er',fm),dn=$('.dn',fm);let step=0;
/* ほかの場面で選んだものを、「かんたん依頼フォーム」の行に出す（もう一度聞かない） */
const FT=$('.ft',fm),F0=FT.textContent;let SL=false;const sel=()=>{const w=L('where'),m=T('memo'),on=SL&&step<FS.length-1&&dn.hidden&&(m||w&&w!=='まだ分からない')&&!$('.rs2,.fme:not([hidden])',fm);FT.classList.toggle('sel',!!on);if(!on){FT.textContent=F0;return}
FT.innerHTML=`<b>${esc(m&&(w.replace(/[\u200b\u2060]/g,'').includes(m.replace(/[\u200b\u2060]/g,''))||w.length+m.replace(/[\u200b\u2060]/g,'').length>19)?m:[w.replace(/、/g,'・'),m].filter(Boolean).join('：'))}</b><button type="button">やめる</button>`;$('button',FT).onclick=()=>{SL=false;HOLD=null;$$('[name=where]',fm).forEach(x=>{x.checked=false});fm.elements.memo.value='';go(0,true)}};
/* 段が変わったら、題が上の帯に隠れない所まで動かす */
const HH=()=>{const h=$('.hi')||hd;return h?h.offsetHeight:0},upto=(e,g)=>{const t=e.getBoundingClientRect().top,m=HH()+(g||16),h=g?m:Math.max(m,parseFloat(getComputedStyle(e).scrollMarginTop)||0);if(t<m||t>innerHeight*.6)scrollBy({top:t-h,behavior:RM?'auto':'smooth'})};
const erAt=()=>$('.fb',FS[FS.length-1]).before(er);
const mo=$('.mob',fm),m2=$('.op2',fm),aku=()=>{if(mo){mo.hidden=true;m2.hidden=false}};if(mo)mo.onclick=()=>{aku();const i=$('input',m2);i&&i.focus({preventScroll:true})};
const go=(n,f)=>{step=n;if(m2&&$('input:checked',m2))aku();FS.forEach((x,i)=>{x.classList.toggle('on',i===n);x.disabled=i!==n});bar.style.width=(n+1)/FS.length*100+'%';dn.hidden=true;er.hidden=true;$('.ft',fm).hidden=false;if(f){const e=$('input,select',FS[n]);e&&e.focus({preventScroll:true});upto(fm)}sel()};
$$('.nx',fm).forEach(b=>b.onclick=()=>go(step+1,true));$$('.bk',fm).forEach(b=>b.onclick=()=>go(dn.hidden?step-1:0,true));
$$('input[type=radio]',fm).forEach(r=>r.addEventListener('click',e=>{const i=FS.findIndex(x=>x.contains(r));if(e.detail&&i===step&&i<FS.length-1)setTimeout(()=>step===i&&go(i+1,true),260)}));
const ALL='まだ分からない',un=$(`[name=where][value="${ALL}"]`,fm);if(un&&un.type==='checkbox'){un.onchange=()=>{if(un.checked)$$('[name=where]',fm).forEach(x=>x.checked=x===un)};$$('[name=where]',fm).forEach(x=>x!==un&&x.addEventListener('change',()=>{if(x.checked)un.checked=false}))}
const L=n=>$$(`[name=${n}]:checked`,fm).map(x=>x.value).join('、'),T=n=>fm.elements[n]?fm.elements[n].value.trim():'';
fm.addEventListener('submit',async e=>{e.preventDefault();if(step<FS.length-1)return go(step+1,true);const kd=$('[name=kind]:checked',fm),v={...(kd?{kind:kd.value}:{}),where:L('where')||'選択なし',area:L('area')||'選択なし',name:T('name'),tel:T('tel'),when:T('when'),memo:T('memo')},bad=!v.name?['name','お名前を入れてください。']:!/^[0-9０-９\-ー－() ]{9,16}$/.test(v.tel)?['tel','電話番号をご確認ください。']:null;
if(bad){const f=fm.elements[bad[0]];er.textContent=bad[1];f.after(er);er.hidden=false;f.setAttribute('aria-invalid','true');f.oninput=()=>{f.removeAttribute('aria-invalid');er.hidden=true};f.focus({preventScroll:true});upto(f.closest('label'),innerWidth<1100?56:120);return}
let ok=true;if(FORM_URL){const b=$('[type=submit]',fm);b.disabled=true;ok=await fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...v,photos:fm.ph||[]})}).then(r=>r.ok).catch(()=>false);b.disabled=false}
if(!ok){erAt();er.textContent=`うまく送れませんでした。お手数ですが、お電話（${TEL}）でご連絡ください。`;er.hidden=false;return}
const dl=$('dl',dn);dl.textContent='';[['ご用件',v.kind],[fm.dataset.w||'ご相談の内容',v.where],[fm.dataset.a||'お住まい',v.area],['お名前',v.name],['電話番号',v.tel],['時間',v.when],['ひとこと',v.memo],['写真',fm.ph&&fm.ph.length?fm.ph.length+'枚':'']].forEach(([a,b])=>{if(!b)return;const t=D.createElement('dt'),d=D.createElement('dd');t.textContent=a;d.textContent=b;dl.append(t,d)});
FS.forEach(x=>x.classList.remove('on'));bar.style.width='100%';$('.ft',fm).hidden=true;dn.hidden=false;$('.t',dn).textContent=FORM_URL?'ご依頼を受け付けました':'この内容が、会社にメールで届きます';$('.t',dn).nextElementSibling.textContent=FORM_URL?'営業時間内に、お電話でご連絡します。':'いまはお試し用のページなので、送信はしていません。';upto(fm)});
let PW=[],PM='',HOLD=null;pick=(w,memo,area)=>{const PO=PW;PW=w||[];PM=memo||'';if(w&&w.length)$$('[name=where]',fm).forEach(x=>{x.checked=w.includes(x.value)});else if(memo!=null&&PO.length)$$('[name=where]',fm).forEach(x=>{if(PO.includes(x.value))x.checked=false});if(memo!=null)fm.elements.memo.value=memo;SL=!!(w&&w.length||memo);if(area)$$('[name=area]',fm).forEach(x=>{x.checked=x.value===area})};
goForm=()=>{const n=$$('[name=where]:checked',fm).length?1:0;go(n);fm.scrollIntoView({behavior:RM?'auto':'smooth',block:innerWidth<1100?'start':'center'});setTimeout(()=>{const i=$('input',FS[n]);i&&i.focus({preventScroll:true})},700)};
/* 依頼ボタン：data-pick（選んでおく項目）と data-memo（ひとこと）を、フォームに入れておく */
D.addEventListener('click',e=>{const a=e.target.closest('a[href="#irai"]');if(!a)return;e.preventDefault();if(a.dataset.kind){const r=$$('[name=kind]',fm).find(x=>x.value===a.dataset.kind);if(r)r.checked=true}if(a.dataset.pick||a.dataset.memo)pick((a.dataset.pick||'').split(',').filter(Boolean),a.dataset.memo);else if(HOLD&&!HOLD.hidden&&(HOLD.dataset.pick||HOLD.dataset.memo))pick((HOLD.dataset.pick||'').split(',').filter(Boolean),HOLD.dataset.memo||'');HOLD=null;goForm()});/* 帯や上の「フォーム」から行っても、選んだものが付いてくる。data-hold＝選ぶボタンの目印 */
D.addEventListener('click',e=>{const c=e.target.closest('button,input'),q=c&&!c.closest('#irai')&&c.closest('section'),a=q&&$('a[data-hold]',q);if(a&&c.matches(a.dataset.hold))HOLD=a});
/* 「もどる」で場所を選び直したら、前に選んだ症状は消す */
$$('[name=where]',fm).forEach(x=>x.addEventListener('change',()=>{if(SL&&PW.length&&!PW.some(v=>L('where').split('、').includes(v))){if(T('memo')===PM.trim())fm.elements.memo.value='';SL=false;sel()}}));
go(0)}

/* 更新画面で足した内容を反映する */
const tpl={case:(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><div><h3>${esc([c.a,c.name].filter(Boolean).join(' '))}</h3><p>${esc(c.w)}${c.memo?'　'+esc(c.memo):''}</p></div></a></li>`,post:p=>`<li class="${p.url?'':'np'}"${p.url?'':` data-i="${p.i}"`}><a href="${p.url?esc(p.url):'#blog'}"><img src="${esc(p.img)}" alt=""><time>${esc(p.date)}</time><h3>${esc(p.title)}</h3></a></li>`};
const jc=$('#jc'),bc=$('#bc'),EC=$('[data-e=catch]'),ES=$('[data-e=sub]'),base={catch:EC&&EC.innerHTML,sub:ES&&ES.innerHTML,jc:jc&&jc.innerHTML,bc:bc&&bc.innerHTML,n:new Map($$('[data-n]').filter(e=>!e.children.length).map(e=>[e,e.textContent]))};
const hi=()=>{const t=new Date(Date.now()+324e5);return t.getUTCMonth()+1+'月'+t.getUTCDate()+'日'};
const apply=(d,live)=>{DT=d||{};const T=DT.text||{};
if(EC){EC.classList.toggle('still',!!live);EC.style.fontSize='';const nh=T.catch?T.catch.split('\n').filter(Boolean).slice(0,3).map(x=>`<span>${esc(x)}</span>`).join(''):base.catch;/* 変わったときだけ書きかえる（動きをくり返さない） */if((EC.now||base.catch)!==nh)EC.innerHTML=nh;EC.now=nh;if(T.catch){EC.classList.add('fitc');const W=EC.clientWidth,w=Math.max(...$$('span',EC).map(x=>x.offsetWidth));EC.classList.remove('fitc');if(w>W)EC.style.fontSize=parseFloat(getComputedStyle(EC).fontSize)*W/w*.99+'px'}}
if(ES)ES.innerHTML=T.sub?esc(T.sub).replace(/\n/g,'<br>'):base.sub;
base.n.forEach((v,e)=>{const x=(DT.nums||{})[e.dataset.n];e.textContent=x||v});$$('[data-nd]').forEach(e=>{e.b0=e.b0||e.textContent;e.textContent=(DT.nums||{})[e.dataset.nd]?(live||!DT.nd?hi():DT.nd)+'時点':e.b0});
const nw=$('#news');if(nw){nw.hidden=!DT.news;$('span',nw).textContent=DT.news||''}now();
if(jc){jc.innerHTML=(DT.cases||[]).map((c,i)=>tpl.case(c,i)).join('')+base.jc;const m=+jc.dataset.max||99;[...jc.children].forEach((l,i)=>{l.hidden=i>=m;l.classList.add('on')})}
if(bc){bc.innerHTML=[...(DT.posts||[]).map((p,i)=>({...p,i})),...FEED].sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0).map(p=>tpl.post(p)).join('')+(FEED.length?'':base.bc);const m=+bc.dataset.max||3;[...bc.children].forEach((l,i)=>{l.hidden=i>=m;l.classList.add('on')})}
D.dispatchEvent(new CustomEvent('nk:data',{detail:DT}))};
/* 更新画面でのせたものは、その場の小窓で開く */
const yo=$('#yomu');if(yo){D.addEventListener('click',e=>{const a=e.target.closest('.np a,.new a');if(!a||!yo.showModal)return;e.preventDefault();const l=a.closest('li'),c=l.classList.contains('new'),x=(c?DT.cases:DT.posts)[+l.dataset.i];if(!x)return;$('img',yo).src=x.img;$('time',yo).textContent=x.date||'';$('h2',yo).textContent=c?[x.a,x.name].filter(Boolean).join(' ')||x.w:x.title;$('.yb',yo).textContent=c?[x.w,x.memo].filter(Boolean).join('\n'):x.body||'';yo.showModal();yo.scrollTop=0});yo.addEventListener('click',e=>{if(e.target===yo||e.target.closest('.yx,.btn'))yo.close()})}
const start=()=>{const d=SHOT?null:window.NURIKEN_DATA||store.get(KEY);if(d)apply(d);else now()};setInterval(now,6e4);
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data||!e.data.nk)return;const m=e.data;if(m.data)apply(m.data,m.live);if(m.to){const t=$(m.to);if(t){scrollTo({top:m.to==='#top'?0:Math.max(0,t.getBoundingClientRect().top+scrollY-(m.gap||140)),behavior:m.now?'auto':'smooth'});if(m.hit){const h=$(m.hit);if(h){h.classList.remove('hit');void h.offsetWidth;setTimeout(()=>h.classList.add('hit'),350)}}}}});
addEventListener('DOMContentLoaded',()=>{start();if(PV)parent.postMessage({nkReady:1},location.origin)});
const toTop=(e,g=76)=>scrollTo({top:Math.max(0,e.getBoundingClientRect().top+scrollY-g*Math.min(1,innerWidth/390)),behavior:RM?'auto':'smooth'});
return{toTop,D,E,B,$,$$,day,HOL,H,now,SHOT,RM,PV,store,ic,esc,seen,tab,tpl,state,pick,goForm,compare,get data(){return DT}}})();

// エコキュート専門店 サンユウおおいた公園通り店（リフォームおおいた合同会社）　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,ic,esc,seen,tpl}=NK;const SP=matchMedia('(max-width:1099px)'),Q=new URLSearchParams(location.search);
/* 最初の画面：リモコンの「お湯はり」で、からのお風呂にお湯が満ちて、大分のかぼすが浮かぶ */
const fv=$('#fv'),yu=$('#yu'),cg=$('#cg'),bt=$('#byu'),l1=$('#l1'),l2=$('#l2'),l3=$('#l3'),l4=$('#l4'),rb=$('#rmb'),kb=$('#kbs');let st=0,p=0,ac,te=0,wa=null,tm=0;
const oto=(L)=>{try{ac=ac||new AudioContext;ac.resume&&ac.resume();const t=ac.currentTime;L.forEach(([f,d,l])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.16,t+d+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d+l);o.connect(g).connect(ac.destination);o.start(t+d);o.stop(t+d+l+.05)})}catch(e){}};
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,B,L;uniform float t,p,at,as;uniform vec4 rc;uniform vec3 R[8];
float h(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){return n(q)*.55+n(q*2.03+3.)*.28+n(q*4.1+9.)*.17;}
void main(){vec2 u=rc.xy+v*rc.zw,a=vec2(as,1.);float l=texture2D(L,u).r+(n(u*a*9.+t*.4)-.5)*.045;float w=smoothstep(p+.02,p-.03,l)*step(.001,p);
vec2 d=vec2(n(u*a*11.+vec2(t*.55,0.))-.5,n(u*a*11.+vec2(7.,-t*.5))-.5)*.0042;float hi=0.;
for(int i=0;i<8;i++){float g=t-R[i].z;if(R[i].z<=0.||g>4.)continue;vec2 q=(u-R[i].xy)*a;float r=length(q)+1e-4,k=g*.20,e=exp(-pow((r-k)*17.,2.))*exp(-g*1.1);float s=sin((r-k)*95.);d+=q/r*s*e*.0085;hi+=max(0.,s)*e;}
vec3 A0=texture2D(A,u).rgb,c0=mix(vec3(dot(A0,vec3(.3,.59,.11))),A0,.30)*vec3(.86,.93,1.);A0=mix(c0,A0,at);
vec3 B0=texture2D(B,u+d).rgb;vec3 B1=texture2D(B,u+d*1.9+vec2(.004,.002)).rgb;float cs=smoothstep(.80,1.,max(B1.g,B1.b));B0+=cs*.05+hi*.30;
vec3 c=mix(A0,B0,w);float e=smoothstep(.05,0.,abs(l-p))*step(.02,p)*(1.-smoothstep(.95,1.02,p));c+=e*vec3(.16,.20,.20);
/* 湯気 */
float s=fb(u*a*vec2(3.2,2.4)+vec2(t*.05,t*.22))*fb(u*a*vec2(5.,3.6)+vec2(-t*.07,t*.34));c=mix(c,vec3(1.),smoothstep(.16,.52,s)*.62*at*smoothstep(1.1,.2,u.y));gl_FragColor=vec4(c,1.);}`;
let nt=0,R=[];const nami=(x,y)=>{R.unshift([x,y,TT]);R=R.slice(0,8)};let TT=1;
/* かぼす */
const K=[];for(let i=0;i<6;i++){const m=new Image;m.src=`img/kb${[1,4,2,6,3,5][i]}.webp`;m.alt='';kb.append(m);const g=i/6*6.283+.5;K.push({e:m,x:(SP.matches?.485:.60)+Math.cos(g)*(SP.matches?.10:.078)+(Math.random()-.5)*.02,y:(SP.matches?.635:.47)+Math.sin(g)*(SP.matches?.075:.17)+(Math.random()-.5)*.03,u:0,v:0,a:Math.random()*360,w:(Math.random()-.5)*8,on:0,f:Math.random()*6})}
const IN=SP.matches?{x:.485,y:.635,a:.135,b:.105}:{x:.60,y:.476,a:.125,b:.225};
/* ゆっくり流れて、ぶつかるとそっと離れる。遅い端末でも、はじけない */
const kabo=dt=>{K.forEach((k,i)=>{if(!k.on)return;k.u+=(Math.sin(TT*.35+k.f)*1.5+Math.cos(TT*.21+k.f*2))*8e-6*dt;k.v+=Math.cos(TT*.31+k.f)*1.6e-5*dt;K.forEach((o,j)=>{if(j===i||!o.on)return;const dx=(k.x-o.x)*1.79,dy=k.y-o.y,r=Math.hypot(dx,dy)+1e-5,m=SP.matches?.095:.118;if(r<m){const f=(m-r)*.02*dt;k.u+=dx/r*f/1.79;k.v+=dy/r*f}});if(!SP.matches&&k.x<.52)k.u+=(.52-k.x)*.01*dt;const ex=(k.x-IN.x)/IN.a,ey=(k.y-IN.y)/IN.b,er=Math.hypot(ex,ey);if(er>.86){k.u-=ex/er*(er-.86)*.007*dt;k.v-=ey/er*(er-.86)*.011*dt}const q=.975**dt;k.u*=q;k.v*=q;k.x+=k.u*dt;k.y+=k.v*dt;k.a+=(k.w+k.u*900)*dt*.12});K.forEach(k=>{k.e.style.transform=`translate(-50%,-50%) translate(${k.x*yu.clientWidth}px,${k.y*yu.clientHeight}px) rotate(${k.a}deg) scale(${k.s||1})`})};
const otosu=i=>{const k=K[i];k.on=1;k.e.classList.add('on1');if(!RM&&!SHOT){k.s=1.7;const t0=performance.now(),f=t=>{const q=Math.min(1,(t-t0)/380);k.s=1.7-.7*q*q;if(q<1)requestAnimationFrame(f);else nami(k.x,k.y)};requestAnimationFrame(f)}};
const hyoji=(a,b,c,w)=>{l1.textContent=a;l2.textContent=b;l3.textContent=c;l4.style.width=w+'%'};
const haru=u=>{if(st===1)return;clearTimeout(tm);if(st===3){st=4;fv.dataset.s=4;K.forEach(k=>{k.on=0;k.e.classList.remove('on1')});bt.querySelector('span').textContent='お湯はり';return}
if(u)oto([[1320,0,.12],[1760,.1,.16]]);st=1;fv.dataset.s=2;rb.textContent='新しい機種に、入れ替えました。';bt.querySelector('span').textContent='お湯はり中'};
const waita=()=>{st=3;fv.dataset.s=3;hyoji('おふろ','42℃','わきました',100);rb.textContent='今夜から、また入れます。';bt.querySelector('span').textContent='栓をぬく';if(te)oto([[1047,0,.3],[1319,.16,.3],[1568,.32,.3],[2093,.48,.7]]);K.forEach((k,i)=>setTimeout(()=>{if(st===3)otosu(i)},200+i*260))};
bt.onclick=()=>{te=1;haru(1)};
const susumu=dt=>{if(st===1){p=Math.min(1.04,p+dt/60/5.6);const q=Math.min(1,p);hyoji('お湯はり',Math.round(12+30*q)+'℃','お湯を入れています',q*100);if(p>=1.04)waita()}else if(st===4){p=Math.max(0,p-dt/60/3.4);hyoji('おふろ',Math.round(12+30*p)+'℃','栓をぬいています',p*100);if(p<=0){st=0;fv.dataset.s=0;hyoji('エラー','H54','お湯が出ません',0);rb.textContent='リモコンに、数字が出ていませんか？'}}};
const start=()=>{const gl=cg.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:SHOT});if(!gl)return 0;cg.addEventListener('webglcontextlost',()=>{fv.classList.remove('gl');wa=null});const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){console.log(gl.getProgramInfoLog(P));return 0}gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);const U=k=>gl.getUniformLocation(P,k),u={t:U('t'),p:U('p'),at:U('at'),as:U('as'),rc:U('rc'),R:U('R[0]')};['A','B','L'].forEach((k,i)=>gl.uniform1i(U(k),i));
const tx=(i,s)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,x[0],x[1]));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s)};
let dw='';const size=()=>{const r=yu.getBoundingClientRect(),s=Math.min(1.5,devicePixelRatio||1),w=Math.min(2000,Math.round(r.width*s)),h=Math.round(w*1152/2064),k=w+'';if(k===dw)return;dw=k;cg.width=w;cg.height=h;gl.viewport(0,0,w,h);gl.uniform1f(u.as,2064/1152);gl.uniform4f(u.rc,0,0,1,1)};
const im=$$('#yu>img'),lv=new Image;lv.src='img/fukasa.png';return Promise.all([...im,lv].map(i=>i.decode?i.decode().catch(()=>{}):0)).then(()=>{tx(0,im[0]);tx(1,im[1]);tx(2,lv);size();addEventListener('resize',size);let at=0;wa=(t,dt)=>{at+=((st===0?0:Math.min(1,p*1.3))-at)*(SHOT||RM?1:.05*dt);gl.uniform1f(u.t,t);gl.uniform1f(u.p,p);gl.uniform1f(u.at,at);const f=new Float32Array(24);R.forEach((r,i)=>f.set(r,i*3));gl.uniform3fv(u.R,f);gl.drawArrays(gl.TRIANGLES,0,3)};wa(1,1);fv.classList.add('gl')}).catch(()=>{})};
const S0=start();const owari=()=>{p=1.04;st=3;fv.dataset.s=3;hyoji('おふろ','42℃','わきました',100);rb.textContent='今夜から、また入れます。';bt.querySelector('span').textContent='栓をぬく';K.forEach((k,i)=>otosu(i));for(let i=0;i<120;i++)kabo(1);kabo(1);wa&&wa(6,1)};
if(SHOT||RM||PV){Promise.resolve(S0).then(()=>{const m=Q.get('m');if(m==='0'){wa&&wa(1,1)}else if(m==='1'){p=.55;st=1;fv.dataset.s=2;hyoji('お湯はり','28℃','お湯を入れています',55);wa&&wa(3,1)}else owari()})}
else{let vis=true,la=performance.now();new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(fv);const lp=t=>{requestAnimationFrame(lp);const dt=Math.min(3,(t-la)/16.7);la=t;if(!vis||D.hidden)return;TT+=dt/60;susumu(dt);if(st===3){for(let q=dt;q>.01;q-=1)kabo(Math.min(1,q));nt+=dt;if(nt>75){nt=0;const o=K.filter(k=>k.on);if(o.length){const k=o[Math.random()*o.length|0];nami(k.x,k.y)}}}wa&&wa(TT,dt)};requestAnimationFrame(lp);tm=setTimeout(()=>{if(!te)haru(0)},5000);
const os=e=>{const r=yu.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;return[x,y]};let lx=-1,ly=-1;fv.addEventListener('pointermove',e=>{if(st!==3||e.pointerType==='touch')return;const[x,y]=os(e);if(Math.hypot((x-lx)*1.79,y-ly)<.035)return;nami(x,y);K.forEach(k=>{const dx=(k.x-x)*1.79,dy=k.y-y,d=Math.hypot(dx,dy);if(d<.13){k.u+=dx/d*.0045;k.v+=dy/d*.0065}});lx=x;ly=y});
fv.addEventListener('pointerdown',e=>{if(st!==3||e.target.closest('a,button'))return;const[x,y]=os(e);nami(x,y);K.forEach(k=>{const dx=(k.x-x)*1.79,dy=k.y-y,d=Math.hypot(dx,dy)+.01;if(d<.3){k.u+=dx/d*.009*(1-d/.3);k.v+=dy/d*.013*(1-d/.3)}})})}
/* 24時間の時計 */
const NS='http://www.w3.org/2000/svg',ten=$('#ten');for(let i=0;i<48;i++){const a=i/48*6.283,r=i%2?172:168,q=D.createElementNS(NS,'path');q.setAttribute('d',`M${200+Math.sin(a)*184} ${200+Math.cos(a)*184}L${200+Math.sin(a)*r} ${200+Math.cos(a)*r}`);q.setAttribute('stroke','rgba(255,255,255,.5)');q.setAttribute('stroke-width','2');ten.append(q)}
const pt=(h,r)=>{const a=h/24*6.283185;return[200-Math.sin(a)*r,200+Math.cos(a)*r]},wd=(h1,h2,r,q)=>{const a=pt(h1,r),b=pt(h2,r),c=pt(h2,q),d=pt(h1,q),l=h2-h1>12?1:0;return`M${a}A${r} ${r} 0 ${l} 1 ${b}L${c}A${q} ${q} 0 ${l} 0 ${d}Z`};$('#ake').setAttribute('d',wd(7,21,184,150));
const har=()=>{const d=new Date(Date.now()+324e5),m=SHOT?655:d.getUTCHours()*60+d.getUTCMinutes();$('#har').setAttribute('transform',`rotate(${m/1440*360+180} 200 200)`);$('#tkb').textContent=(m/60|0)+':'+String(m%60).padStart(2,'0')};har();setInterval(har,15e3);
/* お伺いする町 */
const aa=$('#aa'),area=k=>{$$('.mg1').forEach(x=>x.classList.toggle('on1',x.dataset.a===k));$$('.mp text').forEach(x=>x.classList.toggle('on2',x.dataset.t===k));aa.innerHTML=k==='大分市'?'<b>大分市</b>は、最短30分で伺います。<br>県内18の市町村、どこでも出張費は無料です。':`<b>${k}</b>へも、伺います。<br>見積りも、現地の確認も無料です。`};$$('.mg1').forEach(x=>{x.addEventListener('click',()=>area(x.dataset.a));x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')area(x.dataset.a)});x.addEventListener('keydown',e=>{if(e.key==='Enter')area(x.dataset.a)})});area('大分市');
/* 機種を選ぶと、レシートが出る */
const kb2=$$('#kis button'),rs=$('#rsp'),dasu=(b,mv)=>{kb2.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#rm').textContent=b.dataset.m;$('#rk').textContent=b.dataset.k;$('#ry').textContent=b.dataset.y;$('#rg').dataset.memo=`${b.dataset.m} ${b.dataset.k}（${b.dataset.y}円〜）が気になる`;if(mv&&!RM){rs.classList.remove('de');void rs.offsetWidth;rs.classList.add('de');if(SP.matches){const r=rs.getBoundingClientRect();if(r.top>innerHeight*.7)scrollBy({top:r.top-innerHeight*.42,behavior:'smooth'})}}};kb2.forEach(b=>b.onclick=()=>dasu(b,1));dasu(kb2[0]);if(!SHOT&&!RM&&!PV)seen($('.res'),()=>{rs.classList.add('de')},.25);
/* 電気代 */
const tk=$('.tnk'),dn=$('#dkn');seen(tk,()=>{tk.classList.add('on1');if(RM)return;const t0=performance.now(),f=t=>{const q=Math.min(1,(t-t0)/2200),e=1-(1-q)**3;dn.textContent=Math.round(161070*e).toLocaleString('ja-JP');if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)},.4);
/* 補助金の残り：数字を変えると、タンクの水位も変わる */
const hz=$('#hoj'),hn=$('[data-n=h]',hz),hs=()=>hz.style.setProperty('--h',Math.max(0,Math.min(100,parseFloat(hn.textContent)||0)));hs();D.addEventListener('nk:data',hs);seen(hz,()=>hz.classList.add('on1'),.35);
D.addEventListener('nk:data',()=>{$('#jirei').hidden=!(NK.data.cases||[]).length});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><h3>${esc(c.a)}　${esc(c.w)}</h3>${c.memo?`<p>${esc(c.memo)}</p>`:''}</a></li>`;
})();

window.SD=(()=>{const N=(k,d)=>{const e=document.querySelector(`[data-n=${k}]`);return e?e.textContent.trim():d};const pr=a=>({'お湯が出ない':'朝7時から夜9時まで、年中無休です。在庫のある機種なら、最短でその日に工事が終わります。','ぬるい':'お湯の温度が安定しないのは、故障のサインかもしれません。無料で点検に伺います。','エラーの数字が出る':'リモコンの写真を送ってください。数字と機種の名前が分かると、話が早いです。','水がもれている':'水がもれている所の写真を送ってください。無料で点検に伺います。','古いので交換したい':`<p class="lc-h">工事費込み・補助金を引いた金額</p><dl><dt>パナソニック Sシリーズ</dt><dd>300,000<small>円〜</small></dd><dt>三菱 Sシリーズ</dt><dd>320,000<small>円〜</small></dd></dl><p>税込です。</p>`,'電気代を下げたい':'年間の電気代が、220,450円から59,380円になったお宅があります。','太陽光・パワコン':'パワコンの交換は、工事費込みで29万円から。修理は15,000円からです。'}[a[0]]||'トイレ、IH、エアコン、外壁塗装もできます。');
const Q={'エラーの数字が出る':['写真を送りたい','数字を見ながら話したい'],'古いので交換したい':['エコキュートを使っている','電気温水器を使っている','分からない']};
return{n:'サンユウおおいた',line:'https://line.me/R/ti/p/@043rthyp',tel:'0120-929-988',hi:['こんにちは。サンユウおおいたです。','いま、どうなっていますか？'],q:[{k:'様子',o:[['お湯が出ない','cold'],['ぬるい','heat'],['エラーの数字が出る','bell'],['水がもれている','drop'],['古いので交換したい','tank'],['電気代を下げたい','power'],['太陽光・パワコン','sun'],['ほかの工事','house']]},
{k:'使った年数',t:a=>[pr(a),'お使いになって、何年くらいですか？'],o:a=>Q[a[0]]||['5年くらい','10年くらい','15年より長い','分からない']},{k:'お住まい',t:'お住まいは、どちらですか？',o:['大分市','別府市','由布市','臼杵市・津久見市・佐伯市','豊後大野市・竹田市','日出町・杵築市・国東市・姫島村','豊後高田市・宇佐市・中津市','日田市・玖珠町・九重町']}],
end:a=>[`${a[2]}へ伺います。見積りも、現地の確認も無料です。`,'続きは、LINEかお電話でどうぞ。'],src:{},form:a=>({where:a[0],memo:a[1],area:a[2]})}})();

// どこからでも相談できるボタンと、LINEの会話（印：#i-chat #i-tel #i-form #i-x #i-undo #i-cam #i-ok）
(()=>{const S=window.SD;if(!S)return;const D=document,E=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const SHOT=/[?&]shot/.test(location.search),PV=parent!==self,RM=SHOT||matchMedia('(prefers-reduced-motion:reduce)').matches,ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;if(PV)E.classList.add('rl-pv');
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}},ses={get(k){try{return sessionStorage.getItem(k)}catch(e){return 1}},set(k){try{sessionStorage.setItem(k,'1')}catch(e){}}};
/* あとから入る文字（会話や料金の答え）も、文節で折る */
const WB=/(から|まで|より|ので|して|など|ください|った|れた|きた|した|[はがをにでともへや])(?=[一-龥々ァ-ヶA-Za-z0-9「（])/g,wb=n=>{if(n.nodeType===1){if(n.closest('svg,script,style,textarea,select'))return;const w=D.createTreeWalker(n,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(wb)}else if(n.nodeType===3&&n.data.length>6&&n.data.indexOf('\u200b')<0){const v=n.data.replace(WB,'$1\u200b');if(v!==n.data)n.data=v}};new MutationObserver(M=>M.forEach(m=>m.addedNodes.forEach(wb))).observe(D.body,{childList:true,subtree:true});wb(D.body);
/* 文字の大きさ */
const bg=$$('[data-big]'),bs=()=>{const v=E.classList.contains('big');bg.forEach(b=>{b.setAttribute('aria-pressed',String(v));const s=$('span',b);if(s)s.textContent=v?'文字をもどす':'文字を大きく'});$$('[data-fs]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.fs==='2')===v)))};bg.forEach(b=>b.onclick=()=>{E.classList.toggle('big');ls.set('nk-big',E.classList.contains('big'));bs()});if(ls.get('nk-big'))E.classList.add('big');bs();D.addEventListener('click',e=>{if(e.target.closest('[data-fs]'))setTimeout(bs)});
/* 受付時間の外では、電話のボタンに「いつからか」を出す */
const tb=$('.rl-t span'),nowt=()=>{if(!tb)return;const x=SHOT?'':E.dataset.nw||'',t=x?x+'から':'電話';if(tb.textContent!==t)tb.textContent=t;tb.parentElement.classList.toggle('off',!!x)};D.addEventListener('nk:now',nowt);nowt();
/* メニューを開いているあいだは「閉じる」 */
const mbt=$('.mb'),mbs=mbt&&$('span',mbt);if(mbs)new MutationObserver(()=>{const o=mbt.getAttribute('aria-expanded')==='true';mbs.textContent=o?'閉じる':'メニュー';mbt.setAttribute('aria-label',o?'閉じる':'メニュー')}).observe(mbt,{attributes:true,attributeFilter:['aria-expanded']});
/* いま見ている所を、上のメニューに出す */
const nv=$$('.gn>ul>li>a[href^="#"]').map(a=>[a,$(a.getAttribute('href'))]).filter(x=>x[1]);let tk=0;const spy=()=>{tk=0;let n=null,b=-1e9;const y=innerHeight*.42;nv.forEach(([a,s])=>{const r=s.getBoundingClientRect();if(r.top<y&&r.bottom>y*.4&&r.top>b){b=r.top;n=a}});nv.forEach(([a])=>a.classList.toggle('now',a===n))};addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(spy))},{passive:true});spy();
/* 下の帯：最初の画面と、相談の区画には同じボタンがあるので、そのあいだだけ出す */
const rl=$('#rl');if(rl){const f0=$('#fv'),c0=$('#soudan'),b0=$$('[data-bar="0"]'),up=()=>{const H=innerHeight,a=f0?f0.getBoundingClientRect().bottom:0,z=c0?c0.getBoundingClientRect().top:9e9;rl.classList.toggle('in-v',a<H*.4&&z>H*.72&&!b0.some(e=>{const r=e.getBoundingClientRect();return r.top<H*.8&&r.bottom>H*.7}))};addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}
/* 会話 */
let box,bd,qs,cv,A=[],run=0,last;const wait=t=>new Promise(r=>setTimeout(r,RM?0:t));
const el=(c,h)=>{const e=D.createElement('div');e.className=c;e.innerHTML=h;bd.append(e);bd.scrollTop=bd.scrollHeight;return e},esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const say=async(L,id)=>{for(const x of[].concat(L).filter(Boolean)){const t=el('lc-m lc-ty','<i></i><i></i><i></i>');await wait(420+Math.min(520,x.replace(/<[^>]+>/g,'').length*9));if(id!==run)return false;t.remove();el('lc-m',x);await wait(160);if(id!==run)return false}return true};
let LB=[];const lb=i=>LB[i]||S.q[i].k,text=()=>'ホームページから相談です。\n'+S.q.map((q,i)=>A[i]?`${lb(i)}：${A[i]}`:'').filter(Boolean).join('\n');
const LU=/^https?:/.test(S.line||'')?S.line:'';
const openLine=()=>{const id=run;if(LU){open(LU,'_blank','noopener');return}if(S.line){open('https://line.me/R/ti/p/'+encodeURIComponent(S.line));return}qs.innerHTML='';el('lc-n','ここで、会社のLINEがひらきます。<br>いまは見本なので、つながっていません。');qs.className='lcq lc-en';qs.innerHTML=`<button type="button" class="lc-go fo">${ic('form')}<span>フォームで相談する</span></button><button type="button" class="re" style="grid-column:1/-1">${ic('undo')}<span>はじめにもどる</span></button>`;$('.fo',qs).onclick=toForm;$('.re',qs).onclick=()=>id===run&&start()};
const opts=(L,f,now)=>{const g=Array.isArray(L[0]);qs.className='lcq'+(g?' lc-gr':'');qs.innerHTML='';L.forEach((o,i)=>{const b=D.createElement('button');b.type='button';b.style.animationDelay=i*.03+'s';b.innerHTML=(g?ic(o[1]):'')+`<span>${(g?o[0]:o).replace(/(の)(?=[ァ-ヶ]{3})/g,'$1\u200b')}</span>`;b.onclick=()=>f(g?o[0]:o);qs.append(b)});if(now&&!S.chat){const b=D.createElement('button');b.type='button';b.className='lc-now';b.innerHTML=ic('chat')+'<span>えらばずに、すぐLINEをひらく</span>';b.onclick=openLine;qs.append(b)}requestAnimationFrame(()=>bd.scrollTop=bd.scrollHeight)};
const step=async(i,id,t)=>{const q=S.q[i];if(!q)return end(id);qs.innerHTML='';if(!await say(t||(typeof q.t==='function'?q.t(A):q.t),id))return;opts(typeof q.o==='function'?q.o(A):q.o,v=>{A[i]=v;el('lc-m lc-u',esc(v));qs.innerHTML='';step(i+1,id)},i===0&&!A.length)};
const toForm=()=>{const f=S.form?S.form(A):{},a=D.createElement('a');a.href='#irai';if(f.kind)a.dataset.kind=f.kind;a.dataset.pick=f.where||'';a.dataset.memo=f.memo||'';a.hidden=true;D.body.append(a);close();a.click();a.remove();const r=f.area&&$$('#irai [name=area]').find(x=>x.value===f.area);if(r)r.checked=true};
const end=async id=>{if(!await say(S.end(A),id))return;at(1);const d=el('lc-m lc-u lc-d',esc(text()));await wait(200);if(id!==run)return;qs.className='lcq lc-en';qs.innerHTML=S.chat?`<button type="button" class="lc-go fo">${ic('form')}<span>この内容を、フォームで送る</span></button><a href="tel:${S.tel.replace(/-/g,'')}" style="grid-column:1/-1">${ic('tel')}<span>電話する</span></a>`:`<button type="button" class="lc-go">${ic('chat')}<span>この内容を、LINEで送る</span></button><a href="tel:${S.tel.replace(/-/g,'')}">${ic('tel')}<span>電話する</span></a><button type="button" class="fo">${ic('form')}<span>フォームで送る</span></button>`;bd.scrollTop=bd.scrollHeight;
if(!S.chat)$('.lc-go',qs).onclick=async()=>{if(LU){let ok=1;try{await navigator.clipboard.writeText(text())}catch(e){ok=0}if(id!==run)return;d.classList.add('lc-ok');at(1);el('lc-n',ok?'相談の内容を、コピーしました。<br>LINEがひらいたら、貼り付けて送ってください。':'LINEがひらいたら、上の内容を送ってください。');qs.className='lcq lc-en';qs.innerHTML=`<a class="lc-go" href="${esc(LU)}" target="_blank" rel="noopener">${ic('chat')}<span>LINEをひらく</span></a><button type="button" class="fo" style="grid-column:1/-1">${ic('form')}<span>フォームで送る</span></button>`;$('.fo',qs).onclick=toForm;$('.lc-go',qs).focus({preventScroll:true});return}if(S.line){open('https://line.me/R/oaMessage/'+encodeURIComponent(S.line)+'/?'+encodeURIComponent(text()));return}
d.className='lc-m lc-u lc-d lc-ok';await wait(700);if(id!==run)return;d.classList.add('lc-rd');await say(S.th||'ありがとうございます。担当の者が見て、LINEでお返事します。',id);if(id!==run)return;at(2);el('lc-n','ここから先は、会社のLINEでの会話になります。<br>いまは見本なので、送信はしていません。');qs.className='lcq lc-en';qs.innerHTML=`<button type="button" class="lc-go fo">${ic('form')}<span>同じ内容を、フォームで送る</span></button><button type="button" class="re" style="grid-column:1/-1">${ic('undo')}<span>もう一度ためす</span></button>`;$('.fo',qs).onclick=toForm;$('.re',qs).onclick=()=>start()};
$('.fo',qs).onclick=toForm};
const at=n=>$$('.lcs li',box).forEach((l,i)=>l.classList.toggle('on',i<=n));
const start=g=>{A=[];LB=g&&g.k||[];at(0);const id=++run;bd.innerHTML='';qs.innerHTML='';(async()=>{
/* 料金の計算や症状えらびから来たときは、選んだ内容を受けとった所から始める */
if(g&&g.A){A=g.A.slice();el('lc-m lc-u',esc(A.map((x,i)=>x?`${lb(i)}：${x}`:'').filter(Boolean).join('\n')));step(A.length,id,g.t);return}
if(await say(S.hi.slice(0,-1),id))step(0,id)})()};
const from=b=>{const k=b&&b.dataset.from,a=k&&D.getElementById(k),f=S.src&&S.src[k];return a&&f?f(a):null};
const key=e=>{if(e.key==='Escape')close()};
const show=b=>{hint(0);if(!box){box=D.createElement('div');box.className='lc';box.id='lc';box.setAttribute('role','dialog');const nm=(S.chat?'チャット':'LINE')+'で相談';box.setAttribute('aria-label',nm);box.innerHTML=`<div class="lch"><img src="${S.ic||'img/favicon.png'}" alt=""><p><b>${S.n}</b><small>${nm}</small></p><button type="button" class="r0" aria-label="はじめから">${ic('undo')}</button><button type="button" class="x0" aria-label="閉じる">${ic('x')}</button></div><ol class="lcs"><li class="on"><i>1</i>えらぶ</li><li><i>2</i>${S.chat?'フォーム':'LINEで送る'}</li><li><i>3</i>返事が届く</li></ol><div class="lcb" aria-live="polite"></div><div class="lcq"></div>`;cv=D.createElement('div');cv.className='lcv xsp';D.body.append(cv,box);bd=$('.lcb',box);qs=$('.lcq',box);$('.x0',box).onclick=close;$('.r0',box).onclick=()=>start();cv.onclick=close;S.q[0].t=S.q[0].t||S.hi[S.hi.length-1];start(from(b))}else{box.hidden=cv.hidden=false;const g=from(b);g?start(g):bd.scrollTop=bd.scrollHeight}
last=b;box.style.animation='none';void box.offsetWidth;box.style.animation='';if(innerWidth<1100)E.style.overflow='hidden';D.addEventListener('keydown',key);$('.x0',box).focus({preventScroll:true})};
function close(){if(!box||box.hidden)return;box.hidden=cv.hidden=true;E.style.overflow='';D.removeEventListener('keydown',key);last&&last.focus&&last.focus({preventScroll:true})}
D.addEventListener('click',e=>{const b=e.target.closest('[data-line]');if(!b)return;e.preventDefault();if(E.classList.contains('mo')){const m=$('.mb');m&&m.getAttribute('aria-expanded')==='true'&&m.click()}box&&!box.hidden&&!b.dataset.from?close():show(b)});
const hint=()=>{};
/* 写真を添える：小さくしてから、フォームと一緒に送る */
const fm=$('#irai'),pf=fm&&$('.phb input',fm);if(pf){fm.ph=[];const ws=$('.phs',fm),lb=$('.phb',fm),dr=()=>{$$('.pht',ws).forEach(x=>x.remove());fm.ph.forEach((u,i)=>{const t=D.createElement('div');t.className='pht';t.innerHTML=`<img src="${u}" alt="添える写真 ${i+1}"><button type="button" aria-label="この写真をはずす">${ic('x')}</button>`;$('button',t).onclick=()=>{fm.ph.splice(i,1);dr()};ws.insertBefore(t,lb)});lb.hidden=fm.ph.length>2};
const sm=f=>new Promise(r=>{const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const k=Math.min(1,1400/Math.max(m.width,m.height)),c=D.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.82))};m.onerror=()=>r(null);m.src=u});
pf.onchange=async()=>{for(const f of[...pf.files].slice(0,3-fm.ph.length)){const u=await sm(f);if(u)fm.ph.push(u)}pf.value='';dr()}}
window.SDX={show,close,start}})();
