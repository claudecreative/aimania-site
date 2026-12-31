(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches,sp=()=>innerWidth<=1060;
const JA={};$$('[data-t]').forEach(e=>JA[e.dataset.t]??=e.innerHTML);let L='ja';const T=k=>(L=='ja'?JA:TX[L])[k]??JA[k]??JX[k],LI=()=>({ja:0,en:1,zh:2})[L],V=v=>Array.isArray(v)?v[LI()]:v;

/* 写真 ⇄ 設計図 */
let zi=0;const zt=s=>s.replace(/\[\[(.*?)\|(.*?)\|(.*?)\]\]/g,(_,a,b,c)=>[a,b,c][LI()]),dw=n=>{const q=Z[n],[l,t,r,b]=q.m;return `<svg class="zs" aria-hidden="true" viewBox="${-l} ${-t} ${q.w+l+r} ${q.h+t+b}" style="left:${-l/q.w*100}%;top:${-t/q.h*100}%;width:${(q.w+l+r)/q.w*100}%;height:${(q.h+t+b)/q.h*100}%">${zt(q.s).replace(/(id="|url\(#)z/g,'$1z'+(++zi)+'_')}</svg>`},
src=(r,bp)=>$$('img[data-p]',r).forEach(i=>{const n=i.dataset.p,z=bp&&Z[n];i.src='p/'+n+(bp&&!z?'_l':'')+'.webp';if(z){i.style.visibility='hidden';$('.zs',i.parentNode)?.remove();i.insertAdjacentHTML('afterend',dw(n))}}),CM=$$('.cmp').map(c=>{const a=$('.lay',c);a.classList.add('ph');const b=a.cloneNode(true);b.className='lay bp';b.setAttribute('aria-hidden','true');$$('[id]',b).forEach(e=>e.removeAttribute('id'));c.append(b);src(a);src(b,1);
const h=document.createElement('div');h.className='hdl';h.tabIndex=0;h.setAttribute('role','slider');h.setAttribute('aria-valuemin',0);h.setAttribute('aria-valuemax',100);h.innerHTML='<span><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg></span>';c.append(h);
const o={c,a,b,x:+c.dataset.x,raf:0,set(v){o.x=v=Math.max(0,Math.min(100,v));c.style.setProperty('--x',v+'%');h.setAttribute('aria-valuenow',Math.round(v))},go(v,ms=900){cancelAnimationFrame(o.raf);if(RM)return o.set(v);const f=o.x,t=performance.now();(function s(n){const k=Math.min(1,Math.max(0,(n-t)/ms)),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;o.set(f+(v-f)*e);if(k<1)o.raf=requestAnimationFrame(s)})(t)}};
let d=null;const at=e=>{const r=c.getBoundingClientRect();return(e.clientX-r.left)/r.width*100};c.addEventListener('pointerdown',e=>{if(e.button)return;d={x:e.clientX,m:0,h:h.contains(e.target)}});addEventListener('pointermove',e=>{if(!d)return;if(!d.m&&Math.abs(e.clientX-d.x)<5)return;d.m=1;cancelAnimationFrame(o.raf);o.set(at(e));$('.tip')?.classList.add('off')});const up=e=>{if(d&&!d.m&&e.type=='pointerup'&&!d.h){o.go(at(e),500);$('.tip')?.classList.add('off')}d=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);
h.onkeydown=e=>{const k={ArrowLeft:-5,ArrowRight:5}[e.key];if(k){e.preventDefault();o.set(o.x+k)}};o.set(o.x);return o}),HC=CM[0];
/* 見えたとき、線が1回だけ走る */
if(!RM){CM.forEach(o=>o.set(100));const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const o=CM.find(q=>q.c==e.target);io.unobserve(e.target);if(!o.lock)setTimeout(()=>o.go(+o.c.dataset.x,o==HC?2000:1500),o==HC?900:250)}),{threshold:.4});CM.forEach(o=>io.observe(o.c))}
/* シリーズごとの商品 */
const SR=$$('.s[id]').map((s,i)=>({s,i,k:0,cm:CM.find(o=>s.contains(o.c))}));
const show=(r,anim)=>{const p=PR[r.i][r.k],{a,b,c}=r.cm,H=c.clientHeight,W=c.clientWidth;[a,b].forEach((l,q)=>{const st=$('.st',l),n=st.cloneNode(false);n.classList.toggle('two',!p.box&&p.im.length>1);n.classList.toggle('bxv',!!p.box);if(!anim)n.style.animation='none';n.innerHTML=(q?`<div class="sheet"><table><tr><th>${V(TB.a)}</th><td colspan="3">${V(p.n)}</td></tr><tr><th>${V(TB.b)}</th><td>${p.no}</td><th>${V(TB.c)}</th><td>${V(TB.g)}</td></tr><tr><th>${V(TB.d)}</th><td>${V(MT[p.mt])}</td><th>${V(TB.e)}</th><td>mm</td></tr></table></div>`:'')+(p.box?boxSVG(p.box,q):p.im.map(([m,k],j)=>`<div class="it"><img data-p="${m}" alt="${q?'':p.n[LI()]}"></div>`).join(''));st.replaceWith(n);src(n,q);
if(!p.box)$$('.it',n).forEach((e,j)=>{const im=$('img',e),f=()=>{const R=im.naturalWidth/im.naturalHeight;if(!R)return;const w=W*(p.im.length>1?.26:p.im[j][0]=='adv'?.56:.66);e.style.height=Math.min(H*p.im[j][1],w/R)+'px'};im.complete&&im.naturalWidth?f():im.onload=f})});
if(!r.dt){$('.tabs',r.s).innerHTML=PR[r.i].map((q,j)=>`<button aria-pressed="${j==r.k}">${q.n[LI()]}</button>`).join('');$$('.tabs button',r.s).forEach((q,j)=>q.onclick=()=>{r.k=j;show(r,1);$$('.tabs button',r.s)[j].focus({preventScroll:true});r.cm.set(100);r.cm.go(50,1100)});}
$('.sp tbody',r.s).innerHTML=p.sp.map(([k,v])=>`<tr><th scope="row">${V(K[k])}</th><td>${V(v)}</td></tr>`).join('')};

let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=rw){rw=innerWidth;SR.forEach(r=>(r.dt||r.s.classList.contains('on'))&&show(r))}});
const nmc=(a,j)=>a[LI()]??a[1]??a[0],by=k=>CAT.find(r=>r[0]==k),nm=r=>L=='ja'?r[3]:r[4],cat=k=>CG.find(c=>c[0]==k),bxs=k=>boxSVG([PR[0][0].box,PR[0][1].box,PR[4][0].box][+k.slice(3)],0),pic=(k,c='',lz=1)=>/^box/.test(k)?bxs(k):`<img src="c/${k}.webp" alt="" width="640" height="640"${lz?' loading="lazy"':''}>`;
const PL='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',CK='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5"/></svg>';

/* 相談リスト（この端末の、このページを見ている間だけ覚えます） */
let pk=[];try{pk=JSON.parse(sessionStorage.getItem('wj-list')||'[]').filter(by)}catch{}
const save=()=>{try{sessionStorage.setItem('wj-list',JSON.stringify(pk))}catch{}$$('.lst b,.ln2').forEach(b=>b.textContent=pk.length);$$('.ad[data-k]').forEach(b=>{const o=pk.includes(b.dataset.k);if((b.getAttribute('aria-pressed')=='true')!=o||!b.innerHTML){b.setAttribute('aria-pressed',o);b.innerHTML=o?CK:PL}b.setAttribute('aria-label',nm(by(b.dataset.k))+'：'+T(o?'added':'add'))});$$('[data-tx]').forEach(b=>b.textContent=T(pk.includes(b.dataset.tx)?'added':'add'));list()},
tog=k=>{const o=pk.includes(k);pk=o?pk.filter(q=>q!=k):[...pk,k];save();if(!o){const l=$('.lst');l.classList.remove('bump');void l.offsetWidth;l.classList.add('bump')}},
list=()=>{$('#pk').innerHTML=pk.length?pk.map(k=>`<li>${/^box/.test(k)?'<i>'+bxs(k)+'</i>':pic(k)}<span>${nm(by(k))}</span><button type="button" data-rm="${k}" aria-label="${nm(by(k))}：${T('rm')}">×</button></li>`).join(''):`<li class="em">${T('emp')}</li>`;$$('#pk [data-rm]').forEach(b=>b.onclick=()=>tog(b.dataset.rm))};
document.addEventListener('click',e=>{const a=e.target.closest('.ad[data-k],[data-tx]');if(a){e.preventDefault();tog(a.dataset.k||a.dataset.tx)}const v=e.target.closest('[data-qv]');if(v)quick(v.dataset.qv)});
const bd=r=>[...r[5]].map(c=>`<span class="${c=='n'?'nn':''}">${T(c)}</span>`).join(''),qv=$('#qv');let qk='';
const quick=k=>{qk=k;const r=by(k);$('.qvb').innerHTML=`<div class="ql">${pic(k,'',0)}</div><div class="qr"><p class="bdg">${bd(r)}</p><p>${nmc(cat(r[1])[3])}</p><h2>${nm(r)}</h2><p>${T('qn')}</p><button class="bt red" data-tx="${k}"></button></div>`;save();if(!qv.open)qv.showModal()};qv.onclick=e=>e.target==qv&&qv.close();

/* 商品カード */
const card=(r,i,big)=>{const k=r[0],n=nm(r),D=DT[k],B=big&&r[6],tag=D?`a href="item.html?p=${k}"`:`button type="button" data-qv="${k}"`,e=D?'a':'button';
return `<li class="${B?'big1':''}" style="animation-delay:${Math.min(i,14)*28}ms">${r[5]?`<div class="bg1">${bd(r)}</div>`:''}<${tag} class="im" tabindex="-1" aria-hidden="true">${B?`<span class="ph1">${B.map(m=>`<span class="it ${B.length<2?'wd':''}"><img src="p/${m}.webp" alt="" loading="lazy"></span>`).join('')}</span><span class="bp1">${B.map(m=>`<span class="it ${B.length<2?'wd':''}"><img src="p/${m}.webp" alt="" loading="lazy" style="visibility:hidden">${dw(m)}</span>`).join('')}</span>`:pic(k)}</${e}><div class="tt"><p class="ct">${nmc(cat(r[1])[3])}</p><${tag} class="nm1">${n}</${e}><button type="button" class="ad" data-k="${k}"></button></div></li>`};
/* 指で見る画面では、真ん中に来たときに設計図へ変わる */
const see=!RM&&matchMedia('(hover:none)').matches?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('see',e.isIntersecting)),{rootMargin:'-42% 0px -42% 0px'}):0;

const gr=$('#list .gr');let fc='',fs='';
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ぁ-ん]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/[\s・／/（）()［］\[\]]/g,'');
const draw=()=>{if(!gr)return;const q=norm($('#q').value),R=CAT.filter(r=>(!fc||r[1]==fc)&&(!fs||r[2]==fs)&&(!$('#nw').checked||r[5].includes('n'))&&(!q||norm([r[3],r[4],...cat(r[1])[3],...(SG[r[2]]||[])].join(' ')).includes(q)));
gr.innerHTML=R.map((r,i)=>card(r,i,1)).join('');$('.hit').innerHTML=`<b>${R.length}</b>${T('hit')}`;$('.nil').style.display=R.length?'none':'block';see&&$$('.big1',gr).forEach(e=>see.observe(e));save()};
const tabs=()=>{if(!gr)return;$('.cg').innerHTML=[['',494,'',JX.allc]].map(()=>`<button data-c="" aria-pressed="${!fc}"><i>494</i><span>${T('allc')}</span><small>&nbsp;</small></button>`).join('')+CG.map(([k,n,p,l])=>`<button data-c="${k}" aria-pressed="${fc==k}">${p=='box'?`<i>${bxs('box0')}</i>`:`<img src="c/${p}.webp" alt="" width="74" height="74">`}<span>${nmc(l)}</span><small>${n}</small></button>`).join('');
$('.sf').innerHTML=`<button data-s="" aria-pressed="${!fs}">${T('alls')}</button>`+Object.entries(SG).map(([k,l])=>`<button data-s="${k}" aria-pressed="${fs==k}">${nmc(l)}</button>`).join('');
$$('.cg button').forEach(b=>b.onclick=()=>{fc=b.dataset.c;fs='';sel();draw()});$$('.sf button').forEach(b=>b.onclick=()=>{fs=b.dataset.s;fc='';sel();draw()})},
sel=()=>{$$('.cg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==fc));$$('.sf button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s==fs))},
toList=()=>$('#list').scrollIntoView({behavior:RM?'instant':'smooth'});
$('.sch').onsubmit=e=>{e.preventDefault();if(gr){toList();$('#q').blur()}else location.href='index.html?q='+encodeURIComponent($('#q').value)+'#list'};
if(gr){let tm;$('#q').oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>{fc=fs='';sel();draw();if(scrollY<$('#list').offsetTop-300)toList()},160)};$('#nw').onchange=draw;const u=new URLSearchParams(location.search);$('#q').value=u.get('q')||'';fc=cat(u.get('c'))?u.get('c'):''}
$('#fcat').innerHTML='';const foot=()=>{$('#fcat').innerHTML=CG.map(c=>`<a href="index.html?c=${c[0]}#list">${nmc(c[3])}</a>`).join('')};

/* お知らせと営業日 */
const info=()=>{const l=$('.nl');if(!l)return;l.innerHTML=NEWS.map(([d,t,p])=>`<li><time>${d}</time><span class="${p?'':'pd'}">${T(p?'prod':'info')}</span><p>${t}</p></li>`).join('');
const w=[['日','月','火','水','木','金','土'],['S','M','T','W','T','F','S'],['日','一','二','三','四','五','六']][LI()];$('.mo').innerHTML=[[2026,12,[5,6,12,13,19,20,26,27,30,31]],[2027,1,[1,2,3,4,9,10,11,16,17,23,24,30,31]]].map(([y,m,f])=>{const s=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate();let h='';for(let i=0;i<s+n;i++){if(i%7==0)h+='<tr>';const d=i-s+1;h+=d>0?`<td class="${f.includes(d)?'f':''}">${d}</td>`:'<td></td>'}return `<table><caption>${L=='en'?new Date(y,m-1).toLocaleString('en',{month:'long',year:'numeric'}):y+'年'+m+'月'}</caption><thead><tr>${w.map(d=>`<th>${d}</th>`).join('')}</tr></thead><tbody>${h}</tbody></table>`}).join('')};

/* 代表シリーズの切り替え */
let sn=2;const ser=()=>{const t=$('.srt');if(!t)return;t.innerHTML=SN[L].map((n,i)=>`<button aria-pressed="${i==sn}">${n}</button>`).join('');$$('button',t).forEach((b,i)=>b.onclick=()=>{sn=i;ser()});SR.forEach((r,i)=>r.s.classList.toggle('on',i==sn));show(SR[sn])};

if($('.sh-tb')){/* 売り場の例：レジ横・平台・壁いっぱい */
const SH=[[3],[1,2,3],[0,1,2,3,4]],bt=$$('.sh-tb button'),im=$$('.sh-ph img');let sk=0,tn=23,tf=0;
const cnt=v=>{cancelAnimationFrame(tf);const f=tn,t=performance.now(),e=$('#tot');if(RM||f==v){tn=v;e.textContent=v;return}(function s(n){const k=Math.min(1,Math.max(0,(n-t)/700));tn=Math.round(f+(v-f)*(1-(1-k)**3));e.textContent=tn;if(k<1)tf=requestAnimationFrame(s)})(t)};
const upd=()=>{im.forEach((q,i)=>q.classList.toggle('on',i==sk));bt.forEach((q,i)=>q.setAttribute('aria-pressed',i==sk));$('.sh-ln').style.translate=sk*100+'%';cnt(SH[sk].reduce((a,i)=>a+CT[i],0));$('#rs').textContent=RS[L][sk]};
let tch=0;bt.forEach((b,i)=>b.onclick=()=>{sk=i;tch=1;upd()});
/* はじめて見えたとき、1回だけ順に広がる */
if(!RM)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();im.forEach(q=>q.loading='eager');[1,2].forEach(i=>setTimeout(()=>{if(!tch){sk=i;upd()}},i*1900))},{threshold:.55}).observe($('.sh-ph'));

window.__upd=upd;$('#bk').onclick=()=>open()}
if($('.mq'))/* 最後の行列 */
{const m=['zero_0','mirai','super_0','aqua_1','advbox','shibuya_0','wide','blacks_0','att_0','brushless_1','adv','super_1','zero_1','mirai2','aqua_2','att_1'],s=new Set(['mirai','advbox','wide','adv','mirai2','att_0','att_1']);$('.mq div').innerHTML=[...m,...m].map(n=>`<img class="${s.has(n)?'q':''}" src="p/${n}.webp" alt="" loading="lazy">`).join('')}


/* 詳細ページ */
let dk='';if($('.dtl')){const u=new URLSearchParams(location.search).get('p');dk=DT[u]?u:'zero';const[a,b]=DT[dk],r={s:$('.di'),i:a,k:b,dt:1,cm:CM[0]};SR.push(r)}
const det=()=>{if(!dk)return;const r=by(dk),p=PR[DT[dk][0]][DT[dk][1]];document.title=nm(r)+'｜'+(L=='ja'?'株式会社ワイルドワンジャパン':'WILD ONE JAPAN');$('.dc').textContent=nmc(cat(r[1])[3]);$('.dn1').textContent=nm(r);$('.bdg').innerHTML=bd(r);$('.no1').textContent=p.no=='—'?'':p.no;$('#ad').dataset.tx=dk;
const S=CAT.filter(q=>q[0]!=dk&&(q[2]==r[2]||q[1]=='car')),f=S.filter(q=>/supatt|at\d|nctl|harness|micro/.test(q[0])),o=[...f,...S.filter(q=>!f.includes(q))].slice(0,innerWidth>1320?5:4);$('.g1').innerHTML=o.map((q,i)=>card(q,i)).join('');show(SR[0])};

/* 相談 */
const dg=$('#dg'),open=()=>{list();$('#dn').classList.remove('on');dg.showModal()};
$$('.ask').forEach(b=>b.onclick=open);$('#sd').onclick=()=>$('#dn').classList.add('on');dg.onclick=e=>e.target==dg&&dg.close();
const bg=$('.bg'),nv=$('#nv'),mn=v=>{bg.setAttribute('aria-expanded',v);nv.classList.toggle('on',v)};bg.onclick=()=>mn(bg.getAttribute('aria-expanded')!='true');nv.onclick=()=>mn(false);

/* 3か国語 */
const lang=l=>{L=l;try{sessionStorage.setItem('wj-l',l)}catch{}document.documentElement.lang=l=='zh'?'zh-Hans':l;$$('[data-t]').forEach(e=>e.innerHTML=T(e.dataset.t));$('#q').placeholder=T('ph1');$('#q').setAttribute('aria-label',T('ph1'));$$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==l));CM.forEach(o=>$('.hdl',o.c).setAttribute('aria-label',(l=='en'?'Photo / Drawing':l=='zh'?'照片 / 图纸':'写真 / 設計図')));tabs();draw();foot();info();ser();det();window.__upd?.();save();if(qv.open)quick(qk)};
$$('.lang button').forEach(b=>b.onclick=()=>lang(b.dataset.l));let l0='ja';try{l0=sessionStorage.getItem('wj-l')||'ja'}catch{}lang(l0);if(location.search&&gr&&location.hash=='#list')toList()})();
