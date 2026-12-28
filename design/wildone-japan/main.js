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

// 株式会社ワイルドワンジャパン　トップページの動き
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
(()=>{const{$,$$,D,E,SHOT,RM,PV,esc,seen,tpl}=NK;const Q=new URLSearchParams(location.search),SP=matchMedia('(max-width:1099px)'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t*t*(3-2*t),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
const yomu=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
const GLP=(gl,fs)=>{const S=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(x));return x},p=gl.createProgram();gl.attachShader(p,S(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;varying vec2 v;uniform vec4 k;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);u=k.xy+v*k.zw;gl_Position=vec4(p,0.,1.);}'));gl.attachShader(p,S(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);const U={};return n=>U[n]||(U[n]=gl.getUniformLocation(p,n))};
const tex=(gl,i,im,f)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,im)};

/* 最初の画面：赤い線が設計図を引く。もう一度通ると、本物の写真に変わる。線はポインタについてくる（右が設計図、左が実物） */
{const st=$('#stg'),cv=$('#cv'),fv=$('#fv'),mm=$('#mm');let gl,U,W=0,H=0,sp=null,K=[0,0,1,1],raf=0,vis=true,t0=0,lx=1.2,tx=1.2,used=0,done=0,ok=false,last=0;const YA={pc:.765,sp:.63};
const FS=`precision highp float;varying vec2 u;varying vec2 v;uniform sampler2D P,L;uniform float x,sw,am,q,yf;
void main(){vec3 p=texture2D(P,u).rgb;float yq=max(smoothstep(yf,yf+.16,v.y+.0001),step(yf,.001));float z=texture2D(L,u).r*mix(.3,1.,yq)*max(smoothstep(.37,.475,u.x),step(.001,yf));float d=u.x-x,g=exp(-d*d/.012);vec3 a=p*(1.+.42*g);
float bx=.0085,gr=max(1.-smoothstep(0.,.0011,abs(fract(u.x*q)-.5)/q),1.-smoothstep(0.,.0018,abs(fract(u.y*q*.5625)-.5)/q/.5625));
vec3 b=vec3(.043,.046,.054)+vec3(.80,.86,.95)*z*1.12+vec3(.055,.065,.085)*gr*(.6+.4*step(0.,d));b*=smoothstep(sw+.002,sw-.02,u.x);
float yk=smoothstep(yf,yf+.16,v.y+.0001);yk=max(yk,step(yf,.001));float s=smoothstep(-.0006,.0006,d);vec3 c=mix(a,b,s*am);float e=exp(-pow(d/.0011,2.))+.13*exp(-pow(d/.011,2.))*(.4+z);c+=vec3(.90,.06,.17)*e*yk;float f=exp(-pow((u.x-sw)/.0011,2.))+.22*exp(-pow((u.x-sw)/.014,2.));c+=vec3(.90,.06,.17)*f*yk*step(-.02,sw)*(1.-step(1.03,sw));gl_FragColor=vec4(c,1.);}`;
const lay=()=>{const c=SP.matches,IW=c?900:1920,IH=c?1500:1080,d=Math.min(c?2:1.5,devicePixelRatio||1);W=st.clientWidth;H=st.clientHeight;const r=W/H,R=IW/IH;K=r>R?[0,(1-R/r)*(c?.55:.62),1,R/r]:[(1-r/R)*(c?.5:.80),0,r/R,1];if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}if(gl){gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(U('k'),...K);gl.uniform1f(U('q'),c?12:32);gl.uniform1f(U('yf'),c?.40:0)}};
const naka=async()=>{const n=SP.matches?'sp':'pc';if(sp===n)return;const I=await Promise.all([yomu(`img/f_${n}.webp`),yomu(`img/f_${n}l.webp`)]);sp=n;tex(gl,0,I[0],gl.RGB);tex(gl,1,I[1],gl.LUMINANCE);gl.uniform1i(U('P'),0);gl.uniform1i(U('L'),1)};
const S=(n,v)=>gl.uniform1f(U(n),v),ya=()=>YA[SP.matches?'sp':'pc'];
const e=t=>{const a=ez(seg(t,.2,1.9)),b=ez(seg(t,2.15,4.0)),f=ez(seg(t,4.15,5.3));if(!done)lx=t<4.1?mix(-.06,1.06,b):mix(1.06,ya(),f);S('sw',t>1.95?1.4:mix(-.05,1.05,a));S('x',lx);S('am',1);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);const m=t<2.15?mix(-.05,1.05,a):lx;fv.style.setProperty('--mx',(m-K[0])/K[2]*W+'px');mm.classList.toggle('de',t>5||done);mm.classList.toggle('sawa',!!used)};
const loop=n=>{raf=0;if(!vis||D.hidden)return;const t=(n-t0)/1000;if(t>5.35&&!done){done=1;tx=lx;last=n}if(done){if(!SP.matches&&!used&&t<8.6)tx=ya()+.022*Math.sin((t-5.35)*3.9)*(1-seg(t,7.6,8.6));if(SP.matches&&!used)tx=ya()+.20*Math.sin((n-last)/2600);lx+=(tx-lx)*.10}e(t);if(!done||t<8.7||Math.abs(tx-lx)>.0004||SP.matches&&!used)raf=requestAnimationFrame(loop)},kick=()=>{if(!raf)raf=requestAnimationFrame(loop)};
(async()=>{try{gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})}catch(e){}if(gl)U=GLP(gl,FS);if(!gl||!U){st.classList.add('ng1');return}lay();try{await naka()}catch(e){st.classList.add('ng1');return}lay();ok=true;
if(SHOT||RM||PV){const m=Q.get('m');if(m==='1'){done=1;lx=SP.matches?.3:.56}else done=m==='0'?0:1,lx=ya();e(m==='0'?2.05:9);cv.classList.add('ok1');done=1;if(SHOT)return}else{t0=performance.now()+120;cv.classList.add('ok1');loop(performance.now());kick()}new IntersectionObserver(([x])=>{vis=x.isIntersecting;if(vis&&!RM)kick()}).observe(fv);D.addEventListener('visibilitychange',kick);
const mv=x=>{if(!done)return;const r=st.getBoundingClientRect();used=1;tx=K[0]+(x-r.left)/r.width*K[2];kick()};fv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mv(e.clientX)});fv.addEventListener('pointerleave',()=>{if(done&&!SP.matches){tx=ya();kick()}});let sx=0,sy=0,yo=0;cv.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;yo=0},{passive:true});cv.addEventListener('touchmove',e=>{const x=e.touches[0].clientX,y=e.touches[0].clientY;if(!yo){const a=Math.abs(x-sx),b=Math.abs(y-sy);if(a<8&&b<8)return;yo=a>b*1.2?1:-1}if(yo>0)mv(x)},{passive:true})})();
let rs=0;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(async()=>{if(!ok)return;lay();const n=SP.matches?'sp':'pc';if(n!==sp){await naka();lay()}if(done){lx=tx=ya();e(9)}if(!SHOT&&!RM)kick()},120)})}

/* 500種類：100枚×5段。金型の写真が、読み進めるのに合わせて左右に流れる。明かりが通りながら500まで数える */
{const c=$('#kc'),x=c.getContext('2d'),R=5,M=100,n1=$('#kn1'),C=8,Z=140;let W,H,s,px=-1,py=-1,lit=SHOT||RM||PV?1:0,raf=0,im=null,vis=0,t0=0,sp5=.016,dr=0,lt=0,kc=0;const rn=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const T=[];for(let i=0;i<R*M;i++){let k,g=0;do{k=Math.floor(rn(i+g*.37)*48);g++}while(k===27||g<9&&[1,2,3,4,5,6,7,8,9,M-1,M,M+1].some(d=>T[i-d]&&T[i-d].k===k));T.push({k,f:rn(i+.51)>.5,b:.74+.26*rn(i+.83)})}
const HR=[.13,.185,.37,.185,.13],HY=[0,.13,.315,.685,.87];const lay=()=>{W=c.clientWidth;H=c.clientHeight;const d=Math.min(2,devicePixelRatio||1);c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);x.imageSmoothingQuality='high'};
const kaku=()=>{x.globalAlpha=1;x.fillStyle='#0B0B0D';x.fillRect(0,0,W,H);if(!im)return;const r=c.getBoundingClientRect(),sc=(innerHeight-r.top)*.14,L=lit*(W+H)-H*.5;const hk=SHOT?W*.62:((performance.now()/6200)%1.5-.25)*W;let hot=null;for(let w=0;w<R;w++){s=H*HR[w];const sh=[.52,.80,1,.80,.52][w],o=((w%2?-1:1)*(sc+dr)*(HR[w]/.2)+w*s*1.37)%(M*s),i0=Math.floor(-o/s),n=Math.ceil(W/s)+1;for(let q=i0;q<=i0+n;q++){const X=q*s+o,Y=HY[w]*H,k=((q%M)+M)%M+w*M,t=T[k],e=cl((L-X-s/2)/(s*5)+.5),v=Math.exp(-(((X+s/2-L)/(s*2.2))**2)),v2=w===2&&lit>=1?Math.exp(-(((X+s/2-hk)/(s*.9))**2)):0;if(X>W||X<-s)continue;const p=s*.018;x.globalAlpha=cl(((.12+.80*e)*t.b+v*.5+v2*.4)*sh);t.f?(x.save(),x.translate(X+s,0),x.scale(-1,1),x.drawImage(im,t.k%C*Z,(t.k/C|0)*Z,Z,Z,p,Y+p,s-2*p,s-2*p),x.restore()):x.drawImage(im,t.k%C*Z,(t.k/C|0)*Z,Z,Z,X+p,Y+p,s-2*p,s-2*p);if(px>=X&&px<X+s&&py>=Y&&py<Y+s)hot=[X,Y,t,s]}}
const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(14,14,16,.72)');g.addColorStop(.16,'rgba(14,14,16,0)');g.addColorStop(.84,'rgba(14,14,16,0)');g.addColorStop(1,'rgba(14,14,16,.72)');x.globalAlpha=1;x.fillStyle=g;x.fillRect(0,0,W,H);if(hot&&lit>=1&&kc>.02){const s=hot[3],z=1+.42*kc,q=s*z,X=hot[0]-(q-s)/2,Y=cl(hot[1]-(q-s)/2,0,H-q);x.save();x.shadowColor='rgba(0,0,0,.9)';x.shadowBlur=28*kc;x.drawImage(im,hot[2].k%C*Z,(hot[2].k/C|0)*Z,Z,Z,X,Y,q,q);x.restore();x.strokeStyle='#E01A3A';x.lineWidth=3*kc;x.strokeRect(X+1,Y+1,q-2,q-2)}};
const loop=n=>{raf=0;if(!vis||D.hidden){lt=0;return}const d=lt?Math.min(50,n-lt):16;lt=n;kc+=((px<0?0:1)-kc)*.16;sp5+=((lit>=1&&!t0?.0012:.016)-sp5)*.03;dr+=d*sp5*(1-kc);if(t0){const p=cl((n-t0)/2400),q=ez(p),v=+(NK.data.nums&&NK.data.nums.k||500);lit=q;n1.textContent=p<1?Math.round(q*v):NK.data.nums&&NK.data.nums.k||v;if(p>=1){t0=0;lit=1}}kaku();raf=requestAnimationFrame(loop)},kick=()=>{if(!raf&&!SHOT&&!RM&&!PV)raf=requestAnimationFrame(loop)};
lay();kaku();new IntersectionObserver(async(e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();im=await yomu('img/kata48.webp');kaku();if(SHOT||RM||PV)return;new IntersectionObserver(([z])=>{vis=z.isIntersecting;kick()}).observe(c);seen(c,()=>{t0=performance.now();kick()},.4)},{rootMargin:'900px'}).observe(c);D.addEventListener('visibilitychange',kick);addEventListener('resize',()=>{lay();kaku()});const mv=e=>{const r=c.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top};c.addEventListener('pointermove',mv);c.addEventListener('pointerdown',mv);['pointerleave','pointercancel'].forEach(n=>c.addEventListener(n,()=>{px=-1}))}

/* 強み：線の絵に、明かりが通る */
$$('.kz').forEach(e=>{if(!SHOT&&!RM&&!PV){e.classList.add('mada');seen(e,()=>setTimeout(()=>e.classList.replace('mada','hiku'),350),.6)}});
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

/* OEM：赤い線が、ご相談から納品まで進む。線の左は実物、右は設計図。指すと、線がついてくる */
{const o=$('#oel'),wr=$('#oew'),L=$$('li',o),Y=()=>SP.matches;let now=0,to=0,raf=0,hv=0;const pose=p=>{const f=p*5;L.forEach((l,i)=>{l.classList.toggle('on1',f>=i+.12);l.style.setProperty('--q',cl((f-i-.12)/1)*100+'%');l.style.setProperty('--c',cl(f-i)*100+'%');l.style.setProperty('--by',(.36+.64*cl(f-i)).toFixed(3))});wr.style.setProperty('--s',p);wr.classList.toggle('owa',p>.997||p<.003)},f=()=>{now+=(to-now)*.10;pose(now);raf=Math.abs(to-now)>.0008?requestAnimationFrame(f):0},go=()=>raf||(raf=requestAnimationFrame(f)),up=()=>{if(hv)return;const r=o.getBoundingClientRect(),H=innerHeight;to=cl((H*(Y()?.74:.86)-r.top)/(Y()?r.height*.94:H*.62));go()};if(SHOT||RM||PV)pose(Q.has('o')?+Q.get('o'):1);else{addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up();o.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||Y())return;const r=o.getBoundingClientRect();if(e.clientY-r.top>r.width/5*.84){hv=0;up();return}hv=1;to=cl((e.clientX-r.left)/r.width);go()});o.addEventListener('pointerleave',()=>{hv=0;up()})}}

/* 相談：金型から、白い「？」が立ち上がる */
{const k=$('#kata');if(k&&!SHOT&&!RM&&!PV){const go=()=>{k.classList.remove('tatsu');void k.offsetWidth;k.classList.add('tatsu')};k.classList.add('mada');seen(k,()=>setTimeout(()=>{k.classList.remove('mada');go()},350),.45);k.addEventListener('click',go)}}

tpl.case=(c,i)=>{const t=new Date(Date.now()+324e5),d=c.date||`${t.getUTCFullYear()}.${String(t.getUTCMonth()+1).padStart(2,'0')}.${String(t.getUTCDate()).padStart(2,'0')}`;return`<li class="new" data-i="${i}"><a href="#oshirase"><time>${esc(d)}</time><img src="${esc(c.img)}" alt=""><span><b>${esc(c.w)}</b><small>${esc([c.a,c.memo].filter(Boolean).join('　'))}</small></span></a></li>`};
})();

