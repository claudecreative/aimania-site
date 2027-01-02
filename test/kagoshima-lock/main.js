const $=s=>document.querySelector(s),dr=$('.dr'),bt=$('.tx button');
const set=v=>{dr.classList.toggle('on',v);bt.setAttribute('aria-pressed',v);bt.textContent=v?'1つのときと見くらべる':'2つ目の鍵を付けてみる'};let hand=0;bt.onclick=()=>{hand=1;set(!dr.classList.contains('on'))};setTimeout(()=>{if(!hand)set(true)},2200);
const A=[['玄関','t_ie',0],['車','t_car',0],['バイク','t_moto',1],['金庫','t_safe',0],['机やロッカー','t_desk',1],['スーツケース','t_case',0]],B=[['開かない','道具を使って開けます。'],['なくした','開けてから、新しい鍵を作ります。'],['回りにくい','直すか、新しい物に替えます。'],['こわれた','直すか、新しい物に替えます。']];
let i=0,j=0;const kb=$('.kb'),mk=(box,L,f)=>L.forEach((d,n)=>{const b=document.createElement('button');b.textContent=(box=='.r1'?d[0]+'の鍵が':d[0]);b.onclick=()=>f(n);$(box).append(b)});
A.forEach(([n,f],k)=>{const m=new Image;m.loading=k?'lazy':'eager';m.alt='';m.src=`img/${f}.jpg`;kb.append(m)});
const up=()=>{[...kb.children].forEach((m,n)=>m.classList.toggle('on',n==i));[...$('.r1').children].forEach((b,n)=>b.setAttribute('aria-pressed',n==i));[...$('.r2').children].forEach((b,n)=>b.setAttribute('aria-pressed',n==j));$('.an').textContent=B[j][1]+'見積りに料金はかかりません。';$('.ko em').textContent=A[i][2]?'イメージ写真':'';$('textarea').value=`${A[i][0]}の鍵が${B[j][0]}。`};
mk('.r1',A,n=>{i=n;up()});mk('.r2',B,n=>{j=n;up()});up();
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。内容は送られていません。お急ぎの方はお電話ください。'};
