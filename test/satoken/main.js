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
const day=t=>{const k=t.toISOString().slice(2,10).replace(/-/g,'');return H.all?[0,1440]:(DT.off||[]).includes(k)?null:(DT.open||[]).includes(k)?H.o||[540,1020]:(H.h&&HOL.includes(k))||(H.off||[]).includes(k)?null:H.w[t.getUTCDay()]};
const state=()=>{const t=new Date(Date.now()+324e5),m=t.getUTCHours()*60+t.getUTCMinutes(),d=day(t),on=SHOT||(!DT.shut&&!!d&&m>=d[0]&&m<d[1]);let nx='';
if(!on)for(let i=0;i<14;i++){const u=new Date(t.getTime()+i*864e5),x=day(u);if(!x||(!i&&(DT.shut||m>=x[1])))continue;nx=(i?i===1?'明日':`${u.getUTCMonth()+1}/${u.getUTCDate()}（${'日月火水木金土'[u.getUTCDay()]}）`:'今日')+`${x[0]/60|0}:${String(x[0]%60).padStart(2,'0')}`;break}return{on,nx,m,t,shut:!!DT.shut,today:!!d}};
/* いまの状況：更新画面で押すと出る。3時間で自動で消える */
const st=()=>DT.st&&Date.now()-DT.st.at<108e5?DT.st.t:'';
const now=()=>{const s=state();s.st=s.on?st():'';$$('[data-now]').forEach(e=>{e.classList.toggle('on',s.on);const x=e.lastElementChild||e;x.textContent=s.on?s.st?`いま、${s.st}`:e.dataset.on||'ただいま電話受付中':(DT.shut?'本日は臨時休業です。':e.dataset.off||'いまは受付時間外です。')+(s.nx?`次は${s.nx}から`:'')});E.classList.toggle('closed',!s.on);D.dispatchEvent(new CustomEvent('nk:now',{detail:s}))};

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
const go=(n,f)=>{step=n;FS.forEach((x,i)=>{x.classList.toggle('on',i===n);x.disabled=i!==n});bar.style.width=(n+1)/FS.length*100+'%';dn.hidden=true;er.hidden=true;$('.ft',fm).hidden=false;if(f){const e=$('input,select',FS[n]);e&&e.focus({preventScroll:true})}};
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
pick=(w,memo,area)=>{if(w&&w.length)$$('[name=where]',fm).forEach(x=>{x.checked=w.includes(x.value)});if(memo!=null)fm.elements.memo.value=memo;if(area)$$('[name=area]',fm).forEach(x=>{x.checked=x.value===area})};
goForm=()=>{const n=$$('[name=where]:checked',fm).length?1:0;go(n);fm.scrollIntoView({behavior:RM?'auto':'smooth',block:innerWidth<1100?'start':'center'});setTimeout(()=>{const i=$('input',FS[n]);i&&i.focus({preventScroll:true})},700)};
/* 依頼ボタン：data-pick（選んでおく項目）と data-memo（ひとこと）を、フォームに入れておく */
D.addEventListener('click',e=>{const a=e.target.closest('a[href="#irai"]');if(!a)return;e.preventDefault();if(a.dataset.kind){const r=$$('[name=kind]',fm).find(x=>x.value===a.dataset.kind);if(r)r.checked=true}if(a.dataset.pick||a.dataset.memo)pick((a.dataset.pick||'').split(',').filter(Boolean),a.dataset.memo);goForm()});go(0)}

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
return{D,E,B,$,$$,day,HOL,H,now,SHOT,RM,PV,store,ic,esc,seen,tab,tpl,state,pick,goForm,compare,get data(){return DT}}})();

// リフォームショップサトケン。　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,ic,esc,seen,tpl,day}=NK;
/* やりたいことメモ：押したものを貼って、参考価格を足す */
const me=$('#me'),B=$$('[data-m]'),L=[],num=s=>parseFloat(String(s).replace(/[^\d.]/g,''))||0,val=b=>b.dataset.v?+b.dataset.v:num($('i',b).textContent),f1=v=>(Math.round(v*10)/10).toLocaleString('ja-JP');
let pv=0,id=0;const memo=()=>{$('#mel').innerHTML=L.length?L.map((b,i)=>`<li class="${b.nw?'nw':''}" style="--r:${[-2.2,1.6,-1.2,2.4,-1.8,1.2,-.8,1.4][i%8]}deg">${b.dataset.m}<button type="button" data-x="${i}" aria-label="${b.dataset.m}をはがす">${ic('x')}</button></li>`).join(''):'<li class="em">左の写真を押すと、ここに貼られます</li>';L.forEach(b=>b.nw=0);
const s=L.reduce((a,b)=>a+val(b),0),el=$('#mes'),t0=performance.now(),n=++id,from=pv;pv=s;const f=x=>{if(n!==id)return;const p=RM?1:Math.min(1,(x-t0)/450);el.textContent=f1(from+(s-from)*(1-(1-p)**3));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f);if(RM)el.textContent=f1(s);
B.forEach(b=>b.setAttribute('aria-pressed',String(L.includes(b))));me.classList.toggle('has',!!L.length);const a=$('#meb');a.dataset.pick=[...new Set(L.map(b=>b.dataset.w))].join(',');a.dataset.memo=L.length?L.map(b=>b.dataset.m).join('、')+`（参考価格 約${f1(s)}万円〜）`:''};
const tog=b=>{const i=L.indexOf(b);if(i<0){b.nw=1;L.push(b)}else L.splice(i,1);memo()};B.forEach(b=>b.onclick=()=>tog(b));$('#mel').onclick=e=>{const x=e.target.closest('[data-x]');if(x){L.splice(+x.dataset.x,1);memo()}};if(SHOT)L.push(B[0],B[1],B[2]);memo();
/* 営業日カレンダー：定休日・祝日・年末年始を自動で。押した日が予約フォームに入る */
const P2=x=>String(x).padStart(2,'0'),W='日月火水木金土',cal=()=>{const n=new Date(Date.now()+324e5),Y=n.getUTCFullYear(),M=n.getUTCMonth(),T=n.getUTCDate();$('#calm').innerHTML=[0,1].map(i=>{const a=new Date(Date.UTC(Y,M+i,1)),y=a.getUTCFullYear(),m=a.getUTCMonth(),N=new Date(Date.UTC(y,m+1,0)).getUTCDate();let h=`<div><h4><b>${m+1}</b>月</h4><div class="cg">`+[...W].map(x=>`<i>${x}</i>`).join('')+'<s></s>'.repeat(a.getUTCDay());for(let q=1;q<=N;q++){const d=new Date(Date.UTC(y,m,q)),o=!!day(d),old=!i&&q<T;h+=`<button type="button" class="${o?'':'c'}${!i&&q===T?' td':''}"${!o||old?' disabled':''} data-q="${m+1}月${q}日（${W[d.getUTCDay()]}）" aria-label="${m+1}月${q}日 ${o?'営業':'お休み'}">${q}</button>`}return h+'</div></div>'}).join('')};
cal();D.addEventListener('nk:data',()=>{cal();memo()});$('#calm').onclick=e=>{const b=e.target.closest('[data-q]');if(!b||b.disabled)return;NK.pick(null,`${b.dataset.q}に行きたいです。${$('#meb').dataset.memo||''}`);const r=$('[name=kind]');if(r)r.checked=true;NK.goForm()};
/* 店内の写真：つまんで横に動かす */
const sw=$('#sw');let dg=null;sw.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){dg={x:e.clientX,l:sw.scrollLeft};sw.classList.add('dg')}});addEventListener('pointermove',e=>{if(dg)sw.scrollLeft=dg.l-(e.clientX-dg.x)});addEventListener('pointerup',()=>{dg=null;sw.classList.remove('dg')});
/* 施工事例 */
const R={k:['新しいキッチンと使い慣れた設備の融合',[['費用','96万円程度'],['工期','4日間'],['築年数','30年']],'レンジフードとコンロは、まだ新しかったのでそのまま。替える所だけ替えて、費用を抑えました。','/gallery/'],b:['快適なお風呂空間へ',[['費用','112万円程度'],['工期','7日間'],['築年数','35年']],'使い慣れた手すりは、そのまま残しました。ご夫婦が安心して入れるお風呂です。','/gallery/'],h:['外壁の塗りかえ',[],'明るい色で、家の印象がすっかり変わりました。費用は、広さと塗料に合わせてお見積りします。','/gallery/?reform[]=5&reform[]=6'],d:['玄関ドアの交換',[['費用','51万円程度'],['工期','1日間']],'いまの枠を活かして、断熱のドアに。1日で、家の顔が変わりました。','/gallery/']},bx=$('#bx'),U='https://satoken-reform.com';
const rep=(k,mv)=>{const d=R[k];$('.a',bx).src=`img/${k}_a.jpg`;$('.b img',bx).src=`img/${k}_b.jpg`;$('#jt h3').textContent=d[0];$('#jt dl').innerHTML=d[1].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');$('#jt p').textContent=d[2];$('#jt .tl1').href=U+d[3];$$('#jc>li').forEach(l=>{const b=$('[data-r]',l);l.classList.toggle('on1',!!b&&b.dataset.r===k)});if(mv)bx.sway()};rep('k');
$('#jc').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)rep(b.dataset.r,1)});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""><span>${esc(c.w)}<small>${esc(c.a)}</small></span></a></li>`;
/* 最初の画面の家：部屋を押すと、メモに貼られて合計が出る */
const PN=$$('.pin'),bar=$('#bar');PN.forEach(p=>{const u=$('u',p),src=$(`.yl [data-n=${u.dataset.n}]`);const c=()=>{if(src)u.textContent=src.textContent};c();D.addEventListener('nk:data',c)});
const sync=()=>{const on=L.map(b=>b.dataset.m);PN.forEach(p=>p.setAttribute('aria-pressed',String(on.includes(p.dataset.p))));bar.classList.toggle('on',!!L.length);$('i',bar).textContent=f1(L.reduce((a,b)=>a+val(b),0))};
PN.forEach(p=>p.onclick=()=>{const b=B.find(x=>x.dataset.m===p.dataset.p);if(b)tog(b);sync()});D.addEventListener('click',()=>setTimeout(sync,0));sync();
})();

window.SD=(()=>{const N=(k,d)=>{const e=document.querySelector(`[data-n=${k}]`);return e&&e.textContent.trim()||d},P={'キッチン':['p1','55.9'],'お風呂':['p2','85'],'トイレ':['p3','11.2'],'給湯器':['p4','26.3'],'外壁・屋根':['p5','71.5']};
const pr=w=>{const v=P[w]?N(...P[w]):w==='まるごと'?'632.5':'';return v?`<p class="lc-h">参考価格（税込）</p><dl><dt>${w}</dt><dd><small>約</small>${v}<small>万円〜</small></dd></dl>`:'洗面台も、ショールームで実物を見られます。'};
return{n:'サトケン。',line:'',tel:'0120-211-133',hi:['こんにちは。サトケン。です。','どこが気になりますか？'],q:[{k:'気になる場所',o:[['キッチン','kit'],['お風呂','bath'],['トイレ','wc'],['洗面台','sink'],['給湯器','heat'],['外壁・屋根','roll'],['まるごと','house']]},
{k:'ご希望',t:a=>[pr(a[0]),'どうしたいですか？'],o:['ショールームで実物を見たい','見積りに来てほしい','まず聞いてみたい']},
{k:'時期',t:'いつごろがよいですか？',o:['今週','来週','今月のうち','来月','まだ決めていない']}],
end:a=>[/ショール/.test(a[1])?'先に日にちを決めていただくと、ゆっくりご案内できます。水曜と祝日はお休みです。':'ご相談からお見積りまでは、何度でも<b>無料</b>です。','いまの場所の写真があると、話が早く進みます。LINEがひらいたら、<b>写真も送ってください。</b>'],
src:{meb:a=>a.dataset.memo?{k:['やりたいこと','参考価格の合計'],A:[(a.dataset.pick||'').replace(/,/g,'、'),(a.dataset.memo.match(/参考価格 ([^）]*)/)||['',''])[1]],t:['メモを受けとりました。ショールームで、実物を見ながらお話しできます。','いつごろがよいですか？']}:null},form:a=>({kind:/ショール|万円/.test(a[1])?'ショールームの来店予約':'無料相談・お見積り',where:a[0].replace(/、/g,','),memo:/万円/.test(a[1])?'参考価格 '+a[1]:/ショール/.test(a[1])?'':a[1],area:a[2]})}})();

// どこからでも相談できるボタンと、LINEの会話（印：#i-chat #i-tel #i-form #i-x #i-undo #i-cam #i-ok）
(()=>{const S=window.SD;if(!S)return;const D=document,E=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const SHOT=/[?&]shot/.test(location.search),PV=parent!==self,RM=SHOT||matchMedia('(prefers-reduced-motion:reduce)').matches,ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;if(PV)E.classList.add('rl-pv');
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}},ses={get(k){try{return sessionStorage.getItem(k)}catch(e){return 1}},set(k){try{sessionStorage.setItem(k,'1')}catch(e){}}};
/* 文字の大きさ */
const bg=$$('[data-big]'),bs=()=>{const v=E.classList.contains('big');bg.forEach(b=>{b.setAttribute('aria-pressed',String(v));const s=$('span',b);if(s)s.innerHTML=v?'もとの<br>大きさ':'文字を<br>大きく'});$$('[data-fs]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.fs==='2')===v)))};bg.forEach(b=>b.onclick=()=>{E.classList.toggle('big');ls.set('nk-big',E.classList.contains('big'));bs()});if(ls.get('nk-big'))E.classList.add('big');bs();D.addEventListener('click',e=>{if(e.target.closest('[data-fs]'))setTimeout(bs)});
/* いま見ている所を、上のメニューに出す */
const nv=$$('.gn>ul>li>a[href^="#"]').map(a=>[a,$(a.getAttribute('href'))]).filter(x=>x[1]);let tk=0;const spy=()=>{tk=0;let n=null,b=-1e9;const y=innerHeight*.42;nv.forEach(([a,s])=>{const r=s.getBoundingClientRect();if(r.top<y&&r.bottom>y*.4&&r.top>b){b=r.top;n=a}});nv.forEach(([a])=>a.classList.toggle('now',a===n))};addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(spy))},{passive:true});spy();
/* 会話 */
let box,bd,qs,cv,A=[],run=0,last;const wait=t=>new Promise(r=>setTimeout(r,RM?0:t));
const el=(c,h)=>{const e=D.createElement('div');e.className=c;e.innerHTML=h;bd.append(e);bd.scrollTop=bd.scrollHeight;return e},esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const say=async(L,id)=>{for(const x of[].concat(L).filter(Boolean)){const t=el('lc-m lc-ty','<i></i><i></i><i></i>');await wait(420+Math.min(520,x.replace(/<[^>]+>/g,'').length*9));if(id!==run)return false;t.remove();el('lc-m',x);await wait(160);if(id!==run)return false}return true};
let LB=[];const lb=i=>LB[i]||S.q[i].k,text=()=>'ホームページから相談です。\n'+S.q.map((q,i)=>A[i]?`${lb(i)}：${A[i]}`:'').filter(Boolean).join('\n');
const opts=(L,f)=>{const g=Array.isArray(L[0]);qs.className='lcq'+(g?' lc-gr':'');qs.innerHTML='';L.forEach((o,i)=>{const b=D.createElement('button');b.type='button';b.style.animationDelay=i*.03+'s';b.innerHTML=(g?ic(o[1]):'')+`<span>${g?o[0]:o}</span>`;b.onclick=()=>f(g?o[0]:o);qs.append(b)});requestAnimationFrame(()=>bd.scrollTop=bd.scrollHeight)};
const step=async(i,id,t)=>{const q=S.q[i];if(!q)return end(id);qs.innerHTML='';if(!await say(t||(typeof q.t==='function'?q.t(A):q.t),id))return;opts(typeof q.o==='function'?q.o(A):q.o,v=>{A[i]=v;el('lc-m lc-u',esc(v));qs.innerHTML='';step(i+1,id)})};
const end=async id=>{if(!await say(S.end(A),id))return;at(1);const d=el('lc-m lc-u lc-d',esc(text()));await wait(200);if(id!==run)return;qs.className='lcq lc-en';qs.innerHTML=`<button type="button" class="lc-go">${ic('chat')}<span>この内容を、LINEで送る</span></button><a href="tel:${S.tel.replace(/-/g,'')}">${ic('tel')}<span>電話する</span></a><button type="button" class="fo">${ic('form')}<span>フォームで送る</span></button>`;bd.scrollTop=bd.scrollHeight;
$('.lc-go',qs).onclick=async()=>{if(S.line){open('https://line.me/R/oaMessage/'+encodeURIComponent(S.line)+'/?'+encodeURIComponent(text()));return}
d.className='lc-m lc-u lc-d lc-ok';await wait(700);if(id!==run)return;d.classList.add('lc-rd');await say(S.th||'ありがとうございます。担当の者が見て、LINEでお返事します。',id);if(id!==run)return;at(2);el('lc-n','ここから先は、会社のLINEでの会話になります。<br>いまは見本なので、送信はしていません。');qs.className='lcq lc-en';qs.innerHTML=`<button type="button" class="re" style="grid-column:1/-1">${ic('undo')}<span>もう一度ためす</span></button>`;$('.re',qs).onclick=()=>start()};
$('.fo',qs).onclick=()=>{const f=S.form?S.form(A):{},a=D.createElement('a');a.href='#irai';if(f.kind)a.dataset.kind=f.kind;a.dataset.pick=f.where||'';a.dataset.memo=f.memo||'';a.hidden=true;D.body.append(a);close();a.click();a.remove();const r=f.area&&$$('#irai [name=area]').find(x=>x.value===f.area);if(r)r.checked=true}};
const at=n=>$$('.lcs li',box).forEach((l,i)=>l.classList.toggle('on',i<=n));
const start=g=>{A=[];LB=g&&g.k||[];at(0);const id=++run;bd.innerHTML='';qs.innerHTML='';(async()=>{
/* 料金の計算や症状えらびから来たときは、選んだ内容を受けとった所から始める */
if(g&&g.A){A=g.A.slice();el('lc-m lc-u',esc(A.map((x,i)=>x?`${lb(i)}：${x}`:'').filter(Boolean).join('\n')));step(A.length,id,g.t);return}
if(await say(S.hi.slice(0,-1),id))step(0,id)})()};
const from=b=>{const k=b&&b.dataset.from,a=k&&D.getElementById(k),f=S.src&&S.src[k];return a&&f?f(a):null};
const key=e=>{if(e.key==='Escape')close()};
const show=b=>{hint(0);if(!box){box=D.createElement('div');box.className='lc';box.id='lc';box.setAttribute('role','dialog');box.setAttribute('aria-label','LINEで相談');box.innerHTML=`<div class="lch"><img src="${S.ic||'img/favicon.png'}" alt=""><p><b>${S.n}</b><small>LINEで相談</small></p><button type="button" class="r0" aria-label="はじめから">${ic('undo')}</button><button type="button" class="x0" aria-label="閉じる">${ic('x')}</button></div><ol class="lcs"><li class="on"><i>1</i>えらぶ</li><li><i>2</i>LINEで送る</li><li><i>3</i>返事が届く</li></ol><div class="lcb" aria-live="polite"></div><div class="lcq"></div>`;cv=D.createElement('div');cv.className='lcv xsp';D.body.append(cv,box);bd=$('.lcb',box);qs=$('.lcq',box);$('.x0',box).onclick=close;$('.r0',box).onclick=()=>start();cv.onclick=close;S.q[0].t=S.q[0].t||S.hi[S.hi.length-1];start(from(b))}else{box.hidden=cv.hidden=false;const g=from(b);g?start(g):bd.scrollTop=bd.scrollHeight}
last=b;box.style.animation='none';void box.offsetWidth;box.style.animation='';if(innerWidth<1100)E.style.overflow='hidden';D.addEventListener('keydown',key);$('.x0',box).focus({preventScroll:true})};
function close(){if(!box||box.hidden)return;box.hidden=cv.hidden=true;E.style.overflow='';D.removeEventListener('keydown',key);last&&last.focus&&last.focus({preventScroll:true})}
D.addEventListener('click',e=>{const b=e.target.closest('[data-line]');if(!b)return;e.preventDefault();if(E.classList.contains('mo')){const m=$('.mb');m&&m.getAttribute('aria-expanded')==='true'&&m.click()}box&&!box.hidden&&!b.dataset.from?close():show(b)});
/* 少し読んだころに、LINEで相談できることを一度だけ知らせる */
const hb=$('#rlb');let ht;function hint(v){if(hb){hb.hidden=!v;clearTimeout(ht);if(v)ht=setTimeout(()=>hint(0),9e3)}}
if(hb&&!SHOT&&!PV){$('.rlx',hb).onclick=()=>hint(0);const vis=()=>{const r=fm0&&fm0.getBoundingClientRect();return r&&r.top<innerHeight&&r.bottom>0},fm0=$('#irai');if(fm0)fm0.addEventListener('focusin',()=>hint(0));/* 入力のじゃまをしない */
const f=()=>{if(hb&&!hb.hidden&&vis())hint(0);if(scrollY<innerHeight*.9||vis())return;if(!ses.get('sd-hint')&&!(box&&!box.hidden)){ses.set('sd-hint');hint(1)}};addEventListener('scroll',f,{passive:true})}
/* 写真を添える：小さくしてから、フォームと一緒に送る */
const fm=$('#irai'),pf=fm&&$('.phb input',fm);if(pf){fm.ph=[];const ws=$('.phs',fm),lb=$('.phb',fm),dr=()=>{$$('.pht',ws).forEach(x=>x.remove());fm.ph.forEach((u,i)=>{const t=D.createElement('div');t.className='pht';t.innerHTML=`<img src="${u}" alt="添える写真 ${i+1}"><button type="button" aria-label="この写真をはずす">${ic('x')}</button>`;$('button',t).onclick=()=>{fm.ph.splice(i,1);dr()};ws.insertBefore(t,lb)});lb.hidden=fm.ph.length>2};
const sm=f=>new Promise(r=>{const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const k=Math.min(1,1400/Math.max(m.width,m.height)),c=D.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c.toDataURL('image/jpeg',.82))};m.onerror=()=>r(null);m.src=u});
pf.onchange=async()=>{for(const f of[...pf.files].slice(0,3-fm.ph.length)){const u=await sm(f);if(u)fm.ph.push(u)}pf.value='';dr()}}
window.SDX={show,close,start}})();
