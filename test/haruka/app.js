const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const hd=$('#hd'),sc=()=>hd.classList.toggle('on',scrollY>40||!$('.hero'));addEventListener('scroll',sc,{passive:true});sc();
const mb=$('#mb'),mn=$('#mn'),menu=o=>{document.documentElement.classList.toggle('mo',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く')};
mb.onclick=()=>menu(!document.documentElement.classList.contains('mo'));$$('a',mn).forEach(a=>a.onclick=()=>menu(false));addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});
$$('.q').forEach(q=>{const b=$('button',q);b.onclick=()=>{const o=q.classList.toggle('op');b.setAttribute('aria-expanded',o)}});

/* コピー */
const put=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){const i=document.createElement('textarea');i.value=t;document.body.append(i);i.select();const ok=document.execCommand('copy');i.remove();return ok}};
$$('.cp').forEach(b=>b.onclick=async()=>{const ok=await put(b.dataset.copy=='memo'?$('#mm').value:'hello@haruka-design.example'),s=b.nextElementSibling;b.focus({preventScroll:true});s.textContent=ok?'コピーしました':'長押しでコピーしてください';s.classList.add('on');clearTimeout(b.t);b.t=setTimeout(()=>s.classList.remove('on'),2200)});
/* 相談メモ */
const S={q:[],tr:'',own:false},mm=$('#mm');
function memo(){if(!mm||S.own)return;const w=$$('[name=w]:checked').map(x=>x.value),t=$('[name=t]:checked');const l=['HARUKA Design Works 御中','','サイトを見て、ご相談したく連絡しました。'];if(w.length)l.push('つくりたいもの：'+w.join('、'));if(S.q.length)l.push('困っていること：',...S.q.map(x=>'・'+x));if(S.tr)l.push('好みのイメージ：'+S.tr);if(t)l.push('時期：'+t.value);l.push('','一度お話を聞いていただけますか。');mm.value=l.join('\n');fit()}
const fit=()=>{mm.style.height='auto';mm.style.height=Math.max(224,mm.scrollHeight+4)+'px'};
if(mm){memo();document.fonts&&document.fonts.ready.then(fit);addEventListener('resize',fit);mm.addEventListener('input',()=>{S.own=true;fit()});$$('[name=w],[name=t]').forEach(x=>x.onchange=()=>{S.own=false;memo()});
$$('.kc button').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',o);S.q=$$('.kc button[aria-pressed=true]').map(x=>x.dataset.q);S.own=false;memo();$('#kn').textContent=S.q.length?`選んだ${S.q.length}つを、相談メモで見る`:'相談メモを見る'})}
/* ためしに、つくってみる */
const G={cafe:{n:'カフェ',b:'こもれび珈琲',u:'komorebi-coffee.example',v:['Menu','Beans','Access'],h:'朝の光と、\n一杯の珈琲。',p:'駅へ向かう道の途中に、小さな灯りがともります。',c:'メニューを見る',i:'kissa',t:['drip','cake','utsuwa']},hana:{n:'花屋',b:'花と、まち',u:'hanato-machi.example',v:['Flower','Gift','Access'],h:'きょうの花を、\n一輪から。',p:'季節の枝ものと切り花を、毎朝入れかえています。',c:'きょうの花を見る',i:'hana',t:['ichiba','meishi','watasu']},pan:{n:'パン屋',b:'麦と火',u:'mugi-to-hi.example',v:['Bread','Calendar','Access'],h:'焼きたては、\n朝の八時。',p:'石窯で焼く田舎パンと、毎日の食パン。',c:'焼き上がりを見る',i:'pan_tana',t:['pan','cake','drip']},utsu:{n:'うつわの店',b:'土の工房',u:'tsuchi-kobo.example',v:['Shop','Class','Access'],h:'毎日つかう、\nいい器。',p:'手になじむ形を、ろくろでひとつずつ。',c:'うつわを見る',i:'utsuwa',t:['togei_s','drip','cake']}},MN={1:'しずか',2:'あかるい',3:'きりっと'},CN={'#C8643C':'テラコッタ','#4B6B4F':'深い緑','#2C4E7C':'藍','#A8741A':'からし'};
const hl=$('#hl');function mk(){const r=n=>$(`[name=${n}]:checked`).value,g=G[r('g')],m=r('m'),c=r('c');let h=hl.value.trim()?hl.value.trim().replace(/、(?=.)/,'、\n'):g.h;if(hl.value.trim()&&!h.includes('\n')&&h.length>8)h=h.slice(0,Math.ceil(h.length/2))+'\n'+h.slice(Math.ceil(h.length/2));$('#ur').textContent=g.u;$$('.mk').forEach(e=>{e.className='mk s'+m;e.style.setProperty('--c',c);$('.n b',e).textContent=g.b;$$('.n i',e).forEach((x,i)=>{x.textContent=g.v[i];x.style.fontStyle='normal'});$('.h',e).textContent=h;{const n=Math.max(...h.split('\n').map(l=>l.length)),q=!!e.closest('.ph2');$('.h',e).style.fontSize=(q?Math.min(10.5,84/n):{1:Math.min(4.7,31/n),2:Math.min(5.2,42/n),3:Math.min(6.2,44/n)}[m])+'cqw'};$('.p',e).textContent=g.p;$('.bn',e).textContent=g.c;$('.im img',e).src=`img/${g.i}.jpg`;$$('.t3 img',e).forEach((x,i)=>x.src=`img/${g.t[i]}.jpg`)});return`${g.n}、${MN[m]}、${CN[c]}`+(hl.value.trim()?`、見出し「${hl.value.trim()}」`:'')}
if(hl){mk();$$('.lab input').forEach(x=>x.addEventListener('input',mk));$('#om').onclick=()=>{['g','m','c'].forEach(n=>{const a=$$(`[name=${n}]`),o=a.findIndex(x=>x.checked);let k;do k=Math.random()*a.length|0;while(k==o);a[k].checked=true});mk()};$('#tm').onclick=e=>{S.tr=mk();S.own=false;memo();const t=e.target,o='この組み合わせを相談メモに入れる';t.textContent='相談メモに入れました';setTimeout(()=>t.textContent=o,2200)}}
/* 流れる写真・切りかわる写真・映像 */
const sp=$('.strip button');if(sp)sp.onclick=()=>{const o=$('.strip').classList.toggle('st');sp.textContent=o?'動かす':'止める'};
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,c1=$$('.c1 img');if(c1.length&&!rm){let k=0;setInterval(()=>{c1[k].classList.remove('on');k=(k+1)%c1.length;c1[k].classList.add('on')},3200)}if(rm)$$('video[autoplay]').forEach(v=>v.pause());
const vo=new IntersectionObserver(l=>l.forEach(e=>{e.isIntersecting&&!rm?e.target.play().catch(()=>{}):e.target.pause()}),{threshold:.3});$$('[data-v]').forEach(v=>vo.observe(v));
/* 出てくる動き・流れの線 */
const ro=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(e=>ro.observe(e));
const fo=$('.fw ol');if(fo){const f=()=>{const r=fo.getBoundingClientRect(),g=Math.max(0,Math.min(1,(innerHeight*.85-r.top)/(innerHeight*.6)));fo.style.setProperty('--g',g);$$('li',fo).forEach((l,i)=>l.classList.toggle('on',g>=i*.2+.02))};addEventListener('scroll',f,{passive:true});f()}
$$('.fl button').forEach(b=>b.onclick=()=>{$$('.fl button').forEach(x=>x.setAttribute('aria-pressed',x==b));$$('.wk li').forEach(l=>l.hidden=b.dataset.c&&l.dataset.c!=b.dataset.c)});

/* 旅する丸：見出しの「。」→ 6つの仕事 */
const ob=$('#ob'),st=$('.st');if(ob&&st){
 const im=$$('img',ob),sn=$$('.sn'),N=sn.length,e=x=>x<0?0:x>1?1:x*x*(3-2*x),L=(a,b,t)=>a+(b-a)*t;
 const PC=[[.605,.50,.82],[.40,.48,.80],[.61,.50,.84],[.39,.50,.83],[.605,.49,.82],[.39,.50,.85]],SPX=[[.66,.33],[.36,.33],[.66,.33],[.36,.33],[.66,.33],[.36,.33]];
 const pose=i=>innerWidth>820?{x:PC[i][0]*innerWidth,y:PC[i][1]*innerHeight,d:PC[i][2]*Math.min(innerHeight,innerWidth*.62)}:{x:SPX[i][0]*innerWidth,y:SPX[i][1]*innerHeight,d:Math.min(innerWidth*.86,innerHeight*.52)};
 let cur=null,slot=0,ts=0,raf=0;
 const per=()=>$$('.h2 .o').find(o=>o.offsetWidth>0);
 function frame(){raf=0;const vh=innerHeight,r=st.getBoundingClientRect(),o=per().getBoundingClientRect(),tot=r.height-vh;let x,y,d,rot=0,a=0,b=0,k=0;
  if(r.top>0){const t=e(1-r.top/vh),q=pose(0);x=L(o.left+o.width/2,q.x,t);y=L(o.top+o.height/2,q.y+r.top*(1-t)*0,t);d=L(o.width,q.d,t);rot=t*200;a=b=0;if(r.top>vh*.92){a=b=slot}sn.forEach((s,i)=>s.style.visibility=i?'hidden':'visible')}
  else{const p=Math.min(N-1e-4,Math.max(0,-r.top/tot*N)),i=Math.floor(p),u=p-i;a=i;b=Math.min(N-1,i+1);k=i<N-1?e((u-.62)/.38):0;const A=pose(a),B=pose(b);x=L(A.x,B.x,k);y=L(A.y,B.y,k)-Math.sin(k*Math.PI)*vh*.05;d=L(A.d,B.d,k)*(1-Math.sin(k*Math.PI)*.42);rot=200+i*160+u*26+k*134;y+=Math.min(0,r.bottom-vh);
   sn.forEach((s,j)=>{s.style.visibility=j==a||(j==b&&k>0)?'visible':'hidden';s.style.clipPath=j<=a?'none':j==b&&k>0?`circle(${(k*1.35*Math.hypot(innerWidth,vh)).toFixed(0)}px at ${x.toFixed(0)}px ${(y-Math.min(0,r.bottom-vh)).toFixed(0)}px)`:'circle(0px at 0 0)';s.style.pointerEvents=(j==a&&k<.5)||(j==b&&k>=.5)?'auto':'none';s.inert=!((j==a&&k<.5)||(j==b&&k>=.5))})}
  ob.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${rm?0:rot.toFixed(1)}deg) scale(${(d/900).toFixed(4)})`;ob.style.visibility=r.bottom<-vh*.2?'hidden':'visible';im.forEach((g,i)=>g.style.opacity=i==a?(a==b?1:1-e((k-.5)/.12)):i==b?e((k-.42)/.1):0)}
 const req=()=>{if(!raf)raf=requestAnimationFrame(frame)};addEventListener('scroll',req,{passive:true});addEventListener('resize',req);document.fonts.ready.then(()=>{frame();dispatchEvent(new Event('resize'));ob.classList.add('go')});
 if(!rm)setInterval(()=>{if(st.getBoundingClientRect().top>innerHeight*.92){slot=(slot+1)%N;req()}},900)}
/* 投げられる丸 */
const bx=$('.mr2');if(bx){const as=$$('a',bx),B=[];let W,H,Lm;const R=[.072,.080,.064,.074,.084,.090,.060,.068];
 const size=()=>{W=bx.clientWidth;H=bx.clientHeight;const sp=W<820;Lm=sp?0:W*.30;const hb=$('.h2 h1').offsetTop+$('.h2 h1').offsetHeight,cap=Math.max(34,(H-hb-(sp?92:14))*(sp?.235:.262));as.forEach((a,i)=>{const r=Math.min(R[i]*W*(sp?1.8:1),cap*(.86+R[i]*2));B[i]=B[i]||{};B[i].r=r;a.style.width=a.style.height=r*2+'px'})};size();
 B.forEach((o,i)=>{o.x=Lm+(W-Lm)*((i*.37+.12)%1)*.86+o.r;o.y=-o.r-i*H*.13;o.vx=(i%2?1:-1)*60;o.vy=0;o.a=i*40;o.w=0;o.on=false});addEventListener('resize',size);
 const fl=()=>H-(W<820?92:14);let hd=null,lt=0,live=true,mv=0;
 as.forEach((a,i)=>{a.addEventListener('pointerdown',ev=>{if(ev.button)return;hd=B[i];hd.on=true;mv=0;hd.px=ev.clientX;hd.py=ev.clientY;hd.t=performance.now();if(ev.pointerType=='mouse')a.setPointerCapture(ev.pointerId);as.forEach((q,j)=>q.style.zIndex=j==i?5:1)});
  a.addEventListener('pointermove',ev=>{const o=B[i];if(hd!=o)return;const n=performance.now(),dt=Math.max(8,n-o.t)/1000,dx=ev.clientX-o.px,dy=ev.clientY-o.py;mv+=Math.hypot(dx,dy);if(mv>6){o.x+=dx;o.y+=dy;o.vx=o.vx*.5+dx/dt*.5;o.vy=o.vy*.5+dy/dt*.5}o.px=ev.clientX;o.py=ev.clientY;o.t=n});
  const up=()=>{if(hd!=B[i])return;hd.on=false;hd.vx=Math.max(-2600,Math.min(2600,hd.vx));hd.vy=Math.max(-2600,Math.min(2600,hd.vy));hd=null};a.addEventListener('pointerup',up);a.addEventListener('pointercancel',up);a.addEventListener('click',ev=>{if(mv>6){ev.preventDefault()}});a.addEventListener('dragstart',ev=>ev.preventDefault())});
 const step=dt=>{B.forEach(o=>{if(o.on)return;o.vy+=2300*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;const f=fl();if(o.y+o.r>f){o.y=f-o.r;if(o.vy>0)o.vy*=-.42;if(Math.abs(o.vy)<40)o.vy=0;o.vx*=1-1.6*dt;o.w=o.vx/o.r*57.3}if(o.x-o.r<0){o.x=o.r;o.vx=Math.abs(o.vx)*.6}if(o.x+o.r>W){o.x=W-o.r;o.vx=-Math.abs(o.vx)*.6}if(Lm&&o.y+o.r>H*.6&&o.x-o.r<Lm){o.vx+=5200*dt;if(o.vx>420)o.vx=420}o.a+=o.w*dt;o.w*=1-.4*dt});
  for(let q=0;q<3;q++)for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,m=(a.r+b.r)*.985-d;if(m<=0)continue;const nx=dx/d,ny=dy/d,ma=a.on?0:1/(a.r*a.r),mb=b.on?0:1/(b.r*b.r),s=ma+mb||1;a.x-=nx*m*ma/s;a.y-=ny*m*ma/s;b.x+=nx*m*mb/s;b.y+=ny*m*mb/s;const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0&&!q){const J=-(1.25)*v/s;a.vx-=J*ma*nx;a.vy-=J*ma*ny;b.vx+=J*mb*nx;b.vy+=J*mb*ny;const tv=((b.vx-a.vx)*-ny+(b.vy-a.vy)*nx)*.2;a.w+=tv/a.r*20;b.w+=tv/b.r*20}}};
 const draw=()=>as.forEach((a,i)=>{const o=B[i];a.style.transform=`translate(${(o.x-o.r).toFixed(1)}px,${(o.y-o.r).toFixed(1)}px)`;a.firstElementChild.style.transform=`rotate(${o.a.toFixed(1)}deg)`});
 if(rm){for(let i=0;i<900;i++)step(1/120);draw()}else{new IntersectionObserver(l=>live=l[0].isIntersecting).observe(bx);const loop=n=>{requestAnimationFrame(loop);const dt=Math.min(.033,(n-lt)/1000);lt=n;if(!live||window.__hold)return;step(dt/2);step(dt/2);draw()};requestAnimationFrame(n=>{lt=n;loop(n)})}
 window.__pile=n=>{for(let i=0;i<n;i++)step(1/120);draw()}}
/* さいごの丸がひろがる */
const ct=$('.ct');if(ct&&!rm){const f=()=>{const r=ct.getBoundingClientRect(),t=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.55)));ct.style.setProperty('--r',(.05+.95*Math.pow(t,1.7)).toFixed(3))};addEventListener('scroll',f,{passive:true});f()}
