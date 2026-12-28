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

// 株式会社ワイルドワンジャパン　トップページの動き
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
(()=>{const{$,$$,D,E,SHOT,RM,PV,esc,seen,tpl}=NK;const Q=new URLSearchParams(location.search),SP=matchMedia('(max-width:1099px)'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t*t*(3-2*t),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
const yomu=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
const GLP=(gl,fs)=>{const S=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(x));return x},p=gl.createProgram();gl.attachShader(p,S(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;varying vec2 v;uniform vec4 k;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);u=k.xy+v*k.zw;gl_Position=vec4(p,0.,1.);}'));gl.attachShader(p,S(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);const U={};return n=>U[n]||(U[n]=gl.getUniformLocation(p,n))};
const tex=(gl,i,im,f)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,im)};

/* 最初の画面：設計の線が引かれ、細い明かりが通ると、本物の金型と試作品になる。そのあとは、明かりがポインタについてくる */
{const st=$('#stg'),cv=$('#cv'),fv=$('#fv'),mm=$('#mm');let gl,U,W=0,H=0,sp=null,K=[0,0,1,1],raf=0,vis=true,t0=0,lx=.68,tx=.68,used=0,done=0,ok=false,last=0;
const X={pc:[.205,.395,.535,.675,.815],sp:[.02,.26,.47,.67,.86]};
const FS=`precision highp float;varying vec2 u;varying vec2 v;uniform sampler2D A,B,C,D,E,F,L;uniform float x,w,key,aft,amb,sw,ln,bm,rs;uniform vec3 X0;uniform vec2 X1;
float l(float t){return pow(t,2.2);}float g(float a){float d=(a-x)/w;return exp(-d*d);}float f(float a){return aft*smoothstep(a-.02,a+.20,rs);}
void main(){vec2 q=vec2(u.x,u.y);float a=l(texture2D(A,q).r)*(key*g(X0.x)+f(X0.x)*.55)+l(texture2D(B,q).r)*(key*g(X0.y)+f(X0.y)*.62)+l(texture2D(C,q).r)*(key*g(X0.z)+f(X0.z)*.8)+l(texture2D(D,q).r)*(key*g(X1.x)+f(X1.x)*.8)+l(texture2D(E,q).r)*(key*g(X1.y)+f(X1.y)*.62)+l(texture2D(F,q).r)*amb*(.04+.96*smoothstep(u.x-.02,u.x+.20,rs));
vec3 c=mix(vec3(1.),vec3(1.03,.995,.93),clamp(a*2.,0.,1.))*pow(a/(1.+a*.42),1./2.2);
float cx=x+.035*(1.-u.y),hw=mix(.012,.115,u.y),bb=1.-smoothstep(0.,hw,abs(u.x-cx));c+=vec3(1.,.96,.88)*bb*bb*(1.-smoothstep(.35,.86,u.y))*.085*bm;
float z=texture2D(L,q).r,lit=clamp(a*3.2,0.,1.),e=smoothstep(sw+.004,sw-.03,u.x);c=mix(c,vec3(.93,.95,1.),z*e*clamp(ln*(1.-lit*.92),0.,1.));
float s=exp(-pow((u.x-sw)/.0016,2.))+.22*exp(-pow((u.x-sw)/.016,2.));c+=vec3(.90,.07,.17)*s*step(sw,1.02)*step(-.02,sw)*(.35+.65*z+.4*step(.2,u.y))*(1.-step(1.01,sw));gl_FragColor=vec4(c,1.);}`;
const lay=()=>{const c=SP.matches,IW=c?900:1920,IH=c?1500:1080,d=Math.min(c?2:1.5,devicePixelRatio||1);W=st.clientWidth;H=st.clientHeight;const r=W/H,R=IW/IH;K=r>R?[0,(1-R/r)*(c?.62:.72),1,R/r]:[(1-r/R)*(c?.5:.62),0,r/R,1];if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}if(gl){gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(U('k'),...K)}};
const naka=async()=>{const c=SP.matches,n=c?'sp':'pc';if(sp===n)return;sp=n;const I=await Promise.all([0,1,2,3,4,5].map(i=>yomu(`img/w${n}${i}.webp`)).concat(yomu(`img/l${n}.webp`)));I.forEach((m,i)=>tex(gl,i,m,gl.LUMINANCE));['A','B','C','D','E','F','L'].forEach((k,i)=>gl.uniform1i(U(k),i));const x=X[n];gl.uniform3f(U('X0'),x[0],x[1],x[2]);gl.uniform2f(U('X1'),x[3],x[4]);gl.uniform1f(U('w'),c?.24:.155)};
const S=(n,v)=>gl.uniform1f(U(n),v);
const e=t=>{/* t秒 */const a=seg(t,.25,1.75),b=ez(seg(t,1.9,4.1)),f=ez(seg(t,3.9,5.2)),pos=t<4.1?mix(-.22,1.06,b):mix(1.06,.70,f);if(!done)lx=pos;S('sw',t>=1.78?1.4:mix(-.06,1.06,ez(a)));S('x',lx);S('key',t<1.9?0:1.02);S('aft',.34*ez(seg(t,1.9,2.6)));S('rs',t<1.9?-1:t<4.1?lx:3);S('amb',mix(.02,.56,ez(seg(t,1.9,2.6))));S('ln',mix(1,.17,f)*(1));S('bm',seg(t,1.9,2.3));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);const mx=(lx-K[0])/K[2];mm.style.setProperty('--mx',(t<1.9?-20:mx*W)+'px')};
const loop=n=>{raf=0;if(!vis||D.hidden)return;const t=(n-t0)/1000;if(t>5.3&&!done){done=1;tx=lx;last=n}if(done){if(SP.matches&&!used)tx=.52+.36*Math.sin((n-last)/3400-1.1);lx+=(tx-lx)*.075}e(t);if(!done||Math.abs(tx-lx)>.0006||SP.matches&&!used)raf=requestAnimationFrame(loop)},kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
(async()=>{try{gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})}catch(e){}if(gl)U=GLP(gl,FS);if(!gl||!U){st.classList.add('ng1');return}lay();try{await naka()}catch(e){st.classList.add('ng1');return}lay();ok=true;
if(SHOT||RM||PV){done=0;const m=Q.get('m');e(m==='0'?1.8:m==='1'?2.95:9);cv.classList.add('ok1');if(!SHOT)done=1;return}
t0=performance.now()+120;cv.classList.add('ok1');loop(performance.now());kick();new IntersectionObserver(([x])=>{vis=x.isIntersecting;if(vis)kick()}).observe(fv);D.addEventListener('visibilitychange',kick);
const mv=x=>{if(!done)return;const r=st.getBoundingClientRect();used=1;tx=K[0]+(x-r.left)/r.width*K[2];kick()};fv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mv(e.clientX)});cv.addEventListener('pointerdown',e=>mv(e.clientX));cv.addEventListener('touchmove',e=>mv(e.touches[0].clientX),{passive:true})})();
let rs=0;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(async()=>{if(!ok)return;lay();const n=SP.matches?'sp':'pc';if(n!==sp){await naka();lay()}SHOT||RM?e(9):(done?e(9):0,kick())},120)})}

/* 500種類：ひとつの印が、金型ひとつ。形は、ぜんぶちがう */
{const c=$('#kc'),x=c.getContext('2d'),N=500,n1=$('#kn1');let W,H,cs,ch,cols,rows,px=-1,py=-1,lit=0,raf=0;const rn=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const P=Array.from({length:N},(_,i)=>{const a=rn(i),b=rn(i+.31),d=rn(i+.57),k=Math.floor(rn(i+.77)*9),f=new Path2D,TA=6.2832,M=(F,ox=0,oy=0,s=1,ro=0)=>{for(let j=0;j<=30;j++){const q=j/30*TA,[x,y]=F(q),c=Math.cos(ro),n=Math.sin(ro),X=(x*c-y*n)*s+ox,Y=(x*n+y*c)*s+oy;j?f.lineTo(X,Y):f.moveTo(X,Y)}f.closePath()},EL=(w,h,n=2)=>q=>{const c=Math.cos(q),s=Math.sin(q),r=(Math.abs(c)**n+Math.abs(s)**n)**(-1/n);return[c*r*w,s*r*h]},r0=(b-.5)*.9;
const w=.30+.14*a,h=.17+.12*b;[()=>M(EL(w,h),0,0,1,r0),()=>M(EL(w,h*.9,2+3*d),0,0,1,r0*.5),()=>M(q=>{const r=1+.13*Math.cos(3*q+1.57);return[Math.cos(q)*r*(.27+.05*a),Math.sin(q)*r*(.25+.05*b)]},0,.02,1,(d-.5)*1.4),()=>{M(EL(.27+.05*a,.27+.05*a));M(EL(.11+.06*b,.11+.06*b))},()=>{M(EL(.14+.03*a,.15+.05*b),-.20);M(EL(.14+.03*a,.15+.05*b),.20)},()=>M(q=>[Math.cos(q)*w*(1-.22*Math.sin(q)),Math.sin(q)*h*(1-.28*Math.cos(q))],0,0,1,r0),()=>M(q=>{const x=Math.cos(q)*w,y=Math.sin(q)*h*.72;return[x,y+(.10+.08*d)*Math.cos(x*7)-.06]},0,0,1,r0*.5),()=>{for(const y of[-.20,0,.20])M(EL(.26+.10*a,.065),0,y,1,(d-.5)*.3)},()=>{M(EL(w,h),0,0,1,r0);M(EL(w*.55,h*.5),0,0,1,r0)}][k]();return f});
const lay=()=>{W=c.clientWidth;H=c.clientHeight;const d=Math.min(2.5,devicePixelRatio||1);c.width=W*d;c.height=H*d;cols=W>700?50:25;rows=N/cols;cs=W/cols;ch=H/rows;x.setTransform(d,0,0,d,0,0)};
const kaku=()=>{x.clearRect(0,0,W,H);x.lineJoin='round';for(let i=0;i<N;i++){const X=(i%cols+.5)*cs,Y=((i/cols|0)+.5)*ch,on=cl(lit-i),D_=px<0?9:Math.hypot(X-px,Y-py)/(cs*2.6),z=1+.95*Math.max(0,1-D_)**2,hot=px>=0&&Math.abs(X-px)<cs/2&&Math.abs(Y-py)<ch/2;if(z>1.01)continue;it(i,X,Y,1,on,0)}if(px>=0)for(let i=0;i<N;i++){const X=(i%cols+.5)*cs,Y=((i/cols|0)+.5)*ch,q=Math.hypot(X-px,Y-py)/(cs*2.6);const z=1+.95*Math.max(0,1-q)**2;if(z>1.01)it(i,X,Y,z,1,Math.abs(X-px)<cs/2&&Math.abs(Y-py)<ch/2)}};
const it=(i,X,Y,z,on,hot)=>{const w=cs*.80*z,h=ch*.74*z,u=Math.min(w*1.04,h*1.42);x.fillStyle=hot?'#C8102E':on?`rgb(${mix(32,58,on)|0},${mix(32,58,on)|0},${mix(37,64,on)|0})`:'#202025';x.beginPath();x.roundRect?x.roundRect(X-w/2,Y-h/2,w,h,1.5):x.rect(X-w/2,Y-h/2,w,h);x.fill();x.save();x.translate(X,Y);x.scale(u,u);if(on&&!hot){x.fillStyle='rgba(12,12,14,.75)';x.fill(P[i],'evenodd')}x.lineWidth=1/u;x.strokeStyle=hot?'#fff':`rgba(242,242,242,${mix(.13,.92,on)})`;x.stroke(P[i]);x.restore()};
const go=()=>{const t=performance.now(),v=+(NK.data.nums&&NK.data.nums.k||n1.textContent),f=n=>{const p=cl((n-t)/2300);lit=(1-(1-p)**2.2)*(N+1);kaku();n1.textContent=Math.min(v,Math.round((1-(1-p)**2.2)*v));if(p<1)requestAnimationFrame(f);else n1.textContent=NK.data.nums&&NK.data.nums.k||v};requestAnimationFrame(f)};
lay();if(SHOT||RM||PV){lit=N+1;kaku()}else{kaku();seen(c,go,.5)}addEventListener('resize',()=>{lay();kaku()});const mv=e=>{const r=c.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;if(lit>N)raf||(raf=requestAnimationFrame(()=>{raf=0;kaku()}))};c.addEventListener('pointermove',mv);c.addEventListener('pointerdown',mv);c.addEventListener('pointerleave',()=>{px=-1;if(lit>N)kaku()})}

/* 強み：線の絵に、明かりが通る */
$$('.nz').forEach((e,i)=>SHOT||PV?e.classList.add('on1'):seen(e,()=>setTimeout(()=>e.classList.add('on1'),500+(SP.matches?0:i*260)),.55));

/* 素材：押した所が、やわらかくへこんで、もどる */
{const f=$('#szp'),cv=$('#sc');let gl,U,raf=0,A=[],ready=0,mx=0,my=0,dn=0,K=[0,0,1,1];const FS='precision highp float;varying vec2 u;varying vec2 v;uniform sampler2D I;uniform vec4 P[5];uniform float r;void main(){vec2 g=vec2(0.);float h=0.;for(int i=0;i<5;i++){vec2 d=vec2((v.x-P[i].x)*r,v.y-P[i].y);float s=P[i].w,e=exp(-dot(d,d)/(2.*s*s))*P[i].z;h+=e;g+=-d/(s*s)*e;}vec2 q=u+vec2(g.x/r,g.y)*.0021;vec3 c=texture2D(I,q).rgb;float sh=dot(g,normalize(vec2(.78,.62)))*.0165;c*=1.-h*.10;c+=(sh>0.?vec3(1.,.99,.97):vec3(.9,.9,.94))*sh;gl_FragColor=vec4(c,1.);}';
const lay=()=>{const d=Math.min(2,devicePixelRatio||1);cv.width=f.clientWidth*d;cv.height=f.clientHeight*d;gl.viewport(0,0,cv.width,cv.height);const r=cv.width/cv.height,R=1.25;K=r>R?[0,(1-R/r)/2,1,R/r]:[(1-r/R)/2,0,r/R,1];gl.uniform4f(U('k'),...K);gl.uniform1f(U('r'),r)};
const kaku=()=>{const o=[];for(let i=0;i<5;i++){const a=A[i];o.push(...(a?[a.x,a.y,a.h,a.s]:[0,0,0,1]))}gl.uniform4fv(U('P[0]'),o);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const loop=()=>{raf=0;let m=0;A.forEach(a=>{const to=a.d?1:0;a.v+=(to-a.h)*(a.d?.16:.11);a.v*=a.d?.62:.80;a.h+=a.v;if(a.d||Math.abs(a.h)>.002||Math.abs(a.v)>.002)m=1});A=A.filter(a=>a.d||Math.abs(a.h)>.002||Math.abs(a.v)>.002);kaku();if(m)raf=requestAnimationFrame(loop)},kick=()=>raf||(raf=requestAnimationFrame(loop));
const at=e=>{const r=f.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
(async()=>{if(SHOT)return;try{gl=cv.getContext('webgl',{alpha:true,antialias:false,preserveDrawingBuffer:true})}catch(e){}if(!gl||!(U=GLP(gl,FS)))return;const go=async()=>{const im=await yomu('img/sozai.webp');tex(gl,0,im,gl.RGB);gl.uniform1i(U('I'),0);lay();kaku();cv.classList.add('ok1');ready=1};new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();go()}},{rootMargin:'400px'}).observe(f);addEventListener('resize',()=>{if(ready){lay();kaku()}});
let cur=null;const osu=e=>{if(!ready)return;const[x,y]=at(e);cur={x,y,h:0,v:0,d:1,s:SP.matches?.085:.07};A.unshift(cur);A.length=Math.min(5,A.length);kick()},hanasu=()=>{if(cur){cur.d=0;cur=null;kick()}};cv.addEventListener('pointerdown',osu);cv.addEventListener('pointermove',e=>{if(cur){const[x,y]=at(e);cur.x+=(x-cur.x)*.5;cur.y+=(y-cur.y)*.5}else if(e.pointerType==='mouse'&&ready){const[x,y]=at(e);let h=A.find(a=>a.hv);if(!h){h={x,y,h:0,v:0,d:1,s:.05,hv:1};A.push(h)}h.x=x;h.y=y;h.d=1;clearTimeout(h.t);h.t=setTimeout(()=>{h.d=0;kick()},260);kick()}});['pointerup','pointercancel','pointerleave'].forEach(n=>cv.addEventListener(n,hanasu));
if(!RM)seen(f,()=>setTimeout(()=>{if(!ready)return;[[.40,.44,0],[.63,.60,520]].forEach(([x,y,t])=>setTimeout(()=>{const a={x,y,h:0,v:0,d:1,s:SP.matches?.085:.07};A.push(a);kick();setTimeout(()=>{a.d=0;kick()},360)},t))},700),.6)})()}

/* OEM：読むのに合わせて、ご相談から納品まで進む */
{const o=$('#oel'),L=$$('li',o);let now=0,to=0,raf=0;const pose=p=>L.forEach((l,i)=>{l.classList.toggle('on1',p*4>=i-.02);l.style.setProperty('--q',cl(p*4-i)*100+'%')}),f=()=>{now+=(to-now)*.10;pose(now);raf=Math.abs(to-now)>.002?requestAnimationFrame(f):0},up=()=>{const r=o.getBoundingClientRect(),H=innerHeight;to=cl((H*(SP.matches?.72:.80)-r.top)/(SP.matches?r.height*.86:H*.5));raf||(raf=requestAnimationFrame(f))};if(SHOT||RM||PV)pose(1);else{addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}}

/* 相談：金型がひらいて、「？」の形が立ち上がる */
{const k=$('#kata'),N=20,pos=i=>k.style.backgroundPosition=i%5*25+'% '+(i/5|0)*100/3+'%';let raf=0;const go=()=>{cancelAnimationFrame(raf);const t=performance.now(),f=n=>{const p=Math.min(1,(n-t)/1500);pos(Math.round(p*(N-1)));if(p<1)raf=requestAnimationFrame(f)};pos(0);raf=requestAnimationFrame(f)};if(k&&!SHOT&&!RM&&!PV){pos(0);seen(k,()=>setTimeout(go,450),.55);k.addEventListener('click',go)}}

tpl.case=(c,i)=>{const t=new Date(Date.now()+324e5),d=c.date||`${t.getUTCFullYear()}.${String(t.getUTCMonth()+1).padStart(2,'0')}.${String(t.getUTCDate()).padStart(2,'0')}`;return`<li class="new" data-i="${i}"><a href="#oshirase"><time>${esc(d)}</time><img src="${esc(c.img)}" alt=""><span><b>${esc(c.w)}</b><small>${esc([c.a,c.memo].filter(Boolean).join('　'))}</small></span></a></li>`};
})();

