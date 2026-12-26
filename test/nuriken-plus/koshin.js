// 更新画面。体験版は押した内容をこの端末に覚える。公開用は <body data-api> の先（サーバー）に保存する
(()=>{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],KEY='nk-koshin';
const API=D.body.dataset.api||'';
const load=()=>{if(API){const{feed,...x}=window.NURIKEN_DATA||{};return x}try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
let d=load(),was=JSON.stringify(d);
/* 保存。公開用で失敗したら、押す前の内容にもどして知らせる */
const save=async()=>{if(!API){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}return true}
D.body.classList.add('wait');const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json','X-Token':D.body.dataset.token},body:JSON.stringify(d)}).then(r=>r.ok?r.json():null).catch(()=>null);D.body.classList.remove('wait');
if(r){d=r;was=JSON.stringify(d);return true}d=JSON.parse(was);send({data:d});const g=$('#ng');g.hidden=false;clearTimeout(save.t);save.t=setTimeout(()=>g.hidden=true,6000);return false};
const F=$('#if'),fr=$('#fr');let ready=false,dev='pc';
let at=null;const send=m=>{if(m.to)at=m;return ready&&F.contentWindow.postMessage({nk:1,...m},location.origin)};
const fit=()=>{const W=fr.clientWidth,H=fr.clientHeight,w=dev==='pc'&&innerWidth>1000?1440:390,k=w===1440?W/w:Math.min(1,W/w);F.style.width=w+'px';F.style.height=H/k+'px';F.style.transform=(w===390?'translateX(-'+(innerWidth>1000?50:0)+'%) ':'')+`scale(${k})`;fr.classList.toggle('sp',w===390&&innerWidth>1000)};
addEventListener('resize',fit);fit();
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.nkReady){ready=true;send({data:d})}});
F.addEventListener('load',()=>{ready=true;send({data:d})});
$$('[data-d]').forEach(b=>b.onclick=()=>{dev=b.dataset.d;$$('[data-d]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fit();if(at)setTimeout(()=>send({to:at.to,gap:at.gap,now:1}),250)});

/* 画面の切りかえ */
const T={home:'ホームページの更新',case:'施工事例をのせる',post:'ブログを書く',news:'お知らせを出す',text:'文字をなおす'},back=$('.back');let cur='home';
const LOOK={case:['#jirei',null,120],post:['#blog',null,140],news:['#top',null,160],text:['#top',null,160]};
const go=p=>{cur=p;$$('.pg').forEach(x=>x.classList.toggle('on',x.dataset.p===p));$('#tt').textContent=T[p];back.hidden=p==='home';$('.pg.on').scrollTop=0;if(LOOK[p])send({to:LOOK[p][0],gap:LOOK[p][2]});if(p==='home')list();if(p==='text'){const t=d.text||{};$('[name=catch]').value=t.catch||BASE.catch;$('[name=sub]').value=t.sub||BASE.sub}if(p==='news')$('#nd').hidden=!d.news};
const BASE={catch:'家にも、\n健康診断を。',sub:'雨と潮風にさらされる長崎の家を、\n外壁・屋根の塗装で長く守ります。\nまずは無料の診断から。'};
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));back.onclick=()=>{if(cur==='text')send({data:d});go('home')};

/* 写真えらび：見本か、スマホの写真 */
const PIC={case:['u_a','m_a','rain','t_a','c_ny2'],post:['roller','tools','r2','town','eave']};
const shrink=f=>new Promise((ok,ng)=>{const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const k=Math.min(1,1100/Math.max(m.width,m.height)),c=D.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};m.onerror=ng;m.src=u});
$$('.pk').forEach(pk=>{const f=pk.closest('form'),k=f.dataset.p;const pick=b=>{$$('button',pk).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));f.dataset.img=$('img',b).getAttribute('src')};
PIC[k].forEach(n=>{const b=D.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','見本の写真');b.innerHTML=`<img src="img/${n}.jpg" alt="">`;b.onclick=()=>pick(b);pk.append(b)});
const l=D.createElement('label');l.innerHTML='<svg class="i" aria-hidden="true"><use href="#i-cam"/></svg>スマホの<br>写真から<input type="file" accept="image/*">';$('input',l).onchange=async e=>{const x=e.target.files[0];if(!x)return;try{const s=await shrink(x),b=D.createElement('button');b.type='button';b.innerHTML='<img alt="">';$('img',b).src=s;b.onclick=()=>pick(b);$$('.mine',pk).forEach(y=>y.remove());b.className='mine';pk.prepend(b);if($$('button',pk).length>5)$$('button',pk).pop().remove();pick(b)}catch(y){}};pk.append(l)});
/* 押して選ぶ */
$$('.cp[data-k]').forEach(c=>{const f=c.closest('form'),k=c.dataset.k,i=$('input',c);$$('button',c).forEach(b=>{b.setAttribute('aria-pressed','false');b.onclick=()=>{$$('button',c).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));f.dataset[k]=b.textContent;if(i)i.value=''}});if(i)i.oninput=()=>{$$('button',c).forEach(x=>x.setAttribute('aria-pressed','false'));f.dataset[k]=i.value.trim()}});
$$('.cp[data-f]').forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{$('[name='+c.dataset.f+']',c.closest('form')).value=b.textContent}));

const need=(f,t)=>{$$('.er',f).forEach(x=>x.remove());const p=D.createElement('p');p.className='er';p.textContent=t;const b=$('.pb',f);b.before(p);b.classList.remove('ng');void b.offsetWidth;b.classList.add('ng');p.scrollIntoView({block:'nearest'})};
const today=()=>{const t=new Date;return t.getFullYear()+'.'+String(t.getMonth()+1).padStart(2,'0')+'.'+String(t.getDate()).padStart(2,'0')};
let last=null;const done=async(txt,look,f)=>{if(!await save())return;if(f)clear(f);last=look;send({data:d,...look});$('#ok p').textContent=txt;$('#ok').hidden=false};
const clear=f=>{f.reset();['img','area','work','name'].forEach(k=>delete f.dataset[k]);$$('[aria-pressed]',f).forEach(x=>x.setAttribute('aria-pressed','false'));$$('.er',f).forEach(x=>x.remove())};
$$('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const k=f.dataset.p,q=n=>f.elements[n].value.trim();
if(k==='case'){const c=f.dataset;if(!c.img)return need(f,'写真を1枚選んでください。');if(!c.area)return need(f,'地域を選んでください。');if(!c.work)return need(f,'工事を選んでください。');if(!c.name)return need(f,'お客様の呼び方を選んでください。');
d.cases=[{img:c.img,area:c.area,work:c.work,name:c.name,memo:q('memo'),date:today()},...(d.cases||[])].slice(0,API?12:4);done('「施工事例」のいちばん前に入りました。',{to:'#jirei',hit:'#jc .new a',gap:120},f)}
if(k==='post'){if(!f.dataset.img)return need(f,'写真を1枚選んでください。');if(!q('title'))return need(f,'見出しを入れてください。');d.posts=[{img:f.dataset.img,title:q('title'),body:q('body'),date:today()},...(d.posts||[])].slice(0,API?12:3);done('「スタッフブログ」のいちばん前に入りました。',{to:'#blog',hit:'#bc .np img',gap:140},f)}
if(k==='news'){if(!q('news'))return need(f,'お知らせの文を入れてください。');d.news=q('news').replace(/\n/g,' ');done('トップページのいちばん上に出ました。',{to:'#top',hit:'#news',gap:200},f)}
if(k==='text'){d.text={catch:q('catch')||BASE.catch,sub:q('sub')||BASE.sub};if(d.text.catch===BASE.catch&&d.text.sub===BASE.sub)delete d.text;done('トップページの文字を入れかえました。',{to:'#top',gap:160})}});
/* 書いているそばから映す */
$$('[data-p=text] textarea').forEach(t=>t.oninput=()=>send({live:1,data:{...d,text:{catch:$('[name=catch]').value||BASE.catch,sub:$('[name=sub]').value||BASE.sub}}}));
$('#td').onclick=async()=>{delete d.text;await save();send({data:d});go('text')};$('#nd').onclick=async()=>{delete d.news;await save();send({data:d});go('home')};
/* いまの状況：1回押すだけ。3時間で消える */
const SB=$$('#st button'),stv=()=>d.st&&Date.now()-d.st.at<108e5?d.st.t:'',mark=()=>SB.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===stv())));mark();SB.forEach(b=>b.onclick=async()=>{if(stv()===b.textContent)delete d.st;else d.st={t:b.textContent,at:Date.now()};await save();mark();last={to:'#top',hit:'#now',gap:160};send({data:d,...last})});
/* 季節の見出し */
const PRE=[['梅雨の前に、\n家の健康診断を。','雨の季節に傷みやすいのは、屋根と外壁の目地。\n本格的な雨の前に、無料の診断で\nいまの状態を確かめておきませんか。'],['台風の前に、\n屋根の健康診断を。','瓦のずれ、雨どいのゆるみ。\n強い風の前に見ておきたい所を、\n無料の診断で確かめます。'],['年末の前に、\n家の健康診断を。','新しい年を、きれいな家で。\n外壁と屋根のいまの状態を、\n無料の診断でお伝えします。']];
$$('#pre button').forEach((b,i)=>b.onclick=()=>{$('[name=catch]').value=PRE[i][0];$('[name=sub]').value=PRE[i][1];$('[name=catch]').oninput()});
const sh=$('#shut');sh.checked=!!d.shut;sh.onchange=async()=>{d.shut=sh.checked;await save();sh.checked=!!d.shut;send({data:d,to:'#top',hit:'#now',gap:160})};
$('#okc').onclick=()=>{$('#ok').hidden=true;go('home')};
/* スマホで見ているとき */
const vw=$('.vw'),see=o=>{vw.classList.toggle('on',o);if(o)setTimeout(()=>{fit();last&&send({...last});last=null},380)};$('#see').onclick=()=>see(true);$('.cl').onclick=()=>see(false);$('#okb').onclick=()=>{$('#ok').hidden=true;go('home');see(true)};
/* のせたものの一覧 */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FIRST=$('#lg').innerHTML,list=()=>{const L=[];(d.cases||[]).forEach((c,i)=>L.push(['cases',i,c.img,(c.area==='諫早市・大村市ほか'?'':c.area+' ')+c.name,c.work+'塗装']));(d.posts||[]).forEach((p,i)=>L.push(['posts',i,p.img,p.title,'ブログ']));
$('#lg').innerHTML=L.length?'<h2>のせたもの</h2><ul>'+L.map(x=>`<li><img src="${esc(x[2])}" alt=""><span><b>${esc(x[3])}</b><small>${esc(x[4])}</small></span><button type="button" data-x="${x[0]}:${x[1]}">取り消す</button></li>`).join('')+'</ul>':FIRST};
$('#lg').onclick=async e=>{const b=e.target.closest('[data-x]');if(!b)return;const [k,i]=b.dataset.x.split(':');d[k].splice(+i,1);await save();send({data:d,to:k==='cases'?'#jirei':'#blog'});list()};
const rs=$('#reset');if(rs)rs.onclick=async()=>{d={};await save();sh.checked=false;mark();$('#ok').hidden=true;$$('form').forEach(clear);send({data:d,to:'#top',gap:200});go('home')};
list();
})();
