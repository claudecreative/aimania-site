/* KAITORI SALON の動き　1 準備 2 時計 3 光の粒 4 視差と揺れ 5 あらわれ方 6 実演 7 操作 */
(function(){'use strict';
var D=document,H=D.documentElement,W=window,q=function(s,c){return(c||D).querySelector(s)},Q=function(s,c){return[].slice.call((c||D).querySelectorAll(s))},live=H.classList.contains('js');
var clamp=function(v,a,b){return v<a?a:v>b?b:v},ease=function(k){return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2};
var fx=q('.fx'),fv=q('.fv'),ol=q('.fl ol'),step=Q('.fl li'),vh=innerHeight,rem=10;
/* 順番の番号 */
['.tr li','.vc span','.qa details'].forEach(function(s){Q(s).forEach(function(e,i){e.style.setProperty('--i',i)})});
/* 追従ボタン */
function bar(){fx.classList.toggle('on',scrollY>fv.offsetHeight*.78)}
addEventListener('scroll',bar,{passive:true});bar();
/* 見本のため申し込み先は未設定。最後の申し込みエリアのボタンは移動しない */
Q('.ed .cta').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
/* 質問：なめらかに開き、ほかは閉じる */
var qs=Q('.qa details');
function fold(d,open){var a=q('.an',d);if(d.open===open&&!d._a)return;if(!live||!a.animate){d.open=open;return}
  if(d._a)d._a.cancel();if(open)d.open=true;var cs=getComputedStyle(a),h=a.offsetHeight,f={height:'0px',paddingTop:'0px',paddingBottom:'0px',marginBottom:'0px',opacity:0},t={height:h+'px',paddingTop:cs.paddingTop,paddingBottom:cs.paddingBottom,marginBottom:cs.marginBottom,opacity:1};
  a.style.overflow='hidden';d.classList.toggle('cl_',!open);d._a=a.animate(open?[f,t]:[t,f],{duration:open?520:380,easing:'cubic-bezier(.3,.8,.2,1)'});d._a.onfinish=function(){d._a=null;a.style.overflow='';d.classList.remove('cl_');if(!open)d.open=false}}
qs.forEach(function(d){q('summary',d).addEventListener('click',function(e){e.preventDefault();var o=!d.open||d.classList.contains('cl_');fold(d,o);if(o)qs.forEach(function(x){if(x!==d&&x.open)fold(x,false)})})});
if(!live)return;

/* 1 あらわれ方：見えたら .in を付ける */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -13% 0px',threshold:.12});
Q('.tr ul,.tt,.gc li,.cl,.phs,.rs>.en,.vc,.rs article,.chain,.tl li,.bx,.ring,.qa details,.ft').forEach(function(e){io.observe(e)});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}})},{threshold:.36});io2.observe(q('.ed'));

/* 2 時計：幕があくと針がまわり、いまの時刻で止まる。小秒針は1秒に6回きざむ */
var hh=q('.hh'),hm=q('.hm'),hs=q('.hs'),T0=10*60+8.97,t0=performance.now(),last=-1;
function clock(t){var d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1e3,k=clamp((t-t0-1500)/2300,0,1),now=d.getHours()%12*60+d.getMinutes()+s/60,go=((now-T0)%720+720)%720;if(go<75)go+=720;
  var key=k<1?t:Math.floor(s*6);if(key===last)return;last=key;var m=T0+ease(k)*go;hm.setAttribute('transform','rotate('+(m%60*6).toFixed(2)+')');hh.setAttribute('transform','rotate('+(m/2%360).toFixed(2)+')');hs.setAttribute('transform','rotate('+(Math.floor(s*6)).toFixed(0)+')')}

/* 3 光の粒：査定灯の筋の中だけ明るく見える */
var spr=D.createElement('canvas');spr.width=spr.height=48;(function(){var c=spr.getContext('2d'),g=c.createRadialGradient(24,24,0,24,24,24);g.addColorStop(0,'rgba(255,246,222,1)');g.addColorStop(.25,'rgba(255,232,186,.55)');g.addColorStop(1,'rgba(255,226,170,0)');c.fillStyle=g;c.fillRect(0,0,48,48)})();
var seed=7,rnd=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
function Dust(cv,n,beam){var c=cv.getContext('2d'),w,h,dpr=Math.min(2,devicePixelRatio||1),P=[],on=false,i;for(i=0;i<n;i++)P.push({x:rnd(),y:rnd(),z:.25+rnd()*.75,a:rnd()*6.28,v:.4+rnd(),s:rnd()});
  function size(){w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr}size();addEventListener('resize',size);new IntersectionObserver(function(e){on=e[0].isIntersecting}).observe(cv);
  return function(t,mx){if(!on)return;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);var u=t/1e3,f=beam?clamp((t-t0-1700)/1600,0,1):1;if(!f)return;P.forEach(function(p){var y=((p.y-u*.008*p.v*(.5+p.z))%1+1)%1,x=p.x+Math.sin(u*.21*p.v+p.a)*.05+mx*.02*p.z,X=x*w,Y=y*h,b;
    if(beam){var yy=Y/(h*.72),l=w*.165,r=w*(.26+.75*Math.min(1,yy));b=clamp((X-l+14)/30,0,1)*clamp((r+14-X)/40,0,1)*clamp((h*.8-Y)/(h*.12),0,1);b=.10+b*.9}else b=.55;
    var tw=.45+.55*Math.sin(u*(.7+p.v)+p.a*3),R=(p.s>.9?7:2.2+p.z*2.6)*(w/375);c.globalAlpha=f*b*(p.s>.9?.26:.85)*tw*p.z;c.drawImage(spr,X-R,Y-R,R*2,R*2)})}}
var dusts=[Dust(q('.fv .dust'),64,true),Dust(q('.ed .dust'),40,false)];

/* 4 視差：奥のものはゆっくり、手前のものは速く動く */
var PX=[];function px(s,f,mx,my,box){Q(s).forEach(function(e){PX.push({e:e,f:f,mx:mx||0,my:my||0,b:box?e.closest(box):e.parentNode})})}
px('.stage img',.16,-4,-3,'.fv');px('.cone',.16,-4,-3,'.fv');px('.ob',.06,7,4,'.fv');px('.ow',-.07,15,8,'.fv');px('.silk img',.05,0,0,'.silk');px('.rs .im img',.075,0,0,'.im');px('.no',-.05,0,0,'article');px('.bx img',.07,0,0,'.bx');px('.bw img',.05,-6,-4,'.bw');px('.ring',-.06,5,3,'.qa');px('.fly',-.03,0,0,'.phs');
/* すりガラスは手前の札ほど速く追いつき、重なりは文字にかからない範囲で止まる */
Q('.gc li').forEach(function(e,i){PX.push({e:e,f:-.017*i,o:.5,mx:[2,4,7][i],my:0,b:e.parentNode})});
var LT=Q('.lit').map(function(e){return{e:e,b:e.parentNode,r:e.closest('.r')?-1:1}}),CV=Q('.cv').map(function(e){var p=Q('path',e),d=p[1].getAttribute('d').match(/^M-4 (-?\d+)Q187 (-?\d+) 379/);return d&&{e:e,p:p,y:+d[1],c:+d[2]}}).filter(Boolean),chain=q('.chain'),bw=q('.bw img'),ed=q('.ed'),beam=q('.beam'),rs=q('.rs'),C={};
function pos(e){var y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y}
function measure(){vh=innerHeight;rem=parseFloat(getComputedStyle(H).fontSize);PX.concat(LT,CV.map(function(c){c.b=c.e.parentNode;return c})).forEach(function(m){m.h=m.b.offsetHeight;m.w=m.b.offsetWidth;m.t=pos(m.b)});C.ol=pos(ol);C.oh=ol.offsetHeight-9.8*rem;C.li=step.map(function(l){return l.offsetTop});C.ch=pos(q('.it'));C.ed=pos(ed);C.eh=ed.offsetHeight;C.rs=pos(rs);C.rh=rs.offsetHeight}
measure();addEventListener('resize',measure);addEventListener('load',measure);if(D.fonts&&D.fonts.ready)D.fonts.ready.then(measure);if(W.ResizeObserver)new ResizeObserver(measure).observe(q('.lp'));
var sy=scrollY,ly=sy,tx=0,ty=0,mx=0,my=0,sw={a:0,w:0},el={a:0,w:0},lt=0,kk=0;
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}},{passive:true});
addEventListener('deviceorientation',function(e){if(e.gamma!=null){tx=clamp(e.gamma/24,-1,1);ty=clamp((e.beta-45)/30,-1,1)}},{passive:true});
function frame(t){requestAnimationFrame(frame);var dt=Math.min(.05,(t-lt)/1e3||.016);lt=t;var k=1-Math.pow(.0012,dt),y=scrollY;sy+=(y-sy)*k;if(Math.abs(y-sy)<.1)sy=y;mx+=(tx-mx)*(1-Math.pow(.05,dt));my+=(ty-my)*(1-Math.pow(.05,dt));var v=(sy-ly)/dt;ly=sy;var mid=sy+vh/2;
  if(sy<fv.offsetHeight)clock(t);dusts[0](t,mx);dusts[1](t,mx);
  PX.forEach(function(m){var top=m.b===fv||m.b.className==='fv',c=m.t+m.h/2,d=top?sy:mid-c;if(!top&&Math.abs(d)>vh*.6+m.h/2)return;m.e.style.translate=(mx*m.mx*rem/10).toFixed(2)+'px '+((m.o?Math.min(0,d-vh*m.o):d)*m.f+my*m.my*rem/10).toFixed(2)+'px'});
  /* 査定灯の光が写真の上を通る */
  LT.forEach(function(m){var p=(mid+vh*.5-m.t)/(vh+m.h);if(p<-.1||p>1.1)return;var a=m.r>0?p:1-p;m.e.style.transform='translate('+(m.w*(-.15+1.3*a)).toFixed(1)+'px,'+(m.h*(1.05-1.1*p)).toFixed(1)+'px)'});
  /* ネックレスの振り子と、曲線のしなり */
  var g=clamp(v,-2600,2600);sw.w+=(-22*sw.a-1.9*sw.w-g*.012)*dt;sw.a=clamp(sw.a+sw.w*dt,-11,11);if(Math.abs(mid-C.ch)<vh)chain.style.rotate=(sw.a+Math.sin(t/1400)*.7).toFixed(2)+'deg';
  el.w+=(-90*el.a-11*el.w+g*.55)*dt;el.a=clamp(el.a+el.w*dt,-22,22);CV.forEach(function(c){if(Math.abs(mid-c.t)>vh*.7)return;var a='M-4 '+c.y+'Q187 '+(c.c+el.a).toFixed(1)+' 379 '+c.y;c.p[0].setAttribute('d',a+'Z');c.p[1].setAttribute('d',a)});
  /* 理由：光の筋が、読む位置に合わせて向きを変える */
  var br=(mid-C.rs)/C.rh;if(br>-.3&&br<1.2)beam.style.transform='rotate('+((br-.4)*-16).toFixed(2)+'deg)';
  /* 流れの線 */
  var kt=clamp((sy+vh*.66-C.ol-2.4*rem)/C.oh,0,1);kk+=(kt-kk)*k;ol.style.setProperty('--k',kk.toFixed(4));step.forEach(function(l,i){l.classList.toggle('on',kk*C.oh>=C.li[i]-2)});
  /* 最後の申し込み：深いぼけから、時計とわかるところまでピントが寄る */
  var e=clamp((sy+vh-C.ed-vh*.25)/(vh*.75),0,1);if(sy+vh>C.ed){var z=1.26-.26*ease(e),bl=(1-ease(e))*1.8;if(C.z!==z){C.z=z;bw.style.scale=z.toFixed(4);bw.style.filter=bl>.02?'blur('+(bl*rem).toFixed(1)+'px)':'none'}}
}
requestAnimationFrame(function(t){t0=performance.now()-0;lt=t;frame(t)});

/* 5 実演：撮る → 選ぶ → 送る。見えているあいだだけ、くり返す */
var ps=q('.phs'),tm=0,run=false,SEQ=[[0,null,500],[1,null,1350],[2,2,520],[2,1,480],[2,null,900],[3,null,2500],[4,null,1250],[5,null,3000]],si=0;
for(var r=0;r<14;r++){var u=D.createElement('i'),A=(r+.5)/14*6.2832,X=Math.cos(A)*8.6,Y=Math.sin(A)*2.7;u.className='ray';u.style.transform='rotate(-8deg) translate('+X.toFixed(2)+'rem,'+Y.toFixed(2)+'rem) rotate('+(Math.atan2(Y*3,X)*57.2958+90).toFixed(1)+'deg)';ps.appendChild(u)}
function go(){if(!run)return;var a=SEQ[si];ps.dataset.s=a[0];if(a[1]==null)delete ps.dataset.r;else ps.dataset.r=a[1];si=(si+1)%SEQ.length;tm=setTimeout(go,a[2])}
new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!run){run=true;clearTimeout(tm);if(!ps.dataset.s)ps.dataset.s=0;tm=setTimeout(function(){si=0;go()},ps.classList.contains('in')?250:1500)}else if(!v&&run){run=false;clearTimeout(tm)}},{threshold:.18}).observe(ps);

/* 6 操作：押した場所から光が広がる。タイルはふれると照りが走る */
Q('.cta,.fx a').forEach(function(a){a.addEventListener('pointerdown',function(e){var g=q('.gls',a),b=a.getBoundingClientRect(),u=D.createElement('u');u.style.left=e.clientX-b.left+'px';u.style.top=e.clientY-b.top+'px';g.appendChild(u);setTimeout(function(){u.remove()},820)})});
Q('.tl li').forEach(function(l){var h=0;function on(){l.classList.remove('tc');void l.offsetWidth;l.classList.add('tc');clearTimeout(h);h=setTimeout(function(){l.classList.remove('tc')},1100)}l.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')on()});l.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')on()})});
})();
