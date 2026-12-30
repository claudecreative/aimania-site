(()=>{var Ih=0,Yl=1,Ph=2;var $l=0,Ir=1,Lh=2,Ws=3,Ni=0,vn=1,kn=2,Zi=0,Xs=1,Zl=2,Jl=3,Kl=4,Dh=5;var Ji=100,Fh=101,Nh=102,Uh=103,Oh=104,Bh=200,zh=201,kh=202,Gh=203,jl=204,Ql=205,Vh=206,Hh=207,Wh=208,Xh=209,qh=210,Yh=211,$h=212,Zh=213,Jh=214,Fa=0,Na=1,Ua=2,As=3,Oa=4,Ba=5,za=6,ka=7,ho=0,Kh=1,jh=2,Gn=0,tc=1,ec=2,nc=3,ic=4,sc=5,rc=6,ac=7;var oc=300,Mi=301,Ui=302,Pr=303,Lr=304,Es=1e3,ti=1001,Ga=1002,_e=1003,uo=1004;var lc=1005;var Ke=1006,Qh=1007;var Si=1008;var dn=1009,cc=1010,hc=1011,qs=1012,fo=1013,$n=1014,nn=1015,Dn=1016,po=1017,mo=1018,Ki=1020,uc=35902,dc=35899,fc=1021,pc=1022,Fn=1023,ni=1026,li=1027,go=1028,xo=1029,Oi=1030,_o=1031;var vo=1033,Dr=33776,Fr=33777,Nr=33778,Ur=33779,yo=35840,Mo=35841,So=35842,bo=35843,To=36196,wo=37492,Ao=37496,Eo=37488,Co=37489,Or=37490,Ro=37491,Io=37808,Po=37809,Lo=37810,Do=37811,Fo=37812,No=37813,Uo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Go=37819,Vo=37820,Ho=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,Br=36285,Zo=36286;var ur=2300,Va=2301,Pa=2302,Bl=2303,zl=2400,kl=2401,Gl=2402;var tu=3200;var zr=0,eu=1,bi="",tn="srgb",dr="srgb-linear",fr="linear",Se="srgb";var La=7680;var nu=519,iu=512,su=513,ru=514,mc=515,au=516,ou=517,gc=518,xc=519,_c=35044;var vc="300 es",On=2e3,Cs=2001;function rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ad.Float16Array=Float16Array);function od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){let i=Rs("canvas");return i.style.display="block",i}var Jc={},Is=null;function pr(...i){let t="THREE."+i.shift();Is?Is("log",t,...i):console.log(t,...i)}function cu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=cu(i);let t="THREE."+i.shift();if(Is)Is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=cu(i);let t="THREE."+i.shift();if(Is)Is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in Jc||(Jc[t]=!0,jt(...i))}function hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uu={[Fa]:Fa,[Ua]:za,[Oa]:Oa,[As]:Ba,[Na]:Na,[za]:Ua,[ka]:ka,[Ba]:As},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,Ha=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function ld(i,t){return(i%t+t)%t}function pl(i,t,e){return(1-e)*i+e*t}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Tc=class Tc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tc.prototype.isVector2=!0;var Vt=Tc,je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],_=n[s+3],u=r[a+0],m=r[a+1],d=r[a+2],M=r[a+3];if(_!==M||c!==u||h!==m||f!==d){let p=c*u+h*m+f*d+_*M;p<0&&(u=-u,m=-m,d=-d,M=-M,p=-p);let l=1-o;if(p<.9995){let w=Math.acos(p),C=Math.sin(w);l=Math.sin(l*w)/C,o=Math.sin(o*w)/C,c=c*l+u*o,h=h*l+m*o,f=f*l+d*o,_=_*l+M*o}else{c=c*l+u*o,h=h*l+m*o,f=f*l+d*o,_=_*l+M*o;let w=1/Math.sqrt(c*c+h*h+f*f+_*_);c*=w,h*=w,f*=w,_*=w}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],_=r[a],u=r[a+1],m=r[a+2],d=r[a+3];return t[e]=o*d+f*_+c*m-h*u,t[e+1]=c*d+f*u+h*_-o*m,t[e+2]=h*d+f*m+o*u-c*_,t[e+3]=f*d-o*_-c*u-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),_=o(r/2),u=c(n/2),m=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=u*f*_+h*m*d,this._y=h*m*_-u*f*d,this._z=h*f*d+u*m*_,this._w=h*f*_-u*m*d;break;case"YXZ":this._x=u*f*_+h*m*d,this._y=h*m*_-u*f*d,this._z=h*f*d-u*m*_,this._w=h*f*_+u*m*d;break;case"ZXY":this._x=u*f*_-h*m*d,this._y=h*m*_+u*f*d,this._z=h*f*d+u*m*_,this._w=h*f*_-u*m*d;break;case"ZYX":this._x=u*f*_-h*m*d,this._y=h*m*_+u*f*d,this._z=h*f*d-u*m*_,this._w=h*f*_+u*m*d;break;case"YZX":this._x=u*f*_+h*m*d,this._y=h*m*_+u*f*d,this._z=h*f*d-u*m*_,this._w=h*f*_-u*m*d;break;case"XZY":this._x=u*f*_-h*m*d,this._y=h*m*_-u*f*d,this._z=h*f*d+u*m*_,this._w=h*f*_+u*m*d;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],f=e[6],_=e[10],u=n+o+_;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>_){let m=2*Math.sqrt(1+n-o-_);this._w=(f-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>_){let m=2*Math.sqrt(1+o-n-_);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+f)/m}else{let m=2*Math.sqrt(1+_-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wc=class wc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),_=2*(r*n-a*e);return this.x=e+c*h+a*_-o*f,this.y=n+c*f+o*h-r*_,this.z=s+c*_+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wc.prototype.isVector3=!0;var $=wc,ml=new $,Kc=new je,Ac=class Ac{constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],_=n[7],u=n[2],m=n[5],d=n[8],M=s[0],p=s[3],l=s[6],w=s[1],C=s[4],E=s[7],R=s[2],b=s[5],g=s[8];return r[0]=a*M+o*w+c*R,r[3]=a*p+o*C+c*b,r[6]=a*l+o*E+c*g,r[1]=h*M+f*w+_*R,r[4]=h*p+f*C+_*b,r[7]=h*l+f*E+_*g,r[2]=u*M+m*w+d*R,r[5]=u*p+m*C+d*b,r[8]=u*l+m*E+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],_=f*a-o*h,u=o*c-f*r,m=h*r-a*c,d=e*_+n*u+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return t[0]=_*M,t[1]=(s*h-f*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(f*e-s*c)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*c-h*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var ne=Ac,gl=new ne,jc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[dr]:{primaries:t,whitePoint:n,transfer:fr,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:jc,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var de=cd();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=Rs("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hd=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var ud=0,_l=new $,hn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=Ke,a=Si,o=Fn,c=dn,h=i.DEFAULT_ANISOTROPY,f=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ji(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=oc;hn.DEFAULT_ANISOTROPY=1;var Ec=class Ec{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],_=c[8],u=c[1],m=c[5],d=c[9],M=c[2],p=c[6],l=c[10];if(Math.abs(f-u)<.01&&Math.abs(_-M)<.01&&Math.abs(d-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(_+M)<.1&&Math.abs(d+p)<.1&&Math.abs(h+m+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(h+1)/2,E=(m+1)/2,R=(l+1)/2,b=(f+u)/4,g=(_+M)/4,A=(d+p)/4;return C>E&&C>R?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=b/n,r=g/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=A/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-d)*(p-d)+(_-M)*(_-M)+(u-f)*(u-f));return Math.abs(w)<.001&&(w=1),this.x=(p-d)/w,this.y=(_-M)/w,this.z=(u-f)/w,this.w=Math.acos((h+m+l-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ec.prototype.isVector4=!0;var Ce=Ec,Xa=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xi=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var co=class co{constructor(t,e,n,s,r,a,o,c,h,f,_,u,m,d,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,f,_,u,m,d,M,p)}set(t,e,n,s,r,a,o,c,h,f,_,u,m,d,M,p){let l=this.elements;return l[0]=t,l[4]=e,l[8]=n,l[12]=s,l[1]=r,l[5]=a,l[9]=o,l[13]=c,l[2]=h,l[6]=f,l[10]=_,l[14]=u,l[3]=m,l[7]=d,l[11]=M,l[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),_=Math.sin(r);if(t.order==="XYZ"){let u=a*f,m=a*_,d=o*f,M=o*_;e[0]=c*f,e[4]=-c*_,e[8]=h,e[1]=m+d*h,e[5]=u-M*h,e[9]=-o*c,e[2]=M-u*h,e[6]=d+m*h,e[10]=a*c}else if(t.order==="YXZ"){let u=c*f,m=c*_,d=h*f,M=h*_;e[0]=u+M*o,e[4]=d*o-m,e[8]=a*h,e[1]=a*_,e[5]=a*f,e[9]=-o,e[2]=m*o-d,e[6]=M+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*f,m=c*_,d=h*f,M=h*_;e[0]=u-M*o,e[4]=-a*_,e[8]=d+m*o,e[1]=m+d*o,e[5]=a*f,e[9]=M-u*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*f,m=a*_,d=o*f,M=o*_;e[0]=c*f,e[4]=d*h-m,e[8]=u*h+M,e[1]=c*_,e[5]=M*h+u,e[9]=m*h-d,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*h,d=o*c,M=o*h;e[0]=c*f,e[4]=M-u*_,e[8]=d*_+m,e[1]=_,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=m*_+d,e[10]=u-M*_}else if(t.order==="XZY"){let u=a*c,m=a*h,d=o*c,M=o*h;e[0]=c*f,e[4]=-_,e[8]=h*f,e[1]=u*_+M,e[5]=a*f,e[9]=m*_-d,e[2]=d*_-m,e[6]=o*f,e[10]=M*_+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dd,t,fd)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ei.crossVectors(n,Cn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ei.crossVectors(n,Cn)),Ei.normalize(),na.crossVectors(Cn,Ei),s[0]=Ei.x,s[4]=na.x,s[8]=Cn.x,s[1]=Ei.y,s[5]=na.y,s[9]=Cn.y,s[2]=Ei.z,s[6]=na.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],_=n[5],u=n[9],m=n[13],d=n[2],M=n[6],p=n[10],l=n[14],w=n[3],C=n[7],E=n[11],R=n[15],b=s[0],g=s[4],A=s[8],N=s[12],D=s[1],q=s[5],Z=s[9],G=s[13],Y=s[2],j=s[6],lt=s[10],nt=s[14],dt=s[3],rt=s[7],ft=s[11],Mt=s[15];return r[0]=a*b+o*D+c*Y+h*dt,r[4]=a*g+o*q+c*j+h*rt,r[8]=a*A+o*Z+c*lt+h*ft,r[12]=a*N+o*G+c*nt+h*Mt,r[1]=f*b+_*D+u*Y+m*dt,r[5]=f*g+_*q+u*j+m*rt,r[9]=f*A+_*Z+u*lt+m*ft,r[13]=f*N+_*G+u*nt+m*Mt,r[2]=d*b+M*D+p*Y+l*dt,r[6]=d*g+M*q+p*j+l*rt,r[10]=d*A+M*Z+p*lt+l*ft,r[14]=d*N+M*G+p*nt+l*Mt,r[3]=w*b+C*D+E*Y+R*dt,r[7]=w*g+C*q+E*j+R*rt,r[11]=w*A+C*Z+E*lt+R*ft,r[15]=w*N+C*G+E*nt+R*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],f=t[2],_=t[6],u=t[10],m=t[14],d=t[3],M=t[7],p=t[11],l=t[15],w=c*m-h*u,C=o*m-h*_,E=o*u-c*_,R=a*m-h*f,b=a*u-c*f,g=a*_-o*f;return e*(M*w-p*C+l*E)-n*(d*w-p*R+l*b)+s*(d*C-M*R+l*g)-r*(d*E-M*b+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],f=t[10];return e*(a*f-o*h)-n*(r*f-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],_=t[9],u=t[10],m=t[11],d=t[12],M=t[13],p=t[14],l=t[15],w=e*o-n*a,C=e*c-s*a,E=e*h-r*a,R=n*c-s*o,b=n*h-r*o,g=s*h-r*c,A=f*M-_*d,N=f*p-u*d,D=f*l-m*d,q=_*p-u*M,Z=_*l-m*M,G=u*l-m*p,Y=w*G-C*Z+E*q+R*D-b*N+g*A;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/Y;return t[0]=(o*G-c*Z+h*q)*j,t[1]=(s*Z-n*G-r*q)*j,t[2]=(M*g-p*b+l*R)*j,t[3]=(u*b-_*g-m*R)*j,t[4]=(c*D-a*G-h*N)*j,t[5]=(e*G-s*D+r*N)*j,t[6]=(p*E-d*g-l*C)*j,t[7]=(f*g-u*E+m*C)*j,t[8]=(a*Z-o*D+h*A)*j,t[9]=(n*D-e*Z-r*A)*j,t[10]=(d*b-M*E+l*w)*j,t[11]=(_*E-f*b-m*w)*j,t[12]=(o*N-a*q-c*A)*j,t[13]=(e*q-n*N+s*A)*j,t[14]=(M*C-d*R-p*w)*j,t[15]=(f*R-_*C+u*w)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,f=a+a,_=o+o,u=r*h,m=r*f,d=r*_,M=a*f,p=a*_,l=o*_,w=c*h,C=c*f,E=c*_,R=n.x,b=n.y,g=n.z;return s[0]=(1-(M+l))*R,s[1]=(m+E)*R,s[2]=(d-C)*R,s[3]=0,s[4]=(m-E)*b,s[5]=(1-(u+l))*b,s[6]=(p+w)*b,s[7]=0,s[8]=(d+C)*g,s[9]=(p-w)*g,s[10]=(1-(u+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),c=os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vn.copy(this);let h=1/a,f=1/o,_=1/c;return Vn.elements[0]*=h,Vn.elements[1]*=h,Vn.elements[2]*=h,Vn.elements[4]*=f,Vn.elements[5]*=f,Vn.elements[6]*=f,Vn.elements[8]*=_,Vn.elements[9]*=_,Vn.elements[10]*=_,e.setFromRotationMatrix(Vn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=On,c=!1){let h=this.elements,f=2*r/(e-t),_=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),d,M;if(c)d=r/(a-r),M=a*r/(a-r);else if(o===On)d=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Cs)d=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=_,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On,c=!1){let h=this.elements,f=2/(e-t),_=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),d,M;if(c)d=1/(a-r),M=a/(a-r);else if(o===On)d=-2/(a-r),M=-(a+r)/(a-r);else if(o===Cs)d=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=_,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=d,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};co.prototype.isMatrix4=!0;var le=co,os=new $,Vn=new le,dd=new $(0,0,0),fd=new $(1,1,1),Ei=new $,na=new $,Cn=new $,th=new le,eh=new je,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],_=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-_,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eh.setFromEuler(this),this.setFromQuaternion(eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pd=0,nh=new $,ls=new je,fi=new le,ia=new $,nr=new $,md=new $,gd=new je,ih=new $(1,0,0),sh=new $(0,1,0),rh=new $(0,0,1),ah={type:"added"},xd={type:"removed"},cs={type:"childadded",child:null},vl={type:"childremoved",child:null},yl=!0,Ml=!0,_n=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new $,e=new un,n=new je,s=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new ne}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=yl,this.matrixWorldAutoUpdate=Ml,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(rh,t)}translateOnAxis(t,e){return nh.copy(t).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(nr,ia,this.up):fi.lookAt(ia,nr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(fi),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ah),cs.child=t,this.dispatchEvent(cs),cs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd),vl.child=t,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ah),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let _=c[h];r(t.shapes,_)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),_=a(t.shapes),u=a(t.skeletons),m=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),_.length>0&&(n.shapes=_),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml=t}};_n.DEFAULT_UP=new $(0,1,0);var He=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},_d={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),l=this._getHandJoint(h,M);p!==null&&(l.matrix.fromArray(p.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=p.radius),l.visible=p!==null}let f=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],u=f.position.distanceTo(_.position),m=.02,d=.005;h.inputState.pinching&&u>m+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=m-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function Sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=ld(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sl(a,r,t+1/3),this.g=Sl(a,r,t),this.b=Sl(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return de.workingToColorSpace(ln.copy(this),t),Math.round(fe(ln.r*255,0,255))*65536+Math.round(fe(ln.g*255,0,255))*256+Math.round(fe(ln.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let _=a-o;switch(h=f<=.5?_/(a+o):_/(2-a-o),a){case n:c=(s-r)/_+(s<r?6:0);break;case s:c=(r-n)/_+2;break;case r:c=(n-s)/_+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=tn){de.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ki),Hn.s===0&&(Hn.h=ki.h),ki.s===0&&(ki.h=Hn.h);let n=pl(Hn.h,ki.h,e),s=pl(Hn.s,ki.s,e),r=pl(Hn.l,ki.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ut;Ut.NAMES=pu;var qi=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new $,pi=new $,bl=new $,mi=new $,hs=new $,us=new $,oh=new $,Tl=new $,wl=new $,Al=new $,El=new Ce,Cl=new Ce,Rl=new Ce,Fs=class i{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),pi.subVectors(n,e),bl.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(pi),c=Wn.dot(bl),h=pi.dot(pi),f=pi.dot(bl),_=a*h-o*o;if(_===0)return r.set(0,0,0),null;let u=1/_,m=(h*c-o*f)*u,d=(a*f-o*c)*u;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(a,mi.y),c.addScaledVector(o,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return El.setScalar(0),Cl.setScalar(0),Rl.setScalar(0),El.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,n),Rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(El,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),pi.subVectors(t,e),Wn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Wn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;hs.subVectors(s,n),us.subVectors(r,n),Tl.subVectors(t,n);let c=hs.dot(Tl),h=us.dot(Tl);if(c<=0&&h<=0)return e.copy(n);wl.subVectors(t,s);let f=hs.dot(wl),_=us.dot(wl);if(f>=0&&_<=f)return e.copy(s);let u=c*_-f*h;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(n).addScaledVector(hs,a);Al.subVectors(t,r);let m=hs.dot(Al),d=us.dot(Al);if(d>=0&&m<=d)return e.copy(r);let M=m*h-c*d;if(M<=0&&h>=0&&d<=0)return o=h/(h-d),e.copy(n).addScaledVector(us,o);let p=f*d-m*_;if(p<=0&&_-f>=0&&m-d>=0)return oh.subVectors(r,s),o=(_-f)/(_-f+(m-d)),e.copy(s).addScaledVector(oh,o);let l=1/(p+M+u);return a=M*l,o=u*l,e.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ir),ra.subVectors(this.max,ir),ds.subVectors(t.a,ir),fs.subVectors(t.b,ir),ps.subVectors(t.c,ir),!Il(vd,ds,fs,ps,ra)))return!1;Ci.subVectors(fs,ds),Ri.subVectors(ps,fs),Gi.subVectors(ds,ps);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Gi.z,Gi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Gi.z,0,-Gi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Gi.y,Gi.x,0];return Il(e,ds,fs,ps,ra)?(aa.crossVectors(Ci,Ri),e=[aa.x,aa.y,aa.z],Il(e,ds,fs,ps,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new $,new $,new $,new $,new $,new $,new $,new $],Xn=new $,sa=new si,ds=new $,fs=new $,ps=new $,Ci=new $,Ri=new $,Gi=new $,ir=new $,ra=new $,aa=new $,Vi=new $,vd=[1,0,0,0,1,0,0,0,1];function Il(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);let o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),h=e.dot(Vi),f=n.dot(Vi);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var Ve=new $,oa=new Vt,yd=0,en=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?Ko(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.array)}};var Ns=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=new si,sr=new $,Pl=new $,ri=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(Pl)),this.expandByPoint(sr.copy(t.center).sub(Pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sd=0,Un=new le,Ll=new _n,ms=new $,Rn=new si,rr=new si,jn=new $,la=new $,ca=new $,In=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?Us:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Rn.min),ca.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(la.addVectors(Rn.min,rr.min),ca.addVectors(Rn.max,rr.max),Rn.expandByPoint(la),Rn.expandByPoint(ca)):(Rn.expandByPoint(rr.min),Rn.expandByPoint(rr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)jn.fromBufferAttribute(o,h),c&&(ms.fromBufferAttribute(t,h),jn.add(ms)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new $,c[N]=new $;let f=new $,_=new $,u=new $,m=new Vt,d=new Vt,M=new Vt,p=new $,l=new $;function w(N,D,q){h[N]=h[D]=h[q]=1,f.fromBufferAttribute(n,N),_.fromBufferAttribute(n,D),u.fromBufferAttribute(n,q),m.fromBufferAttribute(r,N),d.fromBufferAttribute(r,D),M.fromBufferAttribute(r,q),_.sub(f),u.sub(f),d.sub(m),M.sub(m);let Z=1/(d.x*M.y-M.x*d.y);isFinite(Z)&&(p.copy(_).multiplyScalar(M.y).addScaledVector(u,-d.y).multiplyScalar(Z),l.copy(u).multiplyScalar(d.x).addScaledVector(_,-M.x).multiplyScalar(Z),o[N].add(p),o[D].add(p),o[q].add(p),c[N].add(l),c[D].add(l),c[q].add(l))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let N=0,D=C.length;N<D;++N){let q=C[N],Z=q.start,G=q.count;for(let Y=Z,j=Math.min(t.count,Z+G);Y<j;Y+=3)w(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let E=new $,R=new $,b=new $,g=new $;function A(N){b.fromBufferAttribute(s,N),g.copy(b);let D=o[N];E.copy(D),E.sub(b.multiplyScalar(b.dot(D))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),R.crossVectors(g,D);let Z=R.dot(c[N])<0?-1:1;a.setXYZW(N,E.x,E.y,E.z,Z)}for(let N=0,D=n.count;N<D;++N)h[N]&&A(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,h=new $,f=new $,_=new $;if(t)for(let u=0,m=t.count;u<m;u+=3){let d=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),f.subVectors(a,r),_.subVectors(s,r),f.cross(_),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,p),o.add(f),c.add(f),h.add(f),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),_.subVectors(s,r),f.cross(_),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(o,c){let h=o.array,f=o.itemSize,_=o.normalized,u=new h.constructor(c.length*f),m=0,d=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*f;for(let l=0;l<f;l++)u[d++]=h[m++]}return new en(u,f,_)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,_=h.length;f<_;f++){let u=h[f],m=t(u,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let _=0,u=h.length;_<u;_++){let m=h[_];f.push(m.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],_=r[h];for(let u=0,m=_.length;u<m;u++)f.push(_[u].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let _=a[h];this.addGroup(_.start,_.count,_.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_c,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=lh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function lh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new $,Os=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ko(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fu(t,this.data.array)}},Dl=new $,bd=new $,Td=new ne,qn=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dl.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Td.getNormalMatrix(t),s=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wd=0,ai=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Xs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bs=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gs,ar=new $,xs=new $,_s=new $,vs=new Vt,or=new Vt,mu=new le,ha=new $,lr=new $,ua=new $,ch=new Vt,Fl=new Vt,hh=new Vt,gr=class extends _n{constructor(t=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new In;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mr(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Os(n,3,0,!1)),gs.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=gs,this.material=t,this.center=new Vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;da(ha.set(-.5,-.5,0),_s,a,xs,s,r),da(lr.set(.5,-.5,0),_s,a,xs,s,r),da(ua.set(.5,.5,0),_s,a,xs,s,r),ch.set(0,0),Fl.set(1,0),hh.set(1,1);let o=t.ray.intersectTriangle(ha,lr,ua,!1,ar);if(o===null&&(da(lr.set(-.5,.5,0),_s,a,xs,s,r),Fl.set(0,1),o=t.ray.intersectTriangle(ha,ua,lr,!1,ar),o===null))return;let c=t.ray.origin.distanceTo(ar);c<t.near||c>t.far||e.push({distance:c,point:ar.clone(),uv:Fs.getInterpolation(ar,ha,lr,ua,ch,Fl,hh,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function da(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(or.x=r*vs.x-s*vs.y,or.y=s*vs.x+r*vs.y):or.copy(vs),i.copy(t),i.x+=or.x,i.y+=or.y,i.applyMatrix4(mu)}var xi=new $,Nl=new $,fa=new $,pa=new $,xr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nl.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(Nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=pa.dot(this.direction),c=-pa.dot(fa),h=pa.lengthSq(),f=Math.abs(1-a*a),_,u,m,d;if(f>0)if(_=a*c-o,u=a*o-c,d=r*f,_>=0)if(u>=-d)if(u<=d){let M=1/f;_*=M,u*=M,m=_*(_+a*u+2*o)+u*(a*_+u+2*c)+h}else u=r,_=Math.max(0,-(a*u+o)),m=-_*_+u*(u+2*c)+h;else u=-r,_=Math.max(0,-(a*u+o)),m=-_*_+u*(u+2*c)+h;else u<=-d?(_=Math.max(0,-(-a*r+o)),u=_>0?-r:Math.min(Math.max(-r,-c),r),m=-_*_+u*(u+2*c)+h):u<=d?(_=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+h):(_=Math.max(0,-(a*r+o)),u=_>0?r:Math.min(Math.max(-r,-c),r),m=-_*_+u*(u+2*c)+h);else u=a>0?-r:r,_=Math.max(0,-(a*u+o)),m=-_*_+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Nl).addScaledVector(fa,u),m}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,_=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(t.min.z-u.z)*_,c=(t.max.z-u.z)*_):(o=(t.max.z-u.z)*_,c=(t.min.z-u.z)*_),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,f=o.z,_=t.x-a.x,u=t.y-a.y,m=t.z-a.z,d=e.x-a.x,M=e.y-a.y,p=e.z-a.z,l=n.x-a.x,w=n.y-a.y,C=n.z-a.z,E=Math.abs(c),R=Math.abs(h),b=Math.abs(f),g,A,N,D,q,Z,G,Y,j,lt,nt,dt;if(E>=R&&E>=b?(N=c,Z=_,j=d,dt=l,c>=0?(g=h,A=f,D=u,q=m,G=M,Y=p,lt=w,nt=C):(g=f,A=h,D=m,q=u,G=p,Y=M,lt=C,nt=w)):R>=b?(N=h,Z=u,j=M,dt=w,h>=0?(g=f,A=c,D=m,q=_,G=p,Y=d,lt=C,nt=l):(g=c,A=f,D=_,q=m,G=d,Y=p,lt=l,nt=C)):(N=f,Z=m,j=p,dt=C,f>=0?(g=c,A=h,D=_,q=u,G=d,Y=M,lt=l,nt=w):(g=h,A=c,D=u,q=_,G=M,Y=d,lt=w,nt=l)),N===0)return null;let rt=g/N,ft=A/N,Mt=1/N,Tt=D-rt*Z,re=q-ft*Z,ht=G-rt*j,Ct=Y-ft*j,Rt=lt-rt*dt,kt=nt-ft*dt,_t=Rt*Ct-kt*ht,Ot=Tt*kt-re*Rt,ge=ht*re-Ct*Tt;if(s){if(_t<0||Ot<0||ge<0)return null}else if((_t<0||Ot<0||ge<0)&&(_t>0||Ot>0||ge>0))return null;let Nt=_t+Ot+ge;if(Nt===0)return null;let ae=Mt*(_t*Z+Ot*j+ge*dt);return(Nt>0?ae<0:ae>0)?null:this.at(ae/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},uh=new le,Hi=new xr,ma=new ri,dh=new $,ga=new $,xa=new $,_a=new $,fh=new $,ph=new $,mh=new $,va=new Vt,ya=new Vt,Ma=new Vt,Ul=new Ce,Sa=new Ce,gh=new $,ba=new $,pe=class extends _n{constructor(t=new In,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Sa.setScalar(0);for(let h=0,f=a.length;h<f;h++){let _=c[h];_!==0&&(Ul.fromBufferAttribute(a[h],e),o?Sa.addScaledVector(Ul,_):Sa.addScaledVector(Ul.sub(n),_))}n.add(Sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(ma.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ma,dh)===null||Hi.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(uh.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(uh),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,_=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,M=u.length;d<M;d++){let p=u[d],l=a[p.materialIndex],w=Math.max(p.start,m.start),C=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=w,R=C;E<R;E+=3){let b=o.getX(E),g=o.getX(E+1),A=o.getX(E+2);s=Ta(this,l,t,n,h,f,_,b,g,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=d,l=M;p<l;p+=3){let w=o.getX(p),C=o.getX(p+1),E=o.getX(p+2);s=Ta(this,a,t,n,h,f,_,w,C,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,M=u.length;d<M;d++){let p=u[d],l=a[p.materialIndex],w=Math.max(p.start,m.start),C=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let E=w,R=C;E<R;E+=3){let b=E,g=E+1,A=E+2;s=Ta(this,l,t,n,h,f,_,b,g,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let p=d,l=M;p<l;p+=3){let w=p,C=p+1,E=p+2;s=Ta(this,a,t,n,h,f,_,w,C,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ad(i,t,e,n,s,r,a,o){let c;if(t.side===vn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ni,o),c===null)return null;ba.copy(o),ba.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ba);return h<e.near||h>e.far?null:{distance:h,point:ba.clone(),object:i}}function Ta(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,ga),i.getVertexAttribute("position",c,xa),i.getVertexAttribute("position",h,_a);let f=Ad(i,t,e,n,ga,xa,_a,gh);if(f){let _=new $;Fs.getBarycoord(gh,ga,xa,_a,_),s&&(i.getVertexAttribute("uv",o,va),i.getVertexAttribute("uv",c,ya),i.getVertexAttribute("uv",h,Ma),f.uv=new Vt().addScaledVector(va,_.x).addScaledVector(ya,_.y).addScaledVector(Ma,_.z)),r&&(i.getVertexAttribute("uv1",o,va),i.getVertexAttribute("uv1",c,ya),i.getVertexAttribute("uv1",h,Ma),f.uv1=new Vt().addScaledVector(va,_.x).addScaledVector(ya,_.y).addScaledVector(Ma,_.z)),a&&(i.getVertexAttribute("normal",o,fh),i.getVertexAttribute("normal",c,ph),i.getVertexAttribute("normal",h,mh),f.normal=new $().addScaledVector(fh,_.x).addScaledVector(ph,_.y).addScaledVector(mh,_.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:h,normal:new $,materialIndex:0};Fs.getNormal(ga,xa,_a,u.normal),f.face=u,f.barycoord=_}return f}var _r=class extends hn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=_e,f=_e,_,u){super(null,a,o,c,h,f,s,r,_,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new le,xh=new le,wa=[],_h=new si,Ed=new le,cr=new pe,hr=new ri,oi=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),_h.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(_h)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),hr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),xh.multiplyMatrices(n,ys),cr.matrixWorld=xh,cr.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let c=wa[a];c.instanceId=r,c.object=this,e.push(c)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(s*this.count),s,this.count,go,nn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wi=new ri,Cd=new Vt(.5,.5),Aa=new $,Pi=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],f=r[4],_=r[5],u=r[6],m=r[7],d=r[8],M=r[9],p=r[10],l=r[11],w=r[12],C=r[13],E=r[14],R=r[15];if(s[0].setComponents(h-a,m-f,l-d,R-w).normalize(),s[1].setComponents(h+a,m+f,l+d,R+w).normalize(),s[2].setComponents(h+o,m+_,l+M,R+C).normalize(),s[3].setComponents(h-o,m-_,l-M,R-C).normalize(),n)s[4].setComponents(c,u,p,E).normalize(),s[5].setComponents(h-c,m-u,l-p,R-E).normalize();else if(s[4].setComponents(h-c,m-u,l-p,R-E).normalize(),e===On)s[5].setComponents(h+c,m+u,l+p,R+E).normalize();else if(e===Cs)s[5].setComponents(c,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=Cd.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Aa.x=s.normal.x>0?t.max.x:t.min.x,Aa.y=s.normal.y>0?t.max.y:t.min.y,Aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vh=new le,Ya=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(vh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var vr=class extends hn{constructor(t=[],e=Mi,n,s,r,a,o,c,h,f){super(t,e,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yi=class extends hn{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends hn{constructor(t,e,n=$n,s,r,a,o=_e,c=_e,h,f=ni,_=1){if(f!==ni&&f!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:_};super(u,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yr=class extends Yn{constructor(t,e=$n,n=Mi,s,r,a=_e,o=_e,c,h=ni){let f={width:t,height:t,depth:1},_=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,c,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fe=class i extends In{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],_=[],u=0,m=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(_,2));function d(M,p,l,w,C,E,R,b,g,A,N){let D=E/g,q=R/A,Z=E/2,G=R/2,Y=b/2,j=g+1,lt=A+1,nt=0,dt=0,rt=new $;for(let ft=0;ft<lt;ft++){let Mt=ft*q-G;for(let Tt=0;Tt<j;Tt++){let re=Tt*D-Z;rt[M]=re*w,rt[p]=Mt*C,rt[l]=Y,h.push(rt.x,rt.y,rt.z),rt[M]=0,rt[p]=0,rt[l]=b>0?1:-1,f.push(rt.x,rt.y,rt.z),_.push(Tt/g),_.push(1-ft/A),nt+=1}}for(let ft=0;ft<A;ft++)for(let Mt=0;Mt<g;Mt++){let Tt=u+Mt+j*ft,re=u+Mt+j*(ft+1),ht=u+(Mt+1)+j*(ft+1),Ct=u+(Mt+1)+j*ft;c.push(Tt,re,Ct),c.push(re,ht,Ct),dt+=6}o.addGroup(m,dt,N),m+=dt,u+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zs=class i extends In{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],_=[],u=[],m=[],d=0,M=[],p=n/2,l=0;w(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(m,2));function w(){let E=new $,R=new $,b=0,g=(e-t)/n;for(let A=0;A<=r;A++){let N=[],D=A/r,q=D*(e-t)+t;for(let Z=0;Z<=s;Z++){let G=Z/s,Y=G*c+o,j=Math.sin(Y),lt=Math.cos(Y);R.x=q*j,R.y=-D*n+p,R.z=q*lt,_.push(R.x,R.y,R.z),E.set(j,g,lt).normalize(),u.push(E.x,E.y,E.z),m.push(G,1-D),N.push(d++)}M.push(N)}for(let A=0;A<s;A++)for(let N=0;N<r;N++){let D=M[N][A],q=M[N+1][A],Z=M[N+1][A+1],G=M[N][A+1];(t>0||N!==0)&&(f.push(D,q,G),b+=3),(e>0||N!==r-1)&&(f.push(q,Z,G),b+=3)}h.addGroup(l,b,0),l+=b}function C(E){let R=d,b=new Vt,g=new $,A=0,N=E===!0?t:e,D=E===!0?1:-1;for(let Z=1;Z<=s;Z++)_.push(0,p*D,0),u.push(0,D,0),m.push(.5,.5),d++;let q=d;for(let Z=0;Z<=s;Z++){let Y=Z/s*c+o,j=Math.cos(Y),lt=Math.sin(Y);g.x=N*lt,g.y=p*D,g.z=N*j,_.push(g.x,g.y,g.z),u.push(0,D,0),b.x=j*.5+.5,b.y=lt*.5*D+.5,m.push(b.x,b.y),d++}for(let Z=0;Z<s;Z++){let G=R+Z,Y=q+Z;E===!0?f.push(Y,Y+1,G):f.push(Y+1,Y,G),A+=3}h.addGroup(l,A,E===!0?1:2),l+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $a=class i extends In{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),f(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let C=new $,E=new $,R=new $;for(let b=0;b<e.length;b+=3)m(e[b+0],C),m(e[b+1],E),m(e[b+2],R),c(C,E,R,w)}function c(w,C,E,R){let b=R+1,g=[];for(let A=0;A<=b;A++){g[A]=[];let N=w.clone().lerp(E,A/b),D=C.clone().lerp(E,A/b),q=b-A;for(let Z=0;Z<=q;Z++)Z===0&&A===b?g[A][Z]=N:g[A][Z]=N.clone().lerp(D,Z/q)}for(let A=0;A<b;A++)for(let N=0;N<2*(b-A)-1;N++){let D=Math.floor(N/2);N%2===0?(u(g[A][D+1]),u(g[A+1][D]),u(g[A][D])):(u(g[A][D+1]),u(g[A+1][D+1]),u(g[A+1][D]))}}function h(w){let C=new $;for(let E=0;E<r.length;E+=3)C.x=r[E+0],C.y=r[E+1],C.z=r[E+2],C.normalize().multiplyScalar(w),r[E+0]=C.x,r[E+1]=C.y,r[E+2]=C.z}function f(){let w=new $;for(let C=0;C<r.length;C+=3){w.x=r[C+0],w.y=r[C+1],w.z=r[C+2];let E=p(w)/2/Math.PI+.5,R=l(w)/Math.PI+.5;a.push(E,1-R)}d(),_()}function _(){for(let w=0;w<a.length;w+=6){let C=a[w+0],E=a[w+2],R=a[w+4],b=Math.max(C,E,R),g=Math.min(C,E,R);b>.9&&g<.1&&(C<.2&&(a[w+0]+=1),E<.2&&(a[w+2]+=1),R<.2&&(a[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function m(w,C){let E=w*3;C.x=t[E+0],C.y=t[E+1],C.z=t[E+2]}function d(){let w=new $,C=new $,E=new $,R=new $,b=new Vt,g=new Vt,A=new Vt;for(let N=0,D=0;N<r.length;N+=9,D+=6){w.set(r[N+0],r[N+1],r[N+2]),C.set(r[N+3],r[N+4],r[N+5]),E.set(r[N+6],r[N+7],r[N+8]),b.set(a[D+0],a[D+1]),g.set(a[D+2],a[D+3]),A.set(a[D+4],a[D+5]),R.copy(w).add(C).add(E).divideScalar(3);let q=p(R);M(b,D+0,w,q),M(g,D+2,C,q),M(A,D+4,E,q)}}function M(w,C,E,R){R<0&&w.x===1&&(a[C]=w.x-1),E.x===0&&E.z===0&&(a[C]=R/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function l(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Sr=class i extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Bn=class i extends In{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,_=t/o,u=e/c,m=[],d=[],M=[],p=[];for(let l=0;l<f;l++){let w=l*u-a;for(let C=0;C<h;C++){let E=C*_-r;d.push(E,-w,0),M.push(0,0,1),p.push(C/o),p.push(1-l/c)}}for(let l=0;l<c;l++)for(let w=0;w<o;w++){let C=w+h*l,E=w+h*(l+1),R=w+1+h*(l+1),b=w+1+h*l;m.push(C,E,b),m.push(E,R,b)}this.setIndex(m),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yh(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var gu={clone:Qi,merge:fn},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ks=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ze=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ja=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:r=t,o=2*e-n;break;case Gl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=t,c=2*n-e;break;case Gl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this._offsetPrev,_=this._offsetNext,u=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),M=d*d,p=M*d,l=-u*p+2*u*M-u*d,w=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*d+1,C=(-1-m)*p+(1.5+m)*M+.5*d,E=m*p-m*M;for(let R=0;R!==o;++R)r[R]=l*a[f+R]+w*a[h+R]+C*a[c+R]+E*a[_+R];return r}},Qa=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=(n-e)/(s-e),_=1-f;for(let u=0;u!==o;++u)r[u]=a[h+u]*_+a[c+u]*f;return r}},to=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eo=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this.inTangents,_=this.outTangents;if(!f||!_){let d=(n-e)/(s-e),M=1-d;for(let p=0;p!==o;++p)r[p]=a[h+p]*M+a[c+p]*d;return r}let u=o*2,m=t-1;for(let d=0;d!==o;++d){let M=a[h+d],p=a[c+d],l=m*u+d*2,w=_[l],C=_[l+1],E=t*u+d*2,R=f[E],b=f[E+1],g=Dd(n,e,w,R,s);r[d]=xu(g,M,C,b,p)}return r}};function xu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ld(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ld(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ea(t.settings)&&(n.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case Bl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ea(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ea(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&od(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Zt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)c=!0;else{let _=o*n,u=_-n,m=_+n;for(let d=0;d!==n;++d){let M=e[_+d];if(M!==e[u+d]||M!==e[m+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let _=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[_+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Va;var Di=class extends Ln{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ur;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="color";var io=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="number";var so=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)je.slerpFlat(r,0,a,h-o,a,h,c);return r}},br=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ur;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="vector";var Da={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(bh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!bh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ao=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,_){return h.push(f,_),this},this.removeHandler=function(f){let _=h.indexOf(f);return _!==-1&&h.splice(_,2),this},this.getHandler=function(f){for(let _=0,u=h.length;_<u;_+=2){let m=h[_],d=h[_+1];if(m.global&&(m.lastIndex=0),m.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new ao,Gs=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=new WeakMap,oo=class extends Gs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Da.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let _=Ss.get(a);_===void 0&&(_=[],Ss.set(a,_)),_.push({onLoad:e,onError:s})}return a}let o=Rs("img");function c(){f(),e&&e(this);let _=Ss.get(this)||[];for(let u=0;u<_.length;u++){let m=_[u];m.onLoad&&m.onLoad(this)}Ss.delete(this),r.manager.itemEnd(t)}function h(_){f(),s&&s(_),Da.remove(`image:${t}`);let u=Ss.get(this)||[];for(let m=0;m<u.length;m++){let d=u[m];d.onError&&d.onError(_)}Ss.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Da.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Tr=class extends Gs{constructor(t){super(t)}load(t,e,n,s){let r=new hn,a=new oo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Vs=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wr=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ol=new le,Th=new $,wh=new $,Ar=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ol,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ca=new $,Ra=new je,Qn=new $,Er=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Ra,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ca,Ra,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new $,Ah=new Vt,Eh=new Vt,cn=class extends Er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Ah,Eh),e.subVectors(Eh,Ah)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vl=class extends Ar{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Yi=class extends Vs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$i=class extends Er{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hl=class extends Ar{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Hl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bs=-90,Ts=1,Hs=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(bs,Ts,t,e);s.layers=this.layers,this.add(s);let r=new cn(bs,Ts,t,e);r.layers=this.layers,this.add(r);let a=new cn(bs,Ts,t,e);a.layers=this.layers,this.add(a);let o=new cn(bs,Ts,t,e);o.layers=this.layers,this.add(o);let c=new cn(bs,Ts,t,e);c.layers=this.layers,this.add(c);let h=new cn(bs,Ts,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,_=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(_,u,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},lo=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",Fd=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",Nd="[^"+Mc.replace("\\.","")+"]",Ud=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Od=/(WCOD+)?/.source.replace("WCOD",Nd),Bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),kd=new RegExp("^"+Ud+Od+Bd+zd+"$"),Gd=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],Wl=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fd,"")}static parseTrackName(t){let e=kd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(e.objectIndex)||Ia.includes(s)||Ia.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Wl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j0=new Float32Array(1);var Ch=new le,Rr=class{constructor(t,e,n=0,s=1/0){this.ray=new xr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ch.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(t,e=!0,n=[]){return Xl(t,this,n,e),n.sort(Rh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xl(t[s],this,n,e);return n.sort(Rh),n}};function Rh(i,t){return i.distance-t.distance}function Xl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Xl(r[a],t,e,!0)}}var Cc=class Cc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cc.prototype.isMatrix2=!0;var ql=Cc;function bc(i,t,e,n){let s=Vd(n);switch(e){case fc:return i*t;case go:return i*t/s.components*s.byteLength;case xo:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case _o:return i*t*2/s.components*s.byteLength;case pc:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case vo:return i*t*4/s.components*s.byteLength;case Dr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:case bo:return Math.max(i,16)*Math.max(t,8)/4;case yo:case So:return Math.max(i,8)*Math.max(t,8)/2;case To:case wo:case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Or:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Br:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vd(i){switch(i){case dn:case cc:return{byteLength:1,components:1};case qs:case hc:case Dn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case $n:case fo:case nn:return{byteLength:4,components:1};case uc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ku(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $d(i){let t=new WeakMap;function e(c,h){let f=c.array,_=c.usage,u=f.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,f,_),c.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,h,f){let _=h.array,u=h.updateRanges;if(i.bindBuffer(f,c),u.length===0)i.bufferSubData(f,0,_);else{u.sort(s);let m=0;for(let d=1;d<u.length;d++){let M=u[m],p=u[d];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++m,u[m]=p)}u.length=m+1;for(let d=0,M=u.length;d<M;d++){let p=u[d];i.bufferSubData(f,p.start*_.BYTES_PER_ELEMENT,_,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let _=t.get(c);(!_||_.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,h),f.version=c.version}}return{get:r,remove:a,update:o}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ef=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,$f=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$p=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,im=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,pm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_m=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ym=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Em=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,oe={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:Kd,alphamap_pars_fragment:jd,alphatest_fragment:Qd,alphatest_pars_fragment:tf,aomap_fragment:ef,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:rf,begin_vertex:af,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:cf,bumpmap_pars_fragment:hf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:ff,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:xf,color_vertex:_f,common:vf,defaultnormal_vertex:yf,displacementmap_pars_vertex:Mf,displacementmap_vertex:Sf,emissivemap_fragment:bf,emissivemap_pars_fragment:Tf,colorspace_fragment:wf,colorspace_pars_fragment:Af,envmap_fragment:Ef,envmap_common_pars_fragment:Cf,envmap_pars_fragment:Rf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Gf,envmap_vertex:Pf,fog_vertex:Lf,fog_pars_vertex:Df,fog_fragment:Ff,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Of,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:zf,lights_pars_begin:kf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:qf,lights_physical_pars_fragment:Yf,lights_fragment_begin:$f,lights_fragment_maps:Zf,lights_fragment_end:Jf,lightprobes_pars_fragment:Kf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:ep,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:ap,metalnessmap_pars_fragment:op,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:hp,morphtarget_pars_vertex:up,morphtarget_vertex:dp,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:xp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:Sp,opaque_fragment:bp,packing:Tp,premultiplied_alpha_fragment:wp,project_vertex:Ap,dithering_fragment:Ep,dithering_pars_fragment:Cp,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Fp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Op,skinnormal_vertex:Bp,specularmap_fragment:zp,specularmap_pars_fragment:kp,tonemapping_fragment:Gp,tonemapping_pars_fragment:Vp,transmission_fragment:Hp,transmission_pars_fragment:Wp,uv_pars_fragment:Xp,uv_pars_vertex:qp,uv_vertex:Yp,worldpos_vertex:$p,background_vert:Zp,background_frag:Jp,backgroundCube_vert:Kp,backgroundCube_frag:jp,cube_vert:Qp,cube_frag:tm,depth_vert:em,depth_frag:nm,distance_vert:im,distance_frag:sm,equirect_vert:rm,equirect_frag:am,linedashed_vert:om,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:dm,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:xm,meshphong_frag:_m,meshphysical_vert:vm,meshphysical_frag:ym,meshtoon_vert:Mm,meshtoon_frag:Sm,points_vert:bm,points_frag:Tm,shadow_vert:wm,shadow_frag:Am,sprite_vert:Em,sprite_frag:Cm},Vr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Fe(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Zi});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=Ke),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new pe(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function el(i,t,e){return new Vr(i,{minFilter:Si,generateMipmaps:t,type:Dn,colorSpace:dr,depthBuffer:e})}function $s(i,t,e){return new zn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:vn,blending:Zi,depthTest:!1,depthWrite:!1})}function vu(i){return $s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yu(i){return $s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rm=256,Mu=256,Im=512,Pc=class{constructor(t){this._cubeMapGenerator=new tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),Rm),o=Math.min(2*a,Mu),c=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=el(a,!1,!1),n.texture.minFilter=Ke);let _=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Pm());let u=this._blurMaterial.uniforms;return u.envMap.value=_.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(_.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Mi||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(s),Mu),Im);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Pm(){return $s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Dt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},hi={basic:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:fn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:fn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:fn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:fn([Dt.points,Dt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:fn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:fn([Dt.common,Dt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:fn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:fn([Dt.sprite,Dt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:fn([Dt.common,Dt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:fn([Dt.lights,Dt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};hi.physical={uniforms:fn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var jo={r:0,b:0,g:0},Lm=new le,Gu=new ne;Gu.set(-1,0,0,0,1,0,0,0,1);function Dm(i,t,e,n,s,r){let a=new Ut(0),o=s===!0?0:1,c,h,f=null,_=0,u=null,m=new WeakMap,d=null;function M(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Mi||g===Ui||g===Pr||g===Lr)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(R):b=t.get(b)}return b}function p(R){let b=R.background,g=m.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(R,g));let A=R.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==A){let N=b.image;if(!(N&&(b.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;d===null&&(d=new Pc(i)),g.renderTarget=d.fromTexture(b,A,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function l(R){let b=!1,g=M(R);g===null?C(a,o):g&&g.isColor&&(C(g,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,b){let g=M(b);g&&g.isCubeTexture?(h===void 0&&(h=new pe(new Fe(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Qi(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Gu),h.material.toneMapped=de.getTransfer(g.colorSpace)!==Se,(f!==g||_!==g.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=g,_=g.version,u=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(c===void 0&&(c=new pe(new Bn(2,2),new zn({name:"BackgroundMaterial",uniforms:Qi(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=g,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=de.getTransfer(g.colorSpace)!==Se,g.matrixAutoUpdate===!0&&g.updateMatrix(),c.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||_!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,_=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function C(R,b){R.getRGB(jo,yc(i)),e.buffers.color.setClear(jo.r,jo.g,jo.b,b,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,C(a,o)},render:l,addToRenderList:w,dispose:E}}function Fm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(q,Z,G,Y,j){let lt=!1,nt=_(q,Y,G,Z);r!==nt&&(r=nt,h(r.object)),lt=m(q,Y,G,j),lt&&d(q,Y,G,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,E(q,Z,G,Y),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function h(q){return i.bindVertexArray(q)}function f(q){return i.deleteVertexArray(q)}function _(q,Z,G,Y){let j=Y.wireframe===!0,lt=n[Z.id];lt===void 0&&(lt={},n[Z.id]=lt);let nt=q.isInstancedMesh===!0?q.id:0,dt=lt[nt];dt===void 0&&(dt={},lt[nt]=dt);let rt=dt[G.id];rt===void 0&&(rt={},dt[G.id]=rt);let ft=rt[j];return ft===void 0&&(ft=u(c()),rt[j]=ft),ft}function u(q){let Z=[],G=[],Y=[];for(let j=0;j<e;j++)Z[j]=0,G[j]=0,Y[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:G,attributeDivisors:Y,object:q,attributes:{},index:null}}function m(q,Z,G,Y){let j=r.attributes,lt=Z.attributes,nt=0,dt=G.getAttributes();for(let rt in dt)if(dt[rt].location>=0){let Mt=j[rt],Tt=lt[rt];if(Tt===void 0&&(rt==="instanceMatrix"&&q.instanceMatrix&&(Tt=q.instanceMatrix),rt==="instanceColor"&&q.instanceColor&&(Tt=q.instanceColor)),Mt===void 0||Mt.attribute!==Tt||Tt&&Mt.data!==Tt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==Y}function d(q,Z,G,Y){let j={},lt=Z.attributes,nt=0,dt=G.getAttributes();for(let rt in dt)if(dt[rt].location>=0){let Mt=lt[rt];Mt===void 0&&(rt==="instanceMatrix"&&q.instanceMatrix&&(Mt=q.instanceMatrix),rt==="instanceColor"&&q.instanceColor&&(Mt=q.instanceColor));let Tt={};Tt.attribute=Mt,Mt&&Mt.data&&(Tt.data=Mt.data),j[rt]=Tt,nt++}r.attributes=j,r.attributesNum=nt,r.index=Y}function M(){let q=r.newAttributes;for(let Z=0,G=q.length;Z<G;Z++)q[Z]=0}function p(q){l(q,0)}function l(q,Z){let G=r.newAttributes,Y=r.enabledAttributes,j=r.attributeDivisors;G[q]=1,Y[q]===0&&(i.enableVertexAttribArray(q),Y[q]=1),j[q]!==Z&&(i.vertexAttribDivisor(q,Z),j[q]=Z)}function w(){let q=r.newAttributes,Z=r.enabledAttributes;for(let G=0,Y=Z.length;G<Y;G++)Z[G]!==q[G]&&(i.disableVertexAttribArray(G),Z[G]=0)}function C(q,Z,G,Y,j,lt,nt){nt===!0?i.vertexAttribIPointer(q,Z,G,j,lt):i.vertexAttribPointer(q,Z,G,Y,j,lt)}function E(q,Z,G,Y){M();let j=Y.attributes,lt=G.getAttributes(),nt=Z.defaultAttributeValues;for(let dt in lt){let rt=lt[dt];if(rt.location>=0){let ft=j[dt];if(ft===void 0&&(dt==="instanceMatrix"&&q.instanceMatrix&&(ft=q.instanceMatrix),dt==="instanceColor"&&q.instanceColor&&(ft=q.instanceColor)),ft!==void 0){let Mt=ft.normalized,Tt=ft.itemSize,re=t.get(ft);if(re===void 0)continue;let ht=re.buffer,Ct=re.type,Rt=re.bytesPerElement,kt=Ct===i.INT||Ct===i.UNSIGNED_INT||ft.gpuType===fo;if(ft.isInterleavedBufferAttribute){let _t=ft.data,Ot=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ge=ft.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Nt=0;Nt<rt.locationSize;Nt++)l(rt.location+Nt,_t.meshPerAttribute);q.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Nt=0;Nt<rt.locationSize;Nt++)p(rt.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Nt=0;Nt<rt.locationSize;Nt++)C(rt.location+Nt,Tt/rt.locationSize,Ct,Mt,Ot*Rt,(ge+Tt/rt.locationSize*Nt)*Rt,kt)}else{if(ft.isInstancedBufferAttribute){for(let _t=0;_t<rt.locationSize;_t++)l(rt.location+_t,ft.meshPerAttribute);q.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let _t=0;_t<rt.locationSize;_t++)p(rt.location+_t);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let _t=0;_t<rt.locationSize;_t++)C(rt.location+_t,Tt/rt.locationSize,Ct,Mt,Tt*Rt,Tt/rt.locationSize*_t*Rt,kt)}}else if(nt!==void 0){let Mt=nt[dt];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(rt.location,Mt);break;case 3:i.vertexAttrib3fv(rt.location,Mt);break;case 4:i.vertexAttrib4fv(rt.location,Mt);break;default:i.vertexAttrib1fv(rt.location,Mt)}}}}w()}function R(){N();for(let q in n){let Z=n[q];for(let G in Z){let Y=Z[G];for(let j in Y){let lt=Y[j];for(let nt in lt)f(lt[nt].object),delete lt[nt];delete Y[j]}}delete n[q]}}function b(q){if(n[q.id]===void 0)return;let Z=n[q.id];for(let G in Z){let Y=Z[G];for(let j in Y){let lt=Y[j];for(let nt in lt)f(lt[nt].object),delete lt[nt];delete Y[j]}}delete n[q.id]}function g(q){for(let Z in n){let G=n[Z];for(let Y in G){let j=G[Y];if(j[q.id]===void 0)continue;let lt=j[q.id];for(let nt in lt)f(lt[nt].object),delete lt[nt];delete j[q.id]}}}function A(q){for(let Z in n){let G=n[Z],Y=q.isInstancedMesh===!0?q.id:0,j=G[Y];if(j!==void 0){for(let lt in j){let nt=j[lt];for(let dt in nt)f(nt[dt].object),delete nt[dt];delete j[lt]}delete G[Y],Object.keys(G).length===0&&delete n[Z]}}}function N(){D(),a=!0,r!==s&&(r=s,h(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:w}}function Nm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Um(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Fn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let A=g===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==dn&&g!==nn&&!A&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(jt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:_,maxTextures:m,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:p,maxAttributes:l,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:E,maxSamples:R,samples:b}}function Om(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(_,u){let m=_.length!==0||u||n!==0||s;return s=u,n=_.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,u){e=f(_,u,0)},this.setState=function(_,u,m){let d=_.clippingPlanes,M=_.clipIntersection,p=_.clipShadows,l=i.get(_);if(!s||d===null||d.length===0||r&&!p)r?f(null):h();else{let w=r?0:n,C=w*4,E=l.clippingState||null;c.value=E,E=f(d,u,C,m);for(let R=0;R!==C;++R)E[R]=e[R];l.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(_,u,m,d){let M=_!==null?_.length:0,p=null;if(M!==0){if(p=c.value,d!==!0||p===null){let l=m+M*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<l)&&(p=new Float32Array(l));for(let C=0,E=m;C!==M;++C,E+=4)a.copy(_[C]).applyMatrix4(w,o),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Su=256,Bm=3,zm=20,Vu=256,Hu=16,km=3,Gm=new $,Vm=new Ut,nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gm}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let _=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,d=c.autoClearStencil,M=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(t.background=c.getClearColor(Vm));let p=new Hs(n,s,f);return p.position.copy(o),p.update(c,t),c.autoClear=_,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=d,t.background=M,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,Jo(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===Ui?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=el(t,!1,!1),n=Math.log2(t)-Bm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=el(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hm(),this._integrationMaterial=Wm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-km)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Hm(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wm(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xm(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Pr||m===Lr)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let M=new Vr(d.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",h),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,d=m===Pr||m===Lr,M=m===Mi||m===Ui;if(d||M){let p=e.get(u),l=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==l)return n===null&&(n=new nl(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let w=u.image;return d&&w&&w.height>0||M&&w&&c(w)?(n===null&&(n=new nl(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",f),p.texture):null}}}return u}function o(u,m){return m===Pr?u.mapping=Mi:m===Lr&&(u.mapping=Ui),u}function c(u){let m=0,d=6;for(let M=0;M<d;M++)u[M]!==void 0&&m++;return m===d}function h(u){let m=u.target;m.removeEventListener("dispose",h);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function f(u){let m=u.target;m.removeEventListener("dispose",f);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function Ym(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function $m(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let M=r.get(d);M&&(t.remove(M),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function f(d){let M=d.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function _(d){let M=d.index,p=d.attributes.position,l=0;if(p===void 0)return;let w=M!==null?M.count:p.count-1,C=p.count>=65535?Us:Ns,E=new C(Math.ceil(w/3)*6,1),R=E.array;if(M!==null){let g=M.array;l=M.version;for(let A=0,N=0;A<w;A+=3){let D=g[A+0],q=g[A+1],Z=g[A+2];R[N++]=D,R[N++]=q,R[N++]=q,R[N++]=Z,R[N++]=Z,R[N++]=D}}else{l=p.version;for(let g=0,A=0;g<w;g+=3){let N=g+0,D=g+1,q=g+2;R[A++]=N,R[A++]=D,R[A++]=D,R[A++]=q,R[A++]=q,R[A++]=N}}E.version=l;let b=r.get(d);b&&t.remove(b),r.set(d,E)}function u(d){let M=r.get(d);if(M){let p=d.index;p!==null&&M.version<p.version&&_(d)}else _(d);return r.get(d)}function m(){for(let d in s){let M=s[d].deref();M!==void 0&&c(M)}}return{get:h,update:f,getWireframeAttribute:u,dispose:m}}function Zm(i,t,e){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function c(_,u){i.drawElements(n,u,r,_*a),e.update(u,n,1)}function h(_,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,_*a,m),e.update(u,n,m))}function f(_,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,_,0,m);let M=0;for(let p=0;p<m;p++)M+=u[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function Jm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Km(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==_){let N=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],l=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],C=0;m===!0&&(C=1),d===!0&&(C=2),M===!0&&(C=3);let E=o.attributes.position.count*C,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let b=new Float32Array(E*R*4*_),g=new Xi(b,E,R,_);g.type=nn,g.needsUpdate=!0;let A=C*4;for(let D=0;D<_;D++){let q=p[D],Z=l[D],G=w[D],Y=E*R*4*D;for(let j=0;j<q.count;j++){let lt=j*A;m===!0&&(s.fromBufferAttribute(q,j),b[Y+lt+0]=s.x,b[Y+lt+1]=s.y,b[Y+lt+2]=s.z,b[Y+lt+3]=0),d===!0&&(s.fromBufferAttribute(Z,j),b[Y+lt+4]=s.x,b[Y+lt+5]=s.y,b[Y+lt+6]=s.z,b[Y+lt+7]=0),M===!0&&(s.fromBufferAttribute(G,j),b[Y+lt+8]=s.x,b[Y+lt+9]=s.y,b[Y+lt+10]=s.z,b[Y+lt+11]=G.itemSize===4?s.w:1)}}u={count:_,texture:g,size:new Vt(E,R)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<h.length;M++)m+=h[M];let d=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function jm(i,t,e,n,s){let r=new WeakMap;function a(h){let f=s.render.frame,_=h.geometry,u=t.get(h,_);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return u}function o(){r=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Qm={[tc]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function tg(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,f=new In;f.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new We([0,2,0,0,2,0],2));let _=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new pe(f,_),m=new $i(-1,1,1,-1,0,1),d=null,M=null,p=!1,l,w=null,C=[],E=!1,R=performance.now();this.setSize=function(b,g){a.setSize(b,g),o!==null&&o.setSize(b,g),c!==null&&c.setSize(b,g);for(let A=0;A<C.length;A++){let N=C[A];N.setSize&&N.setSize(b,g)}},this.setEffects=function(b){C=b,E=C.length>0&&C[0].isRenderPass===!0;let g=a.width,A=a.height;C.length>0&&o===null&&(o=new xn(g,A,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new xn(g,A,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&C.some(D=>D.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&h===null&&(h=new Yn(g,A),r===!0&&(h.format=li,h.type=Ki)),a.dispose(),a.depthTexture=N?h:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let D=0;D<C.length;D++){let q=C[D];q.setSize&&q.setSize(g,A),N&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(h)}},this.begin=function(b,g){if(p||b.toneMapping===Gn&&C.length===0)return!1;if(w=g,g!==null){let A=g.width,N=g.height;(a.width!==A||a.height!==N)&&this.setSize(A,N)}return E===!1&&b.setRenderTarget(a),l=b.toneMapping,b.toneMapping=Gn,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=l,p=!0;let g=performance.now(),A=(g-R)/1e3;R=g;let N=a,D=o;for(let q=0;q<C.length;q++){let Z=C[q];Z.enabled!==!1&&(Z.render(b,D,N,A),Z.needsSwap!==!1&&(N=D,D=D===o?c:o))}if(d!==b.outputColorSpace||M!==b.toneMapping){d=b.outputColorSpace,M=b.toneMapping,_.defines={},de.getTransfer(d)===Se&&(_.defines.SRGB_TRANSFER="");let q=Qm[M];q&&(_.defines[q]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=N.texture,b.setRenderTarget(w),b.render(u,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),_.dispose()}}var Wu=new hn,Xu=new Yn(1,1),qu=new yr(1),Yu=new Xi,$u=new qa,Zu=new vr,bu=[],Tu=[],wu=new Float32Array(16),Au=new Float32Array(9),Eu=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Eu.set(n),i.uniformMatrix2fv(this.addr,!1,Eu),qe(e,n)}}function ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),qe(e,n)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),qe(e,n)}}function lg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function rl(i){return i.version===0&&(i.compareFunction=xc,i.needsUpdate=!0),i}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(Xu):r=Wu,e.setTexture2D(t||r,s)}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$u,s)}function _g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(qu):r=Zu,e.setTextureCube(t||r,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function yg(i){switch(i){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function Mg(i,t){i.uniform1fv(this.addr,t)}function Sg(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function bg(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function Tg(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function wg(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ag(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Eg(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cg(i,t){i.uniform1iv(this.addr,t)}function Rg(i,t){i.uniform2iv(this.addr,t)}function Ig(i,t){i.uniform3iv(this.addr,t)}function Pg(i,t){i.uniform4iv(this.addr,t)}function Lg(i,t){i.uniform1uiv(this.addr,t)}function Dg(i,t){i.uniform2uiv(this.addr,t)}function Fg(i,t){i.uniform3uiv(this.addr,t)}function Ng(i,t){i.uniform4uiv(this.addr,t)}function Ug(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(Xu):a=Wu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Og(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$u,r[a])}function Bg(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(qu):a=Zu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function zg(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function kg(i){switch(i){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return Tg;case 35674:return wg;case 35675:return Ag;case 35676:return Eg;case 5124:case 35670:return Cg;case 35667:case 35671:return Rg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Fg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}var Lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yg(e.type)}},Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kg(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function Gg(i,t,e){let n=i.name,s=n.length;for(Rc.lastIndex=0;;){let r=Rc.exec(n),a=Rc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Cu(e,h===void 0?new Lc(o,i,t):new Dc(o,i,t));break}else{let _=e.map[o];_===void 0&&(_=new Fc(o),Cu(e,_)),e=_}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Gg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vg=37297,Hg=0;function Wg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Iu=new ne;function Xg(i){de._getMatrix(Iu,de.workingColorSpace,i);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case fr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Wg(i.getShaderSource(t),o)}else return r}function qg(i,t){let e=Xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yg={[tc]:"Linear",[ec]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[ac]:"Neutral",[sc]:"Custom"};function $g(i,t){let e=Yg[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new $;function Zg(){de.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Kg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gr(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(i){return i.replace(Qg,t0)}function t0(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nc(e)}var e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(i){return i.replace(e0,n0)}function n0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var i0={[Ir]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function s0(i){return i0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r0={[Ui]:"ENVMAP_MODE_REFRACTION"};function a0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":r0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o0={[ho]:"ENVMAP_BLENDING_MULTIPLY",[Kh]:"ENVMAP_BLENDING_MIX",[jh]:"ENVMAP_BLENDING_ADD"};function l0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":o0[i.combine]||"ENVMAP_BLENDING_NONE"}function c0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=s0(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=a0(e),_=l0(e),u=Jg(e),m=Kg(r),d=s.createProgram(),M,p,l=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(M=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Gn?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),a=Nc(a),a=Lu(a,e),a=Du(a,e),o=Nc(o),o=Lu(o,e),o=Du(o,e),a=Fu(a),o=Fu(o),e.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=l+M+a,C=l+p+o,E=Ru(s,s.VERTEX_SHADER,w),R=Ru(s,s.FRAGMENT_SHADER,C);s.attachShader(d,E),s.attachShader(d,R),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(D){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(d)||"",Z=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(R)||"",Y=q.trim(),j=Z.trim(),lt=G.trim(),nt=!0,dt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,E,R);else{let rt=Pu(s,E,"vertex"),ft=Pu(s,R,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+rt+`
`+ft)}else Y!==""?jt("WebGLProgram: Program Info Log:",Y):(j===""||lt==="")&&(dt=!1);dt&&(D.diagnostics={runnable:nt,programLog:Y,vertexShader:{log:j,prefix:M},fragmentShader:{log:lt,prefix:p}})}s.deleteShader(E),s.deleteShader(R),g=new Ys(s,d),A=jg(s,d)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let A;this.getAttributes=function(){return A===void 0&&b(this),A};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(d,Vg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=E,this.fragmentShader=R,this}var h0=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oc(t),e.set(t,n)),n}},Oc=class{constructor(t){this.id=h0++,this.code=t,this.usedTimes=0}};function u0(i){return i===Oi||i===Or||i===Br}function d0(i,t,e,n,s,r){let a=new Ls,o=new Uc,c=new Set,h=[],f=new Map,_=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function d(g,A,N,D,q,Z){let G=D.fog,Y=q.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?D.environment:null,lt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,nt=t.get(g.envMap||j,lt),dt=u[g.type],rt=n.precision;g.precision!==null&&(rt=n.getMaxPrecision(g.precision),rt!==g.precision&&jt("WebGLProgram.getParameters:",g.precision,"not supported, using",rt,"instead."));let ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mt=ft!==void 0?ft.length:0,Tt=0;Y.morphAttributes.position!==void 0&&(Tt=1),Y.morphAttributes.normal!==void 0&&(Tt=2),Y.morphAttributes.color!==void 0&&(Tt=3);let re,ht,Ct,Rt;if(dt){let Pt=hi[dt];re=Pt.vertexShader,ht=Pt.fragmentShader}else{re=g.vertexShader,ht=g.fragmentShader;let Pt=o.getVertexShaderStage(g),ee=o.getFragmentShaderStage(g);o.update(g,Pt,ee),Ct=Pt.id,Rt=ee.id}let kt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ot=q.isInstancedMesh===!0,ge=q.isBatchedMesh===!0,Nt=!!g.map,ae=!!g.matcap,we=!!nt,Kt=we&&nt.isPMREMTexture===!0,Le=!!g.aoMap,ie=!!g.lightMap,Ue=!!g.bumpMap&&g.wireframe===!1,te=!!g.normalMap,Oe=!!g.displacementMap,ve=!!g.emissiveMap,Ge=!!g.metalnessMap,Ye=!!g.roughnessMap,$e=g.anisotropy>0,y=g.clearcoat>0,L=g.diffuseRoughness>0,F=g.dispersion>0,B=g.retroreflectivity>0,k=g.iridescence>0,X=g.sheen>0,J=g.transmission>0,V=$e&&!!g.anisotropyMap,v=y&&!!g.clearcoatMap,x=y&&!!g.clearcoatNormalMap,I=y&&!!g.clearcoatRoughnessMap,tt=L&&!!g.diffuseRoughnessMap,W=k&&!!g.iridescenceMap,st=k&&!!g.iridescenceThicknessMap,ut=X&&!!g.sheenColorMap,K=X&&!!g.sheenRoughnessMap,it=!!g.specularMap,gt=!!g.specularColorMap,bt=!!g.specularIntensityMap,U=J&&!!g.transmissionMap,ct=J&&!!g.thicknessMap,vt=!!g.gradientMap,St=!!g.alphaMap,At=g.alphaTest>0,It=!!g.alphaHash,$t=!!g.extensions,yt=Gn;g.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Jt=Kt?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,Bt={shaderID:dt,shaderType:g.type,shaderName:g.name,vertexShader:re,fragmentShader:ht,defines:g.defines,customVertexShaderID:Ct,customFragmentShaderID:Rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:rt,batching:ge,batchingColor:ge&&q._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&q.instanceColor!==null,instancingMorph:Ot&&q.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Nt,matcap:ae,envMap:we,envMapMode:we&&nt.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Jt.length-1:null,envMapSize:Kt?Jt[0].width:null,aoMap:Le,lightMap:ie,bumpMap:Ue,normalMap:te,displacementMap:Oe,emissiveMap:ve,normalMapObjectSpace:te&&g.normalMapType===eu,normalMapTangentSpace:te&&g.normalMapType===zr,packedNormalMap:te&&g.normalMapType===zr&&u0(g.normalMap.format),metalnessMap:Ge,roughnessMap:Ye,anisotropy:$e,anisotropyMap:V,clearcoat:y,clearcoatMap:v,clearcoatNormalMap:x,clearcoatRoughnessMap:I,diffuseRoughness:L,diffuseRoughnessMap:tt,dispersion:F,retroreflection:B,iridescence:k,iridescenceMap:W,iridescenceThicknessMap:st,sheen:X,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:it,specularColorMap:gt,specularIntensityMap:bt,transmission:J,transmissionMap:U,thicknessMap:ct,gradientMap:vt,opaque:g.transparent===!1&&g.blending===Xs&&g.alphaToCoverage===!1,alphaMap:St,alphaTest:At,alphaHash:It,combine:g.combine,mapUv:Nt&&m(g.map.channel),aoMapUv:Le&&m(g.aoMap.channel),lightMapUv:ie&&m(g.lightMap.channel),bumpMapUv:Ue&&m(g.bumpMap.channel),normalMapUv:te&&m(g.normalMap.channel),displacementMapUv:Oe&&m(g.displacementMap.channel),emissiveMapUv:ve&&m(g.emissiveMap.channel),metalnessMapUv:Ge&&m(g.metalnessMap.channel),roughnessMapUv:Ye&&m(g.roughnessMap.channel),anisotropyMapUv:V&&m(g.anisotropyMap.channel),clearcoatMapUv:v&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:W&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:st&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(g.sheenRoughnessMap.channel),specularMapUv:it&&m(g.specularMap.channel),specularColorMapUv:gt&&m(g.specularColorMap.channel),specularIntensityMapUv:bt&&m(g.specularIntensityMap.channel),transmissionMapUv:U&&m(g.transmissionMap.channel),thicknessMapUv:ct&&m(g.thicknessMap.channel),alphaMapUv:St&&m(g.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(te||$e),vertexNormals:!!Y.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Y.attributes.uv&&(Nt||St),fog:!!G,useFog:g.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Y.attributes.normal===void 0&&te===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:_t,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Tt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:Nt&&g.map.isVideoTexture===!0&&de.getTransfer(g.map.colorSpace)===Se,decodeVideoTextureEmissive:ve&&g.emissiveMap.isVideoTexture===!0&&de.getTransfer(g.emissiveMap.colorSpace)===Se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===kn,flipSided:g.side===vn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$t&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&g.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function M(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)A.push(N),A.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(p(A,g),l(A,g)),A.push(g.customProgramCacheKey),A.join()}function p(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function l(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function w(g){let A=u[g.type],N;if(A){let D=hi[A];N=gu.clone(D.uniforms)}else N=g.uniforms;return N}function C(g,A){let N=f.get(A);return N!==void 0?++N.usedTimes:(N=new c0(i,A,g,s),h.push(N),f.set(A,N)),N}function E(g){if(--g.usedTimes===0){let A=h.indexOf(g);h[A]=h[h.length-1],h.pop(),f.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:w,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:b}}function f0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,d,M,p,l){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:m,material:d,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:l},i[t]=w):(w.id=u.id,w.object=u,w.geometry=m,w.material=d,w.materialVariant=a(u),w.groupOrder=M,w.renderOrder=u.renderOrder,w.z=p,w.group=l),t++,w}function c(u,m,d,M,p,l,w){w.reversedDepth===!0&&(p=-p);let C=o(u,m,d,M,p,l);d.transmission>0?n.push(C):d.transparent===!0?s.push(C):e.push(C)}function h(u,m,d,M,p,l){let w=o(u,m,d,M,p,l);d.transmission>0?n.unshift(w):d.transparent===!0?s.unshift(w):e.unshift(w)}function f(u,m){e.length>1&&e.sort(u||p0),n.length>1&&n.sort(m||Uu),s.length>1&&s.sort(m||Uu)}function _(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:_,sort:f}}function m0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function g0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Ut};break;case"SpotLight":e={position:new $,direction:new $,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new $,halfWidth:new $,halfHeight:new $};break}return i[t.id]=e,e}}}function x0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _0=0;function v0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function y0(i){let t=new g0,e=x0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new le,a=new le;function o(h){let f=0,_=0,u=0,m=0,d=0,M=0,p=0,l=0,w=0,C=0,E=0,R=0,b=0,g=0,A=0,N=0;h.sort(v0);for(let q=0,Z=h.length;q<Z;q++){let G=h[q],Y=G.color,j=G.intensity,lt=G.distance,nt=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Oi?nt=G.shadow.map.texture:nt=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)f+=Y.r*j,_+=Y.g*j,u+=Y.b*j;else if(G.isSunLight){let dt=t.get(G);if(dt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let rt=G.shadow,ft=e.get(G);ft.shadowIntensity=rt.intensity,ft.shadowBias=rt.bias,ft.shadowNormalBias=rt.normalBias,ft.shadowRadius=rt.radius,ft.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[d]=ft,n.sunShadowMap[d]=nt;let Mt=rt.getViewportCount();for(let Tt=0;Tt<Mt;Tt++)n.sunShadowMatrix[M+Tt]=rt.getMatrix(Tt),n.sunShadowCascade[M+Tt]=rt._cascadeData[Tt];M+=Mt,d++}n.sun[m]=dt,m++}else if(G.isDirectionalLight){let dt=t.get(G);if(dt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let rt=G.shadow,ft=e.get(G);ft.shadowIntensity=rt.intensity,ft.shadowBias=rt.bias,ft.shadowNormalBias=rt.normalBias,ft.shadowRadius=rt.radius,ft.shadowMapSize=rt.mapSize,n.directionalShadow[p]=ft,n.directionalShadowMap[p]=nt,n.directionalShadowMatrix[p]=G.shadow.matrix,R++}n.directional[p]=dt,p++}else if(G.isSpotLight){let dt=t.get(G);dt.position.setFromMatrixPosition(G.matrixWorld),dt.color.copy(Y).multiplyScalar(j),dt.distance=lt,dt.coneCos=Math.cos(G.angle),dt.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),dt.decay=G.decay,n.spot[w]=dt;let rt=G.shadow;if(G.map&&(n.spotLightMap[A]=G.map,A++,rt.updateMatrices(G),G.castShadow&&N++),n.spotLightMatrix[w]=rt.matrix,G.castShadow){let ft=e.get(G);ft.shadowIntensity=rt.intensity,ft.shadowBias=rt.bias,ft.shadowNormalBias=rt.normalBias,ft.shadowRadius=rt.radius,ft.shadowMapSize=rt.mapSize,n.spotShadow[w]=ft,n.spotShadowMap[w]=nt,g++}w++}else if(G.isRectAreaLight){let dt=t.get(G);dt.color.copy(Y).multiplyScalar(j),dt.halfWidth.set(G.width*.5,0,0),dt.halfHeight.set(0,G.height*.5,0),n.rectArea[C]=dt,C++}else if(G.isPointLight){let dt=t.get(G);if(dt.color.copy(G.color).multiplyScalar(G.intensity),dt.distance=G.distance,dt.decay=G.decay,G.castShadow){let rt=G.shadow,ft=e.get(G);ft.shadowIntensity=rt.intensity,ft.shadowBias=rt.bias,ft.shadowNormalBias=rt.normalBias,ft.shadowRadius=rt.radius,ft.shadowMapSize=rt.mapSize,ft.shadowCameraNear=rt.camera.near,ft.shadowCameraFar=rt.camera.far,n.pointShadow[l]=ft,n.pointShadowMap[l]=nt,n.pointShadowMatrix[l]=G.shadow.matrix,b++}n.point[l]=dt,l++}else if(G.isHemisphereLight){let dt=t.get(G);dt.skyColor.copy(G.color).multiplyScalar(j),dt.groundColor.copy(G.groundColor).multiplyScalar(j),n.hemi[E]=dt,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=_,n.ambient[2]=u;let D=n.hash;(D.sunLength!==m||D.directionalLength!==p||D.pointLength!==l||D.spotLength!==w||D.rectAreaLength!==C||D.hemiLength!==E||D.numSunShadows!==d||D.numDirectionalShadows!==R||D.numPointShadows!==b||D.numSpotShadows!==g||D.numSpotMaps!==A)&&(n.sun.length=m,n.directional.length=p,n.spot.length=w,n.rectArea.length=C,n.point.length=l,n.hemi.length=E,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-N,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=N,D.sunLength=m,D.directionalLength=p,D.pointLength=l,D.spotLength=w,D.rectAreaLength=C,D.hemiLength=E,D.numSunShadows=d,D.numDirectionalShadows=R,D.numPointShadows=b,D.numSpotShadows=g,D.numSpotMaps=A,n.version=_0++)}function c(h,f){let _=0,u=0,m=0,d=0,M=0,p=0,l=f.matrixWorldInverse;for(let w=0,C=h.length;w<C;w++){let E=h[w];if(E.isSunLight){let R=n.sun[_];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(l),_++}else if(E.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(l),u++}else if(E.isSpotLight){let R=n.spot[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(l),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(l),d++}else if(E.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(l),a.identity(),r.copy(E.matrixWorld),r.premultiply(l),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(l),m++}else if(E.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(l),p++}}}return{setup:o,setupView:c,state:n}}function Bu(i){let t=new y0(i),e=[],n=[],s=[];function r(_){f.camera=_,e.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):e.push(_)}function o(_){n.push(_)}function c(){t.setup(e),s.sort((_,u)=>_.priority-u.priority||_.id-u.id)}function h(_){t.setupView(e,_)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function M0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bu(i),t.set(s,[o])):r>=a.length?(o=new Bu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var S0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,T0=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],w0=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],zu=new le,kr=new $,Ic=new $;function A0(i,t,e){let n=new Pi,s=new Vt,r=new Vt,a=new Ce,o=new Ja,c=new Ka,h={},f=e.maxTextureSize,_={[Ni]:vn,[vn]:Ni,[kn]:kn},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:S0,fragmentShader:b0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let d=new In;d.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new pe(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let l=this.type;this.render=function(b,g,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Lh&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let N=i.getRenderTarget(),D=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Zi),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let G=l!==this.type;G&&g.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(j=>j.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,j=b.length;Y<j;Y++){let lt=b[Y],nt=lt.shadow;if(nt===void 0){jt("WebGLShadowMap:",lt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let dt=nt.getFrameExtents();s.multiply(dt),r.copy(nt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/dt.x),s.x=r.x*dt.x,nt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/dt.y),s.y=r.y*dt.y,nt.mapSize.y=r.y));let rt=i.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=rt,nt.map===null||G===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===Ws){if(lt.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new xn(s.x,s.y,{format:Oi,type:Dn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),nt.map.texture.name=lt.name+".shadowMap",nt.map.depthTexture=new Yn(s.x,s.y,nn),nt.map.depthTexture.name=lt.name+".shadowMapDepth",nt.map.depthTexture.format=ni,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=_e,nt.map.depthTexture.magFilter=_e}else lt.isPointLight?(nt.map=new Vr(s.x),nt.map.depthTexture=new yr(s.x,$n)):(nt.map=new xn(s.x,s.y),nt.map.depthTexture=new Yn(s.x,s.y,$n)),nt.map.depthTexture.name=lt.name+".shadowMap",nt.map.depthTexture.format=ni,this.type===Ir?(nt.map.depthTexture.compareFunction=rt?gc:mc,nt.map.depthTexture.minFilter=Ke,nt.map.depthTexture.magFilter=Ke):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=_e,nt.map.depthTexture.magFilter=_e);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==s.x||nt.map.height!==s.y)&&nt.map.setSize(s.x,s.y);let ft=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();lt.isPointLight!==!0&&nt.updateMatrices(lt,A);let Mt=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:A.layers;for(let Tt=0;Tt<ft;Tt++){let re=nt.getCamera(Tt);if(lt.isPointLight){let ht=nt.camera,Ct=nt.matrix,Rt=lt.distance||ht.far;Rt!==ht.far&&(ht.far=Rt,ht.updateProjectionMatrix()),kr.setFromMatrixPosition(lt.matrixWorld),ht.position.copy(kr),Ic.copy(ht.position),Ic.add(T0[Tt]),ht.up.copy(w0[Tt]),ht.lookAt(Ic),ht.updateMatrixWorld(),Ct.makeTranslation(-kr.x,-kr.y,-kr.z),zu.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(zu,ht.coordinateSystem,ht.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)i.setRenderTarget(nt.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(nt.map),i.clear());let ht=nt.getViewport(Tt);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),Z.viewport(a)}n=nt.getFrustum(Tt),E(g,A,re,lt,Mt,this.type)}nt.isPointLightShadow!==!0&&this.type===Ws&&w(nt,A),nt.needsUpdate=!1}l=this.type,p.needsUpdate=!1,i.setRenderTarget(N,D,q)};function w(b,g){let A=t.update(M);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new xn(s.x,s.y,{format:Oi,type:Dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,A,u,M,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,A,m,M,null)}function C(b,g,A,N){let D=null,q=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(q!==void 0)D=q;else if(D=A.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Z=D.uuid,G=g.uuid,Y=h[Z];Y===void 0&&(Y={},h[Z]=Y);let j=Y[G];j===void 0&&(j=D.clone(),Y[G]=j,g.addEventListener("dispose",R)),D=j}if(D.visible=g.visible,D.wireframe=g.wireframe,N===Ws?D.side=g.shadowSide!==null?g.shadowSide:g.side:D.side=g.shadowSide!==null?g.shadowSide:_[g.side],D.alphaMap=g.alphaMap,D.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,D.map=g.map,D.clipShadows=g.clipShadows,D.clippingPlanes=g.clippingPlanes,D.clipIntersection=g.clipIntersection,D.displacementMap=g.displacementMap,D.displacementScale=g.displacementScale,D.displacementBias=g.displacementBias,D.wireframeLinewidth=g.wireframeLinewidth,D.linewidth=g.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Z=i.properties.get(D);Z.light=A}return D}function E(b,g,A,N,D,q){if(b.visible===!1)return;if(b.layers.test(D)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&q===Ws)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let Y=t.update(b),j=b.material;if(Array.isArray(j)){let lt=Y.groups;for(let nt=0,dt=lt.length;nt<dt;nt++){let rt=lt[nt],ft=j[rt.materialIndex];if(ft&&ft.visible){let Mt=C(b,ft,N,q);b.onBeforeShadow(i,b,g,A,Y,Mt,rt),i.renderBufferDirect(A,null,Y,Mt,b,rt),b.onAfterShadow(i,b,g,A,Y,Mt,rt)}}}else if(j.visible){let lt=C(b,j,N,q);b.onBeforeShadow(i,b,g,A,Y,lt,null),i.renderBufferDirect(A,null,Y,lt,b,null),b.onAfterShadow(i,b,g,A,Y,lt,null)}}let G=b.children;for(let Y=0,j=G.length;Y<j;Y++)E(G[Y],g,A,N,D,q)}function R(b){b.target.removeEventListener("dispose",R);for(let A in h){let N=h[A],D=b.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function E0(i,t){function e(){let U=!1,ct=new Ce,vt=null,St=new Ce(0,0,0,0);return{setMask:function(At){vt!==At&&!U&&(i.colorMask(At,At,At,At),vt=At)},setLocked:function(At){U=At},setClear:function(At,It,$t,yt,Jt){Jt===!0&&(At*=yt,It*=yt,$t*=yt),ct.set(At,It,$t,yt),St.equals(ct)===!1&&(i.clearColor(At,It,$t,yt),St.copy(ct))},reset:function(){U=!1,vt=null,St.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,vt=null,St=null,At=null;return{setReversed:function(It){if(ct!==It){let $t=t.get("EXT_clip_control");It?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),ct=It;let yt=At;At=null,this.setClear(yt)}},getReversed:function(){return ct},setTest:function(It){It?_t(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(It){vt!==It&&!U&&(i.depthMask(It),vt=It)},setFunc:function(It){if(ct&&(It=uu[It]),St!==It){switch(It){case Fa:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=It}},setLocked:function(It){U=It},setClear:function(It){At!==It&&(At=It,ct&&(It=1-It),i.clearDepth(It))},reset:function(){U=!1,vt=null,St=null,At=null,ct=!1}}}function s(){let U=!1,ct=null,vt=null,St=null,At=null,It=null,$t=null,yt=null,Jt=null;return{setTest:function(Bt){U||(Bt?_t(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Bt){ct!==Bt&&!U&&(i.stencilMask(Bt),ct=Bt)},setFunc:function(Bt,Pt,ee){(vt!==Bt||St!==Pt||At!==ee)&&(i.stencilFunc(Bt,Pt,ee),vt=Bt,St=Pt,At=ee)},setOp:function(Bt,Pt,ee){(It!==Bt||$t!==Pt||yt!==ee)&&(i.stencilOp(Bt,Pt,ee),It=Bt,$t=Pt,yt=ee)},setLocked:function(Bt){U=Bt},setClear:function(Bt){Jt!==Bt&&(i.clearStencil(Bt),Jt=Bt)},reset:function(){U=!1,ct=null,vt=null,St=null,At=null,It=null,$t=null,yt=null,Jt=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,f={},_={},u={},m=new WeakMap,d=[],M=null,p=!1,l=null,w=null,C=null,E=null,R=null,b=null,g=null,A=new Ut(0,0,0),N=0,D=!1,q=null,Z=null,G=null,Y=null,j=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,dt=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),nt=dt>=1):rt.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),nt=dt>=2);let ft=null,Mt={},Tt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),ht=new Ce().fromArray(Tt),Ct=new Ce().fromArray(re);function Rt(U,ct,vt,St){let At=new Uint8Array(4),It=i.createTexture();i.bindTexture(U,It),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<vt;$t++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ct+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return It}let kt={};kt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(As),te(!1),Oe(Yl),_t(i.CULL_FACE),ie(Zi);function _t(U){f[U]!==!0&&(i.enable(U),f[U]=!0)}function Ot(U){f[U]!==!1&&(i.disable(U),f[U]=!1)}function ge(U,ct){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ct&&u[i.READ_FRAMEBUFFER]===ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ct),u[i.DRAW_FRAMEBUFFER]=ct,u[i.READ_FRAMEBUFFER]=ct,!0):u[U]===ct?!1:(i.bindFramebuffer(U,ct),u[U]=ct,!0)}function Nt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function ae(U,ct){let vt=d,St=!1;if(U){vt=m.get(ct),vt===void 0&&(vt=[],m.set(ct,vt));let At=U.textures;if(vt.length!==At.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,$t=At.length;It<$t;It++)vt[It]=i.COLOR_ATTACHMENT0+It;vt.length=At.length,St=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,St=!0);St&&i.drawBuffers(vt)}function we(U){return M!==U?(i.useProgram(U),M=U,!0):!1}let Kt={[Ji]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Nh]:i.FUNC_REVERSE_SUBTRACT};Kt[Uh]=i.MIN,Kt[Oh]=i.MAX;let Le={[Bh]:i.ZERO,[zh]:i.ONE,[kh]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[Wh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[Yh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(U,ct,vt,St,At,It,$t,yt,Jt,Bt){if(U===Zi){p===!0&&(Ot(i.BLEND),p=!1);return}if(p===!1&&(_t(i.BLEND),p=!0),U!==Dh){if(U!==l||Bt!==D){if((w!==Ji||R!==Ji)&&(i.blendEquation(i.FUNC_ADD),w=Ji,R=Ji),Bt)switch(U){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",U);break}else switch(U){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",U);break}C=null,E=null,b=null,g=null,A.set(0,0,0),N=0,l=U,D=Bt}return}At=At||ct,It=It||vt,$t=$t||St,(ct!==w||At!==R)&&(i.blendEquationSeparate(Kt[ct],Kt[At]),w=ct,R=At),(vt!==C||St!==E||It!==b||$t!==g)&&(i.blendFuncSeparate(Le[vt],Le[St],Le[It],Le[$t]),C=vt,E=St,b=It,g=$t),(yt.equals(A)===!1||Jt!==N)&&(i.blendColor(yt.r,yt.g,yt.b,Jt),A.copy(yt),N=Jt),l=U,D=!1}function Ue(U,ct){U.side===kn?Ot(i.CULL_FACE):_t(i.CULL_FACE);let vt=U.side===vn;ct&&(vt=!vt),te(vt),U.blending===Xs&&U.transparent===!1?ie(Zi):ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let St=U.stencilWrite;o.setTest(St),St&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(U){q!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),q=U)}function Oe(U){U!==Ih?(_t(i.CULL_FACE),U!==Z&&(U===Yl?i.cullFace(i.BACK):U===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),Z=U}function ve(U){U!==G&&(nt&&i.lineWidth(U),G=U)}function Ge(U,ct,vt){U?(_t(i.POLYGON_OFFSET_FILL),(Y!==ct||j!==vt)&&(Y=ct,j=vt,a.getReversed()&&(ct=-ct,vt=-vt),i.polygonOffset(ct,vt))):Ot(i.POLYGON_OFFSET_FILL)}function Ye(U){U?_t(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function $e(U){U===void 0&&(U=i.TEXTURE0+lt-1),ft!==U&&(i.activeTexture(U),ft=U)}function y(U,ct,vt){vt===void 0&&(ft===null?vt=i.TEXTURE0+lt-1:vt=ft);let St=Mt[vt];St===void 0&&(St={type:void 0,texture:void 0},Mt[vt]=St),(St.type!==U||St.texture!==ct)&&(ft!==vt&&(i.activeTexture(vt),ft=vt),i.bindTexture(U,ct||kt[U]),St.type=U,St.texture=ct)}function L(){let U=Mt[ft];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function k(){try{i.texSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function X(){try{i.texSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function V(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function v(){try{i.texStorage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function x(){try{i.texStorage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function I(){try{i.texImage2D(...arguments)}catch(U){Zt("WebGLState:",U)}}function tt(){try{i.texImage3D(...arguments)}catch(U){Zt("WebGLState:",U)}}function W(U){return _[U]!==void 0?_[U]:i.getParameter(U)}function st(U,ct){_[U]!==ct&&(i.pixelStorei(U,ct),_[U]=ct)}function ut(U){ht.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ht.copy(U))}function K(U){Ct.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Ct.copy(U))}function it(U,ct){let vt=h.get(ct);vt===void 0&&(vt=new WeakMap,h.set(ct,vt));let St=vt.get(U);St===void 0&&(St=i.getUniformBlockIndex(ct,U.name),i.uniformBlockBinding(ct,St,St),vt.set(U,St))}function gt(U,ct,vt){let At=h.get(ct).get(U);c[At]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,vt),c[At]=vt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},_={},ft=null,Mt={},u={},c={},m=new WeakMap,d=[],M=null,p=!1,l=null,w=null,C=null,E=null,R=null,b=null,g=null,A=new Ut(0,0,0),N=0,D=!1,q=null,Z=null,G=null,Y=null,j=null,ht.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ot,bindFramebuffer:ge,getBoundFramebuffer:Nt,drawBuffers:ae,useProgram:we,setBlending:ie,setMaterial:Ue,setFlipSided:te,setCullFace:Oe,setLineWidth:ve,setPolygonOffset:Ge,setScissorTest:Ye,activeTexture:$e,bindTexture:y,unbindTexture:L,compressedTexImage2D:F,compressedTexImage3D:B,texImage2D:I,texImage3D:tt,pixelStorei:st,getParameter:W,updateUBOMapping:it,uniformBlockBinding:gt,texStorage2D:v,texStorage3D:x,texSubImage2D:k,texSubImage3D:X,compressedTexSubImage2D:J,compressedTexSubImage3D:V,scissor:ut,viewport:K,reset:bt}}function C0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Vt,f=new WeakMap,_=new Set,u,m=new WeakMap,d=new Set,M=new FinalizationRegistry(v=>d.delete(v)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(v,x){return p?new OffscreenCanvas(v,x):Rs("canvas")}function w(v,x,I){let tt=1,W=V(v);if((W.width>I||W.height>I)&&(tt=I/Math.max(W.width,W.height)),tt<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let st=Math.floor(tt*W.width),ut=Math.floor(tt*W.height);u===void 0&&(u=l(st,ut));let K=x?l(st,ut):u;return K.width=st,K.height=ut,K.getContext("2d").drawImage(v,0,0,st,ut),jt("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+st+"x"+ut+")."),K}else return"data"in v&&jt("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),v;return v}function C(v){return v.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function E(v){i.generateMipmap(v)}function R(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(v,x,I,tt,W,st=!1){if(v!==null){if(i[v]!==void 0)return i[v];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(I===i.FLOAT&&(K=i.R32F),I===i.HALF_FLOAT&&(K=i.R16F),I===i.UNSIGNED_BYTE&&(K=i.R8),I===i.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),I===i.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),x===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(K=i.R8UI),I===i.UNSIGNED_SHORT&&(K=i.R16UI),I===i.UNSIGNED_INT&&(K=i.R32UI),I===i.BYTE&&(K=i.R8I),I===i.SHORT&&(K=i.R16I),I===i.INT&&(K=i.R32I)),x===i.RG&&(I===i.FLOAT&&(K=i.RG32F),I===i.HALF_FLOAT&&(K=i.RG16F),I===i.UNSIGNED_BYTE&&(K=i.RG8),I===i.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),I===i.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(K=i.RG8UI),I===i.UNSIGNED_SHORT&&(K=i.RG16UI),I===i.UNSIGNED_INT&&(K=i.RG32UI),I===i.BYTE&&(K=i.RG8I),I===i.SHORT&&(K=i.RG16I),I===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(K=i.RGB8UI),I===i.UNSIGNED_SHORT&&(K=i.RGB16UI),I===i.UNSIGNED_INT&&(K=i.RGB32UI),I===i.BYTE&&(K=i.RGB8I),I===i.SHORT&&(K=i.RGB16I),I===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),I===i.UNSIGNED_INT&&(K=i.RGBA32UI),I===i.BYTE&&(K=i.RGBA8I),I===i.SHORT&&(K=i.RGBA16I),I===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(I===i.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),I===i.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let it=st?fr:de.getTransfer(W);I===i.FLOAT&&(K=i.RGBA32F),I===i.HALF_FLOAT&&(K=i.RGBA16F),I===i.UNSIGNED_BYTE&&(K=it===Se?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),I===i.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(v,x){let I;return v?x===null||x===$n||x===Ki?I=i.DEPTH24_STENCIL8:x===nn?I=i.DEPTH32F_STENCIL8:x===qs&&(I=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===$n||x===Ki?I=i.DEPTH_COMPONENT24:x===nn?I=i.DEPTH_COMPONENT32F:x===qs&&(I=i.DEPTH_COMPONENT16),I}function A(v,x){return C(v)===!0||v.isFramebufferTexture&&v.minFilter!==_e&&v.minFilter!==Ke?Math.log2(Math.max(x.width,x.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?x.mipmaps.length:1}function N(v){let x=new WeakRef(v);n.get(v).__ref=x,d.add(x),M.register(v,x,x)}function D(v){let x=n.get(v).__ref;x!==void 0&&(d.delete(x),M.unregister(x))}function q(v){G(v.target)}function Z(v){Y(v.target)}function G(v){v.removeEventListener("dispose",q),D(v),lt(v),v.isVideoTexture&&f.delete(v),v.isHTMLTexture&&_.delete(v)}function Y(v){v.removeEventListener("dispose",Z),D(v),dt(v)}function j(){for(let v of d){let x=v.deref();x!==void 0&&(x.isRenderTarget===!0?Y(x):G(x))}d.clear(),_.clear()}function lt(v){let x=n.get(v);if(x.__webglInit===void 0)return;let I=v.source,tt=m.get(I);if(tt){let W=tt[x.__cacheKey];W.usedTimes--,W.usedTimes===0&&nt(v),Object.keys(tt).length===0&&m.delete(I)}n.remove(v)}function nt(v){let x=n.get(v);i.deleteTexture(x.__webglTexture);let I=v.source,tt=m.get(I);delete tt[x.__cacheKey],a.memory.textures--}function dt(v){let x=n.get(v);x.__depthDisposeCallback&&x.__depthDisposeCallback();let I=v.depthTexture;if(I&&I.renderTarget===v&&G(I),v.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(x.__webglFramebuffer[W]))for(let st=0;st<x.__webglFramebuffer[W].length;st++)i.deleteFramebuffer(x.__webglFramebuffer[W][st]);else i.deleteFramebuffer(x.__webglFramebuffer[W]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[W])}else{if(Array.isArray(x.__webglFramebuffer))for(let W=0;W<x.__webglFramebuffer.length;W++)i.deleteFramebuffer(x.__webglFramebuffer[W]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let W=0;W<x.__webglColorRenderbuffer.length;W++)x.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let tt=v.textures;for(let W=0,st=tt.length;W<st;W++){let ut=n.get(tt[W]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(tt[W])}n.remove(v)}let rt=0;function ft(){rt=0}function Mt(){return rt}function Tt(v){rt=v}function re(){let v=rt;return v>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),rt+=1,v}function ht(v){let x=[];return x.push(v.wrapS),x.push(v.wrapT),x.push(v.wrapR||0),x.push(v.magFilter),x.push(v.minFilter),x.push(v.anisotropy),x.push(v.internalFormat),x.push(v.format),x.push(v.type),x.push(v.generateMipmaps),x.push(v.mipmapsAutoUpdate),x.push(v.premultiplyAlpha),x.push(v.flipY),x.push(v.unpackAlignment),x.push(v.colorSpace),x.join()}function Ct(v,x){let I=n.get(v);if(v.isVideoTexture&&X(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&I.__version!==v.version){let tt=v.image;if(tt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(I,v,x);return}}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+x)}function Rt(v,x){let I=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){ie(I,v,x);return}else v.isExternalTexture&&(I.__webglTexture=v.sourceTexture?v.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+x)}function kt(v,x){let I=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){ie(I,v,x);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+x)}function _t(v,x){let I=n.get(v);if(v.version>0&&I.__version!==v.version){Ue(I,v,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+x)}let Ot={[Es]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},ge={[_e]:i.NEAREST,[uo]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Qh]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Nt={[iu]:i.NEVER,[xc]:i.ALWAYS,[su]:i.LESS,[mc]:i.LEQUAL,[ru]:i.EQUAL,[gc]:i.GEQUAL,[au]:i.GREATER,[ou]:i.NOTEQUAL};function ae(v,x){let I=x.magFilter,tt=x.minFilter;if(x.type===nn&&x.format!==ni&&x.format!==li&&t.has("OES_texture_float_linear")===!1&&((I!==_e||tt!==_e&&tt!==uo)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=_e,tt=tt!==_e&&tt!==Ke&&x.mipmaps.length>0?uo:_e),i.texParameteri(v,i.TEXTURE_WRAP_S,Ot[x.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,Ot[x.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,Ot[x.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,ge[I]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,ge[tt]),x.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===_e||x.minFilter!==lc&&x.minFilter!==Si||x.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function we(v,x){let I=!1;v.__webglInit===void 0&&(v.__webglInit=!0,x.addEventListener("dispose",q),N(x));let tt=x.source,W=m.get(tt);W===void 0&&(W={},m.set(tt,W));let st=ht(x);if(st!==v.__cacheKey){W[st]===void 0&&(W[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),W[st].usedTimes++;let ut=W[v.__cacheKey];ut!==void 0&&(W[v.__cacheKey].usedTimes--,ut.usedTimes===0&&nt(x)),v.__cacheKey=st,v.__webglTexture=W[st].texture}return I}function Kt(v,x,I){return Math.floor(Math.floor(v/I)/x)}function Le(v,x,I,tt){let st=v.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,I,tt,x.data);else{st.sort((bt,U)=>bt.start-U.start);let ut=0;for(let bt=1;bt<st.length;bt++){let U=st[ut],ct=st[bt],vt=U.start+U.count,St=Kt(ct.start,x.width,4),At=Kt(U.start,x.width,4);ct.start<=vt+1&&St===At&&Kt(ct.start+ct.count-1,x.width,4)===St?U.count=Math.max(U.count,ct.start+ct.count-U.start):(++ut,st[ut]=ct)}st.length=ut+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let bt=0,U=st.length;bt<U;bt++){let ct=st[bt],vt=Math.floor(ct.start/4),St=Math.ceil(ct.count/4),At=vt%x.width,It=Math.floor(vt/x.width),$t=St,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,At,It,$t,yt,I,tt,x.data)}v.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function ie(v,x,I){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);let W=we(v,x),st=x.source;e.bindTexture(tt,v.__webglTexture,i.TEXTURE0+I);let ut=n.get(st);if(st.version!==ut.__version||W===!0){if(e.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let yt=de.getPrimaries(de.workingColorSpace),Jt=x.colorSpace===bi?null:de.getPrimaries(x.colorSpace),Bt=x.colorSpace===bi||yt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let it=w(x.image,!1,s.maxTextureSize);it=J(x,it);let gt=r.convert(x.format,x.colorSpace),bt=r.convert(x.type),U=b(x.internalFormat,gt,bt,x.normalized,x.colorSpace,x.isVideoTexture);ae(tt,x);let ct,vt=x.mipmaps,St=x.isVideoTexture!==!0,At=ut.__version===void 0||W===!0,It=st.dataReady,$t=A(x,it);if(x.isDepthTexture)U=g(x.format===li,x.type),At&&(St?e.texStorage2D(i.TEXTURE_2D,1,U,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,U,it.width,it.height,0,gt,bt,null));else if(x.isDataTexture)if(vt.length>0){St&&At&&e.texStorage2D(i.TEXTURE_2D,$t,U,vt[0].width,vt[0].height);for(let yt=0,Jt=vt.length;yt<Jt;yt++)ct=vt[yt],St?It&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ct.width,ct.height,gt,bt,ct.data):e.texImage2D(i.TEXTURE_2D,yt,U,ct.width,ct.height,0,gt,bt,ct.data);x.generateMipmaps=!1}else St?(At&&e.texStorage2D(i.TEXTURE_2D,$t,U,it.width,it.height),It&&Le(x,it,gt,bt)):e.texImage2D(i.TEXTURE_2D,0,U,it.width,it.height,0,gt,bt,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){St&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,U,vt[0].width,vt[0].height,it.depth);for(let yt=0,Jt=vt.length;yt<Jt;yt++)if(ct=vt[yt],x.format!==Fn)if(gt!==null)if(St){if(It)if(x.layerUpdates.size>0){let Bt=bc(ct.width,ct.height,x.format,x.type);for(let Pt of x.layerUpdates){let ee=ct.data.subarray(Pt*Bt/ct.data.BYTES_PER_ELEMENT,(Pt+1)*Bt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Pt,ct.width,ct.height,1,gt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,ct.width,ct.height,it.depth,gt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,U,ct.width,ct.height,it.depth,0,ct.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,ct.width,ct.height,it.depth,gt,bt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,U,ct.width,ct.height,it.depth,0,gt,bt,ct.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{St&&At&&e.texStorage2D(i.TEXTURE_2D,$t,U,vt[0].width,vt[0].height);for(let yt=0,Jt=vt.length;yt<Jt;yt++)ct=vt[yt],x.format!==Fn?gt!==null?St?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,ct.width,ct.height,gt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,U,ct.width,ct.height,0,ct.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?It&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ct.width,ct.height,gt,bt,ct.data):e.texImage2D(i.TEXTURE_2D,yt,U,ct.width,ct.height,0,gt,bt,ct.data)}else if(x.isDataArrayTexture)if(St){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,U,it.width,it.height,it.depth),It)if(x.layerUpdates.size>0){let yt=bc(it.width,it.height,x.format,x.type);for(let Jt of x.layerUpdates){let Bt=it.data.subarray(Jt*yt/it.data.BYTES_PER_ELEMENT,(Jt+1)*yt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,it.width,it.height,1,gt,bt,Bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,bt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,it.width,it.height,it.depth,0,gt,bt,it.data);else if(x.isData3DTexture)St?(At&&e.texStorage3D(i.TEXTURE_3D,$t,U,it.width,it.height,it.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,bt,it.data)):e.texImage3D(i.TEXTURE_3D,0,U,it.width,it.height,it.depth,0,gt,bt,it.data);else if(x.isFramebufferTexture){if(At)if(St)e.texStorage2D(i.TEXTURE_2D,$t,U,it.width,it.height);else{let yt=it.width,Jt=it.height;for(let Bt=0;Bt<$t;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,U,yt,Jt,0,gt,bt,null),yt>>=1,Jt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let yt=i.canvas;if(yt.getAttribute("content")!=="drawable"&&yt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==yt){yt.appendChild(it),_.add(x),yt.onpaint=ee=>{let Ie=ee.changedElements;for(let rn of _)Ie.includes(rn.image)&&(rn.needsUpdate=!0)},yt.requestPaint();return}let Jt;try{Jt=yt.getElementImageDefaultSize(it)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;yt.requestPaint();return}let Bt=Math.ceil(Jt.width),Pt=Math.ceil(Jt.height);if(Bt===0||Pt===0)return;(At||v.__width!==Bt||v.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),v.__width=Bt,v.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Bt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(St&&At){let yt=V(vt[0]);e.texStorage2D(i.TEXTURE_2D,$t,U,yt.width,yt.height)}for(let yt=0,Jt=vt.length;yt<Jt;yt++)ct=vt[yt],St?It&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,gt,bt,ct):e.texImage2D(i.TEXTURE_2D,yt,U,gt,bt,ct);x.generateMipmaps=!1}else if(St){if(At){let yt=V(it);e.texStorage2D(i.TEXTURE_2D,$t,U,yt.width,yt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,bt,it)}else e.texImage2D(i.TEXTURE_2D,0,U,gt,bt,it);C(x)&&x.mipmapsAutoUpdate===!0&&E(tt),ut.__version=st.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function Ue(v,x,I){if(x.image.length!==6)return;let tt=we(v,x),W=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+I);let st=n.get(W);if(W.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+I);let ut=de.getPrimaries(de.workingColorSpace),K=x.colorSpace===bi?null:de.getPrimaries(x.colorSpace),it=x.colorSpace===bi||ut===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let gt=x.isCompressedTexture||x.image[0].isCompressedTexture,bt=x.image[0]&&x.image[0].isDataTexture,U=[];for(let Pt=0;Pt<6;Pt++)!gt&&!bt?U[Pt]=w(x.image[Pt],!0,s.maxCubemapSize):U[Pt]=bt?x.image[Pt].image:x.image[Pt],U[Pt]=J(x,U[Pt]);let ct=U[0],vt=r.convert(x.format,x.colorSpace),St=r.convert(x.type),At=b(x.internalFormat,vt,St,x.normalized,x.colorSpace),It=x.isVideoTexture!==!0,$t=st.__version===void 0||tt===!0,yt=W.dataReady,Jt=A(x,ct);ae(i.TEXTURE_CUBE_MAP,x);let Bt;if(x.isDepthTexture){if(At=g(x.format===li,x.type),$t)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,ct.width,ct.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,ct.width,ct.height,0,vt,St,null)}else if(gt){It&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,At,ct.width,ct.height);for(let Pt=0;Pt<6;Pt++){Bt=U[Pt].mipmaps;for(let ee=0;ee<Bt.length;ee++){let Ie=Bt[ee];x.format!==Fn?vt!==null?It?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee,0,0,Ie.width,Ie.height,vt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee,At,Ie.width,Ie.height,0,Ie.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee,0,0,Ie.width,Ie.height,vt,St,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee,At,Ie.width,Ie.height,0,vt,St,Ie.data)}}}else{if(Bt=x.mipmaps,It&&$t){Bt.length>0&&Jt++;let Pt=V(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,At,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(bt){It?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,U[Pt].width,U[Pt].height,vt,St,U[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,U[Pt].width,U[Pt].height,0,vt,St,U[Pt].data);for(let ee=0;ee<Bt.length;ee++){let rn=Bt[ee].image[Pt].image;It?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee+1,0,0,rn.width,rn.height,vt,St,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee+1,At,rn.width,rn.height,0,vt,St,rn.data)}}else{It?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,vt,St,U[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,At,vt,St,U[Pt]);for(let ee=0;ee<Bt.length;ee++){let Ie=Bt[ee];It?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee+1,0,0,vt,St,Ie.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ee+1,At,vt,St,Ie.image[Pt])}}}C(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),st.__version=W.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function te(v,x,I,tt,W,st){let ut=r.convert(I.format,I.colorSpace),K=r.convert(I.type),it=b(I.internalFormat,ut,K,I.normalized,I.colorSpace),gt=n.get(x),bt=n.get(I);if(bt.__renderTarget=x,!gt.__hasExternalTextures){let U=Math.max(1,x.width>>st),ct=Math.max(1,x.height>>st);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,st,it,U,ct,x.depth,0,ut,K,null):e.texImage2D(W,st,it,U,ct,0,ut,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),k(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,W,bt.__webglTexture,0,B(x)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,W,bt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(v,x,I){if(i.bindRenderbuffer(i.RENDERBUFFER,v),x.depthBuffer){let tt=x.depthTexture,W=tt&&tt.isDepthTexture?tt.type:null,st=g(x.stencilBuffer,W),ut=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;k(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B(x),st,x.width,x.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,B(x),st,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,st,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,v)}else{let tt=x.textures;for(let W=0;W<tt.length;W++){let st=tt[W],ut=r.convert(st.format,st.colorSpace),K=r.convert(st.type),it=b(st.internalFormat,ut,K,st.normalized,st.colorSpace);k(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B(x),it,x.width,x.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,B(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(v,x,I){let tt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(x.depthTexture);W.__renderTarget=x;let st=tt?x.depthTexture.image[0]:x.depthTexture.image;(!W.__webglTexture||st.width!==x.width||st.height!==x.height)&&(st.width=x.width,st.height=x.height,x.depthTexture.needsUpdate=!0),tt?_t(x.depthTexture,0):Ct(x.depthTexture,0);let ut=W.__webglTexture,K=B(x),it=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,gt=x.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ni)k(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,it,ut,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,gt,it,ut,0);else if(x.depthTexture.format===li)k(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,it,ut,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,gt,it,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(v){let x=n.get(v),I=v.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==v.depthTexture){let tt=v.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let W=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",W)};tt.addEventListener("dispose",W),x.__depthDisposeCallback=W}x.__boundDepthTexture=tt}if(v.depthTexture&&!x.__autoAllocateDepthBuffer)if(I)for(let tt=0;tt<6;tt++)ve(x.__webglFramebuffer[tt],v,tt);else v.texture.mipmaps.length>0?ve(x.__webglFramebuffer[0],v,0):ve(x.__webglFramebuffer,v,0);else if(I){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),Oe(x.__webglDepthbuffer[tt],v,!1);else{let W=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,st)}}else if(v.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Oe(x.__webglDepthbuffer,v,!1);else{let W=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(v,x,I){let tt=n.get(v);x!==void 0&&te(tt.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Ge(v)}function $e(v){let x=v.texture,I=n.get(v),tt=n.get(x);v.addEventListener("dispose",Z),N(v);let W=v.textures,st=v.isWebGLCubeRenderTarget===!0,ut=W.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,a.memory.textures++),st){I.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){I.__webglFramebuffer[K]=[];for(let it=0;it<x.mipmaps.length;it++)I.__webglFramebuffer[K][it]=i.createFramebuffer()}else I.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){I.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)I.__webglFramebuffer[K]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ut)for(let K=0,it=W.length;K<it;K++){let gt=n.get(W[K]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&k(v)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let K=0;K<W.length;K++){let it=W[K];I.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[K]);let gt=r.convert(it.format,it.colorSpace),bt=r.convert(it.type),U=b(it.internalFormat,gt,bt,it.normalized,it.colorSpace,v.isXRRenderTarget===!0),ct=B(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,U,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,I.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(I.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ae(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)te(I.__webglFramebuffer[K][it],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,it);else te(I.__webglFramebuffer[K],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);C(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,it=W.length;K<it;K++){let gt=W[K],bt=n.get(gt),U=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(U=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,bt.__webglTexture),ae(U,gt),te(I.__webglFramebuffer,v,gt,i.COLOR_ATTACHMENT0+K,U,0),C(gt)&&E(U)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(K=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),ae(K,x),x.mipmaps.length>0)for(let it=0;it<x.mipmaps.length;it++)te(I.__webglFramebuffer[it],v,x,i.COLOR_ATTACHMENT0,K,it);else te(I.__webglFramebuffer,v,x,i.COLOR_ATTACHMENT0,K,0);C(x)?E(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}v.depthBuffer&&Ge(v)}function y(v){let x=v.textures;for(let I=0,tt=x.length;I<tt;I++){let W=x[I];if(C(W)&&W.mipmapsAutoUpdate===!0){let st=R(v),ut=n.get(W).__webglTexture;e.bindTexture(st,ut),E(st),e.unbindTexture()}}}let L=[];function F(v){if(v.samples>0){if(k(v)===!1){let x=v.textures,I=v.width,tt=v.height,W=i.COLOR_BUFFER_BIT,st=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(v),K=x.length>1;if(K)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let bt=n.get(x[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,I,tt,0,0,I,tt,W,i.NEAREST),c===!0&&(L.length=0,L.push(i.COLOR_ATTACHMENT0+gt),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&L.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let bt=n.get(x[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&c){let x=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function B(v){return Math.min(s.maxSamples,v.samples)}function k(v){let x=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function X(v){let x=a.render.frame;f.get(v)!==x&&(f.set(v,x),v.update())}function J(v,x){let I=v.colorSpace,tt=v.format,W=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||I!==dr&&I!==bi&&(de.getTransfer(I)===Se?(tt!==Fn||W!==dn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",I)),x}function V(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(h.width=v.naturalWidth||v.width,h.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(h.width=v.displayWidth,h.height=v.displayHeight):(h.width=v.width,h.height=v.height),h}this.allocateTextureUnit=re,this.resetTextureUnits=ft,this.getTextureUnits=Mt,this.setTextureUnits=Tt,this.setTexture2D=Ct,this.setTexture2DArray=Rt,this.setTexture3D=kt,this.setTextureCube=_t,this.rebindTextures=Ye,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=y,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=te,this.useMultisampledRTT=k,this.dispose=j}function R0(i,t){function e(n,s=bi){let r,a=de.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===hc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===Fn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===go)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===Dr||n===Fr||n===Nr||n===Ur)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===wo||n===Ao||n===Eo||n===Co||n===Or||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===wo)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Or)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Po||n===Lo||n===Do||n===Fo||n===No||n===Uo||n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Vo||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===$o||n===Br||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Br)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:I0,fragmentShader:P0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,_=null,u=null,m=null,d=null,M=typeof XRWebGLBinding<"u",p=new Bc,l={},w=e.getContextAttributes(),C=null,E=null,R=[],b=[],g=new Vt,A=null,N=null,D=new cn;D.viewport=new Ce;let q=new cn;q.viewport=new Ce;let Z=[D,q],G=new lo,Y=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let Ct=R[ht];return Ct===void 0&&(Ct=new Ds,R[ht]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(ht){let Ct=R[ht];return Ct===void 0&&(Ct=new Ds,R[ht]=Ct),Ct.getGripSpace()},this.getHand=function(ht){let Ct=R[ht];return Ct===void 0&&(Ct=new Ds,R[ht]=Ct),Ct.getHandSpace()};function lt(ht){let Ct=b.indexOf(ht.inputSource);if(Ct===-1)return;let Rt=R[Ct];Rt!==void 0&&(Rt.update(ht.inputSource,ht.frame,h||a),Rt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function nt(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",dt);for(let ht=0;ht<R.length;ht++){let Ct=b[ht];Ct!==null&&(b[ht]=null,R[ht].disconnect(Ct))}Y=null,j=null,p.reset();for(let ht in l)delete l[ht];if(t.setRenderTarget(C),m=null,u=null,_=null,s=null,E=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(g.width,g.height,!1),N!==null){let ht=N.camera;ht.fov=N.fov,ht.zoom=N.zoom,ht.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ht){h=ht},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return _===null&&M&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",dt),w.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,kt=null,_t=null;w.depth&&(_t=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=w.stencil?li:ni,kt=w.stencil?Ki:$n);let Ot={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};_=this.getBinding(),u=_.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new xn(u.textureWidth,u.textureHeight,{format:Fn,type:dn,depthTexture:new Yn(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new xn(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function dt(ht){for(let Ct=0;Ct<ht.removed.length;Ct++){let Rt=ht.removed[Ct],kt=b.indexOf(Rt);kt>=0&&(b[kt]=null,R[kt].disconnect(Rt))}for(let Ct=0;Ct<ht.added.length;Ct++){let Rt=ht.added[Ct],kt=b.indexOf(Rt);if(kt===-1){for(let Ot=0;Ot<R.length;Ot++)if(Ot>=b.length){b.push(Rt),kt=Ot;break}else if(b[Ot]===null){b[Ot]=Rt,kt=Ot;break}if(kt===-1)break}let _t=R[kt];_t&&_t.connect(Rt)}}function rt(ht,Ct){Ct===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(Ct.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let Ct=ht.near,Rt=ht.far;p.texture!==null&&(p.depthNear>0&&(Ct=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),G.near=q.near=D.near=Ct,G.far=q.far=D.far=Rt,(Y!==G.near||j!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Y=G.near,j=G.far),G.layers.mask=ht.layers.mask|6,D.layers.mask=G.layers.mask&-5,q.layers.mask=G.layers.mask&-3;let kt=ht.parent,_t=G.cameras;rt(G,kt);for(let Ot=0;Ot<_t.length;Ot++)rt(_t[Ot],kt);G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&ht.isPerspectiveCamera&&(N={camera:ht,fov:ht.fov,zoom:ht.zoom}),ft(ht,G,kt)};function ft(ht,Ct,Rt){Rt===null?ht.matrix.copy(Ct.matrixWorld):(ht.matrix.copy(Rt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(Ct.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(Ct.projectionMatrix),ht.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Ha*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(ht){c=ht,u!==null&&(u.fixedFoveation=ht),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ht)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(ht){return l[ht]};let Mt=null;function Tt(ht,Ct){if(f=Ct.getViewerPose(h||a),d=Ct,f!==null){let Rt=f.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let kt=!1;Rt.length!==G.cameras.length&&(G.cameras.length=0,kt=!0);for(let Nt=0;Nt<Rt.length;Nt++){let ae=Rt[Nt],we=null;if(m!==null)we=m.getViewport(ae);else{let Le=_.getViewSubImage(u,ae);we=Le.viewport,Nt===0&&(t.setRenderTargetTextures(E,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(E))}let Kt=Z[Nt];Kt===void 0&&(Kt=new cn,Kt.layers.enable(Nt),Kt.viewport=new Ce,Z[Nt]=Kt),Kt.matrix.fromArray(ae.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ae.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(we.x,we.y,we.width,we.height),Nt===0&&(G.matrix.copy(Kt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),kt===!0&&G.cameras.push(Kt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){_=n.getBinding();let Nt=_.getDepthInformation(Rt[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,s.renderState)}if(_t&&_t.includes("camera-access")&&M){t.state.unbindTexture(),_=n.getBinding();for(let Nt=0;Nt<Rt.length;Nt++){let ae=Rt[Nt].camera;if(ae){let we=l[ae];we||(we=new Mr,l[ae]=we);let Kt=_.getCameraImage(ae);we.sourceTexture=Kt}}}}for(let Rt=0;Rt<R.length;Rt++){let kt=b[Rt],_t=R[Rt];kt!==null&&_t!==void 0&&_t.update(kt,Ct,h||a)}Mt&&Mt(ht,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),d=null}let re=new ku;re.setAnimationLoop(Tt),this.setAnimationLoop=function(ht){Mt=ht},this.dispose=function(){}}},L0=new le,Ju=new ne;Ju.set(-1,0,0,0,1,0,0,0,1);function D0(i,t){function e(p,l){p.matrixAutoUpdate===!0&&p.updateMatrix(),l.value.copy(p.matrix)}function n(p,l){l.color.getRGB(p.fogColor.value,yc(i)),l.isFog?(p.fogNear.value=l.near,p.fogFar.value=l.far):l.isFogExp2&&(p.fogDensity.value=l.density)}function s(p,l,w,C,E){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?r(p,l):l.isMeshLambertMaterial?(r(p,l),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(p,l),_(p,l)):l.isMeshPhongMaterial?(r(p,l),f(p,l),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(p,l),u(p,l),l.isMeshPhysicalMaterial&&m(p,l,E)):l.isMeshMatcapMaterial?(r(p,l),d(p,l)):l.isMeshDepthMaterial?r(p,l):l.isMeshDistanceMaterial?(r(p,l),M(p,l)):l.isMeshNormalMaterial?r(p,l):l.isLineBasicMaterial?(a(p,l),l.isLineDashedMaterial&&o(p,l)):l.isPointsMaterial?c(p,l,w,C):l.isSpriteMaterial?h(p,l):l.isShadowMaterial?(p.color.value.copy(l.color),p.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(p,l){p.opacity.value=l.opacity,l.color&&p.diffuse.value.copy(l.color),l.emissive&&p.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(p.map.value=l.map,e(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,e(l.alphaMap,p.alphaMapTransform)),l.bumpMap&&(p.bumpMap.value=l.bumpMap,e(l.bumpMap,p.bumpMapTransform),p.bumpScale.value=l.bumpScale,l.side===vn&&(p.bumpScale.value*=-1)),l.normalMap&&(p.normalMap.value=l.normalMap,e(l.normalMap,p.normalMapTransform),p.normalScale.value.copy(l.normalScale),l.side===vn&&p.normalScale.value.negate()),l.displacementMap&&(p.displacementMap.value=l.displacementMap,e(l.displacementMap,p.displacementMapTransform),p.displacementScale.value=l.displacementScale,p.displacementBias.value=l.displacementBias),l.emissiveMap&&(p.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,p.emissiveMapTransform)),l.specularMap&&(p.specularMap.value=l.specularMap,e(l.specularMap,p.specularMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest);let w=t.get(l),C=w.envMap,E=w.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ju),p.reflectivity.value=l.reflectivity,p.ior.value=l.ior,p.refractionRatio.value=l.refractionRatio),l.lightMap&&(p.lightMap.value=l.lightMap,p.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,p.lightMapTransform)),l.aoMap&&(p.aoMap.value=l.aoMap,p.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,p.aoMapTransform))}function a(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,l.map&&(p.map.value=l.map,e(l.map,p.mapTransform))}function o(p,l){p.dashSize.value=l.dashSize,p.totalSize.value=l.dashSize+l.gapSize,p.scale.value=l.scale}function c(p,l,w,C){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.size.value=l.size*w,p.scale.value=C*.5,l.map&&(p.map.value=l.map,e(l.map,p.uvTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,e(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function h(p,l){p.diffuse.value.copy(l.color),p.opacity.value=l.opacity,p.rotation.value=l.rotation,l.map&&(p.map.value=l.map,e(l.map,p.mapTransform)),l.alphaMap&&(p.alphaMap.value=l.alphaMap,e(l.alphaMap,p.alphaMapTransform)),l.alphaTest>0&&(p.alphaTest.value=l.alphaTest)}function f(p,l){p.specular.value.copy(l.specular),p.shininess.value=Math.max(l.shininess,1e-4)}function _(p,l){l.gradientMap&&(p.gradientMap.value=l.gradientMap)}function u(p,l){p.metalness.value=l.metalness,l.metalnessMap&&(p.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,p.metalnessMapTransform)),p.roughness.value=l.roughness,l.roughnessMap&&(p.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,p.roughnessMapTransform)),l.envMap&&(p.envMapIntensity.value=l.envMapIntensity)}function m(p,l,w){p.ior.value=l.ior,l.diffuseRoughness>0&&(p.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=l.diffuseRoughnessMap,e(l.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),l.sheen>0&&(p.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),p.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(p.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,p.sheenColorMapTransform)),l.sheenRoughnessMap&&(p.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,p.sheenRoughnessMapTransform))),l.clearcoat>0&&(p.clearcoat.value=l.clearcoat,p.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(p.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,p.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(p.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===vn&&p.clearcoatNormalScale.value.negate())),l.dispersion>0&&(p.dispersion.value=l.dispersion),l.retroreflectivity>0&&(p.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(p.iridescence.value=l.iridescence,p.iridescenceIOR.value=l.iridescenceIOR,p.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(p.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,p.iridescenceMapTransform)),l.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),l.transmission>0&&(p.transmission.value=l.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),l.transmissionMap&&(p.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,p.transmissionMapTransform)),p.thickness.value=l.thickness,l.thicknessMap&&(p.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=l.attenuationDistance,p.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(p.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(p.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=l.specularIntensity,p.specularColor.value.copy(l.specularColor),l.specularColorMap&&(p.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,p.specularColorMapTransform)),l.specularIntensityMap&&(p.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,l){l.matcap&&(p.matcap.value=l.matcap)}function M(p,l){let w=t.get(l).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F0(i,t,e,n){let s={},r={};function a(w,C){let E=C.program;n.uniformBlockBinding(w,E,s[w.id])}function o(w,C){let E=s[w.id];E===void 0&&(d(w),E=c(w),s[w.id]=E,w.addEventListener("dispose",p));let R=C.program;n.updateUBOMapping(w,R);let b=t.render.frame;r[w.id]!==b&&(h(w),r[w.id]=b)}function c(w){let C=i.createBuffer(),E=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function h(w){let C=s[w.id],E=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,g=E.length;b<g;b++){let A=E[b];if(Array.isArray(A))for(let N=0,D=A.length;N<D;N++)f(A[N],b,N,R);else f(A,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,C,E,R){if(u(w,C,E,R)===!0){let b=w.__offset,g=w.value;if(Array.isArray(g)){let A=0;for(let N=0;N<g.length;N++){let D=g[N],q=M(D,!0);_(D,w.__data,A),A+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(g,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function _(w,C,E){typeof w=="number"||typeof w=="boolean"?C[E]=w:w.isMatrix3?(C[E]=w.elements[0],C[E+1]=w.elements[1],C[E+2]=w.elements[2],C[E+3]=0,C[E+4]=w.elements[3],C[E+5]=w.elements[4],C[E+6]=w.elements[5],C[E+7]=0,C[E+8]=w.elements[6],C[E+9]=w.elements[7],C[E+10]=w.elements[8],C[E+11]=0):ArrayBuffer.isView(w)?C.set(w.subarray(0,C.length-E),E):w.toArray(C,E)}function u(w,C,E,R){let b=w.value,g=C+"_"+E;if(Array.isArray(b)){R[g]===void 0&&(R[g]=[]);let A=R[g],N=!1;for(let D=0;D<b.length;D++)m(b[D],A,D)===!0&&(N=!0);return N}return m(b,R,g)}function m(w,C,E){if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:ArrayBuffer.isView(w)?C[E]=w.slice():C[E]=w.clone(),!0;{let R=C[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function d(w){let C=w.uniforms,E=0,R=16;for(let g=0,A=C.length;g<A;g++){let N=Array.isArray(C[g])?C[g]:[C[g]];for(let D=0,q=N.length;D<q;D++){let Z=N[D],G=Array.isArray(Z.value)?Z.value:[Z.value],Y=Array.isArray(C[g])||Array.isArray(Z.value),j=E;for(let nt=0,dt=G.length;nt<dt;nt++){let rt=G[nt],ft=M(rt,Y),Mt=E%R,Tt=Mt%ft.boundary,re=Mt+Tt;E+=Tt,re!==0&&R-re<ft.storage&&(E+=R-re),nt===0&&(j=E),E+=ft.storage}let lt=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new lt((E-j)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=j}}let b=E%R;return b>0&&(E+=R-b),w.__size=E,w.__cache={},this}function M(w,C){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",w),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(w){let C=w.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function l(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:l}}var N0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function U0(){return ci===null&&(ci=new _r(N0,16,16,Oi,Dn),ci.name="DFG_LUT",ci.minFilter=Ke,ci.magFilter=Ke,ci.wrapS=ti,ci.wrapT=ti,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var il=class{constructor(t={}){let{canvas:e=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:u=!1,outputBufferType:m=dn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let M=m,p=new Set([vo,_o,xo]),l=new Set([dn,$n,qs,Ki,po,mo]),w=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,g=[],A=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,q=!1,Z=null,G=null,Y=null,j=null;this._outputColorSpace=tn;let lt=0,nt=0,dt=null,rt=-1,ft=null,Mt=new Ce,Tt=new Ce,re=null,ht=new Ut(0),Ct=0,Rt=e.width,kt=e.height,_t=1,Ot=null,ge=null,Nt=new Ce(0,0,Rt,kt),ae=new Ce(0,0,Rt,kt),we=!1,Kt=new Pi,Le=new Ya,ie=!1,Ue=!1,te=new le,Oe=new $,ve=new Ce,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function $e(){return dt===null?_t:1}let y=n;function L(T,z){return e.getContext(T,z)}let F,B,k,X,J,V,v,x,I,tt,W,st,ut,K,it,gt,bt,U,ct,vt,St,At,It;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),y===null){let z="webgl2";if(y=L(z,T),y===null)throw L(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(T){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Zt("WebGLRenderer: "+T.message),T}function $t(){F=new Ym(y),F.init(),St=new R0(y,F),B=new Um(y,F,t,St),k=new E0(y,F),B.reversedDepthBuffer&&u&&k.buffers.depth.setReversed(!0),G=y.createFramebuffer(),Y=y.createFramebuffer(),j=y.createFramebuffer(),X=new Jm(y),J=new f0,V=new C0(y,F,k,J,B,St,X),v=new qm(D),x=new $d(y),At=new Fm(y,x),I=new $m(y,x,X,At),tt=new jm(y,I,x,At,X),U=new Km(y,B,V),it=new Om(J),W=new d0(D,v,F,B,At,it),st=new D0(D,J),ut=new m0,K=new M0(F),bt=new Dm(D,v,k,tt,d,c),gt=new A0(D,tt,B),It=new F0(y,X,B,k),ct=new Nm(y,F,X),vt=new Zm(y,F,X),X.programs=W.programs,D.capabilities=B,D.extensions=F,D.properties=J,D.renderLists=ut,D.shadowMap=gt,D.state=k,D.info=X}M!==dn&&(N=new tg(M,e.width,e.height,o,s,r));let yt=new zc(D,y);this.xr=yt,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let T=F.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=F.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(T){T===void 0||T===_t||(_t=T,this.setSize(Rt,kt,!1))},this.getSize=function(T){return T.set(Rt,kt)},this.setSize=function(T,z,ot=!0){if(yt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=T,kt=z,e.width=Math.floor(T*_t),e.height=Math.floor(z*_t),ot===!0&&(e.style.width=T+"px",e.style.height=z+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(Rt*_t,kt*_t).floor()},this.setDrawingBufferSize=function(T,z,ot){Rt=T,kt=z,_t=ot,e.width=Math.floor(T*ot),e.height=Math.floor(z*ot),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(M===dn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Mt)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,z,ot,et){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,z,ot,et),k.viewport(Mt.copy(Nt).multiplyScalar($e()).round())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,z,ot,et){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,z,ot,et),k.scissor(Tt.copy(ae).multiplyScalar($e()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(T){k.setScissorTest(we=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){ge=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,ot=!0){let et=0;if(T){let Q=!1;if(dt!==null){let Et=dt.texture.format;Q=p.has(Et)}if(Q){let Et=dt.texture.type,Ft=l.has(Et),wt=bt.getClearColor(),Lt=bt.getClearAlpha(),qt=wt.r,Yt=wt.g,he=wt.b;Ft?(w[0]=qt,w[1]=Yt,w[2]=he,w[3]=Lt,y.clearBufferuiv(y.COLOR,0,w)):(C[0]=qt,C[1]=Yt,C[2]=he,C[3]=Lt,y.clearBufferiv(y.COLOR,0,C))}else et|=y.COLOR_BUFFER_BIT}z&&(et|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&y.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),Z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),N!==null&&N.dispose(),bt.dispose(),ut.dispose(),K.dispose(),V.dispose(),J.dispose(),v.dispose(),tt.dispose(),I.dispose(),At.dispose(),It.dispose(),W.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Kr),yt.removeEventListener("sessionend",ns),Ze.stop()};function Jt(T){T.preventDefault(),pr("WebGLRenderer: Context Lost."),q=!0}function Bt(){pr("WebGLRenderer: Context Restored."),q=!1;let T=X.autoReset,z=gt.enabled,ot=gt.autoUpdate,et=gt.needsUpdate,Q=gt.type;$t(),X.autoReset=T,gt.enabled=z,gt.autoUpdate=ot,gt.needsUpdate=et,gt.type=Q}function Pt(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){let z=T.target;z.removeEventListener("dispose",ee),Ie(z)}function Ie(T){rn(T),J.remove(T)}function rn(T){let z=J.get(T).programs;z!==void 0&&(z.forEach(function(ot){W.releaseProgram(ot)}),(T.isShaderMaterial||T.isNodeMaterial)&&W.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,ot,et,Q,Et){z===null&&(z=Ge);let Ft=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,wt=ul(T,z,ot,et,Q);k.setMaterial(et,Ft);let Lt=ot.index,qt=1;if(et.wireframe===!0){if(Lt=I.getWireframeAttribute(ot),Lt===void 0)return;qt=2}let Yt=ot.drawRange,he=ot.attributes.position,zt=Yt.start*qt,ce=(Yt.start+Yt.count)*qt;Et!==null&&(zt=Math.max(zt,Et.start*qt),ce=Math.min(ce,(Et.start+Et.count)*qt)),Lt!==null?(zt=Math.max(zt,0),ce=Math.min(ce,Lt.count)):he!=null&&(zt=Math.max(zt,0),ce=Math.min(ce,he.count));let Ae=ce-zt;if(Ae<0||Ae===1/0)return;At.setup(Q,et,wt,ot,Lt);let ye,S=ct;if(Lt!==null&&(ye=x.get(Lt),S=vt,S.setIndex(ye)),Q.isMesh)et.wireframe===!0?(k.setLineWidth(et.wireframeLinewidth*$e()),S.setMode(y.LINES)):S.setMode(y.TRIANGLES);else if(Q.isLine){let O=et.linewidth;O===void 0&&(O=1),k.setLineWidth(O*$e()),Q.isLineSegments?S.setMode(y.LINES):Q.isLineLoop?S.setMode(y.LINE_LOOP):S.setMode(y.LINE_STRIP)}else Q.isPoints?S.setMode(y.POINTS):Q.isSprite&&S.setMode(y.TRIANGLES);if(Q.isBatchedMesh)if(F.get("WEBGL_multi_draw"))S.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let O=Q._multiDrawStarts,H=Q._multiDrawCounts,at=Q._multiDrawCount,xt=Lt?x.get(Lt).bytesPerElement:1,mt=J.get(et).currentProgram.getUniforms();for(let Gt=0;Gt<at;Gt++)mt.setValue(y,"_gl_DrawID",Gt),S.render(O[Gt]/xt,H[Gt])}else if(Q.isInstancedMesh)S.renderInstances(zt,Ae,Q.count);else if(ot.isInstancedBufferGeometry){let O=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,H=Math.min(ot.instanceCount,O);S.renderInstances(zt,Ae,H)}else S.render(zt,Ae)};function wi(T,z,ot,et){Z!==null&&T.isNodeMaterial&&Z.setObject(et,T),ie===!0&&it.setState(T,ot,!1),T.transparent===!0&&T.side===kn&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,Ai(T,z,et),T.side=Ni,T.needsUpdate=!0,Ai(T,z,et),T.side=kn):Ai(T,z,et)}this.compile=function(T,z,ot=null){ot===null&&(ot=T),Z!==null&&Z.renderStart(T,z,ot),b=K.get(ot),b.init(z),A.push(b),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),T!==ot&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),Z!==null&&Z.updateLights(b.state.lightsArray),Ue=this.localClippingEnabled,ie=it.init(this.clippingPlanes,Ue),ie===!0&&it.setGlobalState(this.clippingPlanes,z),Z!==null&&gt.render(b.state.shadowsArray,ot,z);let et=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Et=Q.material;if(Et)if(Array.isArray(Et))for(let Ft=0;Ft<Et.length;Ft++){let wt=Et[Ft];wi(wt,ot,z,Q),et.add(wt)}else wi(Et,ot,z,Q),et.add(Et)}),b=A.pop(),Z!==null&&Z.renderEnd(),et},this.compileAsync=function(T,z,ot=null){let et=this.compile(T,z,ot);return new Promise(Q=>{function Et(){if(et.forEach(function(Ft){let Lt=J.get(Ft).currentProgram;(Lt===void 0||Lt.isReady())&&et.delete(Ft)}),et.size===0){Q(T);return}setTimeout(Et,10)}F.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let es=null;function Jr(T){es&&es(T)}function Kr(){Ze.stop()}function ns(){Ze.start()}let Ze=new ku;Ze.setAnimationLoop(Jr),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(T){es=T,yt.setAnimationLoop(T),T===null?Ze.stop():Ze.start()},yt.addEventListener("sessionstart",Kr),yt.addEventListener("sessionend",ns),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Z!==null&&Z.renderStart(T,z);let ot=yt.enabled===!0&&yt.isPresenting===!0,et=N!==null&&(dt===null||ot)&&N.begin(D,dt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(z),z=yt.getCamera()),T.isScene===!0&&T.onBeforeRender(D,T,z,dt),b=K.get(T,A.length),b.init(z),b.state.textureUnits=V.getTextureUnits(),A.push(b),te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Le.setFromArrayCamera(z):Kt.setFromProjectionMatrix(te,On,z.reversedDepth),Ue=this.localClippingEnabled,ie=it.init(this.clippingPlanes,Ue),R=ut.get(T,g.length),R.init(),g.push(R),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){let Ft=D.xr.getDepthSensingMesh();Ft!==null&&bn(Ft,z,-1/0,D.sortObjects)}bn(T,z,0,D.sortObjects),R.finish(),Z!==null&&Z.updateLights(b.state.lightsArray),D.sortObjects===!0&&R.sort(Ot,ge),Ye=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Ye&&bt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),ie===!0&&it.beginShadows();let Q=b.state.shadowsArray;if(gt.render(Q,T,z),ie===!0&&it.endShadows(),(et&&N.hasRenderPass())===!1){let Ft=R.opaque,wt=R.transmissive;if(b.setupLights(),z.isArrayCamera){let Lt=z.cameras;if(wt.length>0)for(let qt=0,Yt=Lt.length;qt<Yt;qt++){let he=Lt[qt];is(Ft,wt,T,he)}Ye&&bt.render(T);for(let qt=0,Yt=Lt.length;qt<Yt;qt++){let he=Lt[qt];js(R,T,he,he.viewport)}}else wt.length>0&&is(Ft,wt,T,z),Ye&&bt.render(T),js(R,T,z)}dt!==null&&nt===0&&(V.updateMultisampleRenderTarget(dt),V.updateRenderTargetMipmap(dt)),et&&N.end(D),T.isScene===!0&&T.onAfterRender(D,T,z),At.resetDefaultState(),rt=-1,ft=null,A.pop(),A.length>0?(b=A[A.length-1],V.setTextureUnits(b.state.textureUnits),ie===!0&&it.setGlobalState(D.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,Z!==null&&Z.renderEnd()};function bn(T,z,ot,et){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)ot=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ft=z.isArrayCamera?Le:Kt;if(!T.frustumCulled||T.intersectsFrustum(Ft)){et&&ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(te);let wt=tt.update(T),Lt=T.material;Lt.visible&&R.push(T,wt,Lt,ot,ve.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Ft=z.isArrayCamera?Le:Kt;if(!T.frustumCulled||T.intersectsFrustum(Ft)){let wt=tt.update(T),Lt=T.material;if(et&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ve.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),ve.copy(wt.boundingSphere.center)),ve.applyMatrix4(T.matrixWorld).applyMatrix4(te)),Array.isArray(Lt)){let qt=wt.groups;for(let Yt=0,he=qt.length;Yt<he;Yt++){let zt=qt[Yt],ce=Lt[zt.materialIndex];ce&&ce.visible&&R.push(T,wt,ce,ot,ve.z,zt,z)}}else Lt.visible&&R.push(T,wt,Lt,ot,ve.z,null,z)}}}let Et=T.children;for(let Ft=0,wt=Et.length;Ft<wt;Ft++)bn(Et[Ft],z,ot,et)}function js(T,z,ot,et){let{opaque:Q,transmissive:Et,transparent:Ft}=T;b.setupLightsView(ot),ie===!0&&it.setGlobalState(D.clippingPlanes,ot),et&&k.viewport(Mt.copy(et)),Q.length>0&&di(Q,z,ot),Et.length>0&&di(Et,z,ot),Ft.length>0&&di(Ft,z,ot),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function is(T,z,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[et.id]===void 0){let zt=F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[et.id]=new xn(1,1,{generateMipmaps:!0,type:zt?Dn:dn,minFilter:Si,samples:Math.max(4,B.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Et=b.state.transmissionRenderTarget[et.id],Ft=et.viewport||Mt;Et.setSize(Ft.z*D.transmissionResolutionScale,Ft.w*D.transmissionResolutionScale);let wt=D.getRenderTarget(),Lt=D.getActiveCubeFace(),qt=D.getActiveMipmapLevel();D.setRenderTarget(Et),D.getClearColor(ht),Ct=D.getClearAlpha(),Ct<1&&D.setClearColor(16777215,.5),D.clear(),Ye&&bt.render(ot);let Yt=D.toneMapping;D.toneMapping=Gn;let he=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),b.setupLightsView(et),ie===!0&&it.setGlobalState(D.clippingPlanes,et),di(T,ot,et),V.updateMultisampleRenderTarget(Et),V.updateRenderTargetMipmap(Et),F.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ce=0,Ae=z.length;ce<Ae;ce++){let ye=z[ce],{object:S,geometry:O,material:H,group:at}=ye;if(H.side===kn&&S.layers.test(et.layers)){let xt=H.side;H.side=vn,H.needsUpdate=!0,ss(S,ot,et,O,H,at),H.side=xt,H.needsUpdate=!0,zt=!0}}zt===!0&&(V.updateMultisampleRenderTarget(Et),V.updateRenderTargetMipmap(Et))}D.setRenderTarget(wt,Lt,qt),D.setClearColor(ht,Ct),he!==void 0&&(et.viewport=he),D.toneMapping=Yt}function di(T,z,ot){let et=z.isScene===!0?z.overrideMaterial:null;for(let Q=0,Et=T.length;Q<Et;Q++){let Ft=T[Q],{object:wt,geometry:Lt,group:qt}=Ft,Yt=Ft.material;Yt.allowOverride===!0&&et!==null&&(Yt=et),wt.layers.test(ot.layers)&&ss(wt,z,ot,Lt,Yt,qt)}}function ss(T,z,ot,et,Q,Et){Z!==null&&Q.isNodeMaterial&&Z.setObject(T,Q),T.onBeforeRender(D,z,ot,et,Q,Et),T.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(D,z,ot,et,T,Et),Q.transparent===!0&&Q.side===kn&&Q.forceSinglePass===!1?(Q.side=vn,Q.needsUpdate=!0,D.renderBufferDirect(ot,z,et,Q,T,Et),Q.side=Ni,Q.needsUpdate=!0,D.renderBufferDirect(ot,z,et,Q,T,Et),Q.side=kn):D.renderBufferDirect(ot,z,et,Q,T,Et),T.onAfterRender(D,z,ot,et,Q,Et)}function jr(T){let z=0;for(let ot of T)ot.texture!==null&&z++;return z}function Ai(T,z,ot){z.isScene!==!0&&(z=Ge);let et=J.get(T),Q=b.state.lights,Et=b.state.shadowsArray,Ft=Q.state.version,wt=W.getParameters(T,Q.state,Et,z,ot,b.state.lightProbeGridArray),Lt=W.getProgramCacheKey(wt),qt=et.programs;et.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,et.fog=z.fog;let Yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;et.envMap=v.get(T.envMap||et.environment,Yt),et.envMapRotation=et.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,qt===void 0&&(T.addEventListener("dispose",ee),qt=new Map,et.programs=qt,et.programVariants=new Map);let he=qt.get(Lt);if(he!==void 0){if(et.currentProgram===he&&et.lightsStateVersion===Ft)return Kn(T,wt),he}else wt.uniforms=W.getUniforms(T),Z!==null&&T.isNodeMaterial&&Z.build(T,ot,wt),T.onBeforeCompile(wt,D),he=W.acquireProgram(wt,Lt),qt.set(Lt,he),et.uniforms=wt.uniforms;let zt=et.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=it.uniform),Kn(T,wt),et.needsLights=ea(T),et.lightsStateVersion=Ft,et.needsLights&&(zt.ambientLightColor.value=Q.state.ambient,zt.sunLights.value=Q.state.sun,zt.sunLightShadows.value=Q.state.sunShadow,zt.directionalLights.value=Q.state.directional,zt.directionalLightShadows.value=Q.state.directionalShadow,zt.spotLights.value=Q.state.spot,zt.spotLightShadows.value=Q.state.spotShadow,zt.rectAreaLights.value=Q.state.rectArea,zt.ltc_1.value=Q.state.rectAreaLTC1,zt.ltc_2.value=Q.state.rectAreaLTC2,zt.pointLights.value=Q.state.point,zt.pointLightShadows.value=Q.state.pointShadow,zt.hemisphereLights.value=Q.state.hemi,zt.sunShadowMatrix.value=Q.state.sunShadowMatrix,zt.sunShadowCascade.value=Q.state.sunShadowCascade,zt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,zt.spotLightMatrix.value=Q.state.spotLightMatrix,zt.spotLightMap.value=Q.state.spotLightMap,zt.pointShadowMatrix.value=Q.state.pointShadowMatrix),et.numLightProbeGrids=jr(b.state.lightProbeGridArray),et.currentProgram=he,et.uniformsList=null,he}function Qr(T,z,ot,et,Q){let Et=J.get(T),Ft=Et.currentProgram.id+","+et+","+Q,wt=Et.programVariants.get(Ft);return wt===void 0?(wt=Ai(T,z,ot),Et.programVariants.set(Ft,wt)):(Et.currentProgram=wt,Et.uniformsList=null,Et.outputColorSpace=et,Et.toneMapping=Q),wt}function Jn(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Ys.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Kn(T,z){let ot=J.get(T);ot.outputColorSpace=z.outputColorSpace,ot.batching=z.batching,ot.batchingColor=z.batchingColor,ot.instancing=z.instancing,ot.instancingColor=z.instancingColor,ot.instancingMorph=z.instancingMorph,ot.skinning=z.skinning,ot.morphTargets=z.morphTargets,ot.morphNormals=z.morphNormals,ot.morphColors=z.morphColors,ot.morphTargetsCount=z.morphTargetsCount,ot.numClippingPlanes=z.numClippingPlanes,ot.numIntersection=z.numClipIntersection,ot.vertexAlphas=z.vertexAlphas,ot.vertexTangents=z.vertexTangents,ot.toneMapping=z.toneMapping}function ul(T,z,ot,et,Q){z.isScene!==!0&&(z=Ge),V.resetTextureUnits();let Et=z.fog,Ft=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?z.environment:null,wt=dt===null?D.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:de.workingColorSpace,Lt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,qt=v.get(et.envMap||Ft,Lt),Yt=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,he=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),zt=!!ot.morphAttributes.position,ce=!!ot.morphAttributes.normal,Ae=!!ot.morphAttributes.color,ye=Gn;et.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ye=D.toneMapping);let S=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,O=S!==void 0?S.length:0,H=J.get(et),at=b.state.lights;if(ie===!0&&(Ue===!0||T!==ft)){let me=T===ft&&et.id===rt;it.setState(et,T,me)}let xt=!1,mt=!1;et.version===H.__version?H.needsLights&&H.lightsStateVersion!==at.state.version||Q.isBatchedMesh&&H.batching===!1||!Q.isBatchedMesh&&H.batching===!0||Q.isBatchedMesh&&H.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&H.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&H.instancing===!1||!Q.isInstancedMesh&&H.instancing===!0||Q.isSkinnedMesh&&H.skinning===!1||!Q.isSkinnedMesh&&H.skinning===!0||Q.isInstancedMesh&&H.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&H.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&H.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&H.instancingMorph===!1&&Q.morphTexture!==null||H.envMap!==qt||et.fog===!0&&H.fog!==Et||H.numClippingPlanes!==void 0&&(H.numClippingPlanes!==it.numPlanes||H.numIntersection!==it.numIntersection)||H.vertexAlphas!==Yt||H.vertexTangents!==he||H.morphTargets!==zt||H.morphNormals!==ce||H.morphColors!==Ae||H.morphTargetsCount!==O||H.numLightProbeGrids!==jr(b.state.lightProbeGridArray)?xt=!0:(H.outputColorSpace!==wt||H.toneMapping!==ye)&&(mt=!0):(xt=!0,H.__version=et.version);let Gt=H.currentProgram;(xt===!0||mt===!0)&&(Gt=mt===!0?Qr(et,z,Q,wt,ye):Ai(et,z,Q),Z&&et.isNodeMaterial&&Z.onUpdateProgram(et,Gt,H));let se=!1,Te=!1,Be=!1,Qt=Gt.getUniforms(),ue=H.uniforms;if(k.useProgram(Gt.program)&&(se=!0,Te=!0,Be=!0),et.id!==rt&&(rt=et.id,Te=!0),se||ft!==T){k.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Qt.setValue(y,"projectionMatrix",T.projectionMatrix),Qt.setValue(y,"viewMatrix",T.matrixWorldInverse);let Ee=Qt.map.cameraPosition;Ee!==void 0&&Ee.setValue(y,Oe.setFromMatrixPosition(T.matrixWorld)),B.logarithmicDepthBuffer&&Qt.setValue(y,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Qt.setValue(y,"isOrthographic",T.isOrthographicCamera===!0),ft!==T&&(ft=T,Te=!0,Be=!0)}if(H.needsLights&&(at.state.sunShadowMap.length>0&&Qt.setValue(y,"sunShadowMap",at.state.sunShadowMap,V),at.state.directionalShadowMap.length>0&&Qt.setValue(y,"directionalShadowMap",at.state.directionalShadowMap,V),at.state.spotShadowMap.length>0&&Qt.setValue(y,"spotShadowMap",at.state.spotShadowMap,V),at.state.pointShadowMap.length>0&&Qt.setValue(y,"pointShadowMap",at.state.pointShadowMap,V)),Q.isSkinnedMesh){Qt.setOptional(y,Q,"bindMatrix"),Qt.setOptional(y,Q,"bindMatrixInverse");let me=Q.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),Qt.setValue(y,"boneTexture",me.boneTexture,V))}Q.isBatchedMesh&&(Qt.setOptional(y,Q,"batchingTexture"),Qt.setValue(y,"batchingTexture",Q._matricesTexture,V),Qt.setOptional(y,Q,"batchingIdTexture"),Qt.setValue(y,"batchingIdTexture",Q._indirectTexture,V),Qt.setOptional(y,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Qt.setValue(y,"batchingColorTexture",Q._colorsTexture,V));let Je=ot.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&U.update(Q,ot,Gt),(Te||H.receiveShadow!==Q.receiveShadow)&&(H.receiveShadow=Q.receiveShadow,Qt.setValue(y,"receiveShadow",Q.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&z.environment!==null&&(ue.envMapIntensity.value=z.environmentIntensity),ue.dfgLUT!==void 0&&(ue.dfgLUT.value=U0()),Te){if(Qt.setValue(y,"toneMappingExposure",D.toneMappingExposure),H.needsLights&&ta(ue,Be),Et&&et.fog===!0&&st.refreshFogUniforms(ue,Et),st.refreshMaterialUniforms(ue,et,_t,kt,b.state.transmissionRenderTarget[T.id]),H.needsLights&&H.numLightProbeGrids>0){let me=E,Ee=0;for(let An of b.state.lightProbeGridArray)An.texture!==null&&(me.textures[Ee]=An.texture,me.min[Ee]=An.boundingBox.min,me.max[Ee]=An.boundingBox.max,me.resolution[Ee]=An.resolution,me.intensity[Ee]=An.intensity,Ee++);for(let An in me)me[An].length=Ee;ue.probesSH.value=me.textures,ue.probesMin.value=me.min,ue.probesMax.value=me.max,ue.probesResolution.value=me.resolution,ue.probesIntensity.value=me.intensity}Ys.upload(y,Jn(H),ue,V)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Ys.upload(y,Jn(H),ue,V),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Qt.setValue(y,"center",Q.center),Qt.setValue(y,"modelViewMatrix",Q.modelViewMatrix),Qt.setValue(y,"normalMatrix",Q.normalMatrix),Qt.setValue(y,"modelMatrix",Q.matrixWorld),et.uniformsGroups!==void 0){let me=et.uniformsGroups;for(let Ee=0,An=me.length;Ee<An;Ee++){let Qs=me[Ee];It.update(Qs,Gt),It.bind(Qs,Gt)}}return Gt}function ta(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function ea(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(T,z,ot){let et=J.get(T);et.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),J.get(T.texture).__webglTexture=z,J.get(T.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let ot=J.get(T);ot.__webglFramebuffer=z,ot.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,ot=0){dt=T,lt=z,nt=ot;let et=null,Q=!1,Et=!1;if(T){let wt=J.get(T);if(wt.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(y.FRAMEBUFFER,wt.__webglFramebuffer),Mt.copy(T.viewport),Tt.copy(T.scissor),re=T.scissorTest,k.viewport(Mt),k.scissor(Tt),k.setScissorTest(re),rt=-1;return}else if(wt.__webglFramebuffer===void 0)V.setupRenderTarget(T);else if(wt.__hasExternalTextures)V.rebindTextures(T,J.get(T.texture).__webglTexture,J.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Yt=T.depthTexture;if(wt.__boundDepthTexture!==Yt){if(Yt!==null&&J.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(T)}}let Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Et=!0);let qt=J.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?et=qt[z][ot]:et=qt[z],Q=!0):T.samples>0&&V.useMultisampledRTT(T)===!1?et=J.get(T).__webglMultisampledFramebuffer:Array.isArray(qt)?et=qt[ot]:et=qt,Mt.copy(T.viewport),Tt.copy(T.scissor),re=T.scissorTest}else Mt.copy(Nt).multiplyScalar(_t).round(),Tt.copy(ae).multiplyScalar(_t).round(),re=we;if(ot!==0&&(et=G),k.bindFramebuffer(y.FRAMEBUFFER,et)&&k.drawBuffers(T,et),k.viewport(Mt),k.scissor(Tt),k.setScissorTest(re),Q){let wt=J.get(T.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+z,wt.__webglTexture,ot)}else if(Et){let wt=z;for(let Lt=0;Lt<T.textures.length;Lt++){let qt=J.get(T.textures[Lt]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,ot,wt)}}else if(T!==null&&ot!==0){let wt=J.get(T.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,wt.__webglTexture,ot)}rt=-1};function Bi(T){let z=J.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=B.textureFormatReadable(T.format),z.__typeReadable=B.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,ot,et,Q,Et,Ft,wt=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=k.getBoundFramebuffer(y.READ_FRAMEBUFFER);k.bindFramebuffer(y.READ_FRAMEBUFFER,Lt);try{let Yt=T.textures[wt],he=Yt.format,zt=Yt.type;T.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+wt);let ce=Bi(Yt);if(ce.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-et&&ot>=0&&ot<=T.height-Q&&y.readPixels(z,ot,et,Q,St.convert(he),St.convert(zt),Et)}finally{k.bindFramebuffer(y.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(T,z,ot,et,Q,Et,Ft,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=J.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(z>=0&&z<=T.width-et&&ot>=0&&ot<=T.height-Q){let qt=k.getBoundFramebuffer(y.READ_FRAMEBUFFER);k.bindFramebuffer(y.READ_FRAMEBUFFER,Lt);let Yt=T.textures[wt],he=Yt.format,zt=Yt.type;T.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+wt);let ce=Bi(Yt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Ae),y.bufferData(y.PIXEL_PACK_BUFFER,Et.byteLength,y.STREAM_READ),y.readPixels(z,ot,et,Q,St.convert(he),St.convert(zt),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),k.bindFramebuffer(y.READ_FRAMEBUFFER,qt);let ye=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await hu(y,ye,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Ae),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,Et),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(Ae),y.deleteSync(ye),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,ot=0){let et=Math.pow(2,-ot),Q=Math.floor(T.image.width*et),Et=Math.floor(T.image.height*et),Ft=z!==null?z.x:0,wt=z!==null?z.y:0;V.setTexture2D(T,0),k.activeTexture(y.TEXTURE0),y.copyTexSubImage2D(y.TEXTURE_2D,ot,0,0,Ft,wt,Q,Et),k.unbindTexture()},this.copyTextureToTexture=function(T,z,ot=null,et=null,Q=0,Et=0){let Ft,wt,Lt,qt,Yt,he,zt,ce,Ae,ye=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(ot!==null)Ft=ot.max.x-ot.min.x,wt=ot.max.y-ot.min.y,Lt=ot.isBox3?ot.max.z-ot.min.z:1,qt=ot.min.x,Yt=ot.min.y,he=ot.isBox3?ot.min.z:0;else{let Qt=Math.pow(2,-Q);Ft=Math.floor(T.width*Qt),wt=Math.floor(T.height*Qt),T.isDataArrayTexture?Lt=ye.depth:T.isData3DTexture?Lt=Math.floor(ye.depth*Qt):Lt=1,qt=0,Yt=0,he=0}et!==null?(zt=et.x,ce=et.y,Ae=et.z):(zt=0,ce=0,Ae=0);let S=St.convert(z.format),O=St.convert(z.type),H;z.isData3DTexture?(V.setTexture3D(z,0),H=y.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(V.setTexture2DArray(z,0),H=y.TEXTURE_2D_ARRAY):(V.setTexture2D(z,0),H=y.TEXTURE_2D),k.activeTexture(y.TEXTURE0),k.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(y.UNPACK_ALIGNMENT,z.unpackAlignment);let at=k.getParameter(y.UNPACK_ROW_LENGTH),xt=k.getParameter(y.UNPACK_IMAGE_HEIGHT),mt=k.getParameter(y.UNPACK_SKIP_PIXELS),Gt=k.getParameter(y.UNPACK_SKIP_ROWS),se=k.getParameter(y.UNPACK_SKIP_IMAGES);k.pixelStorei(y.UNPACK_ROW_LENGTH,ye.width),k.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ye.height),k.pixelStorei(y.UNPACK_SKIP_PIXELS,qt),k.pixelStorei(y.UNPACK_SKIP_ROWS,Yt),k.pixelStorei(y.UNPACK_SKIP_IMAGES,he);let Te=T.isDataArrayTexture||T.isData3DTexture,Be=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Qt=J.get(T),ue=J.get(z),Je=J.get(Qt.__renderTarget),me=J.get(ue.__renderTarget);k.bindFramebuffer(y.READ_FRAMEBUFFER,Je.__webglFramebuffer),k.bindFramebuffer(y.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ee=0;Ee<Lt;Ee++)Te&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,J.get(T).__webglTexture,Q,he+Ee),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,J.get(z).__webglTexture,Et,Ae+Ee)),y.blitFramebuffer(qt,Yt,qt+Ft,Yt+wt,zt,ce,zt+Ft,ce+wt,y.DEPTH_BUFFER_BIT,y.NEAREST);k.bindFramebuffer(y.READ_FRAMEBUFFER,null),k.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||J.has(T)){let Qt=J.get(T),ue=J.get(z);k.bindFramebuffer(y.READ_FRAMEBUFFER,Y),k.bindFramebuffer(y.DRAW_FRAMEBUFFER,j);for(let Je=0;Je<Lt;Je++)Te?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Qt.__webglTexture,Q,he+Je):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Qt.__webglTexture,Q),Be?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ue.__webglTexture,Et,Ae+Je):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,ue.__webglTexture,Et),Q!==0?y.blitFramebuffer(qt,Yt,qt+Ft,Yt+wt,zt,ce,zt+Ft,ce+wt,y.COLOR_BUFFER_BIT,y.NEAREST):Be?y.copyTexSubImage3D(H,Et,zt,ce,Ae+Je,qt,Yt,Ft,wt):y.copyTexSubImage2D(H,Et,zt,ce,qt,Yt,Ft,wt);k.bindFramebuffer(y.READ_FRAMEBUFFER,null),k.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else Be?T.isDataTexture||T.isData3DTexture?y.texSubImage3D(H,Et,zt,ce,Ae,Ft,wt,Lt,S,O,ye.data):z.isCompressedArrayTexture?y.compressedTexSubImage3D(H,Et,zt,ce,Ae,ye.width,ye.height,Lt,S,ye.data):y.texSubImage3D(H,Et,zt,ce,Ae,Ft,wt,Lt,S,O,ye):T.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,Et,zt,ce,Ft,wt,S,O,ye.data):T.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,Et,zt,ce,ye.width,ye.height,S,ye.data):y.texSubImage2D(y.TEXTURE_2D,Et,zt,ce,Ft,wt,S,O,ye);k.pixelStorei(y.UNPACK_ROW_LENGTH,at),k.pixelStorei(y.UNPACK_IMAGE_HEIGHT,xt),k.pixelStorei(y.UNPACK_SKIP_PIXELS,mt),k.pixelStorei(y.UNPACK_SKIP_ROWS,Gt),k.pixelStorei(y.UNPACK_SKIP_IMAGES,se),Et===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&y.generateMipmap(H),k.unbindTexture()},this.initRenderTarget=function(T){J.get(T).__webglFramebuffer===void 0&&V.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?V.setTextureCube(T,0):T.isData3DTexture?V.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?V.setTexture2DArray(T,0):V.setTexture2D(T,0),k.unbindTexture()},this.resetState=function(){lt=0,nt=0,dt=null,k.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};function kc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new In;c.morphTargetsRelative=o;let h=0;for(let f=0;f<i.length;++f){let _=i[f],u=0,m=0;if(e!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in _.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(_.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in _.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(_.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(_.morphAttributes[d]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=_.index.count;else if(_.attributes.position!==void 0)d=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,d,f),h+=d}}if(e){let f=0,_=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let d=0;d<m.count;++d)_.push(m.getX(d)+f);f+=i[u].attributes.position.count}c.setIndex(_)}for(let f in r){let _=Ku(r[f]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,_)}for(let f in a){let _=a[f][0].length;if(_!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<_;++u){let m=[];for(let M=0;M<a[f].length;++M)m.push(a[f][M][u]);let d=Ku(m);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(d)}}}return c}function Ku(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let f=i[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let _=f.isInterleavedBufferAttribute?nn:f.gpuType;if(s===-1&&(s=_),s!==_)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new en(a,e,n),c=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let _=c/e;for(let u=0,m=f.count;u<m;u++)for(let d=0;d<e;d++){let M=f.getComponent(u,d);o.setComponent(u+_,d,M)}}else a.set(f.array,c);c+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var O0=new Float64Array(1),xy=new Int32Array(O0.buffer);var P={ink:"#1D1D1F",paper:"#F6F3EA",plat:"#E7E2D5",b:"#2F5BEA",y:"#FFD21F",r:"#FF4B3A",g:"#19C25F",p:"#FF8DEA",sky:"#7CCBEE"},Js=[["MORNING",`Prompt first,
coffee second.`,"\u671D\u3044\u3061\u3070\u3093\u306B\u3001\u65B0\u3057\u3044AI\u3092\u3055\u308F\u308B\u3002"],["BUILD",`Tool not found?
Make it.`,"\u898B\u3064\u304B\u3089\u306A\u3044\u9053\u5177\u306F\u3001\u3064\u304F\u3063\u3066\u3057\u307E\u3046\u3002"],["CRAFT",`Human
in the loop.`,"AI\u306E\u51FA\u529B\u306F\u3001\u6700\u5F8C\u306B\u4EBA\u306E\u76EE\u3067\u4ED5\u4E0A\u3052\u308B\u3002"],["OPEN",`Show
the recipe.`,"\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u306F\u3001\u305C\u3093\u3076\u898B\u305B\u308B\u3002"],["AUTOMATE",`Boring first,
to the AI.`,"\u9000\u5C48\u306A\u4F5C\u696D\u304B\u3089\u3001\u5148\u306BAI\u3078\u307E\u304B\u305B\u308B\u3002"],["SPEED",`First draft
in a week.`,"\u521D\u56DE\u30A2\u30C3\u30D7\u306F\u30011\u9031\u9593\u4EE5\u5185\u306B\u3002"],["UPDATE",`Yesterday\u2019s
best is old.`,"\u6628\u65E5\u306E\u6B63\u89E3\u3082\u3001\u4ECA\u65E5\u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3059\u308B\u3002"],["PLAY",`Play is
a feature.`,"\u904A\u3073\u5FC3\u306F\u3001\u4ED5\u69D8\u306E\u3072\u3068\u3064\u3002"],["TOGETHER",`Mania is
contagious.`,"\u5922\u4E2D\u306F\u3001\u3068\u306A\u308A\u306E\u4EBA\u306B\u3046\u3064\u308B\u3002"],["POLICY",`Stay hungry,
Stay mania.`,"\u305A\u3063\u3068\u3001\u5922\u4E2D\u3067\u3002"]],Wr=[["SR","\u307E\u308F\u3059","SNS\u306E\u81EA\u52D5\u904B\u7528","\u6295\u7A3F\u306E\u753B\u50CF\u3065\u304F\u308A\u304B\u3089\u4E88\u7D04\u6295\u7A3F\u307E\u3067\u3001\u6BCE\u65E5\u307E\u308F\u308B\u4ED5\u7D44\u307F\u306B\u3002","#FFD21F"],["SR","\u307E\u308F\u3059","\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304F\u308A\u8FD4\u3057\u306E\u4F5C\u696D\u3092\u6D17\u3044\u51FA\u3057\u3066\u3001AI\u306B\u307E\u304B\u305B\u3089\u308C\u308B\u5F62\u3078\u3002","#19C25F"],["R","\u307E\u308F\u3059","\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u3042\u3061\u3053\u3061\u306E\u6570\u5B57\u3092\u96C6\u3081\u3066\u3001\u3072\u3068\u76EE\u3067\u898B\u3089\u308C\u308B\u3088\u3046\u306B\u3002","#7CCBEE"],["SSR","\u3064\u304F\u308B","\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\u4F01\u753B\u304B\u3089LP\u30FB\u52D5\u753B\u30FB\u30DF\u30CB\u30B2\u30FC\u30E0\u307E\u3067\u3001\u7A93\u53E3\u3072\u3068\u3064\u3067\u3002","#FF4B3A"],["R","\u3064\u304F\u308B","LP\u30C7\u30B6\u30A4\u30F3","\u69CB\u6210\u30FB\u30B3\u30D4\u30FC\u304B\u3089\u30D3\u30B8\u30E5\u30A2\u30EB\u3001\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u307E\u3067\u3002","#2F5BEA"],["R","\u3064\u304F\u308B","\u52D5\u753B\u4F5C\u6210","AI\u306E\u6620\u50CF\u7D20\u6750\u3068\u7DE8\u96C6\u6280\u8853\u3067\u3001\u4E00\u672C\u306E\u52D5\u753B\u306B\u3002","#FF8DEA"],["SR","\u3064\u304F\u308B","\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\u30EA\u30F3\u30AF\u3092\u958B\u304F\u3060\u3051\u3067\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3002","#19C25F"],["SR","\u3064\u304F\u308B","\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9","3D\u306E\u30D6\u30FC\u30B9\u6848\u304B\u3089\u3001\u6620\u50CF\u30FB\u30B2\u30FC\u30E0\u30FB\u51FA\u5C55LP\u307E\u3067\u3002","#FFD21F"],["SSR","\u305D\u3060\u3066\u308B","AI\u6D3B\u7528\u306E\u4F34\u8D70","\u793E\u5185\u306B\u300C\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u300D\u304C\u751F\u307E\u308C\u308B\u307E\u3067\u3001\u3068\u306A\u308A\u3067\u3002","#FF4B3A"],["R","\u305D\u3060\u3066\u308B","\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u30921\u679A\u306B\u3002\u6B21\u306E\u4F01\u753B\u306B\u3082\u6D3B\u304B\u305B\u307E\u3059\u3002","#7CCBEE"]],Xr=[{id:"create",ja:"\u3064\u304F\u308B",en:"Create.",c:P.b,li:[["\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\xA5200,000\u301C"],["LP\u30C7\u30B6\u30A4\u30F3","\xA550,000\u301C"],["\u52D5\u753B\u4F5C\u6210","\xA580,000\u301C"],["\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\xA580,000\u301C"],["\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u30FB\u30A2\u30D7\u30EA","\u304A\u898B\u7A4D\u308A"]]},{id:"automate",ja:"\u307E\u308F\u3059",en:"Automate.",c:P.y,li:[["SNS\u306E\u81EA\u52D5\u904B\u7528","\u304A\u898B\u7A4D\u308A"],["\u30B3\u30F3\u30C6\u30F3\u30C4\u751F\u6210\u306E\u4ED5\u7D44\u307F\u5316","\u304A\u898B\u7A4D\u308A"],["\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304A\u898B\u7A4D\u308A"],["\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u304A\u898B\u7A4D\u308A"]]},{id:"grow",ja:"\u305D\u3060\u3066\u308B",en:"Grow.",c:P.r,li:[["AI\u6D3B\u7528\u306E\u4F34\u8D70","\u304A\u898B\u7A4D\u308A"],["\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u7D0D\u54C1\u6642"],["\u3046\u307E\u304F\u3044\u3063\u305F\u578B\u306E\u898B\u3048\u308B\u5316","\u304A\u898B\u7A4D\u308A"]]}],qr=[["07:00","\u65B0\u3057\u3044AI\u306E\u30CB\u30E5\u30FC\u30B9\u3092\u78BA\u8A8D","ok"],["07:10","SNS\u7528\u306E\u753B\u50CF\u3092\u4F5C\u6210","3 files"],["07:12","\u6295\u7A3F\u3092\u4E88\u7D04","done"],["09:00","\u65B0\u7740\u6848\u4EF6\u3092\u30C1\u30A7\u30C3\u30AF","ok"],["09:05","\u63D0\u6848\u6587\u306E\u4E0B\u66F8\u304D\u3092\u4F5C\u6210","\u8981\u78BA\u8A8D"],["12:00","\u5E83\u544A\u306E\u6570\u5B57\u3092\u96C6\u8A08","ok"],["12:02","\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u66F4\u65B0","done"],["18:00","\u4ECA\u65E5\u306E\u307E\u3068\u3081\u3092\u4F5C\u6210","sent"],["18:01","\u660E\u65E5\u306E\u6E96\u5099","ready"]],ts="https://aimania.tech",Zn=[{id:"omron",k:"WORK",y:"2026",t:"\u30AA\u30E0\u30ED\u30F3 \u30D5\u30A3\u30FC\u30EB\u30C9\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0 \u69D8",s:"\u5C55\u793A\u4F1ALP",i:"omron-dx2026.jpg",u:"https://socialsolution.omron.com/field-engineering/industrydx2026/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"grani",k:"WORK",y:"2026",t:"GRANI \u69D8",s:"\u516C\u5F0F\u30B5\u30A4\u30C8\u30FBEC",i:"grani-web.jpg",u:"https://grani-beauty.com/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"odjaseiki",k:"WORK",y:"2026",t:"\u30AA\u30C2\u30E4\u30BB\u30A4\u30AD \u69D8",s:"\u30D7\u30ED\u30E2\u30FC\u30B7\u30E7\u30F3\u6620\u50CF",i:"yt_guB39evxSbs.jpg",yt:"guB39evxSbs",u:"https://www.youtube.com/watch?v=guB39evxSbs",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"grani-ig",k:"AUTO",y:"2026",t:"GRANI \u69D8",s:"Instagram\u81EA\u52D5\u904B\u7528",i:null,u:"#contact",a:"\u3053\u306E\u4ED5\u7D44\u307F\u306B\u3064\u3044\u3066\u805E\u304F"},{id:"ecolead",k:"WORK",y:"2026",t:"\u30A8\u30B3\u30EA\u30FC\u30C9 \u69D8",s:"\u96C6\u5BA2\u30B5\u30A4\u30C8",i:"ecolead.jpg",u:"https://ecolead.jp/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"jci",k:"WORK",y:"2024",t:"JCI\u6771\u4EAC \u69D8",s:"75\u5468\u5E74\u8A18\u5FF5\u6620\u50CF",i:"yt_vPu_x7cImTY.jpg",yt:"vPu_x7cImTY",u:"https://www.youtube.com/watch?v=vPu_x7cImTY",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"secret",k:"SECRET",y:"\xD74",t:"\u5927\u624B\u4F01\u696D\u3055\u307E\u306E\u975E\u516C\u958B\u4E8B\u4F8B",s:"\u304A\u4F1A\u3044\u3057\u305F\u3068\u304D\u306B\u304A\u898B\u305B\u3057\u307E\u3059",i:"confidential-web.jpg",u:"#contact",a:"\u898B\u305B\u3066\u3082\u3089\u3046"},{id:"hayate",k:"PLAY",y:"",t:"\u75BE\u98A8\u5FCD\u4F1D",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"game3.jpg",u:ts+"/hayate/",a:"\u904A\u3076"},{id:"sanpai",k:"PLAY",y:"",t:"\u53C2\u62DD\u30AF\u30A8\u30B9\u30C8",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"sanpai.jpg",u:"https://claudecreative.github.io/sanpai-quest/",a:"\u904A\u3076"},{id:"salon",k:"LP",y:"SAMPLE",t:"\u7F8E\u5BB9\u30B5\u30ED\u30F3LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-salon.jpg",u:ts+"/samples/salon/",a:"\u898B\u308B"},{id:"ramen",k:"LP",y:"SAMPLE",t:"\u98F2\u98DF\u5E97LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-ramen.jpg",u:ts+"/samples/ramen/",a:"\u898B\u308B"},{id:"english",k:"LP",y:"SAMPLE",t:"\u30AA\u30F3\u30E9\u30A4\u30F3\u8B1B\u5EA7LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-english.jpg",u:ts+"/samples/english/",a:"\u898B\u308B"},{id:"recruit",k:"LP",y:"SAMPLE",t:"\u63A1\u7528LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-recruit.jpg",u:ts+"/samples/recruit/",a:"\u898B\u308B"},{id:"kicks",k:"LP",y:"SAMPLE",t:"EC\u5546\u54C1LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-kicks.jpg",u:ts+"/samples/kicks/",a:"\u898B\u308B"},{id:"fes",k:"LP",y:"SAMPLE",t:"\u30A4\u30D9\u30F3\u30C8\u544A\u77E5LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-fes.jpg",u:ts+"/samples/fes/",a:"\u898B\u308B"},{id:"jump",k:"GAME",y:"",t:"\u30B8\u30E3\u30F3\u30D7\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game4.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"puzzle",k:"GAME",y:"",t:"\u30D1\u30BA\u30EB\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game1.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"race",k:"GAME",y:"",t:"\u30EC\u30FC\u30B9\u30B2\u30FC\u30E0",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game2.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"movie",k:"MOVIE",y:"",t:"\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u52D5\u753B",s:"\u52D5\u753B",i:"video.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"app",k:"APP",y:"",t:"\u4E88\u7D04\u7BA1\u7406Web\u30A2\u30D7\u30EA",s:"\u30A2\u30D7\u30EA",i:"app.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"}],sn=[{id:"start",n:"START",t:"\u306F\u3058\u307E\u308A\u306E\u5E83\u5834",e:"Stay hungry, Stay mania.",z:4},{id:"manifesto",n:"STAGE 01",t:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",e:"Here\u2019s to the manias.",z:-26},{id:"words",n:"STAGE 02",t:"10\u306E\u3053\u3068\u3070",e:"Working with 10 words.",z:-45},{id:"gacha",n:"STAGE 03",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",e:"Turn the knob.",z:-85},{id:"services",n:"STAGE 04",t:"\u3067\u304D\u308B\u3053\u3068",e:"What we do.",z:-109},{id:"live",n:"STAGE 05",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",e:"We eat our own dogfood.",z:-137},{id:"booth",n:"STAGE 05.5",t:"3D\u30D6\u30FC\u30B9",e:"Booth, in 3D.",z:-156},{id:"works",n:"STAGE 06",t:"\u5B9F\u7E3E\u30FB\u30B5\u30F3\u30D7\u30EB",e:"All works.",z:-172},{id:"motto",n:"STAGE 07",t:"\u30E2\u30C3\u30C8\u30FC",e:"\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002",z:-237},{id:"contact",n:"GOAL",t:"\u76F8\u8AC7\u3059\u308B",e:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",z:-269}];var Xt={con:0,grass:1,dirt:2,stone:3,plank:4,log:5,leaf:6,sand:7,brick:8,road:9,metal:10,water:11,gem:12,glass:13,tile:14},Me=32,Gc=16;function B0(){let i=11,t=()=>(i=i*16807%2147483647,i/2147483647),e=d=>{let M=Array.from({length:d*d},t);return(p,l)=>{let w=p/Me*d,C=l/Me*d,E=w|0,R=C|0,b=w-E,g=C-R,A=(q,Z)=>M[(Z%d+d)%d*d+(q%d+d)%d],N=b*b*(3-2*b),D=g*g*(3-2*g);return(A(E,R)*(1-N)+A(E+1,R)*N)*(1-D)+(A(E,R+1)*(1-N)+A(E+1,R+1)*N)*D}},n=e(4),s=e(8),r=e(5),a=Array.from({length:Me*Me},t),o=(d,M)=>a[(M+Me)%Me*Me+(d+Me)%Me],c=(d,M)=>{let p=Array.from({length:d*d},(l,w)=>[(w%d+.15+t()*.7)*Me/d,((w/d|0)+.15+t()*.7)*Me/d,t()]);return(l,w)=>{let C=1e9,E=1e9,R=0;return p.forEach(b=>{let g=Math.abs(l-b[0]),A=Math.abs(w-b[1]);g=Math.min(g,Me-g),A=Math.min(A,Me-A);let N=Math.hypot(g,A*M);N<C?(E=C,C=N,R=b[2]):N<E&&(E=N)}),[E-C,R]}},h=c(3,1.25),f=c(5,1),_=[(d,M)=>{let p=Math.min(d,M,Me-1-d,Me-1-M),l=.95+.05*o(d,M)+.05*(s(d,M)-.5);return[l,l,l,p<1?.25:.8+.06*o(d,M)]},(d,M)=>{let p=.62+.34*o(d,M)+.3*(s(d,M)-.5)+.22*(n(d,M)-.5);return[p*(.96+.1*o(M,d)),p*1.04,p*.8,p]},(d,M)=>{let p=.7+.26*o(d,M)+.35*(s(d,M)-.5);return o(d*3+1,M*7)>.955?[1.35,1.38,1.42,1]:[p,p,p*.98,p]},(d,M)=>{let p=.8+.14*o(d,M)+.35*(r(d,M)-.5)+.12*(s(d,M)-.5),[l]=h(d,M),w=l<1.1?.72:1;return[p*w,p*w,p*w*1.02,p*w]},(d,M)=>{let p=M/8|0,l=M%8,w=(d+p*13)%Me,C=.86+.12*Math.sin((d+p*9)*.45+s(d,M)*5+l*.9)*.5+.1*o(d>>2,M),E=l==0||w==0,R=l==4&&(w==2||w==30),b=E?.52:R?.6:1;return[C*b,C*b,C*b*.97,E?0:C]},(d,M)=>{let p=d+Math.sin(M*.5+n(d,M)*4)*1.2,l=.66+.34*Math.abs(Math.sin(p*.82))+.14*(o(d,M>>2)-.5);return[l,l,l*.96,l]},(d,M)=>{let[p,l]=f(d,M),w=.5+.62*l*Math.min(1,p/2.4+.35)+.14*o(d,M),C=p<.55&&o(d>>1,M>>1)>.35;return[w*.94,w*1.05,w*.78,C?0:.3+w*.6]},(d,M)=>{let[p,l]=f(d,M),w=.8+.1*o(d,M)+.18*(l-.5),C=p<.8?.8:1;return[w*C,w*C*.99,w*C*.96,Math.min(1,p/3)*.6+.3]},(d,M)=>{let p=M>>3,l=M&7,w=d+(p&1)*8&15,C=l==0||w==0,R=(.8+.26*o((d+(p&1)*8>>4)*5+3,p*3+1))*(.92+.16*o(d,M));return C?[.95,.93,.9,.1].map((b,g)=>g<3?b*.78:b):[R,R*.98,R*.96,.75+.1*o(d,M)]},(d,M)=>{let p=M>>4,l=d+(p?8:0)&15,w=M&15,C=l==0||w==0,R=(.84+.2*o((d+(p?8:0)>>4)*7,p*5+2))*(.9+.18*o(d,M));return C?[.55,.55,.58,.1]:[R,R,R*1.02,.7+.1*o(d,M)]},(d,M)=>{let p=Math.min(d,M,Me-1-d,Me-1-M),l=(d%26==3||d%26==2)&&(M%26==3||M%26==2),w=.86+.05*o(0,M)+.04*o(d,M);return l?[1.15,1.15,1.18,1]:p<1?[.6,.6,.62,0]:[w,w,w*1.02,.6]},(d,M)=>{let p=.9+.25*(s(d,M)-.5);return[p,p,p,p]},(d,M)=>{let p=.44+.12*o(d,M)+.25*(r(d,M)-.5),[l,w]=f(d,M);return w>.62&&l>1.3?[2.2+l*.25,2.2+l*.25,2.2+l*.25,1]:[p*.62,p*.62,p*.66,p]},(d,M)=>{let p=Math.min(d,M,Me-1-d,Me-1-M),l=(d-M+Me)%Me,w=l>8&&l<12||l>14&&l<16;return p<2?[1.1,1.1,1.1,1]:w?[1.15,1.18,1.2,.5]:[.82,.88,.95,.5]},(d,M)=>{let p=(d&15)==0||(M&15)==0,l=.94+.05*o(d,M)+.08*o((d>>4)*3,(M>>4)*5);return p?[.72,.72,.74,.1]:[l,l,l,.7]},(d,M)=>{let p=Math.max(Math.abs(d-15.5),Math.abs(M-15.5))+(s(d,M)-.5)*2,l=p>13.5?.55:.98+.16*Math.sin(p*1.9)+.06*o(d,M);return[l*1.15,l*1.08,l*.92,l*.7]}],u=new Uint8Array(Me*Me*4*Gc);for(let d=0;d<Gc;d++)for(let M=0;M<Me;M++)for(let p=0;p<Me;p++){let l=_[d](p,M),w=(d*Me*Me+M*Me+p)*4;for(let C=0;C<3;C++)u[w+C]=Math.max(0,Math.min(255,l[C]*100));u[w+3]=Math.max(0,Math.min(255,l[3]*255))}let m=new Xi(u,Me,Me,Gc);return m.format=Fn,m.type=dn,m.wrapS=m.wrapT=Es,m.magFilter=_e,m.minFilter=Si,m.generateMipmaps=!0,m.anisotropy=8,m.needsUpdate=!0,m}var z0="uniform vec2 uC;attribute float aM;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;",k0="precision highp sampler2DArray;uniform sampler2DArray uA;uniform float uT;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;float gH;vec2 gG;float gR=.8,gF=.04;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}";function ju(i){let t=new ze;return t.onBeforeCompile=e=>{e.uniforms.uC=i.cut,e.uniforms.uT=i.time,e.uniforms.uA={value:B0()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+z0).replace("#include <begin_vertex>",`#include <begin_vertex>
 {vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=(position+.5)*sz;vF=normal;vM=aM;vO=instanceMatrix[3].xyz-sz*.5;
 vec3 tl=abs(normal.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),bl=abs(normal.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);mat3 R3=mat3(instanceMatrix[0].xyz/sz.x,instanceMatrix[1].xyz/sz.y,instanceMatrix[2].xyz/sz.z);vTv=normalMatrix*(R3*tl);vBv=normalMatrix*(R3*bl);}
 `+Vc),e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`
 varying vec3 vViewPosition;
 struct LambertMaterial{vec3 diffuseColor;float specularStrength;};
 void RE_Direct_Lambert(const in IncidentLight L,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cc,const in LambertMaterial m,inout ReflectedLight o){float nl=saturate(dot(N,L.direction));o.directDiffuse+=nl*L.color*BRDF_Lambert(m.diffuseColor);
  vec3 h=normalize(L.direction+V);float a=gR*gR,nh=saturate(dot(N,h)),nv=saturate(dot(N,V))+.05,d=nh*nh*(a*a-1.)+1.;float D_=a*a/(3.1416*d*d+1e-4),G_=1./(4.*mix(nl,1.,gR*.5)*mix(nv,1.,gR*.5)+.2);float Fr=gF+(1.-gF)*pow(1.-saturate(dot(h,V)),5.);o.directDiffuse+=min(D_*G_*Fr,3.)*nl*L.color*.55;
  if(int(vM+.5)==6){float tr=pow(saturate(dot(V,-L.direction)),2.)*.55,wr=saturate((dot(N,L.direction)+.45)/1.45);o.directDiffuse+=m.diffuseColor*(m.diffuseColor.g>m.diffuseColor.r?vec3(1.05,1.12,.45):vec3(1.1,.95,1.))*L.color*(tr*.30+wr*.10);}}
 void RE_IndirectDiffuse_Lambert(const in vec3 ir,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cc,const in LambertMaterial m,inout ReflectedLight o){o.indirectDiffuse+=ir*BRDF_Lambert(m.diffuseColor);}
 #define RE_Direct RE_Direct_Lambert
 #define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
 `).replace("#include <common>",`#include <common>
`+k0).replace("#include <color_fragment>",`#include <color_fragment>
 {int M=int(vM+.5);bool up=vF.y>.5,dn=vF.y<-.5;vec2 uv=abs(vF.y)>.5?vL.xz:(abs(vF.x)>.5?vL.zy:vL.xy);float l=float(M);
 if(M==1)l=up?1.:2.;if(M==5&&abs(vF.y)>.5)l=15.;
 vec2 tuv=uv;if(M==11)tuv=uv*.5+(up?vec2(uT*.05,uT*.03):vec2(0.,uT*1.6));
 gR=M==0?.34:M==1?.86:M==2?.95:M==3?.6:M==4?.5:M==5?.8:M==6?.62:M==7?.9:M==8?.66:M==9?.46:M==10?.26:M==13?.1:M==14?.24:.3;gF=M==10?.16:.045;vec4 t=texture(uA,vec3(tuv,l));vec3 c=t.rgb*2.55;vec3 cell=floor(vL+vO+.01);float rv=hh(floor(vL+.001)+floor(vO*3.));
 if(M==6&&t.a<.08)discard;
 if(M==1&&!up){float col=floor(uv.x*32.);float fr=(5.+floor(hh(vec3(col,floor(vO.x),floor(vO.z)))*6.))/32.;float top=fract(uv.y+.0001);vec3 g=texture(uA,vec3(uv,1.)).rgb*2.55;if(!dn&&top>1.-fr)diffuseColor.rgb*=g*(.80+.2*step(1.-fr+.07,top));else diffuseColor.rgb=vec3(.33,.19,.105)*c;}
 else diffuseColor.rgb*=c;
 diffuseColor.rgb*=mix(vec3(.88,.92,.90),vec3(1.09,1.05,.98),rv);
 gH=t.a;float e=1./32.;gG=vec2(texture(uA,vec3(tuv+vec2(e,0.),l)).a-t.a,texture(uA,vec3(tuv+vec2(0.,e),l)).a-t.a);if(M==0)gG*=.25;if(M==11)gG=vec2(0.);
 float k=1.-smoothstep(45.,110.,length(vViewPosition));gG*=k;
 if(M!=6&&M!=11){vec2 fq=fract(uv+.0005);vec2 lo2=smoothstep(.045,.0,fq),hi2=smoothstep(.955,1.,fq);float ed=max(max(lo2.x,lo2.y),max(hi2.x,hi2.y));float kk=k*(M==1&&up?.35:M==7?.4:1.);diffuseColor.rgb*=1.-.07*ed*kk;gG+=(lo2-hi2)*.62*kk;gR=mix(gR,.42,ed*kk*.7);}}
 `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal-(normalize(vTv)*gG.x+normalize(vBv)*gG.y)*.85);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
if(int(vM+.5)==11){gl_FragColor.a=.5;}else if(int(vM+.5)==12){float b=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));gl_FragColor.rgb+=diffuseColor.rgb*smoothstep(.5,.9,b)*.9;}`)},t}var Vc="{float hz_=instanceMatrix[3].z;float cap_=mix(80.,2.4,smoothstep(uC.x+1.5,uC.x+6.,hz_))+uC.y;float hh_=length(instanceMatrix[1].xyz)*.5;float lo_=instanceMatrix[3].y-hh_;if(lo_>cap_)transformed*=0.;else if(instanceMatrix[3].y+hh_>cap_)transformed.y=min(transformed.y,(cap_-lo_)/(2.*hh_)-.5);}",al=36,G0=new Fe(1,1,1),ol=class{constructor(t,e){this.s=t,this.mats=e,this.c={},this.hash=new Map,this.q=new je,this.e=new un(0,0,0,"YXZ"),this.m=new le,this.v=new $,this.k=new $,this.co=new Ut,this.n=0}key(t){return(t.g?"g":"b")+Math.floor(t.z/-al)}mesh(t,e){let n=G0.clone();n.setAttribute("aM",new vi(new Float32Array(e),1));let s=t[0]=="g",r=new oi(n,this.mats[s?1:0],e);return r.instanceColor=new vi(new Float32Array(e*3),3),r.castShadow=r.receiveShadow=!s,r.count=0,r.boundingSphere=new ri(new $(0,0,-(+t.slice(1)+.5)*al),75),r}write(t,e,n){this.q.setFromEuler(this.e.set(n.rx||0,n.ry||0,n.rz||0)),this.m.compose(this.v.set(n.x,n.y,n.z),this.q,this.k.set(n.w,n.h,n.d)),t.im.setMatrixAt(e,this.m),t.im.setColorAt(e,this.co.set(n.c)),t.im.geometry.attributes.aM.setX(e,n.m||0)}load(t){let e={};t.forEach(n=>(e[this.key(n)]||(e[this.key(n)]=[])).push(n));for(let n in e){let s=e[n],r={im:this.mesh(n,s.length+400),b:[]};this.c[n]=r,s.forEach((a,o)=>{this.write(r,o,a),a.ch=r,a.i=o,r.b.push(a),this.reg(a,1)}),r.im.count=s.length,this.s.add(r.im),this.n+=s.length}}cells(t){let e=t.ry||t.rx?Math.hypot(t.w,t.d)/2:0,n=e||t.w/2,s=e||t.d/2,r=[];for(let a=Math.floor((t.x-n)/4);a<=Math.floor((t.x+n)/4);a++)for(let o=Math.floor((t.z-s)/4);o<=Math.floor((t.z+s)/4);o++)r.push(a+","+o);return r}reg(t,e){this.cells(t).forEach(n=>{let s=this.hash.get(n);s||this.hash.set(n,s=new Set),e?s.add(t):s.delete(t)})}add(t){let e=this.key(t),n=this.c[e];if(n||(n=this.c[e]={im:this.mesh(e,400),b:[]},this.s.add(n.im)),n.b.length>=n.im.instanceMatrix.count){let s=this.mesh(e,n.b.length+1200);this.s.remove(n.im),n.im.geometry.dispose(),n.im.dispose(),n.im=s,n.b.forEach((r,a)=>this.write(n,a,r)),this.s.add(s)}return t.ch=n,t.i=n.b.length,n.b.push(t),this.write(n,t.i,t),n.im.count=n.b.length,this.dirty(n),this.reg(t,1),this.n++,t}dirty(t){t.im.instanceMatrix.needsUpdate=t.im.instanceColor.needsUpdate=t.im.geometry.attributes.aM.needsUpdate=!0}del(t){let e=t.ch;if(!e)return;let n=e.b.pop();n!==t&&(e.b[t.i]=n,n.i=t.i,this.write(e,n.i,n)),e.im.count=e.b.length,this.dirty(e),this.reg(t,0),t.ch=null,this.n--}near(t,e){return this.hash.get(Math.floor(t/4)+","+Math.floor(e/4))||[]}inside(t,e,n,s){let r=e-t.x,a=n-t.z;if(t.ry){let o=Math.cos(t.ry),c=Math.sin(t.ry),h=r*o-a*c;a=r*c+a*o,r=h}return Math.abs(r)<t.w/2+s&&Math.abs(a)<t.d/2+s}floor(t,e,n){let s=-99;for(let r of this.near(t,e)){if(r.m==11||r.rx)continue;let a=r.y+r.h/2;a<=n&&a>s&&this.inside(r,t,e,.22)&&(s=a)}return s}wall(t,e,n){for(let s=-1;s<2;s+=2)for(let r=-1;r<2;r+=2)for(let a of this.near(t+s*.7,e+r*.7))if(!(a.m==11||a.rx)&&a.y+a.h/2>n+1.32&&a.y-a.h/2<n+1.9&&this.inside(a,t,e,.62))return a;return null}ray(t,e,n,s){let r=null,a=1e9,o=new $,c=new $,h=new je;for(let f in this.c){let _=-(+f.slice(1)+.5)*al;if(!(Math.abs(_-n)>al*1.6))for(let u of this.c[f].b){if(Math.abs(u.z-n)>34||u.z>s.z&&u.y+u.h/2>s.y)continue;o.set(t.x-u.x,t.y-u.y,t.z-u.z),c.copy(e),(u.ry||u.rx||u.rz)&&(h.setFromEuler(this.e.set(u.rx||0,u.ry||0,u.rz||0)).invert(),o.applyQuaternion(h),c.applyQuaternion(h));let m=0,d=a,M=0,p=!0;for(let l=0;l<3;l++){let w=[u.w,u.h,u.d][l]/2,C=o.getComponent(l),E=c.getComponent(l);if(Math.abs(E)<1e-7){if(Math.abs(C)>w){p=!1;break}continue}let R=(-w-C)/E,b=(w-C)/E;if(R>b&&([R,b]=[b,R]),R>m&&(m=R,M=l),b<d&&(d=b),m>d){p=!1;break}}p&&m>.01&&m<a&&u.m!=11&&(a=m,r={b:u,t:m,ax:M,s:-Math.sign(c.getComponent(M)),p:o.clone().addScaledVector(c,m)})}}return r}cell(t){let e=t.b,n=[e.w,e.h,e.d],s=n.map(_=>Math.max(1,Math.round(_))),r=n.map((_,u)=>_/s[u]),a=[t.p.x,t.p.y,t.p.z];a[t.ax]-=t.s*.02;let o=a.map((_,u)=>Math.min(s[u]-1,Math.max(0,Math.floor((_+n[u]/2)/r[u])))),c=new $(...o.map((_,u)=>(_+.5)*r[u]-n[u]/2)),h=new je().setFromEuler(this.e.set(e.rx||0,e.ry||0,e.rz||0)),f=new $().setComponent(t.ax,t.s).applyQuaternion(h);return{n:s,sz:r,ix:o,lc:c,q:h,nr:f,c:c.clone().applyQuaternion(h).add(this.v.set(e.x,e.y,e.z)).clone()}}dig(t){let e=t.b,n=this.cell(t);this.del(e);let s={c:n.c,col:e.c,m:e.m,sz:n.sz,g:e.g};if(n.n[0]*n.n[1]*n.n[2]==1){if(Math.max(e.w,e.h,e.d)<.7){let o=[];for(let c of this.near(e.x,e.z))Math.max(c.h,c.d)<.7&&Math.abs(c.x-e.x)<.8&&Math.abs(c.y-e.y)<.7&&Math.abs(c.z-e.z)<.8&&o.push(c);o.forEach(c=>this.del(c))}return s}let r=Math.min(...n.n)>=4&&e.m!=Xt.dirt&&e.m!=Xt.stone,a=new $;for(let o=0;o<n.n[0];o++)for(let c=0;c<n.n[1];c++)for(let h=0;h<n.n[2];h++){if(o==n.ix[0]&&c==n.ix[1]&&h==n.ix[2]||r&&o>0&&c>0&&h>0&&o<n.n[0]-1&&c<n.n[1]-1&&h<n.n[2]-1)continue;a.set((o+.5)*n.sz[0]-e.w/2,(c+.5)*n.sz[1]-e.h/2,(h+.5)*n.sz[2]-e.d/2).applyQuaternion(n.q);let f={x:e.x+a.x,y:e.y+a.y,z:e.z+a.z,w:n.sz[0],h:n.sz[1],d:n.sz[2],c:e.c,ry:e.ry,rx:e.rx,rz:e.rz,m:e.m,g:e.g};e.m==Xt.stone&&Math.random()<.13&&(f.m=Xt.gem,f.c=["#2F5BEA","#FFD21F","#FF4B3A","#19C25F","#FF8DEA","#7CCBEE"][Math.random()*6|0]),this.add(f)}return s}};var Hc=7,yn=()=>(Hc=Hc*16807%2147483647,Hc/2147483647),be=(i,t)=>i+(t-i)*yn(),Re=i=>i[yn()*i.length|0],Ht=i=>Math.sin(i*.026)*6*Math.min(1,Math.max(0,(-i-4)/30))*Math.min(1,Math.max(0,(i+262)/30)),Ne=i=>i>-240?0:i<-263?9:Math.floor((-240-i)/1.15+1)*.45;var Qu=new Fe(1,1,1);function td(i,t){let s=[],r=0,a=new le,o=new je,c=new un(0,0,0,"YXZ"),h=new $,f=new $,_=(y,L,F,B,k,X,J,V,v=0,x=0,I=0)=>{s.push({x:L,y:F+X/2,z:B,w:k,h:X,d:J,c:V,ry:v,rx:x,rz:I,m:y?0:r,g:y})},u=(y,L,F,B,k,X,J,V,v,x)=>_(0,y,L,F,B,k,X,J,V,v,x),m=(y,L,F,B,k,X,J,V,v,x)=>_(1,y,L,F,B,k,X,J,V,v,x),d=(y,L,F,...B)=>u(y+Ht(F),L+Ne(F),F,...B),M=(y,L,F,...B)=>m(y+Ht(F),L+Ne(F),F,...B),p=[],l=[],w=[],C=[],E=[],R=[],b=new Tr,g=y=>{let L=b.load("img/"+y);return L.colorSpace=tn,L.anisotropy=8,L},A=t.hi||4,N=(y,L,F)=>{let B=Math.min(A,2048/Math.max(y,L)),k=document.createElement("canvas");k.width=Math.round(y*B),k.height=Math.round(L*B);let X=k.getContext("2d");X.scale(k.width/y,k.height/L),F(X,y,L);let J=new yi(k);return J.colorSpace=tn,J.anisotropy=8,J.userData={x:X,fn:F},J},D=(y,L,F,B,k,X,J=0,V=1,v=i)=>{let x=new pe(new Bn(k,X),new Pn({map:y,color:new Ut(V,V,V)}));return x.position.set(L,F,B),x.rotation.order="YXZ",x.rotation.y=J,v.add(x),w.push(x),x},q=(y,L,F)=>{let B=y.material.map,k=()=>{let X=B.image;if(!X||!X.width)return;let J=X.width/X.height;J>L?(B.repeat.set(L/J,1),B.offset.set((1-L/J)/2,0)):(B.repeat.set(1,J/L),B.offset.set(0,F?1-J/L:(1-J/L)/2))};if(B.image&&B.image.width)k();else{let X=setInterval(()=>{B.image&&B.image.width&&(k(),clearInterval(X))},200)}},Z=(y,L,F,B,k,X,J,V=P.ink,v=1.02,x=0)=>{let I=Math.cos(x)*.28;u(L-Math.sin(J)*I,F-Math.sin(x)*.28-X/2-.3,B-Math.cos(J)*I,k+.6,X+.6,.4,V,J,-x);let tt=D(g(y),L,F,B,k,X,J,v);return tt.rotation.x=-x,q(tt,k/X,!0),tt},G=(y,L,F,B,k,X,J,V={})=>{let v=Math.round(k*24),x=Math.round(X*24);return u(L-Math.sin(J)*.2,F-X/2-.15,B-Math.cos(J)*.2,k+.3,X+.3,.3,V.fr||P.ink,J),D(N(v,x,I=>{I.fillStyle=V.bg||P.ink,I.fillRect(0,0,v,x),I.fillStyle=V.fg||"#fff",I.textAlign="center",I.textBaseline="middle";let tt=V.v?[...y]:y.split(`
`),W=V.font||"DotGothic16",st=V.px||Math.min(x/(tt.length*1.25),V.v?v*.8:999);if(I.font=`${V.st||""} ${st}px '${W}'`,!V.v)for(;st>8&&Math.max(...tt.map(ut=>I.measureText(ut).width))>v*.9;)st--,I.font=`${V.st||""} ${st}px '${W}'`;tt.forEach((ut,K)=>I.fillText(ut,v/2,x/2+(K-(tt.length-1)/2)*st*1.16+1))}),L,F,B,k,X,J,V.k||1)},Y=(y,L,F,B,k,X,J,V,v,x)=>{let I=document.createElement("canvas"),tt=I.getContext("2d",{willReadFrequently:!0});tt.font=L.replace("PX",F);let W=Math.ceil(tt.measureText(y).width)+8;I.width=W,I.height=F*1.6|0,tt.font=L.replace("PX",F),tt.textBaseline="alphabetic",tt.fillText(y,4,F*1.15);let st=tt.getImageData(0,0,W,I.height).data,ut=0;for(let K=0;K<I.height;K++)for(let it=0;it<W;)if(st[(K*W+it)*4+3]>110){let gt=it;for(;gt<W&&st[(K*W+gt)*4+3]>110;)gt++;let bt=gt-it;(x?m:u)(B+(it+bt/2-W/2)*J,k+(F*1.15-K)*J,X,bt*J,J,V,typeof v=="function"?v((it+bt/2)/W):v),it=gt,ut++}else it++;return W*J},j=["#789A48","#6F9142","#82A352"],lt=["#96714C","#8D6844","#9E7A55"],nt=["#8B8E95","#81848C","#969aa1"],dt=(y,L)=>{let F=(V,v)=>{let x=Math.sin(V*127.1+v*311.7)*43758.5;return x-Math.floor(x)},B=Math.floor(y),k=Math.floor(L),X=y-B,J=L-k;return(F(B,k)*(1-X)+F(B+1,k)*X)*(1-J)+(F(B,k+1)*(1-X)+F(B+1,k+1)*X)*J},rt=(y,L)=>{let F=Math.abs(y);return L<-77||F<9.5||L<-22&&L>-44||y<0&&L<0&&L>-15||F<13&&L>-8&&L<2?0:Math.floor(dt(y*.13+9,L*.11+40)*2.9)},ft=[];for(let y=24;y>-298;y-=2){let L=y>-168?20+Math.sin(y*.13)*2.5+yn()*2:y>-238?23:y>-264?13+yn()*2:17+Math.sin(y*.3)*2+yn()*2,F=Ht(y-1),B=Ne(y-1),k=y>10?(24-y)*1.2+8:y<-284?(y+298)*1.2+4:99,X=Math.min(L,k),J=y<=-36&&y>-42||y<=-160&&y>-166;for(let V=-24;V<24;V+=2){let v=Math.abs(V+1);if(v>X)continue;let x=v<(y<-43&&y>-79?5:y>-168?3.2:y>-238?6.2:4),I,tt=J?0:rt(V+1,y-1),W=0;y>-78?x?(I=Re(["#D9C9A3","#D2C199","#DFD0AD"]),r=Xt.sand):(I=Re(j),r=Xt.grass,W=1):y>-104?(I=y/2+V/2&1?"#3E68EE":"#2F5BEA",r=Xt.tile):y>-134?(I=Re(x?["#CDBF9F","#C6B796"]:["#B9AE98","#B0A58F"]),r=x?Xt.road:Xt.sand):y>-152?(I=x?"#BDB4A2":Re(["#8F969F","#878E98"]),r=Xt.road):y>-168?(I=x?"#CFC4AE":Re(["#A997C6","#A08DBE"]),r=Xt.tile):y>-238?(I=v<6.2?Re(["#3A3C46","#35373F","#40424D"]):Re(["#565966","#50535F"]),r=Xt.road):y>-264?(I=x?y/2&1?"#EFEBDF":"#DDD7C8":Re(["#4C6B8F","#55769B"]),r=Xt.tile):x?(I=Re(["#D8C59A","#D1BD90"]),r=Xt.sand):(I=Re(j),r=Xt.grass,W=1);let st=V+1+F,ut=y-1,K=B+tt;if(J){if(W=0,r=Xt.water,u(st,B-1.2,ut,2,1,2,"#2F86B8"),v>X-2){let bt=Math.sign(V+1);u(st+bt*1.2,B-24,ut,.5,23.8,1.9,"#4FA3CF")}K=B-1.2,r=Xt.sand,I="#C9B78C"}u(st,K-1,ut,2,1,2,I),r=Xt.dirt,u(st,K-3,ut,2,2,2,Re(lt)),r=Xt.stone;let it=X-v,gt=Math.max(1,Math.min(9,Math.round(it*.55+be(0,3))));if(u(st,K-3-gt,ut,2,gt,2,Re(nt)),yn()<.35&&u(st,K-5-gt,ut,1,2,1,Re(nt)),W){for(let bt=0;bt<3;bt++)yn()<.62&&ft.push([st+be(-.85,.85),K,ut+be(-.85,.85),be(.55,1.05)]);v>8&&yn()<.075&&Mt(st,K,ut)}}J&&(r=Xt.plank,u(F,B,y-1,8.4,.25,1.9,"#B07A45"),[-4.2,4.2].forEach(V=>{u(V+F,B,y-1,.3,1.3,.3,"#7C5232"),u(V+F,B+1.1,y-1,.25,.25,2,"#7C5232")}))}function Mt(y,L,F){r=0;for(let B=0;B<3;B++){let k=y+be(-.8,.8),X=F+be(-.8,.8);u(k,L,X,.07,.5,.07,"#4F8A34"),u(k,L+.46,X,.26,.2,.26,Re(["#D8402F","#F0C21A","#EE86C8","#F4F2EA"]))}}let Tt=[["#56813B","#628E45","#4C7534"],["#426B39","#4D7843","#3B6133"]],re=["#F0A3C4","#F6B7D2","#E890B6"],ht=(y,L,F=1,B)=>{let k=Math.round(y+Ht(L))+.5,X=Ne(L)+rt(y,L);L=Math.round(L)+.5;let J=B?re:Re([Tt[0],Tt[1],Tt[0],re]),V=Math.round(3+F*1.6);r=Xt.log,u(k,X,L,1,V,1,"#7A5234"),r=Xt.leaf;let v=F>1.25?3:2;for(let x=0;x<v+2;x++){let I=x==0||x<v?v:v+1-x;for(let tt=-I;tt<=I;tt++)for(let W=-I;W<=I;W++)!tt&&!W&&x<2||Math.abs(tt)==I&&Math.abs(W)==I&&(I<2||yn()<.75)||v==3&&Math.hypot(tt,W)>3.3||I>1&&Math.abs(tt)<I&&Math.abs(W)<I&&x>0&&x<v-1||u(k+tt,X+V-1+x-(v>2?1:0),L+W,1,1,1,Re(J))}},Ct=(y,L,F=1)=>{let B=Math.round(y+Ht(L))+.5,k=Ne(L)+rt(y,L);L=Math.round(L)+.5;let X=["#3F6B49","#375F40","#487552"];r=Xt.log,u(B,k,L,1,3,1,"#5E4029"),r=Xt.leaf;let J=Math.round(6*F);for(let V=0;V<J;V++){let v=V==J-1?0:Math.max(0,Math.round((J-V)*.42)-(V&1));for(let x=-v;x<=v;x++)for(let I=-v;I<=v;I++)Math.abs(x)+Math.abs(I)<=v+(v>1?1:0)&&(V>2||x||I)&&u(B+x,k+2+V,L+I,1,1,1,Re(X))}};[[-12,14],[13,12],[-16,6],[16,2],[-15,-2],[14.5,-8],[-16,-13],[14,-20],[-13,-31],[-14,-47],[14,-51],[-15,-60],[15,-64],[-13,-72],[13,-74],[-17,20],[8,19]].forEach(([y,L],F)=>F%3==2?Ct(y,L,1.25):ht(y,L,be(1,1.4))),[[-14,-52],[14,-57],[-14,-66],[18,-57],[-19,-56]].forEach(([y,L])=>Ct(y,L,1));let Rt=(y,L,F="#FFE9A8")=>{r=Xt.metal,d(y,0,L,.8,.4,.8,P.ink),d(y,.4,L,.26,3.5,.26,P.ink),d(y,3.8,L,.9,.18,.9,P.ink),M(y,3.95,L,.62,.7,.62,F),d(y,4.65,L,.9,.18,.9,P.ink),r=0};for(let y=14;y>-162;y-=13)y<-34&&y>-106||(Rt(-6.3,y),Rt(6.3,y-6));let kt=(y,L,F)=>{r=Xt.plank;for(let B=L;B>F;B-=1.6)d(y,0,B,.3,1.1,.3,"#fff"),d(y,.65,B-.8,.18,.22,1.6,"#fff")};kt(-9.6,-46,-76),kt(9.6,-46,-76),r=0;let _t=(y,L,F)=>{r=Xt.metal,d(y,0,L,1,1.1,1,F),d(y,.35,L,1.06,.2,1.06,P.ink)};[[-44,-6,-20,5],[46,-9,-62,6],[-48,2,-104,6],[50,-2,-140,5],[-46,4,-262,6],[44,8,-282,5]].forEach(([y,L,F,B])=>{for(let k=-B;k<=B;k+=2)for(let X=-B;X<=B;X+=2){let J=Math.hypot(k,X);if(J>B)continue;r=Xt.grass,u(y+k,L,F+X,2,1,2,Re(j));let V=(B-J)*1.1+1;r=J>B*.5?Xt.dirt:Xt.stone,u(y+k,L-V,F+X,2,V,2,Re(r==Xt.dirt?lt:nt))}r=Xt.log,u(y,L+1,F,1,3,1,"#7A5234"),r=Xt.leaf,u(y,L+3,F,4,2,4,"#4F8A34"),u(y,L+5,F,2,1,2,"#5A9A3C")}),r=0;let Ot=new He;i.add(Ot);{let y=new Fe(1,1,1),L=new ze({color:"#fff",emissive:"#fff",emissiveIntensity:.18}),F=new oi(y,L,260),B=0;for(let k=0;k<44&&B<255;k++){let X=k%3?be(13,32):be(-24,-14),J=be(30,-320),V=Re([-1,1])*be(26,95);X>0&&V>0&&(V=-V-10);let v=be(1,2.4);[[0,0,0,7,1.6,4],[1,1.2,0,4.4,1.6,3],[-1.6,.8,.5,2.6,1.4,2.6],[3,.3,-.6,3,1.2,2.4]].forEach(x=>{a.compose(h.set(V+x[0]*v,X+x[1]*v,J+x[2]*v),o.identity(),f.set(x[3]*v,x[4]*v,x[5]*v)),F.setMatrixAt(B++,a)})}F.count=B,F.frustumCulled=!1,Ot.add(F),Ot.userData.mat=L}Y("AI mania","italic 500 PXpx 'EB Garamond'",56,Ht(-18),8.9,-18,.066,.6,P.ink),[-9.4,9.4].forEach(y=>{r=Xt.brick,d(y,0,-18,1.5,9.2,1.5,"#F2EEE2"),r=0,d(y,9.2,-18,2,.5,2,P.ink),d(y,0,-18,2,.6,2,P.ink),[P.b,P.y,P.r,P.g,P.p].forEach((L,F)=>d(y,1.6+F*1.4,-18,1.56,.45,1.56,L))}),d(0,8.7,-18,19.4,.55,1,"#F6F3EA"),[P.b,P.y,P.r,P.g,P.p].forEach((y,L)=>d(-7.76+L*3.88,8.35,-18,3.88,.4,1.05,y));{let F=-9.6+Ht(-7),B=.5,k=(tt,W,st)=>[F+tt*Math.cos(B)+st*Math.sin(B),W,-7-tt*Math.sin(B)+st*Math.cos(B)],X=(tt,W,st,ut,K,it,gt)=>{let bt=k(tt,W,st);u(bt[0],bt[1],bt[2],ut,K,it,gt,B)};X(0,0,0,6.6,.7,5.2,"#CFC8B8"),X(0,.7,0,6.2,7.2,5,"#E7E2D5"),X(0,7.9,-.2,5.6,.35,4.4,"#DAD3C3"),X(0,3,2.45,5.2,4.2,.25,"#CFC8B8"),X(0,3.25,2.5,4.7,3.7,.25,P.ink),X(1.3,1.55,2.5,2.4,.28,.2,P.ink),[P.b,P.y,P.r,P.g,P.p].forEach((tt,W)=>X(-2.3+W*.22,1.4,2.52,.22,.5,.15,tt));let J=N(120,92,()=>{}),V=k(0,5.1,2.66),v=D(J,V[0],V[1],V[2],4.4,3.4,B,1.05),x=J.userData.x,I=0;C.push((tt,W,st)=>{st(-7,60)&&(I+=W,!(I<.25)&&(I=0,x.fillStyle="#fff",x.fillRect(0,0,120,92),x.fillStyle=P.ink,x.font="14px 'DotGothic16'",x.textAlign="center",x.strokeStyle=P.ink,x.lineWidth=.5,[["hello, mania.",30],["\u4ECA\u65E5\u306EAI\u306F",52],["\u4F55\u3092\u3059\u308B\uFF1F",68]].forEach(ut=>{x.fillText(ut[0],60,ut[1]),x.strokeText(ut[0],60,ut[1])}),tt%1<.5&&x.fillRect(56,75,8,9),J.needsUpdate=!0))}),l.push([F,-7,4])}G("MANIA WORLD",Ht(-2)+9.8,3.2,-3,5.4,1.5,-.45,{bg:P.y,fg:P.ink}),d(8.3,0,-2.6,.3,2.6,.3,P.ink),d(11.2,0,-3.6,.3,2.6,.3,P.ink),_t(7,8,P.r),_t(8.2,8.6,P.y),_t(-7,9,P.b),r=0;{u(Ht(-31)+12.6,0,-32,.8,9.6,.8,P.ink),u(Ht(-31)-0+20.6,0,-31-2.6,.8,9.6,.8,P.ink);let L=N(320,200,(B,k,X)=>{B.fillStyle="#1D1D1F",B.fillRect(0,0,k,X),B.strokeStyle="#2c2c30";for(let V=0;V<k;V+=16)B.beginPath(),B.moveTo(V,0),B.lineTo(V,X),B.stroke();for(let V=0;V<X;V+=16)B.beginPath(),B.moveTo(0,V),B.lineTo(k,V),B.stroke();B.fillStyle="#fff",B.font="italic 50px 'EB Garamond'",B.fillText("Here\u2019s to",18,58),B.fillText("the manias.",18,104);let J=[P.b,P.y,P.r,P.g,P.p];for(let V=0;V<64;V++)B.fillStyle="#8a8a8a",V%2==0&&B.fillRect(V*5,150-V*.12,3,3),B.fillStyle=J[Math.min(4,V/13|0)],B.fillRect(V*5,Math.max(8,182-Math.pow(V/10,2.55)*1.35),5,4)}),F=Ht(-31)+16.6;u(F-.08,2.9,-31-1.95,10.9,7,.5,P.ink,-.2),D(L,F,6.4,-31-1.6,10.3,6.4,-.2,1.05);for(let B=0;B<3;B++)for(let k=0;k<4;k++)d(10+k*1.8,0,-22-B*2,1.2,.6,.7,Re([P.r,P.b,P.y]));l.push([F,-32,6])}let ge=[];Js.forEach((y,L)=>{let F=-45.2-L*3.5,B=L%2?1:-1,k=Ht(F)+B*6.9,X=-B*.46,J=new He;J.position.set(k,2.55,F),J.rotation.order="YXZ",J.rotation.y=X,J.rotation.x=-.24;let V=tt=>N(180,200,(W,st,ut)=>{W.fillStyle=tt?"#14151B":"#F8F4EA",W.fillRect(0,0,st,ut);let K=[P.b,P.y,P.r,P.g,P.p][L%5];if(W.fillStyle=K,W.fillRect(0,0,st,16),W.fillStyle=tt?"#7CCBEE":P.ink,W.font="20px 'DotGothic16'",W.fillText("No."+(L+1),12,46),W.fillStyle=tt?K:"#5A5A5A",W.fillText(y[0],st-12-W.measureText(y[0]).width,46),tt){W.fillStyle="#C3E88D",W.font="16px 'DotGothic16'";let it=y[2],gt=102;for(let bt=0;bt<it.length;bt+=8)W.fillText(it.slice(bt,bt+8),11,gt),gt+=22;W.fillStyle="#19C25F",W.fillText("\u25CF running",11,186)}else{W.fillStyle=P.ink;let it=44,gt=y[1].split(`
`);for(W.font=`italic 500 ${it}px 'EB Garamond'`;Math.max(...gt.map(bt=>W.measureText(bt).width))>st-22;)it--,W.font=`italic 500 ${it}px 'EB Garamond'`;W.strokeStyle=P.ink,W.lineWidth=.7,gt.forEach((bt,U)=>{W.fillText(bt,11,118+U*42),W.strokeText(bt,11,118+U*42)})}}),v=new pe(new Fe(3.8,4.2,.3),new ze({color:P.ink}));v.castShadow=!0,J.add(v);let x=new pe(new Bn(3.6,4),new Pn({map:V(0)}));x.position.z=.16;let I=new pe(new Bn(3.6,4),new Pn({map:V(1)}));I.position.z=-.16,I.rotation.y=Math.PI,J.add(x,I),i.add(J),u(k,0,F,1.4,.45,1.4,P.ink),ge.push({g:J,z:F,ry:X,on:!1,t:0,x:k}),l.push([k,F,1.5])});let Nt={};{let L=Ht(-95)-9;r=Xt.metal;let F=new He;F.position.set(L-0,0,-95),i.add(F),u(L,0,-95,11,.6,9,P.ink),u(L,.6,-95,10,.4,8,"#fff"),u(L,1,-95,7.4,6,6,P.r),u(L,7,-95,8,.5,6.6,P.ink),[-3.7,3.7].forEach(V=>[-3,3].forEach(v=>u(L+V,7.5,-95+v,.35,6,.35,P.ink))),u(L,13.5,-95,8,.5,6.6,P.ink),u(L,14,-95,6.4,1,5.2,P.r),u(L,15,-95,2.2,1.2,2.2,P.y),u(L,7.5,-98,7.2,6,.15,"#CFE0FF"),u(L+1.9,1.7,-95+3.05,2.6,2.3,.3,P.ink),u(L+1.9,1.4,-95+3.6,3,.3,1.4,P.ink),G("AI MANIA \xA50",L-1.6,6.05,-95+3.2,3.3,.8,0,{bg:P.y,fg:P.ink}),G("\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",L,10.6+4,-95+3.6,6,1.1,0,{bg:P.ink,fg:P.y});let B=new He;B.position.set(L-1.6,3.7,-95+3.25);let k=new pe(new zs(1.35,1.35,.4,8),new ze({color:"#fff"}));k.rotation.x=Math.PI/2;let X=new pe(new Fe(.55,2.3,.5),new ze({color:P.ink}));X.position.z=.4,B.add(k,X),i.add(B),Nt.knob=B;let J=V=>{let v=new Sr(.85,1),x=v.attributes.position.count,I=new Float32Array(x*3),tt=new Ut(V),W=new Ut("#fff");for(let st=0;st<x;st+=3){let K=(v.attributes.position.getY(st)+v.attributes.position.getY(st+1)+v.attributes.position.getY(st+2))/3>0?tt:W;for(let it=0;it<3;it++)I[(st+it)*3]=K.r,I[(st+it)*3+1]=K.g,I[(st+it)*3+2]=K.b}return v.setAttribute("color",new en(I,3)),new pe(v,new ks({vertexColors:!0,flatShading:!0,roughness:.22}))};Nt.balls=[];for(let V=0;V<34;V++){let v=J([P.b,P.y,P.r,P.g,P.p,P.sky][V%6]);v.position.set(L+be(-2.8,2.8),8.4+Math.floor(V/9)*1.25+be(0,.3),-95+be(-2,2.2)),v.rotation.set(be(0,6),be(0,6),0),v.userData.p=v.position.clone(),v.castShadow=!0,i.add(v),Nt.balls.push(v)}Nt.drop=J(P.y),Nt.drop.visible=!1,i.add(Nt.drop),Nt.pos=new $(L,0,-95),Nt.cg=J,l.push([L,-95,5.6]),[[15,-82],[16.5,-90],[15.5,-98],[-17,-81]].forEach(([V,v],x)=>{let I=V+Ht(v);u(I,0,v,3.4,.5,3.4,P.ink),u(I,.5,v,2.8,3,2.8,[P.y,P.p,P.g,P.sky][x]),u(I,3.5,v,3.2,.3,3.2,P.ink),u(I,3.8,v,2.6,2.4,2.6,"#CFE0FF"),u(I,6.2,v,3.2,.4,3.2,P.ink),G("\u30AC\u30C1\u30E3",I,1.9,v+1.6,2.2,.9,0,{bg:P.ink,fg:"#fff"})});for(let V=0;V<10;V++)M(-10.6,.02,-79-V*2.5,.5,.1,.5,P.y),M(10.6,.02,-79-V*2.5,.5,.1,.5,P.y)}let ae=(y,L,F,B,k,X=0,J="#FFE3A0")=>m(y,L,F,B,k,.12,J,X);Xr.forEach((y,L)=>{r=Xt.metal;let F=[-114,-121,-128][L],B=[-1,1,-1][L],k=B*13,X=k+Ht(F),J=B*-0,V={0:"#2448BD",1:"#E0B400",2:"#D63A2B"}[L];u(X,0,F,10.4,.5,7.4,P.ink),r=Xt.brick,u(X,.5,F,9.6,6,6.6,"#F2EEE2"),r=Xt.metal,u(X,.5,F,9.7,.6,6.7,y.c);for(let x=0;x<4;x++)u(X-3.6+x*2.4,6.5,F,2.4,1,6.6,V),u(X-3+x*2.4,7.5,F,1.2,.8,6.6,y.c);[-3.2,-1.1].forEach(x=>ae(X+x*1+(B<0?-.4:.4),2.6,F+3.36,1.5,1.7)),[-1.8,.6].forEach(x=>ae(X-B*4.86,2.6,F+x,1.5,1.7,Math.PI/2)),u(X+B*3.2,6.5,F-1.6,1.5,6.4,1.5,y.c),u(X+B*3.2,11.4,F-1.6,1.6,.7,1.6,"#fff"),u(X+B*3.2,12.9,F-1.6,1.8,.4,1.8,P.ink),G(y.ja,X-B*1,5.35,F+3.6,4.6,1.9,0,{bg:y.c,fg:L==1?P.ink:"#fff",font:"Shippori Mincho",st:"700"}),G(y.en,X-B*1,9.6,F+.4,5.2,1.5,0,{bg:P.ink,fg:"#fff",font:"EB Garamond",st:"italic"}),u(X-B*1,7.6,F+.2,.3,1.4,.3,P.ink);let v=X-B*7.2;u(v,0,F,1.8,.8,6.4,P.ink),u(v,.8,F,1.5,.12,6.4,"#5a5a62");for(let x=0;x<3;x++){let I=new pe(Qu,new ze({color:[y.c,"#fff",P.ink][x]}));I.scale.setScalar(0),I.castShadow=!0,i.add(I),C.push((tt,W,st)=>{if(!st(F,60))return;let ut=(tt*.9+x*2.1)%6.3;I.position.set(v,1.4,F-3.1+ut),I.scale.setScalar(ut<.4?ut/.4*.9:ut>5.9?(6.3-ut)/.4*.9:.9)})}we(X+B*3.2,13.4,F-1.6),l.push([X,F,6])});function we(y,L,F){let B=[];for(let k=0;k<5;k++){let X=new pe(Qu,new ze({color:"#fff",emissive:"#fff",emissiveIntensity:.15}));X.visible=!1,i.add(X),B.push(X)}C.push((k,X,J)=>{let V=J(F,75);B.forEach((v,x)=>{if(v.visible=V,!V)return;let I=(k*.22+x/5)%1;v.position.set(y+Math.sin(I*5+x)*.7+I*2,L+I*6,F),v.scale.setScalar(.5+I*2*(1-I*.55)),v.rotation.y=I*3})})}G("CREATE \u25B6 AUTOMATE \u25B6 GROW",Ht(-106),8.4,-106.5,12,1.2,0,{bg:P.ink,fg:P.y}),d(-7,0,-106.6,.6,9.4,.6,P.ink),d(7,0,-106.6,.6,9.4,.6,P.ink),d(0,9,-106.6,14.6,.4,.6,P.ink),r=Xt.metal;{let L=Ht(-144)+12.6;u(L,0,-144,9,.5,7,P.ink),u(L,.5,-144,8.2,7.4,6.2,"#23242C"),u(L,7.9,-144,8.8,.5,6.8,P.ink),u(L,8.4,-144,3,1.4,3,"#3a3c48"),u(L,9.8,-144,.3,4.6,.3,P.ink),m(L,14.2,-144,.8,.8,.8,P.r),[1.4,2.6].forEach((V,v)=>u(L,10.6+v*1.4,-144,V==1.4?3:2,.2,.2,P.ink));let F=N(210,150,()=>{});D(F,L-.4,4.7,-144+3.2,6.6,4.7,-0,1.15);let B=F.userData.x,k=0,X=1;C.push((V,v,x)=>{X+=v,!(!x(-144,60)||X<.9)&&(X=0,k=(k+1)%(qr.length+3),B.fillStyle="#0A0C11",B.fillRect(0,0,210,150),B.fillStyle="#E7E2D5",B.fillRect(0,0,210,16),B.fillStyle=P.ink,B.font="13px 'DotGothic16'",B.textAlign="left",B.fillText("mania_daily.log",8,13),qr.slice(Math.max(0,k-7),k).forEach((I,tt)=>{let W=34+tt*16;B.fillStyle="#7CCBEE",B.fillText(I[0],6,W),B.fillStyle="#fff",B.fillText(I[1].slice(0,11),44,W),B.fillStyle=I[2]=="\u8981\u78BA\u8A8D"?P.y:P.g,B.fillText(I[2],166,W)}),F.needsUpdate=!0)});for(let V=0;V<3;V++)for(let v=0;v<5;v++)m(L-4.2,1.4+v*1.2,-146+V*2,.14,.5,.9,Re([P.g,P.sky,P.y,P.p]));G("\u25CF running",L-.4,8.6,-141,4,1,0,{bg:P.g,fg:"#fff"}),l.push([L,-144,5.6]);let J=Ht(-144)-13;for(let V=0;V<4;V++){u(J+be(-1,1),0,-139-V*3.4,3,3.6+V%2,2.2,"#2C2E38");for(let v=0;v<5;v++)for(let x=0;x<3;x++)m(J-.9+x*.9,.7+v*.65,-139-V*3.4+1.14,.5,.24,.1,Re([P.g,P.sky,P.y,P.r]))}l.push([J,-144,4.4])}r=Xt.tile;{let L=Ht(-157.5)-13;u(L,0,-157.5,11,.35,8,"#fff"),u(L,.35,-157.5,10.6,.1,7.6,P.b),u(L,.4,-157.5-3.6,10.6,7,.5,"#F6F3EA"),u(L-5.1,.4,-157.5,.5,7,7.6,"#F6F3EA"),u(L,7.4,-157.5,10.8,.9,7.8,P.b),u(L+5,.4,-157.5+3.4,.6,7,.6,P.ink),Z("booth-3d.jpg",L+.6,4.1,-157.5-3.2,7.2,4.4,0,P.ink),G("Booth, in 3D.",L,7.86,-157.5+4.05,7,.86,0,{bg:P.b,fg:"#fff",font:"EB Garamond",st:"italic",fr:P.b}),u(L+2,.4,-157.5+1.6,3,1.6,1.2,"#fff"),u(L+2,2,-157.5+1.6,3.2,.2,1.4,P.ink),u(L-2.4,.4,-157.5+1.2,1.2,1,1.2,P.y),[-3,0,3].forEach(F=>m(L+F,7.2,-157.5+3.4,.7,.25,.7,"#fff")),l.push([L,-157.5,6.2])}r=0;let Kt=["#4B4A72","#3F4B74","#54456F","#46506F","#5A4668","#40546C","#4E4C7C"],Le=(y,L,F,B,k,X,J)=>{r=yn()<.6?Xt.brick:Xt.metal,u(y,0,L,F,B,k,X),r=0,u(y,0,L,F+.4,.6,k+.4,P.ink),u(y,B,L,F+.3,.5,k+.3,P.ink);let v=Math.floor((F-1)/1.5),x=Math.floor((k-1)/1.5),I=Math.floor((B-4)/2),tt=["#FFDDA0","#FFD27A","#FFE3B4","#FFDDA0","#9FDDF5"];for(let st=0;st<I;st++){for(let ut=0;ut<v;ut++)yn()<.24&&m(y-(v-1)*.75+ut*1.5,4+st*2,L+k/2+.03,.85,1,.1,Re(tt));for(let ut=0;ut<x;ut++)yn()<.24&&m(y-J*(F/2+.03),4+st*2,L-(x-1)*.75+ut*1.5,.1,1,.85,Re(tt))}let W=yn();W<.35?(u(y+1,B+.5,L,2,1.4,2,"#6B5A3A"),u(y+1,B+1.9,L,2.3,.3,2.3,P.ink)):W<.7?(u(y-1,B+.5,L,.25,4,.25,P.ink),m(y-1,B+4.4,L,.4,.4,.4,P.r)):u(y,B+.5,L-1,2.4,1,1.6,"#5b5f70"),l.push([y,L,Math.max(F,k)/2+.3,1])};for(let y=0;y<8;y++)[-1,1].forEach(L=>{let F=-173-y*8.4-(L>0?3:0),B=be(7,8.6),k=be(8,12.5),X=Ht(F)+L*(8.2+B/2);Le(X,F,B,k,7.4,Kt[(y*2+(L>0?1:0))%Kt.length],L),Le(Ht(F)+L*(20+be(0,3)),F-3,be(6,9),be(13,24),7,Kt[(y*3+2)%Kt.length],L)});let ie=y=>Zn.find(L=>L.id===y),Ue=[],te=(y,L,F,B,k,X,J,V=.42)=>{let v=ie(y),x=Ht(F)+L*(6.9+k/2*.55),I=v.i?Z(v.i,x,B,F,k,X,-L*V,J,1.02,.38):null;return u(x+L*k*.42,B-X/2-.2,F-.9,.5,X*.5,.5,P.ink),Ue.push({id:y,x,y:B,z:F,m:I,h:X}),x};te("omron",-1,-171,8.2,8.6,5.2,"#fff"),te("grani",1,-175.5,8.8,8.6,5.2,P.p),te("odjaseiki",-1,-184,9.8,8,6,P.sky),te("ecolead",1,-189,8,7.6,5,P.g),te("jci",-1,-196.5,8.4,7.6,5.6,P.y);{let L=te("grani-ig",1,-202.5,8.6,7,7,P.p),F=N(180,180,X=>{X.fillStyle="#FFF4C9",X.fillRect(0,0,180,180);let J=[P.y,P.p,P.sky,P.g,P.r,P.b,"#fff",P.y,P.g];for(let V=0;V<9;V++)X.fillStyle=P.ink,X.fillRect(17+V%3*50,14+(V/3|0)*50,46,46),X.fillStyle=J[V],X.fillRect(20+V%3*50,17+(V/3|0)*50,40,40);X.fillStyle=P.ink,X.font="17px 'DotGothic16'",X.fillText("AUTO POST \u25CF",38,173)});u(L-0+Math.sin(.42)*.28,8.6-3.8,-202.5-.28,7.6,7.6,.4,P.p,-.42,-.38);let B=D(F,L,8.6,-202.5,7,7,-.42,1.02);B.rotation.x=-.38;let k=Ue.find(X=>X.id==="grani-ig");k.y=8.6,k.m=B}te("secret",-1,-209,8.6,7,5,"#888"),te("hayate",1,-215.5,9.4,8,5.4,P.b),te("sanpai",-1,-221.5,8.4,7.4,5.4,P.r);let Oe=(y,L,F,B)=>{let k=ie(y),X=L+Ht(F),J=Math.sign(L),V=-J*.5;u(X,0,F,2,1.5,1.9,B,V),u(X,1.5,F,2,.25,2.1,P.ink,V),u(X-Math.sin(V)*.4,1.75,F-Math.cos(V)*.4,2,2.4,1.1,B,V);let v=Z(k.i,X+Math.sin(V)*.2,3,F+Math.cos(V)*.2,1.6,1.3,V,P.ink,1.25);m(X-Math.sin(V)*.3,4.1,F-Math.cos(V)*.3,2.1,.6,1.3,P.y,V),Ue.push({id:y,x:X,y:2.6,z:F,m:v,h:3,small:1}),l.push([X,F,1.4])};Oe("jump",-5.2,-178.5,P.r),Oe("puzzle",5.2,-182,P.b),Oe("race",-5.2,-190.5,P.g),Oe("app",5.2,-195.5,P.p),Oe("movie",-5.2,-203,P.y),["salon","ramen","english","recruit","kicks","fes"].forEach((y,L)=>{let F=-207-L*5,B=L%2?-1:1,k=Ht(F)+B*5.4,X=-B*.7;u(k,0,F,.3,1.2,.3,P.ink,X);let J=Z(ie(y).i,k,2.8,F,2.9,3.6,X,"#fff",1.1,.42);Ue.push({id:y,x:k,y:2.8,z:F,m:J,h:3.4,small:1}),l.push([k,F,1.3])}),[["\u3064\u304F\u308B",-1,-179.5,15,"#1FA9E0"],["\u30B2\u30FC\u30E0",-1,-190.5,16,"#E23FA0"],["\u307E\u308F\u3059",1,-195.5,16,"#E3A900"],["LP",-1,-215.5,13,"#1FA9E0"],["AI",-1,-228,14,"#E3A900"]].forEach(([y,L,F,B,k])=>{let X=[...y].length,J=X*1.25+.5;G(y,Ht(F)+L*7.9,B*.78-J/2,F,1.35,J,0,{v:1,bg:k,fg:"#fff",k:1.7,fr:"#fff"})});for(let y=-171;y>-236;y-=8){let L=Ht(y);if([-1,1].forEach(F=>m(L+F*6.35,.02,y,.16,.08,6,F>0?P.p:P.sky)),Math.round(y+171)%24==0)for(let F=0;F<=16;F++){let B=F/16;m(L-7+B*14,10.8-Math.sin(B*Math.PI)*1.7,y-4,.32,.4,.32,["#FFD9A0","#FFD9A0","#FFE9C8"][F%3])}for(let F=0;F<2;F++)u(L,0,y-2-F*3,.3,.03,1.6,"#F6F3EA")}for(let y=0;y<6;y++)u(Ht(-169.5)-5+y*2,0,-169.5,1.1,.04,3,"#F6F3EA");{let L=Ht(-168.5);[-7.4,7.4].forEach(F=>{u(L+F,0,-168.5,1.1,11,1.1,P.ink),m(L+F,1,-168.5+.6,.4,9,.1,P.p)}),u(L,11,-168.5,16.4,3.4,1.2,P.ink),Y("All works.","italic 500 PXpx 'EB Garamond'",40,L,11,-168.5+.7,.081,.3,"#FFF1C4",1);for(let F=0;F<20;F++)m(L-7.8+F*.82,14.15,-168.5+.6,.3,.3,.2,F&1?P.y:P.r),m(L-7.8+F*.82,11.05,-168.5+.6,.3,.3,.2,F&1?P.r:P.y)}for(let y=0;y<12;y++){let L=Re([P.y,P.p,P.sky,P.r]),F=new He,B=new pe(new Fe(1.1,.6,2.6),new ze({color:L,emissive:L,emissiveIntensity:.35})),k=new pe(new Fe(.9,.2,.2),new Pn({color:new Ut(3,.5,.4)}));k.position.z=1.35;let X=new pe(new Fe(.9,.2,.2),new Pn({color:new Ut(2.4,2.3,1.8)}));X.position.z=-1.35,F.add(B,k,X),i.add(F);let J=yn()*70,V=be(5,11),v=y&1?1:-1,x=be(25,33),I=be(-5,5)+(y%3-1)*9;C.push(tt=>{let W=(tt*V+J)%72,st=v>0?-162-W:-234+W;F.position.set(Ht(st)+I,x+Math.sin(tt+y)*.4,st),F.rotation.y=v>0?0:Math.PI})}["\u96A0\u3055\u306A\u3044\u3002","\u5171\u6709\u3059\u308B\u3002","\u4F38\u3070\u3059\u3002"].forEach((y,L)=>{let F=[-243,-250.5,-258][L],B=[-1,1,-1][L],k=Ht(F)+B*7.6,X=Ne(F);r=Xt.stone,u(k,X-3,F,5.4,3.4,2.2,"#F6F3EA"),u(k,X+.4,F,5,.3,1.8,P.ink);let J=[P.b,P.y,P.r][L];u(k,X+.7,F-.1,.4,1,.4,P.ink),G(y,k,X+3.2,F+.2,5.6,2.6,-B*.3,{bg:"#fff",fg:P.ink,font:"Shippori Mincho",st:"700"}),u(k,X+4.65,F,5.7,.4,.6,J,-B*.3),l.push([k,F,2.6])});{let y=1,L=-8,F=[P.b,P.y,P.r,P.g,P.p];for(let B=0;B<70;B++){let k=-238-B*.42,X=B/70;y=Ne(k)+1.2+Math.pow(X,5)*46+X*2,m(Ht(k)+11+X*2.5,y,k,.8,.8+Math.pow(X,4)*4,.5,F[Math.min(4,B/14|0)])}}{let L=Ht(-279),F=Ne(-279),B=s.length,k=w.length;r=Xt.tile;for(let J=0;J<3;J++)u(L,F+J*.4,-279,12-J*2,.4,10-J*2,J&1?"#E7E2D5":"#F6F3EA");r=Xt.metal;let X=F+1.2;[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(J=>u(L+J[0],X,-279+J[1],.5,6,.5,P.r)),u(L,X,-279,4,.4,4,P.r),u(L,X+6,-279,4.4,1.1,4.4,P.r),u(L,X+7.1,-279,3.4,.6,3.4,P.r),u(L,X+7.7,-279,1.2,.5,1.2,P.y),u(L,X+.4,-279-1.6,3,5.6,.15,"#CFE0FF"),[-1.85,1.85].forEach(J=>[1.6,3.2,4.8].forEach(V=>u(L+J,X+V,-279,.2,.2,3.2,P.r))),G("TALK ABOUT AI",L,X+6.55,-279+2.35,3.8,.8,0,{bg:"#fff",fg:P.ink,fr:P.r}),u(L,X+.4,-279-.9,1.1,2.4,.9,P.ink),u(L,X+2.8,-279-.7,1.3,.5,1,P.y),m(L,X+5.7,-279,2.4,.3,2.4,"#FFF1C4"),[-5.4,5.4].forEach(J=>[3.6,-3.6].forEach(V=>{r=Xt.metal,u(L+J,F+.4,-279+V,.8,1,.8,P.ink),m(L+J,F+1.4,-279+V,.6,.8,.6,"#FFD98A")})),l.push([L,-279,3]);{for(let V=B;V<s.length;V++){let v=s[V];v.x=L+(v.x-L)*1.42,v.z=-279+(v.z- -279)*1.42,v.y=F+(v.y-F)*1.42,v.w*=1.42,v.h*=1.42,v.d*=1.42}for(let V=k;V<w.length;V++){let v=w[V];v.position.set(L+(v.position.x-L)*1.42,F+(v.position.y-F)*1.42,-279+(v.position.z- -279)*1.42),v.scale.setScalar(1.42)}}ht(-12,-273,1.3,["#FF9EC4","#FFB3D2"]),ht(12.5,-276,1.4,["#FF9EC4","#FFB3D2"]),ht(-13,-286,1.5,["#FF9EC4","#FFC4DC"]),ht(13,-287,1.2,["#FF9EC4","#FFB3D2"]),r=0,Y("Stay hungry,","italic 500 PXpx 'EB Garamond'",60,L,F+18.6,-295,.068,.6,P.ink),Y("Stay mania.","italic 500 PXpx 'EB Garamond'",60,L,F+14.9,-295,.068,.6,P.ink)}{let y=document.createElement("canvas");y.width=y.height=64;let L=y.getContext("2d"),F=L.createRadialGradient(32,32,2,32,32,31);F.addColorStop(0,"rgba(255,255,255,.55)"),F.addColorStop(1,"rgba(255,255,255,0)"),L.fillStyle=F,L.fillRect(0,0,64,64);let B=new yi(y),k=new Bs({map:B,transparent:!0,depthWrite:!1,opacity:.55});[-39,-163].forEach(X=>[-1,1].forEach(J=>{for(let V=0;V<13;V++){let v=new gr(k),x=Ht(X)+J*(22+be(-.5,2.5)),I=X+be(-3.6,3.6),tt=yn()*6,W=be(3.5,8),st=be(-25,-15);C.push(ut=>{let K=(ut*.12+tt)%1;v.position.set(x+J*K*4,st+K*5,I),v.scale.setScalar(W*(.6+K))}),i.add(v)}}))}{let y=new zs(.46,.46,.16,8);y.rotateX(Math.PI/2);let L=new ze({color:P.y,emissive:"#FFB000",emissiveIntensity:.55,flatShading:!0}),F=[],B=(k,X,J)=>{for(let V=0;V<X;V++){let v=k-V*2;F.push([J(V)+Ht(v),1.2,v])}};B(-6,3,()=>0),B(-20,5,k=>Math.sin(k)*2),B(-37,4,()=>0),B(-50,6,k=>(k&1?1:-1)*1.6),B(-66,4,()=>0),B(-82,3,k=>(k-1)*4),B(-108,6,k=>Math.sin(k*1.2)*3),B(-136,5,()=>0),B(-160,3,()=>0),B(-174,6,k=>Math.sin(k)*2.4),B(-192,6,()=>0),B(-210,8,k=>Math.sin(k*.9)*2.6),B(-242,8,()=>0),F.forEach((k,X)=>{k[1]+=Ne(k[2])+(X%7==3?1.7:0);let J=new pe(y,L);J.position.set(...k),J.castShadow=!0,i.add(J),E.push(J)})}let ve={night:{value:0},time:{value:0},cut:{value:new Vt(1e4,0)}},Ge=ju(ve),Ye=new Pn;Ye.onBeforeCompile=y=>{y.uniforms.uN=ve.night,y.uniforms.uT=ve.time,y.uniforms.uC=ve.cut,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);`+Vc.replace("hz_=instanceMatrix[3].z","hz_=instanceMatrix[3].z+3.")),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN,uT;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
float fl=vR>.93?step(.35,fract(uT*.7+vR*9.)):1.;diffuseColor.rgb*=mix(.92,1.35+vR*.75,uN)*mix(1.,mix(.25,1.,fl),uN);`)};let $e=new ol(i,[Ge,Ye]);$e.load(s);{let y=document.createElement("canvas");y.width=y.height=32;let L=y.getContext("2d");for(let I=0;I<15;I++){let tt=2+I*2,W=10+I*7%19;L.fillStyle=["#86AE55","#9CC168","#769D4A","#B0CF7C"][I%4];for(let st=0;st<W;st++)L.fillRect(tt+Math.round(Math.sin(I*2.1)*st*st*.012),31-st,st>W*.6?1:2,1)}let F=new yi(y);F.colorSpace=tn,F.magFilter=_e;let B=new Bn(1,1).translate(0,.5,0),k=B.clone().rotateY(Math.PI/2),X=kc([B,k]),J=X.attributes.normal;for(let I=0;I<J.count;I++)J.setXYZ(I,0,1,0);let V=new ze({map:F,alphaTest:.5,side:kn});V.onBeforeCompile=I=>{I.uniforms.uT=ve.time,I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 q_=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(uT*1.7+q_.x*.6+q_.z*.4),cos(uT*1.3+q_.x*.5))*.10*position.y;}`)};let v=new oi(X,V,ft.length);ft.forEach((I,tt)=>{a.compose(h.set(I[0],I[1],I[2]),o.setFromEuler(c.set(0,tt*1.3,0)),f.set(I[3],I[3]*.8,I[3])),v.setMatrixAt(tt,a)}),v.frustumCulled=!1,i.add(v);let x=new le().makeScale(0,0,0);$e.mow=(I,tt,W)=>{let st=0;ft.forEach((ut,K)=>{ut[3]&&Math.abs(ut[0]-I)<.55&&Math.abs(ut[2]-W)<.55&&Math.abs(ut[1]-tt)<.9&&(ut[3]=0,v.setMatrixAt(K,x),st++)}),st&&(v.instanceMatrix.needsUpdate=!0)}}return{pins:p,solids:l,boards:w,anim:C,coins:E,cards:ge,gacha:Nt,spots:Ue,clouds:Ot,shade:ve,yard:$e,count:s.length}}function Wc(i){let t=[],e=(m,d,M,p,l,w,C)=>{let E=new Fe(p,l,w);E.translate(m,d+l/2,M);let R=E.attributes.position.count,b=new Float32Array(R*3),g=new Ut(C);for(let A=0;A<R;A++)b[A*3]=g.r,b[A*3+1]=g.g,b[A*3+2]=g.b;E.setAttribute("color",new en(b,3)),E.deleteAttribute("uv"),t.push(E)},n=i.c,s="#1D1D1F",r=i.a||"#FF4B3A",a=.34;e(0,a,0,1.5,.98,1.1,n),e(0,a+.12,0,1.72,.74,1,n),e(0,a+.12,0,1.4,.74,1.26,n),e(0,a+.92,0,1.3,.14,.96,i.cap||s),i.pants&&e(0,a-.02,0,1.52,.3,1.12,i.pants);let o=.64;i.gl?([-.33,.33].forEach(m=>{e(m,a+.42,o,.46,.4,.06,s),e(m,a+.49,o+.03,.3,.26,.06,"#fff"),e(m+.02,a+.55,o+.06,.12,.14,.05,s)}),e(0,a+.58,o,.24,.08,.06,s),e(0,a+.24,o,.34,.09,.05,s)):([-.3,.3].forEach(m=>e(m,a+.44,o,.18,.34,.06,s)),e(0,a+.26,o,.34,.1,.06,s)),i.t==="cat"?[-.5,.5].forEach(m=>{e(m,a+.98,0,.34,.36,.3,s),e(m,a+1,.1,.18,.22,.14,"#FF8DEA")}):i.t==="horn"?[-.45,.45].forEach(m=>e(m,a+.98,0,.18,.44,.18,r)):(e(0,a+1.04,0,.14,.26,.14,s),e(0,a+1.28,0,.34,.24,.34,r));let c=new pe(kc(t),new ks({vertexColors:!0,roughness:.34,metalness:0}));c.castShadow=!0,c.receiveShadow=!0;let h=new He,f=new He;f.add(c),h.add(f);let _=[];[-.38,.38].forEach(m=>{let d=new pe(new Fe(.42,.34,.66),new ze({color:s}));d.position.set(m,.17,.06),d.castShadow=!0,h.add(d),_.push(d)});let u=[];return[-.98,.98].forEach(m=>{let d=new pe(new Fe(.24,.42,.3),new ze({color:n}));d.position.set(m,.78,0),d.castShadow=!0,f.add(d),u.push(d)}),h.userData={body:f,ft:_,ar:u},h}function Xc(i,t,e){let n=i.userData,s=Math.min(1,e),r=Math.sin(t*13);n.ft[0].position.set(-.38,.17+Math.max(0,r)*.22*s,.06+r*.3*s),n.ft[1].position.set(.38,.17+Math.max(0,-r)*.22*s,.06-r*.3*s),n.body.position.y=Math.abs(r)*.1*s+(1-s)*Math.sin(t*3)*.03,n.ar[0].rotation.x=-r*.9*s,n.ar[1].rotation.x=r*.9*s,n.body.rotation.z=r*.05*s}var V0="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",qc="float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",H0=`precision highp float;varying vec2 vUv;
uniform sampler2D tC,tD,tG;uniform mat4 iPV,PV;uniform vec3 cam,top,mid,bot,sunDir,sunCol,hero;uniform vec2 res;uniform float nr,fr,fogD,night,sunset,wet,time,codeR,codeOn,ink,th,gain,pale;
${qc}
float D(vec2 u){return texture2D(tD,u).x;}
float iz(float d){return (fr-d*(fr-nr))/(nr*fr);}
vec3 W(vec2 u,float d){vec4 p=iPV*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
float bayer(vec2 p){vec2 a=mod(floor(p),4.);float x=a.x,y=a.y;float m=mod(x+y*2.,4.)*4.+mod(x*3.+y,4.);return (m+.5)/16.;}
vec3 sky(vec3 r){float y=r.y;
 vec3 c=mix(bot,mid,smoothstep(-.01,.15,y));c=mix(c,top,smoothstep(.14,.62,y));c=mix(c,bot*.92,smoothstep(0.,-.5,y));
 float s=dot(normalize(r),sunDir);float R=mix(.9965,.984,sunset);if(sunDir.y<.17&&sunset<.02)R=.9905;
 float disk=step(R,s);if(sunset>.1){float yy=(r.y-sunDir.y)*60.;disk*=step(.0,sin(yy*3.)+.55+yy*.32*1.);}
 c=mix(c,mix(vec3(1.,.97,.8)*1.5,mix(vec3(1.,.25,.45),vec3(1.,.85,.25),smoothstep(-.1,.18,r.y-sunDir.y+.02))*1.5,sunset),disk*(1.-night));
 c+=sunCol*pow(max(s,0.),18.)*.35*(1.-night*.8);c+=sunCol*vec3(1.,.86,.66)*pow(max(dot(normalize(r.xz+1e-4),normalize(sunDir.xz+1e-4)),0.),2.)*exp(-abs(r.y)*3.2)*.26*(1.-night);
 vec3 md=normalize(vec3(-.34,.30,-.9));float m=dot(normalize(r),md);
 if(night>.05&&r.y>0.){vec2 g=floor(vec2(atan(r.x,-r.z)*90.,r.y*110.));float st=h2(g);float tw=.6+.4*sin(time*2.+st*90.);c+=step(.988,st)*tw*night*vec3(.9,.9,1.)*smoothstep(.02,.2,r.y);
  if(m>.9915){vec2 q=floor((r.xy/length(r)-md.xy)*90.);c=mix(c,vec3(1.,.93,.72)*(1.25-.22*step(.72,h2(floor(q/2.)))),night);}
  c+=vec3(.35,.3,.5)*pow(max(m,0.),60.)*.5*night;}
 return c;}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
vec3 cloudLit(){return mix(mix(vec3(1.),sunCol/max(sunCol.r,.01),.45)*1.10,vec3(.24,.19,.46),night);}
vec3 cloudShade(){return mix(mix(mid,bot,.25)*vec3(.60,.63,.72),vec3(.055,.045,.15),night);}
vec3 sea(vec3 ro,vec3 r,vec3 base){if(r.y>-.004)return base;float t=(-27.-ro.y)/r.y;vec3 p;float n=0.;for(int i=0;i<3;i++){p=ro+r*t;n=fbm(p.xz*.030+vec2(time*.010,time*.004));t=(-34.+n*17.-ro.y)/r.y;}
 p=ro+r*t;vec2 q=p.xz*.030+vec2(time*.010,time*.004);n=fbm(q);float n2=fbm(q+normalize(sunDir.xz+1e-4)*.16);float lit=clamp(.46+(n-n2)*4.6+(n-.5)*1.7,0.,1.);
 vec3 c=mix(cloudShade(),cloudLit(),smoothstep(.05,.95,lit));c=mix(c*.86,c,smoothstep(.30,.58,n));c=mix(c,vec3(.56,.73,.80),pale);float hz=(1.-exp(-t*.0030))*(1.-pale);return mix(c,mix(base,cloudLit(),.35),hz);}
vec3 codeSky(vec3 r){vec2 g=vec2(atan(r.x,-r.z)*60.,r.y*70.);vec2 i=floor(g);float sp=h1(i.x)*6.+2.;float t=fract((i.y+time*sp)/26.+h1(i.x*3.1));float gl=texture2D(tG,vec2((mod(floor(h2(i+floor(time*2.))*16.),16.)+fract(g.x))/16.,fract(g.y))).r;
 return vec3(.012,.016,.03)+gl*pow(t,5.)*vec3(.10,.45,.62)*step(.55,h1(i.x*7.7))*.8;}
void main(){vec2 px=th/res;float d=D(vUv);vec3 col=texture2D(tC,vUv).rgb;vec3 wf=W(vUv,1.);vec3 rd=normalize(wf-cam);
 vec3 wp=W(vUv,d);float dist=length(wp-cam);bool bg=d>=.99999;
 float c=iz(d),l=iz(D(vUv-vec2(px.x,0.))),r=iz(D(vUv+vec2(px.x,0.))),u=iz(D(vUv+vec2(0.,px.y))),b=iz(D(vUv-vec2(0.,px.y)));
 float lx=(l+r-2.*c)/c,ly=(u+b-2.*c)/c;float s=(max(-lx,0.)+max(-ly,0.))*gain,k=(max(lx,0.)+max(ly,0.))*gain;
 vec3 dx=abs(l-c)<abs(r-c)?wp-W(vUv-vec2(px.x,0.),D(vUv-vec2(px.x,0.))):W(vUv+vec2(px.x,0.),D(vUv+vec2(px.x,0.)))-wp;
 vec3 dy=abs(b-c)<abs(u-c)?wp-W(vUv-vec2(0.,px.y),D(vUv-vec2(0.,px.y))):W(vUv+vec2(0.,px.y),D(vUv+vec2(0.,px.y)))-wp;
 vec3 n=normalize(cross(dx,dy));vec3 sk=sky(rd);vec3 o;
 float sil=smoothstep(.035,.09,s),cv=smoothstep(.0012,.004,s)*(1.-sil),cc=smoothstep(.002,.008,k)*(1.-smoothstep(.05,.1,k));
 float fade=1.-smoothstep(90.,230.,dist)*.8;
 if(bg){o=sea(cam,rd,sk);vec4 tc=texture2D(tC,vUv);o=o*(1.-tc.a)+tc.rgb;}else{o=col;
  if(wet>.01&&n.y>.8&&wp.y<.25&&wp.y>-2.){float w=wet*step(wp.z,-165.)*step(-238.,wp.z);if(wp.y<-.3)w=.75;
   if(w>.01){vec3 rr=reflect(rd,normalize(vec3((h2(floor(wp.xz*3.))-.5)*.010,1.,(h2(floor(wp.xz*3.)+9.)-.5)*.010)));vec3 rc=sky(rr)*.6;float st=.35;vec3 p=wp+vec3(0.,.05,0.);
    for(int i=0;i<18;i++){p+=rr*st;st*=1.22;vec4 q=PV*vec4(p,1.);if(q.w<=0.)break;vec3 qq=q.xyz/q.w*.5+.5;if(qq.x<0.||qq.x>1.||qq.y<0.||qq.y>1.)break;float dd=D(qq.xy);if(qq.z>dd&&dd<.9999){float za=1./iz(qq.z),zb=1./iz(dd);if(za-zb<st*2.2){rc=texture2D(tC,qq.xy).rgb;break;}}}
    float fr_=mix(.25,.85,pow(1.-max(dot(-rd,n),0.),2.));float pud=mix(.55,1.,step(.45,h2(floor(wp.xz/2.5))));o=mix(o,rc*vec3(.95,.95,1.05),w*fr_*pud);}}
  if(texture2D(tC,vUv).a<.75){vec2 q=wp.xz;vec2 wv=vec2(sin(q.x*1.9+time*1.6)+sin(q.y*2.7-time*1.2+q.x),cos(q.y*2.1+time*1.4)+sin(q.x*3.1+q.y*1.3-time*1.9))*.022;
   if(n.y>.5){vec3 nn=normalize(vec3(wv.x,1.,wv.y)),rr=reflect(rd,nn);vec3 rc=sky(rr);float st=.3;vec3 p=wp+vec3(0.,.06,0.);for(int i=0;i<18;i++){p+=rr*st;st*=1.24;vec4 z_=PV*vec4(p,1.);if(z_.w<=0.)break;vec3 qq=z_.xyz/z_.w*.5+.5;if(qq.x<0.||qq.x>1.||qq.y<0.||qq.y>1.)break;float dd=D(qq.xy);if(qq.z>dd&&dd<.9999){float za=1./iz(qq.z),zb=1./iz(dd);if(za-zb<st*2.4){rc=texture2D(tC,qq.xy).rgb;break;}}}
    float fz=.10+.75*pow(1.-max(dot(-rd,nn),0.),3.);o=mix(col*vec3(.75,.95,1.05),rc,clamp(fz,0.,.9));o+=sunCol*pow(max(dot(rr,sunDir),0.),160.)*1.5;}
   else{float a_=sin((wp.x+wp.z)*5.)*.5+sin((wp.x-wp.z)*11.+1.)*.5;float y_=fract(wp.y*.35+time*1.3+a_*.3);o=mix(o,vec3(.85,.95,1.)*(.35+.65*max(o.b,.4)),.25+.35*smoothstep(.5,1.,y_));}
  }else if(dist<120.){
   float ao=0.;vec3 gi=vec3(0.);float rp=clamp(2.1/dist*res.y*.9,3.,130.);float r0=bayer(gl_FragCoord.xy)*6.283;for(int i=0;i<12;i++){float fi=(float(i)+.5)/12.;float an=r0+fi*14.;vec2 uo=vec2(cos(an),sin(an))*rp*sqrt(fi)/res;float dd=D(vUv+uo);if(dd>=.9999)continue;vec3 v_=W(vUv+uo,dd)-wp;float l_=length(v_);float cs=max(0.,dot(n,v_)/(l_+.02)-.10)*smoothstep(3.0,.3,l_);ao+=cs;gi+=min(texture2D(tC,vUv+uo).rgb,vec3(1.6))*cs;}
   float lm_=max(col.r,max(col.g,col.b));o*=mix(1.,clamp(1.-ao/12.*2.1,0.,1.),.85*(1.-smoothstep(1.,1.4,lm_)));vec3 tn=col/(lm_+.12);o+=gi/12.*tn*1.15;}
  vec3 inkc=mix(vec3(.012,.011,.013),o*.22,.45);
  o=mix(o,inkc,sil*fade*ink*(1.-smoothstep(1.2,2.2,max(o.r,max(o.g,o.b)))));o*=1.+cv*fade*.10;o*=1.-cc*fade*.12;
  o=mix(o,mix(cloudShade(),cloudLit(),.62),smoothstep(-7.,-25.,wp.y)*.92);float f=1.-exp(-pow(dist*fogD,1.6));float lum=max(o.r,max(o.g,o.b));f*=1.-.55*smoothstep(1.,2.,lum);vec3 fc=sky(normalize(vec3(rd.x,max(rd.y*.4,.02),rd.z)));o=mix(o,fc,f);}
 if(codeOn>.001){float cd=bg?999.:length(wp-hero);float R=codeR;float inC=bg?step(260.,R):step(cd,R);
  float ring=bg?0.:exp(-abs(cd-R)*.55)*step(.5,R)*step(R,250.);
  if(inC>.5){vec3 q;if(bg)q=codeSky(rd);else{vec3 a=abs(n);vec2 g=a.y>a.x&&a.y>a.z?wp.xz:(a.x>a.z?wp.zy:wp.xy);g*=2.;vec2 i=floor(g);
    float sp=h1(i.x+7.)*5.+1.5;float t=fract((i.y+time*sp)/18.+h1(i.x*1.7));float gl=texture2D(tG,vec2((mod(floor(h2(i+floor(time*3.*h1(i.x))))*16.,16.)+fract(g.x))/16.,fract(g.y))).r;
    float m=max(col.r,max(col.g,col.b));vec3 hue=col/max(m,.001);hue=mix(vec3(dot(hue,vec3(.33))),hue,1.7);hue=mix(vec3(.18,.62,.95),max(hue,0.),smoothstep(.12,.5,m)*.8);
    vec3 base=vec3(.010,.013,.026)+hue*.018*(n.y>.5?1.6:1.);q=base+hue*gl*(pow(t,3.)*1.15+.05);
    vec2 ge=abs(fract(g*.5)-.5);q+=hue*.05*step(.485,max(ge.x,ge.y));
    q+=hue*(smoothstep(.0012,.01,s)*1.25+cc*.35)*(1.-smoothstep(70.,150.,dist));q+=col*smoothstep(1.05,1.6,m)*.75;
    float f=1.-exp(-pow(dist*.0085,1.6));q=mix(q,vec3(.012,.016,.03),f);}
   o=q;}
  o+=ring*vec3(.5,1.4,2.)*1.4;}
 gl_FragColor=vec4(o,1.);}`,W0="precision highp float;varying vec2 vUv;uniform sampler2D t;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float f=float(i);float g=exp(-f*f/11.);vec3 c=texture2D(t,vUv+dir*f).rgb;if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.9,m);}s+=min(c,vec3(6.))*g;w+=g;}gl_FragColor=vec4(s/w,1.);}",X0=`precision highp float;varying vec2 vUv;uniform sampler2D tD,tM;uniform mat4 iPV,sM;uniform vec3 cam,sunDir;uniform float amt,time;${qc}
void main(){float d=texture2D(tD,vUv).x;vec4 p=iPV*vec4(vUv*2.-1.,d*2.-1.,1.);vec3 wp=p.xyz/p.w,rd=wp-cam;float L=min(length(rd),62.);rd=normalize(rd);float s=0.,j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
 for(int i=0;i<20;i++){vec3 q=cam+rd*L*(float(i)+j)/20.;vec4 c=sM*vec4(q,1.);c.xyz/=c.w;float v=1.;if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.)v=step(c.z-.002,texture2D(tM,c.xy).r);float w=exp(-max(q.y,0.)*.10)*step(-14.,q.y);s+=v*w;}
 float mu=dot(rd,sunDir);float ph=.35+.65*pow(max(mu*.5+.5,0.),3.);gl_FragColor=vec4(vec3(max(0.,s/20.-.22)*L*.0052*ph*amt),1.);}`,q0=`precision highp float;varying vec2 vUv;uniform sampler2D tS,tB,tL,tD,tR;uniform vec3 rayC;uniform vec2 res,out_;uniform float nr,fr,focus,time,bloom,dofK,codeOn,flash,soft,css;${qc}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));}
float lu(vec3 c){return dot(min(c,vec3(1.)),vec3(.3,.6,.1));}
void main(){vec2 p=vUv*res,e=1./res;vec3 c=texture2D(tS,vUv).rgb;
 float a1=lu(texture2D(tS,vUv+vec2(-1.,-1.)*e*.5).rgb),a2=lu(texture2D(tS,vUv+vec2(1.,-1.)*e*.5).rgb),a3=lu(texture2D(tS,vUv+vec2(-1.,1.)*e*.5).rgb),a4=lu(texture2D(tS,vUv+vec2(1.,1.)*e*.5).rgb),a0=lu(c);
 float mn=min(a0,min(min(a1,a2),min(a3,a4))),mxx=max(a0,max(max(a1,a2),max(a3,a4)));
 if(mxx-mn>.04){vec2 g=vec2(-((a1+a2)-(a3+a4)),(a1+a3)-(a2+a4));g=normalize(g+1e-5);vec3 m1=.5*(texture2D(tS,vUv+g*e*.35).rgb+texture2D(tS,vUv-g*e*.35).rgb);vec3 m2=m1*.5+.25*(texture2D(tS,vUv+g*e*1.1).rgb+texture2D(tS,vUv-g*e*1.1).rgb);float l2=lu(m2);c=(l2<mn||l2>mxx)?m1:m2;}
 float ry=texture2D(tR,vUv).r;c=c*(1.-ry*.35)+rayC*ry;c+=texture2D(tL,vUv).rgb*bloom;
 c*=1.04;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
 vec2 v=vUv-.5;c*=1.-dot(v,v)*.26;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.);
 c=srgb(clamp(c,0.,1.));c+=(h2(floor(p)+floor(time*12.))-.5)*.006;
 c*=1.-codeOn*.10*step(.5,fract(p.y/css/3.));c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`;function ed(i,t){let e=new $i(-1,1,1,-1,0,1),n=new pe(new Bn(2,2)),s=new qi;s.add(n);let r=(A,N)=>new zn({vertexShader:V0,fragmentShader:A,uniforms:N,depthTest:!1,depthWrite:!1}),a=A=>({value:A}),o=document.createElement("canvas");o.width=256,o.height=16;let c=o.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,256,16),c.fillStyle="#fff",c.font="15px DotGothic16,monospace",c.textAlign="center",[..."01<>/{}=;AImania#"].slice(0,16).forEach((A,N)=>c.fillText(A,N*16+8,13));let h=new yi(o);h.magFilter=h.minFilter=_e,h.generateMipmaps=!1;let f,_,u,m,d,M,p=(A,N,D={})=>new xn(A,N,{type:Dn,minFilter:Ke,magFilter:Ke,depthBuffer:!1,...D}),l=r(H0,{tC:a(null),tD:a(null),tG:a(h),iPV:a(new le),PV:a(new le),cam:a(new $),top:a(new Ut),mid:a(new Ut),bot:a(new Ut),sunDir:a(new $(0,1,0)),sunCol:a(new Ut),hero:a(new $),res:a(new Vt),nr:a(1),fr:a(500),fogD:a(.006),night:a(0),sunset:a(0),wet:a(0),time:a(0),codeR:a(0),codeOn:a(0),ink:a(0),th:a(1),gain:a(1),pale:a(0)}),w=r(W0,{t:a(null),dir:a(new Vt),th:a(0)}),C=r(q0,{tS:a(null),tB:a(null),tL:a(null),tD:a(null),tR:a(null),rayC:a(new Ut),res:a(new Vt),out_:a(new Vt),nr:a(1),fr:a(500),focus:a(14),time:a(0),bloom:a(.8),dofK:a(1),codeOn:a(0),flash:a(0),soft:a(0),css:a(1)}),E=r(X0,{tD:a(null),tM:a(null),iPV:a(new le),sM:a(new le),cam:a(new $),sunDir:a(new $),amt:a(1),time:a(0)}),R,b,g={S:l.uniforms,F:C.uniforms,Y:E.uniforms,sun:null,w:0,h:0,size(A,N,D){let q=Math.max(160,Math.round(A/D)),Z=Math.max(160,Math.round(N/D));g.w=q,g.h=Z,[f,_,u,m,d,M].forEach(lt=>lt&&lt.dispose()),f=p(q,Z,{depthBuffer:!0,minFilter:_e,magFilter:_e}),f.depthTexture=new Yn(q,Z,nn),f.depthTexture.minFilter=f.depthTexture.magFilter=_e,_=p(q,Z);let G=Math.round(A/7),Y=Math.round(N/7);d=p(G,Y),M=p(G,Y),R&&R.dispose(),b&&b.dispose(),R=p(Math.round(A/3),Math.round(N/3)),b=p(Math.round(A/3),Math.round(N/3));let j=Math.max(1,Math.round(1.15/D));l.uniforms.th.value=j,l.uniforms.gain.value=Math.max(1,1.7/(j*D)),C.uniforms.css.value=1/D,l.uniforms.res.value.set(q,Z),C.uniforms.res.value.set(q,Z)},render(A,N,D){let q=(rt,ft)=>{n.material=rt,i.setRenderTarget(ft),i.render(s,e)};i.setRenderTarget(f),i.setClearColor(0,0),i.clear(),i.render(A,N);let Z=l.uniforms;Z.tC.value=f.texture,Z.tD.value=f.depthTexture,Z.PV.value.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.iPV.value.copy(Z.PV.value).invert(),Z.cam.value.copy(N.position),Z.nr.value=N.near,Z.fr.value=N.far,q(l,_);let G=w.uniforms,Y=(rt,ft,Mt,Tt,re)=>{G.t.value=rt.texture,G.th.value=re,G.dir.value.set(Tt/ft.width,0),q(w,ft),G.t.value=ft.texture,G.th.value=0,G.dir.value.set(0,Tt/ft.height),q(w,Mt)};Y(_,d,M,1.25,1.15);let j=E.uniforms,lt=g.sun;lt&&lt.shadow.map&&lt.shadow.map.depthTexture&&(j.tD.value=f.depthTexture,j.tM.value=lt.shadow.map.depthTexture,j.iPV.value.copy(Z.iPV.value),j.sM.value.copy(lt.shadow.matrix),j.cam.value.copy(N.position),j.sunDir.value.copy(Z.sunDir.value),q(E,R),Y(R,b,R,.55,0)),C.uniforms.tR.value=R.texture;let dt=C.uniforms;dt.tS.value=_.texture,dt.tB.value=_.texture,dt.tL.value=M.texture,dt.tD.value=f.depthTexture,dt.nr.value=N.near,dt.fr.value=N.far,dt.out_.value.set(D.x,D.y),q(C,null)}};return g}var ke,Mn,$r,Yr=!1,Yc=0,Ti=0,ll=0,$c,Y0=i=>440*Math.pow(2,(i-69)/12),$0=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],Z0=[[76,0,72,74,0,69,0,72,74,0,76,0,79,0,76,74],[72,0,69,0,72,74,0,77,76,0,72,0,69,0,0,67],[67,0,72,0,76,0,79,76,0,74,72,0,74,0,0,72],[74,0,71,0,74,76,0,74,71,0,67,0,71,74,0,0]];function Nn(i,t,e,n,s,r=$r){let a=ke.createOscillator(),o=ke.createGain();a.type=n,a.frequency.value=Y0(t),o.gain.setValueAtTime(s,i),o.gain.exponentialRampToValueAtTime(8e-4,i+e),a.connect(o).connect(r),a.start(i),a.stop(i+e+.02)}function Ks(i,t,e,n){let s=ke.createBuffer(1,ke.sampleRate*t,ke.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*(1-h/r.length);let a=ke.createBufferSource(),o=ke.createGain(),c=ke.createBiquadFilter();c.type="highpass",c.frequency.value=n,a.buffer=s,o.gain.value=e,a.connect(c).connect(o).connect($r),a.start(i)}function nd(){if(Yr){for(;Ti<ke.currentTime+.18;){let i=(Yc>>4)%8,t=Yc&15,e=$0[i&3],n=ll>=7,s=n?.125:.135;t%4==0&&Nn(Ti,e[0]-12+(t==12?7:0),.22,"triangle",.2),t%2==0&&Nn(Ti,e[t>>1&3]+(n?0:12),n?.16:.09,"square",.022);let r=Z0[i&3][t];r&&(i<4||t%3!=1)&&ll!=8&&Nn(Ti,r+0,.2,n?"sawtooth":"square",n?.026:.034),ll>=2&&(t%8==0&&Ks(Ti,.06,.1,60),t%8==4&&Ks(Ti,.09,.055,1800),t%2&&Ks(Ti,.025,.018,7e3)),Ti+=s,Yc++}$c=setTimeout(nd,60)}}var Pe={get on(){return Yr},start(){ke||(ke=new(window.AudioContext||window.webkitAudioContext),Mn=ke.createGain(),Mn.gain.value=.55,Mn.connect(ke.destination),$r=ke.createGain(),$r.gain.value=.8,$r.connect(Mn)),ke.resume(),Yr=!0,Ti=ke.currentTime+.05,clearTimeout($c),nd()},stop(){Yr=!1,clearTimeout($c),ke&&ke.suspend()},zone(i){ll=i},fx(i){if(!Yr)return;let t=ke.currentTime;if(i=="dig")Ks(t,.12,.5,300),Ks(t+.02,.07,.35,1200),Nn(t,38+Math.random()*6,.09,"triangle",.25,Mn);else if(i=="put")Ks(t,.06,.3,200),Nn(t,50,.08,"triangle",.25,Mn);else if(i=="coin")Nn(t,88,.08,"square",.07,Mn),Nn(t+.07,95,.22,"square",.07,Mn);else if(i=="jump"){let e=ke.createOscillator(),n=ke.createGain();e.type="square",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(720,t+.16),n.gain.setValueAtTime(.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n).connect(Mn),e.start(t),e.stop(t+.22)}else if(i=="open")[72,76,79].forEach((e,n)=>Nn(t+n*.05,e,.14,"square",.05,Mn));else if(i=="card")[84,88].forEach((e,n)=>Nn(t+n*.05,e,.1,"triangle",.12,Mn));else if(i=="gacha")for(let e=0;e<9;e++)Nn(t+e*.09,60+e*2+(e&1)*5,.07,"square",.05,Mn);else if(i=="get")[72,76,79,84,79,84,88].forEach((e,n)=>Nn(t+n*.08,e,.2,"square",.055,Mn));else if(i=="code")for(let e=0;e<14;e++)Nn(t+e*.035,90-e*3,.05,"sawtooth",.03,Mn);else i=="clear"&&[72,72,72,76,79,76,79,84].forEach((e,n)=>Nn(t+n*.12,e,.3,"square",.06,Mn))}};function id(i){let t="shadowmap_pars_fragment",e=oe[t],n="float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;",s=e.lastIndexOf(n),r="shadow = step( shadowCoord.z, depth );",a=e.indexOf(r,s);if(s<0||a<0)return;let o=i?5:8,c=i?8:16,h=e.indexOf("#endif",a)+6;oe[t]=e.slice(0,s)+`
 const float SW=92.,SD=189.;float ph=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float bz=0.,bn=0.;
 for(int i=0;i<${o};i++){float r=sqrt((float(i)+.5)/${o}.),t=float(i)*2.399963+ph;float d=textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*(1.1/SW),0.).r;if(d<shadowCoord.z-.0006){bz+=d;bn+=1.;}}
 if(bn<.5)shadow=1.;else{float w=clamp((shadowCoord.z-bz/bn)*SD*.075,.035,1.1);float s=0.;for(int i=0;i<${c};i++){float r=sqrt((float(i)+.5)/${c}.),t=float(i)*2.399963+ph;s+=step(shadowCoord.z-w*.45/SD,textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*w/SW,0.).r);}shadow=s/${c}.;}
`+e.slice(h)}var Wt=i=>document.querySelector(i),Zr=i=>[...document.querySelectorAll(i)],pn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),cl=new URLSearchParams(location.search),wn=matchMedia("(hover:none)").matches,sd=matchMedia("(prefers-reduced-motion:reduce)").matches,ui=(i,t,e)=>i+(t-i)*e,Sn=(i,t,e)=>Math.min(e,Math.max(t,i)),hl=(i,t,e)=>(e=Sn((e-i)/(t-i),0,1),e*e*(3-2*e)),J0="https://aimania.tech/";K0().catch(i=>{console.error(i),document.body.classList.add("nogl"),Wt("#boot").classList.add("err")});async function K0(){let i=Wt("#cv"),t;try{t=new il({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(S){throw S}let e={sh:wn?2048:4096,hi:wn?3:5},n=Wt("#ld i"),s=Wt("#ld b"),r=S=>{n.style.width=S+"%",s.textContent=Math.round(S)+"%"};r(8),await Promise.race([Promise.all(["italic 500 40px 'EB Garamond'","16px DotGothic16","700 20px 'Shippori Mincho'"].map((S,O)=>document.fonts.load(S,["Stay hungry,mania.","\u3042\u25B60","\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002\u3064\u304F\u308B\u307E\u308F\u3059\u305D\u3060\u3066\u308B"][O]))),new Promise(S=>setTimeout(S,4500))]),r(35),await new Promise(S=>setTimeout(S,30)),t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=$l,id(wn),t.toneMapping=Gn;let a=new qi,o=new cn(40,1,1,620),c=new wr("#fff","#c9b48a",1.1),h=new Cr("#fff",2.4);h.castShadow=!0,h.shadow.mapSize.set(e.sh,e.sh),Object.assign(h.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:190}),h.shadow.bias=-3e-4,h.shadow.normalBias=.06,a.add(c,h,h.target);let f=new Yi("#FF4FD0",0,26,1.6),_=new Yi("#38B6FF",0,26,1.6),u=new Yi("#FFE0A0",0,14,1.5);a.add(f,_,u);let m=td(a,e);r(75),await new Promise(S=>setTimeout(S,20));let d=ed(t,e);d.sun=h;let M=Wc({c:P.y,gl:1,pants:P.b,a:P.r});M.scale.setScalar(1.55),a.add(M);let p=new He;{let S=new ze({color:"#FFD21F",emissive:"#FFB000",emissiveIntensity:.5});[[0,0,0,1.1,.22,.9]].concat([-.45,0,.45].flatMap(O=>[[O,.28,.36,.2,.36,.18],[O,.28,-.36,.2,.36,.18]])).forEach(O=>{let H=new pe(new Fe(O[3],O[4],O[5]),S);H.position.set(O[0],O[1],O[2]),p.add(H)}),p.position.set(0,1.62,0),p.visible=!1,M.userData.body.add(p)}let l={x:0,z:9,y:0,vy:0,a:0,sp:0,walk:0,auto:null},w=[[P.p,"",4.5,-1,"one more thing\u2026"],[P.sky,"cat",-3.5,-9,"hello, mania."],[P.g,"horn",6,-25,"\u4ECA\u65E5\u306F\u4F55\u3092\u3055\u308F\u308B\uFF1F"],[P.y,"cat",-6,-62,"\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046"],[P.p,"horn",7.6,-88,"\u307E\u308F\u3057\u3066\u307F\u3066"],[P.g,"",-8,-90,"\u4F55\u304C\u51FA\u308B\u304B\u306A"],[P.y,"cat",5.4,-118,"\u307E\u308F\u3059\u3002"],[P.r,"horn",-5,-124,"\u305D\u3060\u3066\u308B\u3002"],[P.b,"",4.6,-112,"\u3064\u304F\u308B\u3002"],[P.sky,"cat",5.6,-142,"\u25CF running"],[P.p,"",-6,-153,"\u3050\u308B\u3063\u3068\u56DE\u3057\u3066\u307F\u3066"],[P.sky,"horn",3.6,-181,"All works."],[P.p,"cat",-3.4,-194,"\u3055\u308F\u3063\u3066\u3001\u306E\u305E\u3044\u3066"],[P.g,"",3.8,-206,"\u904A\u3093\u3067\u3044\u3063\u3066"],[P.y,"horn",-3.6,-219,"\u5922\u4E2D\u306F\u3001\u3046\u3064\u308B\u3002"],[P.p,"",5.4,-271,"\u307E\u305A\u306F\u8A71\u3057\u3066\u307F\u308B\uFF1F"],[P.sky,"cat",-5.2,-274,"\u304A\u3064\u304B\u308C\u3055\u307E\uFF01"]].map(([S,O,H,at,xt],mt)=>{let Gt=Wc({c:S,t:O,a:O=="horn"?P.y:P.r});Gt.position.set(H+Ht(at),Ne(at),at),Gt.scale.setScalar(1.3),a.add(Gt);let se=document.createElement("div");return se.className="say",se.textContent=xt,Wt("#tags").append(se),{r:Gt,u:H,z:at,el:se,o:mt*1.7,hx:H+Ht(at)}}),C=new $,E=[{id:"manifesto",l:"Here\u2019s to the manias.",s:"STAGE 01",x:Ht(-31)+15.2,y:11,z:-32,r:13},{id:"gacha",l:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",s:"STAGE 03",x:Ht(-95)-9,y:17,z:-92,r:11.5},{id:"create",l:"\u3064\u304F\u308B",s:"STAGE 04",x:Ht(-114)-13,y:12,z:-112,r:9.5},{id:"automate",l:"\u307E\u308F\u3059",s:"STAGE 04",x:Ht(-121)+13,y:12,z:-119,r:9.5},{id:"grow",l:"\u305D\u3060\u3066\u308B",s:"STAGE 04",x:Ht(-128)-13,y:12,z:-126,r:9.5},{id:"live",l:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",s:"STAGE 05",x:Ht(-144)+12.6,y:11,z:-141,r:11},{id:"booth",l:"3D\u30D6\u30FC\u30B9",s:"STAGE 05.5",x:Ht(-157)-13,y:9.6,z:-153,r:11.5},{id:"contact",l:"\u76F8\u8AC7\u3059\u308B",s:"GOAL",x:Ht(-279)+4.6,y:15.6,z:-277,r:9}];m.spots.forEach(S=>{let O=Zn.find(H=>H.id==S.id);E.push({id:"w-"+S.id,l:O.t.replace(" \u69D8","")+(O.t.includes("\u69D8")?" \u69D8":""),s:O.k+(O.y?" "+O.y:""),x:S.x,y:S.y+(S.small?S.h/2+.6:S.h/2+.7),z:S.z,r:S.small?4.6:9.5,small:S.small,work:S.id})}),E.forEach(S=>{let O=document.createElement("button");O.type="button",O.className="pin"+(S.small?" sm":""),O.innerHTML=`<small>${pn(S.s)}</small><span>${pn(S.l)}</span>`,O.addEventListener("click",H=>{H.stopPropagation(),Ue(S)}),O.tabIndex=-1,Wt("#tags").append(O),S.el=O,S.v=new $(S.x,S.y+Ne(S.z)*(S.id=="contact"?0:1),S.z)});let R=[[30,"#2C7FCB","#78B6E2","#D9DCD8","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.5,.34],0,0,0,.0026,19,20,1.2],[-30,"#2C7FCB","#78B6E2","#D9DCD8","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.5,.34],0,0,0,.0026,19,20,1.2],[-60,"#2C7FCB","#7EB9E2","#E0DACE","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.52,.26],0,0,0,.0027,19,20,1],[-100,"#3F8FE8","#A7C8F5","#FFE4B8","#FFD9A0",5,"#C4CEF5","#9A8468",1.3,[-.6,.55,.1],0,.1,0,.0031,21,23,2.5],[-128,"#5A5FC4","#E99BA8","#FFC46B","#FFB765",5,"#F2D3D6","#A2849A",1.8,[-.62,.26,-.62],0,.75,0,.0035,20.5,22,1.5],[-152,"#3A2F8E","#D9548F","#FF9A4E","#FF8F55",3.8,"#E2B4E8","#7C66AC",2,[-.34,.1,-.93],.12,1,.1,.0039,19.5,21,1.5],[-172,"#0C0E33","#3B1F70","#C2418F","#A79BFF",1.4,"#8F90E0","#5A4A84",1.7,[-.35,.55,.3],.9,0,1,.0047,17.5,20,1.8],[-205,"#080A26","#1D1B55","#6A2C8E","#A6A8FF",1.2,"#868EDC","#4E4278",1.6,[-.35,.6,.3],1,0,1,.0048,17.5,20,1.8],[-236,"#0A0D30","#2A2467","#8E3F93","#B4B0FF",1.4,"#969CE0","#544676",1.6,[-.35,.6,-.2],1,0,.9,.0042,18,21,1.5],[-253,"#28307E","#B56FB0","#FFA58A","#FFB9A0",2.6,"#D6C6FF","#7E6A9C",1.6,[.1,.1,-.99],.25,.6,0,.0031,16,22,2],[-264,"#2F8FDD","#A9CBE4","#FFCF9A","#FFC98A",5.2,"#D8DCF6","#B79A7C",1.75,[0,.085,-.99],0,0,0,.0014,10.5,25,7.4],[-300,"#2F8FDD","#A9CBE4","#FFCF9A","#FFC98A",5.2,"#D8DCF6","#B79A7C",1.75,[0,.085,-.99],0,0,0,.0014,10.5,25,7.4]].map(S=>S.map(O=>typeof O=="string"?new Ut(O):Array.isArray(O)?new $(...O).normalize():O)),b={top:new Ut,mid:new Ut,bot:new Ut,sc:new Ut,hc:new Ut,gc:new Ut,sd:new $,n:[]};function g(S){let O=0;for(;O<R.length-2&&S<R[O+1][0];)O++;let H=R[O],at=R[O+1],xt=hl(0,1,Sn((H[0]-S)/(H[0]-at[0]),0,1));b.top.lerpColors(H[1],at[1],xt),b.mid.lerpColors(H[2],at[2],xt),b.bot.lerpColors(H[3],at[3],xt),b.sc.lerpColors(H[4],at[4],xt),b.hc.lerpColors(H[6],at[6],xt),b.gc.lerpColors(H[7],at[7],xt),b.sd.lerpVectors(H[9],at[9],xt).normalize(),b.si=ui(H[5],at[5],xt),b.hi=ui(H[8],at[8],xt),["night","sunset","wet","fog","ch","cd","cl"].forEach((mt,Gt)=>b[mt]=ui(H[10+Gt],at[10+Gt],xt))}let A=new Vt,N=!1,D=1,q=1;function Z(){let S=innerWidth,O=innerHeight,H=Math.min(devicePixelRatio||1,wn?2.5:2);N=O>S,t.setPixelRatio(H),t.setSize(S,O,!1),A.set(S*H,O*H),D=Math.max(+cl.get("px")||Math.max(1/H,Math.sqrt(S*O/(wn?13e5:35e5))),.3)*q,d.size(S,O,D),o.aspect=S/O,o.fov=N?52:40,o.updateProjectionMatrix()}addEventListener("resize",Z),Z();let G=["\u5165\u53E3","\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8","10\u306E\u3053\u3068\u3070","\u30AC\u30C1\u30E3","\u3067\u304D\u308B\u3053\u3068","\u4ED5\u7D44\u307F","3D\u30D6\u30FC\u30B9","\u5B9F\u7E3E","\u30E2\u30C3\u30C8\u30FC","\u76F8\u8AC7"];Wt("#rail ol").innerHTML=sn.map((S,O)=>`<li><button type="button" data-r="${S.id}" style="--c:${[P.y,P.sky,P.p,P.b,P.r,P.g,P.p,P.y,P.sky,P.r][O]}"><i></i><span>${G[O]}</span></button></li>`).join(""),Wt("#rail").addEventListener("click",S=>{let O=S.target.closest("[data-r]");O&&W(O.dataset.r)});let Y="title",j=0,lt=0,nt=0,dt=0,rt=0,ft=0,Mt=null,Tt=null,re=0,ht=!1,Ct=0,Rt=0,kt={},_t={on:!1,x:0,y:0,sx:0,sy:0,id:null,m:0},Ot=0,ge=()=>{Wt("#h-s").textContent=("00000"+rt).slice(-5),Wt("#h-w").textContent=ft+"/10"};ge();let Nt=(S,O="")=>{let H=document.createElement("p");H.className=O,H.innerHTML=S,Wt("#toast").append(H),setTimeout(()=>H.classList.add("x"),2300),setTimeout(()=>H.remove(),2800)},ae=(S,O,H="")=>`<div class="win ${H}"><div class="tb"><button type="button" class="cl" data-x aria-label="\u3068\u3058\u308B"></button><b>${S}</b></div><div class="bd">${O}</div></div>`,we=S=>S=="#contact"?'data-go="contact" href="#contact"':`href="${pn(S)}" target="_blank" rel="noopener"`,Kt={manifesto:()=>ae("MANIFESTO.TXT",'<div class="mf"><h2>Here\u2019s to<br>the manias.</h2><p>\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001<br>\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002</p><p>\u3046\u307E\u304F\u3044\u304B\u306A\u304B\u3063\u305F\u591C\u3082\u3001<br>\u300C\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046\u300D\u3068\u30E1\u30E2\u3092\u6B8B\u3059\u4EBA\u305F\u3061\u3002</p><p>\u79C1\u305F\u3061\u306F\u3001\u305D\u3046\u3044\u3046\u30DE\u30CB\u30A2\u3067\u3044\u305F\u3044\u3002<br>\u305D\u3057\u3066\u3001\u3042\u306A\u305F\u306E\u4F1A\u793E\u306B\u3082\u3001<br>\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u3092\u3002</p><p class="en">Stay hungry, Stay mania.</p></div>',"dk"),words:()=>ae("10_words.app",`<h2 class="en">Working with 10 words.</h2><ol class="wd">${Js.map((S,O)=>`<li style="--c:${[P.b,P.y,P.r,P.g,P.p][O%5]}"><small>No.${O+1} ${S[0]}</small><b>${pn(S[1]).replace(`
`," ")}</b><span>${S[2]}</span></li>`).join("")}</ol>`,"wide"),gacha:()=>ae("mania_gacha.app",'<div class="gc"><p class="px">AI\u3067\u3067\u304D\u308B\u3053\u3068\u3001\u30AC\u30C1\u30E3\u30671\u3064\u3002</p><div id="gr" class="gr"><small>PRESS START</small><b>\u30CF\u30F3\u30C9\u30EB\u3092\u3001\u307E\u308F\u3057\u3066\u307F\u3088\u3046</b><span>\u4F55\u304C\u51FA\u308B\u304B\u306F\u3001\u304A\u697D\u3057\u307F\u3002</span></div><button type="button" class="btn y" data-spin>\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059</button></div>',"side"),live:()=>ae("mania_daily.log",`<h2 class="mc">\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067<br>\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002</h2><p class="px">01 SNS\u306E\u6295\u7A3F\u3065\u304F\u308A \uFF0F 02 \u55B6\u696D\u306E\u4E0B\u66F8\u304D \uFF0F 03 \u6570\u5B57\u306E\u307E\u3068\u3081</p><ul class="lg">${qr.map((S,O)=>`<li style="animation-delay:${O*.09}s"><i>${S[0]}</i><span>${S[1]}</span><b class="${S[2]=="\u8981\u78BA\u8A8D"?"y":""}">${S[2]}</b></li>`).join("")}</ul><p class="nt">\u753B\u9762\u306F\u30A4\u30E1\u30FC\u30B8\u3067\u3059</p>`,"dk"),booth:()=>ae("booth3d.app \u2014 \u5C55\u793A\u4F1A\u30D6\u30FC\u30B9 A\u30FBB\u30FBC\u6848",'<div class="bt3"><button type="button" class="pl" data-booth><img src="img/booth-3d.jpg" alt="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u306E3D\u30E2\u30C7\u30EB"><span>\u25B6 3D\u3092\u52D5\u304B\u3059</span></button></div><p>\u5CF6\u5C0F\u9593\u30FB\u89D2\u5C0F\u9593\u30FB\u4E26\u5217\u5C0F\u9593\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\uFF08\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u306F\u67B6\u7A7A\u306E\u898B\u672C\u3067\u3059\uFF09</p><p><a class="btn" href="https://aimania.tech/booth/" target="_blank" rel="noopener">\u5168\u753B\u9762\u3067\u958B\u304F \u2197</a></p>',"wide"),contact:()=>ae(innerWidth<760?"contact.app":"contact.app \u2014 \u3054\u76F8\u8AC7\u30FB\u304A\u898B\u7A4D\u308A\u306F\u7121\u6599\u3067\u3059",Wt("#t-form").innerHTML,"wide"),map:()=>ae("WORLD MAP",`<nav class="mp">${sn.map((S,O)=>`<button type="button" data-warp="${S.id}" class="${O==Rt?"on":""}"><i style="--c:${[P.y,P.sky,P.p,P.b,P.r,P.g,P.p,P.y,P.sky,P.r][O]}"></i><small>${S.n}</small><b>${S.t}</b><span>${pn(S.e)}</span></button>`).join("")}</nav><p class="ft2"><button type="button" data-open="list">\u5B9F\u7E3E\u3092\u4E00\u89A7\u3067\u898B\u308B</button><a href="${J0}">\u3075\u3064\u3046\u306E\u30B5\u30A4\u30C8\u3067\u898B\u308B</a><a href="mailto:info@aimania.tech">info@aimania.tech</a></p>`,"wide"),list:()=>ae("works.app",`<h2 class="en">All works.</h2><div class="wl">${Zn.map(S=>`<button type="button" data-open="w-${S.id}">${S.i?`<img src="img/${S.i}" alt="" loading="lazy">`:"<em>AUTO POST \u25CF</em>"}<small>${S.k} ${S.y}</small><b>${pn(S.t)}</b><span>${pn(S.s)}</span></button>`).join("")}</div>`,"wide"),help:()=>ae("HOW TO PLAY",`<dl class="hp"><dt>\u3042\u308B\u304F</dt><dd>${wn?"\u753B\u9762\u3092\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3002\u884C\u304D\u305F\u3044\u6240\u3092\u30BF\u30C3\u30D7\u3067\u3082":"\u77E2\u5370\u30AD\u30FC \u307E\u305F\u306F W A S D\u3002\u884C\u304D\u305F\u3044\u6240\u3092\u30AF\u30EA\u30C3\u30AF\u3067\u3082"}</dd><dt>\u3059\u3059\u3080</dt><dd>${wn?"\u53F3\u4E0B\u306E\u300C\u3059\u3059\u3080\u300D\u3092\u9577\u62BC\u3057":"\u30DE\u30A6\u30B9\u306E\u30DB\u30A4\u30FC\u30EB\uFF08\u30B9\u30AF\u30ED\u30FC\u30EB\uFF09"}</dd><dt>\u306F\u3044\u308B</dt><dd>${wn?"\u51FA\u3066\u304D\u305F\u672D\u3092\u30BF\u30C3\u30D7":"\u672D\u3092\u30AF\u30EA\u30C3\u30AF \u307E\u305F\u306F Enter"}</dd><dt>\u30B8\u30E3\u30F3\u30D7</dt><dd>${wn?"\u300C\u30B8\u30E3\u30F3\u30D7\u300D\u30DC\u30BF\u30F3":"\u30B9\u30DA\u30FC\u30B9\u30AD\u30FC"}</dd><dt>\u3064\u304E\u3078</dt><dd>\u300C\u3064\u304E\u3078\u300D\u3092\u62BC\u3059\u3068\u3001\u6B21\u306E\u5834\u6240\u307E\u3067\u81EA\u52D5\u3067\u6B69\u304D\u307E\u3059</dd><dt>\u307B\u308B</dt><dd>${wn?"\u5DE6\u306E\u300C\u307B\u308B\u300D\u3092\u3048\u3089\u3093\u3067\u3001\u30D6\u30ED\u30C3\u30AF\u3092\u30BF\u30C3\u30D7":"\u5DE6\u306E\u300C\u307B\u308B\u300D\u3092\u3048\u3089\u3093\u3067\u3001\u30D6\u30ED\u30C3\u30AF\u3092\u30AF\u30EA\u30C3\u30AF\uFF08\u62BC\u3057\u3064\u3065\u3051\u308B\u3068\u9023\u7D9A\uFF09"}</dd><dt>\u7F6E\u304F</dt><dd>${wn?"\u5DE6\u306E\u9053\u5177\u304B\u3089\u7D20\u6750\u3092\u3048\u3089\u3093\u3067\u3001\u30BF\u30C3\u30D7":"\u5DE6\u306E\u9053\u5177\u304B\u3089\u7D20\u6750\u3092\u3048\u3089\u3093\u3067\u30AF\u30EA\u30C3\u30AF\u3002\u53F3\u30AF\u30EA\u30C3\u30AF\u3067\u3082\u7F6E\u3051\u307E\u3059"}</dd><dt>CODE</dt><dd>\u53F3\u4E0B\u306E\u30B9\u30A4\u30C3\u30C1\u3067\u3001\u4E16\u754C\u306F\u305C\u3093\u3076\u30B3\u30FC\u30C9\u306B\u3002</dd></dl>`),clear:()=>ae("STAGE CLEAR",`<div class="mf c"><h2>Stay hungry,<br>Stay mania.</h2><p class="px">SCORE ${("00000"+rt).slice(-5)}\u3000WORDS ${ft}/10</p><p>\u6700\u5F8C\u307E\u3067\u6B69\u3044\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002<br>\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002</p><p><button type="button" class="btn y" data-open="contact">\u30D5\u30A9\u30FC\u30E0\u3067\u76F8\u8AC7\u3059\u308B</button> <button type="button" class="btn lt" data-x>\u3082\u3046\u5C11\u3057\u6B69\u304F</button></p></div>`,"dk")};Xr.forEach(S=>Kt[S.id]=()=>ae(S.en,`<div class="sv" style="--c:${S.c}"><h2 class="mc">${S.ja}</h2><ul>${S.li.map(O=>`<li><b>${O[0]}</b><span>${O[1]}</span></li>`).join("")}</ul><p><button type="button" class="btn" data-open="contact">\u76F8\u8AC7\u3059\u308B \u2192</button></p></div>`,"side")),Zn.forEach((S,O)=>Kt["w-"+S.id]=()=>{let H=Zn[(O+Zn.length-1)%Zn.length],at=Zn[(O+1)%Zn.length];return`<div class="wkp"><div class="hd"><button type="button" data-open="w-${H.id}">\u25C0 \u524D\u3078</button><p><small>${S.k} ${S.y}</small></p><button type="button" data-open="w-${at.id}">\u6B21\u3078 \u25B6</button></div><h2>${pn(S.t)}</h2><p class="sb">${pn(S.s)}</p>${S.yt?`<button type="button" class="ph" data-yt="${S.yt}"><img src="img/${S.i}" alt="${pn(S.t)} ${pn(S.s)}"><span>\u25B6 \u518D\u751F</span></button>`:S.i?`<div class="ph ${/confid|game|video|app/.test(S.i)?"fit":""}"><img src="img/${S.i}" alt="${pn(S.t)} ${pn(S.s)}"></div>`:`<div class="ph au">${Array.from({length:9},(xt,mt)=>`<i style="--c:${[P.y,P.p,P.sky,P.g,P.r,P.b,"#fff",P.y,P.g][mt]};--d:${mt*.12}s"></i>`).join("")}<span>AUTO POST \u25CF</span></div>`}<p class="ac"><a class="btn y" ${we(S.u)}>${S.a} ${S.u[0]=="#"?"\u2192":"\u2197"}</a><button type="button" class="btn lt" data-open="list">\u5B9F\u7E3E\u306E\u4E00\u89A7</button><button type="button" class="btn lt" data-x>\u8857\u306B\u3082\u3069\u308B</button></p></div>`});let Le=null,ie=null;function Ue(S){if(ie&&ie.w)return;if(sd||S.id=="gacha"||S.id=="contact"){te(S.id);return}let O=S.work&&m.spots.find(mt=>mt.id==S.work),H=O&&O.m,at=new $,xt=new $;if(H){at.copy(H.position),xt.set(0,0,1).applyQuaternion(H.quaternion);let mt=H.geometry.parameters,Gt=Math.tan(o.fov*Math.PI/360);xt.multiplyScalar(Math.max(mt.height/(2*Gt),mt.width/(2*Gt*o.aspect))*1.12)}else{let mt=Math.sign(S.x-Ht(S.z));at.set(S.x,Ne(S.z)+5,S.z),xt.set(-mt*3,3.5,N?26:17)}ie={p:S,c:at,e:xt.add(at),w:1},Pe.fx("jump"),setTimeout(()=>{ie&&(ie.w=0),te(S.id)},620)}function te(S,O){if(!Kt[S])return;z&&Q(!1);let H=Wt("#panel");Mt||(Le=document.activeElement),Mt=S,H.innerHTML='<div class="sh" data-x></div>'+Kt[S](),H.className="on "+(S.startsWith("w-")?"work":"")+(S=="gacha"?" clearbg":""),document.body.classList.add("pn"),Pe.fx("open"),rt+=50,ge(),E.find(mt=>mt.id==S)&&!O&&(l.auto=null,Ot=0),S=="contact"&&$t();let xt=H.querySelector(".cl,.hd button");xt&&xt.focus({preventScroll:!0});try{history.replaceState(null,"","#"+S)}catch{}}function Oe(){if(Mt){Mt=null,Wt("#panel").className="",document.body.classList.remove("pn"),setTimeout(()=>{Mt||(Wt("#panel").innerHTML="")},260);try{history.replaceState(null,"",location.pathname+location.search)}catch{}Le&&Le.focus&&Le.focus({preventScroll:!0})}}Wt("#panel").addEventListener("click",S=>{let O=S.target.closest("[data-x],[data-open],[data-warp],[data-go],[data-spin],[data-booth],[data-yt]");if(!O)return;let H=O.dataset;"x"in H?Oe():H.open?te(H.open):H.warp?W(H.warp):H.go?(S.preventDefault(),te("contact")):"spin"in H?Ye():"booth"in H?O.outerHTML='<iframe src="https://aimania.tech/booth/" title="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B93D" allow="fullscreen"></iframe>':H.yt&&(O.outerHTML=`<div class="ph"><iframe src="https://www.youtube-nocookie.com/embed/${H.yt}?autoplay=1" title="\u6620\u50CF" allow="autoplay;fullscreen;encrypted-media" allowfullscreen></iframe></div>`)});let ve=0,Ge=-1;function Ye(){if(ve)return;ve=.001,Pe.fx("gacha");let S=Wt("#gr");S&&(S.className="gr go")}function $e(S){let O=m.gacha;if(!ve){O.balls.forEach((at,xt)=>{at.position.y=at.userData.p.y});return}ve+=S;let H=ve;if(O.knob.rotation.z=-hl(0,1.1,H)*Math.PI*2,O.balls.forEach((at,xt)=>{let mt=hl(0,.2,H)*(1-hl(1,1.4,H));at.position.y=at.userData.p.y+Math.abs(Math.sin(H*14+xt*2.1))*1.3*mt,at.rotation.x+=S*6*mt}),H>1.1&&!O.drop.visible){Ge=(Ge+1+(Math.random()*(Wr.length-1)|0))%Wr.length;let at=O.cg(Wr[Ge][4]);O.drop.geometry.dispose(),O.drop.geometry=at.geometry,O.drop.visible=!0}if(O.drop.visible){let at=Sn((H-1.1)/.9,0,1);O.drop.position.set(O.pos.x+1.9,1.9+Math.abs(Math.cos(at*Math.PI*2.5))*2.4*(1-at)+.4,O.pos.z+3.6+at*3.4),O.drop.rotation.x=at*9,O.drop.scale.setScalar(1+at*.5)}if(H>2.1){let at=Wr[Ge];ve=0,O.drop.visible=!1,Pe.fx("get"),dt=.5,X(O.pos.x+1.9,2.4,O.pos.z+7,40);let xt=Wt("#gr");xt&&(xt.className="gr get",xt.style.setProperty("--c",at[4]),xt.innerHTML=`<em>${at[0]}</em><small>GET! \uFF0F ${at[1]}</small><b>${at[2]}</b><span>${at[3]}</span><button type="button" class="btn lt" data-open="contact">\u3053\u308C\u306B\u3064\u3044\u3066\u76F8\u8AC7\u3059\u308B \u2192</button>`),rt+=500,ge()}}let y=220,L=new oi(new Fe(.26,.26,.26),new ze,y),F=[];{let S=new Ut,O=new le().makeScale(0,0,0);for(let H=0;H<y;H++)L.setColorAt(H,S.set([P.b,P.y,P.r,P.g,P.p][H%5])),L.setMatrixAt(H,O),F.push({l:0});L.frustumCulled=!1,a.add(L)}let B=0,k=new Ut;function X(S,O,H,at,xt=1,mt){for(let Gt=0;Gt<at;Gt++){let se=F[B=(B+1)%y];L.setColorAt(B,k.set(mt||[P.b,P.y,P.r,P.g,P.p][B%5])),L.instanceColor.needsUpdate=!0,se.x=S,se.y=O,se.z=H;let Te=Math.random()*6.28,Be=2+Math.random()*6*xt;se.vx=Math.cos(Te)*Be,se.vz=Math.sin(Te)*Be,se.vy=4+Math.random()*9*xt,se.l=1.2+Math.random(),se.gy=mt?O-1.4:null}}let J=new le,V=new je,v=new un,x=new $,I=new $;function tt(S,O){for(let H=0;H<y;H++){let at=F[H];if(at.l<=0&&!at.z0)continue;at.l-=S,at.vy-=18*S,at.x+=at.vx*S,at.y+=at.vy*S,at.z+=at.vz*S;let xt=(at.gy==null?Ne(at.z):at.gy)+.14;at.y<xt&&(at.y=xt,at.vy*=-.3,at.vx*=.6,at.vz*=.6);let mt=at.l>0?Math.min(1,at.l*2):0;at.z0=mt>0,J.compose(I.set(at.x,at.y,at.z),V.setFromEuler(v.set(O*5+H,O*4+H,0)),x.setScalar(mt)),L.setMatrixAt(H,J)}L.instanceMatrix.needsUpdate=!0}function W(S){z&&Q(!1);let O=sn.find(at=>at.id==S);if(!O)return;Oe(),Pe.fx("open");let H=Wt("#wipe");H.className="go",setTimeout(()=>{l.z=O.z,l.x=Ht(O.z),l.y=Ne(O.z),l.a=0,l.vy=0,Ot=0,Y=="title"&&K(!1,!0),ut(),H.className="back",setTimeout(()=>H.className="",520)},420)}let st=!0,ut=()=>{st=!0};function K(S,O){Y=="title"&&(Y="play",document.body.classList.add("play"),Wt("#boot").classList.add("bye"),S&&(Pe.start(),it()),re=performance.now(),gt=O?1:0,O||(setTimeout(()=>Nt(wn?"\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u6B69\u3051\u307E\u3059":"\u77E2\u5370\u30AD\u30FC\u30FB\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u3001\u5965\u3078","hp"),1700),setTimeout(()=>Nt(wn?"\u884C\u304D\u305F\u3044\u6240\u3092\u30BF\u30C3\u30D7\u3002\u5DE6\u306E\u9053\u5177\u3067\u3001\u307B\u308B\u30FB\u7F6E\u304F\u3082":"\u884C\u304D\u305F\u3044\u6240\u3092\u30AF\u30EA\u30C3\u30AF\u3002\u5DE6\u306E\u9053\u5177\u3067\u3001\u307B\u308B\u30FB\u7F6E\u304F\u3082","hp"),4600)))}let it=()=>{Wt("#snd").classList.toggle("on",Pe.on),Wt("#snd").setAttribute("aria-pressed",Pe.on),Wt("#snd span").textContent=Pe.on?"ON":"OFF"},gt=0;Wt("#go").addEventListener("click",()=>K(Wt("#se").checked)),Wt("#snd").addEventListener("click",()=>{Pe.on?Pe.stop():Pe.start(),it()}),Wt("#mapb").addEventListener("click",()=>Q(!z)),Zr("[data-ov]").forEach(S=>S.addEventListener("click",()=>{let O=S.dataset.ov;Q(!1),O!="x"&&te(O)})),Wt("#helpb").addEventListener("click",()=>te("help")),Wt("#cta").addEventListener("click",()=>{Y=="title"&&K(!1,!0),te("contact")}),Wt("#logo").addEventListener("click",()=>W("start")),Wt("#code").addEventListener("click",()=>bt(!j));function bt(S){j=S?1:0,Wt("#code").classList.toggle("on",!!j),Wt("#code").setAttribute("aria-checked",!!j),Wt("#code b").textContent=j?"ON":"OFF",document.body.classList.toggle("codeon",!!j),Pe.fx("code"),lt=1,j&&(nt=0)}let U={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"},ct=S=>/INPUT|TEXTAREA|SELECT/.test(S.target.tagName);addEventListener("keydown",S=>{if(S.key=="Escape"){z?Q(!1):Oe();return}if(!(ct(S)||S.metaKey||S.ctrlKey||S.altKey)){if(Y=="title"){S.key=="Enter"&&document.activeElement==document.body&&K(Wt("#se").checked);return}if(Mt){Mt.startsWith("w-")&&(S.key=="ArrowLeft"||S.key=="ArrowRight")&&(Zr("#panel .hd button")[S.key=="ArrowLeft"?0:1].click(),S.preventDefault());return}U[S.code]?(kt[U[S.code]]=1,Ot=0,S.preventDefault()):S.code=="Space"&&!/BUTTON|A/.test(document.activeElement.tagName)?(vt(),S.preventDefault()):S.key=="Enter"&&Tt&&!z&&!/BUTTON|A/.test(document.activeElement.tagName)?(Ue(Tt),S.preventDefault()):S.key=="m"?Q(!z):S.key=="c"?bt(!j):S.key>="1"&&S.key<="9"&&ns(+S.key-1)}}),addEventListener("keyup",S=>{U[S.code]&&(kt[U[S.code]]=0)}),addEventListener("blur",()=>{Bt=!1;for(let S in kt)kt[S]=0;_t.on=!1});function vt(){l.y<=(l.g||0)+.08&&(l.vy=9.6,Pe.fx("jump"))}addEventListener("wheel",S=>{if(Y=="title"){S.deltaY>20&&K(Wt("#se").checked);return}if(Mt||z)return;let O=Sn(S.deltaY*(S.deltaMode?30:1),-240,240);Ot=Sn(Ot+O*.028,-26,26)},{passive:!0}),i.addEventListener("pointerdown",S=>{if(!(Y!="play"||Mt||z||ie)){if(S.pointerType=="mouse"){ee=S.clientX,Ie=S.clientY,Bt=S.button==2?2:Jt?1:!1,rn=.32,di(ee,Ie,S.button==2,!0);return}_t.on=!0,_t.id=S.pointerId,_t.sx=S.clientX,_t.sy=S.clientY,_t.x=_t.y=_t.m=0;try{i.setPointerCapture(S.pointerId)}catch{}}}),i.addEventListener("pointermove",S=>{if(!_t.on||S.pointerId!=_t.id)return;let O=S.clientX-_t.sx,H=S.clientY-_t.sy,at=Math.hypot(O,H);if(_t.m=Math.max(_t.m,at),at<8){_t.x=_t.y=0;return}let xt=Math.min(1,at/60);_t.x=O/at*xt,_t.y=H/at*xt,Ot=0;let mt=Wt("#joy");mt.style.transform=`translate(${_t.sx-55}px,${_t.sy-55}px)`,mt.classList.add("on"),mt.firstElementChild.style.transform=`translate(${_t.x*34}px,${_t.y*34}px)`}),addEventListener("pointerup",()=>Bt=!1);let St=S=>{if(_t.on){if(_t.on=!1,Wt("#joy").classList.remove("on"),_t.m<8){let O=null,H=34;E.forEach(at=>{if(at.sx==null||!at.vis)return;let xt=Math.hypot(at.sx-S.clientX,at.sy+40-S.clientY);xt<H&&(H=xt,O=at)}),O?Ue(O):di(S.clientX,S.clientY,!1,!0)}_t.x=_t.y=0}};i.addEventListener("pointerup",St),i.addEventListener("pointercancel",St);let At=0,It=Wt("#fwd");["pointerdown"].forEach(S=>It.addEventListener(S,O=>{At=1,O.preventDefault()})),["pointerup","pointercancel","pointerleave"].forEach(S=>It.addEventListener(S,()=>At=0)),Wt("#jmp").addEventListener("pointerdown",S=>{S.preventDefault(),vt()});function $t(){let S=Wt("#panel form"),O=at=>S.elements[at].value.trim(),H=Wt("#panel .msg");S.addEventListener("submit",at=>{if(at.preventDefault(),O("_honey"))return;let xt=S.querySelector("[type=submit]");xt.disabled=!0,xt.textContent="\u9001\u4FE1\u4E2D\u2026";let mt="\u304A\u540D\u524D: "+O("name")+`
\u4F1A\u793E\u540D: `+(O("org")||"\uFF08\u672A\u8A18\u5165\uFF09")+`
\u30E1\u30FC\u30EB: `+O("mail")+`
\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9: `+O("kind")+`
\u5E0C\u671B\u6642\u671F: `+O("when")+`

\u3054\u76F8\u8AC7\u5185\u5BB9:
`+(O("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"),Gt=()=>{xt.disabled=!1,xt.textContent="\u9001\u4FE1\u3059\u308B \u2192",H.className="msg ng",H.innerHTML=`\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u304A\u624B\u6570\u3067\u3059\u304C <a href="mailto:info@aimania.tech?subject=${encodeURIComponent("AI mania inc. \u3078\u306E\u3054\u76F8\u8AC7")}&body=${encodeURIComponent(mt)}">info@aimania.tech</a> \u3078\u30E1\u30FC\u30EB\u3067\u304A\u9001\u308A\u304F\u3060\u3055\u3044\u3002`};fetch("https://formsubmit.co/ajax/info@aimania.tech",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"\u3010AI mania inc.\u3011\u3054\u76F8\u8AC7\uFF08"+O("kind")+"\uFF09",_template:"table",_captcha:"false",\u304A\u540D\u524D:O("name"),\u4F1A\u793E\u540D:O("org")||"\uFF08\u672A\u8A18\u5165\uFF09",email:O("mail"),\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9:O("kind"),\u5E0C\u671B\u6642\u671F:O("when"),\u3054\u76F8\u8AC7\u5185\u5BB9:O("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"})}).then(se=>se.json()).then(se=>{se&&String(se.success)=="true"?(S.hidden=!0,H.className="msg ok",H.textContent="\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u3054\u76F8\u8AC7\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30E1\u30FC\u30EB\u3067\u3054\u9023\u7D61\u3057\u307E\u3059\u3002",Pe.fx("clear")):Gt()}).catch(Gt)})}let yt=[[Xt.brick,"#D8573F","\u308C\u3093\u304C"],[Xt.plank,"#C08A50","\u6728\u306E\u677F"],[Xt.stone,"#9A9DA4","\u77F3"],[Xt.grass,"#7DB046","\u8349"],[Xt.glass,"#BFE6F5","\u30AC\u30E9\u30B9"],[Xt.con,P.y,"\u9EC4"],[Xt.con,P.b,"\u9752"]],Jt=0,Bt=!1,Pt=2,ee=0,Ie=0,rn=0,wi=0,es=-9,Jr=(S,O)=>"#"+new Ut(S).multiplyScalar(O).getHexString(),Kr=S=>`<svg viewBox="0 0 24 24"><path d="M12 2l9 5-9 5-9-5z" fill="${S}"/><path d="M3 7l9 5v10l-9-5z" fill="${Jr(S,.62)}"/><path d="M21 7l-9 5v10l9-5z" fill="${Jr(S,.38)}"/></svg>`;Wt("#tools").innerHTML='<button type="button" class="on" aria-label="\u3042\u308B\u304F"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-3 7z" fill="#FFD21F" stroke="#1D1D1F"/></svg><span>\u3042\u308B\u304F</span></button><button type="button" aria-label="\u307B\u308B"><svg viewBox="0 0 24 24"><path d="M4 21l-1-1L14 8l2 2z" fill="#B07A45"/><path d="M7 3c6-1 12 4 14 13l-2 1C16 10 12 7 6 6z" fill="#7CCBEE" stroke="#1D1D1F"/></svg><span>\u307B\u308B</span></button>'+yt.map(S=>`<button type="button" aria-label="${S[2]}\u3092\u7F6E\u304F">${Kr(S[1])}<span>${S[2]}</span></button>`).join("");let ns=S=>{Jt=S,S>1&&(Pt=S),Zr("#tools button").forEach((O,H)=>O.classList.toggle("on",S==H))};Wt("#tools").addEventListener("click",S=>{let O=S.target.closest("button");O&&ns(Zr("#tools button").indexOf(O))});let Ze=new He;{let S=new Pn({color:new Ut(1.6,1.6,1.6)});for(let O=0;O<3;O++)for(let H=-1;H<2;H+=2)for(let at=-1;at<2;at+=2){let xt=new pe(new Fe(O==0?1.06:.05,O==1?1.06:.05,O==2?1.06:.05),S);xt.position.setComponent((O+1)%3,H*.515),xt.position.setComponent((O+2)%3,at*.515),Ze.add(xt)}Ze.visible=!1,a.add(Ze)}{let S=new He,O=xt=>new ze({color:xt}),H=new pe(new Fe(.12,1.25,.12),O("#8A5A36")),at=new pe(new Fe(.16,.2,1),O("#7CCBEE"));at.position.y=.6,S.add(H,at),S.position.set(0,.25,.42),S.rotation.x=.7,S.traverse(xt=>xt.castShadow=!0),M.userData.ar[1].add(S)}let bn=new Rr,js=new Vt;function is(S,O){js.set(S/innerWidth*2-1,1-O/innerHeight*2),bn.setFromCamera(js,o);let H=m.yard.ray(bn.ray.origin,bn.ray.direction,l.z,{z:l.z+2,y:l.y+2.4}),at=null,xt=H?H.t+.6:1e9;if(m.spots.forEach(Gt=>{if(!Gt.m||!Gt.m.visible||Math.abs(Gt.z-l.z)>50)return;let se=bn.intersectObject(Gt.m)[0];se&&se.distance<xt&&(xt=se.distance,at=Gt)}),at)return{spot:at};if(!H)return null;let mt=m.yard.cell(H);return{h:H,c:mt,ok:mt.c.distanceTo(C.set(l.x,l.y+1,l.z))<13.5}}function di(S,O,H,at){let xt=is(S,O);if(xt){if(xt.spot){if(at){let mt=E.find(Gt=>Gt.work==xt.spot.id);mt&&Ue(mt)}return}if(Jt==0&&!H){if(at){let mt=xt.h.t;l.auto={x:bn.ray.origin.x+bn.ray.direction.x*mt,z:bn.ray.origin.z+bn.ray.direction.z*mt,s:0},Ot=0,X(l.auto.x,bn.ray.origin.y+bn.ray.direction.y*mt,l.auto.z,5,.25,"#FFD21F")}return}if(!xt.ok){at&&Bi-es>3&&(es=Bi,Nt("\u3082\u3046\u5C11\u3057\u8FD1\u3065\u304F\u3068\u3001\u3055\u308F\u308C\u307E\u3059"));return}if(wi=1,l.a=Math.atan2(xt.c.c.x-l.x,xt.c.c.z-l.z),Jt==1&&!H){let mt=m.yard.dig(xt.h);m.yard.mow(mt.c.x,mt.c.y+.5,mt.c.z),Pe.fx("dig"),X(mt.c.x,mt.c.y,mt.c.z,14,.42,mt.m==Xt.grass?"#8C5E3A":mt.col),rt+=10,mt.m==Xt.gem&&(rt+=300,Pe.fx("get"),X(mt.c.x,mt.c.y,mt.c.z,26,.8,mt.col),Nt("\u5149\u308B\u77F3\u3092\u898B\u3064\u3051\u305F\uFF01\u3000+300")),ge()}else{let mt=yt[(Jt>1?Jt:Pt)-2],Gt=xt.c.nr,se=xt.c.c.clone(),Te=xt.c.sz,Be=Math.abs(Gt.x)>.7?Te[0]:Math.abs(Gt.y)>.7?Te[1]:Te[2];if(se.addScaledVector(Gt,Be/2+.5),Math.abs(se.x-l.x)<.95&&Math.abs(se.z-l.z)<.95&&se.y>l.y-.4&&se.y<l.y+2.2)return;m.yard.add({x:se.x,y:se.y,z:se.z,w:1,h:1,d:1,c:mt[1],m:mt[0],g:0}),Pe.fx("put"),rt+=10,ge()}}}document.addEventListener("click",S=>{let O=S.target.closest("button");O&&S.detail>0&&!O.closest("#panel")&&O.blur()}),i.addEventListener("contextmenu",S=>S.preventDefault()),addEventListener("pointermove",S=>{ee=S.clientX,Ie=S.clientY,S.pointerType=="mouse"&&(Ze._m=S.target==i)});let ss=0;function jr(S){if(wi=Math.max(0,wi-S*4.5),Bt&&Y=="play"&&!Mt&&!z&&(rn-=S,rn<=0&&(rn=.2,di(ee,Ie,Bt==2,!1))),ss-=S,ss<=0&&(ss=.045,Ze.visible=!1,Ze._m&&Y=="play"&&!Mt&&!z&&!ie)){let O=is(ee,Ie);i.style.cursor=O&&O.spot||Jt==0?"pointer":O&&O.ok?"crosshair":"",O&&O.ok&&Jt&&(Ze.visible=!0,Ze.position.copy(O.c.c),Ze.quaternion.copy(O.c.q),Ze.scale.set(...O.c.sz.map(H=>Math.max(H,.12))))}}let Ai=new $,Qr=new $,Jn=new $,Kn=new $,ul=(S,O)=>z||Math.abs(S-l.z+8)<O,ta=0,ea=0;addEventListener("pointermove",S=>{ta=S.clientX/innerWidth-.5,ea=S.clientY/innerHeight-.5});let Bi=0,T=performance.now(),z=!1,ot=[17,11,8,17,14,15,10,15,8,19],et=sn.map((S,O)=>{let H=document.createElement("button");H.type="button",H.className="pin ovp"+(O%2?" dn":""),H.innerHTML=`<small>${S.n}</small><span>${S.t}</span>`,H.style.setProperty("--c",[P.y,P.sky,P.p,P.b,P.r,P.g,P.p,P.y,P.sky,P.r][O]),H.addEventListener("click",()=>{Q(!1),W(S.id)}),Wt("#tags").append(H);let at=[-6,-33,-60,-95,-121,-144,-158,-203,-250,-279][O];return{b:H,s:S,z:at,i:O}});function Q(S){S!=z&&(S&&(Oe(),Y=="title"&&K(!1,!0)),z=S,Ot=0,document.body.classList.toggle("ov",S),Pe.fx("open"),Wt("#mapb").textContent=S?"\u3082\u3069\u308B":"\u5168\u4F53\u56F3",ge())}function Et(){et.forEach(S=>{let O=z;if(O){let H=S.i%2,at=N;C.set(Ht(S.z)+(at?H?19:-19:H?20:0),Ne(S.z)+(at?2:H?-6:ot[S.i]+3),S.z).project(o);let xt=(C.x*.5+.5)*innerWidth,mt=(-C.y*.5+.5)*innerHeight,Gt=(S.b.offsetWidth||120)/2+6;S.b.style.transform=`translate(${Sn(xt,Gt,innerWidth-Gt)|0}px,${mt+(H&&!at?16:-12)|0}px) translate(-50%,${H&&!at?0:-100}%)`}S.b._v!=O&&(S.b._v=O,S.b.classList.toggle("on",O),S.b.tabIndex=O?0:-1),S.b.classList.toggle("nr",O&&S.i==Rt)})}function Ft(S){Bi+=S;let O=Bi,H=0,at=0;if(Y=="play"&&!Mt&&!z&&!ie&&gt>.35&&(H=(kt.r||0)-(kt.l||0)+_t.x,at=(kt.d||0)-(kt.u||0)+_t.y-At,!H&&!at&&Math.abs(Ot)>.2)){let pt=Math.sign(Ot);at=-pt*Sn(Math.abs(Ot)/3,.4,1.5);let xe=Ht(l.z-pt*2);H=Sn((xe-l.x)*.6,-.8,.8),Ot-=pt*Math.min(Math.abs(Ot),Math.abs(at)*8.6*S)}if(l.auto&&Y=="play"&&!Mt&&!z&&!ie)if(H||at)l.auto=null;else{let pt=l.auto,xe=pt.far?Math.max(pt.z,l.z-4):pt.z,Tn=(pt.far?Ht(l.z-4):pt.x)-l.x,En=xe-l.z,mn=Math.hypot(Tn,En);if((pt.far?l.z-pt.z:mn)<.5)l.auto=null;else{let zi=pt.far?1.9:1.35;H=Tn/mn*zi,at=En/mn*zi,pt.s=Math.hypot(l.x-(pt.px??1e9),l.z-(pt.pz??1e9))<S*1.2?pt.s+S:0,pt.px=l.x,pt.pz=l.z,pt.s>.35&&pt.s<.35+S*1.5&&vt(),pt.s>1.3&&(l.auto=null)}}let xt=Math.hypot(H,at);xt>1&&Math.abs(Ot)<=.2&&!l.auto&&(H/=xt,at/=xt);let mt=8.6;l.vx=ui(l.vx||0,H*mt,1-Math.exp(-S*10)),l.vz=ui(l.vz||0,at*mt,1-Math.exp(-S*10));let Gt=m.yard,se=Sn(l.x+l.vx*S,-34,34),Te=Sn(l.z+l.vz*S,-296,23);m.solids.forEach(pt=>{if(pt[2]>1.45||pt[3])return;let xe=se-pt[0],an=Te-pt[1],Tn=Math.hypot(xe,an),En=pt[2]+.5;Tn<En&&Tn>.01&&(se=pt[0]+xe/Tn*En,Te=pt[1]+an/Tn*En)}),Y=="play"&&!Gt.wall(l.x,l.z,l.y)&&(Gt.wall(se,l.z,l.y)&&(se=l.x),Gt.wall(se,Te,l.y)&&(Te=l.z)),l.x=se,l.z=Te;let Be=Math.hypot(l.vx,l.vz)/mt,Qt=Y=="play"?Gt.floor(l.x,l.z,l.y+1.32):Ne(l.z);if(l.vy-=26*S,l.y+=l.vy*S,l.y<Qt&&(l.y=l.y<Qt-.02&&l.vy<=0?ui(l.y,Qt,1-Math.exp(-S*24)):Qt,l.y>Qt-.03&&(l.y=Qt),l.vy=0),l.g=Qt,l.y<Ne(l.z)-20){let pt=sn[Rt];l.z=pt.z,l.x=Ht(l.z),l.y=Ne(l.z)+7,l.vy=0,Ot=0,st=!0,Nt("\u304A\u3063\u3068\uFF01\u3000\u5CF6\u304B\u3089\u843D\u3061\u307E\u3057\u305F")}if(Be>.08){let xe=Math.atan2(l.vx,l.vz)-l.a;xe=Math.atan2(Math.sin(xe),Math.cos(xe)),l.a+=xe*(1-Math.exp(-S*12))}M.position.set(l.x,l.y,l.z),M.rotation.y=l.a,l.walk+=S*Math.max(.4,Be),Xc(M,l.walk,Be),l.y>Qt+.1?M.userData.ar.forEach((pt,xe)=>pt.rotation.z=(xe?1:-1)*1.2):M.userData.ar.forEach(pt=>pt.rotation.z=0),wi>0&&(M.userData.ar[1].rotation.x=-2.3*Math.sin(wi*Math.PI)),jr(S),g(l.z),w.forEach((pt,xe)=>{let an=z||Math.abs(pt.z-l.z)<62;if(pt.r.visible=an,!an)return;let Tn=O*.5+pt.o,En=Math.max(0,Math.sin(Tn*1.3));pt.r.position.x=pt.hx+Math.sin(Tn)*1.1,pt.r.position.z=pt.z+Math.cos(Tn*.7)*.8;let mn=Math.hypot(l.x-pt.r.position.x,l.z-pt.r.position.z);pt.r.rotation.y=mn<6?Math.atan2(l.x-pt.r.position.x,l.z-pt.r.position.z):Math.sin(Tn*.6)*1.4,Xc(pt.r,O+pt.o,mn<6?0:.5),pt.d=mn,mn<6?pt.r.position.y=Ne(pt.z)+Math.abs(Math.sin(O*6+xe))*.22:pt.r.position.y=Ne(pt.z)}),m.coins.forEach((pt,xe)=>{pt.visible&&(pt.rotation.y=O*3+xe*.4,Math.abs(pt.position.z-l.z)<1.3&&Math.abs(pt.position.x-l.x)<1.4&&Math.abs(pt.position.y-l.y-.9)<1.7&&Y=="play"&&(pt.visible=!1,rt+=100,ge(),Pe.fx("coin"),X(pt.position.x,pt.position.y,pt.position.z,5,.4)))}),m.cards.forEach((pt,xe)=>{!pt.on&&l.z<pt.z+1.6&&Y=="play"&&l.z>pt.z-14&&(pt.on=!0,ft++,rt+=200,ge(),Pe.fx("card"),Nt(`<small>No.${xe+1} ${Js[xe][0]}</small>${Js[xe][2]}`,"wd"),ft==10&&setTimeout(()=>{p.visible=!0,Nt("10\u306E\u3053\u3068\u3070\u3001\u305C\u3093\u3076\u96C6\u3081\u305F\uFF01\u3000\u738B\u51A0\u3092\u3069\u3046\u305E","big"),Pe.fx("get"),X(l.x,l.y+2,l.z,80,1.2),rt+=1e3,ge()},900)),pt.t=ui(pt.t,pt.on?1:0,1-Math.exp(-S*5)),pt.g.rotation.y=pt.ry+pt.t*Math.PI*2*(pt.on,1)-(pt.t<.99&&pt.on,0),pt.g.position.y=2.55+Math.sin(O*1.6+xe)*.1+Math.sin(pt.t*Math.PI)*.8}),m.anim.forEach(pt=>pt(O,S,ul)),$e(S),tt(S,O),m.clouds.visible=!z,m.clouds.position.x=Math.sin(O*.02)*7;let ue=N,Je=b.ch*(ue?1.25:1),me=b.cd*(ue?1.12:1),Ee=Ht(l.z-12);if(Jn.set(ui(l.x,Ht(l.z),.55)+ta*2.4,l.y*.8+Ne(l.z-4)*.2+Je-ea*1.4,l.z+me),Kn.set(ui(l.x,Ee,.55),l.y+b.cl,l.z-9),Tt&&Tt.id=="gacha"&&Mt=="gacha"&&(Jn.set(m.gacha.pos.x+(ue?0:4),7.4,m.gacha.pos.z+(ue?33:25)),Kn.set(m.gacha.pos.x-(ue?0:5.2),ue?2:7,m.gacha.pos.z)),ie&&(!ie.w&&Mt!=ie.p.id?ie=null:(Jn.copy(ie.e),Kn.copy(ie.c))),z)if(ue)Jn.set(48,205,78),Kn.set(0,0,-118);else{let pt=Math.max(1,1.72/o.aspect);Jn.set(148*pt,186*pt,28),Kn.set(-6,-8,-126)}if(Y=="title"){let pt=sd?0:O*.1;Jn.set(ue?20:33+Math.sin(pt)*4,ue?30:20+Math.sin(pt*.8)*2,ue?44:31+Math.cos(pt)*3),Kn.set(ue?-6:-43,ue?8:4,ue?-40:-42)}else gt<1&&(gt=Math.min(1,gt+S/1.9));let An=st?1:1-Math.exp(-S*(Y=="title"?1.4:gt<1?2.2:z?3.4:ie?6.5:4.2));Ai.lerp(Jn,An),Qr.lerp(Kn,An),st=!1,o.position.copy(Ai),Ct>0&&(Ct-=S,o.position.x+=Math.sin(O*70)*Ct*.3),o.lookAt(Qr),o.updateMatrixWorld(),h.color.copy(b.sc),h.intensity=b.si;let Qs=Math.round(l.x/2)*2,Zc=Math.round((l.z-15)/2)*2;h.target.position.set(Qs,l.y,Zc);let dl=b.sd.y<.3?C.copy(b.sd).setY(.32).normalize():b.sd;h.position.set(Qs+dl.x*95,l.y+dl.y*95,Zc+dl.z*95),c.color.copy(b.hc),c.groundColor.copy(b.gc),c.intensity=b.hi,m.shade.night.value=Math.max(b.night,b.sunset*.55),m.shade.time.value=O;let tr=z||ie||Y=="title"?1e4:l.z;m.shade.cut.value.set(tr,l.y),m.boards.forEach(pt=>pt.visible=pt.position.z<tr+4.5),m.cards.forEach(pt=>pt.g.visible=pt.z<tr+7),m.gacha.balls.forEach(pt=>pt.visible=m.gacha.pos.z<tr+4),m.gacha.knob.visible=m.gacha.pos.z<tr+6,m.clouds.userData.mat.emissiveIntensity=.18*(1-b.night)+.02,f.intensity=_.intensity=b.night*95,u.intensity=b.night*16,f.position.set(Ht(l.z-10)-5,6,l.z-9),_.position.set(Ht(l.z-3)+5,6,l.z-4),u.position.set(l.x,l.y+3.4,l.z+1.5);let Qe=d.S,rs=d.F;Qe.top.value.copy(b.top),Qe.mid.value.copy(b.mid),Qe.bot.value.copy(b.bot),Qe.sunDir.value.copy(b.sd),Qe.sunCol.value.copy(b.sc),Qe.hero.value.set(l.x,l.y+1,l.z),Qe.fogD.value=z?4e-4:b.fog*(Y=="title"?.6:1),Qe.pale.value=z?.55:0,(Y=="title"||z)&&(Qe.bot.value.set("#DCDCD6"),Qe.mid.value.set("#78B6E2"),Qe.top.value.set("#2C7FCB")),Qe.night.value=b.night,Qe.sunset.value=b.sunset,Qe.wet.value=b.wet,Qe.time.value=O,lt&&(nt+=(j?1:-1)*S*(30+Math.abs(nt)*1.8),j&&nt>420&&(nt=420,lt=0),!j&&nt<=0&&(nt=0,lt=0),!j&&nt>150&&(nt=150)),Qe.codeR.value=nt,Qe.codeOn.value=nt>0?1:0,rs.codeOn.value=nt>40?1:0,dt=Math.max(0,dt-S*1.8),rs.flash.value=dt*.7,rs.time.value=O;{let pt=1-b.night;d.Y.amt.value=(Y=="title"?1.15:.95)*(z?0:1)*(.25+.75*pt),rs.rayC.value.copy(b.sc).multiplyScalar(1.15),b.night>.5&&rs.rayC.value.set("#5B4FB0")}rs.bloom.value=ui(.18,.34,b.night)+(nt>40?.2:0);let er=0;if(sn.forEach((pt,xe)=>{l.z<=pt.z+3&&(er=xe)}),er!=Rt&&Y=="play"){Rt=er;let pt=sn[er],xe=Wt("#stg");if(xe.innerHTML=`<small>${pt.n}</small><b>${pn(pt.e)}</b><span>${pt.t}</span>`,xe.classList.remove("on"),xe.offsetWidth,xe.classList.add("on"),Wt("#h-n").textContent=pt.n,Pe.zone(er),pt.id=="contact"&&!ht){ht=!0,Pe.fx("clear");for(let an=0;an<9;an++)setTimeout(()=>{X(Ht(-279)+(an%3-1)*8,Ne(-279)+11+an%2*4,-281,24,1.3),an%3==0&&Pe.fx("get")},an*420);setTimeout(()=>{!Mt&&!z&&te("clear")},4600)}}{let pt=0;for(;pt<sn.length-1&&l.z<=sn[pt+1].z;)pt++;let xe=sn[pt],an=sn[pt+1],Tn=Sn((pt+(an?Sn((xe.z-l.z)/(xe.z-an.z),0,1):0))/(sn.length-1),0,1);Wt("#rail").style.setProperty("--p",Tn.toFixed(4));{let En=sn[Rt+1],mn=(l.auto&&l.auto.far?1:0)+"|"+Rt,zi=Wt("#next");zi._k!=mn&&(zi._k=mn,zi.hidden=!En,En&&(zi.innerHTML=mn[0]=="1"?"<b>\u25A0</b>\u3068\u307E\u308B":`\u3064\u304E\u3078<span>${G[Rt+1]}</span><b>\u25B6</b>`))}Wt("#rail")._c!=Rt&&(Wt("#rail")._c=Rt,Zr("#rail li").forEach((En,mn)=>{En.classList.toggle("on",mn==Rt),En.classList.toggle("done",mn<Rt)}))}qt(),Et()}let wt=[];E.forEach(S=>S.z_=S.z);let Lt=[...E].sort((S,O)=>O.z-S.z);function qt(){let S=innerWidth,O=innerHeight,H=null,at=1e9;wt.length=0;let xt=S<760?86:64;if(Lt.forEach(mt=>{let Gt=Math.hypot(mt.x-l.x,mt.z-l.z);if(Gt<mt.r&&mt.z<l.z+4){let Be=Gt-(mt.small?0:3);Be<at&&(at=Be,H=mt)}C.copy(mt.v).project(o);let se=mt.small?24:mt.work?44:62,Te=Y=="play"&&!Mt&&!z&&!ie&&C.z<1&&l.z-mt.z<se&&l.z-mt.z>-7&&Math.abs(C.x)<.97&&C.y>-.9&&gt>.5;if(Te){mt.w_||(mt.w_=mt.el.offsetWidth,mt.h_=mt.el.offsetHeight+14);let Be=Sn(1.08-(l.z-mt.z)/95,.7,1),Qt=mt.w_*Be/2,ue=mt.h_*Be,Je=Sn((C.x*.5+.5)*S,Qt+8,S-Qt-8),me=(-C.y*.5+.5)*O-12;me-ue<xt||wt.some(Ee=>Math.abs(Ee[0]-Je)<Ee[2]+Qt+4&&me-ue<Ee[1]&&me>Ee[1]-Ee[3])?Te=!1:(wt.push([Je,me,Qt,ue]),mt.sx=Je,mt.sy=me,mt.el.style.transform=`translate(${Je|0}px,${me|0}px) translate(-50%,-100%) scale(${Be.toFixed(2)})`)}mt.vis=Te,mt.el._v!=Te&&(mt.el._v=Te,mt.el.classList.toggle("on",Te))}),H!=Tt){Tt&&Tt.el.classList.remove("nr"),Tt=H,Tt&&Tt.el.classList.add("nr");let mt=Wt("#act");mt.classList.toggle("on",!!Tt),Tt&&(mt.innerHTML=wn?`<b>\u306F\u3044\u308B</b>${pn(Tt.l)}`:`<kbd>Enter</kbd>${pn(Tt.l)}`)}Wt("#act").classList.toggle("on",!!Tt&&!Mt&&!z&&Y=="play"),w.forEach(mt=>{let Gt=mt.r.visible&&mt.d<9&&!Mt&&!z&&Y=="play";Gt&&(C.set(mt.r.position.x,mt.r.position.y+3.1,mt.r.position.z).project(o),mt.el.style.transform=`translate(${Sn((C.x*.5+.5)*S,64,S-64)|0}px,${(-C.y*.5+.5)*O|0}px) translate(-50%,-100%)`),mt.el._v!=Gt&&(mt.el._v=Gt,mt.el.classList.toggle("on",Gt))})}Wt("#next").addEventListener("click",()=>{if(l.auto&&l.auto.far){l.auto=null;return}let S=sn[Rt+1];S&&(Ot=0,l.auto={far:1,z:S.z+.4,s:0})}),Wt("#wk").addEventListener("click",()=>{Y=="title"&&K(!1,!0),te("list")}),Wt("#act").addEventListener("click",()=>Tt&&Ue(Tt));let Yt=0,he=0,zt=0,ce=0,Ae=[...m.boards];function ye(){requestAnimationFrame(ye);let S=performance.now(),O=Math.min(.05,(S-T)/1e3);if(T=S,!document.hidden){if(Ft(O),((ce++&1)==0||st)&&(t.shadowMap.needsUpdate=!0),Ae.length&&ce%3==0){let H=Ae[0].material.map,at=H.image;at&&at.complete!==!1&&at.width?(t.initTexture(H),Ae.shift()):Ae.push(Ae.shift())}if(d.render(a,o,A),!cl.has("shot")&&(Yt+=S-(ye.p||S),ye.p=S,he++,he==45)){let H=Yt/45;he=Yt=0,H>24&&zt<5&&(zt++,q*=1.28,Z(),zt==3&&(h.shadow.mapSize.set(1024,1024),h.shadow.map&&h.shadow.map.dispose(),h.shadow.map=null))}}}window.__w={P:l,step:Ft,render:()=>{t.shadowMap.needsUpdate=!0,d.render(a,o,A)},go(S,O){l.z=S,l.x=Ht(S)+(O||0),l.y=Ne(S),st=!0},start:K,hit:di,aim:is,setTool:ns,yard:m.yard,open:te,close:Oe,setCode:bt,spin:Ye,over:Q,code(S){nt=S,lt=0,j=S>0?1:0},title(){},info:()=>[t.info.render,m.count,m.yard.n],cam:o,poi:E,skip(){gt=1}},Ft(.016),st=!0,Ft(.016),t.shadowMap.needsUpdate=!0,d.render(a,o,A),r(100),setTimeout(()=>{Wt("#boot").classList.add("rdy");let S=decodeURIComponent(location.hash.slice(1));if(!cl.has("shot")&&S&&(Kt[S]||sn.some(O=>O.id==S))){let O=sn.find(H=>H.id==(S.startsWith("w-")||S=="list"?"works":Xr.some(at=>at.id==S)?"services":S));O&&(l.z=O.z,l.x=Ht(O.z),l.y=Ne(O.z),ut()),K(!1,!0),Kt[S]&&setTimeout(()=>te(S),500)}},250),cl.has("shot")||ye()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
