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

// 三ツ星ハウジング株式会社　トップページの動き
(()=>{const{$,$$,D,E,SHOT,RM,PV,esc,seen,tpl}=NK;const Q=new URLSearchParams(location.search),SP=matchMedia('(max-width:1099px)'),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const yomu=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
const GLP=(gl,fs)=>{const S=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(x));return x},p=gl.createProgram();gl.attachShader(p,S(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;uniform vec4 k;void main(){vec2 v=vec2(p.x*.5+.5,.5-p.y*.5);u=k.xy+v*k.zw;gl_Position=vec4(p,0.,1.);}'));gl.attachShader(p,S(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;gl.useProgram(p);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);const U={};return n=>U[n]||(U[n]=gl.getUniformLocation(p,n))};
const tex=(gl,i,im,near)=>{gl.activeTexture(gl.TEXTURE0+i);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);const f=near?gl.NEAREST:gl.LINEAR;[[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,f],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(x=>gl.texParameteri(gl.TEXTURE_2D,...x));gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);return t};
const GL=cv=>{try{return cv.getContext('webgl',{alpha:true,antialias:false,preserveDrawingBuffer:true})}catch(e){return null}};
/* 写真のどこを見せるか（object-fit:cover と同じ計算） */
const kiri=(w,h,R,px,py)=>{const r=w/h;return r>R?[0,(1-R/r)*py,1,R/r]:[(1-r/R)*px,0,r/R,1]};

/* 最初の画面：手を置いた所から、天板と扉の素材が波のように変わる。星は「見て・さわって・決められる」の順に点く */
{const ph=$('#ph'),cv=$('#cv'),so=$('#so'),bt=$$('button',so),st=$$('#hsr svg');let gl,U,T={},K,cur='a',nx='',raf=0,t0=0,O=[.5,.5],ok=false,user=0,sp=null,tm=[];
const HAND={pc:[.775,.51],sp:[.61,.50]},LAMP={pc:[.69,.19],sp:[.45,.17]};
const hosi=n=>st.forEach((s,i)=>s.classList.toggle('on1',i<n));
const FS='precision highp float;varying vec2 u;uniform sampler2D A,B;uniform float p,R;uniform vec2 O;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}void main(){vec2 d=(u-O)*vec2(R,1.);d.y*=1.28;float L=length(d),r=L+(n(u*vec2(R,1.)*4.)-.5)*.20+(n(u*vec2(R,1.)*13.)-.5)*.05,e=p*2.35-.06-r,m=smoothstep(0.,.045,e),g=exp(-pow((e-.012)/.05,2.)),g2=exp(-pow((e-.16)/.05,2.))*.45;vec2 q=u-(d/(L+1e-4))/vec2(R,1.)*(g+g2)*.016*(1.-p*.6);vec3 c=mix(texture2D(A,q).rgb,texture2D(B,q).rgb,m);c+=vec3(1.,.90,.62)*(g*.20+g2*.12)*(1.-p*.7);gl_FragColor=vec4(c,1.);}';
const lay=()=>{const d=Math.min(2,devicePixelRatio||1),c=SP.matches,R=c?1100/1058:2000/1125,w=ph.clientWidth,h=ph.clientHeight;K=kiri(w,h,R,c?.5:1,c?.40:.72);cv.width=Math.round(w*d);cv.height=Math.round(h*d);gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(U('k'),...K);gl.uniform1f(U('R'),R)};
const bind=(i,k)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[k])};
const kaku=p=>{bind(0,cur);bind(1,nx||cur);gl.uniform1f(U('p'),p);gl.uniform2f(U('O'),...O);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const loop=now=>{const x=cl((now-t0)/1500),p=1-(1-x)**2;kaku(p);if(x<1)raf=requestAnimationFrame(loop);else{raf=0;cur=nx;nx='';kaku(0);if(go.q){const q=go.q;go.q=null;go(...q)}}};
const go=(k,o)=>{if(!ok||k===cur&&!nx)return;if(nx){go.q=[k,o];return}$('#fv').classList.toggle('yoru',k==='d');nx=k;O=o||HAND[SP.matches?'sp':'pc'];bt.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.k===k)));t0=performance.now();if(!raf)raf=requestAnimationFrame(loop)};
const naka=async()=>{const c=SP.matches,n=c?'hs':'he';if(sp===n)return;sp=n;const L=await Promise.all([...'abcd'].map(k=>yomu(`img/${n}_${k}.webp`)));[...'abcd'].forEach((k,i)=>{T[k]=tex(gl,0,L[i])})};
const auto=()=>{hosi(0);const S=(t,f)=>tm.push(setTimeout(()=>user||f(),t));S(500,()=>hosi(1));S(1500,()=>{hosi(2);go('b')});S(3700,()=>go('c'));S(5900,()=>{hosi(3);go('d',LAMP[SP.matches?'sp':'pc'])});S(10800,()=>go('a'))};
if(SHOT||RM||PV)hosi(3);
if(!SHOT)(async()=>{gl=GL(cv);if(!gl||!(U=GLP(gl,FS))){hosi(3);return}try{await naka()}catch(e){hosi(3);return}gl.uniform1i(U('A'),0);gl.uniform1i(U('B'),1);ok=true;lay();kaku(0);cv.classList.add('ok1');if(!RM&&!PV&&scrollY<innerHeight*.6)auto();else hosi(3);addEventListener('resize',async()=>{await naka();lay();kaku(0)})})();
const te=()=>{user=1;$('#hamon').classList.add('ow');tm.forEach(clearTimeout);hosi(3)};
bt.forEach(b=>b.onclick=()=>{te();go(b.dataset.k,b.dataset.k==='d'?LAMP[SP.matches?'sp':'pc']:null)});
/* さわった所から変わる */
let dn=null;cv.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY]});cv.addEventListener('click',e=>{if(!ok||dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>10)return;te();const r=cv.getBoundingClientRect(),o=[K[0]+(e.clientX-r.left)/r.width*K[2],K[1]+(e.clientY-r.top)/r.height*K[3]],J=['a','b','c'];go(J[(J.indexOf(nx||cur)+1)%3],o)})}

/* 1万の家の明かり：家が1軒ずつ点くのと同じ数だけ、数字が増える */
{const f=$('#mcp'),cv=$('#mcv'),nm=$('#mcn'),KZ=JSON.parse($('#kazu').textContent);let gl,U,ok=false,done=0,sp=null;const TO=()=>nm.textContent.replace(/[^0-9]/g,'');
const FS='precision highp float;varying vec2 u;uniform sampler2D A,B,J;uniform float t;uniform vec2 Z;void main(){float m=0.,g=0.,w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 o=vec2(float(x),float(y));float q=exp(-dot(o,o)/3.2),j=(texture2D(J,u+o*Z).r*255.-4.)/250.;m+=q*smoothstep(0.,.02,t*1.04-j);g+=q*exp(-pow((t*1.04-j-.02)/.03,2.));w+=q;}m/=w;g/=w;vec3 a=texture2D(A,u).rgb,b=texture2D(B,u).rgb;gl_FragColor=vec4(mix(a,b,m)+max(b-a,0.)*g*.35*step(t,.999),1.);}';
const lay=()=>{const d=Math.min(2,devicePixelRatio||1),R=SP.matches?900/1896:2000/1073;cv.width=Math.round(f.clientWidth*d);cv.height=Math.round(f.clientHeight*d);gl.viewport(0,0,cv.width,cv.height);gl.uniform4f(U('k'),...kiri(cv.width,cv.height,R,.5,1))};
const kaku=t=>{gl.uniform1f(U('t'),t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
const naka=async()=>{const n=SP.matches?'ns':'np';if(sp===n)return;sp=n;const L=await Promise.all([yomu(`img/${n}_off.webp`),yomu(`img/${n}_on.webp`),yomu(`img/${n}_jun.png`)]);L.forEach((m,i)=>tex(gl,i,m,i===2));['A','B','J'].forEach((k,i)=>gl.uniform1i(U(k),i));gl.uniform2f(U('Z'),1/L[2].width,1/L[2].height)};
const kazu=t=>{const k=KZ[SP.matches?'sp':'pc'],x=cl(t)*64,i=Math.min(63,x|0);return mix(k[i],k[i+1],x-i)};
const run=()=>{if(done)return;done=1;const goal=TO(),same=goal==='10000',t0=performance.now(),L=nm.textContent;const g=now=>{const x=cl((now-t0)/3400),t=x<.55?x**3*3.2:1-(1-x)**2*2.31;kaku(t);nm.textContent=x>=1?L:Math.round(kazu(t)*(same?1:goal/10000)).toLocaleString('en-US');if(x<1)requestAnimationFrame(g);else $('#tugi').classList.add('on1')};requestAnimationFrame(g)};if(SHOT||RM||PV)$('#tugi').classList.add('on1');
if(!SHOT)new IntersectionObserver(async(x,o)=>{if(!x[0].isIntersecting)return;o.disconnect();gl=GL(cv);if(!gl||!(U=GLP(gl,FS)))return;try{await naka()}catch(e){return}lay();ok=true;const st=!RM&&!PV;kaku(st?0:1);cv.classList.add('ok1');if(st)seen(f,()=>setTimeout(run,250),.45);addEventListener('resize',async()=>{await naka();lay();kaku(done||!st?1:0)})},{rootMargin:'700px'}).observe(f)}

/* 流れ：進むたびに、窓の明かりが1つずつふえる。ショールームの写真も、見えたら明かりが点く */
{const e=$('.ng ol');if(SHOT||PV||RM)e.classList.add('on1');else seen(e,()=>e.classList.add('on1'),.4);$$('.shl>li').forEach((l,i)=>{if(SHOT||PV||RM)l.classList.add('tk');else seen(l,()=>setTimeout(()=>l.classList.add('tk'),i*260),.25)});$$('.sn1,#kura').forEach(l=>{if(SHOT||PV||RM)l.classList.add('tk');else seen(l,()=>setTimeout(()=>l.classList.add('tk'),200),.5)})}
/* メニュー：家の部屋に、明かりが順に点く */
{const e=$('#ie1');if(SHOT||PV||RM)e.classList.add('on1');else seen(e,()=>e.classList.add('on1'),.42)}

/* 事例：横に送る。スマホは、押して切りかえる */
{const l=$('#jc'),p=$('#jp'),n=$('#jn'),d=$('#jd');const W=()=>{const a=l.children;return a.length>1?a[1].offsetLeft-a[0].offsetLeft:1},ten=()=>{d.innerHTML=[...l.children].filter(x=>!x.hidden).map(()=>'<i></i>').join('');up()},up=()=>{const N=[...l.children].filter(x=>!x.hidden).length,e=l.scrollLeft>=l.scrollWidth-l.clientWidth-4,i=e?N-1:Math.round(l.scrollLeft/W());[...d.children].forEach((x,k)=>x.classList.toggle('on1',k===i));p.disabled=l.scrollLeft<4;n.disabled=e};
p.onclick=()=>l.scrollBy({left:-W(),behavior:RM?'auto':'smooth'});n.onclick=()=>l.scrollBy({left:W(),behavior:RM?'auto':'smooth'});l.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);D.addEventListener('nk:data',ten);ten();
const kae=(li,v)=>{const b=$('.ba',li),r=$('input',b);r.value=v;r.dispatchEvent(new Event('input'));const s=+(b.x??50),t0=performance.now();b.now=v;$$('.jk button',li).forEach(k=>k.setAttribute('aria-pressed',String(+k.dataset.v===v)));const f=t=>{const x=RM?1:ez(cl((t-t0)/620)),y=mix(s,v,x);b.x=y;b.style.setProperty('--x',y+'%');if(x<1&&b.now===v)requestAnimationFrame(f)};requestAnimationFrame(f)};
l.addEventListener('click',e=>{const k=e.target.closest('.jk button');if(k){kae(k.closest('li'),+k.dataset.v);return}const b=e.target.closest('.ba');if(b&&SP.matches)kae(b.closest('li'),+(b.now??0)>50?0:100)});
/* 見えたら、部屋に明かりが点いて、施工前から施工後へひとりでに開く */
if(!SHOT&&!PV&&!RM)$$('li .ba',l).forEach((b,i)=>{const g=+b.dataset.x||50;b.x=97;b.style.setProperty('--x','97%');b.classList.add('kura0');seen(b,()=>setTimeout(()=>{b.classList.add('tk');const t0=performance.now()+750,f=t=>{if(b.now!==undefined||b.sawa)return;const y=mix(97,g,ez(cl((t-t0)/1500)));b.x=y;b.style.setProperty('--x',y+'%');const r=$('input',b);if(r)r.value=y;if(y>g+.05)requestAnimationFrame(f)};requestAnimationFrame(f)},i*220),.4);b.addEventListener('pointerdown',()=>b.sawa=1);b.addEventListener('keydown',()=>b.sawa=1)});
tpl.case=(c,i)=>`<li class="new" data-i="${i}"><a href="#jirei"><img src="${esc(c.img)}" alt=""></a><div class="jt"><h3>${esc(c.a)}${c.memo?'　'+esc(c.memo):''}</h3><p>${esc(c.w)}</p></div></li>`}

/* ショールーム：小さい写真を押すと、大きく出る */
$$('.shl>li').forEach(l=>$$('.sb1 button',l).forEach(b=>b.onclick=()=>{$$('.sb1 button',l).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$$('.sp1 img',l).forEach((m,i)=>m.classList.toggle('on1',i===+b.dataset.i))}));

/* さいご：まだ暗い1軒に、三つの星が降りてきて、明かりが点く */
{const f=$('#ies'),S=$$('.hf',f),B=$$('button',f),on=(n,v)=>{f.classList.toggle('a'+n,v);B[n-1].setAttribute('aria-pressed',String(v))};
if(SHOT||PV||RM){[1,2,3].forEach(n=>on(n,true));S.forEach(s=>s.classList.add('on1'))}
else seen(f,()=>{const t0=performance.now(),P=[{i:1,t:.5,n:1},{i:0,t:1.45,n:2},{i:2,t:2.4,n:3}];let run=1;const g=now=>{const t=(now-t0)/1000;P.forEach(p=>{const s=S[p.i],u=t-p.t;if(u<0)return;s.classList.add('on1');const D1=1.05,x=cl(u/D1),H=f.clientHeight;let y,fr;if(x<1){y=-(1-x*x)*H*.62;fr=(1-(1-x)**1.6)*48}else{const b=u-D1;y=-Math.abs(Math.sin(b*7.5))*H*.030*Math.exp(-b*3.2)+Math.sin((t+p.i)*1.5)*H*.004*cl(b/2);if(!p.d){p.d=1;setTimeout(()=>on(p.n,true),480)}const c=(b+p.i*2.3)%7;fr=b>1.4&&c<1.1?ez(cl(c/1.1))*16:0}s.style.transform=`translate(-50%,-50%) translateY(${y.toFixed(2)}px)`;s.style.backgroundPosition=`${(Math.round(fr)%16)/15*100}% 0`});if(run)requestAnimationFrame(g)};
new IntersectionObserver(x=>{const v=x[0].isIntersecting;if(v&&!run){run=1;requestAnimationFrame(g)}else if(!v)run=0}).observe(f);requestAnimationFrame(g)},.5);
B.forEach(b=>b.onclick=()=>on(+b.dataset.w,b.getAttribute('aria-pressed')!=='true'))}

{const f=()=>E.style.setProperty('--sb',innerWidth-E.clientWidth+'px');f();addEventListener('resize',f);$$('.kn span').forEach(x=>{if(x.textContent==='ショールーム来店予約')x.innerHTML='ショールーム<wbr>来店予約'})}
/* いま見ている場所を、上の帯に出す */
{const L=$$('.gn a[href^="#"]').map(a=>[a,$(a.getAttribute('href'))]);const up=()=>{let c=null;L.forEach(([a,s])=>{const r=s.getBoundingClientRect();if(r.top<innerHeight*.45&&r.bottom>innerHeight*.45)c=a});L.forEach(([a])=>a.classList.toggle('now',a===c))};addEventListener('scroll',up,{passive:true});up()}
/* スマホの下の帯 */
{const rl=$('#rl'),f0=$('.fvc'),up=()=>rl.classList.toggle('in-v',f0.getBoundingClientRect().bottom<60&&!$$('[data-bar="0"]').some(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight*.8&&r.bottom>innerHeight*.7}));addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}
})();

