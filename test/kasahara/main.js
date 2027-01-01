'use strict';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const fill=t=>{const m=$('form [name=m]');if(m)m.value=t};
// 長い場面の進み具合
const SC=$$('[data-k]');const KF=new Map();let _t=0;function onk(s,f){KF.set($(s),f)}function _run(){_t=0;const H=innerHeight;for(const e of SC){const r=e.getBoundingClientRect();if(r.bottom<-H||r.top>H*2)continue;const k=RM?1:cl(-r.top/Math.max(1,r.height-H));e.style.setProperty('--k',k.toFixed(4));KF.get(e)&&KF.get(e)(k,r)}document.documentElement.classList.toggle('sc',scrollY>60);window.onscr&&onscr()}
addEventListener('scroll',()=>{if(!_t)_t=requestAnimationFrame(_run)},{passive:true});addEventListener('resize',()=>{if(!_t)_t=requestAnimationFrame(_run)});requestAnimationFrame(_run);
const _io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');_io.unobserve(x.target)}}),{threshold:.2});$$('[data-in]').forEach(e=>_io.observe(e));
const seen=(s,f,t=.35)=>{const e=typeof s==='string'?$(s):s;if(e)new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();f()}},{threshold:t}).observe(e)};
// 診断
function dx({root,Q,on,result,reset,note}){const R=$(root);let n=0,A=[];const q=f=>{R.dataset.n=n;if(n>=Q.length){const r=result(A);R.innerHTML=`<div class="dr" tabindex="-1"><p class="dl">${r.label}</p><h3>${r.h}</h3><p class="dw">${r.why}</p><ol>${r.list.map(x=>`<li>${x}</li>`).join('')}</ol><p class="df">${r.fit}</p><div class="dg"><a class="btn" href="#contact" data-c>${r.cta||'この結果を持って、相談する'}</a><span><button class="bk" data-b>ひとつ戻る</button><button class="bk" data-r>もう一度</button></span></div></div>`;$('[data-c]',R).onclick=()=>fill(`【診断の結果】\n${r.txt||r.h.replace(/<[^>]+>/g,'')}\n${Q.map((x,i)=>'・'+A[i][0].replace(/<[^>]+>/g,'')).join('\n')}\n\n`);if(f)$('.dr',R).focus({preventScroll:true});R.dispatchEvent(new CustomEvent('done',{detail:r}));return}
const c=Q[n];R.innerHTML=`<p class="dn"><b>${n+1}</b><small>/ ${Q.length}</small><i style="--p:${n/Q.length*100}%"></i></p><h3 tabindex="-1">${c.q}</h3>${c.s?`<p class="ds">${c.s}</p>`:''}<div class="da n${c.o.length}${c.o[0][2]?' pic':''}">${c.o.map((o,i)=>`<button data-i="${i}">${o[2]?`<img src="${o[2]}" alt="">`:''}<span>${o[0]}</span></button>`).join('')}</div>${n?'<button class="bk" data-b>ひとつ戻る</button>':''}`;if(f)$('h3',R).focus({preventScroll:true});on&&on(n,null,A)};
R.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('b'in b.dataset){n--;A.length=n;q(1)}else if('r'in b.dataset){n=0;A=[];reset&&reset();q(1)}else{A[n]=Q[n].o[b.dataset.i];b.classList.add('on');on&&on(n,A[n][1],A);setTimeout(()=>{n++;q(1)},RM?0:420)}};q();return{get A(){return A}}}
// 共通
const _mb=$('.mb');if(_mb){_mb.onclick=()=>_mb.setAttribute('aria-expanded',document.documentElement.classList.toggle('mo'));$$('header nav a').forEach(a=>a.onclick=()=>document.documentElement.classList.remove('mo'))}
const _f=$('form');if(_f)_f.onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。送信はされていません。お急ぎのときは、お電話ください。'};
const _g=$('.gate');if(_g){let ok=0;try{ok=sessionStorage.getItem('age')}catch(e){}if(ok)_g.hidden=true;else document.body.style.overflow='hidden';$('[data-y]',_g).onclick=()=>{_g.hidden=true;document.body.style.overflow='';try{sessionStorage.setItem('age',1)}catch(e){}};$('[data-n]',_g).onclick=()=>{$('.gp',_g).textContent='申し訳ありません。18歳未満の方は、ご覧いただけません。';$$('button',_g).forEach(b=>b.remove())}}
// 同じ場所の写真を、静かに入れかえる
class Fade{constructor(el){this.el=typeof el==='string'?$(el):el;this.cur=null;this.c={}}
pre(s){return this.c[s]||(this.c[s]=new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s}))}
async set(s,ms=1400,pos){if(this.src===s)return;this.src=s;const i=await this.pre(s);if(!i||this.src!==s)return;const n=document.createElement('img');n.src=s;n.alt='';n.className='fd';if(pos)n.style.objectPosition=pos;n.style.transition=`opacity ${RM?0:ms}ms ease`;n.style.opacity=this.cur?0:1;this.el.append(n);void n.offsetWidth;n.style.opacity=1;const o=this.cur;this.cur=n;setTimeout(()=>{o&&o.remove();[...this.el.querySelectorAll('.fd')].forEach(x=>{if(x!==this.cur&&x.nextSibling)x.remove()})},ms+80)}}
// 前とあとをくらべる
function compare(s,a=50){const b=typeof s==='string'?$(s):s,i=$('input',b);const u=()=>b.style.setProperty('--p',i.value+'%');i.oninput=u;i.value=a;u();seen(b,()=>{if(RM)return;const t0=performance.now();const f=n=>{const t=cl((n-t0)/2600);i.value=t<.5?lerp(50,84,ease(t*2)):lerp(84,44,ease(t*2-1));u();if(t<1)requestAnimationFrame(f)};requestAnimationFrame(f)},.5)}
const KO=[["春", "3月から5月", "雨樋に、冬のあいだの落ち葉がたまっていないか。|窓を開けて、床下の換気口の前に物がないかを見る。|庭木の枝が、屋根や壁にふれていないか。"], ["夏", "6月から8月", "お風呂と洗面所の、換気扇の音と吸いこみ。|北側の部屋の、壁ぎわの湿り気。|台風の前に、瓦や雨戸のがたつき。"], ["秋", "9月から11月", "雨のあと、天井や押し入れの天井にしみがないか。|外壁の継ぎ目と、窓まわりのすき間。|ベランダの排水口の落ち葉。"], ["冬", "12月から2月", "窓の結露をふいて、木の枠を乾かす。|給湯器と外の水道の、凍りそうな所。|すきま風の入る場所を、手でさがす。"]];
// 時間で変わる部屋
(()=>{const h=$('.hero'),f=new Fade('#hp');f.cur=$('#hp .fd');f.src='img/living.jpg';const b=$$('.tm button');let a=0;const go=k=>{f.set(`img/${k}.jpg`,1800);h.classList.toggle('nt1',k==='l_night');h.classList.toggle('nt0',k==='l_sunset');b.forEach(x=>x.classList.toggle('on',x.dataset.t===k))};const K=['living','l_sunset','l_night'];let i=0;go(K[0]);const au=()=>{clearInterval(a);if(!RM)a=setInterval(()=>{if(scrollY<innerHeight*.6&&!document.hidden)go(K[i=(i+1)%3])},6500)};au();$('.tm').onclick=e=>{const x=e.target.closest('button');if(x){i=K.indexOf(x.dataset.t);go(K[i]);au()}}})();
// 家ができるまで
(()=>{const p=$$('.tp img'),l=$$('.ts li');onk('.tt',k=>{const n=Math.min(3,Math.floor(k*4.05));p.forEach((e,i)=>e.classList.toggle('on',i<=n));l.forEach((e,i)=>e.classList.toggle('on',innerWidth<821?i===n:i<=n&&i>=n))});p[0].classList.add('on');l[0].classList.add('on')})();
// 道しるべ
(()=>{const f=new Fade('#dv');const S=['l_before','joint','keisodo','feet','house'];
dx({root:'#dx',Q:[{q:'いまのお住まいは？',o:[['古い一戸建て','old'],['築10年くらいまでの家','new'],['マンション','man'],['これから建てる土地がある','land']]},{q:'いちばん気になっていることは？',o:[['冬の寒さ、夏の暑さ','temp'],['暗い、狭い、間取りが合わない','plan'],['地震への強さ','quake'],['段差や、水まわりの古さ','water'],['細かな傷みが増えてきた','small']]},{q:'残したいものは、ありますか？',o:[['柱や梁、建具','wood'],['庭と、窓からの景色','garden'],['家族の思い出のある場所','memory'],['とくにない','none']]},{q:'これから、だれと暮らしますか？',o:[['夫婦ふたりで','two'],['子どもと一緒に','kid'],['親と一緒に','par'],['次の世代に引き継ぎたい','next']]},{q:'毎日ふれたい手ざわりは？',o:[['素足にやさしい、木の床','floor'],['土の壁の、落ち着き','wall'],['朝の光','light'],['風の通り道','wind']]}],
on(n,v){if(v===null)f.set(`img/${S[n]}.jpg`)},
result(A){const[h,w,k,p,t]=A.map(a=>a[1]);let R,im,why,fit;
if(h==='land'){R='建てる';im='house';why='土地の風と光を読むところから、はじめられます。自然素材の注文住宅「やすらぎの家」が、いちばん合いそうです。';fit='笠原の仕事：自然素材の注文住宅「やすらぎの家」'}
else if(w==='small'||h==='new'&&w!=='plan'){R='家守り';im='l_night';why='いまの家を、長くもたせる段階です。大きく変える前に、点検と小さな手入れで整えます。';fit='笠原の仕事：点検と修理の「家守り」'}
else if(h==='man'){R='住みながら直す';im='kitchen';why='マンションは、部屋ごとに順番に直せます。暮らしを止めずに、手ざわりを変えていけます。';fit='笠原の仕事：マンションのリフォーム'}
else if(w==='quake'){R='骨組みから直す';im='l_frame';why='壁を開けて、柱と梁の状態を見ます。強さと暖かさを、一度に整えられる機会です。';fit='笠原の仕事：耐震リフォーム、フルリフォーム'}
else if(w==='water'){R='水まわりから直す';im='kitchen';why='毎日使う場所から直すと、暮らしの変化がいちばん早く感じられます。段差も、同時になくせます。';fit='笠原の仕事：水まわりのリフォーム'}
else if(k==='none'&&w==='plan'){R='建て替えも、くらべてみる';im='house';why='残したいものがとくになく、間取りを大きく変えたいなら、直す場合と建てる場合の両方を並べて考えるのがよさそうです。';fit='笠原の仕事：注文住宅「やすらぎの家」、フルリフォーム'}
else{R='まるごと直す';im='kitchen';why='骨組みを活かして、中身を今の暮らしに合わせます。家の記憶を残したまま、暖かく、明るくできます。';fit='笠原の仕事：フルリフォーム'}
f.set(`img/${im}.jpg`,1800);
return{label:'あなたの道しるべ',h:R,why,fit,list:[{wood:'残したい柱や建具に、印をつけて写真を撮っておく。',garden:'窓から庭を見た写真を、朝と夕方に1枚ずつ。',memory:'思い出のある場所と、その話を、家族で1つずつ出し合う。',none:'いまの家で「好きな所」を、3つだけ書き出してみる。'}[k],{two:'使わなくなった部屋を、どう使いたいかを話しておく。',kid:'宿題や遊びを、どこでしてほしいかを考える。',par:'夜中にトイレへ行く道を、一緒に歩いてみる。',next:'引き継ぐ人が、いつごろどこで暮らすかを聞いておく。'}[p],{floor:'木の床は、素足で見本にのって選ぶ。',wall:'土の壁は、大きめの見本を昼と夜の両方で見る。',light:'朝いちばんに光が入る窓を、確かめておく。',wind:'窓を2か所開けて、風の通る向きをメモする。'}[t]],txt:R}}})})();
compare('.ba');
// 年輪
(()=>{const c=$('.rz circle'),z=$('.hs'),y=$('.yr'),e=$$('.ev p');onk('.hy',k=>{const t=cl((k-.05)/.85),v=Math.round(1925+t*100),r=70+1120*t;c.setAttribute('r',r);const m=innerWidth<821;z.style.setProperty('--z',m?lerp(5,1.22,Math.pow(t,.55)):lerp(3.4,1,Math.pow(t,.6)));y.textContent=v;let on=null;for(const p of e)if(v>=+p.dataset.y)on=p;e.forEach(p=>p.classList.toggle('on',p===on))});e[0].classList.add('on')})();
// 虫めがね
$$('.lp').forEach(g=>{const d=$('div',g),i=$('i',g),s=g.dataset.s;let im;const mv=(x,y)=>{const r=d.getBoundingClientRect();if(!im){im=new Image;im.src=s;i.style.backgroundImage=`url(${s})`}const a=16/9,w=r.width,h=r.height,cw=Math.max(w,h*a),ch=cw/a,Z=2.6;i.style.left=x+'px';i.style.top=y+'px';i.style.backgroundSize=`${cw*Z}px ${ch*Z}px`;i.style.backgroundPosition=`${-((x+(cw-w)/2)*Z-105)}px ${-((y+(ch-h)/2)*Z-105)}px`};d.addEventListener('pointermove',e=>{const r=d.getBoundingClientRect();g.classList.add('on');mv(e.clientX-r.left,e.clientY-r.top)});d.addEventListener('pointerleave',()=>g.classList.remove('on'));seen(g,()=>{const r=d.getBoundingClientRect();mv(r.width*.55,r.height*.5);g.classList.add('on')},.6)});
// 暦
(()=>{const b=$$('.kt button'),C=['#4d6b45','#2c5a5e','#7a4a2a','#3b4550'],s=$('.koy');const go=i=>{b.forEach((x,j)=>x.classList.toggle('on',i===j));$('.kn').textContent=KO[i][1];$('.kb ul').innerHTML=KO[i][2].split('|').map(x=>`<li>${x}</li>`).join('');s.style.background=C[i]};b.forEach((x,i)=>x.onclick=()=>go(i));const m=new Date().getMonth()+1;go(m>2&&m<6?0:m>5&&m<9?1:m>8&&m<12?2:3)})();

$$('.mt2').forEach(t=>{const b=$$('button',t),p=$$('[role=tabpanel]',t.parentNode);b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-selected',i===j));p.forEach((y,j)=>y.hidden=i!==j)})});
$$('.Mg').forEach(g=>{const i=$('input',g),d=$$('dl div',g),z=$('.g0',g);i.oninput=()=>{const q=i.value.trim();let n=0;d.forEach(e=>{const h=q&&!e.textContent.includes(q);e.hidden=h;n+=!h});z.hidden=n>0}});
$$('.Mk').forEach(k=>{const r=$('.kr',k),R=JSON.parse(r.dataset.r),c=$$('input',k);const go=()=>{const on=c.filter(x=>x.checked);$('b',r).textContent=on.length;$('span',r).textContent=R.filter(x=>on.length>=x[0]).pop()[1];$('a',r).onclick=()=>on.length&&fill('【気になる所】\n'+on.map(x=>'・'+x.value).join('\n')+'\n\n')};c.forEach(x=>x.onchange=go);go()});
