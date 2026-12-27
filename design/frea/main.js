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
const jc=$('#jc'),bc=$('#bc'),EC=$('[data-e=catch]'),ES=$('[data-e=sub]'),base={catch:EC&&EC.innerHTML,sub:ES&&ES.innerHTML,jc:jc&&jc.innerHTML,bc:bc&&bc.innerHTML,n:new Map($$('[data-n]').map(e=>[e,e.textContent]))};
const apply=(d,live)=>{DT=d||{};const T=DT.text||{};
if(EC){EC.classList.toggle('still',!!live);EC.style.fontSize='';const nh=T.catch?T.catch.split('\n').filter(Boolean).slice(0,3).map(x=>`<span>${esc(x)}</span>`).join(''):base.catch;/* 変わったときだけ書きかえる（動きをくり返さない） */if((EC.now||base.catch)!==nh)EC.innerHTML=nh;EC.now=nh;if(T.catch){EC.classList.add('fitc');const W=EC.clientWidth,w=Math.max(...$$('span',EC).map(x=>x.offsetWidth));EC.classList.remove('fitc');if(w>W)EC.style.fontSize=parseFloat(getComputedStyle(EC).fontSize)*W/w*.99+'px'}}
if(ES)ES.innerHTML=T.sub?esc(T.sub).replace(/\n/g,'<br>'):base.sub;
base.n.forEach((v,e)=>{const x=(DT.nums||{})[e.dataset.n];e.textContent=x||v});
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

// 有限会社えあこん工房フレア　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,ic,esc,seen,tpl}=NK;const SP=matchMedia('(max-width:1099px)');
/* 最初の画面：燃える太陽の町。壁のリモコンを押すと、エアコンの風で町の空気が変わる */
const fv=$('#fv'),cv=$('#kv'),im=$('.kv img'),rmc=$('#rmc'),kc=$('#kc');
const MO={h:['停止',38,''],c:['冷房',26,'火の国に、|涼しい風を。'],w:['暖房',22,'寒い朝に、|あたたかい風を。']};
const FS=`precision highp float;uniform sampler2D A,B;uniform float p,t,ka,kb;uniform vec2 R,I,O,L;uniform vec3 S;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float nx(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,w),b=mod(i.x+1.,w);return mix(mix(h(vec2(a,i.y)),h(vec2(b,i.y)),f.x),mix(h(vec2(a,i.y+1.)),h(vec2(b,i.y+1.)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
float fx(vec2 p,float w){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*nx(p,w);p*=2.;w*=2.;a*=.5;}return s;}
vec3 look(sampler2D T,float k,vec2 u){float as=I.x/I.y;vec2 d=(u-S.xy)*vec2(as,1.);float r=length(d)/S.z,an=atan(d.y,d.x)/6.28318+.5;
if(k<.5){float inr=smoothstep(1.2,.3,r);vec2 w=vec2(fb(u*vec2(18.,11.)+vec2(t*.13,-t*.08)),fb(u*vec2(18.,11.)+vec2(9.-t*.1,t*.12)))-.47;vec2 q=u+w*.022*inr;q.x+=sin(u.y*110.+t*4.)*.0008*smoothstep(.5,1.,u.y);vec3 c=texture2D(T,q).rgb;
float f=fx(vec2(an*22.,r*4.6-t*.85),22.);float rim=smoothstep(1.62,1.,r)*smoothstep(.84,1.02,r);c+=vec3(1.,.40,.07)*pow(f,2.)*rim*1.9;c*=1.+.34*inr*(fb(u*7.+vec2(t*.3,-t*.2))-.47);return c;}
float on=smoothstep(.40,.62,u.y)*smoothstep(.02,.16,u.x+.1)*(1.-smoothstep(.80,.88,u.x));vec2 w=vec2(fb(u*vec2(5.,10.)+vec2(t*.55,0.)),fb(u*vec2(6.,9.)+vec2(t*.45,4.)))-.47;vec2 q=u+w*vec2(.016,.030)*on;vec3 c=texture2D(T,q).rgb;
if(k<1.5){vec2 g=vec2(u.x*as,u.y)*vec2(26.,26.);g.x+=t*2.4;g.y+=sin(u.x*7.+t*.7)*.8;vec2 id=floor(g);float z=h(id);vec2 o=vec2(h(id+3.),h(id+7.))*.7+.15;float s=smoothstep(.09,.0,length(fract(g)-o))*step(.80,z)*smoothstep(.34,.56,u.y)*(1.-smoothstep(.74,.86,u.x));c+=vec3(.85,.97,1.)*s*(.6+.4*sin(t*5.+z*60.));}
else c+=vec3(1.,.62,.24)*.10*on*(.5+.5*sin(t*1.3+u.x*7.));return c;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/R;float ra=R.x/R.y,ia=I.x/I.y;vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);vec2 u=f*s+(1.-s)*O;
if(p>=1.){gl_FragColor=vec4(look(B,kb,u),1.);return;}
vec2 dl=(u-L)*vec2(ia,1.);float ds=length(dl),e=p*2.5-ds-fb(u*vec2(7.,5.)+t*.3)*.42,m=smoothstep(0.,.12,e),b=exp(-pow((e-.02)/.075,2.));vec2 dir=dl/max(ds,.001)/vec2(ia,1.);
vec3 c=mix(look(A,ka,u+dir*b*.045),look(B,kb,u-dir*b*.030),m);vec3 g=kb<.5?vec3(1.,.42,.10):kb<1.5?vec3(.78,.96,1.):vec3(1.,.74,.36);gl_FragColor=vec4(c+g*b*.85,1.);}`;
let gl,U={},TX={},md='h',fr='h',pp=1,t0=0,vis=true,go=0,KD={h:0,c:1,w:2};
const src=m=>`img/kv_${m}${SP.matches?'_s':''}.jpg`;
const tex=async m=>{const k=src(m);if(TX[k])return TX[k];const i=new Image;i.src=k;await i.decode();const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);x.w=i.naturalWidth;x.h=i.naturalHeight;return TX[k]=x};
const init=()=>{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return false;const sh=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},g=gl.createProgram();gl.attachShader(g,sh(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(g,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(g);gl.useProgram(g);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(g,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const k of['A','B','p','t','ka','kb','R','I','O','L','S'])U[k]=gl.getUniformLocation(g,k);return true};
let ta,tb,last=0;const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(SP.matches?2:1.5,devicePixelRatio||1),k=Math.min(1,1700/(r.width*d));cv.width=Math.max(2,Math.round(r.width*d*k));cv.height=Math.max(2,Math.round(r.height*d*k))};
const draw=n=>{if(!vis||!ta){go=0;return}go=requestAnimationFrame(draw);if(n-last<30)return;last=n;if(pp<1)pp=Math.min(1,(n-t0)/1900);const e=pp<1?1-(1-pp)**1.7:1,s=SP.matches;gl.viewport(0,0,cv.width,cv.height);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,ta);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tb);gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform1f(U.p,e);gl.uniform1f(U.t,n/1000%900);gl.uniform1f(U.ka,KD[fr]);gl.uniform1f(U.kb,KD[md]);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.I,tb.w,tb.h);gl.uniform2f(U.O,.5,s?.12:1);gl.uniform2f(U.L,s?.79:.80,s?.36:.52);s?gl.uniform3f(U.S,.459,.498,.2):gl.uniform3f(U.S,.303,.445,.35);gl.drawArrays(gl.TRIANGLES,0,3);cv.classList.add('on')};
const kick=()=>{if(!go&&vis&&ta)go=requestAnimationFrame(draw)};
/* 表示の切りかえ：温度、言葉、ページ全体の色 */
const lt=$('#lt');let T=38,ti;const sho=m=>{const[a,b,c]=MO[m];fv.dataset.m=m;$('#lm').textContent=a;$$('button',rmc).forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.m===m)));E.classList.toggle('hie',m==='c');E.classList.toggle('nuku',m==='w');clearInterval(ti);if(RM)lt.textContent=T=b;else ti=setInterval(()=>{if(T===b)return clearInterval(ti);T+=T<b?1:-1;lt.textContent=T},95);
kc.classList.remove('on');if(c){$('span',kc).innerHTML=c.split('|').map(x=>`<i>${x}</i>`).join('');void kc.offsetWidth;setTimeout(()=>kc.classList.add('on'),RM?0:750)}};
const oshi=async m=>{fv.classList.add('oshi');if(m===md)return;const f=md;md=m;sho(m);if(RM||!gl){im.previousElementSibling&&(im.previousElementSibling.srcset=`img/kv_${m}_s.jpg`);im.src=`img/kv_${m}.jpg`;return}const x=await tex(m);if(md!==m)return;ta=await tex(f);fr=f;tb=x;pp=0;t0=performance.now();kick()};
let te=0;$$('button',rmc).forEach(b=>b.addEventListener('click',()=>{te=1;oshi(b.dataset.m)}));
if(SHOT){const m=new URLSearchParams(location.search).get('m');if(m)oshi(m)}
else if(!RM){(async()=>{try{if(!init())return;size();tb=ta=await tex('h');kick();addEventListener('resize',()=>{size();const s=SP.matches;if(s!==size.s){size.s=s;ta=0;tex(md).then(x=>{ta=tb=x;fr=md;pp=1;kick()})}});size.s=SP.matches;new IntersectionObserver(([e])=>{vis=e.isIntersecting;kick()}).observe(cv);
/* しばらく押されなければ、冷房のボタンがひとりでに押される */
if(!PV)setTimeout(()=>tex('c'),1800);if(!PV)setTimeout(()=>{if(te||scrollY>innerHeight*.5)return;const b=$('.b-c',rmc);b.classList.add('po');setTimeout(()=>{b.classList.remove('po');oshi('c')},260)},6500);cv.addEventListener('webglcontextlost',()=>{cv.classList.remove('on');ta=0})}catch(e){gl=null}})()}
/* 13時までの時計：いまの時刻と、あと何分 */
const hh=$('#hh'),hm=$('#hm'),tkn=$('#tkn');const tok=()=>{const d=new Date(Date.now()+324e5),m=SHOT?634:d.getUTCHours()*60+d.getUTCMinutes();hh.style.setProperty('--a',m/2%360+'deg');hm.style.setProperty('--a',m*6%360+'deg');const g=780-m,x=(g>=60?`<b>${g/60|0}</b>時間`:'')+(g%60||g<60?`<b>${g%60}</b>分`:'');
tkn.innerHTML=E.classList.contains('closed')&&m<480?'今朝は、8時から電話を受け付けます。<br>13時までのご連絡で、即日か翌日に対応します。':m>=480&&m<780&&!E.classList.contains('closed')?`13時まで、あと${x}。<br>いまなら、即日か翌日の<br class="sp">対応に間に合います。`:'次の区切りは、明日の13時です。<br>それまでのご連絡で、即日か翌日に対応します。'};D.addEventListener('nk:now',tok);if(SHOT)tok();else{seen($('.tkc'),()=>{tok();setInterval(tok,15e3)},.3)}
/* 気になる音 */
const NY={a:['ポコポコ','故障では、ありません','気密性の高い建物で、よく鳴る音です。','建物の換気で、部屋の中と外の気圧に差ができると、エアコンの中の空気が動いて鳴ります。<br>「エアカットバルブ」という部品を付けると、止められます。','エアコンからポコポコと音がする','n'],
b:['プシュー','故障では、ありません','配管を流れる、ガスの音です。','「シュルシュル」と聞こえることもあります。<br>寒い日に、室外機の霜を取る運転をしている時に、よく鳴ります。','室外機からプシューと音がする','n'],
c:['ポタポタ','故障では、ありません','冬に水が出るのは、正常な運転です。','暖房を使うと、室外機に付いた霜がとけて水になります。<br>足もとがぬれて困るときは、専用の部品で改善できます。','室外機の下から水が出る','n'],
d:['ビチャッ','直せます','水が、みぞに流れていません。','エアコンから出る水が、廊下の排水のみぞに、きちんと落ちていないのが主な原因です。<br>管をつないで、みぞまで流れるようにすれば直ります。','ドレンの水で廊下がぬれる','y'],
e:['ぬる〜い','まず、2つ確かめてください','室外機のまわりと、フィルターを。','室外機の前に、物を置いていませんか。フィルターに、ほこりが付いていませんか。<br>お引越しで移設したエアコンは、ガスが減っていることがあります。点検は8,000円〜（税別）です。','冷えない・暖まらない','y']};
const nyb=$('#nyb'),ny=k=>{const s=NY[k];nyb.dataset.f=k;nyb.dataset.v=s[5];$$('[data-f]',$('.nyt')).forEach(b=>b.setAttribute('aria-selected',String(b.dataset.f===k)));$('#on').textContent=s[0];$('#n0').textContent=s[1];$('#n1').textContent=s[2];$('#n2').innerHTML=s[3];$('#n3').dataset.memo=s[4];const a=$('#nya');a.style.animation='none';void a.offsetWidth;a.style.animation=''};
$$('.nyt button').forEach(b=>b.onclick=()=>{ny(b.dataset.f);{const t=b.parentElement;t.scrollTo({left:b.offsetLeft-(t.clientWidth-b.offsetWidth)/2,behavior:RM?'auto':'smooth'})}if(SP.matches&&!RM){const r=nyb.getBoundingClientRect();if(r.top>innerHeight*.5)scrollBy({top:r.top-innerHeight*.28,behavior:'smooth'})}});ny('a');
/* 屋根を持ちあげる */
const anp=$('#anp'),an=$('#antena'),anb=$('#anb'),yane=v=>{anp.classList.toggle('ake',v);an.classList.toggle('ake',v);$('span',anb).textContent=v?'屋根を、もどす':'屋根を、持ちあげる'};let at=0;anb.onclick=()=>{at=1;yane(!anp.classList.contains('ake'))};if(SHOT)yane(true);else seen(anp,()=>setTimeout(()=>{if(!at)yane(true)},5200),.6);
/* うちだと、いくら？ */
const num=s=>+String(s).replace(/[^\d]/g,'')||0,yen=v=>v.toLocaleString('ja-JP'),nv=k=>num(($(`[data-n=${k}]`)||{}).textContent),iq=$('.iq');let dn=1,sh=0;
const KK={set:['本体つき','エアコンの取り付け'],shin:['新品の取り付け','エアコンの取り付け','n1'],chu:['中古の取り付け','エアコンの取り付け','n2'],ido:['お引越しの移設','取り外し・お引越し','n4'],hazu:['取り外し','取り外し・お引越し','n3'],ten:['点検','エアコンの修理・点検','n5'],no:['','アンテナ']},OP={a1:['屋根裏アンテナ',0],a2:['屋根馬アンテナ',0],a3:['平面アンテナ',0],a4:['BSアンテナ 新規',0],bo:['ブースター',15000],bu:['分配工事',10000]};
const calc=()=>{const k=$('[name=k]:checked',iq).value,j=$('[name=j]:checked',iq).value,O=$$('[name=o]:checked',iq).map(x=>x.value),L=[],s=KK[k],n=dn>1?` ×${dn}`:'';$('#jo').hidden=k!=='set';$('#da').hidden=k==='no';$('#fr').hidden=!/set|shin|chu/.test(k);$('#dn').textContent=dn;
if(k==='set')L.push([`本体つき ${j}畳用${n}`,nv('p'+j)*dn]);else if(k!=='no')L.push([s[0]+n,nv(s[2])*dn]);if(O.includes('old')&&!$('#fr').hidden)L.push(['古いエアコンの取り外し'+n,nv('n3')*dn]);for(const o in OP)if(O.includes(o))L.push([OP[o][0],OP[o][1]||nv(o)]);
$$('[data-set]').forEach(b=>b.setAttribute('aria-pressed',String(k==='set'&&b.dataset.set===j)));
const sum=L.reduce((a,b)=>a+b[1],0),el=$('#kin'),from=num(el.textContent),t0=performance.now(),id=++sh;$('#kiz').textContent=yen(Math.floor(sum*1.1));$('#kud').innerHTML=L.map(([a,b])=>`<dt>${a}</dt><dd>${yen(b)}円〜</dd>`).join('')||'<dt>左から、選んでください。</dt>';
const f=x=>{if(id!==sh)return;const p=Math.min(1,(x-t0)/420),e=1-(1-p)**3;el.textContent=yen(p<1?Math.round((from+(sum-from)*e)/1000)*1000:sum);if(p<1)requestAnimationFrame(f)};if(RM)el.textContent=yen(sum);else requestAnimationFrame(f);
const an=['a1','a2','a3','a4','bo','bu'].some(x=>O.includes(x)),b=$('#kbt');b.dataset.pick=[k!=='no'?s[1]:'',an?'アンテナ':''].filter(Boolean).join(',')||'まだ分からない';b.dataset.memo=L.length?L.map(x=>x[0]).join('、')+`（目安 ${yen(sum)}円〜 税別）`:''};
iq.addEventListener('change',calc);$$('[data-d]').forEach(b=>b.onclick=()=>{dn=Math.max(1,Math.min(9,dn+ +b.dataset.d));calc()});$$('[data-set]').forEach(b=>b.onclick=()=>{$('[name=k][value=set]',iq).checked=true;$(`[name=j][value="${b.dataset.set}"]`,iq).checked=true;calc();const r=$('#ikura').getBoundingClientRect();if(r.top>innerHeight*.72)scrollBy({top:r.top-innerHeight*.3,behavior:RM?'auto':'smooth'})});calc();
/* 業務用：お店に合う形 */
const gb=$$('.gyt button'),ba=b=>{gb.forEach(x=>x.setAttribute('aria-checked',String(x===b)));const k=b.dataset.k.split(' ');$$('#g8 li').forEach(l=>l.classList.toggle('on',k.includes(l.dataset.k)));$('#gyn').textContent=`${b.textContent}に合う形、${k.length}つ`;$('#gyl').innerHTML=b.dataset.p.split('｜').map(x=>`<li>${x}</li>`).join('');$('#gbt').dataset.memo=b.textContent+'のエアコン'};gb.forEach(b=>b.onclick=()=>ba(b));ba(gb[1]);
/* お伺いする町 */
const aa=$('#aa'),area=k=>{$$('.mg1').forEach(x=>x.classList.toggle('on1',x.dataset.a===k));aa.innerHTML=`<b>${k}</b>へ伺います。<br>13時までのご連絡で、即日か翌日に対応します。`};$$('.mg1').forEach(x=>{x.addEventListener('click',()=>area(x.dataset.a));x.addEventListener('keydown',e=>{if(e.key==='Enter')area(x.dataset.a)})});area('熊本市');
D.addEventListener('nk:data',()=>{calc();$('#jirei').hidden=!(NK.data.cases||[]).length});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><h3>${esc(c.a)}　${esc(c.w)}</h3>${c.memo?`<p>${esc(c.memo)}</p>`:''}</a></li>`;
})();

window.SD=(()=>{const N=(k,d)=>{const e=document.querySelector(`[data-n=${k}]`);return e?e.textContent.trim():d},T=(t,l,n)=>`<p class="lc-h">${t}<small>（税別）</small></p><dl>${l.map(([a,b])=>`<dt>${a}</dt><dd>${b}<small>円〜</small></dd>`).join('')}</dl><p>${n}</p>`,G='現場を見て、正確なお見積りをします。',
pr=a=>({'エアコンの取り付け':()=>T('料金の目安',[['本体つき 6畳用',N('p6')],['新品の取り付け',N('n1')],['中古の取り付け',N('n2')]],G),'取り外し・お引越し':()=>T('料金の目安',[['お引越しの移設',N('n4')],['取り外し',N('n3')]],G),'エアコンの修理・点検':()=>T('料金の目安',[['家庭用の点検',N('n5')]],'全メーカーの点検と修理に対応します。'),'アンテナ':()=>T('料金の目安',[['屋根裏',N('a1')],['平面',N('a3')],['BS 新規',N('a4')]],'地上波アンテナは5年保証です（災害除く）。'),'業務用エアコン':()=>'取り付け・取り外しのお見積りは無料です。','配管カバー':()=>'配管の長さを見て、お見積りします。','事業者の方':()=>'100％自社施工です。メーカー・型式・タイプ・設置場所が分かると、早くお返事できます。'}[a[0]]||(()=>'分かる範囲で大丈夫です。一緒に決めていきましょう。'))();
const Q={'エアコンの取り付け':['本体も頼みたい','ネットなどで買った','中古がある','まだ決めていない'],'取り外し・お引越し':['お引越しで移したい','取り外しだけ'],'エアコンの修理・点検':['冷えない・暖まらない','水がもれる','変な音がする','点検したい'],'業務用エアコン':['お店','事務所','工場・倉庫','施設'],'アンテナ':['新しく付けたい','映りが悪い','屋根裏に付けたい','BSも見たい'],'配管カバー':['室内','室外','両方'],'事業者の方':['不動産','ハウスメーカー','電気工事店','工務店'],'まだ分からない':['エアコンのこと','アンテナのこと','費用を知りたい']};
return{n:'フレア',line:'',chat:1,tel:'0120-458-690',hi:['こんにちは。えあこん工房フレアです。','どのご相談ですか？'],q:[{k:'ご相談',o:[['エアコンの取り付け','ac'],['取り外し・お引越し','swap'],['エアコンの修理・点検','tool'],['業務用エアコン','shop'],['アンテナ','ant'],['配管カバー','pipe'],['事業者の方','bldg'],['まだ分からない','q']]},
{k:'くわしく',t:a=>[pr(a),/事業者/.test(a[0])?'お仕事は、どちらですか？':'どれに近いですか？'],o:a=>Q[a[0]]||Q['まだ分からない']},{k:'お住まい',t:'どちらへ伺いましょう？',o:['熊本市','玉名市','菊池市','合志市','宇土市','益城町','菊陽町','大津町','御船町・甲佐町・嘉島町','そのほか']}],
end:a=>[(a[2]==='そのほか'?'そのほかの地域も、ご相談ください。':`${a[2]}へ伺います。`)+'13時までのご連絡で、即日か翌日に対応します。','いまの様子の写真があると、話が早く進みます。続きは、フォームかお電話でどうぞ。'],
src:{kbt:a=>({A:[(a.dataset.pick||'').replace(/,/g,'・'),a.dataset.memo||''],t:['計算の内容を受けとりました。'+G,'どちらへ伺いましょう？']})},form:a=>({where:a[0],memo:a[1],area:a[2]})}})();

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
