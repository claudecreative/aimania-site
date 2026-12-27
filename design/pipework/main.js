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

// パイプワーク　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,ic,esc,seen,tpl}=NK;
/* 夜は夜の写真に。ボタンでも切りかえられる（印：#i-sun #i-moon） */
const dn=$('#dn1'),nt=v=>{E.classList.toggle('nt',v);dn.setAttribute('aria-pressed',String(v));dn.innerHTML=ic(v?'sun':'moon')+`<span>${v?'昼':'夜'}の写真にする</span>`};$('.kv .n').loading='eager';nt(E.classList.contains('nt'));dn.onclick=()=>nt(!E.classList.contains('nt'));
D.addEventListener('nk:now',e=>{const s=e.detail,h=s.m/60|0,t=`${h}:${String(s.m%60).padStart(2,'0')}`;$('#nw span').textContent=s.shut?'本日は臨時休業です':SHOT?'いま、お電話がつながります':s.st?`いま ${t}　${s.st}`:`いま ${t}　${h>=21||h<6?'夜間も受け付けています':'お電話がつながります'}`});
/* 困っている場所 → 症状と料金の目安 */
const P={toilet:['トイレ',['便器が詰まって流れない','流すとあふれてくる','水が止まらない・音がする','タンクから水が漏れる','便器と床の間から水が漏れる','タンクに水がたまらない','物を落とした','ウォシュレットに\u200bしたい','和式を洋式にしたい'],[['詰まり除去','3,300'],['トイレの水漏れ','3,300'],['タンク内部品交換','1,100']],'トイレ'],
kitchen:['台所',['蛇口の水が止まらない','蛇口から水が漏れる','シンクの下が濡れている','水が流れにくい','排水口がにおう','蛇口がぐらつく','蛇口を交換したい','食洗機をつけたい'],[['蛇口の水漏れ','1,100'],['つまり除去','3,300'],['パッキン交換','1,100']],'台所'],
wash:['洗面所',['蛇口の水が止まらない','洗面台の床が濡れる','水が流れにくい','排水口からあふれる','排水口がにおう','赤い水が出る','洗面台を交換したい'],[['蛇口の水漏れ','1,100'],['つまり除去','3,300'],['パッキン交換','1,100']],'洗面所'],
bath:['お風呂',['蛇口から水が垂れる','シャワーから水が漏れる','浴槽の水が流れにくい','ゴボゴボ音がする','排水口がにおう','排水口からあふれる'],[['蛇口の水漏れ','1,100'],['排水トラップ清掃','1,100'],['パッキン交換','1,100']],'お風呂'],
pipe:['給排水・水道管',['水道料金が急に高くなった','床が水浸しになった','床に黒いしみがある','排水が逆流する','いやなにおいがする','水道管が壊れた'],[['つまり除去','3,300'],['排水トラップ清掃','1,100'],['悪臭の調査・配管工事','']],'給排水・水道管'],
tank:['貯水槽',['水の勢いが弱くなった','水が出ない','水槽から水が漏れる','水の味や色が変わった','ポンプから音がする','長いあいだ掃除をしていない'],[['点検・修理・交換','']],'貯水槽']};
const IC={toilet:'wc',kitchen:'kit',wash:'sink',bath:'bath',pipe:'pipe',tank:'tank'},SP={toilet:[21,76],kitchen:[30,40],wash:[52,68],bath:[75,75],pipe:[55,87],tank:[28,8]},ho=$('.ho');
const pn=$('#spn'),show=(k,mv)=>{const[t,L,R,w]=P[k];ho.style.setProperty('--hx',SP[k][0]+'%');ho.style.setProperty('--hy',SP[k][1]+'%');$$('[data-s]').forEach(b=>b.setAttribute(b.role?'aria-selected':'aria-pressed',String(b.dataset.s===k)));$('h3',pn).textContent=t+'のトラブル';$('.sph img').src=`img/c_${IC[k]}.webp`;$('.ch',pn).innerHTML=L.map(x=>`<button type="button" aria-pressed="false">${x}</button>`).join('');$('.pr',pn).innerHTML=R.map(([a,b])=>`<dt>${a}</dt><dd>${b?`${b}<small>円〜</small>`:'<em>現地お見積り</em>'}</dd>`).join('');const f=$('.btn',pn);f.dataset.pick=w;f.dataset.memo='';
$$('.ch button',pn).forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));f.dataset.memo=$$('.ch [aria-pressed=true]',pn).map(x=>x.textContent).join('、')});
pn.classList.remove('in1');void pn.offsetWidth;pn.classList.add('in1');if(mv&&innerWidth<1100&&!RM)$('#spn').scrollIntoView({behavior:'smooth',block:'center'})};
$$('[data-s]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.s,b.classList.contains('ht1'))));show('toilet');if(SHOT)$$('.ch button',pn).forEach((b,i)=>(i===0||i===2)&&b.click());
/* 修理の巻 */
const R={r1:['台所蛇口の取替の巻〜','いらっしゃーい(^^♪ 最近、横に成長している今泉浩太郎です。','古いシングルレバー水栓を、新しいものに取りかえました。',"https://www.pipe-work.net/%e5%8f%b0%e6%89%80%e8%9b%87%e5%8f%a3%e3%82%b7%e3%83%b3%e3%82%b0%e3%83%ab%e3%83%ac%e3%83%90%e3%83%bc%e6%b7%b7%e5%90%88%e6%b0%b4%e6%a0%93%ef%bc%89%e5%8f%96%e6%9b%bf%e3%81%ae%e5%b7%bb%ef%bd%9e%e3%80%82/"],r2:['和式トイレから洋式トイレへの巻〜','いらっしゃ～い(^^♪ 季節感が無く年末も感じることもなく、自分の年齢だけ感じてる今泉浩太郎です。','足の悪くなった入居者さんのために、和式の便器の上に洋式をのせました。',"https://www.pipe-work.net/%e5%92%8c%e5%bc%8f%e3%83%88%e3%82%a4%e3%83%ac%e3%81%8b%e3%82%89%e6%b4%8b%e5%bc%8f%e3%83%88%e3%82%a4%e3%83%ac%e3%81%b8%e3%80%80%ef%bc%88%e7%b0%a1%e5%8d%98%e6%94%b9%e9%80%a0%ef%bc%89%e3%81%ae%e5%b7%bb/"],r3:['浴室シャワー水栓取替の巻〜','いらっしゃーいっ。最近、自分にも春?が来た、今泉浩太郎です。','水もれが止まらなくなった水栓を、温度を合わせやすいものに交換しました。',"https://www.pipe-work.net/%e6%b5%b4%e5%ae%a4%e3%80%80%e3%82%b7%e3%83%a3%e3%83%af%e6%b0%b4%e6%a0%93%e5%8f%96%e6%9b%bf%e3%81%ae%e5%b7%bb%ef%bd%9e%e3%80%82/"],r4:['車で壊した排水管を直したよの巻〜','いらっしゃ～い(^^♪お久しぶりです。','車が当たって割れた排水管を、つなぎ直しました。',"https://www.pipe-work.net/%e8%bb%8a%e3%81%a7%e5%a3%8a%e3%81%97%e3%81%9f%e6%8e%92%e6%b0%b4%e7%ae%a1%e3%82%92%e7%9b%b4%e3%81%97%e3%81%9f%e3%82%88%e3%80%80%e3%81%ae%e5%b7%bb%ef%bd%9e%e3%80%82/"]},bx=$('#bx');
const rep=k=>{const d=R[k];$('.a',bx).src=`img/${k}_a.jpg`;$('.b img',bx).src=`img/${k}_b.jpg`;$('#jt h3').textContent=d[0];$('#jt .qt span').innerHTML=esc(d[1]).replace('今泉浩太郎です。','<b class="nb">今泉浩太郎です。</b>');$('#jt .tx1').textContent=d[2];$('#jt .tl1').href=d[3];$$('#jc>li').forEach(l=>{const b=$('[data-r]',l);l.classList.toggle('on1',!!b&&b.dataset.r===k)});bx.sway()};
$('#jc').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){rep(b.dataset.r);if(innerWidth<1100)NK.toTop(bx)}});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><span>${esc(c.a)}　${esc(c.w)}</span></a></li>`;
/* お伺いする町 */
const aa=$('#aa'),area=k=>{$$('[data-a]').forEach(x=>{x.setAttribute('aria-pressed',String(x.dataset.a===k));x.classList.toggle('on1',x.dataset.a===k)});aa.innerHTML=`<b>${k}</b>へ、出張無料で伺います。夜間もお電話ください。`};$$('[data-a]').forEach(x=>{x.addEventListener('click',()=>area(x.dataset.a));x.addEventListener('keydown',e=>{if(e.key==='Enter')area(x.dataset.a)})});area('長崎市');
/* 水しぶき：配管の口から左へ飛んで、落ちる */
const cx2=(c,f)=>{const g=c.getContext('2d');let w,h,d=Math.min(2,devicePixelRatio||1),on=0,id;const sz=()=>{const r=c.getBoundingClientRect();w=r.width;h=r.height;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0)};sz();addEventListener('resize',sz);const st=f(()=>[w,h],g);const lp=t=>{if(!on)return;g.clearRect(0,0,w,h);st(t);id=requestAnimationFrame(lp)};new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!on){on=1;id=requestAnimationFrame(lp)}else if(!v){on=0;cancelAnimationFrame(id)}}).observe(c)};
if(!SHOT&&!RM){
cx2($('.drops'),(S,g)=>{const N=innerWidth<1100?26:64,P=[...Array(N)].map(()=>({l:9}));return()=>{const[w,h]=S(),sp=innerWidth<1100;for(const p of P){if(p.l>1){const a=Math.PI*(1.02+Math.random()*.42),v=h*(.008+Math.random()*.011);Object.assign(p,{x:w*(sp?.47:.675)+(Math.random()-.5)*20,y:h*(sp?.2:.47),vx:Math.cos(a)*v*1.25,vy:Math.sin(a)*v,r:1.5+Math.random()**3*(sp?5:10),l:0,s:.006+Math.random()*.008})}p.vy+=h*.00026;p.x+=p.vx;p.y+=p.vy;p.l+=p.s;const o=Math.min(1,(1-p.l)*3)*Math.min(1,p.l*12),q=Math.min(2.2,1+Math.hypot(p.vx,p.vy)*.05);g.save();g.translate(p.x,p.y);g.rotate(Math.atan2(p.vy,p.vx));g.scale(q,1);g.globalAlpha=o;const G=g.createRadialGradient(-p.r*.3,-p.r*.35,0,0,0,p.r);G.addColorStop(0,'rgba(255,255,255,.95)');G.addColorStop(.35,'rgba(190,228,250,.35)');G.addColorStop(.82,'rgba(70,150,215,.42)');G.addColorStop(1,'rgba(20,80,150,.6)');g.fillStyle=G;g.beginPath();g.arc(0,0,p.r,0,7);g.fill();g.restore()}}});
$$('.bub').forEach(c=>cx2(c,(S,g)=>{const N=innerWidth<1100?16:38,B=[...Array(N)].map(()=>({x:Math.random(),y:Math.random(),r:2+Math.random()**2.5*18,v:.25+Math.random()*.7,p:Math.random()*7}));return t=>{const[w,h]=S();for(const b of B){b.y-=b.v*(.6+b.r*.05)/h*1.6;if(b.y<-.05)b.y=1.05;const x=b.x*w+Math.sin(t*.0009+b.p)*(6+b.r),y=b.y*h;g.globalAlpha=.75;g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.7)';g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(x,y,b.r,0,7);g.fill();g.stroke();g.beginPath();g.strokeStyle='#fff';g.arc(x,y,b.r*.66,3.6,4.6);g.stroke()}}}));
}
/* 巻物は、画面に入ったら左右にひらく */
const mk=$('.maki');if(SHOT||RM)mk.classList.add('open');else if(innerWidth<1100)new IntersectionObserver(([e],o)=>{if(e.isIntersecting){mk.classList.add('open');o.disconnect()}},{rootMargin:'0px 0px 20px 0px'}).observe(mk.parentElement);else new IntersectionObserver(([e],o)=>{if(e.isIntersecting){setTimeout(()=>mk.classList.add('open'),900);o.disconnect()}},{rootMargin:'0px 0px -42% 0px'}).observe(mk);
/* 料金：スマホでは、場所ごとに切りかえる */
$$('#ptb button').forEach((b,i)=>b.onclick=()=>{$('#pt1').dataset.t=i;$$('#ptb button').forEach((x,j)=>x.setAttribute('aria-selected',j===i))});
/* 1本の水道管：約束 → 料金 → 流れ → 巻物。水は、スクロールに合わせて進み、巻物の軸まで届くと、巻物がひらく */
const uw=$('.uw'),kan=$('#kan'),pos=e=>{let x=0,y=0,n=e;while(n&&n!==uw){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{l:x,t:y,w:e.offsetWidth,h:e.offsetHeight,x:x+e.offsetWidth/2,y:y+e.offsetHeight/2,r:x+e.offsetWidth,b:y+e.offsetHeight}};
/* 巻物が開ききったときの、軸の場所を測る */
const ax=()=>{const o=mk.classList.contains('open');mk.style.transition='none';mk.classList.add('open');const u=uw.getBoundingClientRect(),sp=innerWidth<1100,r=$(sp?'.jk.l':'.jk.r').getBoundingClientRect(),e=$(sp?'.jk.r':'.jk.l').getBoundingClientRect(),c={y:r.top-u.top,x:r.left-u.left+r.width/2,y2:e.bottom-u.top,x2:e.left-u.left+e.width/2};if(!o)mk.classList.remove('open');void mk.offsetWidth;mk.style.transition='';return c};
let RN=[],LN=0,PA,FR=-1,ND=[],RN2=[],LN2=0,PB,FR2=-1;
const lay=()=>{const o=uw.getBoundingClientRect(),W=o.width;if(!W)return;const sp=innerWidth<1100,r=parseFloat(getComputedStyle(E).fontSize)/10,k=sp?r*.5:r,R=(sp?34:60)*r,Q=Math.PI*R/2,c=ax(),P=[],F=[];let d='';RN=[];LN=0;ND=[];
const run=(l,v0,v1)=>{RN.push([LN,LN+l,v0,v1]);LN+=l};
if(!sp){const L=pos($('.yk ol')),xR=L.r+70*r,xL=L.l-70*r,y1=L.t+206*r,y2=pos($('.pt1 h3 img')).y,y3=pos($('.ng ol i')).y,ex=.24;
d=`M-80 ${y1}H${xR-R}A${R} ${R} 0 0 1 ${xR} ${y1+R}V${y2-R}A${R} ${R} 0 0 1 ${xR-R} ${y2}H${xL+R}A${R} ${R} 0 0 0 ${xL} ${y2+R}V${y3-R}A${R} ${R} 0 0 0 ${xL+R} ${y3}H${c.x-R}A${R} ${R} 0 0 1 ${c.x} ${y3+R}V${c.y-38*r}`;
const H=(a,b,y)=>{const l=Math.abs(b-a);$$(y===y1?'.yk li':y===y2?'.pt1 h3 img':'.ng ol i').forEach(e=>{const q=pos(e).x;ND.push([e,LN+Math.abs(q-a)])});run(l,y,y+l*ex)},V=(y0,y9,l)=>run(l,RN[RN.length-1][3],y9);
H(-80,xR-R,y1);V(y1,y2,2*Q+y2-y1-2*R);H(xR-R,xL+R,y2);V(y2,y3,2*Q+y3-y2-2*R);H(xL+R,c.x-R,y3);V(y3,c.y,Q+c.y-38*r-y3-R);
F.push([1,xR-R,y1],[0,xR,y1+R],[0,xR,y2-R],[1,xR-R,y2],[1,xL+R,y2],[0,xL,y2+R],[0,xL,y3-R],[1,xL+R,y3],[1,c.x-R,y3],[0,c.x,y3+R])}
else{const I=$$('.yk li>img').map(pos),J=$$('.ng ol i').map(pos),x=I[0].x,out=W+60,yb=pos($('.yk')).b-26*r,yn=J[0].t-34*r,ya=I[0].y;
d=`M${x} ${ya}V${yb-R}A${R} ${R} 0 0 0 ${x+R} ${yb}H${out}V${yn}H${x+R}A${R} ${R} 0 0 0 ${x} ${yn+R}V${c.y-6*r}`;
[...I.map((q,i)=>[$$('.yk li')[i],q.y-ya])].forEach(q=>ND.push(q));run(yb-ya-R+Q,ya,yb);run(out-x-R,yb,yb+60);run(yn-yb,yb+60,yn);const L3=LN+out-x-R+Q;J.forEach((q,i)=>ND.push([$$('.ng ol i')[i],L3+q.y-yn-R]));run(out-x-R,yn,yn+50);run(Q+c.y-6*r-yn-R,yn+50,c.y);
F.push([0,x,yb-R],[1,x+R,yb],[1,x+R,yn],[0,x,yn+R])}
const f=F.map(([v,x,y])=>v?`<rect x="${x-13*k}" y="${y-27*k}" width="${26*k}" height="${54*k}" rx="${5*k}"/>`:`<rect x="${x-27*k}" y="${y-13*k}" width="${54*k}" height="${26*k}" rx="${5*k}"/>`).join('');
const s=(c,w,x='')=>`<path d="${d}" stroke="${c}" stroke-width="${w*k}" ${x}/>`;
kan.setAttribute('viewBox',`0 0 ${W} ${uw.offsetHeight}`);kan.innerHTML=`<g fill="none">${s('#03285E',44,`stroke-opacity=".22" transform="translate(0 ${15*k})"`)}${s('#5E95BE',44)}${s('#A9CDE6',37)}${s('#DCEEF9',28)}${s('#fff',9,`transform="translate(${-9*k} ${-9*k})"`)}${s('#B7D6EA',16)}<path class="w" d="${d}" stroke="#1FA2F2" stroke-width="${16*k}" stroke-linecap="round"/><path class="s" stroke="#C9EEFF" stroke-width="${7*k}"/></g><g class="kf" stroke-width="${3*k}">${f}</g>`;
PA=$('.w',kan);LN=PA.getTotalLength();FR=-1;
/* 2本め */
{const bg=pos($('.bg')),cv=pos($('.cv')),bl=pos($('.bl1')),fq=pos($('.fq')),A=pos($('.ar1')),N=getComputedStyle($('.cvk')),F2=[];let d2,e,xe,w9;RN2=[];LN2=0;const run2=(l,a,b)=>{RN2.push([LN2,LN2+l,a,b]);LN2+=l};
if(!sp){const x=c.x2,y=c.y2+30*r;xe=W-769*r;e=cv.t-96*r;w9=108*r;const R3=44*r,yh=Math.max(bl.b+36*r,Math.min(bl.b+(e-bl.b)*.5,e-R3-6*r));d2=`M${x} ${y}V${yh-R}A${R} ${R} 0 0 0 ${x+R} ${yh}H${xe-R3}A${R3} ${R3} 0 0 1 ${xe} ${yh+R3}V${e+20*r}`;run2(yh-R-y+Q,y,yh);run2(xe-x-R-R3,yh,yh+(xe-x)*.12);run2(Q*R3/R+Math.max(0,e+20*r-yh-R3),yh+(xe-x)*.12,e+60*r+(xe-x)*.12);F2.push([0,x,yh-R],[1,x+R,yh],[1,xe-R3,yh],[0,x,y+44*r],[0,x,(A.t+A.b)/2],[0,x,(pos($('.kr')).b+fq.t)/2],[0,x,fq.t+200*r])}
else{xe=153/390*W;const y=c.y2-2*r;e=cv.t-62*r;w9=66/390*W;const yh=(bl.b+cv.t-30*r)/2-6*r;d2=`M${xe} ${y}V${A.t-8.500*r}M-40 ${yh}H${xe-R}A${R} ${R} 0 0 1 ${xe} ${yh+R}V${e+16*r}`;run2(A.t-8.500*r-y,y,A.t);run2(xe-R+40,yh,yh+40);run2(Q+Math.max(0,e+16*r-yh-R),yh+40,yh+120);F2.push([0,xe,y+8*r],[1,xe-R,yh],[0,xe,yh+R])}
const f2=F2.map(([v,x,y])=>v?`<rect x="${x-13*k}" y="${y-27*k}" width="${26*k}" height="${54*k}" rx="${5*k}"/>`:`<rect x="${x-27*k}" y="${y-13*k}" width="${54*k}" height="${26*k}" rx="${5*k}"/>`).join(''),s2=(c,w,x='')=>`<path d="${d2}" stroke="${c}" stroke-width="${w*k}" ${x}/>`,u=w9/108,g=(x,y,w,h,q='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" ${q}/>`;
/* 細い管を、写真の太い管につなぐ金具 */
const kg=`<defs><linearGradient id="kgn" x1="0" x2="1"><stop offset="0" stop-color="#0B1118"/><stop offset=".1" stop-color="#39444F"/><stop offset=".24" stop-color="#AEBAC4"/><stop offset=".33" stop-color="#EEF3F6"/><stop offset=".44" stop-color="#8A97A3"/><stop offset=".7" stop-color="#3A444F"/><stop offset=".9" stop-color="#5B6773"/><stop offset="1" stop-color="#0B1118"/></linearGradient><linearGradient id="kdp" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${bg.t}" y2="${cv.t}"><stop offset="0" stop-color="#0A57A4" stop-opacity="0"/><stop offset=".25" stop-color="#0A4C93" stop-opacity=".3"/><stop offset="1" stop-color="#04234F" stop-opacity=".62"/></linearGradient><linearGradient id="kfd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#04234F" stop-opacity="0"/><stop offset="1" stop-color="#04234F"/></linearGradient></defs>`,
kz=`<g class="kz7"><g fill="url(#kgn)">${g(xe-36*u,e,72*u,24*u,`rx="${5*u}"`)}<path d="M${xe-32*u} ${e+24*u}H${xe+32*u}L${xe+58*u} ${e+58*u}H${xe-58*u}Z"/>${g(xe-68*u,e+58*u,136*u,42*u,`rx="${7*u}"`)}</g><path d="M${xe-24*u} ${e+60*u}V${e+98*u}M${xe+26*u} ${e+60*u}V${e+98*u}" stroke="#0B1118" stroke-opacity=".5" stroke-width="${3*u}"/><path d="M${xe-64*u} ${e+61*u}H${xe+64*u}" stroke="#fff" stroke-opacity=".5" stroke-width="${2.5*u}"/></g>`;
kan.insertAdjacentHTML('beforeend',`${kg}<g class="k2"><g fill="none">${s2('#03285E',44,`stroke-opacity=".22" transform="translate(0 ${15*k})"`)}${s2('#5E95BE',44)}${s2('#A9CDE6',37)}${s2('#DCEEF9',28)}<path d="${d2.replace(/^M(\S+) (\S+)V/,(m,x,y)=>`M${x} ${+y+(sp?20:9)*k}V`).replace(/V(\S+)M/,(m,y)=>`V${+y+9*k-(sp?6*r:0)}M`)}" stroke="#fff" stroke-width="${9*k}" transform="translate(${-9*k} ${-9*k})"/>${s2('#B7D6EA',16)}<path class="w2" d="${d2}" stroke="#1FA2F2" stroke-width="${16*k}"/></g><g class="kf" stroke-width="${3*k}">${f2}</g><path d="${d2}" fill="none" stroke="url(#kdp)" stroke-width="${54*k}"/><rect class="kf7" x="${xe-24*k}" y="${e-34*u}" width="${48*k}" height="${56*u}" fill="url(#kfd)"/></g>${kz}`);PB=$('.w2',kan);LN2=PB.getTotalLength();FR2=-1}
{const tp=$('.tkp');if(tp){tp.style.left=c.x2+'px';tp.t0=pos($('.twn')).t}}
flow()};
/* 画面の下から28%の高さまで、水が来ている */
const flow=()=>{if(!PA)return;const u=uw.getBoundingClientRect(),v=innerHeight,Y=v*.72-u.top;let l=0;
{const tp=$('.tkp');if(tp)tp.style.setProperty('--wh',SHOT||RM?'100%':Math.max(0,Y-(tp.t0||0))+'px')}
if(PB){let m=0;if(SHOT||RM)m=LN2;else for(const[a,b,p,q]of RN2){if(Y>=q)m=b;else{if(Y>p)m=a+(b-a)*(Y-p)/(q-p);break}}if(Math.abs(m-FR2)>=1){FR2=m;PB.setAttribute('stroke-dasharray',`${m} ${LN2+99}`)}}
if(SHOT||RM)l=LN;else for(const[a,b,p,q]of RN){if(Y>=q)l=b;else{if(Y>p)l=a+(b-a)*(Y-p)/(q-p);break}}
if(Math.abs(l-FR)<1)return;const up=l>FR;FR=l;PA.setAttribute('stroke-dasharray',`${l} ${LN+99}`);ND.forEach(([e,x])=>e.classList.toggle('wet',l>=x-4));if(l>=LN-6)mk.classList.add('open');
/* 光の粒は、画面の中だけに描く */
const s=$('.s',kan);let p='',k0=0;for(let t=0;t<=l;t+=26){const q=PA.getPointAtLength(t);if(q.y>-u.top-60&&q.y<-u.top+v+60){if(!p)k0=t;p+=(p?'L':'M')+q.x.toFixed(1)+' '+q.y.toFixed(1)}else if(p)break}s.setAttribute('d',p);s.style.setProperty('--k',k0%240)};
let qf=0;if(uw&&kan){{const o=()=>kan.classList.toggle('op2',mk.classList.contains('open'));new MutationObserver(o).observe(mk,{attributes:true,attributeFilter:['class']});o()}lay();addEventListener('load',lay);D.addEventListener('nk:data',()=>setTimeout(lay,60));let tw=0;new ResizeObserver(()=>{clearTimeout(tw);tw=setTimeout(lay,80)}).observe(uw);if(SHOT||RM)mk.classList.add('open');else addEventListener('scroll',()=>{if(!qf)qf=requestAnimationFrame(()=>{qf=0;flow()})},{passive:true})}
/* さいごの写真：ふき出していた水が止まって、しずかになる */
{const cv=$('#soudan'),b=$('#tmb'),im=$('.cvi:not(.cvk)',cv);let dn=0;const st=()=>{if(dn)return;dn=1;cv.classList.add('tom');kan.classList.add('tom')};
/* 押すと、スパナがまわって水が止まる。押さない人には、少し待ってから自動で止める */
const pl=()=>{if(innerWidth<1100){const q=$('.cx p',cv).getBoundingClientRect(),z=cv.getBoundingClientRect();b.style.left=innerWidth-10-b.offsetWidth/2+'px';b.style.top=q.bottom-z.top-8+'px';return}const r=parseFloat(getComputedStyle(E).fontSize)/10;b.style.left=(cv.offsetWidth-430*r)+'px';b.style.top=150*r+'px'};
if(SHOT||RM)st();else{pl();addEventListener('resize',pl);b.onclick=()=>{cv.classList.add('maw');setTimeout(st,420)};new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();pl();b.classList.add('on');setTimeout(st,8000)}},{threshold:.35}).observe(cv)}}
/* 巻物が見えているあいだは、固定ボタンをよける */
if(!SHOT&&innerWidth>=1100){const S=new Set,o=new IntersectionObserver(L=>{L.forEach(e=>e.isIntersecting?S.add(e.target):S.delete(e.target));E.classList.toggle('mkin',S.size>0)},{rootMargin:'-30% 0px -30% 0px'});o.observe(mk);o.observe($('.ng'))}
})();

/* スマホの下の案内：見出しを押すと、中のページが開く */
document.querySelectorAll('.f2>div>b').forEach(b=>{const u=b.nextElementSibling;if(!u||innerWidth>1099)return;b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-expanded','false');const f=()=>b.setAttribute('aria-expanded',String(b.classList.toggle('op')));b.onclick=f;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});

window.SD=(()=>{const Y=(a,b)=>`<dt>${a}</dt><dd>${b}<small>円〜</small></dd>`,PR={'トイレ':[['詰まり除去','3,300'],['トイレの水漏れ','3,300'],['タンク内部品交換','1,100']],'台所':[['蛇口の水漏れ','1,100'],['つまり除去','3,300'],['パッキン交換','1,100']],'洗面所':[['蛇口の水漏れ','1,100'],['つまり除去','3,300'],['パッキン交換','1,100']],'お風呂':[['蛇口の水漏れ','1,100'],['排水トラップ清掃','1,100'],['パッキン交換','1,100']],'給排水・水道管':[['つまり除去','3,300'],['排水トラップ清掃','1,100']]},
SY={'トイレ':['詰まって流れない','水が止まらない','床に水が漏れる','タンクに水がたまらない','新しくしたい'],'台所':['蛇口の水が止まらない','シンクの下が濡れている','水が流れにくい','においがする','蛇口を交換したい'],'洗面所':['蛇口の水が止まらない','床が濡れる','水が流れにくい','赤い水が出る','洗面台を交換したい'],'お風呂':['蛇口から水が垂れる','シャワーから漏れる','水が流れにくい','においがする'],'給排水・水道管':['水道料金が急に高くなった','床が水浸しになった','排水が逆流する','水道管が壊れた'],'まだ分からない':['水がもれている','水が流れない','音やにおいがする','一度見てほしい'],'貯水槽':['水の勢いが弱い','水槽から漏れる','ポンプから音がする','掃除をしたい']};
return{n:'パイプワーク',line:'',tel:'0120-095-119',hi:['こんにちは。パイプワークです。','どこでお困りですか？'],q:[{k:'場所',o:[['トイレ','wc'],['台所','kit'],['洗面所','sink'],['お風呂','bath'],['給排水・水道管','pipe'],['貯水槽','tank'],['まだ分からない','q']]},
{k:'様子',t:a=>`${a[0]}ですね。どんな様子ですか？`,o:a=>SY[a[0]]},
{k:'お住まい',t:a=>[PR[a[0]]&&!/したい/.test(a[1])?`<p class="lc-h">料金の目安（税込）</p><dl>${PR[a[0]].map(x=>Y(...x)).join('')}</dl><p>作業の前に、正確なお見積りを必ずお見せします。</p>`:'こちらは、現地を見てからのお見積りになります。お見積りも、出張も無料です。','お住まいは、どちらですか？'],o:['長崎市','長与町','時津町','諫早市','大村市','そのほか']}],
end:a=>[a[2]==='そのほか'?'伺えるかどうか、お調べします。':`${a[2]}へは、出張無料で伺います。夜でも、日曜でも大丈夫です。`,'写真があると、もっと早く分かります。LINEがひらいたら、<b>写真も送ってください。</b>'],
th:'ありがとうございます。写真を見て、すぐにお返事します。お急ぎのときは、お電話がいちばん早いです。',src:{spb:a=>a.dataset.memo?{A:[a.dataset.pick,a.dataset.memo]}:a.dataset.pick&&SY[a.dataset.pick]?null:null},form:a=>({where:a[0],memo:a[1],area:a[2]})}})();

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
