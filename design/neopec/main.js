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

// 有限会社ネオペック　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,ic,esc,seen,tpl}=NK;
/* ひとつの窓に、3つの仕事。言葉か写真を押すと、その仕事が大きく開く */
const fv=$('#fv'),W=$$('#win button');let cur=-1,tm,hold=0;const verbs=()=>$$('h1 span',fv),set=k=>{if(hold)return;cur=k;fv.dataset.v=k;W.forEach((b,i)=>b.classList.toggle('on',i===k));verbs().forEach((s,i)=>s.classList.toggle('on',i===k))};
W.forEach((b,i)=>{b.onclick=()=>{const l=$$('.jg li')[i];if(innerWidth<1100)NK.toTop(l);else NK.toTop($('h3',l),160);if(l&&!RM){l.classList.remove('pk');void l.offsetWidth;setTimeout(()=>l.classList.add('pk'),500)}};b.onmouseenter=()=>set(i)});fv.addEventListener('mouseover',e=>{const s=e.target.closest('h1 span'),i=s?verbs().indexOf(s):-1;if(i>=0&&i<3)set(i)});fv.addEventListener('mouseleave',()=>{delete fv.dataset.v;[...W,...verbs()].forEach(x=>x.classList.remove('on'))});fv.addEventListener('mouseover',e=>{if(e.target.closest('.obi,.fvb')){delete fv.dataset.v;[...W,...verbs()].forEach(x=>x.classList.remove('on'))}});
/* 分かれ目を動かすと、同じ家が、壊す・直す・塗るに変わる */
{const T=$('#tsu'),V=[0,0],SP=innerWidth<700,LM=SP?[[-20,34],[-43,24]]:[[-10,10],[-14,7]],GP=SP?-23:-3,B=T?$$('button',T):[],put=()=>{fv.style.setProperty('--p',V[0].toFixed(2));fv.style.setProperty('--q',V[1].toFixed(2));B.forEach((b,i)=>b.setAttribute('aria-valuenow',Math.round(V[i])));const d=[V[0],V[1]-V[0],-V[1]],m=Math.max(...d);if(m>(SP?6:3))fv.dataset.w=d.indexOf(m);else delete fv.dataset.w},to=(i,v)=>{v=Math.max(LM[i][0],Math.min(LM[i][1],v));V[i]=v;if(V[1]-V[0]<GP){if(i)V[1]=V[0]+GP;else V[0]=V[1]-GP}put()};let used=0;
if(SP)B.forEach((b,i)=>{b.setAttribute('aria-valuemin',LM[i][0]);b.setAttribute('aria-valuemax',LM[i][1])});if(T)$$('.nfd',T).forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();W[i].click()}));
const first=()=>{if(used)return;used=1;fv.classList.remove('hint');T.classList.add('mv')};
B.forEach((b,i)=>{b.addEventListener('mouseenter',()=>{delete fv.dataset.v;[...W,...verbs()].forEach(x=>x.classList.remove('on'))});b.addEventListener('pointerdown',e=>{first();hold=1;b.setPointerCapture(e.pointerId);b.classList.add('ug');const x0=e.clientX,v0=V[i];const mv=e=>to(i,v0+(e.clientX-x0)/innerWidth*100),up=()=>{hold=0;b.classList.remove('ug');b.removeEventListener('pointermove',mv)};b.addEventListener('pointermove',mv);b.addEventListener('pointerup',up,{once:true});b.addEventListener('pointercancel',up,{once:true});e.preventDefault()});b.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){first();to(i,V[i]+d);e.preventDefault()}})});
if(T&&!SHOT&&!RM&&!PV&&(SP||innerWidth>=1100))setTimeout(()=>{if(used||scrollY>200)return;fv.classList.add('hint');V[0]=SP?17:8;V[1]=SP?6:1;put();setTimeout(()=>{if(used)return;V[0]=SP?-6:-3;V[1]=SP?-24:-10;put();setTimeout(()=>{if(used)return;V[0]=V[1]=0;put();setTimeout(()=>fv.classList.remove('hint'),950)},950)},950)},2600)}
/* 数字は、見えたところで数え上がる */
if(!SHOT&&!RM&&!PV)(()=>{const o=new IntersectionObserver((es)=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);const el=e.target,t=el.textContent,n=parseFloat(t.replace(/,/g,'')),d=(t.split('.')[1]||'').length,s=performance.now();const f=x=>{const k=Math.min(1,(x-s)/1100),v=n*(1-Math.pow(1-k,3));el.textContent=k<1?v.toLocaleString('ja-JP',{minimumFractionDigits:d,maximumFractionDigits:d}):t;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});$$('.su dd b').forEach(b=>o.observe(b))})();
/* 施工事例 */
const R={a3:['大手町　塗装色：赤','ベージュの家が、赤茶色に。','外壁はレンガのような模様なので、\u200bこの色がよく似合います。\u200b同じ建物とは思えないくらい、\u200b印象が変わりました。','w_2093',3],kai:['三京町　解体工事','奥の建物を残して、解体。','一番気を使ったのは、\u200b残す建物の近くです。\u200b少しでも気になったら、\u200b一度止めて確認しました。','w_1968',1],niji:['虹が丘町　外階段とバルコニー','線の跡が消えて、タイル調に。','階段の入口の壁や柱も、\u200b同じグレー系で\u200bそろえました。\u200b下から上まで\u200b色がつながると、\u200bまとまりが出ます。','w_2077',2],toki:['時津町　塗装色：青緑','淡いグレーの家が、青緑に。','白い塀や門扉との\u200b色の違いも\u200bはっきりして、\u200b青緑の外壁が\u200bいっそう映える\u200b仕上がりです。','w_2066',3]},bx=$('#bx');
const rep=k=>{const d=R[k],w=bx.closest('.jw');$('.tan2').src=`img/zo${d[4]}.webp`;$('.a',bx).src=`img/${k}_a.jpg`;$('.b img',bx).src=`img/${k}_b.jpg`;$('#jt .jp').textContent=d[0];$('#jt h3').textContent=d[1];$('#jt .jv').innerHTML=`<b>職人の声</b>${d[2]}`;$('#jt .tl1').href='https://neopec-toso.com/works/'+d[3]+'/';$$('#jc>li').forEach(l=>{const b=$('[data-r]',l);l.classList.toggle('on1',!!b&&b.dataset.r===k)});w.classList.add('two');w.dataset.k=k};rep('a3');
$('#jc').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;rep(b.dataset.r,1);if(innerWidth<1100)NK.toTop(bx);else if(bx.getBoundingClientRect().bottom>innerHeight+20)NK.toTop($('#jc'),84)});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><span>${esc(c.a)} ${esc(c.name)}<small>${esc(c.w)}</small></span></a></li>`;
tpl.post=p=>`<li class="${p.url?'':'np'}"${p.url?'':` data-i="${p.i}"`}><a href="${p.url?esc(p.url):'#blog'}"><img src="${esc(p.img||'img/p1.jpg')}" alt=""><time>${esc(p.date)}</time><h3>${esc(p.title)}</h3></a></li>`;
/* 相談のえらび方：壊す・直す・塗るの、担当の象ごとに並べる */
{const o=$('.fm .op');if(o){o.classList.add('tn3');const L=$$('label',o);[[0,1,'壊す'],[2,2,'直す'],[5,3,'塗る']].forEach(([i,z,t])=>L[i].insertAdjacentHTML('beforebegin',`<i class="zt z${z}" aria-hidden="true"><img src="img/zo${z}.webp" width="360" height="340" loading="lazy" alt=""><b>${t}</b></i>`))}}
/* 重機が「5」を持ってきて、置く。押すと、もう一度 */
(()=>{const jk=$('#jk'),go=$('#go');if(!jk)return;const arm=$('.jka',jk),cl=$('.jc1',jk),cr=$('.jc2',jk),inn=jk.parentElement;let busy=0;
/* 爪の先が、いつも「5」の上にくる */
const fit=()=>{if(busy)return;const g=go.getBoundingClientRect(),b=inn.getBoundingClientRect(),j=jk.offsetWidth/1300;jk.style.left=g.left+g.width/2-b.left-157*j+'px';jk.style.top=g.top+g.height*.150-b.top-552*j+'px'};fit();addEventListener('resize',fit);D.fonts&&D.fonts.ready.then(fit);if(SHOT||RM||PV)return;
const piv=()=>{const a=arm.getBoundingClientRect(),g=go.getBoundingClientRect(),k=a.width/1300;go.style.transformOrigin=`${a.right-430*k-g.left}px ${a.top+800*k-g.top}px`};
const dust=()=>{const g=go.getBoundingClientRect(),b=inn.getBoundingClientRect(),w=g.width;for(let i=0;i<9;i++){const d=D.createElement('i');d.className='ds';const z=w*(.1+Math.random()*.16),sx=i%2?1:-1;d.style.cssText=`width:${z}px;height:${z}px;left:${g.left-b.left+w*.5-z/2}px;top:${g.bottom-b.top-z*.9-g.height*.12}px`;inn.append(d);d.animate([{opacity:.85,transform:'translate(0,0) scale(.4)'},{opacity:0,transform:`translate(${sx*w*(.45+Math.random()*.5)}px,${-w*.22*Math.random()}px) scale(1.7)`}],{duration:620+Math.random()*320,easing:'cubic-bezier(.1,.7,.3,1)'}).onfinish=()=>d.remove()}};
const run=()=>{if(busy)return;busy=1;piv();const K=[{transform:'rotate(-17deg)',easing:'cubic-bezier(.5,0,.6,1)'},{transform:'rotate(-15deg)',offset:.12,easing:'cubic-bezier(.45,0,.75,.9)'},{transform:'rotate(.7deg)',offset:.74,easing:'ease-out'},{transform:'rotate(-.6deg)',offset:.86},{transform:'rotate(0)'}],o={duration:1900,fill:'backwards'};
arm.animate(K,o);go.animate(K.map(x=>({...x,transform:x.transform.replace(/rotate\((-?)([\d.]+)/,(m,a,b)=>'rotate('+(a?'':'-')+b)})),o);setTimeout(()=>{dust();const c={duration:900,easing:'cubic-bezier(.3,.7,.3,1)',delay:260};cl.animate([{transform:'none'},{transform:'rotate(13deg)',offset:.35},{transform:'rotate(13deg)',offset:.6},{transform:'none'}],c);cr.animate([{transform:'none'},{transform:'rotate(-10deg)',offset:.35},{transform:'rotate(-10deg)',offset:.6},{transform:'none'}],c)},1390);setTimeout(()=>busy=0,2700)};
jk.style.pointerEvents='auto';jk.onclick=run;seen(jk,run,.55)})();
/* 象が、階段をのぼっていく */
(()=>{const z=$('.zo5'),ol=$('.ng ol');if(!z||SHOT||RM||PV||innerWidth<1100)return;seen(ol,()=>{const T=[...ol.children].map(l=>{const m=new DOMMatrix(getComputedStyle(l).transform),r=l.getBoundingClientRect();return{l:r.left-m.e,t:r.top-m.f}}),r=z.getBoundingClientRect(),zp=new DOMMatrix(getComputedStyle(z.parentElement).transform),bx=r.left-zp.e+r.width/2,by=r.bottom-zp.f,s=.4,w=r.width*s/2,K=[],A='cubic-bezier(.2,.8,.5,1)',B='cubic-bezier(.5,0,.8,.4)';
const at=i=>[T[i].l+8+w-bx,T[i].t-by+r.height*.012];for(let i=0;i<5;i++){const[x,y]=at(i),f=`scale(${-s},${s})`;K.push({transform:`translate(${x}px,${y}px) ${f}`,easing:'linear'},{transform:`translate(${x}px,${y}px) ${f}`,easing:A});if(i<4){const[x2,y2]=at(i+1);K.push({transform:`translate(${(x+x2)/2}px,${Math.min(y,y2)-r.height*.13}px) ${f}`,easing:B})}}
K.push({transform:`translate(${at(4)[0]*.45}px,${at(4)[1]-r.height*.13}px) scale(${-s},${s})`,easing:B},{transform:`scale(${-s},${s})`,easing:'linear'},{transform:`scale(${-s},${s})`,easing:'cubic-bezier(.2,1.5,.5,1)'},{transform:'scale(-1,1)',easing:'ease-in-out'},{transform:'none'});z.style.transformOrigin='50% 100%';z.style.zIndex=4;z.animate(K,{duration:4100,delay:650,fill:'backwards'})},.4)})();
})();

window.SD=(()=>{const N=k=>{const e=document.querySelector(`[data-n=${k}]`);return e?e.textContent.trim():''},Y=(a,b)=>`<dt>${a}</dt><dd>${b}<small>万円〜</small></dd>`,K={'木造住宅':'k1','鉄骨住宅':'k2','コンクリート住宅':'k3'};
const pr=a=>{const w=a[0],s=a[1];if(w==='解体工事'){const l=K[s]?[[s,N(K[s])]]:[['木造住宅',N('k1')],['鉄骨住宅',N('k2')],['コンクリート住宅',N('k3')]];return`<p class="lc-h">解体の目安（30坪）</p><dl>${l.map(x=>Y(...x)).join('')}</dl><p>廃材・ゴミの撤去費、外構の処分費、足場代は含みません。</p>`}
const W={'キッチン':[['キッチン',N('m1')],['4点セット','141.7']],'お風呂':[['お風呂','64.8'],['4点セット','141.7']],'トイレ':[['トイレ','9.8'],['4点セット','141.7']],'外壁塗装':[['外壁塗装',N('t1')],['外壁・屋根のパック','65.6']],'屋根・雨漏り':[['屋根塗装','19.8'],['外壁・屋根のパック','65.6']]}[w];return W?`<p class="lc-h">費用の目安</p><dl>${W.map(x=>Y(...x)).join('')}</dl><p>一般的な戸建ての、工事費込みの目安です。</p>`:'壊す、直す、貸す、売る。決める前に、費用を並べて比べましょう。'};
return{n:'ネオペック',line:'',tel:'0120-413-863',hi:['こんにちは。ネオペックです。','どんなご相談ですか？'],q:[{k:'ご相談',o:[['解体工事','dig'],['空き家・実家','house'],['キッチン','kit'],['お風呂','bath'],['トイレ','wc'],['外壁塗装','roll'],['屋根・雨漏り','drop'],['まだ分からない','q']]},
{k:'くわしく',t:a=>a[0]==='解体工事'?'建物は、どれに近いですか？':a[0]==='空き家・実家'?'いま、いちばん気になることは何ですか？':'どんな様子ですか？',o:a=>({'解体工事':['木造住宅','鉄骨住宅','コンクリート住宅','まだ分からない'],'まだ分からない':['何から始めるか知りたい','費用を知りたい','家を一度見てほしい'],'空き家・実家':['壊すか、直すか迷っている','台風や梅雨が心配','補助金を使いたい','売るか、貸すか迷っている'],'外壁塗装':['色あせてきた','ひびがある','見積りを比べたい'],'屋根・雨漏り':['雨漏りがする','瓦がずれている','色あせてきた']}[a[0]]||['古くなった','水もれがある','使いにくい','水廻りをまとめて直したい'])},
{k:'現場',t:a=>[pr(a),'現場は、どちらですか？'],o:['長崎市','時津町・長与町','諫早市','大村市','西海市','そのほか']}],
end:()=>['現場を見て、正確なお見積りをお出しします。診断も、お見積りも<b>無料</b>です。','建物の写真があると、話が早く進みます。LINEがひらいたら、<b>写真も送ってください。</b>'],
form:a=>({where:a[0]==='お風呂'?'お風呂・洗面':a[0],memo:a[1],area:a[2]})}})();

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
