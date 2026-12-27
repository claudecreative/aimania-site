// 更新画面。体験版は押した内容をこの端末に覚える。公開用は <body data-api> の先（サーバー）に保存する
(()=>{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],KO=window.KO,KEY=KO.key,API=D.body.dataset.api||'';
const load=()=>{if(API){const{feed,...x}=window.NURIKEN_DATA||{};return x}try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
let d=load(),was=JSON.stringify(d);
/* 保存。公開用で失敗したら、押す前の内容にもどして知らせる */
const save=async()=>{if(!API){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}return true}
D.body.classList.add('wait');const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json','X-Token':D.body.dataset.token},body:JSON.stringify(d)}).then(r=>r.ok?r.json():null).catch(()=>null);D.body.classList.remove('wait');
if(r){d=r;was=JSON.stringify(d);return true}d=JSON.parse(was);send({data:d});const g=$('#ng');g.hidden=false;clearTimeout(save.t);save.t=setTimeout(()=>g.hidden=true,6000);return false};
const F=$('#if'),fr=$('#fr');let ready=false,dev='pc',at=null;const send=m=>{if(m.to)at=m;return ready&&F.contentWindow.postMessage({nk:1,...m},location.origin)};
const fit=()=>{const W=fr.clientWidth,H=fr.clientHeight,w=dev==='pc'&&innerWidth>1000?1440:390,k=w===1440?W/w:Math.min(1,W/w);F.style.width=w+'px';F.style.height=H/k+'px';F.style.transform=(w===390?'translateX(-'+(innerWidth>1000?50:0)+'%) ':'')+`scale(${k})`;fr.classList.toggle('sp',w===390&&innerWidth>1000)};
addEventListener('resize',fit);fit();
addEventListener('message',e=>{if(e.origin===location.origin&&e.data&&e.data.nkReady){ready=true;send({data:d})}});F.addEventListener('load',()=>{ready=true;send({data:d})});
$$('[data-d]').forEach(b=>b.onclick=()=>{dev=b.dataset.d;$$('[data-d]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fit();if(at)setTimeout(()=>send({to:at.to,gap:at.gap,now:1}),250)});

/* 画面の切りかえ */
const T=KO.title,back=$('.back');let cur='home';
const go=p=>{cur=p;$$('.pg').forEach(x=>x.classList.toggle('on',x.dataset.p===p));$('#tt').textContent=T[p];back.hidden=p==='home';$('.pg.on').scrollTop=0;const L=KO.look[p];if(L)send({to:L[0],gap:L[1]});if(p==='home')list();
if(p==='text'){const t=d.text||{};$('[name=catch]').value=t.catch||KO.base.catch;$('[name=sub]').value=t.sub||KO.base.sub}if(p==='nums')$$('[data-num]').forEach(i=>i.value=(d.nums||{})[i.dataset.num]||i.dataset.base);if(p==='news')$('#nd').hidden=!d.news};
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));back.onclick=()=>{if(cur==='text'||cur==='nums')send({data:d});go('home')};

/* 写真えらび：見本か、スマホの写真 */
const shrink=f=>new Promise((ok,ng)=>{const u=URL.createObjectURL(f),m=new Image;m.onload=()=>{const k=Math.min(1,1100/Math.max(m.width,m.height)),c=D.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.8))};m.onerror=ng;m.src=u});
$$('.pk').forEach(pk=>{const f=pk.closest('form'),k=f.dataset.p;const pk1=b=>{$$('button',pk).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));f.dataset.img=$('img',b).getAttribute('src')};
KO.pics[k].forEach(n=>{const b=D.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','見本の写真');b.innerHTML=`<img src="img/${n}.jpg" alt="">`;b.onclick=()=>pk1(b);pk.append(b)});
const l=D.createElement('label');l.innerHTML='<svg class="i" aria-hidden="true"><use href="#i-cam"/></svg>スマホの<br>写真から<input type="file" accept="image/*">';$('input',l).onchange=async e=>{const x=e.target.files[0];if(!x)return;try{const s=await shrink(x),b=D.createElement('button');b.type='button';b.innerHTML='<img alt="">';$('img',b).src=s;b.onclick=()=>pk1(b);$$('.mine',pk).forEach(y=>y.remove());b.className='mine';pk.prepend(b);if($$('button',pk).length>5)$$('button',pk).pop().remove();pk1(b)}catch(y){}};pk.append(l)});
/* 押して選ぶ */
$$('.cp[data-k]').forEach(c=>{const f=c.closest('form'),k=c.dataset.k,i=$('input',c);$$('button',c).forEach(b=>{b.setAttribute('aria-pressed','false');b.onclick=()=>{$$('button',c).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));f.dataset[k]=b.textContent;if(i)i.value=''}});if(i)i.oninput=()=>{$$('button',c).forEach(x=>x.setAttribute('aria-pressed','false'));f.dataset[k]=i.value.trim()}});
$$('.cp[data-f]').forEach(c=>$$('button',c).forEach(b=>b.onclick=()=>{$('[name='+c.dataset.f+']',c.closest('form')).value=b.textContent}));

const need=(f,t)=>{$$('.er',f).forEach(x=>x.remove());const p=D.createElement('p');p.className='er';p.textContent=t;const b=$('.pb',f);b.before(p);b.classList.remove('ng');void b.offsetWidth;b.classList.add('ng');p.scrollIntoView({block:'nearest'})};
const today=()=>{const t=new Date;return t.getFullYear()+'.'+String(t.getMonth()+1).padStart(2,'0')+'.'+String(t.getDate()).padStart(2,'0')};
let last=null;const clear=f=>{f.reset();['img','a','w','name'].forEach(k=>delete f.dataset[k]);$$('[aria-pressed]',f).forEach(x=>x.setAttribute('aria-pressed','false'));$$('.er',f).forEach(x=>x.remove())};
const done=async(txt,look,f)=>{if(!await save())return;if(f)clear(f);last=look;send({data:d,...look});$('#ok p').textContent=txt;$('#ok').hidden=false};
$$('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const k=f.dataset.p,q=n=>f.elements[n].value.trim();
if(k==='case'){const c=f.dataset;if(!c.img)return need(f,'写真を1枚選んでください。');for(const g of $$('.cp[data-k]',f))if(!c[g.dataset.k])return need(f,g.dataset.need);
d.cases=[{img:c.img,a:c.a||'',w:c.w||'',name:c.name||'',memo:q('memo'),date:today()},...(d.cases||[])].slice(0,API?12:4);done(`「${KO.word.case}」のいちばん前に入りました。`,{to:KO.look.case[0],hit:'#jc .new a',gap:KO.look.case[1]},f)}
if(k==='post'){if(!f.dataset.img)return need(f,'写真を1枚選んでください。');if(!q('title'))return need(f,'見出しを入れてください。');d.posts=[{img:f.dataset.img,title:q('title'),body:q('body'),date:today()},...(d.posts||[])].slice(0,API?12:3);done(`「${KO.word.post}」のいちばん前に入りました。`,{to:KO.look.post[0],hit:'#bc .np a',gap:KO.look.post[1]},f)}
if(k==='news'){if(!q('news'))return need(f,'お知らせの文を入れてください。');d.news=q('news').replace(/\n/g,' ');done('トップページのいちばん上に出ました。',{to:'#top',hit:'#news',gap:200},f)}
if(k==='nums'){const o=d.nums||{},LN=KO.lookn||{};d.nums={};let c=[];$$('[data-num]',f).forEach(i=>{const v=i.value.trim(),n=i.dataset.num;if(v&&v!==i.dataset.base)d.nums[n]=v;if((o[n]||'')!==(d.nums[n]||''))c.push(n)});c.filter(n=>LN[n]).forEach(()=>{const t=new Date;d.nd=t.getMonth()+1+'月'+t.getDate()+'日'});const L=c.length&&c.every(n=>LN[n])?LN[c[0]]:KO.look.nums;done('トップページの数字を入れかえました。',{to:L[0],hit:L[2],gap:L[1]})}
if(k==='text'){d.text={catch:q('catch')||KO.base.catch,sub:q('sub')||KO.base.sub};if(d.text.catch===KO.base.catch&&d.text.sub===KO.base.sub)delete d.text;done('トップページの文字を入れかえました。',{to:'#top',gap:160})}});
/* 書いているそばから映す */
$$('[data-p=text] textarea').forEach(t=>t.oninput=()=>send({live:1,data:{...d,text:{catch:$('[name=catch]').value||KO.base.catch,sub:$('[name=sub]').value||KO.base.sub}}}));
$$('[data-num]').forEach(t=>t.onfocus=()=>{const L=(KO.lookn||{})[t.dataset.num]||KO.look.nums;if(!at||at.to!==L[0])send({to:L[0],gap:L[1]})});
$$('[data-num]').forEach(t=>t.oninput=()=>{const n={};$$('[data-num]').forEach(i=>{if(i.value.trim())n[i.dataset.num]=i.value.trim()});send({live:1,data:{...d,nums:n}})});
$$('[data-pre]').forEach(b=>b.onclick=()=>{const p=KO.pre[+b.dataset.pre];$('[name=catch]').value=p[1];$('[name=sub]').value=p[2];$('[name=catch]').oninput()});
$('#td').onclick=async()=>{delete d.text;await save();send({data:d});go('text')};$('#nd').onclick=async()=>{delete d.news;await save();send({data:d});go('home')};
const sh=$('#shut');sh.checked=!!d.shut;sh.onchange=async()=>{d.shut=sh.checked;await save();sh.checked=!!d.shut;send({data:d,to:'#top',hit:'[data-now]',gap:160})};
/* いまの状況：押すとすぐ出る。もう一度押すと消える。3時間で自動で消える */
const ST=$('#st'),stv=()=>d.st&&Date.now()-d.st.at<108e5?d.st.t:'',mark=()=>ST&&$$('button',ST).forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===stv())));if(ST){mark();$$('button',ST).forEach(b=>b.onclick=async()=>{if(stv()===b.textContent)delete d.st;else d.st={t:b.textContent,at:Date.now()};await save();mark();send({data:d,to:'#top',hit:'[data-now]',gap:160});last={to:'#top',hit:'[data-now]',gap:160}})}
/* お休みの日：トップページと同じ決まり（定休日・祝日・年末年始）の上に、押した日を足し引きする */
const KC=$('#kcal');if(KC){const P2=x=>String(x).padStart(2,'0'),HOL=KO.cal.hol.split(' '),key=(y,m,q)=>String(y).slice(2)+P2(m+1)+P2(q),base=(y,m,q)=>!KO.cal.wk.includes(new Date(y,m,q).getDay())&&!HOL.includes(key(y,m,q));
const shut=k=>(d.off||[]).includes(k)?true:(d.open||[]).includes(k)?false:null,dr=()=>{const n=new Date;KC.innerHTML=[0,1].map(i=>{const a=new Date(n.getFullYear(),n.getMonth()+i,1),y=a.getFullYear(),m=a.getMonth(),L=new Date(y,m+1,0).getDate();let h=`<h3>${m+1}月</h3><div class="kg">`+'日月火水木金土'.split('').map(x=>`<i>${x}</i>`).join('')+'<s></s>'.repeat(a.getDay());for(let q=1;q<=L;q++){const k=key(y,m,q),c=shut(k)??!base(y,m,q);h+=`<button type="button" data-k="${k}" data-b="${+base(y,m,q)}" class="${c?'c':''}"${!i&&q<n.getDate()?' disabled':''} aria-label="${m+1}月${q}日 ${c?'休み':'営業'}">${q}<b>${c?'休':''}</b></button>`}return h+'</div>'}).join('')};dr();
KC.onclick=e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;const k=b.dataset.k,c=b.classList.contains('c');d.off=(d.off||[]).filter(x=>x!==k);d.open=(d.open||[]).filter(x=>x!==k);if(c&&b.dataset.b==='0')d.open.push(k);if(!c&&b.dataset.b==='1')d.off.push(k);dr();send({live:1,data:d})};KC.dr=dr;$('#kcb').onclick=()=>done('カレンダーを入れかえました。',{to:KO.look.cal[0],hit:KO.look.cal[2],gap:KO.look.cal[1]})}
$('#okc').onclick=()=>{$('#ok').hidden=true;go('home')};
/* スマホで見ているとき */
const vw=$('.vw'),see=o=>{vw.classList.toggle('on',o);if(o)setTimeout(()=>{fit();last&&send({...last});last=null},380)};$('#see').onclick=()=>see(true);$('.cl').onclick=()=>see(false);$('#okb').onclick=()=>{$('#ok').hidden=true;go('home');see(true)};
/* のせたものの一覧 */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FIRST=$('#lg').innerHTML,list=()=>{const L=[];(d.cases||[]).forEach((c,i)=>L.push(['cases',i,c.img,[c.a,c.name].filter(Boolean).join(' ')||c.w,c.w]));(d.posts||[]).forEach((p,i)=>L.push(['posts',i,p.img,p.title,KO.word.post]));
$('#lg').innerHTML=L.length?'<h2>のせたもの</h2><ul>'+L.map(x=>`<li><img src="${esc(x[2])}" alt=""><span><b>${esc(x[3])}</b><small>${esc(x[4])}</small></span><button type="button" data-x="${x[0]}:${x[1]}">取り消す</button></li>`).join('')+'</ul>':FIRST};
$('#lg').onclick=async e=>{const b=e.target.closest('[data-x]');if(!b)return;const [k,i]=b.dataset.x.split(':');d[k].splice(+i,1);await save();const L=KO.look[k==='cases'?'case':'post'];send({data:d,to:L[0],gap:L[1]});list()};
const rs=$('#reset');if(rs)rs.onclick=async()=>{d={};await save();mark();KC&&KC.dr();sh.checked=false;$('#ok').hidden=true;$$('form').forEach(clear);send({data:d,to:'#top',gap:200});go('home')};
list();
})();
