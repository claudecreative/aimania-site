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

// アイ・リフォーム株式会社　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,ic,esc,seen,tpl}=NK;const SP=matchMedia('(max-width:1099px)'),Q=new URLSearchParams(location.search);
/* 最初の画面：くもった窓を、指でふく。しばらくすると、また凍る */
const fv=$('#fv'),md=$('#md'),cg=$('#cg'),fk=$('#fku');let api=null;
const fkt=(h,ok)=>{const s=$('span',fk);if(s.innerHTML===h)return;s.innerHTML=h;fk.classList.toggle('ok',!!ok)};
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D A,B,C,M,W;uniform float t,te,ak,as;uniform vec4 nr,rc;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+7.)*.3+n(p*4.3+3.)*.2;}
void main(){vec2 u=rc.xy+v*rc.zw;float m=texture2D(M,u).r;vec2 e=vec2(.0035,.0062);
vec2 g=vec2(texture2D(M,u+vec2(e.x,0.)).r-texture2D(M,u-vec2(e.x,0.)).r,texture2D(M,u+vec2(0.,e.y)).r-texture2D(M,u-vec2(0.,e.y)).r);
float d=texture2D(W,u).r;vec2 k=vec2(texture2D(W,u+vec2(e.x*.5,0.)).r-texture2D(W,u-vec2(e.x*.5,0.)).r,texture2D(W,u+vec2(0.,e.y*.5)).r-texture2D(W,u-vec2(0.,e.y*.5)).r);
vec3 fr=texture2D(B,u).rgb;float nz=fb(u*vec2(74.,42.)),lm=dot(fr,vec3(.333));
float th=.16+nz*.44+smoothstep(.6,.95,lm)*.16,w=smoothstep(th-.10,th+.13,m);
/* ふいたあとに残る、こまかい水のつぶ */
float bd=smoothstep(.74,.80,n(u*vec2(230.,129.)))*(1.-smoothstep(.55,.98,m));
vec2 q=u+g*.020*(1.-w*.6)-k*.030+bd*.0016;
vec3 cl=texture2D(A,q).rgb;vec2 z=(q-nr.xy)/(nr.zw-nr.xy);
if(z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.){vec2 s=min(z,1.-z);float ed=smoothstep(0.,.10,min(s.x,s.y));cl=mix(cl,texture2D(C,z).rgb,ed*te);}
cl*=1.+ak*.10;cl+=bd*.10;
float ed=w*(1.-w)*4.;vec3 c=mix(fr,cl,w);c=mix(c,c*vec3(.86,.92,1.),ed*.35);c+=ed*max(0.,dot(normalize(g+1e-5),vec2(-.6,-.8)))*.16;
c+=d*max(0.,-k.y)*.9+d*.05;
/* 手前にふる雪 */
float s=0.;for(int i=0;i<4;i++){float f=float(i),r=9.+f*7.;vec2 p=vec2(u.x*as,u.y)*r;p.y-=t*(1.5-f*.18);p.x+=sin(t*.35+f*2.+p.y*.25)*.7;vec2 id=floor(p),l=fract(p)-.5;float a=h(id+f*17.);vec2 o=vec2(h(id+3.1)-.5,h(id+9.7)-.5)*.7;float rd=.035+.05*h(id+5.);s+=step(.80,a)*smoothstep(rd,rd*.25,length(l-o))*(.75-f*.13);}
c=mix(c,vec3(1.,.985,.96),clamp(s,0.,1.)*.82);gl_FragColor=vec4(c,1.);}`;
/* 3Dの絵が使えないパソコン用：押した所から、くもりが晴れる */
const kawari=()=>{if(fv.classList.contains('nogl'))return;fv.classList.remove('gl');fv.classList.add('nogl');const c=$('img',md).cloneNode();c.className='hr1';c.alt='';md.append(c);const ake=(x,y)=>{const f=(v,a,b)=>Math.min(b,Math.max(a,v))*100+'%';c.style.setProperty('--hx',SP.matches?f(x,.66,.76):f(x,.69,.77));c.style.setProperty('--hy',SP.matches?f(y,.70,.76):f(y,.40,.50));void c.offsetWidth;c.classList.add('on1');fkt('おかえりなさい。',1)};md.addEventListener('click',e=>{const r=md.getBoundingClientRect();ake((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)});setTimeout(()=>{if(!c.classList.contains('on1'))ake(.72,.45)},SHOT||RM?0:4800)};
const start=()=>{const gl=cg.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:SHOT});if(!gl)return kawari();cg.addEventListener('webglcontextlost',kawari);const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return kawari();gl.useProgram(P);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const L=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(L);gl.vertexAttribPointer(L,2,gl.FLOAT,false,0,0);
const U={};['A','B','C','M','W','t','te','ak','as','nr','rc'].forEach(k=>U[k]=gl.getUniformLocation(P,k));const tx=(i,s)=>{const o=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,o);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,a[0],a[1]));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s)};
const mk=(w,h)=>{const c=D.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,w,h);return x},M=mk(640,357),W=mk(640,357),S=mk(64,36);
const im=$$('img',md),nk=new Image;nk.src='img/neko.webp';
const go=()=>{tx(0,im[0]);tx(1,im[1]);tx(2,nk);tx(3,M.canvas);tx(4,W.canvas);['A','B','C','M','W'].forEach((k,i)=>gl.uniform1i(U[k],i));gl.uniform4f(U.nr,.7001,.5599,.9002,.8698);
let dw='';const size=()=>{const r=md.getBoundingClientRect(),f=fv.getBoundingClientRect(),s=Math.min(1.6,devicePixelRatio||1),w=Math.min(2000,Math.round(f.width*s)),h=Math.round(f.height*w/f.width),k=[w,h,r.width|0].join();if(k===dw)return;dw=k;cg.width=w;cg.height=h;gl.viewport(0,0,w,h);gl.uniform1f(U.as,r.width/r.height);gl.uniform4f(U.rc,(f.left-r.left)/r.width,(f.top-r.top)/r.height,f.width/r.width,f.height/r.height)};size();addEventListener('resize',size);
/* 左の窓（文字のうしろ）と、スマホの上のほうは、くもったままにする */
const lim=(x,y)=>SP.matches?(y<.345?0:Math.min(1,(y-.345)/.07)):x<.5?0:1;
let DR=[],last=0,use=0,ok=0,okt=0,te=0,ak=0,pv=null;
const dab=(x,y,r,a=1)=>{const k=lim(x,y);if(k<=0)return;const X=x*640,Y=y*357,G=M.createRadialGradient(X,Y,r*.25,X,Y,r);G.addColorStop(0,`rgba(255,255,255,${.9*a*k})`);G.addColorStop(.6,`rgba(255,255,255,${.55*a*k})`);G.addColorStop(1,'rgba(255,255,255,0)');M.fillStyle=G;M.beginPath();M.arc(X,Y,r,0,7);M.fill()};
const wipe=(x,y)=>{const r=SP.matches?21:25;if(pv){const dx=x-pv[0],dy=y-pv[1],n=Math.min(40,Math.ceil(Math.hypot(dx*640,dy*357)/7));for(let i=1;i<=n;i++)dab(pv[0]+dx*i/n,pv[1]+dy*i/n,r)}else dab(x,y,r);if(pv&&Math.random()<.22&&lim(x,y)>.5)DR.push({x:x+(Math.random()-.5)*.03,y:y+.045,v:0,s:.0008+Math.random()*.0022,r:1.6+Math.random()*1.9,w:Math.random()*50});pv=[x,y];last=performance.now()};
const drops=()=>{W.fillStyle='#000';W.fillRect(0,0,640,357);DR=DR.filter(d=>d.y<.86);DR.forEach(d=>{if(d.w-->0)return;d.v=Math.min(d.v+.00004,d.s);if(Math.random()<.03)d.v*=.2;const y0=d.y;d.y+=d.v;d.x+=(Math.random()-.5)*.0006;for(let y=y0;y<=d.y;y+=.003)dab(d.x,y,d.r*1.7,.55);const X=d.x*640,Y=d.y*357,G=W.createRadialGradient(X,Y,0,X,Y,d.r*1.9);G.addColorStop(0,'#fff');G.addColorStop(.6,'#bbb');G.addColorStop(1,'#000');W.fillStyle=G;W.beginPath();W.ellipse(X,Y,d.r*1.5,d.r*2.1,0,0,7);W.fill()})};
const rate=()=>{S.drawImage(M.canvas,0,0,64,36);const p=S.getImageData(0,0,64,36).data;let a=0,b=0;for(let y=1;y<30;y++)for(let x=33;x<57;x++){if(lim(x/64,y/36)<.9)continue;b++;if(p[(y*64+x)*4]>120)a++}return a/b};
const kie=()=>{ok=1;okt=performance.now();fkt('おかえりなさい。',1)};
const draw=t=>{gl.activeTexture(gl.TEXTURE3);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGB,gl.UNSIGNED_BYTE,M.canvas);gl.activeTexture(gl.TEXTURE4);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGB,gl.UNSIGNED_BYTE,W.canvas);gl.uniform1f(U.t,t);gl.uniform1f(U.te,te);gl.uniform1f(U.ak,ak);gl.drawArrays(gl.TRIANGLES,0,3)};
/* お手本：見えない指が、一度ふいて見せる */
const MI=SP.matches?[[.60,.47],[.80,.42],[.59,.55],[.83,.53],[.60,.64],[.83,.64],[.64,.74],[.84,.75]]:[[.60,.20],[.72,.14],[.60,.32],[.82,.30],[.62,.50],[.84,.50],[.68,.66],[.85,.66],[.74,.77],[.86,.76]];
const at=p=>{const n=MI.length-1,i=Math.min(n-1,p*n|0),f=p*n-i,s=f*f*(3-2*f);return[MI[i][0]+(MI[i+1][0]-MI[i][0])*s,MI[i][1]+(MI[i+1][1]-MI[i][1])*s]};
if(SHOT||RM){const mm=Q.get('m');if(mm!=='0')for(let i=0;i<=260;i++){const p=at(i/260);dab(p[0],p[1],SP.matches?21:25)}if(mm==='2'||RM&&!SHOT){for(let y=.02;y<.9;y+=.03)for(let x=.5;x<.93;x+=.02)dab(x,y,26);te=1;fkt('おかえりなさい。',1)}draw(3);fv.classList.add('gl');return}
let vis=true,fr=0,t0=performance.now(),demo=PV?2:0,ds=0;new IntersectionObserver(([e])=>{vis=e.isIntersecting}).observe(fv);
const loop=t=>{requestAnimationFrame(loop);if(!vis||D.hidden)return;fr++;const T=(t-t0)/1000;
if(!demo&&T>1.1&&!use){demo=1;ds=t}if(demo===1){const p=(t-ds)/2900;if(use||p>=1){demo=2;pv=null}else{const a=at(p);wipe(a[0],a[1])}}
if(ok===1){const a=(t-okt)/1000;if(a<1.7)for(let i=0;i<16;i++){const g=Math.random()*6.283,r=a*.42*Math.sqrt(Math.random());dab(.70+Math.cos(g)*r,.45+Math.sin(g)*r*1.8,34,.8)}te+=((a>.9&&a<6.5?1:0)-te)*.09;ak+=(1-ak)*.04;if(a>13){ok=2;fkt(SP.matches?'もう一度、<br>ふいてみてください。':'もう一度、<br>ふいてみてください。')}}else{te*=.94;ak*=.985;
if(fr%7===0&&t-last>(use?2600:4200)){M.fillStyle='rgba(0,0,0,.020)';M.fillRect(0,0,640,357)}if(fr%16===0&&use&&t-last<900&&rate()>.46)kie();if(ok===2&&t-last<200)ok=0}
drops();draw(T)};
if(PV)for(let i=0;i<=260;i++){const p=at(i/260);dab(p[0],p[1],25)}
draw(0);fv.classList.add('gl');requestAnimationFrame(loop);
const pos=e=>{const r=md.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
md.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const p=pos(e);if(!use){use=1;pv=null}wipe(p[0],p[1])});md.addEventListener('pointerleave',()=>pv=null);
/* スマホ：横にふくと消える。縦の動きは、ふつうのスクロール */
md.addEventListener('touchstart',e=>{use=1;pv=null;const p=pos(e.touches[0]);wipe(p[0],p[1])},{passive:true});md.addEventListener('touchmove',e=>{const p=pos(e.touches[0]);wipe(p[0],p[1])},{passive:true});md.addEventListener('touchend',()=>pv=null);md.addEventListener('click',e=>{use=1;const p=pos(e);for(let i=0;i<9;i++)dab(p[0]+(Math.random()-.5)*.05,p[1]+(Math.random()-.5)*.08,24);last=performance.now()})};
Promise.all([...im,nk].map(i=>i.decode?i.decode().catch(()=>{}):0)).then(go).catch(()=>{})};
start();
/* 夜の家：窓を押すと明かりがつき、その部屋の工事が出る */
const K={yu:['お風呂','施工事例 24件','yu_a','yu_b','保温効果を高めて、冬も入りやすく。入口と浴槽に、手すりもつけました。',189],da:['キッチン','施工事例 21件','da_a','da_b','扉の色はピンク。壁紙も張り替えて、台所ぜんたいが明るくなりました。',213],wc:['トイレ・洗面','トイレ 38件・洗面 20件','wc_a','wc_b','1日で入れ替え。立ち座りのための、棚つきの手すりもつけました。',34],ld:['内装・LDK','全面改装・内装','ld_a','ld_b','壁をはらって、台所と居間をひとつに。マンションの全面リフォームです。',574],zo:['増改築','増築・大型リフォーム','zo_a','zo_b','お子さまが生まれるのに合わせて、洋室とバルコニーを増築しました。',642],fu:['玄関・風除室','風除室 9件・玄関 10件','fu_yuki','','玄関の前に、ガラスの部屋をひとつ。戸を開けても、冷たい風が家に入りません。',0],ya:['屋根','施工事例 38件','yane','','葺き替えから、塗り替え、雪止めまで。雪の重さと、落ち方を考えて直します。',334],ka:['外壁','施工事例 32件','so_a','so_b','いまの壁の上から、寒さに強い樹脂サイディングを張りました。',530],yk:['雪対策','施工事例 16件','fu','','屋根と敷地の融雪、カーポート、風除室。雪の朝を、ひとつずつ楽にします。',-1]};
const PK={yu:'お風呂',da:'キッチン',wc:'トイレ・洗面',ld:'増改築・内装',zo:'増改築・内装',fu:'雪対策・風除室',ya:'外壁・屋根',ka:'外壁・屋根',yk:'雪対策・風除室'};
const bs=$$('#spt button'),ak=$('#akr'),yc=$('#yoc'),bl=$('#spl');bl.innerHTML=bs.map(b=>`<button type="button" data-k="${b.dataset.k}" aria-pressed="false">${b.textContent}</button>`).join('');const bq=$$('button',bl);bq.forEach(b=>b.onclick=()=>toma(b.dataset.k,1));bs.forEach(b=>{const s=b.getAttribute('style'),so=b.classList.contains('so');ak.insertAdjacentHTML('beforeend',`<i class="${so?'so':'sq'}" data-k="${b.dataset.k}" style="${s}"></i><b data-k="${b.dataset.k}" style="${s}"></b>`);b.setAttribute('aria-pressed','false')});
const kae=(e)=>{if(RM)return;e.classList.remove('kae');void e.offsetWidth;e.classList.add('kae')};
const toma=(k,mv)=>{const d=K[k];[...bs,...bq].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));$$('[data-k]',ak).forEach(x=>{if(x.dataset.k===k)x.classList.add('tk')});$('#yk1').textContent=d[1];$('#yh').textContent=d[0];$('#yt').textContent=d[4];$('#ym').src=`img/${d[2]}.webp`;$('#ym').alt=d[0]+'の工事の写真';$('#ybw').hidden=!d[3];if(d[3])$('#yb').src=`img/${d[3]}.webp`;const g=$('#yg');g.dataset.pick=PK[k];g.dataset.memo='';const j=$('#yj');j.hidden=!d[5];j.href=d[5]<0?'#yuki':'#ikura';j.firstChild.textContent=d[5]<0?'雪対策を見る':'費用と工期を見る';j.onclick=()=>{const i=R.findIndex(x=>x[0]===d[5]);if(i>=0)kakaku(i*100)};kae(yc);if(mv&&SP.matches){const r=yc.getBoundingClientRect();if(r.top>innerHeight*.72)scrollBy({top:r.top-innerHeight*.52,behavior:'smooth'})}};
bs.forEach(b=>b.onclick=()=>toma(b.dataset.k,1));if(SHOT){['yu','da','wc'].forEach(k=>toma(k))}toma('yu');
/* いくらで、どこまで：フクロウを動かすと、いちばん近い工事が出る */
const R=[[34,'介護保険を使って、実質31.3万円','収納一体形ですっきりトイレに','1日','便器の入れ替え、棚つきの手すり','秋田市 A様','wc_a','wc_b','トイレ・洗面'],[189,'','浴室と洗面を、新しく','7日間','システムバス、洗面台、洋室の床、階段の手すり','秋田市 T.K様','yu_a','yu_b','お風呂'],[213,'','ホーロー製！タカラのキッチン！','4日間','キッチンとトイレの入れ替え、壁紙','秋田市 S様','da_a','da_b','キッチン'],[334,'','雪に強く、30年耐久する樹脂サイディング','','外壁と屋根（外壁190㎡）','秋田市 K様','ak_a','ak_b','外壁・屋根'],[530,'県と市の補助金を使って、実質513万円','移り住む前に、しっかりリフォーム','1.5ヶ月','外壁の重ね張り、屋根の葺き替え、給湯器ほか','秋田市 H様','so_a','so_b','外壁・屋根'],[574,'','開放感あるLDK。大人のリラクゼーション空間','1ヶ月','マンションの全面（53.77㎡）','秋田市 T様','ld_a','ld_b','増改築・内装'],[642,'','3世代で住みよい我が家へ','2ヶ月','洋室とバルコニーの増築、外壁、屋根','秋田市 Y様','zo_a','zo_b','増改築・内装']];
const kr=$('#ikr'),kk=$('#ikk'),kf=$('#ikf'),kc=$('#ikc');const PX=v=>4+v/600*92;$('#ikm').innerHTML=R.map((r,i)=>`<li style="--l:${PX(i*100)}%"><button type="button" aria-pressed="false" aria-label="${r[0]}万円の工事を見る" data-v="${i*100}"></button><small>${r[0]}<u>万円</u></small></li>`).join('');const kb=$$('#ikm button');let now=-1,num=189,tid=0;
const kazu=v=>{cancelAnimationFrame(tid);const a=num,t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/420),e=1-(1-p)**3;num=a+(v-a)*e;$('#ip').textContent=Math.round(num);if(p<1)tid=requestAnimationFrame(f)};RM?($('#ip').textContent=num=v):tid=requestAnimationFrame(f)};
const miru=i=>{if(i===now)return;now=i;const r=R[i];kb.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));kazu(r[0]);$('#in').textContent=r[1];$('#it').textContent=r[2];$('#id').textContent=r[3]||'お問い合わせください';$('#id').previousElementSibling.hidden=$('#id').hidden=!r[3];$('#iw').textContent=r[4];$('#iu').textContent=r[5];$('#ia').src=`img/${r[6]}.webp`;$('#ia').alt=r[2];$('#ib').src=`img/${r[7]}.webp`;$('#ib').alt=r[2]+'の、工事の前';const g=$('#ig');g.dataset.pick=r[8];g.dataset.memo=`${r[0]}万円の「${r[2]}」のような工事`;kae(kc)};
let pvv=100;const ugo=v=>{kr.value=v;const p=PX(v);kk.style.left=p+'%';kf.style.width=p+'%';kk.style.rotate=Math.max(-14,Math.min(14,(v-pvv)*1.2))+'deg';pvv=v;clearTimeout(kk.t);kk.t=setTimeout(()=>kk.style.rotate='0deg',120);miru(Math.max(0,Math.min(6,Math.round(v/100))))};
let an=0;const kakaku=(v,snap)=>{cancelAnimationFrame(an);if(RM)return ugo(v);const a=+kr.value,t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/620),e=p<.5?2*p*p:1-(-2*p+2)**2/2;ugo(a+(v-a)*e);if(p<1)an=requestAnimationFrame(f)};an=requestAnimationFrame(f)};
kr.addEventListener('input',()=>{cancelAnimationFrame(an);ugo(+kr.value)});kr.addEventListener('change',()=>kakaku(now*100));kb.forEach(b=>b.onclick=()=>kakaku(+b.dataset.v));kr.addEventListener('pointerdown',e=>{const r=kr.getBoundingClientRect(),v=((e.clientX-r.left)/r.width*100-4)/92*600,i=Math.round(v/100);if(Math.abs(v-i*100)<16&&i>=0&&i<7&&i!==now){e.preventDefault();kakaku(i*100)}});ugo(100);const okuru=d=>kakaku(((now+d+7)%7)*100);$('#ivp').onclick=()=>okuru(-1);$('#ivn').onclick=()=>okuru(1);
if(!SHOT&&!RM&&!PV)seen($('#iks'),()=>{kakaku(500);setTimeout(()=>{if(+kr.value>490)kakaku(0)},2300)},.8);if(SHOT&&Q.get('v'))ugo(+Q.get('v')*100);
/* アンケートを大きく見る */
const kd=$('#kmd');$$('#kmi button').forEach(b=>b.onclick=()=>{$('img',kd).src=`img/t${b.dataset.t}.webp`;kd.showModal?kd.showModal():kd.setAttribute('open','')});$('.yx',kd).onclick=()=>kd.close();kd.addEventListener('click',e=>{if(e.target===kd)kd.close()});
/* 雪の庭：押した工事だけ、朝の景色に足す */
const nw=$('#niw'),nb=$$('#nib button'),nm={m:'敷地の融雪',y:'屋根の融雪',c:'カーポート',f:'風除室'};let nt=0;const nset=(k,v)=>{nw.classList.toggle(k,v);nb.find(b=>b.dataset.k===k).setAttribute('aria-pressed',String(v));const a=nb.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>nm[b.dataset.k]);$('#nig').dataset.memo=a.length?a.join('、')+'を相談したい':''};
nb.forEach(b=>b.onclick=()=>{nt=1;nset(b.dataset.k,b.getAttribute('aria-pressed')!=='true')});if(SHOT||RM)['m','y','c','f'].forEach(k=>nset(k,Q.get('m')!=='0'));else if(!PV)seen(nw,()=>['m','y','c','f'].forEach((k,i)=>setTimeout(()=>{if(!nt)nset(k,true)},700+i*1500)),.55);
D.addEventListener('nk:data',()=>{$('#jirei').hidden=!(NK.data.cases||[]).length});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><h3>${esc(c.a)}　${esc(c.w)}</h3>${c.memo?`<p>${esc(c.memo)}</p>`:''}</a></li>`;
})();

window.SD=(()=>{const pr=a=>({'お風呂':'お風呂の施工事例は、24件あります。工期は7日間ほどのお宅もあります。','キッチン':'キッチンの施工事例は、21件あります。工期4日間で入れ替えたお宅もあります。','トイレ・洗面':'トイレは、1日で終わった工事もあります。','外壁・屋根':'秋田の気候には、樹脂サイディングをおすすめしています。塗装もできます。','雪対策・風除室':'無落雪屋根への改造、屋根や敷地の融雪、カーポート、風除室。雪国の工事が得意です。','増改築・内装':'洋室の増築から、間取りの変更、壁紙の張り替えまで。','窓・床':'網戸の張り替えのような、小さな工事も伺います。'}[a[0]]||'分かる範囲で大丈夫です。一緒に決めていきましょう。');
const Q={'お風呂':['寒い','古くなった','手すりがほしい','入れ替えたい'],'キッチン':['古くなった','使いにくい','入れ替えたい'],'トイレ・洗面':['古くなった','手すりがほしい','入れ替えたい'],'外壁・屋根':['ひび割れ','色あせ','雨漏り','点検してほしい'],'雪対策・風除室':['玄関が寒い','雪かきがつらい','カーポートがほしい','屋根の落雪が心配']};
return{n:'アイ・リフォーム',line:'',chat:1,tel:'050-7300-0180',hi:['こんにちは。アイ・リフォームです。','どこを、直したいですか？'],q:[{k:'場所',o:[['お風呂','bath'],['キッチン','kit'],['トイレ・洗面','wc'],['外壁・屋根','wall'],['雪対策・風除室','cold'],['増改築・内装','house'],['窓・床','room'],['まだ分からない','q']]},
{k:'気になる所',t:a=>[pr(a),'どんなご様子ですか？'],o:a=>Q[a[0]]||['新しくしたい','いくらか知りたい','相談したい']},{k:'お住まい',t:'お住まいは、どちらですか？',o:['秋田市','潟上市','そのほか（車で1時間以内）']}],
end:a=>['現地を見て、お見積りをお出しします。納得いただいてから、契約です。','続きは、フォームかお電話でどうぞ。'],src:{},form:a=>({where:a[0],memo:a[1],area:a[2]})}})();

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
