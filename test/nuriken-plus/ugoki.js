// 塗ると、ここまで変わります：ローラーが左下から右上へ走って、塗り終わると職人が現れる。絵を押すと、もう一度
(()=>{const n=document.getElementById('nr');if(!n)return;const Q=s=>n.querySelector(s),P=[...n.querySelectorAll('#pmk path')],C=Q('#rop'),ro=Q('#ro'),hu=Q('.hu');
if(new URLSearchParams(location.search).has('shot')||matchMedia('(prefers-reduced-motion:reduce)').matches||parent!==self)return;
const T=1900,L=C.getTotalLength(),J=P.map((_,i)=>.018*Math.sin(i*1.9)+.014*Math.sin(i*4.3+1)),ease=x=>x<.5?2*x*x:1-(-2*x+2)**2/2;let on=0;
const draw=p=>{P.forEach((e,i)=>e.style.strokeDashoffset=p>=1?0:Math.max(0,Math.min(1.06,1.06-p*1.06+J[i]*Math.sin(Math.PI*p)+.012)));const q=Math.min(L,L*p),a=C.getPointAtLength(Math.max(0,q-4)),b=C.getPointAtLength(Math.min(L,q+4)),s=2-1*Math.min(1,p*1.02);ro.setAttribute('transform',`translate(${(a.x+b.x)/2} ${(a.y+b.y)/2}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI+90}) scale(${s})`)};
const reset=()=>{n.classList.add('wait');n.classList.remove('done','up');draw(0)};
const run=()=>{if(on)return;on=1;reset();const t0=performance.now();const f=t=>{const x=Math.min(1,(t-t0)/T);draw(ease(x));if(x<1)requestAnimationFrame(f);else{n.classList.add('up');setTimeout(()=>{n.classList.add('done');setTimeout(()=>on=0,500)},330)}};requestAnimationFrame(f)};
reset();new IntersectionObserver(([e],o)=>{if(e.isIntersecting){o.disconnect();setTimeout(run,250)}},{threshold:innerWidth<1100?.7:.5}).observe(n);n.addEventListener('click',run)})();
// 家の問診票：印をつけると、選んだ様子がならび、判子が押される
(()=>{const s=document.getElementById('stp'),l=document.getElementById('sel');if(!s||!l)return;const B=[...document.querySelectorAll('.cs button')];let pv=null;const up=()=>{const S=B.filter(b=>b.getAttribute('aria-pressed')==='true'),n=S.length,k=S.map(b=>b.dataset.c),t=!n?'':k.includes('天井のしみ')?'お早めに<br>お電話を':n<3?'そろそろ<br>診断':'お早めに<br>診断';l.innerHTML=S.map(b=>`<span>${b.querySelector('span').textContent.replace(/[\u200b\u2060]/g,'')}</span>`).join('');s.classList.toggle('on',!!n);if(t!==pv){if(t)s.firstElementChild.innerHTML=t;s.classList.remove('pon');if(pv!==null&&t){void s.offsetWidth;s.classList.add('pon')}pv=t}};new MutationObserver(up).observe(B[0].closest('ul'),{subtree:true,attributes:true,attributeFilter:['aria-pressed']});up()})();
// お客様の手書き：画面に入ったら、書くように現れる
(()=>{const t=document.getElementById('tgj');if(!t)return;if(new URLSearchParams(location.search).has('shot')||matchMedia('(prefers-reduced-motion:reduce)').matches){t.classList.add('on');return}new IntersectionObserver(([e],o)=>{if(e.isIntersecting){t.classList.add('on');o.disconnect()}},{threshold:.6}).observe(t)})();
// スマホでは、文字の大きさの切りかえをメニューの中に置く
(()=>{const m=document.getElementById('sm'),f=document.querySelector('.ub .fs');if(!m||!f)return;const B=[...f.querySelectorAll('[data-fs]')],d=document.createElement('div');d.className='fsm';d.innerHTML='<span>文字の大きさ</span>'+B.map(b=>`<button type="button">${b.textContent}</button>`).join('');const y=()=>[...d.querySelectorAll('button')].forEach((b,i)=>b.setAttribute('aria-pressed',B[i].getAttribute('aria-pressed')));[...d.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{B[i].click();y()});y();const put=()=>{if(!d.isConnected)m.prepend(d)};put();new MutationObserver(put).observe(m,{childList:true})})();

// 流れ：聴診器の管が、受付から定期検診まで伸びていく
(()=>{const t=document.getElementById('nk6');if(!t)return;if(new URLSearchParams(location.search).has('shot')||matchMedia('(prefers-reduced-motion:reduce)').matches||parent!==self){document.documentElement.classList.add('shot');t.classList.add('on');return}new IntersectionObserver(([e],o)=>{if(e.isIntersecting){t.classList.add('on');o.disconnect()}},{rootMargin:'0px 0px -28% 0px'}).observe(t)})();

// スマホの下の案内：見出しを押すと、中のページが開く
document.querySelectorAll('.ff .fs2 b').forEach(b=>{const u=b.nextElementSibling;if(!u||u.tagName!=='UL')return;const f=()=>{if(innerWidth>1099)return;const v=b.classList.toggle('op');b.setAttribute('aria-expanded',String(v))};b.addEventListener('click',e=>{if(innerWidth>1099||e.target.closest('a'))return;f()});b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}});if(innerWidth<1100){b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-expanded','false')}});

// 事例2・3は、元の写真を2枚ならべて見せる。つまみの案内は、いちど動かしたら消す
(()=>{const b=document.getElementById('bx');if(!b)return;document.querySelectorAll('.bn button').forEach(x=>x.addEventListener('click',()=>{b.classList.toggle('two',x.dataset.b!=='u');b.classList.toggle('yo',x.dataset.b==='m')}));const f=()=>b.classList.add('mv');b.addEventListener('pointerdown',f,{once:true});b.querySelector('input').addEventListener('input',f,{once:true})})();

// 診る→処方→申し込む：問診票の印を、申込書に手書きで写す。どのボタンから進んでも、選んだ内容がそのまま入る
document.addEventListener('DOMContentLoaded',()=>{const m=document.getElementById('m9'),K=window.NKM,ul=document.querySelector('.cs');if(!m||!K||!ul)return;const B=[...ul.querySelectorAll('button')],au=new Set,P=m.querySelector('p');
let wa='';const up=()=>{const S=B.filter(b=>b.getAttribute('aria-pressed')==='true'),w=new Set(S.map(b=>K.MAP[b.dataset.c])),n=S.length+(wa?1:0),T=[...(wa?[wa+'が気になる']:[]),...S.map(b=>n>3?b.dataset.c:b.querySelector('span').textContent.replace(/[\u200b\u2060]/g,''))];m.hidden=!n;P.innerHTML=T.map((x,i)=>`<span style="--i:${i}">${x}</span>`).join('');P.classList.toggle('m2',n>3);
K.fm.querySelectorAll('[name=where]').forEach(x=>{if(w.has(x.value)&&!x.checked){x.checked=true;au.add(x.value)}else if(!w.has(x.value)&&au.has(x.value)){x.checked=false;au.delete(x.value)}});const e=K.fm.elements.memo;if(!e.value||/^気になる様子：/.test(e.value))e.value=n?'気になる様子：'+[...(wa?[wa]:[]),...S.map(b=>b.dataset.c)].join('、'):''};
// 家の絵の輪から「診てもらう」で進んだときも、手書きで写す
{const q=document.getElementById('pp'),a=q&&q.querySelector('.btn');if(a)a.addEventListener('click',()=>{wa=q.dataset.t||'';up();m.classList.remove('on');void m.offsetWidth})}
new MutationObserver(up).observe(ul,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});up();
if(new URLSearchParams(location.search).has('shot')||matchMedia('(prefers-reduced-motion:reduce)').matches)m.classList.add('on');else new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting)m.classList.add('on')}),{threshold:.6}).observe(m)});
