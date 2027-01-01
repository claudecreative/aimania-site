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
// 塗る前の写真の上に、塗ったあとの写真が刷毛で出てくる
class Brush{constructor(cv,src,w=1600){this.cv=cv;this.W=cv.width=w;this.H=cv.height=Math.round(w*.5625);this.x=cv.getContext('2d');this.M=document.createElement('canvas');this.M.width=this.W;this.M.height=this.H;this.m=this.M.getContext('2d');this.i=new Image;this.i.onload=()=>{this.ok=1;this.draw()};this.i.src=src}
draw(){if(!this.ok||this._r)return;this._r=requestAnimationFrame(()=>{this._r=0;const x=this.x;x.globalCompositeOperation='copy';x.drawImage(this.M,0,0);x.globalCompositeOperation='source-in';x.drawImage(this.i,0,0,this.W,this.H);x.globalCompositeOperation='source-over'})}
line(x0,y0,x1,y1,w){const p=this.m,L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L;p.lineCap='butt';p.strokeStyle='#000';p.lineWidth=w*.86;p.globalAlpha=1;p.beginPath();p.moveTo(x0-(x1-x0)/L*w*.16,y0-(y1-y0)/L*w*.16);p.lineTo(x1+(x1-x0)/L*w*.16,y1+(y1-y0)/L*w*.16);p.stroke();for(let i=0;i<16;i++){const u=(i<8?-1:1)*(.40+(i%8)*.014),r=(Math.sin(i*91.7)*9999)%1;p.globalAlpha=.25+Math.abs(r)*.5;p.lineWidth=w*.02;p.beginPath();p.moveTo(x0+nx*w*u,y0+ny*w*u);p.lineTo(x1+nx*w*u+(x1-x0)/L*r*w*.1,y1+ny*w*u+(y1-y0)/L*r*w*.1);p.stroke()}p.globalAlpha=1;this.draw()}
at(e){const r=this.cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*this.W,(e.clientY-r.top)/r.height*this.H]}
auto(path,w,dur,cb){cancelAnimationFrame(this._a);if(RM){this.all();cb&&cb(1);return}const seg=[];let T=0;for(let i=1;i<path.length;i++){const l=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);seg.push([path[i-1],path[i],T,T+=l])}const t0=performance.now();let px=path[0];const f=t=>{const d=cl((t-t0)/dur)*T;for(const s of seg){if(s[3]<=this._d||s[2]>d)continue;const k=cl((d-s[2])/(s[3]-s[2])),q=[lerp(s[0][0],s[1][0],k),lerp(s[0][1],s[1][1],k)];if(Math.hypot(q[0]-px[0],q[1]-px[1])>1)this.line(px[0],px[1],q[0],q[1],w);px=q}this._d=d;cb&&cb(d/T,px);if(d<T)this._a=requestAnimationFrame(f)};this._d=0;this._a=requestAnimationFrame(f)}
all(){cancelAnimationFrame(this._a);this.m.globalAlpha=1;this.m.fillRect(0,0,this.W,this.H);this.draw()}
clear(){cancelAnimationFrame(this._a);this.m.clearRect(0,0,this.W,this.H);this.draw()}}
const QT=[["塗る面の広さ", "測った数字があると、ほかの会社の見積りとも比べられます。「この広さは、どうやって出しましたか」と聞いてみてください。"], ["引いた所", "引いていない見積りは、広さが大きめに出ます。家の図に、引いた所の印があると安心です。"], ["下地の手当て", "塗る前の手当てで、もちが変わります。どこを、どう直すのかを聞いておきましょう。"], ["塗る回数と、塗料の名前", "名前があれば、どんな塗料かを自分でも調べられます。"], ["足場と、洗い", "あとから足される項目がないかを、契約の前に確かめておきます。"]];
// 測る
(()=>{const s=$('.ms .st'),d=$$('.mt div');let p=-1;onk('.ms',k=>{const n=Math.min(3,Math.floor(k*4.1));if(n===p)return;p=n;for(let i=1;i<4;i++)s.classList.toggle('s'+i,i<=n);d.forEach((e,i)=>e.classList.toggle('on',i===n))});d[0].classList.add('on')})();
// ひと塗り
(()=>{const st=$('#pn'),B=new Brush($('#pc'),'img/home.jpg'),r=$('.rl'),W=118;let l=null,auto=1;const P=[];for(let i=0;i<9;i++){const x=440+i*80;P.push(i%2?[x,800]:[x,70],i%2?[x,70]:[x,800])}
const show=(x,y)=>{const a=$('#pc').getBoundingClientRect(),b=st.getBoundingClientRect(),z=a.width/1600;r.style.width=r.style.height=W*z+'px';r.style.margin=`${-W*z/2}px 0 0 ${-W*z/2}px`;r.style.transform=`translate(${a.left-b.left+x*z}px,${a.top-b.top+y*z}px)`;r.classList.add('on')};
const all=()=>{auto=1;B.auto(P,W,5200,(k,q)=>{show(...q);if(k>=1){r.classList.remove('on');auto=0}})};
st.addEventListener('pointermove',e=>{if(auto||e.target.closest('button'))return;const q=B.at(e);if(l)B.line(l[0],l[1],q[0],q[1],W);l=q;show(...q)});st.addEventListener('pointerleave',()=>{l=null;r.classList.remove('on')});st.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))l=B.at(e)});
$('#pa').onclick=()=>{B.clear();all()};$('#pb').onclick=()=>{B.clear();auto=0;l=null;r.classList.remove('on')};
seen(st,()=>{B.auto(P.slice(0,6),W,2300,(k,q)=>{show(...q);if(k>=1)auto=0})},.7);if(RM)B.all()})();
// 見積書
(()=>{const b=$$('.pp button'),k=$('.qk');const go=i=>{b.forEach((x,j)=>x.classList.toggle('on',i===j));$('b',k).textContent=QT[i][0];$('span',k).textContent=QT[i][1]};b.forEach((x,i)=>x.onclick=()=>go(i));go(0)})();
// 診断
(()=>{const pos=[[560,664],[974,596],[600,392],[470,362],[395,560]],lo=$('.lo'),dp=$('.dp'),pins=$('.pins');const C={g:'#4f9a6b',y:'#d8a23a',r:'#c8442f'};let cur=0;
const mv=i=>{cur=i;const[x,y]=pos[i],w=dp.clientWidth,h=dp.clientHeight,Z=2.7,R=lo.clientWidth/2;lo.style.opacity=1;lo.style.left=x/16+'%';lo.style.top=y/9+'%';lo.style.backgroundImage='url(img/home_before.jpg)';lo.style.backgroundSize=`${w*Z}px ${h*Z}px`;lo.style.backgroundPosition=`${-(x/1600*w*Z-R)}px ${-(y/900*h*Z-R)}px`};
const pin=A=>pins.innerHTML=A.map((a,i)=>`<i style="left:${pos[i][0]/16}%;top:${pos[i][1]/9}%;--c:${C[a[1][0]]}"></i>`).join('');addEventListener('resize',()=>mv(cur));
dx({root:'#dx',Q:[{q:'壁をさわると？',s:'手のひらで、軽くこすってみてください。',o:[['何もつかない','g'],['少し、白くなる','y'],['べったり、粉がつく','r'],['黒い汚れや、雨だれが目立つ','yd']]},{q:'ひびは、ありますか？',s:'窓の角と、壁のまんなかを見ます。',o:[['見あたらない','g'],['髪の毛くらいの、細いひび','y'],['名刺の厚みが入りそうなひび','r'],['目地が切れている','rj']]},{q:'軒の裏は？',s:'屋根の下の、天井のような所です。',o:[['きれい','g'],['色があせている','y'],['しみや、はがれがある','r']]},{q:'屋根は？',s:'道の反対側や、2階の窓から見える所だけで大丈夫です。',o:[['気にならない','g'],['色があせた、コケが出ている','y'],['夏、2階がとても暑い','yh'],['見えない、わからない','gu']]},{q:'お隣との間は？',s:'足場が組めるかの目安です。',o:[['人が楽に通れる','g'],['横向きなら通れる','yn'],['とてもせまい','rn'],['集合住宅・ビル','gb']]}],
on(n,v,A){if(v===null){mv(n);pin(A)}},
result(A){lo.style.opacity=0;pin(A);const[a,b,c,r,n]=A.map(x=>x[1]);let h,w,l,f;
if(c==='r'&&b[0]==='r'){h='早めに、見てもらう';w='ひびと、軒裏のしみが重なっています。雨水の通り道ができているかもしれません。塗る前に、まず入り口を探します。';l=['雨の日に、しみが広がるかを見て、写真を撮る。','しみの真上にある、屋根と雨樋を地上から見る。','ひびの場所を、家の図に書きこんでおく。'];f='矢口の仕事：診断、下地の手当てと外壁塗装'}
else if(c==='r'){h='軒の裏から、調べる';w='軒裏のしみは、屋根や雨樋から水が回っている合図のことがあります。壁より先に、上を見たほうがよさそうです。';l=['雨樋から、水があふれていないかを雨の日に見る。','しみの大きさを、鉛筆でなぞらず写真で残す。','屋根には上がらず、離れた所から撮る。'];f='矢口の仕事：診断、屋根の塗装'}
else if(b==='rj'||b==='r'){h='ひびの手当てを、先に';w=b==='rj'?'目地の切れ目は、雨水の入り口になります。塗るだけでは埋まらないので、打ち替えから考えます。':'幅のあるひびは、上から塗っても、また出てきます。埋めてから塗る順番が大切です。';l=['ひびの横に硬貨を当てて、大きさがわかる写真を撮る。','同じ面に、ほかのひびがないかを探す。','見積書に「下地の手当て」の行があるかを見る。'];f='矢口の仕事：下地の手当てと外壁塗装'}
else if(r==='yh'){h='屋根から、考える';w='2階の暑さが気になるなら、壁より先に屋根です。遮熱の塗料で、日ざしの熱をためにくくする方法があります。';l=['晴れた日の午後、2階の天井をさわってみる。','屋根の材料がわかる図面を探しておく。','前に塗った時期を、家の記録で確かめる。'];f='矢口の仕事：遮熱塗料の屋根塗装'}
else if(a==='r'){h='塗り替えを、考えはじめる';w='手につく粉は、塗料の膜が弱ってきた合図です。ひびがないうちなら、下地の手当ても少なくてすみます。';l=['東西南北の壁を、1か所ずつこすって比べる。','2、3社から、測った広さ入りの見積りを取る。','好きな色の家を、近所で3軒見つけておく。'];f='矢口の仕事：外壁塗装'}
else if(a==='yd'||r==='y'&&a==='g'){h='洗うだけでも、よさそう';w='膜はまだ元気で、表に汚れがついている段階のようです。塗る前に、洗ってようすを見る方法もあります。';l=['汚れをぬれた布でふいて、落ちるかを試す。','日の当たらない北側の壁を見る。','植木が壁にふれていたら、少し離す。'];f='矢口の仕事：高圧水洗浄だけのご依頼'}
else if([a,b,c,r].every(x=>x[0]==='g')){h='いまは、様子を見る';w='急いで塗る理由は、見あたりません。次に見る時期を決めておけば、それで十分です。';l=['家のまわりを1周して、四方の壁を写真に撮る。','同じ場所を、来年の同じ季節に撮る。','前の工事の書類を、ひとまとめにしておく。'];f='矢口の仕事：気になったときの診断'}
else{h='次の塗り替えを、計画する';w='小さな変化が出はじめています。急ぐほどではありませんが、選ぶ時間がある今がいちばん落ち着いて比べられます。';l=['細いひびに日付を書いた紙を添えて、写真を撮る。','半年後に、同じ場所をもう一度見る。','見積りは「測って出す」会社に頼む。'];f='矢口の仕事：診断と、実測の見積り'}
if(n[1]==='n'&&n!=='g')f+='。お隣が近い壁は、ブランコ工法も選べます';if(n==='gb')f+='。ビルは、ブランコ工法もお受けします';
return{label:'あなたの家の見立て',h,why:w,list:l,fit:f}}})})();
// 塗れるところ
(()=>{const f=new Fade('#wv'),b=$$('.wl button');const go=x=>{b.forEach(y=>y.classList.toggle('on',y===x));f.set(`img/${x.dataset.s}.jpg`,900)};b.forEach(x=>{x.onclick=()=>go(x);x.onpointerenter=e=>{if(e.pointerType==='mouse')go(x)};x.onfocus=()=>go(x)});go(b[0]);if(innerWidth<821)new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&go(x.target)),{rootMargin:'-52% 0px -40% 0px'}).observe?b.forEach(x=>{(window._wo??=new IntersectionObserver(e=>e.forEach(y=>y.isIntersecting&&go(y.target)),{rootMargin:'-54% 0px -40% 0px'})).observe(x)}):0})();
seen('.fl ol',()=>$('.fl ol').classList.add('in'),.4);
(()=>{const b=$$('.cb button');b.forEach(x=>x.onclick=()=>b.forEach(y=>y.setAttribute('aria-expanded',y===x)))})();
// みろ・いい・いろ
(()=>{const C=['#1d4e89','#d8a23a','#4b7f8f','#b9583a','#7d8f5b','#1d4e89'],i=$$('.miro i');i.forEach((x,j)=>x.style.setProperty('--c',C[j]));seen('.miro',()=>i.forEach((x,j)=>setTimeout(()=>x.classList.add('on'),RM?0:300+j*340)),.6)})();

$$('.mt2').forEach(t=>{const b=$$('button',t),p=$$('[role=tabpanel]',t.parentNode);b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>y.setAttribute('aria-selected',i===j));p.forEach((y,j)=>y.hidden=i!==j)})});
$$('.Mg').forEach(g=>{const i=$('input',g),d=$$('dl div',g),z=$('.g0',g);i.oninput=()=>{const q=i.value.trim();let n=0;d.forEach(e=>{const h=q&&!e.textContent.includes(q);e.hidden=h;n+=!h});z.hidden=n>0}});
$$('.Mk').forEach(k=>{const r=$('.kr',k),R=JSON.parse(r.dataset.r),c=$$('input',k);const go=()=>{const on=c.filter(x=>x.checked);$('b',r).textContent=on.length;$('span',r).textContent=R.filter(x=>on.length>=x[0]).pop()[1];$('a',r).onclick=()=>on.length&&fill('【気になる所】\n'+on.map(x=>'・'+x.value).join('\n')+'\n\n')};c.forEach(x=>x.onchange=go);go()});
