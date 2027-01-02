const $=s=>document.querySelector(s),L=$('.lk'),M=$('.ms');let hand=0;
const turn=v=>{L.classList.toggle('on',v);M.textContent=v?'開きました。押すと、もとにもどります':'鍵穴を押して、回してみてください'};
L.onclick=()=>{hand=1;turn(!L.classList.contains('on'))};if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setTimeout(()=>{if(!hand)turn(true)},2600);
const C=[['c1','玄関','玄関の鍵が開きません'],['c2','車','車の鍵を中に閉じ込めました'],['c3','バイク','バイクの鍵をなくしました'],['c4','金庫','金庫の番号が分かりません'],['c5','スーツケース','スーツケースの鍵が開きません'],['c6','鍵穴だけ替える','鍵穴だけ新しくしたいです']];
const set=(i)=>{[...$('.cs').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));$('#yo').value=C[i][2]};
C.forEach(([f,t],i)=>{const b=document.createElement('button');b.innerHTML=`<img src="img/${f}.jpg" alt="${t}の鍵" loading="lazy"><b>${t}</b>`;b.onclick=()=>set(i);$('.cs').append(b)});set(0);
const S=$('.dt'),[o,t]=$('.sw').children,w=v=>{S.classList.toggle('two',v);o.setAttribute('aria-pressed',!v);t.setAttribute('aria-pressed',v)};o.onclick=()=>w(false);t.onclick=()=>w(true);w(false);
new IntersectionObserver((e,x)=>{if(e[0].isIntersecting){x.disconnect();setTimeout(()=>w(true),1400)}},{threshold:.5}).observe(S);
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。内容は送られていません。お急ぎの方はお電話ください。'};

// LINEで相談：選ぶと文ができる（見本なので送らない）
{const [NM,QS,CT]=["鹿児島ロックセンター", ["鍵を開けてほしい", "なくした鍵を作りたい", "回りにくい鍵を直したい", "鍵を2つにしたい"], "鹿児島市"],B=document.createElement('button'),F=document.createElement('div');B.className='ln';B.type='button';B.setAttribute('aria-haspopup','dialog');B.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true"><path fill="#fff" d="M4 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-9l-6 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><b>LINE</b><span>で相談</span>';
F.className='lf';F.hidden=true;F.tabIndex=-1;F.style.outline='none';F.setAttribute('role','dialog');F.setAttribute('aria-label','LINEで相談');F.innerHTML=`<div class="h"><b>${NM}に<wbr>LINEで相談</b><button class="x" type="button" aria-label="閉じる">×</button></div><div class="i"><p class="q">どうしましたか</p><div class="c">${QS.map(q=>`<button type="button" aria-pressed="false">${q}</button>`).join('')}</div><div class="n"><label>お名前<input name="ln-n" autocomplete="off" placeholder="例：佐藤"></label><label>市町村<input name="ln-c" autocomplete="off" placeholder="例：${CT}"></label></div><p class="m"></p><button class="s" type="button">この文をLINEで送る</button><p class="r" role="status"></p><p class="p">写真は、送ったあとにLINEの画面で付けられます。</p></div>`;
document.body.append(B,F);const f=s=>F.querySelector(s),C=[...F.querySelectorAll('.c button')],[n,c]=F.querySelectorAll('input');let k=0;
const w=()=>{C.forEach((b,i)=>b.setAttribute('aria-pressed',i==k));f('.m').textContent=`${QS[k]}です。${n.value||c.value?(c.value?c.value+(n.value?'の':'からです。'):'')+(n.value?n.value+'です。':''):''}`;f('.r').textContent=''};C.forEach((b,i)=>b.onclick=()=>{k=i;w()});n.oninput=c.oninput=w;w();
const o=v=>{F.hidden=!v;B.style.visibility=v?'hidden':'';v?F.focus({preventScroll:true}):B.focus({preventScroll:true})};B.onclick=()=>o(true);f('.x').onclick=()=>o(false);addEventListener('keydown',e=>{if(e.key=='Escape'&&!F.hidden)o(false)});
f('.s').onclick=()=>{f('.r').textContent='これはデザインの見本です。内容は送られていません。公開するときに、お店のLINEにつながります。'}}
