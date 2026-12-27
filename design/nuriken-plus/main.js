// 株式会社ヌリケン・プラス　トップページの動き
(()=>{
const D=document,E=D.documentElement,B=(D.currentScript&&D.currentScript.src||'').replace(/[^/]*$/,''),$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const Q=new URLSearchParams(location.search),SHOT=Q.has('shot');
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
if(SHOT)E.classList.add('shot');

/* 送り先。空のままなら、送信せずに内容だけを見せる（お試し用） */
const FORM_URL=D.body.dataset.form||'';

/* 受付中かどうか（日本時間。日曜と祝日は休み） */
const HOL='260101 260112 260211 260223 260320 260429 260503 260504 260505 260506 260720 260811 260921 260922 260923 261012 261103 261123 270101 270111 270211 270223 270321 270322 270429 270503 270504 270505 270719 270811 270920 270923 271011 271103 271123 280101 280110 280211 280223 280320 280429 280503 280504 280505 280717 280811 280918 280922 281009 281103 281123 290101 290108 290211 290212 290223 290320 290429 290430 290503 290504 290505 290716 290811 290917 290923 290924 291008 291103 291123 300101 300114 300211 300223 300320 300429 300503 300504 300505 300506 300715 300811 300812 300916 300923 301014 301103 301104 301123'.split(' ');
let shut=false;
const now=()=>{const el=$('#now');if(!el)return;const t=new Date(Date.now()+324e5),h=t.getUTCHours()*60+t.getUTCMinutes(),k=t.toISOString().slice(2,10).replace(/-/g,''),off=!t.getUTCDay()||HOL.includes(k)||/(1231|010[123])$/.test(k),on=SHOT||(!shut&&!off&&h>=480&&h<1050);
el.classList.toggle('on',on);el.lastElementChild.textContent=on?'ただいま電話受付中':shut?innerWidth<700?'臨時休業・フォームへ':'本日は臨時休業です。フォームをご利用ください':off?innerWidth<700?'定休日・フォームへ':'本日は定休日です。フォームからどうぞ':innerWidth<700?'受付時間外・フォームへ':'受付時間外です。フォームからどうぞ';E.classList.toggle('closed',!on);let nx='',nw='',nn=0;if(!on)for(let i=0;i<14;i++){const d=new Date(t.getTime()+i*864e5),q=d.toISOString().slice(2,10).replace(/-/g,'');if(/(1231|010[123])$/.test(q))nn=1;if(!d.getUTCDay()||HOL.includes(q)||/(1231|010[123])$/.test(q)||(!i&&(shut||h>=1050)))continue;if(nn){nx=nw='休み明け';break}nx=(i?i===1?'明日':`${d.getUTCMonth()+1}/${d.getUTCDate()}（${'日月火水木金土'[d.getUTCDay()]}）`:'今日')+'8:00';nw=(i?i===1?'明日':i<7?'日月火水木金土'[d.getUTCDay()]+'曜':`${d.getUTCMonth()+1}/${d.getUTCDate()} `:'')+'8:00';break}E.dataset.nx=nx;E.dataset.nw=nw;document.dispatchEvent(new CustomEvent('nk:now'))};
now();setInterval(now,6e4);

/* 文字の大きさ */
const big=v=>{E.classList.toggle('big',v);$$('[data-fs]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.fs==='2')===v)))};
$$('[data-fs]').forEach(b=>b.onclick=()=>{big(b.dataset.fs==='2');store.set('nk-big',b.dataset.fs==='2')});if(store.get('nk-big'))big(true);

/* ヘッダーと、スマホのメニュー */
const hd=$('.hd'),sm=$('#sm'),mb=$('.mb'),fx=$('#fx');
sm.innerHTML='<ul>'+$$('.gn>ul>li').map(li=>{const a=li.firstElementChild,m=$('.mg',li);return m?`<li><details><summary>${a.innerHTML}</summary><div><a class="tp" href="${a.getAttribute('href')}">このページで見る</a>${m.innerHTML}</div></details></li>`:`<li><a href="${a.getAttribute('href')}">${a.innerHTML}</a></li>`}).join('')+'</ul><a class="tel" href="tel:0120644448">'+ic('tel')+'<span><b>0120-644-448</b><small>8:00〜17:30（日・祝定休）</small></span></a><a class="btn" href="#irai">'+ic('form')+'<span>無料で診断・見積りを依頼する</span></a><button type="button" class="lnb cxl smnk" data-line>'+ic('chat')+'<span>LINEで相談</span></button>';
const menu=o=>{sm.hidden=!o;mb.setAttribute('aria-expanded',String(o));E.classList.toggle('mo',o)};mb.onclick=()=>menu(sm.hidden);sm.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
const cta=$('#soudan'),scr=()=>{const y=scrollY;hd.classList.toggle('sl',y>90);const r=cta.getBoundingClientRect();fx.classList.toggle('on',y>innerHeight*.8&&!(r.top<innerHeight*.75&&r.bottom>innerHeight*.2)&&!E.classList.contains('mo'))};
addEventListener('scroll',scr,{passive:true});scr();

/* 入ってきたら見せる */
$$('ul,ol').forEach(u=>[...u.children].filter(c=>c.classList.contains('rv')).forEach((c,i)=>c.style.setProperty('--i',i)));
const io=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -10% 0px',threshold:.08});
$$('.rv').forEach(e=>SHOT?e.classList.add('on'):io.observe(e));
$$('.rg').forEach((e,i)=>setTimeout(()=>e.classList.add('on'),SHOT?0:1500+i*420));

/* 最初の写真：丸印を押すと、診断で見るところが分かる */
const RG={yane:['屋根','色あせ、コケ、瓦のずれ。\nふだん見えない屋根の上は、\n動画に撮ってお見せします。','屋根'],kabe:['外壁','さわると粉がつく。\n細いひびがある。\nどちらも、塗り替えの合図です。','外壁'],mado:['窓まわり','窓や外壁のつなぎ目が\u200bやせて切れると、\u200bそこが\u200b雨水の\u2060入り口になります。','ひび・目地'],toi:['雨どい','外れや割れがあると、\n外壁に雨がかかり続けます。\n塗り替えと一緒に直せます。','外壁']};
const pp=$('#pp'),vi=$('.vi'),shutpp=()=>{pp.hidden=true;$$('.rg').forEach(x=>x.setAttribute('aria-expanded','false'))};
$$('.rg').forEach(b=>{b.setAttribute('aria-expanded','false');b.onclick=e=>{e.stopPropagation();const was=b.getAttribute('aria-expanded')==='true';shutpp();if(was)return;const [t,x,w]=RG[b.dataset.r];$('h2',pp).textContent=t;$('p',pp).textContent=x;$('.btn span',pp).textContent=t+'を診てもらう';pp.dataset.w=w;pp.dataset.t=t;pp.hidden=false;b.setAttribute('aria-expanded','true');
const V=vi.getBoundingClientRect(),r=b.getBoundingClientRect(),W=pp.offsetWidth,H=pp.offsetHeight,m=innerWidth<1100?12:20;let x0=r.left-V.left+r.width/2-W/2,y0=r.bottom-V.top+r.height*.16;if(y0+H>Math.min(V.height,innerHeight-V.top)-m)y0=r.top-V.top-H-m;y0=Math.max(m,y0);pp.style.left=Math.min(Math.max(m,x0),V.width-W-m)+'px';pp.style.top=y0+'px'}});
$('.x',pp).onclick=shutpp;D.addEventListener('click',e=>{if(!e.target.closest('#pp'))shutpp()});D.addEventListener('keydown',e=>{if(e.key==='Escape'){shutpp();menu(false)}});

/* うちは診てもらったほうがいい？ */
const cr=$('#cr'),MAP={'色あせ':'外壁','粉がつく':'外壁','ひび':'ひび・目地','コケ・カビ':'外壁','目地のすき間':'ひび・目地','天井のしみ':'雨もり'};
const check=()=>{const s=$$('.cs [aria-pressed=true]').map(b=>b.dataset.c),n=s.length;$('.cn b',cr).textContent=n;cr.classList.toggle('on',n>0);const w=s.includes('天井のしみ');
$('.t',cr).textContent=!n?'ひとつでも\u200b当てはまれば、診てもらう\u200b合図です。':w?'天井のしみは、早めに\u200bご連絡ください。':n<3?'そろそろ、いちど\u200b診て\u200bおきませんか。':'早めの診断を\u200bおすすめします。';
$('.s',cr).textContent=!n?'写真に近いものを押すと、ここに目安が出ます。':w?'雨水が中に入っているかもしれません。お急ぎなら、お電話がいちばん早いです。':n<3?'選んだところを\u200b中心に診て、いま塗るか、まだ待てるかを\u200bお話しします。':'傷みが重なっています。どこから直すとよいか、順番もお話しします。';
$('.btn span',cr).textContent=n?'この内容で無料診断を依頼する':'無料診断を依頼する'};
$$('.cs button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));check()});
if(SHOT)$$('.cs button').forEach((b,i)=>{if(i===2||i===3)b.setAttribute('aria-pressed','true')});check();

/* ビフォーアフター */
const bx=$('#bx'),rg=$('input',bx),L=$('.fd.l',bx),Rr=$('.fd.r',bx),setx=v=>{bx.style.setProperty('--x',v+'%');L.style.opacity=v<16?0:1;Rr.style.opacity=v>84?0:1};let touched=false;
rg.addEventListener('input',()=>{touched=true;setx(+rg.value)});
bx.addEventListener('pointerdown',e=>{touched=true;const m=v=>{const r=bx.getBoundingClientRect();rg.value=Math.max(0,Math.min(100,(v.clientX-r.left)/r.width*100));setx(+rg.value)};if(e.pointerType==='mouse'){m(e);const u=()=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u)};addEventListener('pointermove',m);addEventListener('pointerup',u)}});
const BA={m:['長崎市柳谷町','M様邸','屋根・外壁塗装',18753],t:['長崎市桜馬場','T様邸','外壁塗装',18602],u:['長崎市横尾','U様邸','外壁塗装',17471]};
const sway=()=>{if(SHOT||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now(),K=[50,78,26,50];const f=t=>{if(touched)return;const p=Math.min(1,(t-t0)/2600),q=p*3,i=Math.min(2,q|0),u=q-i,e=u*u*(3-2*u);setx(K[i]+(K[i+1]-K[i])*e);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();setTimeout(sway,300)}},{threshold:.55}).observe(bx);
$$('.bn button').forEach(b=>b.onclick=()=>{const k=b.dataset.b,d=BA[k];$$('.bn button').forEach(x=>x.setAttribute('aria-selected',String(x===b)));$('.a',bx).src=`${B}img/${k}_a.jpg`;$('.b img',bx).src=`${B}img/${k}_b.jpg`;$('#bt h3').innerHTML=`<span>${d[0]}</span> ${d[1]}`;$('#bt p').textContent=d[2];$('#bl').href='https://nuriken.info/case/'+d[3]+'/';touched=false;rg.value=50;setx(50);sway()});

/* 施工事例：地域と工事で絞り込む */
const jc=$('#jc'),st={a:'ng',w:''};
const show=()=>{let n=0;$$('li',jc).forEach(l=>{const ok=l.dataset.a===st.a&&(!st.w||l.dataset.w.split(' ').includes(st.w))&&n<3;l.hidden=!ok;l.classList.toggle('f1',ok&&!n);if(ok)n++});jc.className='jc n'+n};
$$('[data-a]').filter(b=>b.tagName==='BUTTON').forEach(b=>b.onclick=()=>{st.a=b.dataset.a;$$('button[data-a]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));const t=b.parentNode;t.scrollTo({left:b.offsetLeft-t.offsetLeft-(t.clientWidth-b.offsetWidth)/2,behavior:'smooth'});show()});
$$('button[data-w]').forEach(b=>b.onclick=()=>{st.w=b.dataset.w;$$('button[data-w]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));show()});show();

/* かんたん依頼フォーム */
const fm=$('#irai'),FS=$$('fieldset',fm),bar=$('.fp i',fm),er=$('.er',fm),dn=$('.dn',fm);let step=0;
const go=(n,f)=>{step=n;FS.forEach((x,i)=>{x.classList.toggle('on',i===n);x.disabled=i!==n});bar.style.width=(n+1)/3*100+'%';dn.hidden=true;er.hidden=true;$('.ft',fm).hidden=false;if(f){const e=$('input,select',FS[n]);e&&e.focus({preventScroll:true})}};
$$('.nx',fm).forEach(b=>b.onclick=()=>go(step+1,true));$$('.bk',fm).forEach(b=>b.onclick=()=>go(dn.hidden?step-1:0,true));
$$('[name=area]',fm).forEach(r=>r.addEventListener('click',e=>{if(e.detail)setTimeout(()=>step===1&&go(2,true),260)}));
$('[name=where][value=まだ分からない]',fm).onchange=e=>{if(e.target.checked)$$('[name=where]',fm).forEach(x=>x.checked=x===e.target)};
$$('[name=where]:not([value=まだ分からない])',fm).forEach(x=>x.addEventListener('change',()=>{if(x.checked)$('[name=where][value=まだ分からない]',fm).checked=false}));
const val=()=>({where:$$('[name=where]:checked',fm).map(x=>x.value).join('、')||'選択なし',area:($('[name=area]:checked',fm)||{}).value||'選択なし',name:fm.elements.name.value.trim(),tel:fm.elements.tel.value.trim(),when:fm.elements.when.value,memo:fm.elements.memo.value.trim()});
fm.addEventListener('submit',async e=>{e.preventDefault();if(step<2)return go(step+1,true);const v=val(),bad=!v.name?['name','お名前を入れてください。']:!/^[0-9０-９\-ー－() ]{9,16}$/.test(v.tel)?['tel','電話番号をもう一度ご確認ください。']:null;if(bad){er.textContent=bad[1];er.hidden=false;fm.elements[bad[0]].focus();return}
let ok=true;if(FORM_URL){const b=$('[type=submit]',fm);b.disabled=true;ok=await fetch(FORM_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...v,photos:fm.ph||[]})}).then(r=>r.ok).catch(()=>false);b.disabled=false}
if(!ok){er.textContent='うまく送れませんでした。お手数ですが、お電話（0120-644-448）でご連絡ください。';er.hidden=false;return}
const dl=$('dl',dn);dl.textContent='';[['気になるところ',v.where],['お住まい',v.area],['お名前',v.name],['電話番号',v.tel],['時間',v.when],['ひとこと',v.memo],['写真',fm.ph&&fm.ph.length?fm.ph.length+'枚':'']].forEach(([a,b])=>{if(!b)return;const t=D.createElement('dt'),d=D.createElement('dd');t.textContent=a;d.textContent=b;dl.append(t,d)});
FS.forEach(x=>x.classList.remove('on'));bar.style.width='100%';$('.ft',fm).hidden=true;dn.hidden=false;$('.t',dn).textContent=FORM_URL?'ご依頼を受け付けました':'この内容が、会社にメールで届きます';$('.t',dn).nextElementSibling.textContent=FORM_URL?'営業時間内に、お電話でご連絡します。':'いまはお試し用のページなので、送信はしていません。'});
/* 依頼ボタン：押した場所に合わせて、気になるところを先に選んでおく */
window.NKM={fm,MAP};const pick=w=>$$('[name=where]',fm).forEach(x=>{if(w.includes(x.value))x.checked=true;else if(x.value==='まだ分からない')x.checked=false});
D.addEventListener('click',e=>{const a=e.target.closest('a[href="#irai"]');if(!a)return;e.preventDefault();if(a.dataset.pick)pick(a.dataset.pick.split(','));if(a.dataset.memo)fm.elements.memo.value=a.dataset.memo;if(a.closest('#pp')){pick([pp.dataset.w]);if(pp.dataset.t==='雨どい'||pp.dataset.t==='窓まわり')fm.elements.memo.value=pp.dataset.t+'が気になります'}
if(a.closest('#cr')){const s=$$('.cs [aria-pressed=true]').map(b=>b.dataset.c);if(s.length){pick([...new Set(s.map(x=>MAP[x]))]);fm.elements.memo.value='気になる様子：'+s.join('、')}}
shutpp();const n=$$('[name=where]:checked',fm).length?1:0;go(n);fm.scrollIntoView({behavior:SHOT?'auto':'smooth',block:innerWidth<1100?'start':'center'});setTimeout(()=>{const i=$('input',FS[n]);i&&i.focus({preventScroll:true})},700)});
go(0);

/* 更新画面で足した内容を反映する */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),AR={'長崎市':'ng','長与町':'ny','時津町':'tg','諫早市・大村市ほか':'om'};
const base={catch:$('[data-e=catch]').innerHTML,sub:$('[data-e=sub]').innerHTML,jc:jc.innerHTML,bc:$('#bc').innerHTML};
const FEED=(window.NURIKEN_DATA||{}).feed||[];let now_d={};
const apply=(d,live)=>{d=d||{};now_d=d;const T=d.text||{},H=$('[data-e=catch]');H.classList.toggle('still',!!live);H.style.fontSize='';
const nh=T.catch?T.catch.split('\n').filter(Boolean).slice(0,2).map(x=>`<span>${esc(x)}</span>`).join(''):base.catch;/* 変わったときだけ書きかえる */if((H.now||base.catch)!==nh)H.innerHTML=nh;H.now=nh;$('[data-e=sub]').innerHTML=T.sub?esc(T.sub).replace(/\n/g,'<br>'):base.sub;
if(T.catch){H.classList.add('fitc');const W=H.clientWidth,w=Math.max(...$$('span',H).map(x=>x.offsetWidth));H.classList.remove('fitc');if(w>W)H.style.fontSize=parseFloat(getComputedStyle(H).fontSize)*W/w*.99+'px'}
const nw=$('#news');nw.hidden=!d.news;$('span',nw).textContent=d.news||'';shut=!!d.shut;now();
jc.innerHTML=(d.cases||[]).map((c,i)=>`<li class="new" data-i="${i}" data-a="${AR[c.area]||'ng'}" data-w="${esc(c.work.replace('・',' '))}"><a href="#jirei"><figure><img src="${esc(c.img)}" alt=""></figure><div><h3><span>${esc(c.area==='諫早市・大村市ほか'?'':c.area)}</span> ${esc(c.name)}</h3><p>${esc(c.work)}塗装${c.memo?'　'+esc(c.memo):''}</p></div></a></li>`).join('')+base.jc;
$('#bc').innerHTML=[...(d.posts||[]).map((p,i)=>({...p,i})),...FEED].sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0).map(p=>`<li${p.url?'':` class="np" data-i="${p.i}"`}><a href="${p.url?esc(p.url):'#blog'}"><img src="${esc(p.img)}" alt=""><time>${esc(p.date)}</time><h3>${esc(p.title)}</h3></a></li>`).join('')+(FEED.length?'':base.bc);$$('#bc>li').forEach((l,i)=>{l.hidden=i>2;l.classList.remove('rv')});
if(d.cases&&d.cases[0]){st.a=AR[d.cases[0].area]||'ng';st.w='';$$('button[data-a]').forEach(x=>x.setAttribute('aria-selected',String(x.dataset.a===st.a)));$$('button[data-w]').forEach(x=>x.setAttribute('aria-pressed',String(!x.dataset.w)))}show()};
if(!SHOT){const d=window.NURIKEN_DATA||store.get('nk-koshin');if(d)apply(d)}
/* 更新画面でのせたものは、その場の小窓で開く */
const yo=$('#yomu');D.addEventListener('click',e=>{const a=e.target.closest('.np a,.new a');if(!a||!yo.showModal)return;e.preventDefault();const l=a.closest('li'),c=l.classList.contains('new'),x=(c?now_d.cases:now_d.posts)[+l.dataset.i];if(!x)return;
$('img',yo).src=x.img;$('time',yo).textContent=x.date||'';$('h2',yo).textContent=c?(x.area==='諫早市・大村市ほか'?'':x.area+' ')+x.name:x.title;$('.yb',yo).textContent=c?x.work+'塗装'+(x.memo?'\n'+x.memo:''):x.body||'';yo.showModal();yo.scrollTop=0});
yo.addEventListener('click',e=>{if(e.target===yo||e.target.closest('.yx,.btn'))yo.close()});
/* 更新の体験画面とのやりとり */
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data||!e.data.nk)return;const m=e.data;if(m.data)apply(m.data,m.live);if(m.to){const t=$(m.to);if(t){scrollTo({top:m.to==='#top'?0:Math.max(0,t.getBoundingClientRect().top+scrollY-(m.gap||140)),behavior:m.now?'auto':'smooth'});if(m.hit){const h=$(m.hit);if(h){h.classList.remove('hit');void h.offsetWidth;setTimeout(()=>h.classList.add('hit'),350)}}}}});
if(parent!==self){$$('.rv').forEach(e=>e.classList.add('on'));parent.postMessage({nkReady:1},location.origin)}
})();
