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

// 長野漏水調査 鮎澤設備　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,esc,seen,tpl}=NK;
/* 最初の画面：地面に集音器をあてて、漏れている所をさがす → 直す → 減免の申請 */
{const F=$('#fv'),T=$('#ts1'),C=$('#cv0'),c=C.getContext('2d'),M=$('#mi0'),O=$('#ot'),H=$('#hw'),P=$('#pi i'),S=$$('#sa3 li'),SB=$('#oto');
let W=0,G=0,k=1,sp=false,x=0,tx=0,lx=0,py=0,st=0,at=0,hold=0,dm=0,used=0,vis=true,DR=[],raf=0,auto=0,R=0;
const rem=()=>parseFloat(getComputedStyle(E).fontSize),rg=()=>sp?[W*.1,W*.9]:[W/2-39*rem(),W/2+11*rem()];
const B='#1EA5E0',K='#0E1114',Y='#FFE14A';let dots;
const size=()=>{const r=C.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),o=W;W=r.width;G=r.height;C.width=W*d;C.height=G*d;c.setTransform(d,0,0,d,0,0);sp=innerWidth<1100;k=sp?W/430:Math.min(W,1440)/1440;py=G*(sp?.60:.45);if(o&&o!==W){x*=W/o;tx=x;lx*=W/o}
const q=D.createElement('canvas');q.width=q.height=6;const g=q.getContext('2d');g.fillStyle=K;for(const[a,b]of[[1.5,1.5],[4.5,4.5]]){g.beginPath();g.arc(a,b,1.05,0,7);g.fill()}dots=c.createPattern(q,'repeat')};
const rr=(a,b,w,h,r)=>{c.beginPath();c.roundRect?c.roundRect(a,b,w,h,r):c.rect(a,b,w,h)};
const pr=()=>{const[a,b]=rg();return Math.max(0,1-Math.abs(x-lx)/((b-a)*.40))};
const pipe=t=>{const h=46*k*(sp?1.05:1);c.fillStyle='#fff';c.fillRect(-9,py-h/2,W+18,h);c.fillStyle=B;c.fillRect(-9,py-h*.36,W+18,h*.16);c.fillStyle='#fff';for(let i=-1;i<W/90/k+1;i++)c.fillRect((i*90+(t*.12)%90)*k,py-h*.36,26*k,h*.16);c.fillStyle=dots;c.fillRect(-9,py+h*.08,W+18,h*.42);c.lineWidth=5*k+1;c.strokeStyle='#fff';c.strokeRect(-20,py-h/2,W+40,h);
for(let i=0;i*330*k<W+200;i++){let a=(i*330-120)*k+(W/2)%(330*k);if(Math.abs(a+15*k-lx)<110*k)a+=(a<lx?-1:1)*70*k;c.fillStyle='#fff';rr(a,py-h*.66,30*k,h*1.32,5*k);c.fill();c.fillStyle=dots;c.fillRect(a+16*k,py-h*.62,12*k,h*1.24);c.strokeStyle=K;c.lineWidth=3*k+1;c.stroke()}
if(st<2){c.beginPath();for(let i=0;i<16;i++){const u=i/16*6.283,q=(i%2?13:27)*k;c.lineTo(lx+Math.cos(u)*q,py-h*.32+Math.sin(u)*q*.7)}c.closePath();c.fillStyle=Y;c.fill();c.strokeStyle=K;c.lineWidth=3.5*k+1;c.stroke()}
else{const s=RM||SHOT?1:Math.min(1,(t-at)/260),z=1+(1-s)*1.4;c.save();c.translate(lx,py);c.scale(z,z);c.globalAlpha=s;rr(-44*k,-h*.72,88*k,h*1.44,9*k);c.fillStyle=Y;c.fill();c.fillStyle=dots;c.fillRect(-42*k,h*.24,84*k,h*.44);c.strokeStyle=K;c.lineWidth=4*k+1;rr(-44*k,-h*.72,88*k,h*1.44,9*k);c.stroke();c.fillStyle='#fff';for(const[a,b]of[[-26,-.42],[26,-.42],[-26,.42],[26,.42]]){c.beginPath();c.arc(a*k,b*h,7*k,0,7);c.fill();c.stroke()}c.restore()}};
const wet=t=>{const g=9*k,m=st>=2?.55:1;c.fillStyle=B;for(let a=-17;a<18;a++)for(let b=-11;b<14;b++){const X=lx+(a+(b&1?.5:0))*g*1.15,Yy=py+b*g,d=Math.hypot((X-lx)/1.35,Yy-py-8*k)/(100*k);if(d<1){const q=(1-d)**.8*4.6*k*m*(1+.12*Math.sin(t*.004+a+b));if(q>.5){c.beginPath();c.arc(X,Yy,q,0,7);c.fill()}}}};
const drops=(t,n)=>{if(st===1)for(let i=0;i<n;i++)DR.push({x:lx+(Math.random()-.5)*16*k,y:py-14*k,u:(Math.random()-.5)*7*k,v:(-4.4-Math.random()*6.2)*k*(sp?.86:1),r:(3+Math.random()**1.6*7.4)*k,l:0});DR=DR.filter(d=>d.l<70&&d.y<G+20);for(const d of DR){d.x+=d.u;d.y+=d.v;d.v+=.30*k;d.l++}c.lineWidth=2*k+.6;for(const d of DR){const v=Math.hypot(d.u,d.v),L=d.r*(1+Math.min(1.7,v/(5*k)*.9));c.save();c.translate(d.x,d.y);c.rotate(Math.atan2(d.v,d.u));c.beginPath();c.moveTo(-L*1.25,0);c.quadraticCurveTo(-d.r*.2,-d.r,d.r*.55,-d.r*.72);c.arc(d.r*.35,0,d.r*.76,-1.25,1.25);c.quadraticCurveTo(-d.r*.2,d.r,-L*1.25,0);c.closePath();c.fillStyle=d.r>6.4*k?'#fff':B;c.fill();c.strokeStyle=d.r>6.4*k?B:'#fff';c.stroke();c.restore()}};
const wave=(t,p)=>{const n=sp?70:120,w=(sp?170:300)*k,A=(3+50*p*p)*k;c.beginPath();for(let i=0;i<=n;i++){const u=i/n*2-1,e=Math.cos(u*1.57)**2,v=Math.sin(i*.62+t*.021)+.6*Math.sin(i*1.31-t*.033)+.55*Math.sin(i*2.9+t*.05);c.lineTo(x+u*w,py+v*A*e*.62)}c.lineJoin='round';c.lineWidth=(4+3*p)*k+1;c.strokeStyle=p>.80?Y:p>.36?B:'#fff';c.stroke();c.lineCap='round';for(let i=1;i<4;i++){const q=((t*.0011+i/3)%1);c.globalAlpha=(1-q)*(.25+.75*p);c.beginPath();c.arc(x,-10*k,(30+q*86)*k,.5,2.64);c.lineWidth=4*k;c.strokeStyle='#fff';c.stroke()}c.globalAlpha=1;c.lineCap='butt'};
const draw=t=>{c.clearRect(0,0,W,G);const p=pr();M.style.setProperty('--x',x.toFixed(1));O.style.setProperty('--x',x.toFixed(1));O.style.setProperty('--p',(p*p).toFixed(3));const w=p<.18?'しーん…':p<.5?'サー…':p<.84?'サーーッ…':'シューーーッ!!';if(O.textContent!==w)O.textContent=w;
if(!st)wave(t,p);else{R=SHOT||RM?W*2:Math.min(W*1.2,R+(t-(draw.t||t))*1.5);c.save();c.beginPath();c.arc(lx,py,R,0,7);c.clip();wet(t);pipe(t);c.restore();if(R<W&&!RM){c.beginPath();c.arc(lx,py,R,0,7);c.lineWidth=6*k;c.strokeStyle=Y;c.stroke()}drops(t,sp?2:3)}draw.t=t};
/* 段 */
const TX=['地面に\u200bあてて、\u200b水の音を\u200bさがしてください。','ここです！\u200b 水が\u200b漏れています。','金具を\u200b巻いて、\u200b水を\u200b止めました。','減免の申請まで、\u200bまとめて全部。'];
const go=n=>{st=n;at=performance.now();clearTimeout(auto);F.dataset.s=n;F.classList.toggle('mitsu',n>0);H.textContent=TX[n];P.textContent=n?'!!':'？';S.forEach((l,i)=>{l.classList.toggle('on',i<n);l.classList.toggle('nx1',n>0&&i===n)});let q=$('.mou',T);if(n===3){if(!q){q=D.createElement('button');q.type='button';q.className='mou';q.textContent='もう一度さがす';q.onclick=()=>{again()};H.after(q)}}else if(q)q.remove();const kp=$('.kp1',T);if(n===3&&!kp){const e=D.createElement('div');e.className='kp1';e.setAttribute('aria-hidden','true');e.innerHTML='<b>減免申請書</b><i></i><i></i><i></i><u>済</u>';e.style.left=lx+'px';T.append(e)}else if(n<3&&kp)kp.remove();
if(n&&n<3&&!SHOT&&!RM)auto=setTimeout(()=>go(n+1),n===1?3200:2600);if((RM||SHOT)&&W)draw(performance.now())};
const again=()=>{const[a,b]=rg();dm=0;R=0;DR=[];let v;do v=a+(b-a)*(.12+Math.random()*.76);while(Math.abs(v-x)<(b-a)*.3);lx=v;go(0)};
S.forEach((l,i)=>$('button',l).onclick=()=>{used=1;if(st===i&&i)go(i+1);else if(!st)sagasu();else if(st>i+1||st===3)again()});
let dm0=0,x0=0;const tick=t=>{raf=0;if(!vis||D.hidden)return;if(dm&&!st){const u=Math.min(1,(t-dm0)/3600),e=u<.5?2*u*u:1-(-2*u+2)**2/2,o=Math.sin(u*9)*(1-u)*26*k;tx=x0+(lx-x0)*e+o}x+=(tx-x)*(dm?.5:.22);const p=pr();if(!st){const[a,b]=rg();if(Math.abs(x-lx)<(b-a)*(dm?.018:.08)){hold+=1;if(hold>(dm?10:7)){hold=0;dm=0;go(1)}}else hold=0}snd(p);draw(t);raf=requestAnimationFrame(tick)};
const kick=()=>{if(!raf&&!SHOT&&!RM)raf=requestAnimationFrame(tick)};
/* 音 */
let AC,GN;const snd=p=>{if(!AC||AC.state!=='running')return;const v=st>=2?0:st===1?.20:p*p*.20+.004;GN.gain.setTargetAtTime(v,AC.currentTime,.05)};
SB.onclick=()=>{const on=SB.getAttribute('aria-pressed')!=='true';SB.setAttribute('aria-pressed',String(on));$('span',SB).textContent=on?'音を消す':'音を出す';if(on){if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*2,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createBiquadFilter();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=1500;f.Q.value=.7;g.type='lowpass';g.frequency.value=4200;GN=AC.createGain();GN.gain.value=0;s.connect(f).connect(g).connect(GN).connect(AC.destination);s.start()}AC.resume();if(st>1)again()}else AC&&AC.suspend()};
/* 動かす。手をはなして3秒たったら、自分でさがしに行く */
let dn=0,rel=0;const sagasu=()=>{if(st||dm)return;dm=1;dm0=performance.now();x0=x},matsu=()=>{clearTimeout(rel);rel=setTimeout(()=>dn?matsu():sagasu(),3000)};for(const[n,v]of[['pointerdown',1],['pointerup',0],['pointercancel',0]])addEventListener(n,()=>{dn=v},{passive:true});
const mv=e=>{if(st)return;matsu();const r=C.getBoundingClientRect(),[a,b]=rg();used=1;dm=0;tx=Math.max(a,Math.min(b,e.clientX-r.left))};
M.addEventListener('pointerdown',e=>{M.setPointerCapture(e.pointerId);mv(e)});M.addEventListener('pointermove',e=>{if(M.hasPointerCapture(e.pointerId))mv(e)});
T.addEventListener('pointerdown',e=>{if(!e.target.closest('button,a'))mv(e)});T.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!e.target.closest('button,a'))mv(e)});
F.addEventListener('mousemove',e=>{if(!sp&&!dm&&used|0&&e.clientY>T.getBoundingClientRect().top-90&&!e.target.closest('.sa3,.fvc,.gd'))mv(e)});
M.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d&&!st){e.preventDefault();dm=0;used=1;const[a,b]=rg();tx=Math.max(a,Math.min(b,tx+d*(b-a)*.04));matsu()}});
new IntersectionObserver(v=>{vis=v[0].isIntersecting;if(vis)kick();else if(AC&&AC.state==='running'){SB.click()}},{threshold:.05}).observe(F);D.addEventListener('visibilitychange',kick);
const st0=()=>{size();const[a,b]=rg();x=x0=tx=a+(b-a)*(sp?.22:.04);lx=a+(b-a)*(sp?.58:.60);if(SHOT||RM){x=tx=lx;go(1);for(let i=0;i<34;i++){draw(i*16)}return}go(0);draw(0);setTimeout(()=>{if(!used){dm=1;dm0=performance.now();x0=x}},1500);kick()};
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{size();draw(performance.now())},120)});st0();F.saiten=n=>go(n)}
/* 水道メーター：蛇口を全部閉めても回っていたら */
{const L=$$('#ja3 button'),V=$('.mev'),m=$('#mr'),b=$('#mrb');const f=()=>{const n=L.filter(x=>x.getAttribute('aria-pressed')!=='true').length;V.style.setProperty('--v',[3.4,2.1,1.5,.95][n]+'s');V.classList.toggle('tada',!n);b.hidden=!!n;m.innerHTML=n===3?'蛇口を\u200b3つとも、\u200b閉めて\u200bみてください。':n?`あと${n}つ、\u200b閉めてください。`:'<b>それでも\u200bコマが\u200b回っていたら。</b><br>どこかで、\u200b漏れているかも\u200bしれません。'};L.forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed',String(x.getAttribute('aria-pressed')!=='true'));f()});if(SHOT)L.forEach(x=>x.setAttribute('aria-pressed','true'));f()}
/* できること：見ている所まで、水が流れる */
{const U=$('.kl'),I=$$('li',U);const f=()=>{const r=U.getBoundingClientRect(),q=SHOT||RM?100:Math.max(0,Math.min(100,(innerHeight*.66-r.top)/r.height*100));U.style.setProperty('--q',q);I.forEach(l=>{const a=l.getBoundingClientRect();l.classList.toggle('on',(a.top+a.height/2-r.top)/r.height*100<q)})};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
/* 代表：動物に好かれる */
{const T=$('#tr1'),p=$('#pk0'),A=$('#tt1').innerHTML,B=$('#tt2').innerHTML,sp=innerWidth<1100,Q=sp?[[13.2,23.300,5.6,0,1],[.8,0,6.4,1,0],[6.8,6.100,5.4,1,1],[24,23.200,5.4,1,0],[19.4,19,5.4,0,0],[33,0,5.8,0,1],[0,9.500,5,1,0]]:[[19.200,38.500,8.600,0,1],[17,0,10,1,0],[5,10.500,8.400,1,1],[36.800,38,8.200,1,0],[28.600,31.400,8,0,0],[-3,24,8,1,0],[52,0,8.600,0,1]];let n=0;
const add=()=>{if(n>=Q.length){n=0;T.innerHTML='';return add()}const[a,b,w,f,c]=Q[n++],i=D.createElement('i');i.className=f?'fl':'';i.style.cssText=`--x:${a}rem;--yy:${b}rem;--w:${w}rem;--dx:${f?-26:26}rem`;i.innerHTML=c?B:A;T.append(i)};
const go=k=>{for(let i=0;i<k;i++)SHOT||RM?add():setTimeout(add,250+i*620)};p.onclick=()=>add();seen($('#nw1'),()=>go(SHOT?5:3),.4)}
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><img src="${esc(c.img)}" alt=""><h4>${esc([c.w,[c.a,c.name].filter(Boolean).join('　')].filter(Boolean).join('　'))}</h4>${c.memo?`<p>${esc(c.memo)}</p>`:''}</li>`;
/* 音の聞き当て：3つの音から、水漏れをさがす。音は、その場で作る */
{const S=$('#kiki'),B=$('#otb'),L=$$('#o3 li'),SAY={tori:'それは、​野鳥です。<br>趣味は、​観察と​撮影です。',inu:'それは、​ぴんくの​いびき！<br>毎日いっしょに​寝ています。',mizu:'正解！​ それが、​<br>水漏れの​音です。'},DU={tori:2700,inu:3600,mizu:3000};let A,out,nb,cur=null,t0=0,raf=0;
const noise=()=>{if(!nb){const n=A.sampleRate*2;nb=A.createBuffer(1,n,A.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1}const s=A.createBufferSource();s.buffer=nb;s.loop=true;return s},F=(t,f,q)=>{const b=A.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b},G=v=>{const g=A.createGain();g.gain.value=v;return g};
const play=k=>{const T=A.currentTime+.04;out&&out.gain.setTargetAtTime(0,A.currentTime,.03);out=G(1);out.connect(A.destination);const O=out;
if(k==='mizu'){for(const[f,q,v]of[[1500,.7,.26],[4200,1.200,.13]]){const s=noise(),g=G(0);s.connect(F('bandpass',f,q)).connect(g);const c=s,b=F('bandpass',f,q);s.disconnect();s.connect(b);b.connect(g);g.connect(O);g.gain.setTargetAtTime(v,T,.16);g.gain.setTargetAtTime(0,T+2.500,.14);s.start(T);s.stop(T+3.200)}}
if(k==='tori')for(let r=0;r<3;r++)for(const[a,f,f2,d,v]of[[0,6300,6000,.070,.13],[.140,6300,6000,.070,.13],[.290,4700,4350,.240,.17]]){const o=A.createOscillator(),g=G(0),t=T+r*.820+a;o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.setValueAtTime(v,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(O);o.start(t);o.stop(t+d+.05)}
if(k==='inu')for(let r=0;r<2;r++){const t=T+r*1.750,s=noise(),b=F('bandpass',230,1.100),g=G(0),am=G(.5),l=A.createOscillator(),lg=G(.5),o=A.createOscillator(),og=G(0),lp=F('lowpass',420,.8);l.type='square';l.frequency.setValueAtTime(21,t);l.frequency.linearRampToValueAtTime(31,t+.850);l.connect(lg);lg.connect(am.gain);b.frequency.setValueAtTime(210,t);b.frequency.linearRampToValueAtTime(560,t+.850);s.connect(b);b.connect(am);o.type='sawtooth';o.frequency.setValueAtTime(58,t);o.frequency.linearRampToValueAtTime(78,t+.850);o.connect(lp);lp.connect(og);og.connect(am);og.gain.value=.34;am.connect(g);g.connect(O);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.95,t+.550);g.gain.linearRampToValueAtTime(0,t+.900);for(const x of[s,l,o]){x.start(t);x.stop(t+1)}
const h=noise(),hb=F('bandpass',900,.6),hg=G(0);h.connect(hb);hb.connect(hg);hg.connect(O);hg.gain.setValueAtTime(0,t+1);hg.gain.linearRampToValueAtTime(.085,t+1.150);hg.gain.linearRampToValueAtTime(0,t+1.650);h.start(t+1);h.stop(t+1.700)}};
/* 波の形：静かなときも、うっすら見える */
const amp=(k,u,s)=>{const x=u*8+s*2.200;if(k==='mizu')return .30+.55*Math.abs(Math.sin(x*7.300)*Math.sin(x*3.100+1)+.4*Math.sin(x*17));if(k==='tori'){const q=((u*3+s*.6)%1+1)%1;return q<.10||(q>.17&&q<.27)?.62:q>.36&&q<.66?.92*Math.sin((q-.36)/.30*3.14):.05}const q=((u*2+s*.5)%1+1)%1;return q<.52?.95*Math.sin(q/.52*3.14)**1.500*(.55+.45*Math.sign(Math.sin(q*150))):q>.6?.22*Math.sin((q-.6)/.4*3.14):.05};
const draw=(li,s,on)=>{const c=$('canvas',li),r=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!==Math.round(w*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}const g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);const sp=innerWidth<1100,x0=sp?w*.10:w*.06,x1=sp?w*.90:w*.94,y=sp?h*.48:h*.44,H=(sp?h*.17:h*.27)*(on?1:.42),st=sp?5:9;g.fillStyle=on?(li.dataset.k==='mizu'?'#1EA5E0':'#FFE14A'):'#5B6670';for(let a=x0;a<x1;a+=st){const v=Math.max(.05,amp(li.dataset.k,(a-x0)/(x1-x0),s))*H;g.fillRect(a,y-v,st*.55,v*2)}};
const loop=t=>{raf=0;if(!cur)return;const s=(t-t0)/1000;draw(cur,s,1);if(t-t0<DU[cur.dataset.k])raf=requestAnimationFrame(loop);else{draw(cur,0,0);cur.classList.remove('nari');cur=null}};
const say=k=>{B.innerHTML=SAY[k];B.classList.remove('po');void B.offsetWidth;B.classList.add('po')};
L.forEach(li=>{const k=li.dataset.k;$('button',li).onclick=()=>{if(!A)A=new(window.AudioContext||window.webkitAudioContext)();A.resume();if(cur&&cur!==li){draw(cur,0,0);cur.classList.remove('nari')}cur=li;t0=performance.now();li.classList.add('nari');play(k);if(!raf)raf=requestAnimationFrame(loop);B.textContent='……';setTimeout(()=>{li.classList.add('on');if(k==='mizu')S.classList.add('atari');say(k);$('.ans',li).setAttribute('aria-hidden','false')},RM?0:1500)};
li.onclick=e=>{if(li.classList.contains('on')&&!e.target.closest('button')){li.classList.remove('on');$('button',li).click()}}});
const d0=()=>L.forEach(l=>draw(l,0,0));d0();addEventListener('resize',d0);if(SHOT){L.forEach(l=>l.classList.add('on'));B.innerHTML=SAY.mizu}
new IntersectionObserver(v=>{if(!v[0].isIntersecting&&A&&A.state==='running'){A.suspend()}},{threshold:0}).observe(S);window.__oto={play,SAY}}
/* 聞き当ておわり */
})();

window.SD=(()=>{const W={'水道料金が高い':'使い方が同じなのに料金が上がったときは、漏水かもしれません。家じゅうの蛇口を閉めて、メーターのコマが回っていないか見てください。','水がもれている':'できそうなら、水道メーターの横の元栓を右に回して、水を止めてください。夜間もお電話ください。','排水がつまる':'配管を洗って、流れをもどします。','お湯が出ない':'ボイラーもエコキュートも、修理と設置に対応しています。','水まわりのリフォーム':'キッチン、お風呂、トイレ、洗面台の交換から、内装まで伺います。','まだ分からない':'大丈夫です。見せていただいてから、いっしょに考えます。'};
return{n:'鮎澤設備',line:'',tel:'0266-22-7743',hi:['こんにちは。鮎澤設備です。','何にお困りですか？'],q:[{k:'お困りごと',o:[['水道料金が高い','yen'],['水がもれている','drop'],['排水がつまる','pipe'],['お湯が出ない','heat'],['水まわりのリフォーム','house'],['まだ分からない','q']]},
{k:'場所',t:a=>[W[a[0]],'どのあたりですか？'],o:['庭・駐車場','キッチン','お風呂','トイレ','分からない']},
{k:'お住まい',t:'お住まいはどちらですか？',o:['岡谷市','岡谷市の外']}],
end:a=>[`${a[2]}ですね。`,'写真があると、話が早く進みます。LINEがひらいたら、<b>写真も送ってください。</b>'],
src:{mrb:()=>({A:['水道料金が高い'],t:['蛇口を閉めても、メーターが回っているのですね。漏水かもしれません。','どのあたりですか？']})},form:a=>({where:a[0],memo:a[1],area:a[2]})}})();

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
