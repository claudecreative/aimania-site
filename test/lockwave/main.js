const $=s=>document.querySelector(s);
const L=[['家の鍵を開ける','8,800'],['車の鍵を開ける','8,800'],['金庫の鍵を開ける','8,800'],['金庫のダイヤルを開ける','13,200'],['家の鍵を替える','11,000'],['合鍵を店で作る','500'],['紳士靴のかかとを直す','1,900']];
L.forEach(([t,p])=>{const l=document.createElement('li');l.innerHTML=`<b>${t}</b><span class="pr">${p}<small>円〜</small></span>`;$('.bd ul').append(l)});
// 開いたとき、上から1行ずつ黒く光る
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const A=[...$('.bd ul').children];let i=0;const q=setInterval(()=>{A.forEach((l,j)=>l.classList.toggle('on',i==j));if(++i>A.length)clearInterval(q)},260)}
[['u9','MIWA U9','12,000〜15,000','ギザギザのある、見なれた形の鍵です。'],['pr','MIWA PR','17,000','くぼみのある鍵です。工事代が入っています。','〜'],['gp','GOAL GP','17,000','18本のピンで開けられにくい鍵です。工事代が入っています。','〜'],['west','WEST 引き戸の鍵','20,000','引きちがいの玄関に付けます。工事代が入っています。','〜'],['keylex','キーレックス500','30,000','番号で開けます。電池はいりません。工事代が入っています。']].forEach(([f,n,p,t,k])=>{const g=document.createElement('figure');g.innerHTML=`<img src="img/${f}.jpg" alt="${n}の鍵" loading="lazy"><b>${n}</b><span class="pr">${p}<small>円${k||''}</small></span><small>${t}</small>`;$('.kl').append(g)});
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。内容は送られていません。お急ぎの方はお電話ください。'};
