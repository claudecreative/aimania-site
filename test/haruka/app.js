const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const hd=$('#hd'),sc=()=>hd.classList.toggle('on',scrollY>40||!$('.hero'));addEventListener('scroll',sc,{passive:true});sc();
const mb=$('#mb'),mn=$('#mn'),menu=o=>{document.documentElement.classList.toggle('mo',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く')};
mb.onclick=()=>menu(!document.documentElement.classList.contains('mo'));$$('a',mn).forEach(a=>a.onclick=()=>menu(false));addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});
$$('.q').forEach(q=>{const b=$('button',q);b.onclick=()=>{const o=q.classList.toggle('op');b.setAttribute('aria-expanded',o)}});
const cp=$('.cp');if(cp)cp.onclick=async()=>{const t='hello@haruka-design.example';let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){const i=document.createElement('textarea');i.value=t;document.body.append(i);i.select();ok=document.execCommand('copy');i.remove();cp.focus()}const s=$('.ts');s.textContent=ok?'コピーしました':'長押しでコピーしてください';s.classList.add('on');clearTimeout(cp.t);cp.t=setTimeout(()=>s.classList.remove('on'),2200)};
$$('.fl button').forEach(b=>b.onclick=()=>{$$('.fl button').forEach(x=>x.setAttribute('aria-pressed',x==b));$$('.wk li').forEach(l=>l.hidden=b.dataset.c&&l.dataset.c!=b.dataset.c)});
