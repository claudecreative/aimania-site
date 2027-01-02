const $=s=>document.querySelector(s),B=$('#big'),M=$('#mi');
// 屋根の写真20枚。上の10枚は「そろそろ」、下の10枚は「早めに」（いまのホームページの分け方）
const set=(n,el)=>{const l=n>=103;B.src=M.src=`img/y${n}.jpg`;B.alt=l?'さびや、はがれのある屋根':'色があせてきた屋根';$('.ku').classList.toggle('t2',l);$('#bt').textContent=l?'早めに塗ってください':'そろそろ塗る時期です';$('#bs').textContent=l?'さびや穴が出ていることが多いです':'ガルバリウムの屋根なら15年くらいです';document.querySelectorAll('.ks button').forEach(b=>b.setAttribute('aria-pressed',b==el))};
for(let n=93;n<113;n++){const b=document.createElement('button');b.innerHTML=`<img src="img/y${n}.jpg" alt="${n<103?'色があせてきた屋根':'さびた屋根'} ${(n-93)%10+1}" loading="lazy">`;b.onclick=()=>set(n,b);$(n<103?'.k1':'.k2').append(b);if(n==112)set(n,b)}
const S=[['こする','さびを落とす'],['洗う','ほこりも流す'],['ふちを塗る','手で塗る'],['面を塗る','ローラーで'],['もう1回塗る','3回目'],['終わり','光る屋根']];
S.forEach(([a,c],i)=>{const l=document.createElement('li');l.innerHTML=`<img src="img/z${i+1}.jpg" alt="${a}" loading="lazy"><b>${a}<small>${c}</small></b>`;$('ol').append(l)});
// 画面に入ったら、左から順に1枚ずつ開く
const O=[...$('ol').children];if(!matchMedia('(prefers-reduced-motion:reduce)').matches)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();let i=0;const q=setInterval(()=>{O.forEach((l,j)=>l.classList.toggle('on',i==j));if(++i>6)clearInterval(q)},900);$('ol').onpointerenter=()=>{clearInterval(q);O.forEach(l=>l.classList.remove('on'))}},{threshold:.5}).observe($('ol'));
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。内容は送られていません。お急ぎの方はお電話ください。'};
