// AI mania inc.「サイトの試着室」
(()=>{
const D=document,E=D.documentElement,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],SHOT=/[?&]shot/.test(location.search),CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
E.classList.remove('no-js');E.classList.add('js');if(SHOT)E.classList.add('shot');
/* カーテン */
const ft=$('.ft');if(ft){const open=()=>ft.classList.add('op');SHOT||CALM?open():(D.fonts?D.fonts.ready:Promise.resolve()).then(()=>setTimeout(open,900));setTimeout(open,3500);
const cg=$('.cg'),t=$('span',cg),p=$('.pls',ft);let busy=false;cg.onclick=()=>{if(busy)return;busy=true;p.textContent='お着替え中です';ft.classList.remove('op');setTimeout(()=>{const o=ft.classList.toggle('ol');t.textContent=o?t.dataset.n:t.dataset.o},CALM?0:1500);setTimeout(()=>{open();busy=false},CALM?50:2100)};t.dataset.o='まえの服にもどす';t.dataset.n='新しい服に着替える';t.textContent=t.dataset.o}
/* 入ってきたら見せる */
$$('ul,ol').forEach(u=>[...u.children].filter(c=>c.classList.contains('rv')).forEach((c,i)=>c.style.setProperty('--i',i)));
const io=new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}}),{rootMargin:'0px 0px -12% 0px',threshold:.1});$$('.rv,.sl,.rc').forEach(e=>SHOT?e.classList.add('on'):io.observe(e));
/* 見くらべ */
$$('.bx').forEach(bx=>{const r=$('input',bx),a=$('.tg.l',bx),b=$('.tg.r',bx),set=v=>{bx.style.setProperty('--x',v+'%');a.style.opacity=v<22?0:1;b.style.opacity=v>78?0:1};let me=false;r.oninput=()=>{me=true;set(+r.value)};
bx.addEventListener('pointerdown',e=>{me=true;if(e.pointerType!=='mouse')return;const m=v=>{const q=bx.getBoundingClientRect();r.value=Math.max(0,Math.min(100,(v.clientX-q.left)/q.width*100));set(+r.value)};m(e);const u=()=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u)};addEventListener('pointermove',m);addEventListener('pointerup',u)});
if(!SHOT&&!CALM)new IntersectionObserver((x,o)=>{if(!x[0].isIntersecting)return;o.disconnect();const t0=performance.now()+400,K=[50,80,24,50],f=t=>{if(me)return;const p=Math.max(0,Math.min(1,(t-t0)/2800)),q=p*3,i=Math.min(2,q|0),u=q-i;set(K[i]+(K[i+1]-K[i])*u*u*(3-2*u));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.5}).observe(bx)});
/* 買う・買わない */
const bw=$('.bw');if(bw){const say=$('.rb>span',bw),an=$('.an'),T={y:['ありがとうございます！','公開まで、こちらで進めます。','お代は10万円（税別）だけ。買い切りです。'],n:['見てくれて、ありがとう！','お代はいただきません。','理由も聞きませんし、あとから追いかける連絡もしません。']};
$$('button',bw).forEach(b=>b.onclick=()=>{$$('button',bw).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const t=T[b.dataset.v];say.textContent=t[0];an.innerHTML=`<b>${t[1]}</b>${t[2]}`})}
})();
