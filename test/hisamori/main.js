const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
'use strict';
const ST={white:{n:'白磁',c:[[.95,.955,.94],[.87,.9,.895],[.98,.98,.965]],g:[.77,.775,.765],l:1.,d:0},indigo:{n:'藍',c:[[.1,.2,.42],[.17,.32,.58],[.055,.115,.28]],g:[.83,.83,.81],l:1.,d:1},moss:{n:'若草',c:[[.5,.63,.4],[.64,.75,.52],[.4,.52,.32]],g:[.9,.9,.86],l:.9,d:1},terra:{n:'テラコッタ',c:[[.72,.38,.25],[.82,.5,.35],[.6,.29,.19]],g:[.84,.79,.72],l:.22,d:1},sumi:{n:'墨',c:[[.13,.14,.155],[.2,.215,.235],[.085,.09,.105]],g:[.34,.345,.35],l:.75,d:1},mix:{n:'モザイク',c:[[.93,.935,.91],[.34,.55,.63],[.85,.62,.42]],g:[.92,.915,.89],l:.9,d:0}};
const GR={white:[.93,.93,.91],gray:[.62,.63,.63],dark:[.2,.21,.22]};
const PT={sq:0,brick:1,herring:2,hex:3,mosaic:4,stack:5};
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform vec2 R,O,L;uniform float KS,S,W,T,pA,pB,lA,lB,RO,MU;uniform vec3 a0,a1,a2,ag,b0,b1,b2,bg;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.3+ns(p*4.3+3.)*.15;}
void cell(vec2 p,float k,out vec2 id,out vec2 uv,out vec2 sz,out float d){
 if(k<.5){sz=vec2(S);id=floor(p/S);uv=p-id*S;}
 else if(k<1.5){sz=vec2(S*1.5,S*.62);float r=floor(p.y/sz.y);p.x+=mod(r,2.)*sz.x*.5;id=vec2(floor(p.x/sz.x),r);uv=p-id*sz;}
 else if(k<2.5){float u=S*.52;p=mat2(.7071,-.7071,.7071,.7071)*p;vec2 c=floor(p/u);float r=mod(c.x-c.y,4.);vec2 o;if(r<.5){o=c;sz=vec2(2.,1.);}else if(r<1.5){o=c-vec2(1.,0.);sz=vec2(2.,1.);}else if(r<2.5){o=c-vec2(0.,1.);sz=vec2(1.,2.);}else{o=c;sz=vec2(1.,2.);}id=o;uv=p-o*u;sz*=u;}
 else if(k<3.5){float s=S*.56;vec2 q=p/s;vec2 r=vec2(1.,1.7320508);vec2 a=mod(q,r)-r*.5,b=mod(q-r*.5,r)-r*.5;vec2 g=dot(a,a)<dot(b,b)?a:b;id=floor((q-g)*2.+.5);uv=(g+.5)*s;sz=vec2(s);vec2 z=abs(g);d=(.5-max(dot(z,vec2(.5,.8660254)),z.x))*s;return;}
 else if(k<4.5){sz=vec2(S*.25);id=floor(p/sz);uv=p-id*sz;}
 else{sz=vec2(S*.36,S*1.25);id=floor(p/sz);uv=p-id*sz;}
 vec2 e=min(uv,sz-uv);d=min(e.x,e.y);float rr=S*.05;vec2 q=rr-e;if(q.x>0.&&q.y>0.)d=rr-length(q);}
vec3 wall(vec2 p,float k,vec3 c0,vec3 c1,vec3 c2,vec3 gc,float gl){
 vec2 id,uv,sz;float d;cell(p,k,id,uv,sz,d);float r=h1(id+3.1),r2=h1(id*1.7+9.2);float jw=max(1.,S*(k>3.5&&k<4.5?.012:.02));
 float n=fb(p/S*1.7+r*40.),n2=ns(p/S*14.+r*9.);
 vec3 c=mix(c0,c1,smoothstep(.25,.85,n*.75+r*.42));c=mix(c,c2,smoothstep(.62,1.,r2)*.55);
 if(k>3.5&&k<4.5&&MU>.5)c=r<.46?c0:(r<.76?c1:c2)*(.9+.2*r2);
 c*=.955+.09*r2;c=mix(c,c*(.93+.14*n2),1.-gl*.6);
 float bw=S*(k>3.5&&k<4.5?.03:.055);float e=clamp((d-jw)/bw,0.,1.);
 c=mix(c,c1*1.06,(1.-e)*.35*gl);
 vec2 t=(vec2(r,r2)-.5)*.16;vec2 w=vec2(fb(p/S*2.2+r*20.)-.5,fb(p/S*2.2+31.+r2*20.)-.5)*.17*gl;
 vec2 ed=vec2(0.);vec2 q=uv/sz-.5;float eb=1.-e;vec2 ee=min(uv,sz-uv);ed=sign(q)*eb*.5*smoothstep(-S*.02,S*.02,ee.yx-ee);if(k>2.5&&k<3.5)ed=normalize(q+.0001)*eb*.5;
 vec3 N=normalize(vec3(t+w+ed,1.));vec2 lv=(L-p)/max(R.x,R.y);vec3 Ld=normalize(vec3(lv*1.5,.62));
 float di=clamp(dot(N,Ld),0.,1.);float fa=1.-clamp(length(lv)*.62,0.,.5)*.75;
 vec3 H=normalize(Ld+vec3(0.,0.,1.));float sp=pow(clamp(dot(N,H),0.,1.),mix(14.,150.,gl))*mix(.1,.95,gl);
 float wv=N.x*1.3+N.y*.7+.04;float wn=smoothstep(.0,.2,wv)*smoothstep(.42,.2,wv)*gl*.075;
 c=c*(.6+.6*di)*(.25+.75*fa)+sp*fa*.8*KS+wn*fa;
 vec3 g=gc*(.84+.16*ns(p/S*40.))*(.62+.38*fa);float sh=smoothstep(jw*.2,jw*1.2,d);
 return mix(g*mix(1.,.74,smoothstep(0.,jw,d)),c,sh);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 b=floor(p/S),c=(b+.5)*S;
 float t=clamp((W-length(c-O))/(S*3.2)+(h1(b)-.5)*.22,0.,1.);t=t*t*(3.-2.*t);float an=t*3.14159265,cs=cos(an);vec3 col;
 if(t<=0.)col=wall(p,pA,a0,a1,a2,ag,lA);else if(t>=1.)col=wall(p,pB,b0,b1,b2,bg,lB);
 else{float w=abs(cs);vec2 q=p-c;float pr=1.+.18*sin(an)*(q.x/S)*sign(cs);float x=q.x/max(w,.001);float y=q.y*pr;
  if(abs(x)>S*.5||abs(y)>S*.5)col=vec3(.2,.19,.175)*(.8+.3*ns(p/S*30.));
  else{vec2 s=c+vec2(x,y);col=(cs>0.?wall(s,pA,a0,a1,a2,ag,lA):wall(s,pB,b0,b1,b2,bg,lB))*(.5+.5*w)+.16*sin(an)*smoothstep(.2,0.,abs(x/S-.15));}}
 gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(.97)),1.);}`;
class Wall{
 constructor(cv,o={}){this.cv=cv;this.o=Object.assign({size:110,dpr:1.5,style:'white',pat:'sq',grout:null},o);const g=this.g=cv.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});if(!g){cv.classList.add('nogl');return}
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};const p=this.p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'a');g.vertexAttribPointer(g.getAttribLocation(p,'a'),2,g.FLOAT,false,0,0);this.u={};
  this.A={s:this.o.style,p:this.o.pat,g:this.o.grout};this.B=this.A;this.w=1e6;this.L=[.3,.2];this.LT=[.3,.2];this.q=[];this.vis=true;new ResizeObserver(()=>this.fit()).observe(cv);new IntersectionObserver(e=>{this.vis=e[0].isIntersecting;this.kick()}).observe(cv);this.fit()}
 U(n){return this.u[n]??(this.u[n]=this.g.getUniformLocation(this.p,n))}
 fit(){const d=Math.min(devicePixelRatio||1,this.o.dpr),w=Math.max(2,Math.round(this.cv.clientWidth*d)),h=Math.max(2,Math.round(this.cv.clientHeight*d));if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h}this.d=d;this.kick()}
 light(x,y){this.LT=[x,y];this.kick()}
 set(s,p,gr,x=.5,y=.5,sp=1){if(!this.g)return;const n={s:s||this.B.s,p:p||this.B.p,g:gr===undefined?this.B.g:gr};if(n.s===this.B.s&&n.p===this.B.p&&n.g===this.B.g)return;if(this.w<this.max()){this.next=[n,x,y,sp];return}this.A=this.B;this.B=n;this.O=[x,y];this.w=0;this.sp=sp;this.t0=performance.now();if(RM){this.w=1e6}this.kick()}
 max(){return Math.hypot(this.cv.width,this.cv.height)+this.S()*5}
 S(){return (typeof this.o.size==='function'?this.o.size(this.cv.clientWidth):this.o.size)*this.d}
 kick(){if(!this.r&&this.vis&&this.g)this.r=requestAnimationFrame(t=>this.draw(t))}
 draw(t){this.r=0;const g=this.g,c=this.cv;if(!this.vis)return;let go=false;if(this.w<this.max()){this.w=(t-this.t0)/1000*c.width*.62*(this.sp||1)*Math.max(1,900/c.clientWidth);go=true}else if(this.next){const n=this.next;this.next=null;this.A=this.B;this.B=n[0];this.O=[n[1],n[2]];this.sp=n[3];this.w=0;this.t0=t;go=true}
  for(const i of[0,1]){const e=this.LT[i]-this.L[i];if(Math.abs(e)>.002){this.L[i]+=e*.09;go=true}}
  g.viewport(0,0,c.width,c.height);const u=(n,...v)=>g['uniform'+v.length+'f'](this.U(n),...v),O=this.O||[.5,.5];u('R',c.width,c.height);u('S',this.S());u('O',O[0]*c.width,O[1]*c.height);u('L',this.L[0]*c.width,this.L[1]*c.height);u('W',this.w);u('KS',this.o.spec??1);u('MU',(this.A.s==='mix'||this.B.s==='mix')?1:0);
  for(const[k,z]of[['A',this.A],['B',this.B]]){const s=ST[z.s],l=k.toLowerCase();u('p'+k,PT[z.p]);u('l'+k,z.m?.15:s.l);s.c.forEach((v,i)=>u(l+i,...v));u(l+'g',...(z.g?GR[z.g]:s.g))}
  g.drawArrays(g.TRIANGLES,0,3);if(go)this.kick()}}

const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// 最初の画面
const hero=$('.hero'),hw=new Wall($('#hw'),{size:w=>Math.max(88,w/11),style:'white',pat:'sq',dpr:1.25});
const sw=$('.sw');const ORD=['white','indigo','moss','terra','sumi','mix'];sw.innerHTML=ORD.map(k=>`<button data-s="${k}"><i></i>${ST[k].n}</button>`).join('');
let hi=0,auto=0,tm=0;const PP={white:'sq',indigo:'sq',moss:'brick',terra:'herring',sumi:'stack',mix:'mosaic'};
function dress(k,x=.7,y=.4,user){hw.set(k,PP[k],null,x,y);hi=ORD.indexOf(k);$$('button',sw).forEach(b=>b.classList.toggle('on',b.dataset.s===k));if(user){clearInterval(auto);auto=setInterval(next,9000)}}
const next=()=>{if(!RM&&scrollY<innerHeight)dress(ORD[(hi+1)%6],.15+Math.random()*.7,.2+Math.random()*.6)};
sw.onclick=e=>{const b=e.target.closest('button');if(b){const r=b.getBoundingClientRect(),h=hero.getBoundingClientRect();dress(b.dataset.s,(r.left+r.width/2-h.left)/h.width,(r.top-h.top)/h.height,1)}};
let px=0,py=0,mv=0;hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;hw.light(x,y);mv+=Math.hypot(e.clientX-px,e.clientY-py);px=e.clientX;py=e.clientY;if(mv>900&&!e.target.closest('a,button')){mv=0;dress(ORD[(hi+1)%6],x,y,1)}});
hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;const r=hero.getBoundingClientRect();dress(ORD[(hi+1)%6],(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,1)});
dress('white');setTimeout(()=>{if(hi===0)dress('indigo',.85,.3)},2200);auto=setInterval(next,8000);
// 診断
(()=>{const w=new Wall($('#dw'),{size:c=>c/5.2,style:'white',dpr:1.4}),S=$('.ds'),T=$('.tag');
const Q=[['どこに、着せたいですか？',[['台所','k'],['お風呂','b'],['トイレ','t'],['玄関','e']]],['その場所の光は？',[['朝日が入る','am'],['昼、明るい','noon'],['夕日が入る','pm'],['ほとんど入らない','dark']]],['ふだんの暮らしは？',[['よく料理をする','cook'],['掃除は手早く','quick'],['小さな子がいる','kid'],['年配の家族がいる','old']]],['どんな気分にしたい？',[['さわやか','fresh'],['落ち着く','calm'],['はなやか','gay'],['なつかしい','nost']]],['さわりたいのは？',[['つるっと艶',' g'],['さらっとマット','m'],['でこぼこの手ざわり','r']]]];
const C={fresh:{am:'moss',noon:'moss',pm:'white',dark:'white'},calm:{am:'indigo',noon:'sumi',pm:'indigo',dark:'moss'},gay:{am:'mix',noon:'terra',pm:'terra',dark:'mix'},nost:{am:'mix',noon:'terra',pm:'mix',dark:'terra'}};
const prev=[a=>[{k:'white',b:'moss',t:'mix',e:'terra'}[a],{k:'sq',b:'brick',t:'mosaic',e:'herring'}[a]],a=>[{am:'moss',noon:'white',pm:'terra',dark:'white'}[a]],a=>[null,{cook:'sq',quick:'brick',kid:'mosaic',old:'stack'}[a]],(a,A)=>[C[a][A[1][1]]],a=>[null,a==='r'?'herring':null]];
let n=0,A=[];const SP=[[.2,.3],[.8,.2],[.3,.8],[.7,.7],[.5,.5]];
function tags(){T.innerHTML=A.map(a=>`<span>${a[0]}</span>`).join('')}
function q(f){tags();if(n>=5)return res();S.innerHTML=`<p class="dn"><b>${n+1}</b> / 5<i style="--p:${n*20}%"></i></p><h3 tabindex="-1">${Q[n][0]}</h3><div class="da">${Q[n][1].map((x,i)=>`<button data-i="${i}">${x[0]}</button>`).join('')}</div>${n?'<button class="bk" data-b>ひとつ戻る</button>':''}`;if(f)$('h3',S).focus({preventScroll:true})}
function res(){const [p,l,f,m,t]=A.map(a=>a[1]),c=C[m][l];let pt=f==='kid'?'mosaic':f==='quick'?'brick':t==='r'?'herring':f==='old'?'stack':p==='e'?'hex':'sq';if(c==='mix'&&pt==='sq')pt='mosaic';
const g=f==='cook'||f==='quick'?'gray':c==='sumi'?'dark':'white';w.B.m;w.set(c,pt,g,.5,.5);
const PN={sq:'正方形',brick:'馬目地',herring:'ヘリンボーン',hex:'六角',mosaic:'小さなモザイク',stack:'縦張り'},GN={gray:'うすい灰色',dark:'濃い灰色',white:'白'};
const nm=`${A[0][0]}に、${ST[c].n}の${PN[pt]}`;
const why={am:'朝日は少し青い光です。',noon:'昼の光は色をそのまま見せます。',pm:'夕日は赤みのある光です。',dark:'光が少ない場所は、艶が味方になります。'}[l]+{white:'白磁が光を返して、部屋ぜんたいが明るくなります。',indigo:'藍は光の向きで、黒にも青にも見えます。',moss:'若草は、木の家具とよくなじみます。',terra:'土の色が、あたたかく深まります。',sumi:'墨は、器や緑を引き立てます。',mix:'小さな色の集まりが、にぎやかに光ります。'}[c];
const P=[{cook:'目地は、うすい灰色に。油のはねが目立ちにくくなります。',quick:'大きめのタイルで、目地の線を減らします。ふく所が少なくなります。',kid:'小さな角の丸いタイルで、やわらかい表情にします。',old:'床は滑りにくい面のものを。手すりの位置も、いっしょに決めます。'}[f],{k:'火のまわりと水のまわりで、高さをそろえると、すっきり見えます。',b:'いまの壁にヒビやはがれがないかを、先に見ます。',t:'腰の高さまでの半分だけでも、印象が変わります。',e:'外のアプローチまで同じ色でつなぐと、広く感じます。'}[p],t==='m'?'マットな面は、手のあとが目立ちにくい仕上げです。':t==='r'?'でこぼこの面は、横からの光で影が出ます。照明の位置も相談しましょう。':'艶のある面は、水をはじいて、さっとふけます。'];
S.innerHTML=`<div class="dr" tabindex="-1"><p class="yo">あなたの家に似合う一着</p><h3>${nm}</h3><p>${why}</p><p class="gn">目地は、${GN[g]}がおすすめです。</p><ol>${P.map(x=>`<li>${x}</li>`).join('')}</ol><a class="b1" href="#contact" data-c>この着こなしで、相談する</a><div><button class="bk" data-b>ひとつ戻る</button><button class="bk" data-r>もう一度</button></div></div>`;$('.dr',S).focus({preventScroll:true});$('[data-c]',S).onclick=()=>fill(`【似合わせ診断の結果】\n${nm}（目地は${GN[g]}）\n光：${A[1][0]}／暮らし：${A[2][0]}／気分：${A[3][0]}\n\n`)}
S.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('b'in b.dataset){n--;A.length=n;q(1)}else if('r'in b.dataset){n=0;A=[];w.set('white','sq',null,.5,.5);q(1)}else{const a=Q[n][1][b.dataset.i];a[1]=a[1].trim();A[n]=a;const v=prev[n](a[1],A);w.set(v[0],v[1],undefined,...SP[n]);b.classList.add('on');setTimeout(()=>{n++;q(1)},RM?0:320)}};q();
$('.dw').addEventListener('pointermove',e=>{const r=$('.dw').getBoundingClientRect();w.light((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)})})();
const fill=t=>{const m=$('form [name=m]');m.value=t;};
// 着せかえ部屋
(()=>{const R={kitchen:['台所',[7.784,7.374,85.682,52.222],22],bath:['お風呂',[12.67,0,80.909,73.333],17],toilet:['トイレ',[23.011,0,58.92,100],11],entry:['玄関',[19.83,6.566,71.193,64.04],15]},PN={sq:'正方形',brick:'馬目地',herring:'ヘリンボーン',hex:'六角',stack:'縦張り'},GN={white:'白',gray:'灰',dark:'墨'};
const mk=$('.mk'),im=$('#ri');let s={r:'kitchen',s:'indigo',p:'sq',g:'white'};const w=new Wall($('#rw'),{size:c=>c/R[s.r][2],style:'indigo',pat:'sq',grout:'white',dpr:1.6,spec:.34});w.light(.25,.1);
const O={r:Object.entries(R).map(([k,v])=>[k,v[0]]),s:['white','indigo','moss','terra','sumi','mix'].map(k=>[k,ST[k].n]),p:Object.entries(PN),g:Object.entries(GN)};
$$('.op').forEach(o=>{const k=o.dataset.k;o.innerHTML=O[k].map(([v,n])=>`<button data-v="${v}" aria-pressed="false"><i></i>${n}</button>`).join('');o.onclick=e=>{const b=e.target.closest('button');if(!b)return;s[k]=b.dataset.v;up(k)}});
function up(k){const[v,b]=R[s.r];if(k==='r'||!k){im.src=`img/r_${s.r}.jpg`;im.alt=`${v}の壁にタイルを重ねた見本`;mk.style.cssText=`left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%;-webkit-mask-image:url(img/m_${s.r}.png);mask-image:url(img/m_${s.r}.png)`;requestAnimationFrame(()=>w.fit())}
const pt=s.s==='mix'&&s.p==='sq'?'mosaic':s.p;w.set(s.s,pt,s.g,.2+Math.random()*.6,.3+Math.random()*.4,1.25);$$('.op').forEach(o=>$$('button',o).forEach(x=>{const y=s[o.dataset.k]===x.dataset.v;x.classList.toggle('on',y);x.setAttribute('aria-pressed',y)}));$('.rn').innerHTML=`<b>${v}</b>${ST[s.s].n}の${PN[s.p]}　目地は${GN[s.g]}`}
up();$('.go').onclick=()=>fill(`【着せかえ部屋で選んだ組み合わせ】\n${R[s.r][0]}：${ST[s.s].n}の${PN[s.p]}、目地は${GN[s.g]}\n\n`);
$('.fr').addEventListener('pointermove',e=>{const r=$('.fr').getBoundingClientRect();w.light((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height-.1)})})();
// 四重奏・問い合わせの壁
const qw=new Wall($('#qw'),{size:c=>c<700?c/2.6:c/8,style:'white',dpr:1.1}),cw=new Wall($('#cw'),{size:c=>Math.max(80,c/13),style:'indigo',pat:'sq',dpr:1});
// 目地
(()=>{const a=$('#gw'),b=$('#gg'),x=b.getContext('2d');const sz=c=>c/6;const w=new Wall(a,{size:sz,style:'moss',pat:'sq',dpr:1.4});w.B={s:'moss',p:'sq',g:'dark'};w.A=w.B;let m=new Set(),tot=0;
function fit(){const d=Math.min(devicePixelRatio||1,1.5);b.width=b.clientWidth*d;b.height=b.clientHeight*d;m.clear();tot=Math.floor(b.clientWidth/14)*Math.floor(b.clientHeight/14);}fit();new ResizeObserver(fit).observe(b);
let lx=null,ly;function st(X,Y){const d=b.width/b.clientWidth,S=b.width/6,j=S*.021;x.save();x.beginPath();for(let i=0;i<=7;i++){x.rect(i*S-j,0,j*2,b.height);x.rect(0,i*S-j,b.width,j*2)}x.clip();x.strokeStyle='#f1f1ea';x.lineCap='round';x.lineWidth=86*d;x.beginPath();x.moveTo((lx??X)*d,(ly??Y)*d);x.lineTo(X*d,Y*d+.1);x.stroke();x.restore();
const N=Math.max(1,Math.ceil(Math.hypot(X-(lx??X),Y-(ly??Y))/12));for(let k=0;k<=N;k++){const cx=(lx??X)+(X-(lx??X))*k/N,cy=(ly??Y)+(Y-(ly??Y))*k/N;for(let i=-3;i<=3;i++)for(let l=-3;l<=3;l++){const gx=Math.floor((cx+i*14)/14),gy=Math.floor((cy+l*14)/14);if(i*i+l*l<10&&gx>=0&&gy>=0&&gx<Math.floor(b.clientWidth/14)&&gy<Math.floor(b.clientHeight/14))m.add(gx*1e3+gy)}}lx=X;ly=Y;w.light(X/b.clientWidth,Y/b.clientHeight);
const p=Math.min(100,Math.round(m.size/tot*104));$('.gp b').textContent=p;$('.gp span').textContent=p>=97?'きれいに締まりました。':p>60?'壁らしくなってきました。':p>20?'線が、そろってきました。':'まだ、すきまだらけです。'}
b.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!e.isPrimary)return;const r=b.getBoundingClientRect();st(e.clientX-r.left,e.clientY-r.top)});b.addEventListener('pointerleave',()=>{lx=null;ly=null});b.addEventListener('pointerdown',e=>{lx=null;ly=null;const r=b.getBoundingClientRect();st(e.clientX-r.left,e.clientY-r.top)});
// はじめの見本の動き
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(RM)return;let k=0;const W=b.clientWidth,H=b.clientHeight;const t=()=>{if(k>40)return(lx=null,ly=null);st(W*(.04+k/40*.62),H*(.2+Math.sin(k/6)*.13));k++;requestAnimationFrame(t)};setTimeout(t,500)}},{threshold:.5}).observe(b)})();
// 耐震
(()=>{const i=$('.yr input'),b=$('.yr b'),s=$('.yr span');const u=()=>{b.textContent=i.value;const y=+i.value;s.textContent=y<1981?'診断の対象です。一度、見せてください。':y===1981?'この年の6月が境目です。確認の時期を見ます。':'いまの基準に変わったあとの家です。';i.style.setProperty('--p',(y-1950)/76*100+'%')};i.oninput=u;u()})();
// スクロール
const ki=$('.kiln'),ck=$('.crack'),hd=$('.hd');let tk=0;function run(){tk=0;const H=innerHeight;hd.classList.toggle('on',scrollY>H*.72);const f=e=>{const r=e.getBoundingClientRect();return Math.max(0,Math.min(1,-r.top/(r.height-H)))};ki.style.setProperty('--k',RM?1:f(ki));const c=RM?1:f(ck);ck.style.setProperty('--k',c);$$('.cx li').forEach((l,i)=>l.classList.toggle('on',c>.08+i*.27))}
addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(run)},{passive:true});addEventListener('resize',run);run();
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();qw.set('terra','sq',null,.1,.5)}},{threshold:.4}).observe($('.qt'));
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.18});$$('.aw li,.q4 div,.four>.w>div').forEach((e,i)=>{e.style.setProperty('--i',i%4);io.observe(e)});
$$('.say span[data-s]').forEach(e=>{e.onmouseenter=()=>e.classList.add('on');e.onmouseleave=()=>e.classList.remove('on')});
const mb=$('.mb');mb.onclick=()=>{const o=hd.classList.toggle('op');mb.setAttribute('aria-expanded',o)};$$('.hd nav a').forEach(a=>a.onclick=()=>hd.classList.remove('op'));
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。送信はされていません。お急ぎのときは、お電話ください。'};
window.__w={hw,qw,cw};
