const $=s=>document.querySelector(s),box=$('.in'),cv=$('canvas'),sec=$('.no'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// のれんの写真を布のようにゆらし、スクロールで左右に開く
(()=>{const g=cv.getContext('webgl',{premultipliedAlpha:true});if(!g)return;const im=new Image;im.src='img/noren.jpg';im.onload=()=>{
const V='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}',
F=`precision highp float;varying vec2 v;uniform sampler2D T;uniform vec4 R;uniform float t,o,al;uniform vec3 m;
float rod(float x){return .437-.192*x;}
void main(){vec2 p=R.xy+v*R.zw;float y0=rod(p.x)+.03,d=clamp((p.y-y0)/.47,0.,1.);
float gA=.262-.03*d,gB=.545+.014*d,L=.035-.03*d,E=.925+.03*d;
float a=1.;vec2 q=p;float bot=.862;
if(o>0.){float w=o*.30*pow(smoothstep(0.,.75,d),.8);
 if(d>0.){if(p.x<gB&&p.x>L-.1){float e=gB-w;if(p.x>e)a=0.;else q.x=L-.1+(p.x-L+.1)*(gB-L+.1)/(e-L+.1);}
 else if(p.x>=gB&&p.x<E+.1){float e=gB+w;if(p.x<e)a=0.;else q.x=E+.1-(E+.1-p.x)*(E+.1-gB)/(E+.1-e);}}}
float k=smoothstep(L-.03,L+.03,q.x)*(1.-smoothstep(E-.02,E+.03,q.x))*smoothstep(0.,.25,d)*(1.-smoothstep(bot-.03,bot+.05,p.y));
float n=q.x<gA?0.:q.x<gB?1.7:3.1;
float s=sin(t*1.15+n+p.y*5.)*.55+sin(t*2.1+n*1.7+p.x*9.)*.3+sin(t*.53+n)*.5;
float h=m.z*exp(-dot(q-m.xy,q-m.xy)*26.);
float D=k*d*d;q.x+=D*(s*.0125+h*.05);q.y+=D*(cos(t*1.3+n+p.x*12.)*.005);
float f=D*(cos(t*1.15+n+p.y*5.+p.x*22.)*.10+h*.6);
if(o>0.&&d>0.)f-=.34*o*exp(-max(abs(p.x-gB)-o*.30*pow(smoothstep(0.,.75,d),.8),0.)*26.)*step(.5,a);
vec3 c=texture2D(T,q).rgb*(1.+f);a*=al;gl_FragColor=vec4(c*a,a);}`;
const P=g.createProgram();for(const[y,s]of[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,F]]){const h=g.createShader(y);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)){console.warn(g.getShaderInfoLog(h));return}g.attachShader(P,h)}g.linkProgram(P);g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');const A=g.getAttribLocation(P,'a');g.enableVertexAttribArray(A);g.vertexAttribPointer(A,2,g.FLOAT,false,0,0);
g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);
const U=n=>g.getUniformLocation(P,n),uR=U('R'),ut=U('t'),uo=U('o'),um=U('m'),ua=U('al');let mx=.5,my=.6,mz=0,W,H,px=0;
const fit=()=>{const r=Math.min(1.6,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=W*r;cv.height=H*r;g.viewport(0,0,cv.width,cv.height)};fit();new ResizeObserver(fit).observe(box);
let view=[0,0,1,1];box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();mx=view[0]+(e.clientX-r.left)/W*view[2];my=view[1]+(e.clientY-r.top)/H*view[3];mz=Math.max(-1,Math.min(1,mz-(e.clientX-px)*.03));px=e.clientX});
const T0=performance.now();let on=true;new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)requestAnimationFrame(f)}).observe(sec);
const f=()=>{if(!on)return;const q=sec.getBoundingClientRect(),p=Math.max(0,Math.min(1,(box.offsetTop*0-(q.top-parseInt(getComputedStyle(box).top)))/(q.height-H))),o=Math.min(1,Math.max(0,(p-.03)/.5)),z=1+Math.pow(Math.max(0,(p-.12)/.5),2)*4.5;
let vw,vh;if(W>H){vw=1;vh=H/W}else{vh=1;vw=W/H}if(W/H<.8){vh=.86;vw=.86*W/H}let x0=W>H?0:Math.min(1-vw,.335-vw/2+.06),y0=W>H?Math.max(0,Math.min(1-vh,.53-vh/2)):.07;const cx=.556,cy=.60,b=Math.min(1,(z-1)/2);x0=cx-(cx-x0)/z;y0=cy-(cy-y0)/z;view=[x0,y0,vw/z,vh/z];
g.uniform4f(uR,...view);g.uniform1f(ut,rm?0:(performance.now()-T0)/1000);g.uniform1f(uo,o*o*(3-2*o));g.uniform3f(um,mx,my,mz);g.uniform1f(ua,1-Math.max(0,Math.min(1,(p-.56)/.14)));mz*=.95;g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3);$('.h').style.opacity=1-Math.min(1,p/.18);$('.mt').style.opacity=Math.max(0,Math.min(1,(p-.5)/.15));requestAnimationFrame(f)};box.classList.add('gl');requestAnimationFrame(f)}})();
const bt=$('.bt'),bb=$('.bb'),mvb=()=>{const r=bb.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));bt.style.transform=`translateX(${-p*Math.max(0,bt.scrollWidth-innerWidth)}px)`};addEventListener('scroll',mvb,{passive:true});addEventListener('resize',mvb);addEventListener('load',mvb);mvb();
$('form').onsubmit=e=>{e.preventDefault();$('.fm').textContent='これはデザインの見本です。内容は送られていません。お急ぎの方はお電話ください。'};

// LINEで相談：選ぶと文ができる（見本なので送らない）
{const [NM,QS,CT]=["カワカミ塗装工芸店", ["外壁を塗りたい", "屋根を塗りたい", "藻や汚れを落としたい", "見積りがほしい"], "福山市"],B=document.createElement('button'),F=document.createElement('div');B.className='ln';B.type='button';B.setAttribute('aria-haspopup','dialog');B.innerHTML='<svg viewBox="0 0 28 28" aria-hidden="true"><path fill="#fff" d="M4 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-9l-6 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><b>LINE</b><span>で相談</span>';
F.className='lf';F.hidden=true;F.tabIndex=-1;F.style.outline='none';F.setAttribute('role','dialog');F.setAttribute('aria-label','LINEで相談');F.innerHTML=`<div class="h"><b>${NM}に<wbr>LINEで相談</b><button class="x" type="button" aria-label="閉じる">×</button></div><div class="i"><p class="q">どうしましたか</p><div class="c">${QS.map(q=>`<button type="button" aria-pressed="false">${q}</button>`).join('')}</div><div class="n"><label>お名前<input name="ln-n" autocomplete="off" placeholder="例：佐藤"></label><label>市町村<input name="ln-c" autocomplete="off" placeholder="例：${CT}"></label></div><p class="m"></p><button class="s" type="button">この文をLINEで送る</button><p class="r" role="status"></p><p class="p">写真は、送ったあとにLINEの画面で付けられます。</p></div>`;
document.body.append(B,F);const f=s=>F.querySelector(s),C=[...F.querySelectorAll('.c button')],[n,c]=F.querySelectorAll('input');let k=0;
const w=()=>{C.forEach((b,i)=>b.setAttribute('aria-pressed',i==k));f('.m').textContent=`${QS[k]}です。${n.value||c.value?(c.value?c.value+(n.value?'の':'からです。'):'')+(n.value?n.value+'です。':''):''}`;f('.r').textContent=''};C.forEach((b,i)=>b.onclick=()=>{k=i;w()});n.oninput=c.oninput=w;w();
const o=v=>{F.hidden=!v;B.style.visibility=v?'hidden':'';v?F.focus({preventScroll:true}):B.focus({preventScroll:true})};B.onclick=()=>o(true);f('.x').onclick=()=>o(false);addEventListener('keydown',e=>{if(e.key=='Escape'&&!F.hidden)o(false)});
f('.s').onclick=()=>{f('.r').textContent='これはデザインの見本です。内容は送られていません。公開するときに、お店のLINEにつながります。'}}
