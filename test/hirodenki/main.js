const $=s=>document.querySelector(s),hi=$('.hi'),cd=$('.cd');
// p: 札の場所(%)　w: 灯りがつく窓の場所(%)
const D=[
{n:'アンテナ',p:[37,9.5],w:[46.8,25,51.2,40.5],i:'ant',a:'屋根に立つアンテナ',t:[['地デジのアンテナ交換','18,800円〜'],['BS、CSのアンテナ交換','19,800円〜'],['向きの調整','8,800円〜'],['取り外しと処分','3,000円〜']],s:'交換はアンテナの代金をふくみます。'},
{n:'エアコン',p:[19.5,24],w:[14.8,26,21.6,31.5],i:'air',a:'部屋の壁のエアコン',t:[['取り付け（2.8kWまで）','8,800円〜'],['取り付け（3.6kWから）','11,000円〜'],['取り外し','4,400円〜'],['処分','1,100円〜']],s:'配管の代金は別です。'},
{n:'照明',p:[34.6,24],w:[30.2,25,39,34.4],i:'gara',a:'照明とコンセントを付けた車庫',t:[['照明の交換','3,000円〜'],['換気扇の交換','5,500円〜']],s:''},
{n:'コンセント',p:[30.5,72.5],w:[29,57.5,36.2,71.6],i:'soc',a:'壁の配線',t:[['コンセント、スイッチの交換','3,300円〜'],['インターホンの交換','5,500円〜']],s:''},
{n:'分電盤',p:[19.8,58.5],w:[35.8,53,45,76],i:'pan',a:'ふたを開けた分電盤',t:[['エアコン用などの専用の線','13,200円〜'],['車の充電の設備','18,000円〜'],['九州電力への申請','18,000円〜']],s:''},
{n:'トイレ、水道',p:[8.5,54],w:[-1,58,5.8,68.6],i:'wc',a:'新しいトイレ',t:[['トイレの交換','28,000円〜'],['洗う便座の交換','4,800円〜'],['蛇口の交換','5,500円〜'],['洗面台の交換','13,200円〜']],s:'トイレ本体の代金は別です。水もれは見て見積りします。'},
{n:'給湯器',p:[51,50.5],w:[46.6,51,56.2,74.6],i:'eco',a:'家の外の給湯器',t:[['エコキュートの取り替え','60,000円〜'],['電気温水器の取り替え','40,000円〜'],['ガス給湯器の取り替え','28,000円〜'],['灯油ボイラーの取り替え','28,000円〜']],s:'いまの配管を使うときの金額です。'}];
D.forEach((d,i)=>{const l=document.createElement('div'),[a,b,c,e]=d.w;l.className='lt';l.style.clipPath=`polygon(${a}% ${b}%,${c}% ${b}%,${c}% ${e}%,${a}% ${e}%)`;hi.append(l);d.l=l;const q=document.createElement('button');q.className='pn';q.textContent=d.n;q.style.left=d.p[0]+'%';q.style.top=d.p[1]+'%';q.onclick=()=>{au=0;go(i)};hi.append(q);d.q=q});
let au=1;const go=i=>{const d=D[i];D.forEach(x=>x.q.setAttribute('aria-pressed',x==d));d.l.classList.add('on');const m=cd.querySelector('img');m.src=`img/${d.i}.jpg`;m.alt=d.a;cd.querySelector('h2').textContent=d.n;cd.querySelector('dl').innerHTML=d.t.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');cd.querySelector('p').textContent=d.s};
go(0);let c=0;if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const t=setInterval(()=>{if(!au||c>=D.length-1)return clearInterval(t);if(scrollY<300)go(++c)},3200)}
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。内容は送られていません。お急ぎの方はお電話ください。'};

// 窓が画面に入ると灯りがつく
{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}}),{threshold:.35});document.querySelectorAll('.ws article').forEach(a=>o.observe(a))}
{const k=document.querySelector('#kt'),s=()=>{const b=document.querySelector('.pn[aria-pressed=true]');if(b)k.value=b.textContent+'のこと'};document.querySelectorAll('.pn').forEach(b=>b.addEventListener('click',s))}

// LINEで相談：選ぶと文ができる（見本なので送らない）
{const [NM,QS,CT]=["ヒロデンキ", ["エアコンを付けたい", "アンテナを直したい", "給湯器を替えたい", "コンセントを直したい"], "鹿児島市"],B=document.createElement('button'),F=document.createElement('div');B.className='ln';B.type='button';B.setAttribute('aria-haspopup','dialog');B.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true"><path fill="#fff" d="M4 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-9l-6 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><b>LINE</b><span>で相談</span>';
F.className='lf';F.hidden=true;F.tabIndex=-1;F.style.outline='none';F.setAttribute('role','dialog');F.setAttribute('aria-label','LINEで相談');F.innerHTML=`<div class="h"><b>${NM}に<wbr>LINEで相談</b><button class="x" type="button" aria-label="閉じる">×</button></div><div class="i"><p class="q">どうしましたか</p><div class="c">${QS.map(q=>`<button type="button" aria-pressed="false">${q}</button>`).join('')}</div><div class="n"><label>お名前<input name="ln-n" autocomplete="off" placeholder="例：佐藤"></label><label>市町村<input name="ln-c" autocomplete="off" placeholder="例：${CT}"></label></div><p class="m"></p><button class="s" type="button">この文をLINEで送る</button><p class="r" role="status"></p><p class="p">写真は、送ったあとにLINEの画面で付けられます。</p></div>`;
document.body.append(B,F);const f=s=>F.querySelector(s),C=[...F.querySelectorAll('.c button')],[n,c]=F.querySelectorAll('input');let k=0;
const w=()=>{C.forEach((b,i)=>b.setAttribute('aria-pressed',i==k));f('.m').textContent=`${QS[k]}です。${n.value||c.value?(c.value?c.value+(n.value?'の':'からです。'):'')+(n.value?n.value+'です。':''):''}`;f('.r').textContent=''};C.forEach((b,i)=>b.onclick=()=>{k=i;w()});n.oninput=c.oninput=w;w();
const o=v=>{F.hidden=!v;B.style.visibility=v?'hidden':'';v?F.focus({preventScroll:true}):B.focus({preventScroll:true})};B.onclick=()=>o(true);f('.x').onclick=()=>o(false);addEventListener('keydown',e=>{if(e.key=='Escape'&&!F.hidden)o(false)});
f('.s').onclick=()=>{f('.r').textContent='これはデザインの見本です。内容は送られていません。公開するときに、お店のLINEにつながります。'}}
