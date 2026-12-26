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
const go=(n,f)=>{step=n;FS.forEach((x,i)=>{x.classList.toggle('on',i===n);x.disabled=i!==n});bar.style.width=(n+1)/FS.length*100+'%';dn.hidden=true;er.hidden=true;$('.ft',fm).hidden=false;if(f){const e=$('input,select',FS[n]);e&&e.focus({preventScroll:true})}sel()};
$$('.nx',fm).forEach(b=>b.onclick=()=>go(step+1,true));$$('.bk',fm).forEach(b=>b.onclick=()=>go(dn.hidden?step-1:0,true));
$$('input[type=radio]',fm).forEach(r=>r.addEventListener('click',e=>{const i=FS.findIndex(x=>x.contains(r));if(e.detail&&i===step&&i<FS.length-1)setTimeout(()=>step===i&&go(i+1,true),260)}));
const ALL='まだ分からない',un=$(`[name=where][value="${ALL}"]`,fm);if(un&&un.type==='checkbox'){un.onchange=()=>{if(un.checked)$$('[name=where]',fm).forEach(x=>x.checked=x===un)};$$('[name=where]',fm).forEach(x=>x!==un&&x.addEventListener('change',()=>{if(x.checked)un.checked=false}))}
const L=n=>$$(`[name=${n}]:checked`,fm).map(x=>x.value).join('、'),T=n=>fm.elements[n]?fm.elements[n].value.trim():'';
fm.addEventListener('submit',async e=>{e.preventDefault();if(step<FS.length-1)return go(step+1,true);const kd=$('[name=kind]:checked',fm),v={...(kd?{kind:kd.value}:{}),where:L('where')||'選択なし',area:L('area')||'選択なし',name:T('name'),tel:T('tel'),when:T('when'),memo:T('memo')},bad=!v.name?['name','お名前を入れてください。']:!/^[0-9０-９\-ー－() ]{9,16}$/.test(v.tel)?['tel','電話番号をもう一度ご確認ください。']:null;
if(bad){er.textContent=bad[1];er.hidden=false;fm.elements[bad[0]].focus();return}
let ok=true;if(FORM_URL){const b=$('[type=submit]',fm);b.disabled=true;ok=await fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...v,photos:fm.ph||[]})}).then(r=>r.ok).catch(()=>false);b.disabled=false}
if(!ok){er.textContent=`うまく送れませんでした。お手数ですが、お電話（${TEL}）でご連絡ください。`;er.hidden=false;return}
const dl=$('dl',dn);dl.textContent='';[['ご用件',v.kind],[fm.dataset.w||'ご相談の内容',v.where],[fm.dataset.a||'お住まい',v.area],['お名前',v.name],['電話番号',v.tel],['時間',v.when],['ひとこと',v.memo],['写真',fm.ph&&fm.ph.length?fm.ph.length+'枚':'']].forEach(([a,b])=>{if(!b)return;const t=D.createElement('dt'),d=D.createElement('dd');t.textContent=a;d.textContent=b;dl.append(t,d)});
FS.forEach(x=>x.classList.remove('on'));bar.style.width='100%';$('.ft',fm).hidden=true;dn.hidden=false;$('.t',dn).textContent=FORM_URL?'ご依頼を受け付けました':'この内容が、会社にメールで届きます';$('.t',dn).nextElementSibling.textContent=FORM_URL?'営業時間内に、お電話でご連絡します。':'いまはお試し用のページなので、送信はしていません。'});
let PW=[],PM='',HOLD=null;pick=(w,memo,area)=>{PW=w||[];PM=memo||'';if(w&&w.length)$$('[name=where]',fm).forEach(x=>{x.checked=w.includes(x.value)});if(memo!=null)fm.elements.memo.value=memo;SL=!!(w&&w.length||memo);if(area)$$('[name=area]',fm).forEach(x=>{x.checked=x.value===area})};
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

// ダイヤ空調設備 エアコン110番　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,ic,esc,seen,tpl}=NK;
/* リモコン：押した症状と料金の目安を出して、部屋に風を吹かせる */
const n=k=>{const e=$(`[data-n=${k}]`);return e?e.textContent:''};
const S={a:['動かない','電源が入らない・室外機が動かない','電源や、中の基板の不具合が考えられます。','ブレーカーが落ちていないか、リモコンの電池が切れていないかを、先にご確認ください。',[['出張診断','6,000〜8,000円'],['基板交換','28,000円〜']],'冷えない・動かない','電源が入らない、動かない'],
b:['ランプが点滅','本体が、不具合を知らせています','エアコンが自分で不具合を見つけて、知らせている合図です。','どのランプが、何回点滅しているかを\u200b見ておいてください。\u200b原因を\u2060早く\u2060しぼれます。',[['出張診断','6,000〜8,000円'],['基板交換','28,000円〜']],'冷えない・動かない','ランプが点滅している'],
c:['冷えない・暖まらない','効きが悪い・ぬるい風が出る','冷媒ガスが足りないのかもしれません。補充と修理で、買い替えずに戻せることがあります。','何畳用かを見ておいてください。本体の下か横のシールに書いてあります。',()=>[['ガス補充 6〜12畳用',n('p3')+'円'],['ガス補充 14畳用以上','23,000円〜']],'冷えない・動かない','冷えない（暖まらない）'],
d:['水もれ','室内機から水がたれる','水を外へ出すホースや、受け皿のつまりが考えられます。','運転を止めて、下にある物をよけておいてください。',[['水漏れ修理','10,000円〜'],['出張診断','6,000〜8,000円']],'水もれ・異音','室内機から水がもれる'],
e:['変な音がする','室内機・室外機の異音','室外機や、\u200b中で\u2060回っている\u2060ファンの\u2060不具合が\u200b考えられます。','室内と室外、どちらから、どんな音がするかを教えてください。',[['出張診断','6,000〜8,000円'],['圧縮機の修理','お見積り']],'水もれ・異音','変な音がする']};
/* 冷房と暖房で、困りごとの言葉と、並ぶ順番を替える（夏は水もれ、冬は室外機が多い） */
const kotoba=v=>{const w=v?'暖まらない':'冷えない',m=w+'・動かない';S.c[0]=w;S.c[1]=v?'温風が出ない・効きが悪い':'冷風が出ない・効きが悪い';S.c[6]=w;
S.c[3]=v?'寒い日は、\u200b室外機の\u200b霜を取るために、\u200b10分ほど温風が止まることがあります。\u200b待っても\u200b暖まらなければ、\u200bお電話ください。':'何畳用かを見ておいてください。本体の下か横のシールに書いてあります。';
for(const k of'abc')S[k][5]=m;const kb=$('.kb1'),tg=$('#tg'),dl=$('.kt dl');
[...(v?'cabed':'cdabe')].forEach(k=>kb.append($(`[data-s=${k}]`,kb)));[...(v?'34125':'35142')].forEach(k=>tg.append($(`[data-j="${k}"]`,tg)));
if(dl){const T=$$('dt',dl).map(t=>[t,t.nextElementSibling]),o=v?/^ガス/:/^(ガス|水漏れ)/;[...T.filter(([t])=>o.test(t.textContent)),...T.filter(([t])=>!o.test(t.textContent))].forEach(x=>dl.append(...x))}
const i=$$('.fm [name=where]').find(x=>/・動かない$/.test(x.value));if(i&&i.value!==m){i.value=m;const sp=i.nextElementSibling;sp.innerHTML=ic(v?'sun':'cold')+w+'・\u200b動かない'}};
const rr=$('#rr'),pw=$('#pwb'),tm=$('#tmp'),lcd=$('.lcd');let T=33,tt;
const to=v=>E.classList.contains('dan')?v?22:8:v?26:33;
const rf=D.createElement('b');rf.className='rrf';rf.textContent=SHOT?'直ったあと':'いま';rr.append(rf);
/* 症状ごとに、「いま」のあいだだけ起きていること */
const sf=D.createElement('div');sf.className='sfx';sf.innerHTML='<i class="f-a"><b></b><b></b><b></b><u></u></i><i class="f-b"></i><i class="f-c"><svg viewBox="0 0 1700 956"><g class="rc" transform="translate(1446 146) rotate(3) scale(-1 1)"><image href="img/r_h.webp" width="917" height="397"/></g><g class="rh" transform="translate(1470 158) rotate(5) scale(-1 1)"><image href="img/r_c.webp" width="917" height="397"/></g></svg></i><i class="f-d"><b></b><b></b><b></b><b></b></i><i class="f-e"><b></b><b></b><b></b><b></b></i>';rr.append(sf);const cool=v=>{rr.classList.toggle('cool',v);clearTimeout(rf.t);const lb=()=>{rf.textContent=v?'直ったあと':'いま';rf.classList.toggle('ok',v)};if(v&&!RM&&!SHOT)rf.t=setTimeout(lb,650);else lb();lcd.classList.toggle('go',v);pw.setAttribute('aria-pressed',String(v));clearInterval(tt);const to_=to(v);if(RM){T=to_;tm.textContent=to_+'℃';return}tt=setInterval(()=>{if(T===to_)return clearInterval(tt);T+=T<to_?1:-1;tm.textContent=T+'℃'},170)};
const rs=$('#rs'),show=(k,mv)=>{rr.dataset.f=k;const s=S[k],P=typeof s[4]==='function'?s[4]():s[4];$$('[data-s]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.s===k)));$('#lm').textContent=s[0];$('#ls').textContent=s[1];$('#r1').textContent=s[2];$('#r2').textContent=s[3];$('#r3').innerHTML=P.map(([a,b])=>`<dt>${a}</dt><dd>${/^[\d,〜]+円/.test(b)?`<b>${b.replace(/円.*/,'')}</b>${b.replace(/^[^円]*/,'')}`:b}</dd>`).join('');const f=$('#r4');f.dataset.pick=s[5];f.dataset.memo=s[6];rs.classList.remove('in1');void rs.offsetWidth;rs.classList.add('in1');
if(mv){cool(false);clearTimeout(show.t);show.t=setTimeout(()=>cool(true),RM?0:2400);if(innerWidth<1100&&!RM)setTimeout(()=>rr.scrollIntoView({behavior:'smooth',block:'center'}),120)}};
$$('[data-s]').forEach(b=>b.addEventListener('click',()=>{cur=b.dataset.s;show(cur,true)}));let cur='c';show('c');pw.onclick=()=>cool(!rr.classList.contains('cool'));if(SHOT)cool(true);else seen(rr,()=>{if(!show.t)setTimeout(()=>{if(!show.t)cool(true)},900)},.6);
$$('.tg a').forEach(a=>a.addEventListener('click',()=>{cur=a.dataset.go;show(cur);setTimeout(()=>cool(true),900)}));
/* うちだと、いくら？ */
const num=s=>+String(s).replace(/[^\d]/g,'')||0,yen=v=>v.toLocaleString('ja-JP'),q=$('.iq');let sh=0;
const calc=()=>{const k=$('[name=k]:checked',q).value,s=$('[name=s]:checked',q),d=$('[name=d]:checked',q),O=$$('[name=o]:checked',q),t=x=>x.nextElementSibling.textContent,L=[];$('#kyo').hidden=k!=='m';$('#cpn').hidden=k!=='ab';
if(k==='a')L.push(['標準取り付け',num(n('p2'))]);else if(k==='b')L.push(['標準取り外し',num(n('p4'))]);else L.push(['取り付け＋取り外し',num(n('p1'))]);if(k!=='b'&&+s.value)L.push(['14畳用以上',+s.value]);if(k==='m')L.push([`運搬 ${t(d)}`,+d.value]);O.forEach(x=>L.push([t(x),+x.value]));
const sum=L.reduce((a,b)=>a+b[1],0),el=$('#kin');$('#kiz').textContent=yen(Math.floor(sum*1.1));$('#kud').innerHTML=L.map(([a,b])=>`<dt>${a}</dt><dd>${yen(b)}円</dd>`).join('');
const from=num(el.textContent),t0=performance.now(),id=++sh;const f=x=>{if(id!==sh)return;const p=RM?1:Math.min(1,(x-t0)/420),e=1-(1-p)**3;el.textContent=yen(p<1?Math.round((from+(sum-from)*e)/100)*100:sum);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f);if(RM)el.textContent=yen(sum);
const w={ab:'取り付け,取り外し',a:'取り付け',b:'取り外し',m:'お引越し・移設'}[k],b=$('#kbt');b.dataset.pick=w;b.dataset.memo=[{ab:'取り付け＋取り外し',a:'取り付け',b:'取り外し',m:'お引越し'}[k],k==='b'?'':t(s),k==='m'?'運搬 '+t(d):'',...O.map(t)].filter(Boolean).join('、')+`（目安 ${yen(sum)}円〜 税別）`};
q.addEventListener('change',calc);calc();D.addEventListener('nk:data',()=>{calc();show(cur);const L=(NK.data.cases||[]).length;$('#jirei').hidden=!L});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><h3>${esc(c.a)}　${esc(c.w)}</h3>${c.memo?`<p>${esc(c.memo)}</p>`:''}</a></li>`;
/* お伺いする町 */
const aa=$('#aa'),area=k=>{$$('[data-a]').forEach(x=>{x.setAttribute('aria-pressed',String(x.dataset.a===k));x.classList.toggle('on1',x.dataset.a===k)});aa.innerHTML=`<b>${k}</b>へ伺います。<br>年中無休、夜9時まで受け付けています。`};$$('[data-a]').forEach(x=>{x.addEventListener('click',()=>area(x.dataset.a));x.addEventListener('keydown',e=>{if(e.key==='Enter')area(x.dataset.a)})});area('長崎市');
/* 冷房と暖房：風の色と見出しが変わる */
const fv=$('#fv'),tg=$('#tgl'),kr=$('#krb'),kz=$('#kz9');let dan=false;
/* 冷房と暖房：最初の画面だけでなく、ページ全体の色・部屋・風・温度が変わる。冬は、はじめから暖房 */
const kion=v=>{dan=v;E.classList.toggle('dan',v);kotoba(v);show(cur);fv.classList.toggle('hot',v);for(const b of[tg,kr])b.setAttribute('aria-pressed',String(v));const s=$$('h1 span',fv).find(x=>/冷えない|暖まらない/.test(x.textContent));if(s)s.textContent=s.textContent.replace(/冷えない|暖まらない/,v?'暖まらない':'冷えない');const[a,c]=$$('img',rr);a.src=`img/room_${v?'fc':'h'}.jpg`;c.src=`img/room_${v?'fw':'c'}.jpg`;a.alt=v?'冬の、寒い居間':'夏の居間';c.alt=v?'エアコンが直って、暖かくなった冬の居間':'エアコンが直って、カーテンが風にゆれる居間';T=rr.classList.contains('cool')?to(1):to(0);tm.textContent=T+'℃'};
const kae=()=>{const v=!dan;if(RM||SHOT)return kion(v);kz.style.setProperty('--kz',v?'255,150,50':'70,190,255');kz.getAnimations().forEach(x=>x.cancel());kz.animate([{transform:'translateX(105%)'},{transform:'translateX(-105%)'}],{duration:950,easing:'cubic-bezier(.45,.05,.4,1)'});setTimeout(()=>kion(v),430)};
tg.onclick=kae;kr.onclick=kae;{const m=new Date(Date.now()+324e5).getUTCMonth();kion(SHOT?/[?&]dan/.test(location.search):m>9||m<3)}
/* 風のつぶ：吹き出し口から、うねりながら流れる */
if(!SHOT&&!RM){const c=$('.kaze'),g=c.getContext('2d'),d=Math.min(2,devicePixelRatio||1);let w,h,on=0,id;const sz=()=>{const r=c.getBoundingClientRect();w=r.width;h=r.height;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)};sz();addEventListener('resize',sz);
const Q=(t,o)=>{const u=1-t,P=[[.80,.30],[.72,.62],[.42,.42],[.22,.72],[-.06,.78]],n=P.length-1,B=[1,4,6,4,1];let x=0,y=0;for(let i=0;i<=n;i++){const b=B[i]*u**(n-i)*t**i;x+=P[i][0]*b;y+=P[i][1]*b}return[x*w,(y+o*(.05+t*.16))*h]};
const N=innerWidth<1100?40:110,A=[...Array(N)].map(()=>({t:Math.random(),o:Math.random()*2-1,s:.0012+Math.random()*.0026,r:.8+Math.random()**3*3.4}));
const lp=()=>{if(!on)return;g.clearRect(0,0,w,h);const hot=fv.classList.contains('hot');for(const p of A){p.t+=p.s;if(p.t>1){p.t=0;p.o=Math.random()*2-1}const[x,y]=Q(p.t,p.o),[x2,y2]=Q(Math.max(0,p.t-.02),p.o),a=Math.sin(p.t*Math.PI);g.strokeStyle=hot?`rgba(255,214,130,${a*.75})`:`rgba(205,242,255,${a*.75})`;g.lineWidth=p.r;g.lineCap='round';g.beginPath();g.moveTo(x2,y2);g.lineTo(x,y);g.stroke()}id=requestAnimationFrame(lp)};new IntersectionObserver(([e])=>{if(e.isIntersecting&&!on){on=1;id=requestAnimationFrame(lp)}else if(!e.isIntersecting){on=0;cancelAnimationFrame(id)}}).observe(c)}
/* 銅の文字：見えたところで、磨かれて光る */
const dou=$('#dou');if(dou&&!SHOT&&!RM)seen(dou,()=>setTimeout(()=>dou.classList.add('on'),250),.6);else dou&&dou.classList.add('on');
/* 細かい料金は、スマホでは閉じておく */
if(innerWidth<1100)$$('#komakai details').forEach(d=>d.open=false);
})();

window.SD=(()=>{const N=(k,d)=>{const e=document.querySelector(`[data-n=${k}]`);return e?e.textContent.trim():d},Y=(a,b,c='円〜')=>`<dt>${a}</dt><dd>${b}<small>${c}</small></dd>`,JO=['6〜12畳用','14畳用以上','まだ分からない'];
const HY=()=>(document.documentElement.classList.contains('dan')?'暖まらない':'冷えない')+'・動かない',HK=w=>String(w||'').replace('暖まらない','冷えない');const pr=a=>{const w=HK(a[0]),b=a[1]==='14畳用以上',L={'冷えない・動かない':[['出張診断','6,000〜8,000','円'],['ガス補充<small>（6〜12畳用）</small>',N('p3','15,000'),'円'],['基板交換','28,000']],'水もれ・異音':[['出張診断','6,000〜8,000','円'],['水漏れ修理','10,000']],'取り付け':[b?['標準取り付け','22,000']:['標準取り付け',N('p2','19,000'),'円']],'取り外し':[['標準取り外し',N('p4','6,000'),'円'],['取り付け＋取り外し',N('p1','19,000')]],'お引越し':[['取り付け＋取り外し',N('p1','19,000')],['運搬','3,000']],'ガス補充':[b?['14畳用以上','23,000']:['6〜12畳用',N('p3','15,000'),'円'],['出張診断','6,000〜8,000','円']]}[w];return L?`<p class="lc-h">料金の目安（税別）</p><dl>${L.map(x=>Y(...x)).join('')}</dl><p>現場を見て、正確なお見積りをします。</p>`:w==='まだ分からない'?'分かる範囲で大丈夫です。お話をうかがいながら、一緒に決めていけます。':'交換も、設置も、感度の調整も承ります。お話をうかがって、お見積りします。'};
return{n:'ダイヤ空調設備',line:'',tel:'0120-111-906',hi:['こんにちは。ダイヤ空調設備です。','どのご相談ですか？'],q:[{k:'ご相談',o:()=>[[HY(),document.documentElement.classList.contains('dan')?'sun':'cold'],['水もれ・異音','drop'],['取り付け','ac'],['取り外し','out'],['お引越し','swap'],['ガス補充','gas'],['レンジフード','hood'],['アンテナ','ant'],['まだ分からない','q']]},
{k:'くわしく',t:a=>/取り|引越|ガス/.test(a[0])?'エアコンは、何畳用ですか？':'どんな様子ですか？',o:a=>({'冷えない・動かない':['電源が入らない','ランプが点滅する','風が出ない','効きが悪い'],'水もれ・異音':['室内機から水がもれる','変な音がする','室外機が動かない'],'レンジフード':['交換したい','動かない','音が大きい'],'アンテナ':['新しく付けたい','映りが悪い'],'まだ分からない':['調子が悪い','買い替えるか迷っている','費用を知りたい']}[HK(a[0])]||JO)},
{k:'お住まい',t:a=>[pr(a),'お住まいは、どちらですか？'],o:['長崎市','諫早市','大村市','時津町・長与町','島原市','雲仙市','南島原市','西海市','川棚町・東彼杵町']}],
end:a=>[`${a[2]}へ、最短でその日のうちに伺います。`,'メーカー名と型番の写真があると、もっと早く分かります。LINEがひらいたら、<b>写真も送ってください。</b>'],
src:{r4:a=>({k:['ご相談','症状'],A:[a.dataset.pick||HY(),a.dataset.memo||'']}),kbt:a=>({A:[(a.dataset.pick||'').replace(/,/g,'・'),a.dataset.memo||''],t:['計算の内容を受けとりました。部材は実費です。現場を見て、正確なお見積りをします。','お住まいは、どちらですか？']})},form:a=>({where:a[0]==='お引越し'?'お引越し・移設':a[0],memo:a[1],area:a[2]})}})();

// どこからでも相談できるボタンと、LINEの会話（印：#i-chat #i-tel #i-form #i-x #i-undo #i-cam #i-ok）
(()=>{const S=window.SD;if(!S)return;const D=document,E=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const SHOT=/[?&]shot/.test(location.search),PV=parent!==self,RM=SHOT||matchMedia('(prefers-reduced-motion:reduce)').matches,ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;if(PV)E.classList.add('rl-pv');
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}},ses={get(k){try{return sessionStorage.getItem(k)}catch(e){return 1}},set(k){try{sessionStorage.setItem(k,'1')}catch(e){}}};
/* あとから入る文字（会話や料金の答え）も、文節で折る */
const WB=/(から|まで|より|ので|して|など|ください|った|れた|きた|した|[はがをにでともへや])(?=[一-龥々ァ-ヶA-Za-z0-9「（])/g,wb=n=>{if(n.nodeType===1){if(n.closest('svg,script,style,textarea,select'))return;const w=D.createTreeWalker(n,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(wb)}else if(n.nodeType===3&&n.data.length>6&&n.data.indexOf('\u200b')<0){const v=n.data.replace(WB,'$1\u200b');if(v!==n.data)n.data=v}};new MutationObserver(M=>M.forEach(m=>m.addedNodes.forEach(wb))).observe(D.body,{childList:true,subtree:true});wb(D.body);
/* 文字の大きさ */
const bg=$$('[data-big]'),bs=()=>{const v=E.classList.contains('big');bg.forEach(b=>{b.setAttribute('aria-pressed',String(v));const s=$('span',b);if(s)s.innerHTML=v?'もとの<br>大きさ':'文字を<br>大きく'});$$('[data-fs]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.fs==='2')===v)))};bg.forEach(b=>b.onclick=()=>{E.classList.toggle('big');ls.set('nk-big',E.classList.contains('big'));bs()});if(ls.get('nk-big'))E.classList.add('big');bs();D.addEventListener('click',e=>{if(e.target.closest('[data-fs]'))setTimeout(bs)});
/* 受付時間の外では、電話のボタンに「いつからか」を出す */
const tb=$('.rl-t span'),nowt=()=>{if(!tb)return;const x=SHOT?'':E.dataset.nw||'',t=x?x+'から':'電話する';if(tb.textContent!==t)tb.textContent=t;tb.parentElement.classList.toggle('off',!!x)};D.addEventListener('nk:now',nowt);nowt();
/* メニューを開いているあいだは「閉じる」 */
const mbt=$('.mb'),mbs=mbt&&$('span',mbt);if(mbs)new MutationObserver(()=>{const o=mbt.getAttribute('aria-expanded')==='true';mbs.textContent=o?'閉じる':'メニュー';mbt.setAttribute('aria-label',o?'閉じる':'メニュー')}).observe(mbt,{attributes:true,attributeFilter:['aria-expanded']});
/* いま見ている所を、上のメニューに出す */
const nv=$$('.gn>ul>li>a[href^="#"]').map(a=>[a,$(a.getAttribute('href'))]).filter(x=>x[1]);let tk=0;const spy=()=>{tk=0;let n=null,b=-1e9;const y=innerHeight*.42;nv.forEach(([a,s])=>{const r=s.getBoundingClientRect();if(r.top<y&&r.bottom>y*.4&&r.top>b){b=r.top;n=a}});nv.forEach(([a])=>a.classList.toggle('now',a===n))};addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(spy))},{passive:true});spy();
/* 最初の画面には同じボタンがあるので、そこを過ぎてから右のボタンを出す（パソコン） */
const rl=$('#rl'),h1c=$('.hl1');if(rl){const up=()=>rl.classList.toggle('in-v',h1c?h1c.getBoundingClientRect().bottom<90:scrollY>innerHeight*.55);addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}
/* 会話 */
let box,bd,qs,cv,A=[],run=0,last;const wait=t=>new Promise(r=>setTimeout(r,RM?0:t));
const el=(c,h)=>{const e=D.createElement('div');e.className=c;e.innerHTML=h;bd.append(e);bd.scrollTop=bd.scrollHeight;return e},esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const say=async(L,id)=>{for(const x of[].concat(L).filter(Boolean)){const t=el('lc-m lc-ty','<i></i><i></i><i></i>');await wait(420+Math.min(520,x.replace(/<[^>]+>/g,'').length*9));if(id!==run)return false;t.remove();el('lc-m',x);await wait(160);if(id!==run)return false}return true};
let LB=[];const lb=i=>LB[i]||S.q[i].k,text=()=>'ホームページから相談です。\n'+S.q.map((q,i)=>A[i]?`${lb(i)}：${A[i]}`:'').filter(Boolean).join('\n');
const openLine=()=>{const id=run;if(S.line){open('https://line.me/R/ti/p/'+encodeURIComponent(S.line));return}qs.innerHTML='';el('lc-n','ここで、会社のLINEがひらきます。<br>いまは見本なので、つながっていません。');qs.className='lcq lc-en';qs.innerHTML=`<button type="button" class="re" style="grid-column:1/-1">${ic('undo')}<span>はじめにもどる</span></button>`;$('.re',qs).onclick=()=>id===run&&start()};
const opts=(L,f,now)=>{const g=Array.isArray(L[0]);qs.className='lcq'+(g?' lc-gr':'');qs.innerHTML='';L.forEach((o,i)=>{const b=D.createElement('button');b.type='button';b.style.animationDelay=i*.03+'s';b.innerHTML=(g?ic(o[1]):'')+`<span>${g?o[0]:o}</span>`;b.onclick=()=>f(g?o[0]:o);qs.append(b)});if(now&&!S.chat){const b=D.createElement('button');b.type='button';b.className='lc-now';b.innerHTML=ic('chat')+'<span>えらばずに、すぐLINEをひらく</span>';b.onclick=openLine;qs.append(b)}requestAnimationFrame(()=>bd.scrollTop=bd.scrollHeight)};
const step=async(i,id,t)=>{const q=S.q[i];if(!q)return end(id);qs.innerHTML='';if(!await say(t||(typeof q.t==='function'?q.t(A):q.t),id))return;opts(typeof q.o==='function'?q.o(A):q.o,v=>{A[i]=v;el('lc-m lc-u',esc(v));qs.innerHTML='';step(i+1,id)},i===0&&!A.length)};
const end=async id=>{if(!await say(S.end(A),id))return;at(1);const d=el('lc-m lc-u lc-d',esc(text()));await wait(200);if(id!==run)return;qs.className='lcq lc-en';qs.innerHTML=S.chat?`<button type="button" class="lc-go fo">${ic('form')}<span>この内容を、フォームで送る</span></button><a href="tel:${S.tel.replace(/-/g,'')}" style="grid-column:1/-1">${ic('tel')}<span>電話する</span></a>`:`<button type="button" class="lc-go">${ic('chat')}<span>この内容を、LINEで送る</span></button><a href="tel:${S.tel.replace(/-/g,'')}">${ic('tel')}<span>電話する</span></a><button type="button" class="fo">${ic('form')}<span>フォームで送る</span></button>`;bd.scrollTop=bd.scrollHeight;
if(!S.chat)$('.lc-go',qs).onclick=async()=>{if(S.line){open('https://line.me/R/oaMessage/'+encodeURIComponent(S.line)+'/?'+encodeURIComponent(text()));return}
d.className='lc-m lc-u lc-d lc-ok';await wait(700);if(id!==run)return;d.classList.add('lc-rd');await say(S.th||'ありがとうございます。担当の者が見て、LINEでお返事します。',id);if(id!==run)return;at(2);el('lc-n','ここから先は、会社のLINEでの会話になります。<br>いまは見本なので、送信はしていません。');qs.className='lcq lc-en';qs.innerHTML=`<button type="button" class="re" style="grid-column:1/-1">${ic('undo')}<span>もう一度ためす</span></button>`;$('.re',qs).onclick=()=>start()};
$('.fo',qs).onclick=()=>{const f=S.form?S.form(A):{},a=D.createElement('a');a.href='#irai';if(f.kind)a.dataset.kind=f.kind;a.dataset.pick=f.where||'';a.dataset.memo=f.memo||'';a.hidden=true;D.body.append(a);close();a.click();a.remove();const r=f.area&&$$('#irai [name=area]').find(x=>x.value===f.area);if(r)r.checked=true}};
const at=n=>$$('.lcs li',box).forEach((l,i)=>l.classList.toggle('on',i<=n));
const start=g=>{A=[];LB=g&&g.k||[];at(0);const id=++run;bd.innerHTML='';qs.innerHTML='';(async()=>{
/* 料金の計算や症状えらびから来たときは、選んだ内容を受けとった所から始める */
if(g&&g.A){A=g.A.slice();el('lc-m lc-u',esc(A.map((x,i)=>x?`${lb(i)}：${x}`:'').filter(Boolean).join('\n')));step(A.length,id,g.t);return}
if(await say(S.hi.slice(0,-1),id))step(0,id)})()};
const from=b=>{const k=b&&b.dataset.from,a=k&&D.getElementById(k),f=S.src&&S.src[k];return a&&f?f(a):null};
const key=e=>{if(e.key==='Escape')close()};
const show=b=>{hint(0);if(!box){box=D.createElement('div');box.className='lc';box.id='lc';box.setAttribute('role','dialog');const nm=(S.chat?'チャット':'LINE')+'で相談';box.setAttribute('aria-label',nm);box.innerHTML=`<div class="lch"><img src="${S.ic||'img/favicon.png'}" alt=""><p><b>${S.n}</b><small>${nm}</small></p><button type="button" class="r0" aria-label="はじめから">${ic('undo')}</button><button type="button" class="x0" aria-label="閉じる">${ic('x')}</button></div><ol class="lcs"><li class="on"><i>1</i>えらぶ</li><li><i>2</i>${S.chat?'フォーム':'LINE'}で送る</li><li><i>3</i>返事が届く</li></ol><div class="lcb" aria-live="polite"></div><div class="lcq"></div>`;cv=D.createElement('div');cv.className='lcv xsp';D.body.append(cv,box);bd=$('.lcb',box);qs=$('.lcq',box);$('.x0',box).onclick=close;$('.r0',box).onclick=()=>start();cv.onclick=close;S.q[0].t=S.q[0].t||S.hi[S.hi.length-1];start(from(b))}else{box.hidden=cv.hidden=false;const g=from(b);g?start(g):bd.scrollTop=bd.scrollHeight}
last=b;box.style.animation='none';void box.offsetWidth;box.style.animation='';if(innerWidth<1100)E.style.overflow='hidden';D.addEventListener('keydown',key);$('.x0',box).focus({preventScroll:true})};
function close(){if(!box||box.hidden)return;box.hidden=cv.hidden=true;E.style.overflow='';D.removeEventListener('keydown',key);last&&last.focus&&last.focus({preventScroll:true})}
D.addEventListener('click',e=>{const b=e.target.closest('[data-line]');if(!b)return;e.preventDefault();if(E.classList.contains('mo')){const m=$('.mb');m&&m.getAttribute('aria-expanded')==='true'&&m.click()}box&&!box.hidden&&!b.dataset.from?close():show(b)});
const hint=()=>{};
/* 写真を添える：小さくしてから、フォームと一緒に送る */
const fm=$('#irai'),pf=fm&&$('.phb input',fm);if(pf){fm.ph=[];const ws=$('.phs',fm),lb=$('.phb',fm),dr=()=>{$$('.pht',ws).forEach(x=>x.remove());fm.ph.forEach((u,i)=>{const t=D.createElement('div');t.className='pht';t.innerHTML=`<img src="${u}" alt="添える写真 ${i+1}"><button type="button" aria-label="この写真をはずす">${ic('x')}</button>`;$('button',t).onclick=()=>{fm.ph.splice(i,1);dr()};ws.insertBefore(t,lb)});lb.hidden=fm.ph.length>2};
const sm=f=>new Promise(r=>{const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const k=Math.min(1,1400/Math.max(m.width,m.height)),c=D.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.82))};m.onerror=()=>r(null);m.src=u});
pf.onchange=async()=>{for(const f of[...pf.files].slice(0,3-fm.ph.length)){const u=await sm(f);if(u)fm.ph.push(u)}pf.value='';dr()}}
window.SDX={show,close,start}})();
