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
const compare=x=>{const r=$('input',x),l=$('.bl.l',x),q=$('.bl.r',x);let used=false;const X0=+x.dataset.x||50,set=v=>{x.style.setProperty('--x',v+'%');if(l)l.style.opacity=v<18?0:1;if(q)q.style.opacity=v>82?0:1};
r.addEventListener('input',()=>{used=true;set(+r.value)});x.addEventListener('pointerdown',e=>{used=true;const m=v=>{const b=x.getBoundingClientRect();r.value=Math.max(0,Math.min(100,(v.clientX-b.left)/b.width*100));set(+r.value)};if(e.pointerType==='mouse'){m(e);const u=()=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u)};addEventListener('pointermove',m);addEventListener('pointerup',u)}});
const sway=()=>{if(RM)return;used=false;const t0=performance.now(),K=[X0,80,24,X0],f=t=>{if(used)return;const p=Math.min(1,(t-t0)/2600),q=p*3,i=Math.min(2,q|0),u=q-i;set(K[i]+(K[i+1]-K[i])*u*u*(3-2*u));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};x.sway=()=>{r.value=X0;set(X0);sway()};r.value=X0;set(X0);seen(x,()=>setTimeout(sway,300),.5)};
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

// 株式会社トアミ　トップページの動き
/* 会社どうしの問い合わせ：どのボタンからも、同じ小窓が開く。a[href="#irai"] に data-kind で内容を選んでおける。会員登録とログインの見本も、ここで見せる */
(()=>{const{$,$$,D,E,RM,SHOT,ic,esc}=NK;const dg=$('#toi');if(!dg)return;const fm=$('form',dg),dn=$('.td',dg),er=$('.te',dg),lg=$('.tl',dg),tt=$('#toit'),T0=tt.textContent,ld=$('.tn',dg);let last=null;
const KD=JSON.parse(dg.dataset.kd||'{}');
const mode=k=>{const r=$$('[name=kind]',fm).find(x=>x.value===k);if(r)r.checked=true;const v=($('[name=kind]:checked',fm)||{}).value,m=KD[v]||{};tt.textContent=m.t||T0;if(ld){ld.textContent=m.l||'';ld.hidden=!m.l}$('[type=submit] span',fm).textContent=m.b||fm.dataset.b;$$('[data-only]',fm).forEach(x=>{const o=!x.dataset.only.split(',').includes(v);x.hidden=o;$$('input,select,textarea',x).forEach(i=>i.disabled=o)})};
const op=(k,a)=>{last=a||null;er.hidden=true;dn.hidden=true;lg&&(lg.hidden=k!=='login');fm.hidden=k==='login';if(k==='login')tt.textContent='ログイン';else mode(k||'');dg.showModal();dg.scrollTop=0;E.classList.add('too');if(k!=='login'){const f=$('input:not([type=radio]):not(:disabled)',fm);if(f&&innerWidth>1099)f.focus({preventScroll:true})}},cl=()=>dg.close();
dg.addEventListener('close',()=>{E.classList.remove('too');last&&last.focus&&last.focus({preventScroll:true})});dg.addEventListener('click',e=>{if(e.target===dg||e.target.closest('.tx,.tc'))cl();const s=e.target.closest('[data-kind]');if(s&&!s.matches('input')){e.preventDefault();e.stopPropagation();cl();op(s.dataset.kind,last)}});
D.addEventListener('click',e=>{const a=e.target.closest('a[href="#irai"],[data-login]');if(!a||dg.contains(a))return;e.preventDefault();const sm=$('#sm');if(sm&&!sm.hidden)$('.mb').click();op(a.hasAttribute('data-login')?'login':a.dataset.kind||'',a);if(a.dataset.memo&&fm.elements.memo)fm.elements.memo.value=a.dataset.memo});
$$('[name=kind]',fm).forEach(x=>x.addEventListener('change',()=>mode(x.value)));
const V=n=>fm.elements[n]&&!fm.elements[n].disabled?fm.elements[n].value.trim():'';
fm.addEventListener('submit',e=>{e.preventDefault();const bad=!V('co')?['co','会社名か、お店の名前を入れてください。']:!V('name')?['name','お名前を入れてください。']:!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(V('mail'))?['mail','メールアドレスをご確認ください。']:V('tel')&&!/^[0-9０-９\-ー－() ]{9,16}$/.test(V('tel'))?['tel','電話番号をご確認ください。']:null;
$$('[aria-invalid]',fm).forEach(x=>x.removeAttribute('aria-invalid'));er.hidden=true;if(bad){const f=fm.elements[bad[0]];er.textContent=bad[1];f.closest('label').append(er);er.hidden=false;f.setAttribute('aria-invalid','true');f.focus();return}
const k=($('[name=kind]:checked',fm)||{}).value,dl=$('dl',dn);dl.innerHTML=[['内容',k],['会社名・店名',V('co')],['お名前',V('name')],['メール',V('mail')],['電話番号',V('tel')],['業態',V('biz')],['くわしく',V('memo')]].filter(x=>x[1]).map(x=>`<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('');$('.tdt',dn).textContent=(KD[k]||{}).d||'この内容が、会社にメールで届きます';fm.hidden=true;dn.hidden=false;dg.scrollTop=0;$('.tc',dn).focus()});
mode();NK.toi=op;
/* 上のメニュー：いま見ている所に印 */
const nv=$$('.gn>ul>li>a[href^="#"]').map(a=>[a,$(a.getAttribute('href'))]).filter(x=>x[1]);let tk=0;const spy=()=>{tk=0;let n=null,b=-1e9;const y=innerHeight*.42;nv.forEach(([a,s])=>{const r=s.getBoundingClientRect();if(r.top<y&&r.bottom>y*.4&&r.top>b){b=r.top;n=a}});nv.forEach(([a])=>a.classList.toggle('now',a===n))};addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(spy))},{passive:true});spy();
const mbt=$('.mb'),mbs=mbt&&$('span',mbt);if(mbs)new MutationObserver(()=>{const o=mbt.getAttribute('aria-expanded')==='true';mbs.textContent=o?'閉じる':'メニュー';mbt.setAttribute('aria-label',o?'閉じる':'メニュー')}).observe(mbt,{attributes:true,attributeFilter:['aria-expanded']});
/* スマホの下の帯：最初の画面を過ぎたら出す */
const rl=$('#rl');if(rl){const f0=$('#fv'),up=()=>rl.classList.toggle('in-v',rl.dataset.itsumo==='1'||f0.getBoundingClientRect().bottom<innerHeight*.45&&!$$('[data-bar="0"]').some(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight*.85&&r.bottom>innerHeight*.7}));addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}
})();
(()=>{const{$,$$,D,E,SHOT,RM,PV,store,ic,esc,seen,tpl}=NK;const Q=new URLSearchParams(location.search),SP=matchMedia('(max-width:1099px)'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),back=t=>1+2.7*(t-1)**3+1.7*(t-1)**2,C=['#E6C48D','#C99A4E','#F6E7C8','#B8873A','#FFFFFF','#D9AE6C'];
/* 音：箱がひらく「ポン」（黄色い札を押した時だけ） */
let ac=null;const pon=i=>{try{ac=ac||new AudioContext;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),f=300+i%7*46;o.type='sine';o.frequency.setValueAtTime(f*1.7,t);o.frequency.exponentialRampToValueAtTime(f*.62,t+.09);g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.14)}catch(e){}};

/* 最初の画面：棚の箱が、ひとつずつポンポンとひらく */
const fv=$('#fv'),ph=$('#ph'),cv=$('#cv'),cf=$('#cf'),im=$('img',ph),spr=$('#spr'),BS=JSON.parse($('#base').textContent),N=BS.length,IW=2200,IH=1228;
/* 写真のどこを見せるか（left,top,幅,高さ。0〜1） */
const kiri=()=>{const w=ph.clientWidth,h=ph.clientHeight,r=w/h;if(SP.matches){const H=.76,W=H*IH/IW*r;return W<=1?[cl(.80-W/2,0,1-W),.22,W,H]:[0,.1,1,IW/IH/r]}const R=IW/IH;return r>R?[0,(1-R/r)*.8,1,R/r]:[1-r/R,0,r/R,1]};
let gl,U={},T0=new Uint8Array(64*2*4),st='close',raf=0,plan=[],t0=0,ok=false,K=[0,0,1,1];
const okuru=()=>{K=kiri();{const w=ph.clientWidth,h=ph.clientHeight,W=w/K[2],H=h/K[3];im.style.cssText=`width:${W}px;height:${H}px;left:${-K[0]*W}px;top:${-K[1]*H}px;inset-inline-end:auto;bottom:auto;object-fit:fill`;const o=ph.offsetTop,x=v=>(v-K[0])*W,y=v=>(v-K[1])*H+o;spr.style.cssText=`left:${x(.69)}px;top:${y(.60)}px;width:${Math.min(x(.965),w)-x(.69)}px;height:${Math.min(y(.94),h+o)-y(.60)}px`}if(!gl)return;const d=Math.min(2,devicePixelRatio||1),w=Math.round(ph.clientWidth*d),h=Math.round(ph.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);kaku()};
const kaku=()=>{if(!ok)return;gl.activeTexture(gl.TEXTURE3);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,64,2,0,gl.RGBA,gl.UNSIGNED_BYTE,T0);gl.uniform4f(U.k,...K);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const yomu=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
const hajime=async()=>{try{gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})}catch(e){}if(!gl)return;const S=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},p=gl.createProgram();
gl.attachShader(p,S(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;uniform vec4 k;void main(){vec2 q=vec2(p.x*.5+.5,.5-p.y*.5);u=k.xy+q*k.zw;gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(p,S(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 u;uniform sampler2D A,B,M,P;void main(){vec3 a=texture2D(A,u).rgb;float i=floor(texture2D(M,u).r*31.875+.5);if(i<.5){gl_FragColor=vec4(a,1.);return;}float x=(i+.5)/64.;vec4 q=texture2D(P,vec2(x,.25)),r=texture2D(P,vec2(x,.75));float s=max(.05,q.g*2.);vec2 w=r.xy+(u-r.xy)/vec2(mix(1.,s,.35),s);gl_FragColor=vec4(mix(a,texture2D(B,w).rgb,q.r),1.);}'));
gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){gl=null;return}gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const I=await Promise.all(['souko.webp','souko2.webp','hako.png'].map(n=>yomu('img/'+n)));const mx=gl.getParameter(gl.MAX_TEXTURE_SIZE);if(mx<2200){gl=null;return}
gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);for(let i=0;i<4;i++){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());const f=i<2?gl.LINEAR:gl.NEAREST;[[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));if(i<3)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,I[i])}
['A','B','M','P'].forEach((n,i)=>gl.uniform1i(gl.getUniformLocation(p,n),i));U.k=gl.getUniformLocation(p,'k');
for(let i=0;i<N;i++){const o=(64+i+1)*4;T0[o]=BS[i][0]*255;T0[o+1]=BS[i][1]*255;set(i,0,1)}ok=true;okuru();cv.classList.add('ok1')};
const set=(i,a,s)=>{const o=(i+1)*4;T0[o]=cl(a)*255;T0[o+1]=cl(s/2)*255;T0[o+3]=255};
/* 紙ふぶき（最初の画面と、さいごの箱で使う） */
const KF=cf=>{const cx=cf.getContext('2d');let KM=[],kr=0,kt=0;const size=()=>{const d=Math.min(2,devicePixelRatio||1);cf.width=cf.clientWidth*d;cf.height=cf.clientHeight*d;cx.setTransform(d,0,0,d,0,0)};
const kami=now=>{const dt=Math.min(.04,(now-kt)/1000);kt=now;const W=cf.clientWidth,H=cf.clientHeight;cx.clearRect(0,0,W,H);KM=KM.filter(k=>(k.t+=dt)<k.l&&k.y<H+30);for(const k of KM){k.vy+=720*dt;k.vx*=1-1.5*dt;k.vy*=1-1.9*dt;k.x+=(k.vx+Math.sin(k.t*5+k.p)*34)*dt;k.y+=k.vy*dt;k.r+=k.vr*dt;cx.save();cx.globalAlpha=cl((k.l-k.t)/.6);cx.translate(k.x,k.y);cx.rotate(k.r);cx.fillStyle=k.c;if(k.k){cx.strokeStyle=k.c;cx.lineWidth=2.4;cx.beginPath();for(let i=0;i<=10;i++)cx.lineTo((i-5)*3.2,Math.sin(i*1.3+k.t*8)*4);cx.stroke()}else{cx.scale(1,Math.abs(Math.cos(k.t*6+k.p))*.9+.1);cx.fillRect(-k.w/2,-k.h/2,k.w,k.h)}cx.restore()}if(KM.length)kr=requestAnimationFrame(kami);else{kr=0;cx.clearRect(0,0,W,H)}};
const maku=(x,y,n,v=1,nx=60)=>{for(let i=0;i<n;i++){const a=-Math.PI/2+(Math.random()-.5)*1.7,s=(260+Math.random()*460)*v;KM.push({x,y,vx:Math.cos(a)*s-nx*v,vy:Math.sin(a)*s,r:Math.random()*7,vr:(Math.random()-.5)*12,w:5+Math.random()*7,h:4+Math.random()*4,c:C[Math.random()*C.length|0],t:0,l:2.2+Math.random()*1.6,p:Math.random()*7,k:Math.random()<.16})}if(!kr){kt=performance.now();kr=requestAnimationFrame(kami)}};return{size,maku}};
const KA=KF(cf),kamiSize=KA.size,maku=KA.maku;
const doko=i=>{const r=ph.getBoundingClientRect(),f=fv.getBoundingClientRect();return[(BS[i][0]-K[0])/K[2]*r.width+r.left-f.left,(BS[i][1]-K[1])/K[3]*r.height+r.top-f.top]};
/* ひらく・とじる */
const TM=i=>i===0||i===1||i>7,hiraku=(oto,x=.80,y=.72)=>{if(!ok||st!=='close')return;st='ugoki';spr.classList.add('yo1','hira');plan=BS.map((b,i)=>({i,t:.34+Math.hypot(b[0]-x,(b[1]-y)*.7)*1.35+Math.random()*.08,d:0}));plan[0].t=.06;plan[1].t=.4;t0=performance.now();const f=now=>{const t=(now-t0)/1000;let n=0;plan.forEach(p=>{const u=(t-p.t)/.46;if(u>0&&!p.d){p.d=1;if(oto&&p.i<10)pon(p.i);const[a,b]=doko(p.i);if(p.i===0)maku(a,b-30,SP.matches?26:46,SP.matches?.66:1.05,20);else if(p.i>1&&p.i<8&&a>-40&&a<cf.clientWidth+40)maku(a,b-10,SP.matches?4:8,SP.matches?.5:.7)}if(u<1)n=1;set(p.i,u*6,u<=0||TM(p.i)?1:.8+.2*back(cl(u)))});kaku();if(n)requestAnimationFrame(f);else{st='open';spr.classList.remove('yo1');clearTimeout(hiraku.t);hiraku.t=setTimeout(tojiru,2600)}};requestAnimationFrame(f)};
const tojiru=()=>{if(st!=='open')return;st='ugoki';spr.classList.remove('hira');plan.sort((a,b)=>b.t-a.t).forEach((p,k)=>p.t=k*.03);t0=performance.now();const f=now=>{const t=(now-t0)/1000;let n=0;plan.forEach(p=>{const u=cl((t-p.t)/.26);if(u<1)n=1;set(p.i,1-u,TM(p.i)?1:1-u*.12)});kaku();requestAnimationFrame(n?f:()=>{st='close';BS.forEach((b,i)=>set(i,0,1));kaku()})};requestAnimationFrame(f)};
spr.onclick=()=>{if(st==='open'){clearTimeout(hiraku.t);const r=spr.getBoundingClientRect(),q=fv.getBoundingClientRect();maku(r.left-q.left+r.width/2,r.top-q.top+r.height/2,40);return}hiraku(1)};
if(!SHOT)kamiSize();addEventListener('resize',()=>{okuru();if(!SHOT)kamiSize()});okuru();const jun=hajime().then(()=>{if(SHOT&&Q.get('m')==='1'){spr.classList.add('hira');BS.forEach((b,i)=>set(i,1,1));kaku()}if(PV)return});

/* 年齢の確認（はじめの1回だけ）。「はい」で、箱がひらく */
{const ag=$('#ag'),y=$('#agy'),n=$('#agn'),p=$('#agt'),h0=p.innerHTML;const zumi=store.get('toami-18');const mise=()=>{E.classList.add('age');ag.tabIndex=-1;ag.showModal();ag.focus({preventScroll:true})};
if(SHOT?Q.has('age'):!PV&&!zumi)mise();ag.addEventListener('cancel',e=>e.preventDefault());
y.onclick=()=>{store.set('toami-18',1);ag.classList.add('ak');E.classList.remove('age');setTimeout(()=>{ag.close();ag.classList.remove('ak');jun.then(()=>setTimeout(()=>{if(scrollY<innerHeight*.5&&!RM)hiraku(0)},260))},RM?0:760)};
n.onclick=()=>{if(n.dataset.x){p.innerHTML=h0;y.hidden=false;n.textContent='いいえ';delete n.dataset.x;return}p.innerHTML='申し訳ありません。<b>18歳未満の方は、<br>ご覧いただけません。</b>';y.hidden=true;n.textContent='もどる';n.dataset.x=1}}

/* 数字：見えたら数え上げる */
$$('.su b i').forEach(e=>{const v=+e.textContent;if(RM||PV)return;seen(e,()=>{const t=performance.now(),a=v>1000?v-60:0,f=n=>{const p=cl((n-t)/1100);if(!e.isConnected)return;e.textContent=Math.round(a+(v-a)*(1-(1-p)**3));p<1?requestAnimationFrame(f):NK.data.nums&&NK.data.nums[e.dataset.n]&&(e.textContent=NK.data.nums[e.dataset.n])};f(t);requestAnimationFrame(f)},.6)});

/* 強み：段ボールのふたが、順にひらく */
{const L=$$('#tyl>li');if(SHOT||RM||PV)L.forEach(l=>l.classList.add('hr1','hr2'));else L.forEach((l,i)=>seen(l,()=>setTimeout(()=>{l.classList.add('hr1');setTimeout(()=>l.classList.add('hr2'),1300)},(SP.matches?0:i%2*170)+120),.35))}
/* カテゴリー：見えたら、箱が左から順にひらく。さわると、もういちど飛び出す */
{const U=$('#cal'),L=$$('.ct',U);
const chiru=(b,n)=>{const q=SP.matches?.62:1;for(let i=0;i<n;i++){const e=D.createElement('i'),a=-Math.PI/2+(Math.random()-.5)*2.6,r=(60+Math.random()*90)*q;e.className='pp';e.style.cssText=`--c:${C[i%4]};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r+20}px;--dr:${Math.random()*500-250}deg`;$('.hk',b).append(e);setTimeout(()=>e.remove(),1000)}};
const tobu=b=>{const l=b.parentNode;b.classList.remove('ug1');b.classList.add('ak1','ug2');l.classList.add('hr3','ug3');setTimeout(()=>{b.classList.remove('ug2');l.classList.remove('ug3')},760)},ake=b=>{if(b.classList.contains('ak1')||b.dataset.x)return;b.dataset.x=1;b.classList.add('ug1');setTimeout(()=>{tobu(b);delete b.dataset.x},330)},mou=b=>{if(RM||b.classList.contains('ug2')||b.dataset.x)return;b.classList.contains('ak1')?tobu(b):ake(b)};
if(SHOT||RM||PV){if(Q.get('ca')!=='0')L.forEach(b=>{b.classList.add('ak1');b.parentNode.classList.add('hr3')})}else seen(U,()=>L.forEach((b,i)=>setTimeout(ake,200+i*170,b)),.3);
L.forEach(b=>{b.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&mou(b));b.addEventListener('click',()=>{mou(b);const n=$('em',b).textContent.replace(/[\u200b\u2060]/g,'');setTimeout(()=>{NK.toi('商品について',b);const m=$('#toi textarea');m.value=`${n}について知りたいです`},SHOT?0:620)})})}

/* さいごの贈り物：見えたら、ゆれて、ふたが飛ぶ */
{const o=$('#okr'),k=KF($('#cf2')),cm=$('#cnm');let b=0;const poka=()=>{if(b)return;b=1;o.classList.remove('ak2','tb2');o.classList.add('yu2');setTimeout(()=>{o.classList.remove('yu2');o.classList.add('ak2','tb2');const r=o.getBoundingClientRect(),q=$('#cf2').getBoundingClientRect(),x=r.left-q.left+r.width*(SP.matches?.5:.30),y=r.top-q.top+r.height*(SP.matches?.46:.44),s=SP.matches?.72:1.15;k.maku(x,y,SP.matches?10:17,s,-30);cm.classList.remove('mada','tobi');void cm.offsetWidth;cm.classList.add('tobi')},620);setTimeout(()=>{b=0;o.classList.remove('tb2')},1800)};
if(SHOT||RM||PV){if(Q.get('ok')!=='0')o.classList.add('ak2')}else{k.size();addEventListener('resize',k.size);cm.classList.add('mada');seen(o,()=>setTimeout(poka,300),.6);setTimeout(()=>seen(cm,()=>setTimeout(()=>cm.classList.remove('mada'),2600),.2),0)}o.onclick=()=>{if(!RM)poka()}}

/* 商品開発：読み進めると、白い試作が、商品の箱に変わる */
{const f=$('.kfp'),k=$('.kf2');let n=0,to=0,r=0;const put=v=>{const c=(a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a)));f.style.setProperty('--l',c(0,.42));f.style.setProperty('--k',c(.46,.96));f.style.setProperty('--o',1-c(.84,1));f.dataset.k=v<.3?0:v<.72?1:2},lp=()=>{n+=(to-n)*.12;put(n);r=Math.abs(to-n)>.002?requestAnimationFrame(lp):0},up=()=>{const b=f.getBoundingClientRect(),H=innerHeight;to=Math.min(1,Math.max(0,(H*.74-(b.top+b.height*.42))/(H*.42)));r||(r=requestAnimationFrame(lp))};if(SHOT||RM||PV)put(Q.has('k')?+Q.get('k'):1);else{addEventListener('scroll',up,{passive:true});up()}}

/* お取引の流れ：トラックが、読むのに合わせて進む */
{const w=$('#flr'),tk=$('#trk'),L=$$('.fl ol>li'),wh=$$('.wh',tk);let now=-1,to=0,rf=0;const pose=p=>{const c=SP.matches,len=(c?$('#mch').clientWidth-10:w.clientWidth)-tk.offsetWidth;tk.style.transform=`translateX(${p*len+(c?5:0)}px)`;wh.forEach(x=>x.style.transform=`rotate(${p*len/(tk.offsetWidth*.0687)*57.3}deg)`);L.forEach((l,i)=>l.classList.toggle('on1',p>=i/4+(c?.02:.05)-.001))};
const f=()=>{now+=(to-now)*.09;pose(now);if(Math.abs(to-now)>.001)rf=requestAnimationFrame(f);else rf=0},up=()=>{const r=w.getBoundingClientRect(),H=innerHeight;to=SP.matches?cl((H*.66-r.top-60)/(r.height-110)):cl((H*.80-r.top)/(H*.46));if(now<0)now=to;if(!rf)rf=requestAnimationFrame(f)};if(SHOT||RM||PV)pose(1);else{addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}}

/* 年表：コンベア。見えたら流れてきて、指やマウスで動かせる */
{const w=$('#hyw'),hi=$('#hyi');let d=0,sx=0,sl=0,mv=0,v=0;w.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;d=1;mv=0;sx=e.clientX;sl=w.scrollLeft;v=0});addEventListener('pointermove',e=>{if(!d)return;const x=e.clientX-sx;if(Math.abs(x)>4)w.classList.add('nig');v=w.scrollLeft;w.scrollLeft=sl-x;v=w.scrollLeft-v});addEventListener('pointerup',()=>{if(!d)return;d=0;w.classList.remove('nig');const k=()=>{v*=.94;w.scrollLeft+=v;if(Math.abs(v)>.4)requestAnimationFrame(k)};k()});
const L=$$('li',w),dt=$$('#hyd>i'),ten=()=>{const m=w.scrollWidth-w.clientWidth,k=m<20?0:Math.round(w.scrollLeft/m*4);dt.forEach((x,i)=>x.classList.toggle('now',i===k))};ten();w.addEventListener('scroll',ten,{passive:true});if(!SHOT&&!RM&&!PV){w.classList.add('mae2');seen(w,()=>{L.forEach((l,i)=>setTimeout(()=>l.classList.add('on2'),i*190));if(SP.matches)susumu()},.3)}
let te=0;['pointerdown','touchstart','wheel','keydown'].forEach(n=>w.addEventListener(n,()=>te=1,{passive:true}));$$('.hyk').forEach((x,q)=>x.onclick=()=>{te=1;const k=dt.findIndex(d=>d.classList.contains('now')),n=Math.max(0,Math.min(L.length-1,k+(q?1:-1)));w.scrollTo({left:L[n].offsetLeft-(w.clientWidth-L[n].offsetWidth)/2,behavior:RM?'auto':'smooth'})});const susumu=(i=1)=>{if(te||i>=L.length||w.scrollWidth-w.clientWidth<30)return;setTimeout(()=>{if(te)return;const a=w.scrollLeft,z=Math.min(w.scrollWidth-w.clientWidth,L[i].offsetLeft-(w.clientWidth-L[i].offsetWidth)/2),t0=performance.now(),g=n=>{const p=cl((n-t0)/900),e=p<.5?4*p**3:1-(-2*p+2)**3/2;if(te)return;w.scrollLeft=a+(z-a)*e;p<1?requestAnimationFrame(g):susumu(i+1)};requestAnimationFrame(g)},i===1?500:1100)}}

D.addEventListener('nk:data',()=>{$('#shin').hidden=!(NK.data.cases||[]).length});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#shin"><img src="${esc(c.img)}" alt=""><h3>${esc(c.w)}</h3><p>${esc([c.a,c.memo].filter(Boolean).join('　'))}</p></a></li>`;
})();

