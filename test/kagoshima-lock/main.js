const $=s=>document.querySelector(s),L=$('.lk'),M=$('.ms');let hand=0;
const turn=v=>{L.classList.toggle('on',v);M.textContent=v?'開きました。押すと、もとにもどります':'鍵穴を押して、回してみてください'};
L.onclick=()=>{hand=1;turn(!L.classList.contains('on'))};if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setTimeout(()=>{if(!hand)turn(true)},2600);
const C=[['c1','玄関','玄関の鍵が開きません'],['c2','車','車の鍵を中に閉じ込めました'],['c3','バイク','バイクの鍵をなくしました'],['c4','金庫','金庫の番号が分かりません'],['c5','スーツケース','スーツケースの鍵が開きません'],['c6','鍵穴だけ替える','鍵穴だけ新しくしたいです']];
const set=(i)=>{[...$('.cs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));$('#yo').value=C[i][2]};
C.forEach(([f,t],i)=>{const b=document.createElement('button');b.innerHTML=`<img src="img/${f}.jpg" alt="${t}の鍵" loading="lazy"><b>${t}</b>`;b.onclick=()=>set(i);$('.cs').append(b)});set(0);
const S=$('.dt'),[o,t]=$('.sw').children,w=v=>{S.classList.toggle('two',v);o.setAttribute('aria-pressed',!v);t.setAttribute('aria-pressed',v)};o.onclick=()=>w(false);t.onclick=()=>w(true);w(false);
new IntersectionObserver((e,x)=>{if(e[0].isIntersecting){x.disconnect();setTimeout(()=>w(true),1400)}},{threshold:.5}).observe(S);
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。内容は送られていません。お急ぎの方はお電話ください。'};
