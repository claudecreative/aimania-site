const $=s=>document.querySelector(s),T=$('#t'),I=$('.ie'),K=$('#ck'),R=$('.rw'),N=$('#nd'),F=$('#fd'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// 23枚のドア（いまのホームページの写真）。色が隣どうしで変わる順に並べる
const D=[120,139,123,121,137,134,129,130,125,131,136,132,124,141,128,126,127,138,135,140,133,122,142];
const nm=i=>`左から${i+1}枚目のドア`;let drift=1;
const pick=(b,go)=>{[...R.children].forEach(x=>x.setAttribute('aria-pressed',x==b));N.src=F.src=b.firstChild.src;if(go){drift=0;I.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'});setTimeout(play,700)}};
D.forEach((n,i)=>{const b=document.createElement('button');b.innerHTML=`<img src="img/x${n}.jpg" alt="${nm(i)}" width="560" height="968">`;b.onclick=()=>{if(!moved)pick(b,1)};R.append(b)});pick(R.children[3]);
// 横に引いて見る。さわるまではゆっくり動く
let sx,sl,moved=0;R.onpointerdown=e=>{drift=0;moved=0;if(e.pointerType=='mouse'){sx=e.clientX;sl=R.scrollLeft}};addEventListener('pointermove',e=>{if(sx==null)return;if(Math.abs(e.clientX-sx)>6)moved=1;R.scrollLeft=sl-(e.clientX-sx)});addEventListener('pointerup',()=>{sx=null});R.addEventListener('dragstart',e=>e.preventDefault());R.addEventListener('wheel',()=>drift=0,{passive:true});R.onfocus=()=>drift=0;
const cen=()=>{const b=R.querySelector('[aria-pressed=true]');R.scrollLeft=pos=b.offsetLeft-(R.clientWidth-b.offsetWidth)/2};let pos=0;setTimeout(cen,300);const mv=()=>{if(!drift)return;if(scrollY<500){pos+=.45;R.scrollLeft=pos}requestAnimationFrame(mv)};if(!rm)setTimeout(mv,2600);
const up=v=>{T.value=v;I.style.setProperty('--t',Math.min(1,Math.max(0,(v-12)/76)));const h=9+Math.round(v/100*8);K.textContent=h<12?'朝'+h+'時':h==12?'昼12時':h<16?'昼'+(h-12)+'時':'夕方'+(h-12)+'時'};
let r,s;T.oninput=()=>{cancelAnimationFrame(r);up(+T.value)};
const play=()=>{if(rm)return up(100);cancelAnimationFrame(r);s=0;const f=t=>{s=s||t;const p=Math.min(1,(t-s)/3200);up(100*(p<.5?2*p*p:1-2*(1-p)**2));if(p<1)r=requestAnimationFrame(f)};r=requestAnimationFrame(f)};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();play()}},{threshold:.55}).observe($('.pic'));
[['r1','玄関のドア','木目のドアに'],['r2','太田市 T様','さびた引き戸を、格子の引き戸に','w'],['r3','前橋市 M様','飛んでくる物から窓を守るシャッター'],['r4','高崎市 N様','開かない窓を、開く窓に'],['r5','高崎市 S様','トイレと床と壁紙を一緒に']].forEach(([f,t,d,w])=>{const b=document.createElement('button');if(w)b.className=w;b.innerHTML=`<img src="img/${f}a.jpg" alt="前の様子" loading="lazy"><img src="img/${f}b.jpg" alt="${d}" loading="lazy"><i>いま</i><span><b>${t}</b>${d}</span>`;b.onclick=()=>{b.lastChild.previousSibling.textContent=b.classList.toggle('on')?'前':'いま'};$('.rl').append(b)});
const U=$('.up'),B=$('#ub');B.onclick=()=>{B.textContent=U.classList.toggle('on')?'前の窓にもどす':'内窓を付ける'};
let n=3;const [m,p]=document.querySelectorAll('.cl button'),c=d=>{n=Math.min(12,Math.max(1,n+d));$('#nn').textContent=n;$('#kk').textContent=(20000+5000*(n-1)).toLocaleString()+'円'};m.onclick=()=>c(-1);p.onclick=()=>c(1);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>U.classList.contains('on')||B.click(),1500)}},{threshold:.6}).observe(U);
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。内容は送られていません。お急ぎの方はお電話ください。'};

// LINEで相談：選ぶと文ができる（見本なので送らない）
{const [NM,QS,CT]=["ジューケンZ", ["玄関のドアを替えたい", "内窓を付けたい", "シャッターを付けたい", "トイレを替えたい"], "高崎市"],B=document.createElement('button'),F=document.createElement('div');B.className='ln';B.type='button';B.setAttribute('aria-haspopup','dialog');B.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true"><path fill="#fff" d="M4 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-9l-6 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><b>LINE</b><span>で相談</span>';
F.className='lf';F.hidden=true;F.tabIndex=-1;F.style.outline='none';F.setAttribute('role','dialog');F.setAttribute('aria-label','LINEで相談');F.innerHTML=`<div class="h"><b>${NM}に<wbr>LINEで相談</b><button class="x" type="button" aria-label="閉じる">×</button></div><div class="i"><p class="q">どうしましたか</p><div class="c">${QS.map(q=>`<button type="button" aria-pressed="false">${q}</button>`).join('')}</div><div class="n"><label>お名前<input name="ln-n" autocomplete="off" placeholder="例：佐藤"></label><label>市町村<input name="ln-c" autocomplete="off" placeholder="例：${CT}"></label></div><p class="m"></p><button class="s" type="button">この文をLINEで送る</button><p class="r" role="status"></p><p class="p">写真は、送ったあとにLINEの画面で付けられます。</p></div>`;
document.body.append(B,F);const f=s=>F.querySelector(s),C=[...F.querySelectorAll('.c button')],[n,c]=F.querySelectorAll('input');let k=0;
const w=()=>{C.forEach((b,i)=>b.setAttribute('aria-pressed',i==k));f('.m').textContent=`${QS[k]}です。${n.value||c.value?(c.value?c.value+(n.value?'の':'からです。'):'')+(n.value?n.value+'です。':''):''}`;f('.r').textContent=''};C.forEach((b,i)=>b.onclick=()=>{k=i;w()});n.oninput=c.oninput=w;w();
const o=v=>{F.hidden=!v;B.style.visibility=v?'hidden':'';v?F.focus({preventScroll:true}):B.focus({preventScroll:true})};B.onclick=()=>o(true);f('.x').onclick=()=>o(false);addEventListener('keydown',e=>{if(e.key=='Escape'&&!F.hidden)o(false)});
f('.s').onclick=()=>{f('.r').textContent='これはデザインの見本です。内容は送られていません。公開するときに、お店のLINEにつながります。'}}
