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

// 民宝堂株式会社　トップページの動き
/* 会社どうしの問い合わせ：どのボタンからも、同じ小窓が開く。a[href="#irai"] に data-kind で内容を選んでおける。会員登録とログインの見本も、ここで見せる */
(()=>{const{$,$$,D,E,RM,SHOT,ic,esc}=NK;const dg=$('#toi');if(!dg)return;const fm=$('form',dg),dn=$('.td',dg),er=$('.te',dg),lg=$('.tl',dg),tt=$('#toit'),T0=tt.textContent,ld=$('.tn',dg);let last=null;
const KD=JSON.parse(dg.dataset.kd||'{}');
const mode=k=>{const r=$$('[name=kind]',fm).find(x=>x.value===k);if(r)r.checked=true;const v=($('[name=kind]:checked',fm)||{}).value,m=KD[v]||{};tt.textContent=m.t||T0;if(ld){ld.textContent=m.l||'';ld.hidden=!m.l}$('[type=submit] span',fm).textContent=m.b||fm.dataset.b;$$('[data-only]',fm).forEach(x=>{const o=!x.dataset.only.split(',').includes(v);x.hidden=o;$$('input,select,textarea',x).forEach(i=>i.disabled=o)})};
const op=(k,a)=>{last=a||null;er.hidden=true;dn.hidden=true;lg&&(lg.hidden=k!=='login');fm.hidden=k==='login';if(k==='login')tt.textContent='ログイン';else{mode(k||'');const fo=$('.tfo',fm);if(fo)fo.open=!(KD[k]||{}).nk;const tk=$('.tk',fm);if(tk){tk.hidden=!!(KD[k]||{}).nk;$$('input',tk).forEach(x=>{x.closest('label').hidden=!!(KD[x.value]||{}).nk&&k!==x.value});if(!k){const x=$$('input',tk).find(x=>!x.closest('label').hidden);if(x){x.checked=true;mode(x.value)}}}}dg.showModal();dg.scrollTop=0;E.classList.add('too');if(k!=='login'){const f=$('input:not([type=radio]):not(:disabled)',fm);if(f&&innerWidth>1099)f.focus({preventScroll:true})}},cl=()=>dg.close();
dg.addEventListener('close',()=>{E.classList.remove('too');last&&last.focus&&last.focus({preventScroll:true})});dg.addEventListener('click',e=>{if(e.target===dg||e.target.closest('.tx,.tc'))cl();const s=e.target.closest('[data-kind]');if(s&&!s.matches('input')){e.preventDefault();e.stopPropagation();cl();op(s.dataset.kind,last)}});
D.addEventListener('click',e=>{const a=e.target.closest('a[href="#irai"],[data-login]');if(!a||dg.contains(a))return;e.preventDefault();const sm=$('#sm');if(sm&&!sm.hidden)$('.mb').click();op(a.hasAttribute('data-login')?'login':a.dataset.kind||'',a);if(a.dataset.memo&&fm.elements.memo)fm.elements.memo.value=a.dataset.memo});
$$('[name=kind]',fm).forEach(x=>x.addEventListener('change',()=>mode(x.value)));
const V=n=>fm.elements[n]&&!fm.elements[n].disabled?fm.elements[n].value.trim():'';
fm.addEventListener('submit',e=>{e.preventDefault();const bad=!V('co')?['co','会社名か、お店の名前を入れてください。']:!V('name')?['name','お名前を入れてください。']:!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(V('mail'))?['mail','メールアドレスをご確認ください。']:V('tel')&&!/^[0-9０-９\-ー－() ]{9,16}$/.test(V('tel'))?['tel','電話番号をご確認ください。']:null;
$$('[aria-invalid]',fm).forEach(x=>x.removeAttribute('aria-invalid'));er.hidden=true;if(bad){const f=fm.elements[bad[0]];if(f.closest('details'))f.closest('details').open=true;er.textContent=bad[1];f.closest('label').append(er);er.hidden=false;f.setAttribute('aria-invalid','true');f.focus();return}
const k=($('[name=kind]:checked',fm)||{}).value,dl=$('dl',dn);dl.innerHTML=[['内容',k],['会社名・店名',V('co')],['お名前',V('name')],['メール',V('mail')],['電話番号',V('tel')],['業態',V('biz')],['くわしく',V('memo')]].filter(x=>x[1]).map(x=>`<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('');$('.tdt',dn).textContent=(KD[k]||{}).d||'この内容が、会社にメールで届きます';fm.hidden=true;dn.hidden=false;dg.scrollTop=0;$('.tc',dn).focus()});
mode();NK.toi=op;
/* 上のメニュー：いま見ている所に印 */
const nv=$$('.gn>ul>li>a[href^="#"]').map(a=>[a,$(a.getAttribute('href'))]).filter(x=>x[1]);let tk=0;const spy=()=>{tk=0;let n=null,b=-1e9;const y=innerHeight*.42;nv.forEach(([a,s])=>{const r=s.getBoundingClientRect();if(r.top<y&&r.bottom>y*.4&&r.top>b){b=r.top;n=a}});nv.forEach(([a])=>a.classList.toggle('now',a===n))};addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(spy))},{passive:true});spy();
const mbt=$('.mb'),mbs=mbt&&$('span',mbt);if(mbs)new MutationObserver(()=>{const o=mbt.getAttribute('aria-expanded')==='true';mbs.textContent=o?'閉じる':'メニュー';mbt.setAttribute('aria-label',o?'閉じる':'メニュー')}).observe(mbt,{attributes:true,attributeFilter:['aria-expanded']});
/* スマホの下の帯：最初の画面を過ぎたら出す */
const rl=$('#rl');if(rl){const f0=$('#fv'),up=()=>rl.classList.toggle('in-v',rl.dataset.itsumo==='1'||f0.getBoundingClientRect().bottom<innerHeight*.45&&!$$('[data-bar="0"]').some(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight*.85&&r.bottom>innerHeight*.7}));addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}
})();
(()=>{const{$,$$,D,E,SHOT,RM,PV,store,ic,esc,seen,tpl}=NK;const Q=new URLSearchParams(location.search),SP=matchMedia('(max-width:1099px)'),wait=t=>new Promise(r=>setTimeout(r,t)),nz=s=>s.normalize('NFKC').toLowerCase().replace(/[\u200b\u2060\s\-ー－]/g,'');
/* 音：箱が積まれる「トン」（自分で押した時だけ） */
let ac=null;const ton=i=>{try{ac=ac||new AudioContext;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(190+i*14,t);o.frequency.exponentialRampToValueAtTime(78,t+.08);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.13)}catch(e){}};

/* 最初の画面：1点から積める。10点で、ロゴの山になる */
{const yt=$('#yt'),yf=$('#yf'),ys=$('#ys'),yn=$('#yn'),mi=$('#ym1'),pl=$('#yp1');const B=window.YB||[];let n=10,land=10,busy=0,token=0;const F=i=>`img/t${i}.webp`;const show=k=>{yf.src=F(k);yt.classList.toggle('man',k>9)},num=k=>{yn.textContent=k;yt.style.setProperty('--yn',k/10*100+'%');mi.disabled=k<=1;pl.disabled=k>=10};
const pre=()=>Promise.all([...Array(11).keys()].map(i=>{const m=new Image;m.src=F(i);return m.decode?m.decode().catch(()=>{}):0}).concat([...Array(10).keys()].map(i=>{const m=new Image;m.src=`img/b${i}.webp`;return m.decode?m.decode().catch(()=>{}):0})));
const spr=k=>{const b=B[k],m=new Image;m.src=`img/b${k}.webp`;m.style.cssText=`left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:auto`;ys.append(m);return m};
const ochiru=(k,o)=>new Promise(r=>{/* k番目（0から）の箱を落とす */const m=spr(k),H=yt.clientHeight,d=B[k][1]/100*H+B[k][3]/100*H+40;const a=m.animate([{transform:`translateY(${-d}px) rotate(${(k%2?1:-1)*5}deg)`,easing:'cubic-bezier(.45,.05,.9,.55)'},{transform:'none'}],{duration:330,fill:'both'});a.onfinish=()=>{land=k+1;show(land);yt.classList.remove('do1');void yt.offsetWidth;yt.classList.add('do1');if(o)ton(k);setTimeout(()=>m.remove(),60);if(land===10)yama();r()}});
const agaru=k=>new Promise(r=>{const m=spr(k);show(k);land=k;const H=yt.clientHeight,d=B[k][1]/100*H+B[k][3]/100*H+40;m.animate([{transform:'none',opacity:1},{transform:`translateY(${-d*.5}px) rotate(${(k%2?1:-1)*4}deg)`,opacity:0}],{duration:300,easing:'cubic-bezier(.3,0,.6,1)',fill:'both'}).onfinish=()=>{m.remove();r()}});
const sha=yt.parentNode,sg=$('.fvp'),yb=$('#yb1'),noko=v=>sg.classList.toggle('nokori',v),yama=()=>{[yt,sha].forEach(e=>e.classList.remove('yama'));void yt.offsetWidth;[yt,sha].forEach(e=>e.classList.add('yama'));clearTimeout(yt.t);yt.t=setTimeout(()=>{if(n===10&&yb.classList.contains('tojo'))noko(true)},RM?0:2500)};{const b=B[0],m=$('#y1');if(b)m.style.cssText=`left:${b[0]}%;top:${b[1]}%;width:${b[2]}%`}$('#ybo').onclick=()=>{token++;clearTimeout(yt.t);noko(false);yb.classList.remove('tojo');n=1;land=1;show(1);num(1);pl.focus({preventScroll:true})};
pl.onclick=()=>{token++;if(n>=10)return;n++;num(n);ochiru(n-1,1)};mi.onclick=()=>{token++;if(n<=1)return;n--;num(n);agaru(n)};
num(10);yt.classList.add('man');if(SHOT&&Q.has('age')){show(0);num(0);yn.textContent=1}else if(SHOT){const v=Q.get('n');if(v){n=+v;show(n);num(n)}if(Q.has('mk'))yt.classList.add('mk'),sha.classList.add('mk');else if(!v)noko(true);if(Q.has('ym')){yb.classList.remove('tojo');noko(false)}}else if(!RM&&!PV){const jun=pre();window.YTGO=async()=>{noko(false);await jun;const t=++token;n=0;show(0);num(0);yn.textContent=1;await wait(200);for(let k=0;k<10;k++){if(t!==token){show(n);return}n=k+1;num(n);ochiru(k);await wait(k<1?1250:k<3?260:190)}};if(!store.get('minho-18'))show(0),num(0),yn.textContent=1}else{pre();noko(true)}}

/* 年齢の確認（はじめの1回だけ）。下からせり上がる */
{const ag=$('#ag'),y=$('#agy'),n=$('#agn'),p=$('#agt'),h0=p.innerHTML,y0=y.textContent;const go=()=>window.YTGO&&setTimeout(window.YTGO,150);if(SHOT?Q.has('age'):!PV&&!store.get('minho-18')){ag.tabIndex=-1;ag.showModal();ag.focus({preventScroll:true})}else if(!SHOT&&!PV)go();ag.addEventListener('cancel',e=>e.preventDefault());
y.onclick=()=>{store.set('minho-18',1);ag.classList.add('ak');setTimeout(()=>{ag.close();ag.classList.remove('ak');go()},RM?0:380)};n.onclick=()=>{if(n.dataset.x){p.innerHTML=h0;y.hidden=false;n.textContent='いいえ';delete n.dataset.x;return}p.innerHTML='申し訳ありません。<b>18歳未満の方は、<br>ご利用いただけません</b>';y.hidden=true;n.textContent='もどる';n.dataset.x=1}}

/* 商品：カテゴリーでしぼる・言葉やコードでさがす */
const jc=$('#jc'),pt=$('#prt'),pn=$('#prn'),NM={all:'新商品',ifuku:'ランジェリー',care:'ケア用品',joke:'ジョークグッズ'};const L=()=>[...jc.children],kei=(f,t,m)=>{let c=0;L().forEach(l=>{const o=f(l);l.hidden=!o;if(o)c++});pt.textContent=t;pn.hidden=!m;pn.textContent=m?m(c):'';jc.scrollLeft=0;return c},toShin=()=>scrollTo({top:$('#shin').getBoundingClientRect().top+scrollY-$('.hd').offsetHeight+(SP.matches?20:-10),behavior:RM?'auto':'smooth'});
D.addEventListener('click',e=>{const a=e.target.closest('a[data-c]');if(!a)return;e.preventDefault();const k=a.dataset.c;$$('.prs a').forEach(x=>x.classList.toggle('ima',x.dataset.c===k&&k!=='all'));sq.value='';kei(l=>k==='all'||l.dataset.c===k||l.classList.contains('new')&&l.dataset.w===NM[k],NM[k],k==='all'?null:c=>`${c}点の商品があります`);toShin()});
const sq=$('#sq'),sr=$('#sr'),saga=()=>{const q=nz(sq.value);if(!q)return kei(()=>true,'新商品');return kei(l=>nz((l.dataset.q||'')+l.textContent).includes(q),'さがした結果',c=>c?`「${sq.value.trim()}」の商品　${c}点`:`「${sq.value.trim()}」の商品は、見つかりませんでした`)};sr.addEventListener('submit',e=>{e.preventDefault();saga();sq.blur();toShin()});sq.addEventListener('input',saga);$('#sq2').onclick=()=>{sq.focus()};

/* カートに入れると、箱がカートまで飛んでいく */
const tobu=a=>{if(RM)return;const f=a.closest('li')&&$('figure img',a.closest('li')),g=$$('[data-cart]').find(x=>{const r=x.getBoundingClientRect();return r.width&&r.top<innerHeight&&r.bottom>0&&getComputedStyle(x).visibility!=='hidden'});if(!f||!g||!f.animate)return;const r=f.getBoundingClientRect(),t=g.getBoundingClientRect(),m=f.cloneNode();m.className='fly';m.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;D.body.append(m);const x=t.left+t.width/2-r.left-r.width/2,y=t.top+t.height/2-r.top-r.height/2;m.animate([{transform:'none',opacity:1},{transform:`translate(${x*.35}px,${y*.35-60}px) scale(.62)`,opacity:1,offset:.45},{transform:`translate(${x}px,${y}px) scale(.08)`,opacity:.6}],{duration:720,easing:'cubic-bezier(.4,.1,.3,1)'}).onfinish=()=>m.remove()};

/* カート：1点から */
let CT=store.get('minho-cart')||[];const ct=$('#ct'),cl_=$('#ctl'),kazu=()=>CT.reduce((a,x)=>a+x.n,0),cart=()=>{store.set('minho-cart',CT);const n=kazu();$$('.cn1').forEach(e=>{e.hidden=!n;e.textContent=n});$('.cte',ct).hidden=!!n;$('.ctk',ct).hidden=!n;cl_.innerHTML=CT.map((x,i)=>`<li><img src="img/${esc(x.p)}.webp" alt=""><b>${esc(x.t)}</b><span class="ctn"><button type="button" data-i="${i}" data-d="-1" aria-label="1点へらす">−</button><i>${x.n}</i><button type="button" data-i="${i}" data-d="1" aria-label="1点ふやす">＋</button></span></li>`).join('')};
const ireru=(t,p)=>{const x=CT.find(a=>a.t===t);x?x.n++:CT.push({t,p,n:1});cart();$$('.cn1').forEach(e=>{e.classList.remove('pn');void e.offsetWidth;e.classList.add('pn')})};
D.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){ireru(a.dataset.add,a.dataset.img);tobu(a);const s=$('span',a);a.classList.add('iri');s.textContent='入れました';clearTimeout(a.t);a.t=setTimeout(()=>{a.classList.remove('iri');s.textContent='カートに入れる'},1300)}if(e.target.closest('[data-cart]'))ct.showModal();const d=e.target.closest('.ctn button');if(d){const x=CT[+d.dataset.i];x.n+=+d.dataset.d;if(x.n<1)CT.splice(+d.dataset.i,1);cart()}});
[ct,$('#jn')].forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.tx')||e.target.closest('a'))d.close()}));if(SHOT)CT=[];cart();

/* JANコード：棚の商品を枠に入れると、読みとって商品が出る（見本） */
{const jn=$('#jn'),v=$('#jnv'),l=$('#jnl'),m=$('#jnm'),r=$('#jnr'),m0=m.innerHTML;const EAN=s=>{const A=['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'],P=['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'],inv=x=>x.replace(/./g,c=>c==='1'?'0':'1'),rev=x=>[...x].reverse().join('');let b='101';for(let i=1;i<7;i++){const c=A[s[i]];b+=P[s[0]][i-1]==='L'?c:rev(inv(c))}b+='01010';for(let i=7;i<13;i++)b+=inv(A[s[i]]);b+='101';let o='';for(let i=0;i<b.length;){let j=i;while(b[j]===b[i])j++;if(b[i]==='1')o+=`<rect x="${i}" width="${j-i}" height="60"/>`;i=j}return`<svg viewBox="0 0 95 60" preserveAspectRatio="none">${o}</svg><p>${s}</p>`};
let k=0,tk=0;const go=async()=>{const t=++tk,S=L().filter(x=>x.dataset.j&&!x.hidden),A=S.length?S:L().filter(x=>x.dataset.j),x=A[k++%A.length];v.classList.remove('ok1');r.hidden=true;m.innerHTML=m0;l.innerHTML=EAN(x.dataset.j);l.style.transition='none';const set=(a,b,c,d)=>{l.style.setProperty('--jx',a);l.style.setProperty('--jy',b);l.style.setProperty('--jr',c);l.style.setProperty('--js',d)};set('9rem','6rem','-11deg','.7');void l.offsetWidth;l.style.transition='';if(!SHOT){await wait(500);if(t!==tk)return}set('0rem','0rem','0deg','.92');await wait(SHOT?0:1700);if(t!==tk)return;v.classList.add('ok1');try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}m.textContent='読みとりました';const h=$('h3',x).textContent,g=$('img',x).getAttribute('src'),ad=$('[data-add]',x);r.innerHTML=`<img src="${g}" alt=""><b>三丸　${esc(h)}</b><p class="cd">JAN ${x.dataset.j}</p><p class="kk">${ic('jo')}<a href="#irai" data-login><span>会員価格は<u>ログイン</u>後に表示</span></a></p><a class="btn" href="#irai" data-kind="新規会員登録">新規会員登録（無料）</a><a class="btn bw" href="#irai" data-login>ログイン</a><button type="button" class="ca1" data-add="${esc(ad.dataset.add)}" data-img="${ad.dataset.img}">${ic('cart')}<span>カートに入れる</span></button><button type="button" class="jnt1" id="jnn">つぎの商品を読みとる</button>`;r.hidden=false;$('#jnn').onclick=go};
$('#srj').onclick=()=>{k=0;jn.showModal();go()};jn.addEventListener('close',()=>tk++);if(SHOT&&Q.has('jan')){jn.showModal();go()}}

/* 下の帯の会員登録：最初の画面のボタンが見えている間は、白 */
{const f=$('.fvc'),r=$('#rl');if(f&&r)new IntersectionObserver(([x])=>r.classList.toggle('shiro',x.isIntersecting),{rootMargin:'0px 0px -60px'}).observe(f)}
/* 大きな「1」：見出しが数字ではじまる時だけ */
{const h=$('h1');const f=()=>{const t=h.lastElementChild;h.classList.toggle('hj',!!t&&/^[0-9０-９]/.test(t.textContent))};f();new MutationObserver(f).observe(h,{childList:true,subtree:true,characterData:true})}
/* スマホの新商品：いまどのあたりか */
{const b=$('#prb'),f=()=>{const w=jc.scrollWidth,v=jc.clientWidth;b.hidden=w<=v+4;b.style.setProperty('--pw',v/w*100+'%');b.style.setProperty('--px',jc.scrollLeft/(w-v||1)*(w/v-1)*100+'%')};if(b){jc.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);new MutationObserver(f).observe(jc,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});f()}}
/* 流れ：赤い箱が、1→2→3と進む */
{const f=$('#flw');if(f&&!SHOT&&!RM&&!PV){f.classList.add('mada');seen(f,()=>{f.classList.remove('mada');f.classList.add('susumu')},.35)}}

tpl.case=(c,i)=>`<li class="new" data-i="${i}" data-w="${esc(c.w)}"><a href="#shin"><figure><img src="${esc(c.img)}" alt=""></figure><small>${esc(c.a)}</small><h3>${esc(c.memo||c.w)}</h3><p class="cd">${esc(c.w)}</p><p class="kk">${ic('jo')}<span>会員価格はログイン後に表示</span></p></a></li>`;

/* 相談：ひらいた箱から、会員カードと封筒が出てくる */
{const c=$('#cvx');if(c&&!SHOT&&!RM&&!PV){const go=()=>{c.classList.remove('mada','och');void c.offsetWidth;c.classList.add('och')};c.classList.add('mada');seen(c,()=>setTimeout(go,200),.5);c.addEventListener('click',go)}}
})();

