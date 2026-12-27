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

// 有限会社 藤目塗装　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,ic,esc,seen,tpl}=NK;const Q=new URLSearchParams(location.search),SP=matchMedia('(max-width:1099px)'),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ==== 最初の画面：1・1・1・6と押すと、白い町に色がつく ==== */
const fv=$('#fv'),mc=$('#mc'),cv=$('#cv'),cs=$('#cs'),mi=$('.mi',mc),ky=$$('#ky button'),bk=$('#bnk'),AI=2720/1154,W0=.36;
/* 家ごとの場所（上・下・左・右）と、しぶきの色 */
const IE={1:[.124,.263,.805,.917,'#7C6A5C'],2:[.225,.326,.599,.668,'#3E8FC4'],3:[.235,.396,.714,.786,'#F08A35'],4:[.278,.466,.535,.605,'#5E4636'],5:[.312,.474,.625,.689,'#9CC9D6'],6:[.292,.453,.726,.808,'#27456F'],7:[.257,.475,.84,.961,'#D9BC8C'],8:[.428,.613,.42,.49,'#D0454D'],9:[.36,.587,.502,.556,'#F0C02B'],10:[.385,.605,.561,.646,'#3E92CC'],11:[.408,.659,.661,.741,'#4FA06B'],12:[.457,.711,.727,.825,'#F27A24'],13:[.406,.617,.934,.999,'#B84552'],14:[.582,.774,.808,.887,'#8CCBD8'],15:[.573,.89,.869,.975,'#2F68A6'],16:[.682,.894,.535,.612,'#58B4DC'],17:[0,1,0,1,'']};
const GR=[[8,9,4,10,2],[5,11,6,12,3],[14,15,13],[7,1,16,17]],CO=['#D92F17','#1767B8','#1A7F45','#FFC61A'],CM=[[.415,.40,1.500],[.600,.46,1.500],[.780,.64,1.500],[.70,.46,1]],CS=[[.545,.42,1.550],[.725,.47,1.550],[.880,.62,1.550],[.70,.46,1]];
const BK0=bk.innerHTML,st={},kd=[0,0,0,0];let wave=null,zen=0,first=0,viv=0,mx=0,my=0,tx=0,ty=0,vis=true,gl,U,dt,box,zoom=null,ap=[],last=0;
const base=()=>{const A=box.width/box.height;let w=1,h=1;if(A<AI)w=A/AI;else h=AI/A;return SP.matches?[cl(.600-w/2,0,1-w),0,w,h]:[(1-w)*.770,(1-h)*.300,w,h]};
const aim=(x,y,z)=>{const b=base(),w=b[2]/z,h=b[3]/z;return[cl(x-w/2,0,1-w),cl(y-h/2,0,1-h),w,h]};let V=[0,0,1,1],G=V;
const size=()=>{box=mc.getBoundingClientRect();const r=Math.min(devicePixelRatio||1,SP.matches?2:1.6);cv.width=Math.round(box.width*r);cv.height=Math.round(box.height*r);cs.width=Math.round(box.width);cs.height=Math.round(box.height);G=zoom?aim(...zoom):base();V=G.slice()};
/* 絵を描く：缶をかたむけたように、上からペンキが流れる */
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',FS=`precision highp float;varying vec2 v;uniform sampler2D C,W,N,B;uniform vec4 V;uniform float T,R,F;uniform vec2 M;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
vec2 nuri(vec2 p){float id=floor(texture2D(N,p).r*255./14.+.5);if(id<.5)return vec2(1.,0.);vec4 b=texture2D(B,vec2((id+.5)/18.,.5));float y=(p.y-b.g)/max(b.b-b.g,.01);float e=b.r*2.05-y-(n(vec2(p.x*170.,id*7.))*.62+n(vec2(p.x*480.,id*3.))*.20)*step(.004,b.r)-.02;return vec2(smoothstep(0.,.05,e),smoothstep(0.,.05,e)*(1.-smoothstep(.06,.30,e))*step(b.r,.985));}
void main(){vec2 p=V.xy+v*V.zw;p.x+=M.x*(p.y-.45)*.020;p.y+=M.y*(p.y-.45)*.010;p=clamp(p,.001,.999);
float w=texture2D(N,p).g;vec2 q=p+w*(vec2(n(p*vec2(90.,210.)+T*.55),n(p*vec2(80.,180.)-T*.45+9.))-.5)*.0032;
vec3 c=texture2D(C,q).rgb,u=c;if(p.x>${W0+.002})u=texture2D(W,vec2((q.x-${W0})/${1-W0},q.y)).rgb;
vec2 d=.00028*vec2(1.,2.357)*V.z,m=(nuri(p)+nuri(p+d)+nuri(p-d)+nuri(p+vec2(d.x,-d.y)))*.25;vec3 o=mix(u,c,m.x);o+=m.y*.50;
float k=length((p-vec2(.70,.46))*vec2(2.357,1.)),s=clamp((R-k)*3.,0.,1.);float l=dot(o,vec3(.3,.59,.11));vec3 pale=mix(vec3(l),o,.42)*.90+.115;o=mix(mix(pale,o,m.x*step(.5,texture2D(N,p).r*255.)),mix(vec3(l),o,1.10),s);
o+=vec3(1.,.96,.84)*smoothstep(.16,0.,abs(k-R))*.34*F;float g=pow(n(p*vec2(420.,900.)+vec2(T*.7,-T*.5)),9.)*w;o+=g*.5*s;gl_FragColor=vec4(o,1.);}`;
const load=s=>new Promise((a,b)=>{const i=new Image;i.onload=()=>a(i);i.onerror=b;i.src=s});
const start=async()=>{gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:SHOT});if(!gl)throw 0;const s=SP.matches&&innerWidth*(devicePixelRatio||1)<1200?'_s':'';const L=await Promise.all([load(`img/machi_c${s}.webp`),load(`img/machi_w${s}.webp`),load('img/ban.png')]);
const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
U={};'CWNBVTRFM'.split('').forEach(k=>U[k]=gl.getUniformLocation(pr,k));gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
const mx1=gl.getParameter(gl.MAX_TEXTURE_SIZE),tex=(u,i,f)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,x,gl.CLAMP_TO_EDGE));[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,x,f));if(i){let j=i;if(i.width>mx1){j=D.createElement('canvas');j.width=mx1;j.height=Math.round(i.height*mx1/i.width);j.getContext('2d').drawImage(i,0,0,j.width,j.height)}gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,j)}};
tex(0,L[0],gl.LINEAR);tex(1,L[1],gl.LINEAR);tex(2,L[2],gl.NEAREST);tex(3,null,gl.NEAREST);gl.uniform1i(U.C,0);gl.uniform1i(U.W,1);gl.uniform1i(U.N,2);gl.uniform1i(U.B,3);dt=new Uint8Array(72);size();fv.classList.add('gl')};
const es=x=>x<0?0:x>1?1:x*x*(3-2*x);
const paint=t=>{for(let i=1;i<18;i++){const p=st[i]===undefined?0:es((t-st[i])/(i===17?600:1150)),e=IE[i];dt.set([Math.round(p*255),Math.round(e[0]*255),Math.round(e[1]*255),255],i*4)}gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,18,1,0,gl.RGBA,gl.UNSIGNED_BYTE,dt);gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(U.V,...V);gl.uniform1f(U.T,t/1000);const w=wave===null?-1:(t-wave)/1000;gl.uniform1f(U.R,w<0?-1:w*1.25);gl.uniform1f(U.F,w<0?0:Math.max(0,1-w/1.9));gl.uniform2f(U.M,mx,my);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
/* しぶき */
const g2=cs.getContext('2d'),pt=[];const splash=(i,n=38)=>{const e=IE[i];if(!e[4]||SHOT||RM)return;for(let k=0;k<n;k++){const a=-Math.PI*(.12+.76*Math.random()),s=(1.6+Math.random()*4.6)*(box.width/1440+.35);pt.push({x:((e[2]+(e[3]-e[2])*Math.random()-V[0])/V[2])*box.width,y:((e[0]+(e[1]-e[0])*.20-V[1])/V[3])*box.height,u:Math.cos(a)*s,v:Math.sin(a)*s,r:(.9+Math.random()**2.2*5.6)*(SP.matches?.62:Math.min(1.35,.86/V[2])),l:1,c:e[4]})}};
const drops=()=>{if(!pt.length)return;g2.clearRect(0,0,cs.width,cs.height);for(let i=pt.length;i--;){const p=pt[i];p.x+=p.u;p.y+=p.v;p.v+=.17;p.l-=.017;if(p.l<=0){pt.splice(i,1);continue}g2.globalAlpha=Math.min(1,p.l*2);g2.fillStyle=p.c;g2.beginPath();g2.ellipse(p.x,p.y,p.r*.86,p.r*(1+Math.min(.9,Math.abs(p.v)*.12)),Math.atan2(p.v,p.u)-1.57,0,7);g2.fill()}if(!pt.length)g2.clearRect(0,0,cs.width,cs.height)};
/* 音：電話のボタンの音と、塗れた音 */
let ac;const tone=(f,t,d,v,ty='sine',f2)=>{const o=ac.createOscillator(),a=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v,t+.008);a.gain.setValueAtTime(v,t+d*.6);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)},ring=k=>{try{ac=ac||new(window.AudioContext||webkitAudioContext);ac.resume&&ac.resume();const t=ac.currentTime;(k===3?[770,1477]:[697,1209]).forEach(f=>tone(f,t,.17,.060));const P=[523,587,659,784,880];GR[k].forEach((_,i)=>tone(P[i%5]*(k===3?2:1)*1.5,t+.22+i*.13,.16,.035,'triangle',P[i%5]*(k===3?2:1)));if(k===3)[1047,1319,1568,2093].forEach((f,i)=>tone(f,t+1+i*.09,.5,.028,'triangle'))}catch(e){}};
/* 見出しの「いい色」にも、色がつく */
const hi=()=>{const h=$('h1',fv);$$('span',h).forEach(s=>{if(!s.children.length&&s.textContent.includes('いい色'))s.innerHTML=esc(s.textContent).replace('いい色','<em>い</em><em>い</em><em>色</em>')});$$('em',h).forEach((e,i)=>e.style.color=kd[i]?CO[i]:'')};
/* 町を歩く */
const PIN=[[15,.905,.590,'家','外壁も、屋根も','色選びに迷ったら、お家の壁に1㎡ほど塗ってお見せします。','n144','#kawaru','塗る前と、塗ったあと'],[16,.585,.700,'船','船底の塗装も','専務の藤目も、釣り船「塗魂丸」に乗っています。','m_fune','#shigoto','塗ってきた物'],[7,.898,.268,'学校','校舎も、体育館も','徳島文理大学香川校、志度小学校、新田幼稚園。ハワイの高校も塗りました。','hawaii3','#hawaii','ハワイの話'],[14,.838,.592,'病院','病院も、福祉施設も','高松市立みんなの病院、かがわ総合リハビリセンター、おおにし病院など。','','#shigoto','塗ってきた物'],[5,.655,.330,'ビル','ビルも、マンションも','一里山マンション、川辺ビル、内海ビルなど。','m_biru','#shigoto','塗ってきた物'],[12,.765,.470,'お店','お店も、理髪店も','フジカワ理髪店、千房 高松レインボー店、セブンイレブン8店舗など。','m_mise','#soudan','相談する']];
const pin=$('#pin'),pk=$('#pk1');pin.innerHTML=PIN.map((p,i)=>`<button type="button" data-i="${i}"><b>${p[3]}</b></button>`).join('');const pb=$$('button',pin);
const place=()=>pb.forEach((b,i)=>{const p=PIN[i],x=(p[1]-V[0])/V[2]*box.width,y=(p[2]-V[1])/V[3]*box.height;b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`});
const shut=()=>{pk.hidden=true;zoom=null;G=base();pb.forEach(b=>b.classList.remove('sen'));fv.classList.remove('yori')};
pb.forEach((b,i)=>b.onclick=()=>{const p=PIN[i];if(b.classList.contains('sen'))return shut();pb.forEach(x=>x.classList.toggle('sen',x===b));zoom=[p[1]-.045,p[2]+.10,1.62];G=aim(...zoom);fv.classList.add('yori');pk.innerHTML=`<button type="button" class="pkx" aria-label="閉じる">${ic('x')}</button>${p[6]?`<img src="img/${p[6]}.jpg" alt="">`:""}<h3>${p[4]}</h3><p>${p[5]}</p><a class="tl1" href="${p[7]}">${p[8]}${ic('ar')}</a>`;pk.hidden=false;$('.pkx',pk).onclick=shut});
/* ボタンを押す */
const done=q=>{if(zen)return;zen=1;const f=()=>{E.classList.add('iro');fv.classList.add('zen');bk.innerHTML='<b>いいいろ</b>。この番号で、つながります。<button type="button" id="mou">もう一度</button>';$('#mou').onclick=again;place()};q?f():ap.push(setTimeout(f,1250))};
const press=(k,me)=>{if(kd[k])return;const t=performance.now();kd[k]=1;ky[k].setAttribute('aria-pressed','true');hi();GR[k].forEach((i,n)=>{st[i]=t+180+n*130;ap.push(setTimeout(()=>splash(i),260+n*130))});if(me){first=1;ring(k)}const all=kd.every(Boolean);if(all){wave=t+720;G=base();done()}else{const c=(SP.matches?CS:CM)[k];G=aim(...c);ap.push(setTimeout(()=>{if(!zen&&!zoom)G=base()},3400))}next()};
const next=()=>{const n=kd.indexOf(0);ky.forEach((b,i)=>b.classList.toggle('tugi',i===n));if(!zen&&n>0)bk.innerHTML=['','<b>い</b>。つぎの1を、どうぞ。','<b>いい</b>。もうひとつ、1を。','<b>いいい</b>……。最後に、6を。'][n]};
const fin=()=>{const t=performance.now()-9e3;for(let k=0;k<4;k++){kd[k]=1;ky[k].setAttribute('aria-pressed','true');GR[k].forEach(i=>st[i]=t)}wave=t;hi();next();done(1)};
const again=()=>{ap.forEach(clearTimeout);ap=[];shut();for(const i in st)delete st[i];kd.fill(0);wave=null;zen=0;first=1;E.classList.remove('iro');fv.classList.remove('zen');ky.forEach(b=>b.setAttribute('aria-pressed','false'));bk.innerHTML=BK0;hi();next();ky[0].focus({preventScroll:true})};
ky.forEach((b,i)=>b.onclick=()=>{if(kd[i]&&zen){location.href='tel:0878421116';return}const n=kd.indexOf(0);press(i<3&&!kd[3]&&n<3&&n>=0&&!kd[i]?i:i,1)});
D.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||scrollY>innerHeight*.5)return;if(e.key==='1'){const n=[0,1,2].find(i=>!kd[i]);if(n!==undefined)press(n,1)}else if(e.key==='6')press(3,1)});
D.addEventListener('nk:data',hi);hi();next();
const loop=t=>{requestAnimationFrame(loop);if(!vis)return;const idle=zen&&t-wave>2600&&!pt.length&&!zoom&&Math.abs(V[2]-G[2])<.0005;if(idle&&t-last<30)return;const d=Math.min(.05,(t-last)/1000);last=t;const k=1-Math.exp(-d*3.2);for(let i=0;i<4;i++)V[i]+=(G[i]-V[i])*k;mx+=(tx-mx)*k;my+=(ty-my)*k;paint(t);drops();if(zen)place()};
const mode=Q.get('m');
if(SHOT||PV||RM){box=mc.getBoundingClientRect();V=G=base();if(mode===null||PV||!SHOT)fin();else{const t=performance.now()-9e3;for(let k=0;k<+mode;k++){kd[k]=1;ky[k].setAttribute('aria-pressed','true');GR[k].forEach(i=>st[i]=t)}if(+mode>3){wave=t;done(1)}hi();next()}start().then(()=>{V=G=base();paint(performance.now());place()}).catch(()=>place());addEventListener('resize',()=>{if(dt){size();paint(performance.now())}else{box=mc.getBoundingClientRect();V=G=base()}place()})}
else{start().then(()=>{requestAnimationFrame(loop);new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(fv);addEventListener('resize',()=>{if(dt)size();place()});
if(matchMedia('(hover:hover)').matches)fv.addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2});
ap.push(setTimeout(()=>{if(!first&&!zen)[0,1,2,3].forEach(k=>ap.push(setTimeout(()=>{if(!first)press(k)},k*1500)))},4600))}).catch(()=>{box=mc.getBoundingClientRect();V=G=base();fin()});
addEventListener('scroll',function f(){if(scrollY>innerHeight*.42){removeEventListener('scroll',f);if(!zen){ap.forEach(clearTimeout);ap=[];if(box)fin();else E.classList.add('iro')}}},{passive:true})}

/* ==== ローラーで塗る ==== */
const nk=$('#nk1'),nc=$('#nc'),g=nc.getContext('2d'),ro=$('#rol'),nl=$('#nkl'),MW=1100,MH=792,mk=D.createElement('canvas');mk.width=MW;mk.height=MH;const mg=mk.getContext('2d');let aft=null,cel=new Set,dm=0,lp=null,nd=0;
const stp=D.createElement('canvas'),mkst=w=>{stp.width=w;stp.height=96;const s=stp.getContext('2d');s.clearRect(0,0,w,96);for(let x=0;x<w;x+=3){const e=Math.min(1,Math.min(x,w-x)/26),a=.55+.45*Math.random();s.globalAlpha=Math.min(1,a*e+.12);const y=Math.random()*16;s.fillRect(x,y,3.4,96-y-Math.random()*16)}s.globalAlpha=1;s.fillRect(22,20,w-44,56)};
const comp=()=>{g.globalCompositeOperation='copy';g.drawImage(mk,0,0);if(aft){g.globalCompositeOperation='source-in';g.drawImage(aft,0,0,MW,MH)}g.globalCompositeOperation='source-over'};
const sw=()=>ro.offsetWidth/nk.clientWidth*MW*.930;
const roll=(x,y)=>{const w=sw();if(Math.abs(stp.width-w)>4)mkst(Math.round(w));const a=lp||[x,y],n=Math.max(1,Math.ceil(Math.hypot(x-a[0],y-a[1])/22));for(let i=1;i<=n;i++){const u=a[0]+(x-a[0])*i/n,v=a[1]+(y-a[1])*i/n;mg.drawImage(stp,u-w/2,v-48);for(let q=-w/2+20;q<w/2;q+=45)for(const r of[-24,20])cel.add(`${(u+q)/50|0},${(v+r)/50|0}`)}lp=[x,y];comp();const k=nk.clientWidth/MW;ro.style.transform=`translate(${(x*k).toFixed(1)}px,${(y*k).toFixed(1)}px)`;nk.classList.add('nuru');const c=[...cel].filter(s=>{const[p,q]=s.split(',').map(Number);return p>=0&&p<22&&q>=0&&q<16}).length/352;if(c>.86&&!nd)all()};
const all=()=>{if(nd)return;nd=1;dm++;const t0=performance.now(),f=t=>{const p=RM?1:Math.min(1,(t-t0)/650);mg.fillRect(0,0,MW,MH*es(p));comp();if(p<1)requestAnimationFrame(f);else{nk.classList.add('ok1');nk.classList.remove('nuru');nl.innerHTML='<span>塗ったあと</span>'}};requestAnimationFrame(f)};
const wipe=()=>{dm++;nd=0;lp=null;cel.clear();mg.clearRect(0,0,MW,MH);g.clearRect(0,0,MW,MH);nk.classList.remove('ok1');nl.innerHTML='<span>塗る前</span>'};
const demo=()=>{if(SHOT||RM)return all();const id=++dm,t0=performance.now(),P=[[.20,.16],[.80,.18],[.80,.42],[.22,.44],[.22,.66],[.56,.68]],f=t=>{if(id!==dm)return;const p=Math.min(.9999,(t-t0)/3000)*(P.length-1),i=p|0,u=es(p-i),a=P[i],b=P[i+1];roll((a[0]+(b[0]-a[0])*u)*MW,(a[1]+(b[1]-a[1])*u)*MH);if(t-t0<3000)requestAnimationFrame(f);else{lp=null;nk.classList.add('demo1');nl.innerHTML='<span>つづきを、塗ってください</span>';setTimeout(()=>{if(id===dm)nk.classList.remove('nuru')},700)}};requestAnimationFrame(f)};
const nb=$$('.nr button'),pick=async(b,go)=>{nb.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const d=b.dataset;wipe();$('#nb').src=`img/n${d.a}.jpg`;$('#nb').alt='塗る前の家';$('#kwd').innerHTML=`<b>${d.t}</b>${d.x}`;$('#ns').dataset.memo=`「${d.t.replace(/。$/,'')}」の施工例を見て、相談したい`;aft=null;const i=await load(`img/n${d.b}.jpg`);aft=i;comp();if(go)demo()};
nb.forEach(b=>b.onclick=()=>pick(b,1));nk.addEventListener('pointermove',e=>{if(nd&&e.pointerType!=='mouse')return;if(e.pointerType!=='mouse'&&!e.isPrimary)return;const r=nk.getBoundingClientRect(),k=MW/nk.clientWidth;if(nd){ro.style.transform=`translate(${e.clientX-r.left-nk.clientLeft}px,${e.clientY-r.top-nk.clientTop}px)`;return}dm++;roll((e.clientX-r.left-nk.clientLeft)*k,(e.clientY-r.top-nk.clientTop)*k)});nk.addEventListener('pointerleave',()=>{lp=null;nk.classList.remove('nuru')});nk.addEventListener('pointerdown',e=>{nk.classList.add('fure');if(e.pointerType!=='mouse')lp=null});
$('#nz').onclick=all;$('#nm').onclick=wipe;let nf=0;seen(nk,()=>{nf=1;pick(nb[0],1)},.45);

/* ==== 塗料の缶 ==== */
const kb=$$('.kn1'),kd2=$$('.kd'),can=(b,me)=>{kb.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));kd2.forEach(x=>x.hidden=x.dataset.i!==b.dataset.i);const kn=$('span b',b).textContent;$('#kdb').dataset.pick=['外壁','外壁','外壁','苔・カビ','外壁','床のすべり止め'][+b.dataset.i];$('#kdb').dataset.memo=`「${kn}」で相談したい`;$('#kdb span').textContent=`${kn}で相談する`;if(me){try{ac=ac||new(window.AudioContext||webkitAudioContext);ac.resume&&ac.resume();const t=ac.currentTime;tone(190,t,.14,.13,'sine',520);tone(900,t+.05,.10,.03,'triangle',1500)}catch(e){}{const r=$('.kds').getBoundingClientRect(),q=SP.matches?r.top-innerHeight*.42:Math.min(r.bottom-innerHeight+10,b.getBoundingClientRect().top-90);if(q>40)scrollBy({top:q,behavior:RM?'auto':'smooth'})}}};
kb.forEach(b=>b.onclick=()=>can(b,1));seen($('#kan'),()=>{if(!kb.some(b=>b.getAttribute('aria-pressed')==='true'))can(kb[0])},.35);

/* ==== ドローン ==== */
const sm=$('#srm'),sb=$$('#srb button'),si=$$('.srs img'),lv=n=>{sm.dataset.l=n;sb.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));si.forEach((x,i)=>{x.className=i===n?'ima':i<n?'mae':'ato'});$('#srl').textContent=sb[n].textContent};let sa=0;sb.forEach((b,i)=>b.onclick=()=>{sa=1;lv(i)});lv(0);seen(sm,()=>{if(SHOT||RM)return;[1,2,0].forEach((n,k)=>setTimeout(()=>{if(!sa)lv(n)},2200*(k+1)))},.4);
/* ==== 仕事の日と、休みの日 ==== */
const hs=$('#hito'),yb=$$('.yb1 button'),yas=v=>{hs.classList.toggle('yasumi',!!v);E.classList.toggle('yasumi',!!v);yb.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.y===v)))};yb.forEach(b=>b.onclick=()=>{hs.dataset.t=1;yas(+b.dataset.y)});$$('.sk1:not(.bo)').forEach(l=>l.onclick=()=>l.classList.toggle('ura'));
if(Q.get('y')==='1')yas(1);
/* ==== 絵はがき ==== */
const hg=$('#hg');hg.onclick=()=>hg.classList.toggle('ura');if(Q.get('h')==='1')hg.classList.add('ura');
/* ==== 地図を塗る ==== */
const PC=['#D92F17','#FFC61A','#1767B8','#1A7F45','#EE7F1A','#3FB2D8','#6A4A8C','#C2497A'],mg1=$$('.mg1'),tx1=$$('.mp text'),aa=$('#aa');let ci=0;const nur=(x,q)=>{const a=x.dataset.a;if(!x.classList.contains('nt'))x.style.setProperty('--c',PC[ci++%8]);x.classList.add('nt');x.parentNode.appendChild(x);const n=mg1.filter(y=>y.classList.contains('nt')).length,t=tx1.find(y=>y.textContent===a),c=x.style.getPropertyValue('--c');if(t)t.classList.toggle('siro',!/FFC61A|3FB2D8|EE7F1A/.test(c));if(!q)aa.innerHTML=n===17?'<b>香川ぜんぶ、いい色。</b>17の市と町、どこへでも伺います。':`<b>${a}</b>へ伺います。最短3日で、見に行きます。`};
mg1.forEach(x=>{x.addEventListener('click',()=>nur(x));x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();nur(x)}})});$('#mpz').onclick=()=>{const L=mg1.filter(x=>!x.classList.contains('nt'));L.forEach((x,i)=>setTimeout(()=>nur(x,i<L.length-1),RM?0:i*90))};
seen($('.mp'),()=>nur(mg1.find(x=>x.dataset.a==='高松市')),.4);
/* 更新画面 */
D.addEventListener('nk:data',()=>{$('#jirei').hidden=!(NK.data.cases||[]).length});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><h3>${esc(c.a)}　${esc(c.w)}</h3>${c.memo?`<p>${esc(c.memo)}</p>`:''}</a></li>`;
})();

window.SD=(()=>{const pr=a=>({'外壁':'色選びに迷ったら、お家の壁に1㎡ほど、実際に塗ってお見せします。','屋根':'下から見えない屋根は、ドローンで写真を撮ってお見せします。','室内の壁':'断熱塗料のガイナは、お部屋の壁にも塗れます。','苔・カビ':'苔とカビに効く塗料があります。防カビの効果は、約5年です。','床のすべり止め':'タイルや御影石の玄関、お風呂に。すべり止めの施工ができます。','船・そのほか':'船も、プールも、門の扉も塗ってきました。'}[a[0]]||'分かる範囲で大丈夫です。写真があれば、フォームで送れます。');
const Q={'外壁':['色あせ','ひび割れ','粉がつく','色を変えたい'],'屋根':['色あせ','割れ・傷み','点検してほしい','ドローンで見てほしい'],'室内の壁':['色を変えたい','夏の暑さ','冬の寒さ','汚れ'],'苔・カビ':['外壁','屋根','室外機','お風呂'],'床のすべり止め':['玄関','お風呂','お店の入口']};
return{n:'藤目塗装',line:'',chat:1,tel:'087-842-1116',hi:['こんにちは。藤目塗装です。','どこを、いい色にしますか？'],q:[{k:'場所',o:[['外壁','wall'],['屋根','roof'],['室内の壁','room'],['苔・カビ','drop'],['床のすべり止め','mat'],['船・そのほか','hand'],['まだ分からない','q']]},
{k:'気になる所',t:a=>[pr(a),'どんな様子ですか？'],o:a=>Q[a[0]]||['新しくしたい','いくらか知りたい','相談したい']},{k:'お住まい',t:'お住まいは、どちらですか？',o:['高松市','丸亀市・坂出市・宇多津町','善通寺市・多度津町・琴平町','三豊市・観音寺市','さぬき市・東かがわ市','三木町・綾川町・まんのう町','小豆島・直島','そのほか']}],
end:a=>[(a[2]==='そのほか'?'場所をくわしく教えてください。':`${a[2]}へ伺います。`)+'最短3日で、専務の藤目が見に行きます。診断書と見積書は無料です。','続きは、フォームかお電話でどうぞ。'],src:{},form:a=>({where:a[0],memo:a[1],area:a[2]})}})();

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
