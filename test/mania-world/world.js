(()=>{var ih=0,wl=1,sh=2;var Yi=1,rh=2,Fs=3,Li=0,dn=1,Un=2,$i=0,Ns=1,Al=2,El=3,Cl=4,ah=5;var Zi=100,oh=101,lh=102,ch=103,hh=104,uh=200,dh=201,fh=202,ph=203,Rl=204,Il=205,mh=206,gh=207,xh=208,_h=209,vh=210,yh=211,Mh=212,Sh=213,bh=214,fa=0,pa=1,ma=2,ys=3,ga=4,xa=5,_a=6,va=7,Ha=0,Th=1,wh=2,On=0,Pl=1,Ll=2,Dl=3,Fl=4,Nl=5,Ul=6,Ol=7;var Bl=300,mi=301,Di=302,mr=303,gr=304,Ms=1e3,Jn=1001,ya=1002,me=1003,Wa=1004;var zl=1005;var $e=1006,Ah=1007;var gi=1008;var an=1009,kl=1010,Gl=1011,Us=1012,Xa=1013,Xn=1014,je=1015,An=1016,qa=1017,Ya=1018,Ji=1020,Vl=35902,Hl=35899,Wl=1021,Xl=1022,En=1023,jn=1026,ii=1027,$a=1028,Za=1029,Fi=1030,Ja=1031;var Ka=1033,xr=33776,_r=33777,vr=33778,yr=33779,ja=35840,Qa=35841,to=35842,eo=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,Mr=37490,oo=37491,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,_o=37817,vo=37818,yo=37819,Mo=37820,So=37821,bo=36492,To=36494,wo=36495,Ao=36283,Eo=36284,Sr=36285,Co=36286;var js=2300,Ma=2301,ha=2302,gl=2303,xl=2400,_l=2401,vl=2402;var Eh=3200;var Ro=0,Ch=1,xi="",Ke="srgb",Qs="srgb-linear",tr="linear",ve="srgb";var ua=7680;var Rh=519,Ih=512,Ph=513,Lh=514,ql=515,Dh=516,Fh=517,Yl=518,$l=519,Nh=35044;var Zl="300 es",Ln=2e3,Ss=2001;function Iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Pu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pu.Float16Array=Float16Array);function Lu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uh(){let i=bs("canvas");return i.style.display="block",i}var Ac={},Ts=null;function Jl(...i){let t="THREE."+i.shift();Ts?Ts("log",t,...i):console.log(t,...i)}function Oh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Oh(i);let t="THREE."+i.shift();if(Ts)Ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Oh(i);let t="THREE."+i.shift();if(Ts)Ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in Ac||(Ac[t]=!0,jt(...i))}function Bh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zh={[fa]:fa,[ma]:_a,[ga]:ga,[ys]:xa,[pa]:pa,[_a]:ma,[va]:va,[xa]:ys},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qo=Math.PI/180,Sa=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function Yo(i,t,e){return(1-e)*i+e*t}function Io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nc=class nc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nc.prototype.isVector2=!0;var $t=nc,Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],u=n[s+1],f=n[s+2],_=n[s+3],h=r[a+0],m=r[a+1],d=r[a+2],M=r[a+3];if(_!==M||l!==h||u!==m||f!==d){let p=l*h+u*m+f*d+_*M;p<0&&(h=-h,m=-m,d=-d,M=-M,p=-p);let c=1-o;if(p<.9995){let w=Math.acos(p),C=Math.sin(w);c=Math.sin(c*w)/C,o=Math.sin(o*w)/C,l=l*c+h*o,u=u*c+m*o,f=f*c+d*o,_=_*c+M*o}else{l=l*c+h*o,u=u*c+m*o,f=f*c+d*o,_=_*c+M*o;let w=1/Math.sqrt(l*l+u*u+f*f+_*_);l*=w,u*=w,f*=w,_*=w}}t[e]=l,t[e+1]=u,t[e+2]=f,t[e+3]=_}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],f=n[s+3],_=r[a],h=r[a+1],m=r[a+2],d=r[a+3];return t[e]=o*d+f*_+l*m-u*h,t[e+1]=l*d+f*h+u*_-o*m,t[e+2]=u*d+f*m+o*h-l*_,t[e+3]=f*d-o*_-l*h-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,u=o(n/2),f=o(s/2),_=o(r/2),h=l(n/2),m=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=h*f*_+u*m*d,this._y=u*m*_-h*f*d,this._z=u*f*d+h*m*_,this._w=u*f*_-h*m*d;break;case"YXZ":this._x=h*f*_+u*m*d,this._y=u*m*_-h*f*d,this._z=u*f*d-h*m*_,this._w=u*f*_+h*m*d;break;case"ZXY":this._x=h*f*_-u*m*d,this._y=u*m*_+h*f*d,this._z=u*f*d+h*m*_,this._w=u*f*_-h*m*d;break;case"ZYX":this._x=h*f*_-u*m*d,this._y=u*m*_+h*f*d,this._z=u*f*d-h*m*_,this._w=u*f*_+h*m*d;break;case"YZX":this._x=h*f*_+u*m*d,this._y=u*m*_+h*f*d,this._z=u*f*d-h*m*_,this._w=u*f*_-h*m*d;break;case"XZY":this._x=h*f*_-u*m*d,this._y=u*m*_-h*f*d,this._z=u*f*d+h*m*_,this._w=u*f*_+h*m*d;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],u=e[2],f=e[6],_=e[10],h=n+o+_;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>_){let m=2*Math.sqrt(1+n-o-_);this._w=(f-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>_){let m=2*Math.sqrt(1+o-n-_);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+_-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,u=e._z,f=e._w;return this._x=n*f+a*o+s*u-r*l,this._y=s*f+a*l+r*o-n*u,this._z=r*f+a*u+n*l-s*o,this._w=a*f-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let u=Math.acos(o),f=Math.sin(u);l=Math.sin(l*u)/f,e=Math.sin(e*u)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ic=class ic{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ec.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ec.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,u=2*(a*s-o*n),f=2*(o*e-r*s),_=2*(r*n-a*e);return this.x=e+l*u+a*_-o*f,this.y=n+l*f+o*u-r*_,this.z=s+l*_+r*f-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ic.prototype.isVector3=!0;var Y=ic,$o=new Y,Ec=new Ze,sc=class sc{constructor(t,e,n,s,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,u)}set(t,e,n,s,r,a,o,l,u){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],f=n[4],_=n[7],h=n[2],m=n[5],d=n[8],M=s[0],p=s[3],c=s[6],w=s[1],C=s[4],E=s[7],R=s[2],T=s[5],g=s[8];return r[0]=a*M+o*w+l*R,r[3]=a*p+o*C+l*T,r[6]=a*c+o*E+l*g,r[1]=u*M+f*w+_*R,r[4]=u*p+f*C+_*T,r[7]=u*c+f*E+_*g,r[2]=h*M+m*w+d*R,r[5]=h*p+m*C+d*T,r[8]=h*c+m*E+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],f=t[8];return e*a*f-e*o*u-n*r*f+n*o*l+s*r*u-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],f=t[8],_=f*a-o*u,h=o*l-f*r,m=u*r-a*l,d=e*_+n*h+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/d;return t[0]=_*M,t[1]=(s*u-f*n)*M,t[2]=(o*n-s*a)*M,t[3]=h*M,t[4]=(f*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-u*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+t,-s*u,s*l,-s*(-u*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sc.prototype.isMatrix3=!0;var te=sc,Zo=new te,Cc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uu(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:Cc,fromXYZ:Rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var he=Uu();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=bs("canvas")),ss.width=t.width,ss.height=t.height;let s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ou=0,ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Bu=0,Ko=new Y,rn=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=$e,a=gi,o=En,l=an,u=i.DEFAULT_ANISOTROPY,f=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=br(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ko).x}get height(){return this.source.getSize(Ko).y}get depth(){return this.source.getSize(Ko).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Bl;rn.DEFAULT_ANISOTROPY=1;var rc=class rc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,u=l[0],f=l[4],_=l[8],h=l[1],m=l[5],d=l[9],M=l[2],p=l[6],c=l[10];if(Math.abs(f-h)<.01&&Math.abs(_-M)<.01&&Math.abs(d-p)<.01){if(Math.abs(f+h)<.1&&Math.abs(_+M)<.1&&Math.abs(d+p)<.1&&Math.abs(u+m+c-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(u+1)/2,E=(m+1)/2,R=(c+1)/2,T=(f+h)/4,g=(_+M)/4,A=(d+p)/4;return C>E&&C>R?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=T/n,r=g/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=T/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=A/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-d)*(p-d)+(_-M)*(_-M)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(p-d)/w,this.y=(_-M)/w,this.z=(h-f)/w,this.w=Math.acos((u+m+c-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rc.prototype.isVector4=!0;var be=rc,Ta=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hi=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=me,this.minFilter=me,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Va=class Va{constructor(t,e,n,s,r,a,o,l,u,f,_,h,m,d,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,u,f,_,h,m,d,M,p)}set(t,e,n,s,r,a,o,l,u,f,_,h,m,d,M,p){let c=this.elements;return c[0]=t,c[4]=e,c[8]=n,c[12]=s,c[1]=r,c[5]=a,c[9]=o,c[13]=l,c[2]=u,c[6]=f,c[10]=_,c[14]=h,c[3]=m,c[7]=d,c[11]=M,c[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),f=Math.cos(r),_=Math.sin(r);if(t.order==="XYZ"){let h=a*f,m=a*_,d=o*f,M=o*_;e[0]=l*f,e[4]=-l*_,e[8]=u,e[1]=m+d*u,e[5]=h-M*u,e[9]=-o*l,e[2]=M-h*u,e[6]=d+m*u,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,m=l*_,d=u*f,M=u*_;e[0]=h+M*o,e[4]=d*o-m,e[8]=a*u,e[1]=a*_,e[5]=a*f,e[9]=-o,e[2]=m*o-d,e[6]=M+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,m=l*_,d=u*f,M=u*_;e[0]=h-M*o,e[4]=-a*_,e[8]=d+m*o,e[1]=m+d*o,e[5]=a*f,e[9]=M-h*o,e[2]=-a*u,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,m=a*_,d=o*f,M=o*_;e[0]=l*f,e[4]=d*u-m,e[8]=h*u+M,e[1]=l*_,e[5]=M*u+h,e[9]=m*u-d,e[2]=-u,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,m=a*u,d=o*l,M=o*u;e[0]=l*f,e[4]=M-h*_,e[8]=d*_+m,e[1]=_,e[5]=a*f,e[9]=-o*f,e[2]=-u*f,e[6]=m*_+d,e[10]=h-M*_}else if(t.order==="XZY"){let h=a*l,m=a*u,d=o*l,M=o*u;e[0]=l*f,e[4]=-_,e[8]=u*f,e[1]=h*_+M,e[5]=a*f,e[9]=m*_-d,e[2]=d*_-m,e[6]=o*f,e[10]=M*_+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,ku)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Si.crossVectors(n,Sn),Si.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Si.crossVectors(n,Sn)),Si.normalize(),Br.crossVectors(Sn,Si),s[0]=Si.x,s[4]=Br.x,s[8]=Sn.x,s[1]=Si.y,s[5]=Br.y,s[9]=Sn.y,s[2]=Si.z,s[6]=Br.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],f=n[1],_=n[5],h=n[9],m=n[13],d=n[2],M=n[6],p=n[10],c=n[14],w=n[3],C=n[7],E=n[11],R=n[15],T=s[0],g=s[4],A=s[8],B=s[12],L=s[1],q=s[5],$=s[9],k=s[13],W=s[2],it=s[6],ht=s[10],K=s[14],pt=s[3],lt=s[7],ft=s[11],yt=s[15];return r[0]=a*T+o*L+l*W+u*pt,r[4]=a*g+o*q+l*it+u*lt,r[8]=a*A+o*$+l*ht+u*ft,r[12]=a*B+o*k+l*K+u*yt,r[1]=f*T+_*L+h*W+m*pt,r[5]=f*g+_*q+h*it+m*lt,r[9]=f*A+_*$+h*ht+m*ft,r[13]=f*B+_*k+h*K+m*yt,r[2]=d*T+M*L+p*W+c*pt,r[6]=d*g+M*q+p*it+c*lt,r[10]=d*A+M*$+p*ht+c*ft,r[14]=d*B+M*k+p*K+c*yt,r[3]=w*T+C*L+E*W+R*pt,r[7]=w*g+C*q+E*it+R*lt,r[11]=w*A+C*$+E*ht+R*ft,r[15]=w*B+C*k+E*K+R*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],u=t[13],f=t[2],_=t[6],h=t[10],m=t[14],d=t[3],M=t[7],p=t[11],c=t[15],w=l*m-u*h,C=o*m-u*_,E=o*h-l*_,R=a*m-u*f,T=a*h-l*f,g=a*_-o*f;return e*(M*w-p*C+c*E)-n*(d*w-p*R+c*T)+s*(d*C-M*R+c*g)-r*(d*E-M*T+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],u=t[6],f=t[10];return e*(a*f-o*u)-n*(r*f-o*l)+s*(r*u-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],f=t[8],_=t[9],h=t[10],m=t[11],d=t[12],M=t[13],p=t[14],c=t[15],w=e*o-n*a,C=e*l-s*a,E=e*u-r*a,R=n*l-s*o,T=n*u-r*o,g=s*u-r*l,A=f*M-_*d,B=f*p-h*d,L=f*c-m*d,q=_*p-h*M,$=_*c-m*M,k=h*c-m*p,W=w*k-C*$+E*q+R*L-T*B+g*A;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let it=1/W;return t[0]=(o*k-l*$+u*q)*it,t[1]=(s*$-n*k-r*q)*it,t[2]=(M*g-p*T+c*R)*it,t[3]=(h*T-_*g-m*R)*it,t[4]=(l*L-a*k-u*B)*it,t[5]=(e*k-s*L+r*B)*it,t[6]=(p*E-d*g-c*C)*it,t[7]=(f*g-h*E+m*C)*it,t[8]=(a*$-o*L+u*A)*it,t[9]=(n*L-e*$-r*A)*it,t[10]=(d*T-M*E+c*w)*it,t[11]=(_*E-f*T-m*w)*it,t[12]=(o*B-a*q-l*A)*it,t[13]=(e*q-n*B+s*A)*it,t[14]=(M*C-d*R-p*w)*it,t[15]=(f*R-_*C+h*w)*it,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,u=r*a,f=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,f*o+n,f*l-s*a,0,u*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,u=r+r,f=a+a,_=o+o,h=r*u,m=r*f,d=r*_,M=a*f,p=a*_,c=o*_,w=l*u,C=l*f,E=l*_,R=n.x,T=n.y,g=n.z;return s[0]=(1-(M+c))*R,s[1]=(m+E)*R,s[2]=(d-C)*R,s[3]=0,s[4]=(m-E)*T,s[5]=(1-(h+c))*T,s[6]=(p+w)*T,s[7]=0,s[8]=(d+C)*g,s[9]=(p-w)*g,s[10]=(1-(h+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);let u=1/a,f=1/o,_=1/l;return zn.elements[0]*=u,zn.elements[1]*=u,zn.elements[2]*=u,zn.elements[4]*=f,zn.elements[5]*=f,zn.elements[6]*=f,zn.elements[8]*=_,zn.elements[9]*=_,zn.elements[10]*=_,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let u=this.elements,f=2*r/(e-t),_=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s),d,M;if(l)d=r/(a-r),M=a*r/(a-r);else if(o===Ln)d=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ss)d=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=_,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=d,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let u=this.elements,f=2/(e-t),_=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s),d,M;if(l)d=1/(a-r),M=a/(a-r);else if(o===Ln)d=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ss)d=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=f,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=_,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=d,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Va.prototype.isMatrix4=!0;var ce=Va,rs=new Y,zn=new ce,zu=new Y(0,0,0),ku=new Y(1,1,1),Si=new Y,Br=new Y,Sn=new Y,Ic=new ce,Pc=new Ze,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],f=s[9],_=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-_,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ic.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ic,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gu=0,Lc=new Y,as=new Ze,li=new ce,zr=new Y,qs=new Y,Vu=new Y,Hu=new Ze,Dc=new Y(1,0,0),Fc=new Y(0,1,0),Nc=new Y(0,0,1),Uc={type:"added"},Wu={type:"removed"},os={type:"childadded",child:null},jo={type:"childremoved",child:null},Qo=!0,tl=!0,vn=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new un,n=new Ze,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new te}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Qo,this.matrixWorldAutoUpdate=tl,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Dc,t)}rotateY(t){return this.rotateOnAxis(Fc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dc,t)}translateY(t){return this.translateOnAxis(Fc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(qs,zr,this.up):li.lookAt(zr,qs,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),as.setFromRotationMatrix(li),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uc),os.child=t,this.dispatchEvent(os),os.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uc),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){let _=l[u];r(t.shapes,_)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),u=a(t.textures),f=a(t.images),_=a(t.shapes),h=a(t.skeletons),m=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),_.length>0&&(n.shapes=_),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let u in o){let f=o[u];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tl=t}};vn.DEFAULT_UP=new Y(0,1,0);var Ge=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xu={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),c=this._getHandJoint(u,M);p!==null&&(c.matrix.fromArray(p.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=p.radius),c.visible=p!==null}let f=u.joints["index-finger-tip"],_=u.joints["thumb-tip"],h=f.position.distanceTo(_.position),m=.02,d=.005;u.inputState.pinching&&h>m+d?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=m-d&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function el(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Du(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=el(a,r,t+1/3),this.g=el(a,r,t),this.b=el(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return he.workingToColorSpace(en.copy(this),t),Math.round(ue(en.r*255,0,255))*65536+Math.round(ue(en.g*255,0,255))*256+Math.round(ue(en.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,f=(o+a)/2;if(o===a)l=0,u=0;else{let _=a-o;switch(u=f<=.5?_/(a+o):_/(2-a-o),a){case n:l=(s-r)/_+(s<r?6:0);break;case s:l=(r-n)/_+2;break;case r:l=(n-s)/_+4;break}l/=6}return t.h=l,t.s=u,t.l=f,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Ke){he.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Bi),kn.s===0&&(kn.h=Bi.h),Bi.s===0&&(Bi.h=kn.h);let n=Yo(kn.h,Bi.h,e),s=Yo(kn.s,Bi.s,e),r=Yo(kn.l,Bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Gt;Gt.NAMES=kh;var Wi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new Y,ci=new Y,nl=new Y,hi=new Y,ls=new Y,cs=new Y,Oc=new Y,il=new Y,sl=new Y,rl=new Y,al=new be,ol=new be,ll=new be,er=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),ci.subVectors(n,e),nl.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(ci),l=Gn.dot(nl),u=ci.dot(ci),f=ci.dot(nl),_=a*u-o*o;if(_===0)return r.set(0,0,0),null;let h=1/_,m=(u*l-o*f)*h,d=(a*f-o*l)*h;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return al.setScalar(0),ol.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(al,r.x),a.addScaledVector(ol,r.y),a.addScaledVector(ll,r.z),a}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),ci.subVectors(t,e),Gn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Gn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),il.subVectors(t,n);let l=ls.dot(il),u=cs.dot(il);if(l<=0&&u<=0)return e.copy(n);sl.subVectors(t,s);let f=ls.dot(sl),_=cs.dot(sl);if(f>=0&&_<=f)return e.copy(s);let h=l*_-f*u;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(ls,a);rl.subVectors(t,r);let m=ls.dot(rl),d=cs.dot(rl);if(d>=0&&m<=d)return e.copy(r);let M=m*u-l*d;if(M<=0&&u>=0&&d<=0)return o=u/(u-d),e.copy(n).addScaledVector(cs,o);let p=f*d-m*_;if(p<=0&&_-f>=0&&m-d>=0)return Oc.subVectors(r,s),o=(_-f)/(_-f+(m-d)),e.copy(s).addScaledVector(Oc,o);let c=1/(p+M+h);return a=M*c,o=h*c,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ys),Gr.subVectors(this.max,Ys),hs.subVectors(t.a,Ys),us.subVectors(t.b,Ys),ds.subVectors(t.c,Ys),!cl(qu,hs,us,ds,Gr)))return!1;bi.subVectors(us,hs),Ti.subVectors(ds,us),zi.subVectors(hs,ds);let e=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-zi.z,zi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,zi.z,0,-zi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-zi.y,zi.x,0];return cl(e,hs,us,ds,Gr)?(Vr.crossVectors(bi,Ti),e=[Vr.x,Vr.y,Vr.z],cl(e,hs,us,ds,Gr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Vn=new Y,kr=new ti,hs=new Y,us=new Y,ds=new Y,bi=new Y,Ti=new Y,zi=new Y,Ys=new Y,Gr=new Y,Vr=new Y,ki=new Y,qu=[1,0,0,0,1,0,0,0,1];function cl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),u=e.dot(ki),f=n.dot(ki);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>o)return!1}return!0}var ke=new Y,Hr=new $t,Yu=0,sn=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?Kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.array)}};var Cs=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Rs=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},$u=new ti,$s=new Y,hl=new Y,ei=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$u.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(hl)),this.expandByPoint($s.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zu=0,Pn=new ce,ul=new vn,fs=new Y,bn=new ti,Zs=new ti,$n=new Y,Wr=new Y,Xr=new Y,Dn=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Iu(t)?Rs:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wr.addVectors(this.boundingBox.min,bn.min),Xr.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Wr),this.boundingBox.expandByPoint(Xr)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Wr.addVectors(bn.min,Zs.min),Xr.addVectors(bn.max,Zs.max),bn.expandByPoint(Wr),bn.expandByPoint(Xr)):(bn.expandByPoint(Zs.min),bn.expandByPoint(Zs.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let u=0,f=o.count;u<f;u++)$n.fromBufferAttribute(o,u),l&&(fs.fromBufferAttribute(t,u),$n.add(fs)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new Y,l[B]=new Y;let f=new Y,_=new Y,h=new Y,m=new $t,d=new $t,M=new $t,p=new Y,c=new Y;function w(B,L,q){u[B]=u[L]=u[q]=1,f.fromBufferAttribute(n,B),_.fromBufferAttribute(n,L),h.fromBufferAttribute(n,q),m.fromBufferAttribute(r,B),d.fromBufferAttribute(r,L),M.fromBufferAttribute(r,q),_.sub(f),h.sub(f),d.sub(m),M.sub(m);let $=1/(d.x*M.y-M.x*d.y);isFinite($)&&(p.copy(_).multiplyScalar(M.y).addScaledVector(h,-d.y).multiplyScalar($),c.copy(h).multiplyScalar(d.x).addScaledVector(_,-M.x).multiplyScalar($),o[B].add(p),o[L].add(p),o[q].add(p),l[B].add(c),l[L].add(c),l[q].add(c))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let B=0,L=C.length;B<L;++B){let q=C[B],$=q.start,k=q.count;for(let W=$,it=Math.min(t.count,$+k);W<it;W+=3)w(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let E=new Y,R=new Y,T=new Y,g=new Y;function A(B){T.fromBufferAttribute(s,B),g.copy(T);let L=o[B];E.copy(L),E.sub(T.multiplyScalar(T.dot(L))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),R.crossVectors(g,L);let $=R.dot(l[B])<0?-1:1;a.setXYZW(B,E.x,E.y,E.z,$)}for(let B=0,L=n.count;B<L;++B)u[B]&&A(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,u=new Y,f=new Y,_=new Y;if(t)for(let h=0,m=t.count;h<m;h+=3){let d=t.getX(h+0),M=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),f.subVectors(a,r),_.subVectors(s,r),f.cross(_),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,M),u.fromBufferAttribute(n,p),o.add(f),l.add(f),u.add(f),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),_.subVectors(s,r),f.cross(_),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(o,l){let u=o.array,f=o.itemSize,_=o.normalized,h=new u.constructor(l.length*f),m=0,d=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*f;for(let c=0;c<f;c++)h[d++]=u[m++]}return new sn(h,f,_)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=t(l,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let f=0,_=u.length;f<_;f++){let h=u[f],m=t(h,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],f=[];for(let _=0,h=u.length;_<h;_++){let m=u[_];f.push(m.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(e))}let r=t.morphAttributes;for(let u in r){let f=[],_=r[u];for(let h=0,m=_.length;h<m;h++)f.push(_[h].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,f=a.length;u<f;u++){let _=a[u];this.addGroup(_.start,_.count,_.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dl=new Y,Ju=new Y,Ku=new te,Hn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dl.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ku.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ju=0,Ai=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=br(),this.name="",this.type="Material",this.blending=Ns,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Il,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new Y,fl=new Y,qr=new Y,Yr=new Y,nr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fl.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),Yr.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qr),o=Yr.dot(this.direction),l=-Yr.dot(qr),u=Yr.lengthSq(),f=Math.abs(1-a*a),_,h,m,d;if(f>0)if(_=a*l-o,h=a*o-l,d=r*f,_>=0)if(h>=-d)if(h<=d){let M=1/f;_*=M,h*=M,m=_*(_+a*h+2*o)+h*(a*_+h+2*l)+u}else h=r,_=Math.max(0,-(a*h+o)),m=-_*_+h*(h+2*l)+u;else h=-r,_=Math.max(0,-(a*h+o)),m=-_*_+h*(h+2*l)+u;else h<=-d?(_=Math.max(0,-(-a*r+o)),h=_>0?-r:Math.min(Math.max(-r,-l),r),m=-_*_+h*(h+2*l)+u):h<=d?(_=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+u):(_=Math.max(0,-(a*r+o)),h=_>0?r:Math.min(Math.max(-r,-l),r),m=-_*_+h*(h+2*l)+u);else h=a>0?-r:r,_=Math.max(0,-(a*h+o)),m=-_*_+h*(h+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(fl).addScaledVector(qr,h),m}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,u=1/this.direction.x,f=1/this.direction.y,_=1/this.direction.z,h=this.origin;return u>=0?(n=(t.min.x-h.x)*u,s=(t.max.x-h.x)*u):(n=(t.max.x-h.x)*u,s=(t.min.x-h.x)*u),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(t.min.z-h.z)*_,l=(t.max.z-h.z)*_):(o=(t.max.z-h.z)*_,l=(t.min.z-h.z)*_),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,f=o.z,_=t.x-a.x,h=t.y-a.y,m=t.z-a.z,d=e.x-a.x,M=e.y-a.y,p=e.z-a.z,c=n.x-a.x,w=n.y-a.y,C=n.z-a.z,E=Math.abs(l),R=Math.abs(u),T=Math.abs(f),g,A,B,L,q,$,k,W,it,ht,K,pt;if(E>=R&&E>=T?(B=l,$=_,it=d,pt=c,l>=0?(g=u,A=f,L=h,q=m,k=M,W=p,ht=w,K=C):(g=f,A=u,L=m,q=h,k=p,W=M,ht=C,K=w)):R>=T?(B=u,$=h,it=M,pt=w,u>=0?(g=f,A=l,L=m,q=_,k=p,W=d,ht=C,K=c):(g=l,A=f,L=_,q=m,k=d,W=p,ht=c,K=C)):(B=f,$=m,it=p,pt=C,f>=0?(g=l,A=u,L=_,q=h,k=d,W=M,ht=c,K=w):(g=u,A=l,L=h,q=_,k=M,W=d,ht=w,K=c)),B===0)return null;let lt=g/B,ft=A/B,yt=1/B,Tt=L-lt*$,re=q-ft*$,ut=k-lt*it,Rt=W-ft*it,Pt=ht-lt*pt,zt=K-ft*pt,gt=Pt*Rt-zt*ut,kt=Tt*zt-re*Pt,fe=ut*re-Rt*Tt;if(s){if(gt<0||kt<0||fe<0)return null}else if((gt<0||kt<0||fe<0)&&(gt>0||kt>0||fe>0))return null;let Nt=gt+kt+fe;if(Nt===0)return null;let ie=yt*(gt*$+kt*it+fe*pt);return(Nt>0?ie<0:ie>0)?null:this.at(ie/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bc=new ce,Gi=new nr,$r=new ei,zc=new Y,Zr=new Y,Jr=new Y,Kr=new Y,kc=new Y,Gc=new Y,Vc=new Y,jr=new $t,Qr=new $t,ta=new $t,pl=new be,ea=new be,Hc=new Y,na=new Y,de=class extends vn{constructor(t=new Dn,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ea.setScalar(0);for(let u=0,f=a.length;u<f;u++){let _=l[u];_!==0&&(pl.fromBufferAttribute(a[u],e),o?ea.addScaledVector(pl,_):ea.addScaledVector(pl.sub(n),_))}n.add(ea)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!($r.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere($r,zc)===null||Gi.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,_=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,M=h.length;d<M;d++){let p=h[d],c=a[p.materialIndex],w=Math.max(p.start,m.start),C=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=w,R=C;E<R;E+=3){let T=o.getX(E),g=o.getX(E+1),A=o.getX(E+2);s=ia(this,c,t,n,u,f,_,T,g,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=d,c=M;p<c;p+=3){let w=o.getX(p),C=o.getX(p+1),E=o.getX(p+2);s=ia(this,a,t,n,u,f,_,w,C,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,M=h.length;d<M;d++){let p=h[d],c=a[p.materialIndex],w=Math.max(p.start,m.start),C=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=w,R=C;E<R;E+=3){let T=E,g=E+1,A=E+2;s=ia(this,c,t,n,u,f,_,T,g,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let p=d,c=M;p<c;p+=3){let w=p,C=p+1,E=p+2;s=ia(this,a,t,n,u,f,_,w,C,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Qu(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;na.copy(o),na.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(na);return u<e.near||u>e.far?null:{distance:u,point:na.clone(),object:i}}function ia(i,t,e,n,s,r,a,o,l,u){i.getVertexAttribute("position",o,Zr),i.getVertexAttribute("position",l,Jr),i.getVertexAttribute("position",u,Kr);let f=Qu(i,t,e,n,Zr,Jr,Kr,Hc);if(f){let _=new Y;er.getBarycoord(Hc,Zr,Jr,Kr,_),s&&(i.getVertexAttribute("uv",o,jr),i.getVertexAttribute("uv",l,Qr),i.getVertexAttribute("uv",u,ta),f.uv=new $t().addScaledVector(jr,_.x).addScaledVector(Qr,_.y).addScaledVector(ta,_.z)),r&&(i.getVertexAttribute("uv1",o,jr),i.getVertexAttribute("uv1",l,Qr),i.getVertexAttribute("uv1",u,ta),f.uv1=new $t().addScaledVector(jr,_.x).addScaledVector(Qr,_.y).addScaledVector(ta,_.z)),a&&(i.getVertexAttribute("normal",o,kc),i.getVertexAttribute("normal",l,Gc),i.getVertexAttribute("normal",u,Vc),f.normal=new Y().addScaledVector(kc,_.x).addScaledVector(Gc,_.y).addScaledVector(Vc,_.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new Y,materialIndex:0};er.getNormal(Zr,Jr,Kr,h.normal),f.face=h,f.barycoord=_}return f}var ir=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,u=me,f=me,_,h){super(null,a,o,l,u,f,s,r,_,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new ce,Wc=new ce,sa=[],Xc=new ti,td=new ce,Js=new de,Ks=new ei,ni=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,td)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Xc.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Xc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Ks.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Wc.multiplyMatrices(n,ps),Js.matrixWorld=Wc,Js.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){let l=sa[a];l.instanceId=r,l.object=this,e.push(l)}sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,$a,je));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vi=new ei,ed=new $t(.5,.5),ra=new Y,Ei=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],u=r[3],f=r[4],_=r[5],h=r[6],m=r[7],d=r[8],M=r[9],p=r[10],c=r[11],w=r[12],C=r[13],E=r[14],R=r[15];if(s[0].setComponents(u-a,m-f,c-d,R-w).normalize(),s[1].setComponents(u+a,m+f,c+d,R+w).normalize(),s[2].setComponents(u+o,m+_,c+M,R+C).normalize(),s[3].setComponents(u-o,m-_,c-M,R-C).normalize(),n)s[4].setComponents(l,h,p,E).normalize(),s[5].setComponents(u-l,m-h,c-p,R-E).normalize();else if(s[4].setComponents(u-l,m-h,c-p,R-E).normalize(),e===Ln)s[5].setComponents(u+l,m+h,c+p,R+E).normalize();else if(e===Ss)s[5].setComponents(l,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=ed.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qc=new ce,Aa=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ei),n[s].setFromProjectionMatrix(qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var sr=class extends rn{constructor(t=[],e=mi,n,s,r,a,o,l,u,f){super(t,e,n,s,r,a,o,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ci=class extends rn{constructor(t,e,n,s,r,a,o,l,u){super(t,e,n,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wn=class extends rn{constructor(t,e,n=Xn,s,r,a,o=me,l=me,u,f=jn,_=1){if(f!==jn&&f!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:_};super(h,s,r,a,o,l,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rr=class extends Wn{constructor(t,e=Xn,n=mi,s,r,a=me,o=me,l,u=jn){let f={width:t,height:t,depth:1},_=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,u),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ar=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Le=class i extends Dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],f=[],_=[],h=0,m=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(_,2));function d(M,p,c,w,C,E,R,T,g,A,B){let L=E/g,q=R/A,$=E/2,k=R/2,W=T/2,it=g+1,ht=A+1,K=0,pt=0,lt=new Y;for(let ft=0;ft<ht;ft++){let yt=ft*q-k;for(let Tt=0;Tt<it;Tt++){let re=Tt*L-$;lt[M]=re*w,lt[p]=yt*C,lt[c]=W,u.push(lt.x,lt.y,lt.z),lt[M]=0,lt[p]=0,lt[c]=T>0?1:-1,f.push(lt.x,lt.y,lt.z),_.push(Tt/g),_.push(1-ft/A),K+=1}}for(let ft=0;ft<A;ft++)for(let yt=0;yt<g;yt++){let Tt=h+yt+it*ft,re=h+yt+it*(ft+1),ut=h+(yt+1)+it*(ft+1),Rt=h+(yt+1)+it*ft;l.push(Tt,re,Rt),l.push(re,ut,Rt),pt+=6}o.addGroup(m,pt,B),m+=pt,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Is=class i extends Dn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],_=[],h=[],m=[],d=0,M=[],p=n/2,c=0;w(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new Ve(_,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(m,2));function w(){let E=new Y,R=new Y,T=0,g=(e-t)/n;for(let A=0;A<=r;A++){let B=[],L=A/r,q=L*(e-t)+t;for(let $=0;$<=s;$++){let k=$/s,W=k*l+o,it=Math.sin(W),ht=Math.cos(W);R.x=q*it,R.y=-L*n+p,R.z=q*ht,_.push(R.x,R.y,R.z),E.set(it,g,ht).normalize(),h.push(E.x,E.y,E.z),m.push(k,1-L),B.push(d++)}M.push(B)}for(let A=0;A<s;A++)for(let B=0;B<r;B++){let L=M[B][A],q=M[B+1][A],$=M[B+1][A+1],k=M[B][A+1];(t>0||B!==0)&&(f.push(L,q,k),T+=3),(e>0||B!==r-1)&&(f.push(q,$,k),T+=3)}u.addGroup(c,T,0),c+=T}function C(E){let R=d,T=new $t,g=new Y,A=0,B=E===!0?t:e,L=E===!0?1:-1;for(let $=1;$<=s;$++)_.push(0,p*L,0),h.push(0,L,0),m.push(.5,.5),d++;let q=d;for(let $=0;$<=s;$++){let W=$/s*l+o,it=Math.cos(W),ht=Math.sin(W);g.x=B*ht,g.y=p*L,g.z=B*it,_.push(g.x,g.y,g.z),h.push(0,L,0),T.x=it*.5+.5,T.y=ht*.5*L+.5,m.push(T.x,T.y),d++}for(let $=0;$<s;$++){let k=R+$,W=q+$;E===!0?f.push(W,W+1,k):f.push(W+1,W,k),A+=3}u.addGroup(c,A,E===!0?1:2),c+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ea=class i extends Dn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),u(n),f(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let C=new Y,E=new Y,R=new Y;for(let T=0;T<e.length;T+=3)m(e[T+0],C),m(e[T+1],E),m(e[T+2],R),l(C,E,R,w)}function l(w,C,E,R){let T=R+1,g=[];for(let A=0;A<=T;A++){g[A]=[];let B=w.clone().lerp(E,A/T),L=C.clone().lerp(E,A/T),q=T-A;for(let $=0;$<=q;$++)$===0&&A===T?g[A][$]=B:g[A][$]=B.clone().lerp(L,$/q)}for(let A=0;A<T;A++)for(let B=0;B<2*(T-A)-1;B++){let L=Math.floor(B/2);B%2===0?(h(g[A][L+1]),h(g[A+1][L]),h(g[A][L])):(h(g[A][L+1]),h(g[A+1][L+1]),h(g[A+1][L]))}}function u(w){let C=new Y;for(let E=0;E<r.length;E+=3)C.x=r[E+0],C.y=r[E+1],C.z=r[E+2],C.normalize().multiplyScalar(w),r[E+0]=C.x,r[E+1]=C.y,r[E+2]=C.z}function f(){let w=new Y;for(let C=0;C<r.length;C+=3){w.x=r[C+0],w.y=r[C+1],w.z=r[C+2];let E=p(w)/2/Math.PI+.5,R=c(w)/Math.PI+.5;a.push(E,1-R)}d(),_()}function _(){for(let w=0;w<a.length;w+=6){let C=a[w+0],E=a[w+2],R=a[w+4],T=Math.max(C,E,R),g=Math.min(C,E,R);T>.9&&g<.1&&(C<.2&&(a[w+0]+=1),E<.2&&(a[w+2]+=1),R<.2&&(a[w+4]+=1))}}function h(w){r.push(w.x,w.y,w.z)}function m(w,C){let E=w*3;C.x=t[E+0],C.y=t[E+1],C.z=t[E+2]}function d(){let w=new Y,C=new Y,E=new Y,R=new Y,T=new $t,g=new $t,A=new $t;for(let B=0,L=0;B<r.length;B+=9,L+=6){w.set(r[B+0],r[B+1],r[B+2]),C.set(r[B+3],r[B+4],r[B+5]),E.set(r[B+6],r[B+7],r[B+8]),T.set(a[L+0],a[L+1]),g.set(a[L+2],a[L+3]),A.set(a[L+4],a[L+5]),R.copy(w).add(C).add(E).divideScalar(3);let q=p(R);M(T,L+0,w,q),M(g,L+2,C,q),M(A,L+4,E,q)}}function M(w,C,E,R){R<0&&w.x===1&&(a[C]=w.x-1),E.x===0&&E.z===0&&(a[C]=R/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function c(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var or=class i extends Ea{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fn=class i extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),u=o+1,f=l+1,_=t/o,h=e/l,m=[],d=[],M=[],p=[];for(let c=0;c<f;c++){let w=c*h-a;for(let C=0;C<u;C++){let E=C*_-r;d.push(E,-w,0),M.push(0,0,1),p.push(C/o),p.push(1-c/l)}}for(let c=0;c<l;c++)for(let w=0;w<o;w++){let C=w+u*c,E=w+u*(c+1),R=w+1+u*(c+1),T=w+1+u*c;m.push(C,E,T),m.push(E,R,T)}this.setIndex(m),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(M,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yc(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=Ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Gh={clone:Ki,merge:on},id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ki(t.uniforms),this.uniformsGroups=nd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ue=class extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ro,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ra=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ms(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _l:r=t,o=2*e-n;break;case vl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _l:a=t,l=2*n-e;break;case vl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let u=(n-e)*.5,f=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,f=this._offsetPrev,_=this._offsetNext,h=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),M=d*d,p=M*d,c=-h*p+2*h*M-h*d,w=(1+h)*p+(-1.5-2*h)*M+(-.5+h)*d+1,C=(-1-m)*p+(1.5+m)*M+.5*d,E=m*p-m*M;for(let R=0;R!==o;++R)r[R]=c*a[f+R]+w*a[u+R]+C*a[l+R]+E*a[_+R];return r}},La=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,f=(n-e)/(s-e),_=1-f;for(let h=0;h!==o;++h)r[h]=a[u+h]*_+a[l+h]*f;return r}},Da=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends Ri{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,f=this.inTangents,_=this.outTangents;if(!f||!_){let d=(n-e)/(s-e),M=1-d;for(let p=0;p!==o;++p)r[p]=a[u+p]*M+a[l+p]*d;return r}let h=o*2,m=t-1;for(let d=0;d!==o;++d){let M=a[u+d],p=a[l+d],c=m*h+d*2,w=_[c],C=_[c+1],E=t*h+d*2,R=f[E],T=f[E+1],g=ad(n,e,w,R,s);r[d]=Vh(g,M,C,T,p)}return r}};function Vh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ad(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Vh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=rd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ms(e,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ms(t.times,Array),values:ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),aa(t.settings)&&(n.settings={inTangents:ms(t.settings.inTangents,Array),outTangents:ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case gl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;aa(this.settings)&&($c(this.settings.inTangents,t),$c(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;aa(this.settings)&&(Zc(this.settings.inTangents,t),Zc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Lu(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){Jt("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=t[o],f=t[o+1];if(u!==f&&(o!==1||u!==t[0]))if(s)l=!0;else{let _=o*n,h=_-n,m=_+n;for(let d=0;d!==n;++d){let M=e[_+d];if(M!==e[h+d]||M!==e[m+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let _=o*n,h=a*n;for(let m=0;m!==n;++m)e[h+m]=e[_+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)e[l+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $c(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ma;var Ii=class extends wn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=js;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="color";var Ua=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="number";var Oa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),u=t*o;for(let f=u+o;u!==f;u+=4)Ze.slerpFlat(r,0,a,u-o,a,u,l);return r}},lr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends wn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=js;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="vector";var da={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Jc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Jc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Jc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var za=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,_){return u.push(f,_),this},this.removeHandler=function(f){let _=u.indexOf(f);return _!==-1&&u.splice(_,2),this},this.getHandler=function(f){for(let _=0,h=u.length;_<h;_+=2){let m=u[_],d=u[_+1];if(m.global&&(m.lastIndex=0),m.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hh=new za,Ps=class{constructor(t){this.manager=t!==void 0?t:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=new WeakMap,ka=class extends Ps{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=da.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let _=gs.get(a);_===void 0&&(_=[],gs.set(a,_)),_.push({onLoad:e,onError:s})}return a}let o=bs("img");function l(){f(),e&&e(this);let _=gs.get(this)||[];for(let h=0;h<_.length;h++){let m=_[h];m.onLoad&&m.onLoad(this)}gs.delete(this),r.manager.itemEnd(t)}function u(_){f(),s&&s(_),da.remove(`image:${t}`);let h=gs.get(this)||[];for(let m=0;m<h.length;m++){let d=h[m];d.onError&&d.onError(_)}gs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),da.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var cr=class extends Ps{constructor(t){super(t)}load(t,e,n,s){let r=new rn,a=new ka(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ls=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},hr=class extends Ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ml=new ce,Kc=new Y,jc=new Y,ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kc),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ml,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Ss||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oa=new Y,la=new Ze,Zn=new Y,dr=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oa,la,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new Y,Qc=new $t,th=new $t,nn=class extends dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,th),e.subVectors(th,Qc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var yl=class extends ur{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Xi=class extends Ls{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qi=class extends dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ml=class extends ur{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends Ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Ml}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xs=-90,_s=1,Ds=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(xs,_s,t,e);s.layers=this.layers,this.add(s);let r=new nn(xs,_s,t,e);r.layers=this.layers,this.add(r);let a=new nn(xs,_s,t,e);a.layers=this.layers,this.add(a);let o=new nn(xs,_s,t,e);o.layers=this.layers,this.add(o);let l=new nn(xs,_s,t,e);l.layers=this.layers,this.add(l);let u=new nn(xs,_s,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let u of e)this.remove(u);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,f]=this.children,_=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(_,h,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ga=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ql="\\[\\]\\.:\\/",od=new RegExp("["+Ql+"]","g"),tc="[^"+Ql+"]",ld="[^"+Ql.replace("\\.","")+"]",cd=/((?:WC+[\/:])*)/.source.replace("WC",tc),hd=/(WCOD+)?/.source.replace("WCOD",ld),ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),fd=new RegExp("^"+cd+hd+ud+dd+"$"),pd=["material","materials","bones","map"],ca=["__proto__","constructor","prototype"],Sl=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(od,"")}static parseTrackName(t){let e=fd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ca.includes(n)||ca.includes(e.objectIndex)||ca.includes(s)||ca.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===u){u=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Sl;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A0=new Float32Array(1);var eh=new ce,pr=class{constructor(t,e,n=0,s=1/0){this.ray=new nr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(t,e=!0,n=[]){return bl(t,this,n,e),n.sort(nh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bl(t[s],this,n,e);return n.sort(nh),n}};function nh(i,t){return i.distance-t.distance}function bl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bl(r[a],t,e,!0)}}var ac=class ac{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ac.prototype.isMatrix2=!0;var Tl=ac;function ec(i,t,e,n){let s=md(n);switch(e){case Wl:return i*t;case $a:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case Fi:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case Xl:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Ka:return i*t*4/s.components*s.byteLength;case xr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case eo:return Math.max(i,16)*Math.max(t,8)/4;case ja:case to:return Math.max(i,8)*Math.max(t,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case Mr:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bo:case To:case wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sr:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function md(i){switch(i){case an:case kl:return{byteLength:1,components:1};case Us:case Gl:case An:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Xn:case Xa:case je:return{byteLength:4,components:1};case Vl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bd(i){let t=new WeakMap;function e(l,u){let f=l.array,_=l.usage,h=f.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,f,_),l.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,u,f){let _=u.array,h=u.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,_);else{h.sort(s);let m=0;for(let d=1;d<h.length;d++){let M=h[m],p=h[d];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++m,h[m]=p)}h.length=m+1;for(let d=0,M=h.length;d<M;d++){let p=h[d];i.bufferSubData(f,p.start*_.BYTES_PER_ELEMENT,_,p.start,p.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(i.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let _=t.get(l);(!_||_.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,u));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,u),f.version=l.version}}return{get:r,remove:a,update:o}}var Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wd=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yd=`#define PI 3.141592653589793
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
} // validated`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gf=`#ifdef USE_ANISOTROPY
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
#endif`,xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,Sf=`uniform sampler2D dfgLUT;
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
}`,bf=`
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Af=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ff=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bf=`#if defined( USE_MORPHCOLORS )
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
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cp=`float getShadowMask() {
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`uniform float backgroundBlurriness;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`#include <common>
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
}`,Pp=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,kp=`#define LAMBERT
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
}`,Gp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define PHONG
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
}`,Yp=`#define PHONG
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
}`,$p=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,Kp=`#define TOON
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
}`,jp=`uniform float size;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Td,alphahash_pars_fragment:wd,alphamap_fragment:Ad,alphamap_pars_fragment:Ed,alphatest_fragment:Cd,alphatest_pars_fragment:Rd,aomap_fragment:Id,aomap_pars_fragment:Pd,batching_pars_vertex:Ld,batching_vertex:Dd,begin_vertex:Fd,beginnormal_vertex:Nd,bsdfs:Ud,iridescence_fragment:Od,bumpmap_pars_fragment:Bd,clipping_planes_fragment:zd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Gd,clipping_planes_vertex:Vd,color_fragment:Hd,color_pars_fragment:Wd,color_pars_vertex:Xd,color_vertex:qd,common:Yd,defaultnormal_vertex:$d,displacementmap_pars_vertex:Zd,displacementmap_vertex:Jd,emissivemap_fragment:Kd,emissivemap_pars_fragment:jd,colorspace_fragment:Qd,colorspace_pars_fragment:tf,envmap_fragment:ef,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:gf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:lf,fog_fragment:cf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:xf,lights_toon_pars_fragment:_f,lights_phong_fragment:vf,lights_phong_pars_fragment:yf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:bf,lights_fragment_maps:Tf,lights_fragment_end:wf,lightprobes_pars_fragment:Af,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:If,map_fragment:Pf,map_pars_fragment:Lf,map_particle_fragment:Df,map_particle_pars_fragment:Ff,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Of,morphcolor_vertex:Bf,morphnormal_vertex:zf,morphtarget_pars_vertex:kf,morphtarget_vertex:Gf,normal_fragment_begin:Vf,normal_fragment_maps:Hf,normal_pars_fragment:Wf,normal_pars_vertex:Xf,normal_vertex:qf,normalmap_pars_fragment:Yf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:Kf,opaque_fragment:jf,packing:Qf,premultiplied_alpha_fragment:tp,project_vertex:ep,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:up,skinning_vertex:dp,skinnormal_vertex:fp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:xp,transmission_fragment:_p,transmission_pars_fragment:vp,uv_pars_fragment:yp,uv_pars_vertex:Mp,uv_vertex:Sp,worldpos_vertex:bp,background_vert:Tp,background_frag:wp,backgroundCube_vert:Ap,backgroundCube_frag:Ep,cube_vert:Cp,cube_frag:Rp,depth_vert:Ip,depth_frag:Pp,distance_vert:Lp,distance_frag:Dp,equirect_vert:Fp,equirect_frag:Np,linedashed_vert:Up,linedashed_frag:Op,meshbasic_vert:Bp,meshbasic_frag:zp,meshlambert_vert:kp,meshlambert_frag:Gp,meshmatcap_vert:Vp,meshmatcap_frag:Hp,meshnormal_vert:Wp,meshnormal_frag:Xp,meshphong_vert:qp,meshphong_frag:Yp,meshphysical_vert:$p,meshphysical_frag:Zp,meshtoon_vert:Jp,meshtoon_frag:Kp,points_vert:jp,points_frag:Qp,shadow_vert:tm,shadow_frag:em,sprite_vert:nm,sprite_frag:im},Ar=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Le(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:$i});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=$e),new Ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Do=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new de(new Le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fo(i,t,e){return new Ar(i,{minFilter:gi,generateMipmaps:t,type:An,colorSpace:Qs,depthBuffer:e})}function Bs(i,t,e){return new Nn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:dn,blending:$i,depthTest:!1,depthWrite:!1})}function Wh(i){return Bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xh(i){return Bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sm=256,qh=256,rm=512,cc=class{constructor(t){this._cubeMapGenerator=new Do(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Io(6/r),16),sm),o=Math.min(2*a,qh),l=2/o,u=2/a,f=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fo(a,!1,!1),n.texture.minFilter=$e);let _=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=am());let h=this._blurMaterial.uniforms;return h.envMap.value=_.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(_.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Io(s),qh),rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function am(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ri={basic:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:on([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:on([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:on([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:on([Dt.points,Dt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:on([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:on([Dt.common,Dt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:on([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:on([Dt.sprite,Dt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:on([Dt.common,Dt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:on([Dt.lights,Dt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ri.physical={uniforms:on([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Po={r:0,b:0,g:0},om=new ce,du=new te;du.set(-1,0,0,0,1,0,0,0,1);function lm(i,t,e,n,s,r){let a=new Gt(0),o=s===!0?0:1,l,u,f=null,_=0,h=null,m=new WeakMap,d=null;function M(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let g=T.mapping;(g===mi||g===Di||g===mr||g===gr)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(R):T=t.get(T)}return T}function p(R){let T=R.background,g=m.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(R,g));let A=R.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==A){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;d===null&&(d=new cc(i)),g.renderTarget=d.fromTexture(T,A,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function c(R){let T=!1,g=M(R);g===null?C(a,o):g&&g.isColor&&(C(g,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,T){let g=M(T);g&&g.isCubeTexture?(u===void 0&&(u=new de(new Le(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Ki(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,B,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(du),u.material.toneMapped=he.getTransfer(g.colorSpace)!==ve,(f!==g||_!==g.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=g,_=g.version,h=i.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new de(new Fn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Ki(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=he.getTransfer(g.colorSpace)!==ve,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||_!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=g,_=g.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function C(R,T){R.getRGB(Po,jl(i)),e.buffers.color.setClear(Po.r,Po.g,Po.b,T,r)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,C(a,o)},render:c,addToRenderList:w,dispose:E}}function cm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(q,$,k,W,it){let ht=!1,K=_(q,W,k,$);r!==K&&(r=K,u(r.object)),ht=m(q,W,k,it),ht&&d(q,W,k,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,E(q,$,k,W),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function l(){return i.createVertexArray()}function u(q){return i.bindVertexArray(q)}function f(q){return i.deleteVertexArray(q)}function _(q,$,k,W){let it=W.wireframe===!0,ht=n[$.id];ht===void 0&&(ht={},n[$.id]=ht);let K=q.isInstancedMesh===!0?q.id:0,pt=ht[K];pt===void 0&&(pt={},ht[K]=pt);let lt=pt[k.id];lt===void 0&&(lt={},pt[k.id]=lt);let ft=lt[it];return ft===void 0&&(ft=h(l()),lt[it]=ft),ft}function h(q){let $=[],k=[],W=[];for(let it=0;it<e;it++)$[it]=0,k[it]=0,W[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:k,attributeDivisors:W,object:q,attributes:{},index:null}}function m(q,$,k,W){let it=r.attributes,ht=$.attributes,K=0,pt=k.getAttributes();for(let lt in pt)if(pt[lt].location>=0){let yt=it[lt],Tt=ht[lt];if(Tt===void 0&&(lt==="instanceMatrix"&&q.instanceMatrix&&(Tt=q.instanceMatrix),lt==="instanceColor"&&q.instanceColor&&(Tt=q.instanceColor)),yt===void 0||yt.attribute!==Tt||Tt&&yt.data!==Tt.data)return!0;K++}return r.attributesNum!==K||r.index!==W}function d(q,$,k,W){let it={},ht=$.attributes,K=0,pt=k.getAttributes();for(let lt in pt)if(pt[lt].location>=0){let yt=ht[lt];yt===void 0&&(lt==="instanceMatrix"&&q.instanceMatrix&&(yt=q.instanceMatrix),lt==="instanceColor"&&q.instanceColor&&(yt=q.instanceColor));let Tt={};Tt.attribute=yt,yt&&yt.data&&(Tt.data=yt.data),it[lt]=Tt,K++}r.attributes=it,r.attributesNum=K,r.index=W}function M(){let q=r.newAttributes;for(let $=0,k=q.length;$<k;$++)q[$]=0}function p(q){c(q,0)}function c(q,$){let k=r.newAttributes,W=r.enabledAttributes,it=r.attributeDivisors;k[q]=1,W[q]===0&&(i.enableVertexAttribArray(q),W[q]=1),it[q]!==$&&(i.vertexAttribDivisor(q,$),it[q]=$)}function w(){let q=r.newAttributes,$=r.enabledAttributes;for(let k=0,W=$.length;k<W;k++)$[k]!==q[k]&&(i.disableVertexAttribArray(k),$[k]=0)}function C(q,$,k,W,it,ht,K){K===!0?i.vertexAttribIPointer(q,$,k,it,ht):i.vertexAttribPointer(q,$,k,W,it,ht)}function E(q,$,k,W){M();let it=W.attributes,ht=k.getAttributes(),K=$.defaultAttributeValues;for(let pt in ht){let lt=ht[pt];if(lt.location>=0){let ft=it[pt];if(ft===void 0&&(pt==="instanceMatrix"&&q.instanceMatrix&&(ft=q.instanceMatrix),pt==="instanceColor"&&q.instanceColor&&(ft=q.instanceColor)),ft!==void 0){let yt=ft.normalized,Tt=ft.itemSize,re=t.get(ft);if(re===void 0)continue;let ut=re.buffer,Rt=re.type,Pt=re.bytesPerElement,zt=Rt===i.INT||Rt===i.UNSIGNED_INT||ft.gpuType===Xa;if(ft.isInterleavedBufferAttribute){let gt=ft.data,kt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,fe=ft.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Nt=0;Nt<lt.locationSize;Nt++)c(lt.location+Nt,gt.meshPerAttribute);q.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Nt=0;Nt<lt.locationSize;Nt++)p(lt.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Nt=0;Nt<lt.locationSize;Nt++)C(lt.location+Nt,Tt/lt.locationSize,Rt,yt,kt*Pt,(fe+Tt/lt.locationSize*Nt)*Pt,zt)}else{if(ft.isInstancedBufferAttribute){for(let gt=0;gt<lt.locationSize;gt++)c(lt.location+gt,ft.meshPerAttribute);q.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let gt=0;gt<lt.locationSize;gt++)p(lt.location+gt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let gt=0;gt<lt.locationSize;gt++)C(lt.location+gt,Tt/lt.locationSize,Rt,yt,Tt*Pt,Tt/lt.locationSize*gt*Pt,zt)}}else if(K!==void 0){let yt=K[pt];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(lt.location,yt);break;case 3:i.vertexAttrib3fv(lt.location,yt);break;case 4:i.vertexAttrib4fv(lt.location,yt);break;default:i.vertexAttrib1fv(lt.location,yt)}}}}w()}function R(){B();for(let q in n){let $=n[q];for(let k in $){let W=$[k];for(let it in W){let ht=W[it];for(let K in ht)f(ht[K].object),delete ht[K];delete W[it]}}delete n[q]}}function T(q){if(n[q.id]===void 0)return;let $=n[q.id];for(let k in $){let W=$[k];for(let it in W){let ht=W[it];for(let K in ht)f(ht[K].object),delete ht[K];delete W[it]}}delete n[q.id]}function g(q){for(let $ in n){let k=n[$];for(let W in k){let it=k[W];if(it[q.id]===void 0)continue;let ht=it[q.id];for(let K in ht)f(ht[K].object),delete ht[K];delete it[q.id]}}}function A(q){for(let $ in n){let k=n[$],W=q.isInstancedMesh===!0?q.id:0,it=k[W];if(it!==void 0){for(let ht in it){let K=it[ht];for(let pt in K)f(K[pt].object),delete K[pt];delete it[ht]}delete k[W],Object.keys(k).length===0&&delete n[$]}}}function B(){L(),a=!0,r!==s&&(r=s,u(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:w}}function hm(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function o(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let m=0;m<f;m++)h+=u[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function um(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==En&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let A=g===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==an&&g!==je&&!A&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",f=l(u);f!==u&&(jt("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:_,maxTextures:m,maxVertexTextures:d,maxTextureSize:M,maxCubemapSize:p,maxAttributes:c,maxVertexUniforms:w,maxVaryings:C,maxFragmentUniforms:E,maxSamples:R,samples:T}}function dm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(_,h){let m=_.length!==0||h||n!==0||s;return s=h,n=_.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,h){e=f(_,h,0)},this.setState=function(_,h,m){let d=_.clippingPlanes,M=_.clipIntersection,p=_.clipShadows,c=i.get(_);if(!s||d===null||d.length===0||r&&!p)r?f(null):u();else{let w=r?0:n,C=w*4,E=c.clippingState||null;l.value=E,E=f(d,h,C,m);for(let R=0;R!==C;++R)E[R]=e[R];c.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(_,h,m,d){let M=_!==null?_.length:0,p=null;if(M!==0){if(p=l.value,d!==!0||p===null){let c=m+M*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<c)&&(p=new Float32Array(c));for(let C=0,E=m;C!==M;++C,E+=4)a.copy(_[C]).applyMatrix4(w,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Yh=256,fm=3,pm=20,fu=256,pu=16,mm=3,gm=new Y,xm=new Gt,No=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Do(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=gm}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let _=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,d=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(xm));let p=new Ds(n,s,f);return p.position.copy(o),p.update(l,t),l.autoClear=_,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=d,t.background=M,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yh,Io(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Di?this._setSize(t.image.length===0?Yh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fo(t,!1,!1),n=Math.log2(t)-fm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=vm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-mm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ym());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function _m(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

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
	`)}function vm(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pu}},`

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
	`)}function ym(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pm}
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
	`)}function Mm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===mr||m===gr)if(t.has(h)){let d=t.get(h).texture;return o(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let M=new Ar(d.height);return M.fromEquirectangularTexture(i,h),t.set(h,M),h.addEventListener("dispose",u),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,d=m===mr||m===gr,M=m===mi||m===Di;if(d||M){let p=e.get(h),c=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==c)return n===null&&(n=new No(i)),p=d?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let w=h.image;return d&&w&&w.height>0||M&&w&&l(w)?(n===null&&(n=new No(i)),p=d?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",f),p.texture):null}}}return h}function o(h,m){return m===mr?h.mapping=mi:m===gr&&(h.mapping=Di),h}function l(h){let m=0,d=6;for(let M=0;M<d;M++)h[M]!==void 0&&m++;return m===d}function u(h){let m=h.target;m.removeEventListener("dispose",u);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function f(h){let m=h.target;m.removeEventListener("dispose",f);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function _(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function Sm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let M=r.get(d);M&&(t.remove(M),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function u(d,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function f(d){let M=d.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function _(d){let M=d.index,p=d.attributes.position,c=0;if(p===void 0)return;let w=M!==null?M.count:p.count-1,C=p.count>=65535?Rs:Cs,E=new C(Math.ceil(w/3)*6,1),R=E.array;if(M!==null){let g=M.array;c=M.version;for(let A=0,B=0;A<w;A+=3){let L=g[A+0],q=g[A+1],$=g[A+2];R[B++]=L,R[B++]=q,R[B++]=q,R[B++]=$,R[B++]=$,R[B++]=L}}else{c=p.version;for(let g=0,A=0;g<w;g+=3){let B=g+0,L=g+1,q=g+2;R[A++]=B,R[A++]=L,R[A++]=L,R[A++]=q,R[A++]=q,R[A++]=B}}E.version=c;let T=r.get(d);T&&t.remove(T),r.set(d,E)}function h(d){let M=r.get(d);if(M){let p=d.index;p!==null&&M.version<p.version&&_(d)}else _(d);return r.get(d)}function m(){for(let d in s){let M=s[d].deref();M!==void 0&&l(M)}}return{get:u,update:f,getWireframeAttribute:h,dispose:m}}function Tm(i,t,e){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function l(_,h){i.drawElements(n,h,r,_*a),e.update(h,n,1)}function u(_,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,_*a,m),e.update(h,n,m))}function f(_,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,_,0,m);let M=0;for(let p=0;p<m;p++)M+=h[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function wm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Am(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let u=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==_){let B=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],C=0;m===!0&&(C=1),d===!0&&(C=2),M===!0&&(C=3);let E=o.attributes.position.count*C,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let T=new Float32Array(E*R*4*_),g=new Hi(T,E,R,_);g.type=je,g.needsUpdate=!0;let A=C*4;for(let L=0;L<_;L++){let q=p[L],$=c[L],k=w[L],W=E*R*4*L;for(let it=0;it<q.count;it++){let ht=it*A;m===!0&&(s.fromBufferAttribute(q,it),T[W+ht+0]=s.x,T[W+ht+1]=s.y,T[W+ht+2]=s.z,T[W+ht+3]=0),d===!0&&(s.fromBufferAttribute($,it),T[W+ht+4]=s.x,T[W+ht+5]=s.y,T[W+ht+6]=s.z,T[W+ht+7]=0),M===!0&&(s.fromBufferAttribute(k,it),T[W+ht+8]=s.x,T[W+ht+9]=s.y,T[W+ht+10]=s.z,T[W+ht+11]=k.itemSize===4?s.w:1)}}h={count:_,texture:g,size:new $t(E,R)},n.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let M=0;M<u.length;M++)m+=u[M];let d=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Em(i,t,e,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,_=u.geometry,h=t.get(u,_);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==f&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return h}function o(){r=new WeakMap}function l(u){let f=u.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Cm={[Pl]:"LINEAR_TONE_MAPPING",[Ll]:"REINHARD_TONE_MAPPING",[Dl]:"CINEON_TONE_MAPPING",[Fl]:"ACES_FILMIC_TONE_MAPPING",[Ul]:"AGX_TONE_MAPPING",[Ol]:"NEUTRAL_TONE_MAPPING",[Nl]:"CUSTOM_TONE_MAPPING"};function Rm(i,t,e,n,s,r){let a=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,f=new Dn;f.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let _=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new de(f,_),m=new qi(-1,1,1,-1,0,1),d=null,M=null,p=!1,c,w=null,C=[],E=!1,R=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let A=0;A<C.length;A++){let B=C[A];B.setSize&&B.setSize(T,g)}},this.setEffects=function(T){C=T,E=C.length>0&&C[0].isRenderPass===!0;let g=a.width,A=a.height;C.length>0&&o===null&&(o=new hn(g,A,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new hn(g,A,{type:An,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&C.some(L=>L.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&u===null&&(u=new Wn(g,A),r===!0&&(u.format=ii,u.type=Ji)),a.dispose(),a.depthTexture=B?u:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let L=0;L<C.length;L++){let q=C[L];q.setSize&&q.setSize(g,A),B&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(u)}},this.begin=function(T,g){if(p||T.toneMapping===On&&C.length===0)return!1;if(w=g,g!==null){let A=g.width,B=g.height;(a.width!==A||a.height!==B)&&this.setSize(A,B)}return E===!1&&T.setRenderTarget(a),c=T.toneMapping,T.toneMapping=On,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=c,p=!0;let g=performance.now(),A=(g-R)/1e3;R=g;let B=a,L=o;for(let q=0;q<C.length;q++){let $=C[q];$.enabled!==!1&&($.render(T,L,B,A),$.needsSwap!==!1&&(B=L,L=L===o?l:o))}if(d!==T.outputColorSpace||M!==T.toneMapping){d=T.outputColorSpace,M=T.toneMapping,_.defines={},he.getTransfer(d)===ve&&(_.defines.SRGB_TRANSFER="");let q=Cm[M];q&&(_.defines[q]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(w),T.render(h,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),f.dispose(),_.dispose()}}var mu=new rn,gu=new Wn(1,1),xu=new rr(1),_u=new Hi,vu=new wa,yu=new sr,$h=[],Zh=[],Jh=new Float32Array(16),Kh=new Float32Array(9),jh=new Float32Array(4);function zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oo(i,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;jh.set(n),i.uniformMatrix2fv(this.addr,!1,jh),We(e,n)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),We(e,n)}}function Um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,n))return;Jh.set(n),i.uniformMatrix4fv(this.addr,!1,Jh),We(e,n)}}function Om(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Bo(i){return i.version===0&&(i.compareFunction=$l,i.needsUpdate=!0),i}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bo(gu):r=mu,e.setTexture2D(t||r,s)}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vu,s)}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bo(xu):r=yu,e.setTextureCube(t||r,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_u,s)}function Zm(i){switch(i){case 5126:return Im;case 35664:return Pm;case 35665:return Lm;case 35666:return Dm;case 35674:return Fm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Gm;case 36294:return Vm;case 36295:return Hm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return $m}}function Jm(i,t){i.uniform1fv(this.addr,t)}function Km(i,t){let e=zs(t,this.size,2);i.uniform2fv(this.addr,e)}function jm(i,t){let e=zs(t,this.size,3);i.uniform3fv(this.addr,e)}function Qm(i,t){let e=zs(t,this.size,4);i.uniform4fv(this.addr,e)}function tg(i,t){let e=zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function eg(i,t){let e=zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ng(i,t){let e=zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ig(i,t){i.uniform1iv(this.addr,t)}function sg(i,t){i.uniform2iv(this.addr,t)}function rg(i,t){i.uniform3iv(this.addr,t)}function ag(i,t){i.uniform4iv(this.addr,t)}function og(i,t){i.uniform1uiv(this.addr,t)}function lg(i,t){i.uniform2uiv(this.addr,t)}function cg(i,t){i.uniform3uiv(this.addr,t)}function hg(i,t){i.uniform4uiv(this.addr,t)}function ug(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bo(gu):a=mu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function dg(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vu,r[a])}function fg(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bo(xu):a=yu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function pg(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);He(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_u,r[a])}function mg(i){switch(i){case 5126:return Jm;case 35664:return Km;case 35665:return jm;case 35666:return Qm;case 35674:return tg;case 35675:return eg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}var hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zm(e.type)}},uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}},dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function Qh(i,t){i.seq.push(t),i.map[t.id]=t}function gg(i,t,e){let n=i.name,s=n.length;for(oc.lastIndex=0;;){let r=oc.exec(n),a=oc.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){Qh(e,u===void 0?new hc(o,i,t):new uc(o,i,t));break}else{let _=e.map[o];_===void 0&&(_=new dc(o),Qh(e,_)),e=_}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);gg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function tu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xg=37297,_g=0;function vg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var eu=new te;function yg(i){he._getMatrix(eu,he.workingColorSpace,i);let t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case tr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vg(i.getShaderSource(t),o)}else return r}function Mg(i,t){let e=yg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sg={[Pl]:"Linear",[Ll]:"Reinhard",[Dl]:"Cineon",[Fl]:"ACESFilmic",[Ul]:"AgX",[Ol]:"Neutral",[Nl]:"Custom"};function bg(i,t){let e=Sg[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lo=new Y;function Tg(){he.getLuminanceCoefficients(Lo);let i=Lo.x.toFixed(4),t=Lo.y.toFixed(4),e=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function Ag(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Eg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function wr(i){return i!==""}function iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(Cg,Rg)}function Rg(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fc(e)}var Ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(i){return i.replace(Ig,Pg)}function Pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Lg={[Yi]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Dg(i){return Lg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fg={[Di]:"ENVMAP_MODE_REFRACTION"};function Ng(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ug={[Ha]:"ENVMAP_BLENDING_MULTIPLY",[Th]:"ENVMAP_BLENDING_MIX",[wh]:"ENVMAP_BLENDING_ADD"};function Og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ug[i.combine]||"ENVMAP_BLENDING_NONE"}function Bg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Dg(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Ng(e),_=Og(e),h=wg(e),m=Ag(r),d=s.createProgram(),M,p,c=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(wr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(wr).join(`
`),p.length>0&&(p+=`
`)):(M=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),p=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?le.tonemapping_pars_fragment:"",e.toneMapping!==On?bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wr).join(`
`)),a=fc(a),a=iu(a,e),a=su(a,e),o=fc(o),o=iu(o,e),o=su(o,e),a=ru(a),o=ru(o),e.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=c+M+a,C=c+p+o,E=tu(s,s.VERTEX_SHADER,w),R=tu(s,s.FRAGMENT_SHADER,C);s.attachShader(d,E),s.attachShader(d,R),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(L){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(d)||"",$=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(R)||"",W=q.trim(),it=$.trim(),ht=k.trim(),K=!0,pt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,E,R);else{let lt=nu(s,E,"vertex"),ft=nu(s,R,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+lt+`
`+ft)}else W!==""?jt("WebGLProgram: Program Info Log:",W):(it===""||ht==="")&&(pt=!1);pt&&(L.diagnostics={runnable:K,programLog:W,vertexShader:{log:it,prefix:M},fragmentShader:{log:ht,prefix:p}})}s.deleteShader(E),s.deleteShader(R),g=new Os(s,d),A=Eg(s,d)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,xg)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_g++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=E,this.fragmentShader=R,this}var zg=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mc(t),e.set(t,n)),n}},mc=class{constructor(t){this.id=zg++,this.code=t,this.usedTimes=0}};function kg(i){return i===Fi||i===Mr||i===Sr}function Gg(i,t,e,n,s,r){let a=new As,o=new pc,l=new Set,u=[],f=new Map,_=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,A,B,L,q,$){let k=L.fog,W=q.geometry,it=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?L.environment:null,ht=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=t.get(g.envMap||it,ht),pt=h[g.type],lt=n.precision;g.precision!==null&&(lt=n.getMaxPrecision(g.precision),lt!==g.precision&&jt("WebGLProgram.getParameters:",g.precision,"not supported, using",lt,"instead."));let ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,yt=ft!==void 0?ft.length:0,Tt=0;W.morphAttributes.position!==void 0&&(Tt=1),W.morphAttributes.normal!==void 0&&(Tt=2),W.morphAttributes.color!==void 0&&(Tt=3);let re,ut,Rt,Pt;if(pt){let Ct=ri[pt];re=Ct.vertexShader,ut=Ct.fragmentShader}else{re=g.vertexShader,ut=g.fragmentShader;let Ct=o.getVertexShaderStage(g),Qt=o.getFragmentShaderStage(g);o.update(g,Ct,Qt),Rt=Ct.id,Pt=Qt.id}let zt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),kt=q.isInstancedMesh===!0,fe=q.isBatchedMesh===!0,Nt=!!g.map,ie=!!g.matcap,ye=!!K,Kt=ye&&K.isPMREMTexture===!0,Re=!!g.aoMap,se=!!g.lightMap,Fe=!!g.bumpMap&&g.wireframe===!1,ee=!!g.normalMap,Ne=!!g.displacementMap,ge=!!g.emissiveMap,ze=!!g.metalnessMap,Xe=!!g.roughnessMap,qe=g.anisotropy>0,v=g.clearcoat>0,D=g.diffuseRoughness>0,z=g.dispersion>0,U=g.retroreflectivity>0,N=g.iridescence>0,X=g.sheen>0,et=g.transmission>0,H=qe&&!!g.anisotropyMap,y=v&&!!g.clearcoatMap,x=v&&!!g.clearcoatNormalMap,I=v&&!!g.clearcoatRoughnessMap,tt=D&&!!g.diffuseRoughnessMap,V=N&&!!g.iridescenceMap,at=N&&!!g.iridescenceThicknessMap,dt=X&&!!g.sheenColorMap,j=X&&!!g.sheenRoughnessMap,st=!!g.specularMap,mt=!!g.specularColorMap,bt=!!g.specularIntensityMap,O=et&&!!g.transmissionMap,ct=et&&!!g.thicknessMap,xt=!!g.gradientMap,St=!!g.alphaMap,At=g.alphaTest>0,It=!!g.alphaHash,Zt=!!g.extensions,_t=On;g.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let ne=Kt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Ot={shaderID:pt,shaderType:g.type,shaderName:g.name,vertexShader:re,fragmentShader:ut,defines:g.defines,customVertexShaderID:Rt,customFragmentShaderID:Pt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:lt,batching:fe,batchingColor:fe&&q._colorsTexture!==null,instancing:kt,instancingColor:kt&&q.instanceColor!==null,instancingMorph:kt&&q.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Nt,matcap:ie,envMap:ye,envMapMode:ye&&K.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?ne.length-1:null,envMapSize:Kt?ne[0].width:null,aoMap:Re,lightMap:se,bumpMap:Fe,normalMap:ee,displacementMap:Ne,emissiveMap:ge,normalMapObjectSpace:ee&&g.normalMapType===Ch,normalMapTangentSpace:ee&&g.normalMapType===Ro,packedNormalMap:ee&&g.normalMapType===Ro&&kg(g.normalMap.format),metalnessMap:ze,roughnessMap:Xe,anisotropy:qe,anisotropyMap:H,clearcoat:v,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:I,diffuseRoughness:D,diffuseRoughnessMap:tt,dispersion:z,retroreflection:U,iridescence:N,iridescenceMap:V,iridescenceThicknessMap:at,sheen:X,sheenColorMap:dt,sheenRoughnessMap:j,specularMap:st,specularColorMap:mt,specularIntensityMap:bt,transmission:et,transmissionMap:O,thicknessMap:ct,gradientMap:xt,opaque:g.transparent===!1&&g.blending===Ns&&g.alphaToCoverage===!1,alphaMap:St,alphaTest:At,alphaHash:It,combine:g.combine,mapUv:Nt&&m(g.map.channel),aoMapUv:Re&&m(g.aoMap.channel),lightMapUv:se&&m(g.lightMap.channel),bumpMapUv:Fe&&m(g.bumpMap.channel),normalMapUv:ee&&m(g.normalMap.channel),displacementMapUv:Ne&&m(g.displacementMap.channel),emissiveMapUv:ge&&m(g.emissiveMap.channel),metalnessMapUv:ze&&m(g.metalnessMap.channel),roughnessMapUv:Xe&&m(g.roughnessMap.channel),anisotropyMapUv:H&&m(g.anisotropyMap.channel),clearcoatMapUv:y&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:V&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(g.sheenRoughnessMap.channel),specularMapUv:st&&m(g.specularMap.channel),specularColorMapUv:mt&&m(g.specularColorMap.channel),specularIntensityMapUv:bt&&m(g.specularIntensityMap.channel),transmissionMapUv:O&&m(g.transmissionMap.channel),thicknessMapUv:ct&&m(g.thicknessMap.channel),alphaMapUv:St&&m(g.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ee||qe),vertexNormals:!!W.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!W.attributes.uv&&(Nt||St),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||W.attributes.normal===void 0&&ee===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:gt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Tt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Nt&&g.map.isVideoTexture===!0&&he.getTransfer(g.map.colorSpace)===ve,decodeVideoTextureEmissive:ge&&g.emissiveMap.isVideoTexture===!0&&he.getTransfer(g.emissiveMap.colorSpace)===ve,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Un,flipSided:g.side===dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&g.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function M(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let B in g.defines)A.push(B),A.push(g.defines[B]);return g.isRawShaderMaterial===!1&&(p(A,g),c(A,g)),A.push(g.customProgramCacheKey),A.join()}function p(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function c(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function w(g){let A=h[g.type],B;if(A){let L=ri[A];B=Gh.clone(L.uniforms)}else B=g.uniforms;return B}function C(g,A){let B=f.get(A);return B!==void 0?++B.usedTimes:(B=new Bg(i,A,g,s),u.push(B),f.set(A,B)),B}function E(g){if(--g.usedTimes===0){let A=u.indexOf(g);u[A]=u[u.length-1],u.pop(),f.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function T(){o.dispose()}return{getParameters:d,getProgramCacheKey:M,getUniforms:w,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:T}}function Vg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,d,M,p,c){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:m,material:d,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:p,group:c},i[t]=w):(w.id=h.id,w.object=h,w.geometry=m,w.material=d,w.materialVariant=a(h),w.groupOrder=M,w.renderOrder=h.renderOrder,w.z=p,w.group=c),t++,w}function l(h,m,d,M,p,c,w){w.reversedDepth===!0&&(p=-p);let C=o(h,m,d,M,p,c);d.transmission>0?n.push(C):d.transparent===!0?s.push(C):e.push(C)}function u(h,m,d,M,p,c){let w=o(h,m,d,M,p,c);d.transmission>0?n.unshift(w):d.transparent===!0?s.unshift(w):e.unshift(w)}function f(h,m){e.length>1&&e.sort(h||Hg),n.length>1&&n.sort(m||ou),s.length>1&&s.sort(m||ou)}function _(){for(let h=t,m=i.length;h<m;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:u,finish:_,sort:f}}function Wg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lu,i.set(n,[a])):s>=r.length?(a=new lu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Xg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Gt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Yg=0;function $g(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zg(i){let t=new Xg,e=qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ce,a=new ce;function o(u){let f=0,_=0,h=0,m=0,d=0,M=0,p=0,c=0,w=0,C=0,E=0,R=0,T=0,g=0,A=0,B=0;u.sort($g);for(let q=0,$=u.length;q<$;q++){let k=u[q],W=k.color,it=k.intensity,ht=k.distance,K=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Fi?K=k.shadow.map.texture:K=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)f+=W.r*it,_+=W.g*it,h+=W.b*it;else if(k.isSunLight){let pt=t.get(k);if(pt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let lt=k.shadow,ft=e.get(k);ft.shadowIntensity=lt.intensity,ft.shadowBias=lt.bias,ft.shadowNormalBias=lt.normalBias,ft.shadowRadius=lt.radius,ft.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),n.sunShadow[d]=ft,n.sunShadowMap[d]=K;let yt=lt.getViewportCount();for(let Tt=0;Tt<yt;Tt++)n.sunShadowMatrix[M+Tt]=lt.getMatrix(Tt),n.sunShadowCascade[M+Tt]=lt._cascadeData[Tt];M+=yt,d++}n.sun[m]=pt,m++}else if(k.isDirectionalLight){let pt=t.get(k);if(pt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let lt=k.shadow,ft=e.get(k);ft.shadowIntensity=lt.intensity,ft.shadowBias=lt.bias,ft.shadowNormalBias=lt.normalBias,ft.shadowRadius=lt.radius,ft.shadowMapSize=lt.mapSize,n.directionalShadow[p]=ft,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=k.shadow.matrix,R++}n.directional[p]=pt,p++}else if(k.isSpotLight){let pt=t.get(k);pt.position.setFromMatrixPosition(k.matrixWorld),pt.color.copy(W).multiplyScalar(it),pt.distance=ht,pt.coneCos=Math.cos(k.angle),pt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),pt.decay=k.decay,n.spot[w]=pt;let lt=k.shadow;if(k.map&&(n.spotLightMap[A]=k.map,A++,lt.updateMatrices(k),k.castShadow&&B++),n.spotLightMatrix[w]=lt.matrix,k.castShadow){let ft=e.get(k);ft.shadowIntensity=lt.intensity,ft.shadowBias=lt.bias,ft.shadowNormalBias=lt.normalBias,ft.shadowRadius=lt.radius,ft.shadowMapSize=lt.mapSize,n.spotShadow[w]=ft,n.spotShadowMap[w]=K,g++}w++}else if(k.isRectAreaLight){let pt=t.get(k);pt.color.copy(W).multiplyScalar(it),pt.halfWidth.set(k.width*.5,0,0),pt.halfHeight.set(0,k.height*.5,0),n.rectArea[C]=pt,C++}else if(k.isPointLight){let pt=t.get(k);if(pt.color.copy(k.color).multiplyScalar(k.intensity),pt.distance=k.distance,pt.decay=k.decay,k.castShadow){let lt=k.shadow,ft=e.get(k);ft.shadowIntensity=lt.intensity,ft.shadowBias=lt.bias,ft.shadowNormalBias=lt.normalBias,ft.shadowRadius=lt.radius,ft.shadowMapSize=lt.mapSize,ft.shadowCameraNear=lt.camera.near,ft.shadowCameraFar=lt.camera.far,n.pointShadow[c]=ft,n.pointShadowMap[c]=K,n.pointShadowMatrix[c]=k.shadow.matrix,T++}n.point[c]=pt,c++}else if(k.isHemisphereLight){let pt=t.get(k);pt.skyColor.copy(k.color).multiplyScalar(it),pt.groundColor.copy(k.groundColor).multiplyScalar(it),n.hemi[E]=pt,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=_,n.ambient[2]=h;let L=n.hash;(L.sunLength!==m||L.directionalLength!==p||L.pointLength!==c||L.spotLength!==w||L.rectAreaLength!==C||L.hemiLength!==E||L.numSunShadows!==d||L.numDirectionalShadows!==R||L.numPointShadows!==T||L.numSpotShadows!==g||L.numSpotMaps!==A)&&(n.sun.length=m,n.directional.length=p,n.spot.length=w,n.rectArea.length=C,n.point.length=c,n.hemi.length=E,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-B,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=B,L.sunLength=m,L.directionalLength=p,L.pointLength=c,L.spotLength=w,L.rectAreaLength=C,L.hemiLength=E,L.numSunShadows=d,L.numDirectionalShadows=R,L.numPointShadows=T,L.numSpotShadows=g,L.numSpotMaps=A,n.version=Yg++)}function l(u,f){let _=0,h=0,m=0,d=0,M=0,p=0,c=f.matrixWorldInverse;for(let w=0,C=u.length;w<C;w++){let E=u[w];if(E.isSunLight){let R=n.sun[_];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(c),_++}else if(E.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(c),h++}else if(E.isSpotLight){let R=n.spot[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(c),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(c),d++}else if(E.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(c),a.identity(),r.copy(E.matrixWorld),r.premultiply(c),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(c),m++}else if(E.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(c),p++}}}return{setup:o,setupView:l,state:n}}function cu(i){let t=new Zg(i),e=[],n=[],s=[];function r(_){f.camera=_,e.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):e.push(_)}function o(_){n.push(_)}function l(){t.setup(e),s.sort((_,h)=>_.priority-h.priority||_.id-h.id)}function u(_){t.setupView(e,_)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function Jg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cu(i),t.set(s,[o])):r>=a.length?(o=new cu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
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
}`,Qg=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],t0=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],hu=new ce,Tr=new Y,lc=new Y;function e0(i,t,e){let n=new Ei,s=new $t,r=new $t,a=new be,o=new Ra,l=new Ia,u={},f=e.maxTextureSize,_={[Li]:dn,[dn]:Li,[Un]:Un},h=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Kg,fragmentShader:jg}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let d=new Dn;d.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new de(d,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yi;let c=this.type;this.render=function(T,g,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===rh&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yi);let B=i.getRenderTarget(),L=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),$=i.state;$.setBlending($i),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let k=c!==this.type;k&&g.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(it=>it.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,it=T.length;W<it;W++){let ht=T[W],K=ht.shadow;if(K===void 0){jt("WebGLShadowMap:",ht,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let pt=K.getFrameExtents();s.multiply(pt),r.copy(K.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/pt.x),s.x=r.x*pt.x,K.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/pt.y),s.y=r.y*pt.y,K.mapSize.y=r.y));let lt=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=lt,K.map===null||k===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Fs){if(ht.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new hn(s.x,s.y,{format:Fi,type:An,minFilter:$e,magFilter:$e,generateMipmaps:!1}),K.map.texture.name=ht.name+".shadowMap",K.map.depthTexture=new Wn(s.x,s.y,je),K.map.depthTexture.name=ht.name+".shadowMapDepth",K.map.depthTexture.format=jn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=me,K.map.depthTexture.magFilter=me}else ht.isPointLight?(K.map=new Ar(s.x),K.map.depthTexture=new rr(s.x,Xn)):(K.map=new hn(s.x,s.y),K.map.depthTexture=new Wn(s.x,s.y,Xn)),K.map.depthTexture.name=ht.name+".shadowMap",K.map.depthTexture.format=jn,this.type===Yi?(K.map.depthTexture.compareFunction=lt?Yl:ql,K.map.depthTexture.minFilter=$e,K.map.depthTexture.magFilter=$e):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=me,K.map.depthTexture.magFilter=me);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let ft=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ht.isPointLight!==!0&&K.updateMatrices(ht,A);let yt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let Tt=0;Tt<ft;Tt++){let re=K.getCamera(Tt);if(ht.isPointLight){let ut=K.camera,Rt=K.matrix,Pt=ht.distance||ut.far;Pt!==ut.far&&(ut.far=Pt,ut.updateProjectionMatrix()),Tr.setFromMatrixPosition(ht.matrixWorld),ut.position.copy(Tr),lc.copy(ut.position),lc.add(Qg[Tt]),ut.up.copy(t0[Tt]),ut.lookAt(lc),ut.updateMatrixWorld(),Rt.makeTranslation(-Tr.x,-Tr.y,-Tr.z),hu.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),K._frustum.setFromProjectionMatrix(hu,ut.coordinateSystem,ut.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(K.map),i.clear());let ut=K.getViewport(Tt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),$.viewport(a)}n=K.getFrustum(Tt),E(g,A,re,ht,yt,this.type)}K.isPointLightShadow!==!0&&this.type===Fs&&w(K,A),K.needsUpdate=!1}c=this.type,p.needsUpdate=!1,i.setRenderTarget(B,L,q)};function w(T,g){let A=t.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new hn(s.x,s.y,{format:Fi,type:An}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,A,h,M,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,A,m,M,null)}function C(T,g,A,B){let L=null,q=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(q!==void 0)L=q;else if(L=A.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let $=L.uuid,k=g.uuid,W=u[$];W===void 0&&(W={},u[$]=W);let it=W[k];it===void 0&&(it=L.clone(),W[k]=it,g.addEventListener("dispose",R)),L=it}if(L.visible=g.visible,L.wireframe=g.wireframe,B===Fs?L.side=g.shadowSide!==null?g.shadowSide:g.side:L.side=g.shadowSide!==null?g.shadowSide:_[g.side],L.alphaMap=g.alphaMap,L.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,L.map=g.map,L.clipShadows=g.clipShadows,L.clippingPlanes=g.clippingPlanes,L.clipIntersection=g.clipIntersection,L.displacementMap=g.displacementMap,L.displacementScale=g.displacementScale,L.displacementBias=g.displacementBias,L.wireframeLinewidth=g.wireframeLinewidth,L.linewidth=g.linewidth,A.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let $=i.properties.get(L);$.light=A}return L}function E(T,g,A,B,L,q){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&q===Fs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let W=t.update(T),it=T.material;if(Array.isArray(it)){let ht=W.groups;for(let K=0,pt=ht.length;K<pt;K++){let lt=ht[K],ft=it[lt.materialIndex];if(ft&&ft.visible){let yt=C(T,ft,B,q);T.onBeforeShadow(i,T,g,A,W,yt,lt),i.renderBufferDirect(A,null,W,yt,T,lt),T.onAfterShadow(i,T,g,A,W,yt,lt)}}}else if(it.visible){let ht=C(T,it,B,q);T.onBeforeShadow(i,T,g,A,W,ht,null),i.renderBufferDirect(A,null,W,ht,T,null),T.onAfterShadow(i,T,g,A,W,ht,null)}}let k=T.children;for(let W=0,it=k.length;W<it;W++)E(k[W],g,A,B,L,q)}function R(T){T.target.removeEventListener("dispose",R);for(let A in u){let B=u[A],L=T.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function n0(i,t){function e(){let O=!1,ct=new be,xt=null,St=new be(0,0,0,0);return{setMask:function(At){xt!==At&&!O&&(i.colorMask(At,At,At,At),xt=At)},setLocked:function(At){O=At},setClear:function(At,It,Zt,_t,ne){ne===!0&&(At*=_t,It*=_t,Zt*=_t),ct.set(At,It,Zt,_t),St.equals(ct)===!1&&(i.clearColor(At,It,Zt,_t),St.copy(ct))},reset:function(){O=!1,xt=null,St.set(-1,0,0,0)}}}function n(){let O=!1,ct=!1,xt=null,St=null,At=null;return{setReversed:function(It){if(ct!==It){let Zt=t.get("EXT_clip_control");It?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),ct=It;let _t=At;At=null,this.setClear(_t)}},getReversed:function(){return ct},setTest:function(It){It?gt(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(It){xt!==It&&!O&&(i.depthMask(It),xt=It)},setFunc:function(It){if(ct&&(It=zh[It]),St!==It){switch(It){case fa:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=It}},setLocked:function(It){O=It},setClear:function(It){At!==It&&(At=It,ct&&(It=1-It),i.clearDepth(It))},reset:function(){O=!1,xt=null,St=null,At=null,ct=!1}}}function s(){let O=!1,ct=null,xt=null,St=null,At=null,It=null,Zt=null,_t=null,ne=null;return{setTest:function(Ot){O||(Ot?gt(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Ot){ct!==Ot&&!O&&(i.stencilMask(Ot),ct=Ot)},setFunc:function(Ot,Ct,Qt){(xt!==Ot||St!==Ct||At!==Qt)&&(i.stencilFunc(Ot,Ct,Qt),xt=Ot,St=Ct,At=Qt)},setOp:function(Ot,Ct,Qt){(It!==Ot||Zt!==Ct||_t!==Qt)&&(i.stencilOp(Ot,Ct,Qt),It=Ot,Zt=Ct,_t=Qt)},setLocked:function(Ot){O=Ot},setClear:function(Ot){ne!==Ot&&(i.clearStencil(Ot),ne=Ot)},reset:function(){O=!1,ct=null,xt=null,St=null,At=null,It=null,Zt=null,_t=null,ne=null}}}let r=new e,a=new n,o=new s,l={},u=new WeakMap,f={},_={},h={},m=new WeakMap,d=[],M=null,p=!1,c=null,w=null,C=null,E=null,R=null,T=null,g=null,A=new Gt(0,0,0),B=0,L=!1,q=null,$=null,k=null,W=null,it=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,pt=0,lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(lt)[1]),K=pt>=1):lt.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),K=pt>=2);let ft=null,yt={},Tt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),ut=new be().fromArray(Tt),Rt=new be().fromArray(re);function Pt(O,ct,xt,St){let At=new Uint8Array(4),It=i.createTexture();i.bindTexture(O,It),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<xt;Zt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ct+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return It}let zt={};zt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(i.DEPTH_TEST),a.setFunc(ys),ee(!1),Ne(wl),gt(i.CULL_FACE),se($i);function gt(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function kt(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function fe(O,ct){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ct&&h[i.READ_FRAMEBUFFER]===ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ct),h[i.DRAW_FRAMEBUFFER]=ct,h[i.READ_FRAMEBUFFER]=ct,!0):h[O]===ct?!1:(i.bindFramebuffer(O,ct),h[O]=ct,!0)}function Nt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function ie(O,ct){let xt=d,St=!1;if(O){xt=m.get(ct),xt===void 0&&(xt=[],m.set(ct,xt));let At=O.textures;if(xt.length!==At.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Zt=At.length;It<Zt;It++)xt[It]=i.COLOR_ATTACHMENT0+It;xt.length=At.length,St=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,St=!0);St&&i.drawBuffers(xt)}function ye(O){return M!==O?(i.useProgram(O),M=O,!0):!1}let Kt={[Zi]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};Kt[ch]=i.MIN,Kt[hh]=i.MAX;let Re={[uh]:i.ZERO,[dh]:i.ONE,[fh]:i.SRC_COLOR,[Rl]:i.SRC_ALPHA,[vh]:i.SRC_ALPHA_SATURATE,[xh]:i.DST_COLOR,[mh]:i.DST_ALPHA,[ph]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[gh]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[Mh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function se(O,ct,xt,St,At,It,Zt,_t,ne,Ot){if(O===$i){p===!0&&(kt(i.BLEND),p=!1);return}if(p===!1&&(gt(i.BLEND),p=!0),O!==ah){if(O!==c||Ot!==L){if((w!==Zi||R!==Zi)&&(i.blendEquation(i.FUNC_ADD),w=Zi,R=Zi),Ot)switch(O){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Al:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",O);break}C=null,E=null,T=null,g=null,A.set(0,0,0),B=0,c=O,L=Ot}return}At=At||ct,It=It||xt,Zt=Zt||St,(ct!==w||At!==R)&&(i.blendEquationSeparate(Kt[ct],Kt[At]),w=ct,R=At),(xt!==C||St!==E||It!==T||Zt!==g)&&(i.blendFuncSeparate(Re[xt],Re[St],Re[It],Re[Zt]),C=xt,E=St,T=It,g=Zt),(_t.equals(A)===!1||ne!==B)&&(i.blendColor(_t.r,_t.g,_t.b,ne),A.copy(_t),B=ne),c=O,L=!1}function Fe(O,ct){O.side===Un?kt(i.CULL_FACE):gt(i.CULL_FACE);let xt=O.side===dn;ct&&(xt=!xt),ee(xt),O.blending===Ns&&O.transparent===!1?se($i):se(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let St=O.stencilWrite;o.setTest(St),St&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ze(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(O){q!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),q=O)}function Ne(O){O!==ih?(gt(i.CULL_FACE),O!==$&&(O===wl?i.cullFace(i.BACK):O===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),$=O}function ge(O){O!==k&&(K&&i.lineWidth(O),k=O)}function ze(O,ct,xt){O?(gt(i.POLYGON_OFFSET_FILL),(W!==ct||it!==xt)&&(W=ct,it=xt,a.getReversed()&&(ct=-ct,xt=-xt),i.polygonOffset(ct,xt))):kt(i.POLYGON_OFFSET_FILL)}function Xe(O){O?gt(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function qe(O){O===void 0&&(O=i.TEXTURE0+ht-1),ft!==O&&(i.activeTexture(O),ft=O)}function v(O,ct,xt){xt===void 0&&(ft===null?xt=i.TEXTURE0+ht-1:xt=ft);let St=yt[xt];St===void 0&&(St={type:void 0,texture:void 0},yt[xt]=St),(St.type!==O||St.texture!==ct)&&(ft!==xt&&(i.activeTexture(xt),ft=xt),i.bindTexture(O,ct||zt[O]),St.type=O,St.texture=ct)}function D(){let O=yt[ft];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function z(){try{i.compressedTexImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function U(){try{i.compressedTexImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function N(){try{i.texSubImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function X(){try{i.texSubImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function y(){try{i.texStorage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function x(){try{i.texStorage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function I(){try{i.texImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function tt(){try{i.texImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function V(O){return _[O]!==void 0?_[O]:i.getParameter(O)}function at(O,ct){_[O]!==ct&&(i.pixelStorei(O,ct),_[O]=ct)}function dt(O){ut.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ut.copy(O))}function j(O){Rt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Rt.copy(O))}function st(O,ct){let xt=u.get(ct);xt===void 0&&(xt=new WeakMap,u.set(ct,xt));let St=xt.get(O);St===void 0&&(St=i.getUniformBlockIndex(ct,O.name),i.uniformBlockBinding(ct,St,St),xt.set(O,St))}function mt(O,ct,xt){let At=u.get(ct).get(O);l[At]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,xt),l[At]=xt)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},_={},ft=null,yt={},h={},l={},m=new WeakMap,d=[],M=null,p=!1,c=null,w=null,C=null,E=null,R=null,T=null,g=null,A=new Gt(0,0,0),B=0,L=!1,q=null,$=null,k=null,W=null,it=null,ut.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:kt,bindFramebuffer:fe,getBoundFramebuffer:Nt,drawBuffers:ie,useProgram:ye,setBlending:se,setMaterial:Fe,setFlipSided:ee,setCullFace:Ne,setLineWidth:ge,setPolygonOffset:ze,setScissorTest:Xe,activeTexture:qe,bindTexture:v,unbindTexture:D,compressedTexImage2D:z,compressedTexImage3D:U,texImage2D:I,texImage3D:tt,pixelStorei:at,getParameter:V,updateUBOMapping:st,uniformBlockBinding:mt,texStorage2D:y,texStorage3D:x,texSubImage2D:N,texSubImage3D:X,compressedTexSubImage2D:et,compressedTexSubImage3D:H,scissor:dt,viewport:j,reset:bt}}function i0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $t,f=new WeakMap,_=new Set,h,m=new WeakMap,d=new Set,M=new FinalizationRegistry(y=>d.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(y,x){return p?new OffscreenCanvas(y,x):bs("canvas")}function w(y,x,I){let tt=1,V=H(y);if((V.width>I||V.height>I)&&(tt=I/Math.max(V.width,V.height)),tt<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let at=Math.floor(tt*V.width),dt=Math.floor(tt*V.height);h===void 0&&(h=c(at,dt));let j=x?c(at,dt):h;return j.width=at,j.height=dt,j.getContext("2d").drawImage(y,0,0,at,dt),jt("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+at+"x"+dt+")."),j}else return"data"in y&&jt("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),y;return y}function C(y){return y.type===je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function E(y){i.generateMipmap(y)}function R(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,x,I,tt,V,at=!1){if(y!==null){if(i[y]!==void 0)return i[y];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let dt;tt&&(dt=t.get("EXT_texture_norm16"),dt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=x;if(x===i.RED&&(I===i.FLOAT&&(j=i.R32F),I===i.HALF_FLOAT&&(j=i.R16F),I===i.UNSIGNED_BYTE&&(j=i.R8),I===i.UNSIGNED_SHORT&&dt&&(j=dt.R16_EXT),I===i.SHORT&&dt&&(j=dt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(j=i.R8UI),I===i.UNSIGNED_SHORT&&(j=i.R16UI),I===i.UNSIGNED_INT&&(j=i.R32UI),I===i.BYTE&&(j=i.R8I),I===i.SHORT&&(j=i.R16I),I===i.INT&&(j=i.R32I)),x===i.RG&&(I===i.FLOAT&&(j=i.RG32F),I===i.HALF_FLOAT&&(j=i.RG16F),I===i.UNSIGNED_BYTE&&(j=i.RG8),I===i.UNSIGNED_SHORT&&dt&&(j=dt.RG16_EXT),I===i.SHORT&&dt&&(j=dt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(j=i.RG8UI),I===i.UNSIGNED_SHORT&&(j=i.RG16UI),I===i.UNSIGNED_INT&&(j=i.RG32UI),I===i.BYTE&&(j=i.RG8I),I===i.SHORT&&(j=i.RG16I),I===i.INT&&(j=i.RG32I)),x===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(j=i.RGB8UI),I===i.UNSIGNED_SHORT&&(j=i.RGB16UI),I===i.UNSIGNED_INT&&(j=i.RGB32UI),I===i.BYTE&&(j=i.RGB8I),I===i.SHORT&&(j=i.RGB16I),I===i.INT&&(j=i.RGB32I)),x===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),I===i.UNSIGNED_INT&&(j=i.RGBA32UI),I===i.BYTE&&(j=i.RGBA8I),I===i.SHORT&&(j=i.RGBA16I),I===i.INT&&(j=i.RGBA32I)),x===i.RGB&&(I===i.UNSIGNED_SHORT&&dt&&(j=dt.RGB16_EXT),I===i.SHORT&&dt&&(j=dt.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),x===i.RGBA){let st=at?tr:he.getTransfer(V);I===i.FLOAT&&(j=i.RGBA32F),I===i.HALF_FLOAT&&(j=i.RGBA16F),I===i.UNSIGNED_BYTE&&(j=st===ve?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&dt&&(j=dt.RGBA16_EXT),I===i.SHORT&&dt&&(j=dt.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(y,x){let I;return y?x===null||x===Xn||x===Ji?I=i.DEPTH24_STENCIL8:x===je?I=i.DEPTH32F_STENCIL8:x===Us&&(I=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Xn||x===Ji?I=i.DEPTH_COMPONENT24:x===je?I=i.DEPTH_COMPONENT32F:x===Us&&(I=i.DEPTH_COMPONENT16),I}function A(y,x){return C(y)===!0||y.isFramebufferTexture&&y.minFilter!==me&&y.minFilter!==$e?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function B(y){let x=new WeakRef(y);n.get(y).__ref=x,d.add(x),M.register(y,x,x)}function L(y){let x=n.get(y).__ref;x!==void 0&&(d.delete(x),M.unregister(x))}function q(y){k(y.target)}function $(y){W(y.target)}function k(y){y.removeEventListener("dispose",q),L(y),ht(y),y.isVideoTexture&&f.delete(y),y.isHTMLTexture&&_.delete(y)}function W(y){y.removeEventListener("dispose",$),L(y),pt(y)}function it(){for(let y of d){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?W(x):k(x))}d.clear(),_.clear()}function ht(y){let x=n.get(y);if(x.__webglInit===void 0)return;let I=y.source,tt=m.get(I);if(tt){let V=tt[x.__cacheKey];V.usedTimes--,V.usedTimes===0&&K(y),Object.keys(tt).length===0&&m.delete(I)}n.remove(y)}function K(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let I=y.source,tt=m.get(I);delete tt[x.__cacheKey],a.memory.textures--}function pt(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let I=y.depthTexture;if(I&&I.renderTarget===y&&k(I),y.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(x.__webglFramebuffer[V]))for(let at=0;at<x.__webglFramebuffer[V].length;at++)i.deleteFramebuffer(x.__webglFramebuffer[V][at]);else i.deleteFramebuffer(x.__webglFramebuffer[V]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[V])}else{if(Array.isArray(x.__webglFramebuffer))for(let V=0;V<x.__webglFramebuffer.length;V++)i.deleteFramebuffer(x.__webglFramebuffer[V]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let V=0;V<x.__webglColorRenderbuffer.length;V++)x.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[V]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let tt=y.textures;for(let V=0,at=tt.length;V<at;V++){let dt=n.get(tt[V]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(tt[V])}n.remove(y)}let lt=0;function ft(){lt=0}function yt(){return lt}function Tt(y){lt=y}function re(){let y=lt;return y>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),lt+=1,y}function ut(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function Rt(y,x){let I=n.get(y);if(y.isVideoTexture&&X(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&I.__version!==y.version){let tt=y.image;if(tt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(I,y,x);return}}else y.isExternalTexture&&(I.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+x)}function Pt(y,x){let I=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&I.__version!==y.version){se(I,y,x);return}else y.isExternalTexture&&(I.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+x)}function zt(y,x){let I=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&I.__version!==y.version){se(I,y,x);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+x)}function gt(y,x){let I=n.get(y);if(y.version>0&&I.__version!==y.version){Fe(I,y,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+x)}let kt={[Ms]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},fe={[me]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[zl]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Ah]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Nt={[Ih]:i.NEVER,[$l]:i.ALWAYS,[Ph]:i.LESS,[ql]:i.LEQUAL,[Lh]:i.EQUAL,[Yl]:i.GEQUAL,[Dh]:i.GREATER,[Fh]:i.NOTEQUAL};function ie(y,x){let I=x.magFilter,tt=x.minFilter;if(x.type===je&&x.format!==jn&&x.format!==ii&&t.has("OES_texture_float_linear")===!1&&((I!==me||tt!==me&&tt!==Wa)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=me,tt=tt!==me&&tt!==$e&&x.mipmaps.length>0?Wa:me),i.texParameteri(y,i.TEXTURE_WRAP_S,kt[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,kt[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,kt[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,fe[I]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,fe[tt]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Nt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===me||x.minFilter!==zl&&x.minFilter!==gi||x.type===je&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ye(y,x){let I=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",q),B(x));let tt=x.source,V=m.get(tt);V===void 0&&(V={},m.set(tt,V));let at=ut(x);if(at!==y.__cacheKey){V[at]===void 0&&(V[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),V[at].usedTimes++;let dt=V[y.__cacheKey];dt!==void 0&&(V[y.__cacheKey].usedTimes--,dt.usedTimes===0&&K(x)),y.__cacheKey=at,y.__webglTexture=V[at].texture}return I}function Kt(y,x,I){return Math.floor(Math.floor(y/I)/x)}function Re(y,x,I,tt){let at=y.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,I,tt,x.data);else{at.sort((bt,O)=>bt.start-O.start);let dt=0;for(let bt=1;bt<at.length;bt++){let O=at[dt],ct=at[bt],xt=O.start+O.count,St=Kt(ct.start,x.width,4),At=Kt(O.start,x.width,4);ct.start<=xt+1&&St===At&&Kt(ct.start+ct.count-1,x.width,4)===St?O.count=Math.max(O.count,ct.start+ct.count-O.start):(++dt,at[dt]=ct)}at.length=dt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let bt=0,O=at.length;bt<O;bt++){let ct=at[bt],xt=Math.floor(ct.start/4),St=Math.ceil(ct.count/4),At=xt%x.width,It=Math.floor(xt/x.width),Zt=St,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,At,It,Zt,_t,I,tt,x.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function se(y,x,I){let tt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(tt=i.TEXTURE_3D);let V=ye(y,x),at=x.source;e.bindTexture(tt,y.__webglTexture,i.TEXTURE0+I);let dt=n.get(at);if(at.version!==dt.__version||V===!0){if(e.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let _t=he.getPrimaries(he.workingColorSpace),ne=x.colorSpace===xi?null:he.getPrimaries(x.colorSpace),Ot=x.colorSpace===xi||_t===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let st=w(x.image,!1,s.maxTextureSize);st=et(x,st);let mt=r.convert(x.format,x.colorSpace),bt=r.convert(x.type),O=T(x.internalFormat,mt,bt,x.normalized,x.colorSpace,x.isVideoTexture);ie(tt,x);let ct,xt=x.mipmaps,St=x.isVideoTexture!==!0,At=dt.__version===void 0||V===!0,It=at.dataReady,Zt=A(x,st);if(x.isDepthTexture)O=g(x.format===ii,x.type),At&&(St?e.texStorage2D(i.TEXTURE_2D,1,O,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,O,st.width,st.height,0,mt,bt,null));else if(x.isDataTexture)if(xt.length>0){St&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,O,xt[0].width,xt[0].height);for(let _t=0,ne=xt.length;_t<ne;_t++)ct=xt[_t],St?It&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,mt,bt,ct.data):e.texImage2D(i.TEXTURE_2D,_t,O,ct.width,ct.height,0,mt,bt,ct.data);x.generateMipmaps=!1}else St?(At&&e.texStorage2D(i.TEXTURE_2D,Zt,O,st.width,st.height),It&&Re(x,st,mt,bt)):e.texImage2D(i.TEXTURE_2D,0,O,st.width,st.height,0,mt,bt,st.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){St&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,O,xt[0].width,xt[0].height,st.depth);for(let _t=0,ne=xt.length;_t<ne;_t++)if(ct=xt[_t],x.format!==En)if(mt!==null)if(St){if(It)if(x.layerUpdates.size>0){let Ot=ec(ct.width,ct.height,x.format,x.type);for(let Ct of x.layerUpdates){let Qt=ct.data.subarray(Ct*Ot/ct.data.BYTES_PER_ELEMENT,(Ct+1)*Ot/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Ct,ct.width,ct.height,1,mt,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ct.width,ct.height,st.depth,mt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,O,ct.width,ct.height,st.depth,0,ct.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ct.width,ct.height,st.depth,mt,bt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,O,ct.width,ct.height,st.depth,0,mt,bt,ct.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{St&&At&&e.texStorage2D(i.TEXTURE_2D,Zt,O,xt[0].width,xt[0].height);for(let _t=0,ne=xt.length;_t<ne;_t++)ct=xt[_t],x.format!==En?mt!==null?St?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,mt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,O,ct.width,ct.height,0,ct.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?It&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,mt,bt,ct.data):e.texImage2D(i.TEXTURE_2D,_t,O,ct.width,ct.height,0,mt,bt,ct.data)}else if(x.isDataArrayTexture)if(St){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,O,st.width,st.height,st.depth),It)if(x.layerUpdates.size>0){let _t=ec(st.width,st.height,x.format,x.type);for(let ne of x.layerUpdates){let Ot=st.data.subarray(ne*_t/st.data.BYTES_PER_ELEMENT,(ne+1)*_t/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,st.width,st.height,1,mt,bt,Ot)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,mt,bt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,st.width,st.height,st.depth,0,mt,bt,st.data);else if(x.isData3DTexture)St?(At&&e.texStorage3D(i.TEXTURE_3D,Zt,O,st.width,st.height,st.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,mt,bt,st.data)):e.texImage3D(i.TEXTURE_3D,0,O,st.width,st.height,st.depth,0,mt,bt,st.data);else if(x.isFramebufferTexture){if(At)if(St)e.texStorage2D(i.TEXTURE_2D,Zt,O,st.width,st.height);else{let _t=st.width,ne=st.height;for(let Ot=0;Ot<Zt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,O,_t,ne,0,mt,bt,null),_t>>=1,ne>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==_t){_t.appendChild(st),_.add(x),_t.onpaint=Qt=>{let Ie=Qt.changedElements;for(let Je of _)Ie.includes(Je.image)&&(Je.needsUpdate=!0)},_t.requestPaint();return}let ne;try{ne=_t.getElementImageDefaultSize(st)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;_t.requestPaint();return}let Ot=Math.ceil(ne.width),Ct=Math.ceil(ne.height);if(Ot===0||Ct===0)return;(At||y.__width!==Ot||y.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Ot,y.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Ot,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(St&&At){let _t=H(xt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,O,_t.width,_t.height)}for(let _t=0,ne=xt.length;_t<ne;_t++)ct=xt[_t],St?It&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,mt,bt,ct):e.texImage2D(i.TEXTURE_2D,_t,O,mt,bt,ct);x.generateMipmaps=!1}else if(St){if(At){let _t=H(st);e.texStorage2D(i.TEXTURE_2D,Zt,O,_t.width,_t.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,bt,st)}else e.texImage2D(i.TEXTURE_2D,0,O,mt,bt,st);C(x)&&x.mipmapsAutoUpdate===!0&&E(tt),dt.__version=at.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Fe(y,x,I){if(x.image.length!==6)return;let tt=ye(y,x),V=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+I);let at=n.get(V);if(V.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+I);let dt=he.getPrimaries(he.workingColorSpace),j=x.colorSpace===xi?null:he.getPrimaries(x.colorSpace),st=x.colorSpace===xi||dt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let mt=x.isCompressedTexture||x.image[0].isCompressedTexture,bt=x.image[0]&&x.image[0].isDataTexture,O=[];for(let Ct=0;Ct<6;Ct++)!mt&&!bt?O[Ct]=w(x.image[Ct],!0,s.maxCubemapSize):O[Ct]=bt?x.image[Ct].image:x.image[Ct],O[Ct]=et(x,O[Ct]);let ct=O[0],xt=r.convert(x.format,x.colorSpace),St=r.convert(x.type),At=T(x.internalFormat,xt,St,x.normalized,x.colorSpace),It=x.isVideoTexture!==!0,Zt=at.__version===void 0||tt===!0,_t=V.dataReady,ne=A(x,ct);ie(i.TEXTURE_CUBE_MAP,x);let Ot;if(x.isDepthTexture){if(At=g(x.format===ii,x.type),Zt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,ct.width,ct.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,ct.width,ct.height,0,xt,St,null)}else if(mt){It&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,At,ct.width,ct.height);for(let Ct=0;Ct<6;Ct++){Ot=O[Ct].mipmaps;for(let Qt=0;Qt<Ot.length;Qt++){let Ie=Ot[Qt];x.format!==En?xt!==null?It?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt,0,0,Ie.width,Ie.height,xt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt,At,Ie.width,Ie.height,0,Ie.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt,0,0,Ie.width,Ie.height,xt,St,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt,At,Ie.width,Ie.height,0,xt,St,Ie.data)}}}else{if(Ot=x.mipmaps,It&&Zt){Ot.length>0&&ne++;let Ct=H(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,At,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(bt){It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,O[Ct].width,O[Ct].height,xt,St,O[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,O[Ct].width,O[Ct].height,0,xt,St,O[Ct].data);for(let Qt=0;Qt<Ot.length;Qt++){let Je=Ot[Qt].image[Ct].image;It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt+1,0,0,Je.width,Je.height,xt,St,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt+1,At,Je.width,Je.height,0,xt,St,Je.data)}}else{It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,xt,St,O[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,xt,St,O[Ct]);for(let Qt=0;Qt<Ot.length;Qt++){let Ie=Ot[Qt];It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt+1,0,0,xt,St,Ie.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt+1,At,xt,St,Ie.image[Ct])}}}C(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),at.__version=V.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function ee(y,x,I,tt,V,at){let dt=r.convert(I.format,I.colorSpace),j=r.convert(I.type),st=T(I.internalFormat,dt,j,I.normalized,I.colorSpace),mt=n.get(x),bt=n.get(I);if(bt.__renderTarget=x,!mt.__hasExternalTextures){let O=Math.max(1,x.width>>at),ct=Math.max(1,x.height>>at);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,at,st,O,ct,x.depth,0,dt,j,null):e.texImage2D(V,at,st,O,ct,0,dt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),N(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,V,bt.__webglTexture,0,U(x)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,V,bt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(y,x,I){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let tt=x.depthTexture,V=tt&&tt.isDepthTexture?tt.type:null,at=g(x.stencilBuffer,V),dt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;N(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(x),at,x.width,x.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(x),at,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,at,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,y)}else{let tt=x.textures;for(let V=0;V<tt.length;V++){let at=tt[V],dt=r.convert(at.format,at.colorSpace),j=r.convert(at.type),st=T(at.internalFormat,dt,j,at.normalized,at.colorSpace);N(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(x),st,x.width,x.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(x),st,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,st,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(y,x,I){let tt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=n.get(x.depthTexture);V.__renderTarget=x;let at=tt?x.depthTexture.image[0]:x.depthTexture.image;(!V.__webglTexture||at.width!==x.width||at.height!==x.height)&&(at.width=x.width,at.height=x.height,x.depthTexture.needsUpdate=!0),tt?gt(x.depthTexture,0):Rt(x.depthTexture,0);let dt=V.__webglTexture,j=U(x),st=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,mt=x.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===jn)N(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,st,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,st,dt,0);else if(x.depthTexture.format===ii)N(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,st,dt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,mt,st,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(y){let x=n.get(y),I=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let tt=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),tt){let V=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,tt.removeEventListener("dispose",V)};tt.addEventListener("dispose",V),x.__depthDisposeCallback=V}x.__boundDepthTexture=tt}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(I)for(let tt=0;tt<6;tt++)ge(x.__webglFramebuffer[tt],y,tt);else y.texture.mipmaps.length>0?ge(x.__webglFramebuffer[0],y,0):ge(x.__webglFramebuffer,y,0);else if(I){x.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[tt]),x.__webglDepthbuffer[tt]===void 0)x.__webglDepthbuffer[tt]=i.createRenderbuffer(),Ne(x.__webglDepthbuffer[tt],y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,at)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ne(x.__webglDepthbuffer,y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(y,x,I){let tt=n.get(y);x!==void 0&&ee(tt.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&ze(y)}function qe(y){let x=y.texture,I=n.get(y),tt=n.get(x);y.addEventListener("dispose",$),B(y);let V=y.textures,at=y.isWebGLCubeRenderTarget===!0,dt=V.length>1;if(dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=x.version,a.memory.textures++),at){I.__webglFramebuffer=[];for(let j=0;j<6;j++)if(x.mipmaps.length>0){I.__webglFramebuffer[j]=[];for(let st=0;st<x.mipmaps.length;st++)I.__webglFramebuffer[j][st]=i.createFramebuffer()}else I.__webglFramebuffer[j]=i.createFramebuffer()}else{if(x.mipmaps.length>0){I.__webglFramebuffer=[];for(let j=0;j<x.mipmaps.length;j++)I.__webglFramebuffer[j]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(dt)for(let j=0,st=V.length;j<st;j++){let mt=n.get(V[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&N(y)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let j=0;j<V.length;j++){let st=V[j];I.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[j]);let mt=r.convert(st.format,st.colorSpace),bt=r.convert(st.type),O=T(st.internalFormat,mt,bt,st.normalized,st.colorSpace,y.isXRRenderTarget===!0),ct=U(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,O,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,I.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(I.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,x);for(let j=0;j<6;j++)if(x.mipmaps.length>0)for(let st=0;st<x.mipmaps.length;st++)ee(I.__webglFramebuffer[j][st],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st);else ee(I.__webglFramebuffer[j],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);C(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let j=0,st=V.length;j<st;j++){let mt=V[j],bt=n.get(mt),O=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(O=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,bt.__webglTexture),ie(O,mt),ee(I.__webglFramebuffer,y,mt,i.COLOR_ATTACHMENT0+j,O,0),C(mt)&&E(O)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(j=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,tt.__webglTexture),ie(j,x),x.mipmaps.length>0)for(let st=0;st<x.mipmaps.length;st++)ee(I.__webglFramebuffer[st],y,x,i.COLOR_ATTACHMENT0,j,st);else ee(I.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,j,0);C(x)?E(j):x.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&ze(y)}function v(y){let x=y.textures;for(let I=0,tt=x.length;I<tt;I++){let V=x[I];if(C(V)&&V.mipmapsAutoUpdate===!0){let at=R(y),dt=n.get(V).__webglTexture;e.bindTexture(at,dt),E(at),e.unbindTexture()}}}let D=[];function z(y){if(y.samples>0){if(N(y)===!1){let x=y.textures,I=y.width,tt=y.height,V=i.COLOR_BUFFER_BIT,at=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=n.get(y),j=x.length>1;if(j)for(let mt=0;mt<x.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,dt.__webglColorRenderbuffer[mt]);let bt=n.get(x[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,I,tt,0,0,I,tt,V,i.NEAREST),l===!0&&(D.length=0,D.push(i.COLOR_ATTACHMENT0+mt),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&D.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,D))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<x.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,dt.__webglColorRenderbuffer[mt]);let bt=n.get(x[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function U(y){return Math.min(s.maxSamples,y.samples)}function N(y){let x=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function X(y){let x=a.render.frame;f.get(y)!==x&&(f.set(y,x),y.update())}function et(y,x){let I=y.colorSpace,tt=y.format,V=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||I!==Qs&&I!==xi&&(he.getTransfer(I)===ve?(tt!==En||V!==an)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",I)),x}function H(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(u.width=y.naturalWidth||y.width,u.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(u.width=y.displayWidth,u.height=y.displayHeight):(u.width=y.width,u.height=y.height),u}this.allocateTextureUnit=re,this.resetTextureUnits=ft,this.getTextureUnits=yt,this.setTextureUnits=Tt,this.setTexture2D=Rt,this.setTexture2DArray=Pt,this.setTexture3D=zt,this.setTextureCube=gt,this.rebindTextures=Xe,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=v,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=N,this.dispose=it}function s0(i,t){function e(n,s=xi){let r,a=he.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===Wl)return i.ALPHA;if(n===Xl)return i.RGB;if(n===En)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===xr||n===_r||n===vr||n===yr)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===Mr||n===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mr)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===To||n===wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Eo||n===Sr||n===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:r0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xc=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,f=null,_=null,h=null,m=null,d=null,M=typeof XRWebGLBinding<"u",p=new gc,c={},w=e.getContextAttributes(),C=null,E=null,R=[],T=[],g=new $t,A=null,B=null,L=new nn;L.viewport=new be;let q=new nn;q.viewport=new be;let $=[L,q],k=new Ga,W=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Rt=R[ut];return Rt===void 0&&(Rt=new Es,R[ut]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(ut){let Rt=R[ut];return Rt===void 0&&(Rt=new Es,R[ut]=Rt),Rt.getGripSpace()},this.getHand=function(ut){let Rt=R[ut];return Rt===void 0&&(Rt=new Es,R[ut]=Rt),Rt.getHandSpace()};function ht(ut){let Rt=T.indexOf(ut.inputSource);if(Rt===-1)return;let Pt=R[Rt];Pt!==void 0&&(Pt.update(ut.inputSource,ut.frame,u||a),Pt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function K(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",pt);for(let ut=0;ut<R.length;ut++){let Rt=T[ut];Rt!==null&&(T[ut]=null,R[ut].disconnect(Rt))}W=null,it=null,p.reset();for(let ut in c)delete c[ut];if(t.setRenderTarget(C),m=null,h=null,_=null,s=null,E=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(g.width,g.height,!1),B!==null){let ut=B.camera;ut.fov=B.fov,ut.zoom=B.zoom,ut.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ut){u=ut},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return _===null&&M&&(_=new XRWebGLBinding(s,e)),_},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",K),s.addEventListener("inputsourceschange",pt),w.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,zt=null,gt=null;w.depth&&(gt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=w.stencil?ii:jn,zt=w.stencil?Ji:Xn);let kt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};_=this.getBinding(),h=_.createProjectionLayer(kt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new hn(h.textureWidth,h.textureHeight,{format:En,type:an,depthTexture:new Wn(h.textureWidth,h.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new hn(m.framebufferWidth,m.framebufferHeight,{format:En,type:an,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function pt(ut){for(let Rt=0;Rt<ut.removed.length;Rt++){let Pt=ut.removed[Rt],zt=T.indexOf(Pt);zt>=0&&(T[zt]=null,R[zt].disconnect(Pt))}for(let Rt=0;Rt<ut.added.length;Rt++){let Pt=ut.added[Rt],zt=T.indexOf(Pt);if(zt===-1){for(let kt=0;kt<R.length;kt++)if(kt>=T.length){T.push(Pt),zt=kt;break}else if(T[kt]===null){T[kt]=Pt,zt=kt;break}if(zt===-1)break}let gt=R[zt];gt&&gt.connect(Pt)}}function lt(ut,Rt){Rt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Rt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let Rt=ut.near,Pt=ut.far;p.texture!==null&&(p.depthNear>0&&(Rt=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),k.near=q.near=L.near=Rt,k.far=q.far=L.far=Pt,(W!==k.near||it!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),W=k.near,it=k.far),k.layers.mask=ut.layers.mask|6,L.layers.mask=k.layers.mask&-5,q.layers.mask=k.layers.mask&-3;let zt=ut.parent,gt=k.cameras;lt(k,zt);for(let kt=0;kt<gt.length;kt++)lt(gt[kt],zt);k.projectionMatrix.copy(L.projectionMatrix),k.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&ut.isPerspectiveCamera&&(B={camera:ut,fov:ut.fov,zoom:ut.zoom}),ft(ut,k,zt)};function ft(ut,Rt,Pt){Pt===null?ut.matrix.copy(Rt.matrixWorld):(ut.matrix.copy(Pt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Rt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Rt.projectionMatrix),ut.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Sa*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(ut){l=ut,h!==null&&(h.fixedFoveation=ut),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ut)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(ut){return c[ut]};let yt=null;function Tt(ut,Rt){if(f=Rt.getViewerPose(u||a),d=Rt,f!==null){let Pt=f.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let zt=!1;Pt.length!==k.cameras.length&&(k.cameras.length=0,zt=!0);for(let Nt=0;Nt<Pt.length;Nt++){let ie=Pt[Nt],ye=null;if(m!==null)ye=m.getViewport(ie);else{let Re=_.getViewSubImage(h,ie);ye=Re.viewport,Nt===0&&(t.setRenderTargetTextures(E,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(E))}let Kt=$[Nt];Kt===void 0&&(Kt=new nn,Kt.layers.enable(Nt),Kt.viewport=new be,$[Nt]=Kt),Kt.matrix.fromArray(ie.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ie.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ye.x,ye.y,ye.width,ye.height),Nt===0&&(k.matrix.copy(Kt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),zt===!0&&k.cameras.push(Kt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){_=n.getBinding();let Nt=_.getDepthInformation(Pt[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,s.renderState)}if(gt&&gt.includes("camera-access")&&M){t.state.unbindTexture(),_=n.getBinding();for(let Nt=0;Nt<Pt.length;Nt++){let ie=Pt[Nt].camera;if(ie){let ye=c[ie];ye||(ye=new ar,c[ie]=ye);let Kt=_.getCameraImage(ie);ye.sourceTexture=Kt}}}}for(let Pt=0;Pt<R.length;Pt++){let zt=T[Pt],gt=R[Pt];zt!==null&&gt!==void 0&&gt.update(zt,Rt,u||a)}yt&&yt(ut,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),d=null}let re=new uu;re.setAnimationLoop(Tt),this.setAnimationLoop=function(ut){yt=ut},this.dispose=function(){}}},o0=new ce,Mu=new te;Mu.set(-1,0,0,0,1,0,0,0,1);function l0(i,t){function e(p,c){p.matrixAutoUpdate===!0&&p.updateMatrix(),c.value.copy(p.matrix)}function n(p,c){c.color.getRGB(p.fogColor.value,jl(i)),c.isFog?(p.fogNear.value=c.near,p.fogFar.value=c.far):c.isFogExp2&&(p.fogDensity.value=c.density)}function s(p,c,w,C,E){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(p,c):c.isMeshLambertMaterial?(r(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(p,c),_(p,c)):c.isMeshPhongMaterial?(r(p,c),f(p,c),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(p,c),h(p,c),c.isMeshPhysicalMaterial&&m(p,c,E)):c.isMeshMatcapMaterial?(r(p,c),d(p,c)):c.isMeshDepthMaterial?r(p,c):c.isMeshDistanceMaterial?(r(p,c),M(p,c)):c.isMeshNormalMaterial?r(p,c):c.isLineBasicMaterial?(a(p,c),c.isLineDashedMaterial&&o(p,c)):c.isPointsMaterial?l(p,c,w,C):c.isSpriteMaterial?u(p,c):c.isShadowMaterial?(p.color.value.copy(c.color),p.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(p,c){p.opacity.value=c.opacity,c.color&&p.diffuse.value.copy(c.color),c.emissive&&p.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(p.map.value=c.map,e(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,e(c.alphaMap,p.alphaMapTransform)),c.bumpMap&&(p.bumpMap.value=c.bumpMap,e(c.bumpMap,p.bumpMapTransform),p.bumpScale.value=c.bumpScale,c.side===dn&&(p.bumpScale.value*=-1)),c.normalMap&&(p.normalMap.value=c.normalMap,e(c.normalMap,p.normalMapTransform),p.normalScale.value.copy(c.normalScale),c.side===dn&&p.normalScale.value.negate()),c.displacementMap&&(p.displacementMap.value=c.displacementMap,e(c.displacementMap,p.displacementMapTransform),p.displacementScale.value=c.displacementScale,p.displacementBias.value=c.displacementBias),c.emissiveMap&&(p.emissiveMap.value=c.emissiveMap,e(c.emissiveMap,p.emissiveMapTransform)),c.specularMap&&(p.specularMap.value=c.specularMap,e(c.specularMap,p.specularMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest);let w=t.get(c),C=w.envMap,E=w.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mu),p.reflectivity.value=c.reflectivity,p.ior.value=c.ior,p.refractionRatio.value=c.refractionRatio),c.lightMap&&(p.lightMap.value=c.lightMap,p.lightMapIntensity.value=c.lightMapIntensity,e(c.lightMap,p.lightMapTransform)),c.aoMap&&(p.aoMap.value=c.aoMap,p.aoMapIntensity.value=c.aoMapIntensity,e(c.aoMap,p.aoMapTransform))}function a(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,c.map&&(p.map.value=c.map,e(c.map,p.mapTransform))}function o(p,c){p.dashSize.value=c.dashSize,p.totalSize.value=c.dashSize+c.gapSize,p.scale.value=c.scale}function l(p,c,w,C){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.size.value=c.size*w,p.scale.value=C*.5,c.map&&(p.map.value=c.map,e(c.map,p.uvTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,e(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function u(p,c){p.diffuse.value.copy(c.color),p.opacity.value=c.opacity,p.rotation.value=c.rotation,c.map&&(p.map.value=c.map,e(c.map,p.mapTransform)),c.alphaMap&&(p.alphaMap.value=c.alphaMap,e(c.alphaMap,p.alphaMapTransform)),c.alphaTest>0&&(p.alphaTest.value=c.alphaTest)}function f(p,c){p.specular.value.copy(c.specular),p.shininess.value=Math.max(c.shininess,1e-4)}function _(p,c){c.gradientMap&&(p.gradientMap.value=c.gradientMap)}function h(p,c){p.metalness.value=c.metalness,c.metalnessMap&&(p.metalnessMap.value=c.metalnessMap,e(c.metalnessMap,p.metalnessMapTransform)),p.roughness.value=c.roughness,c.roughnessMap&&(p.roughnessMap.value=c.roughnessMap,e(c.roughnessMap,p.roughnessMapTransform)),c.envMap&&(p.envMapIntensity.value=c.envMapIntensity)}function m(p,c,w){p.ior.value=c.ior,c.diffuseRoughness>0&&(p.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=c.diffuseRoughnessMap,e(c.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),c.sheen>0&&(p.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),p.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(p.sheenColorMap.value=c.sheenColorMap,e(c.sheenColorMap,p.sheenColorMapTransform)),c.sheenRoughnessMap&&(p.sheenRoughnessMap.value=c.sheenRoughnessMap,e(c.sheenRoughnessMap,p.sheenRoughnessMapTransform))),c.clearcoat>0&&(p.clearcoat.value=c.clearcoat,p.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(p.clearcoatMap.value=c.clearcoatMap,e(c.clearcoatMap,p.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,e(c.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(p.clearcoatNormalMap.value=c.clearcoatNormalMap,e(c.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===dn&&p.clearcoatNormalScale.value.negate())),c.dispersion>0&&(p.dispersion.value=c.dispersion),c.retroreflectivity>0&&(p.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(p.iridescence.value=c.iridescence,p.iridescenceIOR.value=c.iridescenceIOR,p.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(p.iridescenceMap.value=c.iridescenceMap,e(c.iridescenceMap,p.iridescenceMapTransform)),c.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=c.iridescenceThicknessMap,e(c.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),c.transmission>0&&(p.transmission.value=c.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),c.transmissionMap&&(p.transmissionMap.value=c.transmissionMap,e(c.transmissionMap,p.transmissionMapTransform)),p.thickness.value=c.thickness,c.thicknessMap&&(p.thicknessMap.value=c.thicknessMap,e(c.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=c.attenuationDistance,p.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(p.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(p.anisotropyMap.value=c.anisotropyMap,e(c.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=c.specularIntensity,p.specularColor.value.copy(c.specularColor),c.specularColorMap&&(p.specularColorMap.value=c.specularColorMap,e(c.specularColorMap,p.specularColorMapTransform)),c.specularIntensityMap&&(p.specularIntensityMap.value=c.specularIntensityMap,e(c.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,c){c.matcap&&(p.matcap.value=c.matcap)}function M(p,c){let w=t.get(c).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c0(i,t,e,n){let s={},r={};function a(w,C){let E=C.program;n.uniformBlockBinding(w,E,s[w.id])}function o(w,C){let E=s[w.id];E===void 0&&(d(w),E=l(w),s[w.id]=E,w.addEventListener("dispose",p));let R=C.program;n.updateUBOMapping(w,R);let T=t.render.frame;r[w.id]!==T&&(u(w),r[w.id]=T)}function l(w){let C=i.createBuffer(),E=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function u(w){let C=s[w.id],E=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let T=0,g=E.length;T<g;T++){let A=E[T];if(Array.isArray(A))for(let B=0,L=A.length;B<L;B++)f(A[B],T,B,R);else f(A,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,C,E,R){if(h(w,C,E,R)===!0){let T=w.__offset,g=w.value;if(Array.isArray(g)){let A=0;for(let B=0;B<g.length;B++){let L=g[B],q=M(L,!0);_(L,w.__data,A),A+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else _(g,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,w.__data)}}function _(w,C,E){typeof w=="number"||typeof w=="boolean"?C[E]=w:w.isMatrix3?(C[E]=w.elements[0],C[E+1]=w.elements[1],C[E+2]=w.elements[2],C[E+3]=0,C[E+4]=w.elements[3],C[E+5]=w.elements[4],C[E+6]=w.elements[5],C[E+7]=0,C[E+8]=w.elements[6],C[E+9]=w.elements[7],C[E+10]=w.elements[8],C[E+11]=0):ArrayBuffer.isView(w)?C.set(w.subarray(0,C.length-E),E):w.toArray(C,E)}function h(w,C,E,R){let T=w.value,g=C+"_"+E;if(Array.isArray(T)){R[g]===void 0&&(R[g]=[]);let A=R[g],B=!1;for(let L=0;L<T.length;L++)m(T[L],A,L)===!0&&(B=!0);return B}return m(T,R,g)}function m(w,C,E){if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:ArrayBuffer.isView(w)?C[E]=w.slice():C[E]=w.clone(),!0;{let R=C[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function d(w){let C=w.uniforms,E=0,R=16;for(let g=0,A=C.length;g<A;g++){let B=Array.isArray(C[g])?C[g]:[C[g]];for(let L=0,q=B.length;L<q;L++){let $=B[L],k=Array.isArray($.value)?$.value:[$.value],W=Array.isArray(C[g])||Array.isArray($.value),it=E;for(let K=0,pt=k.length;K<pt;K++){let lt=k[K],ft=M(lt,W),yt=E%R,Tt=yt%ft.boundary,re=yt+Tt;E+=Tt,re!==0&&R-re<ft.storage&&(E+=R-re),K===0&&(it=E),E+=ft.storage}let ht=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new ht((E-it)/Float32Array.BYTES_PER_ELEMENT),$.__offset=it}}let T=E%R;return T>0&&(E+=R-T),w.__size=E,w.__cache={},this}function M(w,C){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",w),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(w){let C=w.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function c(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:c}}var h0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function u0(){return si===null&&(si=new ir(h0,16,16,Fi,An),si.name="DFG_LUT",si.minFilter=$e,si.magFilter=$e,si.wrapS=Jn,si.wrapT=Jn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var Uo=class{constructor(t={}){let{canvas:e=Uh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:h=!1,outputBufferType:m=an}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let M=m,p=new Set([Ka,Ja,Za]),c=new Set([an,Xn,Us,Ji,qa,Ya]),w=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,g=[],A=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,q=!1,$=null,k=null,W=null,it=null;this._outputColorSpace=Ke;let ht=0,K=0,pt=null,lt=-1,ft=null,yt=new be,Tt=new be,re=null,ut=new Gt(0),Rt=0,Pt=e.width,zt=e.height,gt=1,kt=null,fe=null,Nt=new be(0,0,Pt,zt),ie=new be(0,0,Pt,zt),ye=!1,Kt=new Ei,Re=new Aa,se=!1,Fe=!1,ee=new ce,Ne=new Y,ge=new be,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function qe(){return pt===null?gt:1}let v=n;function D(b,G){return e.getContext(b,G)}let z,U,N,X,et,H,y,x,I,tt,V,at,dt,j,st,mt,bt,O,ct,xt,St,At,It;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),v===null){let G="webgl2";if(v=D(G,b),v===null)throw D(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(b){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Jt("WebGLRenderer: "+b.message),b}function Zt(){z=new Sm(v),z.init(),St=new s0(v,z),U=new um(v,z,t,St),N=new n0(v,z),U.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),k=v.createFramebuffer(),W=v.createFramebuffer(),it=v.createFramebuffer(),X=new wm(v),et=new Vg,H=new i0(v,z,N,et,U,St,X),y=new Mm(L),x=new bd(v),At=new cm(v,x),I=new bm(v,x,X,At),tt=new Em(v,I,x,At,X),O=new Am(v,U,H),st=new dm(et),V=new Gg(L,y,z,U,At,st),at=new l0(L,et),dt=new Wg,j=new Jg(z),bt=new lm(L,y,N,tt,d,l),mt=new e0(L,tt,U),It=new c0(v,X,U,N),ct=new hm(v,z,X),xt=new Tm(v,z,X),X.programs=V.programs,L.capabilities=U,L.extensions=z,L.properties=et,L.renderLists=dt,L.shadowMap=mt,L.state=N,L.info=X}M!==an&&(B=new Rm(M,e.width,e.height,o,s,r));let _t=new xc(L,v);this.xr=_t,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let b=z.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=z.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(b){b===void 0||b===gt||(gt=b,this.setSize(Pt,zt,!1))},this.getSize=function(b){return b.set(Pt,zt)},this.setSize=function(b,G,ot=!0){if(_t.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=b,zt=G,e.width=Math.floor(b*gt),e.height=Math.floor(G*gt),ot===!0&&(e.style.width=b+"px",e.style.height=G+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(Pt*gt,zt*gt).floor()},this.setDrawingBufferSize=function(b,G,ot){Pt=b,zt=G,gt=ot,e.width=Math.floor(b*ot),e.height=Math.floor(G*ot),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,b,G)},this.setEffects=function(b){if(M===an){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let G=0;G<b.length;G++)if(b[G].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(yt)},this.getViewport=function(b){return b.copy(Nt)},this.setViewport=function(b,G,ot,Z){b.isVector4?Nt.set(b.x,b.y,b.z,b.w):Nt.set(b,G,ot,Z),N.viewport(yt.copy(Nt).multiplyScalar(qe()).round())},this.getScissor=function(b){return b.copy(ie)},this.setScissor=function(b,G,ot,Z){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,G,ot,Z),N.scissor(Tt.copy(ie).multiplyScalar(qe()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(b){N.setScissorTest(ye=b)},this.setOpaqueSort=function(b){kt=b},this.setTransparentSort=function(b){fe=b},this.getClearColor=function(b){return b.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,ot=!0){let Z=0;if(b){let nt=!1;if(pt!==null){let wt=pt.texture.format;nt=p.has(wt)}if(nt){let wt=pt.texture.type,Ut=c.has(wt),Et=bt.getClearColor(),Lt=bt.getClearAlpha(),Ht=Et.r,Yt=Et.g,oe=Et.b;Ut?(w[0]=Ht,w[1]=Yt,w[2]=oe,w[3]=Lt,v.clearBufferuiv(v.COLOR,0,w)):(C[0]=Ht,C[1]=Yt,C[2]=oe,C[3]=Lt,v.clearBufferiv(v.COLOR,0,C))}else Z|=v.COLOR_BUFFER_BIT}G&&(Z|=v.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(Z|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&v.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),$=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),B!==null&&B.dispose(),bt.dispose(),dt.dispose(),j.dispose(),H.dispose(),et.dispose(),y.dispose(),tt.dispose(),I.dispose(),At.dispose(),It.dispose(),V.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",ts),_t.removeEventListener("sessionend",Mn),In.stop()};function ne(b){b.preventDefault(),Jl("WebGLRenderer: Context Lost."),q=!0}function Ot(){Jl("WebGLRenderer: Context Restored."),q=!1;let b=X.autoReset,G=mt.enabled,ot=mt.autoUpdate,Z=mt.needsUpdate,nt=mt.type;Zt(),X.autoReset=b,mt.enabled=G,mt.autoUpdate=ot,mt.needsUpdate=Z,mt.type=nt}function Ct(b){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qt(b){let G=b.target;G.removeEventListener("dispose",Qt),Ie(G)}function Ie(b){Je(b),et.remove(b)}function Je(b){let G=et.get(b).programs;G!==void 0&&(G.forEach(function(ot){V.releaseProgram(ot)}),(b.isShaderMaterial||b.isNodeMaterial)&&V.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,ot,Z,nt,wt){G===null&&(G=ze);let Ut=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Et=Nr(b,G,ot,Z,nt);N.setMaterial(Z,Ut);let Lt=ot.index,Ht=1;if(Z.wireframe===!0){if(Lt=I.getWireframeAttribute(ot),Lt===void 0)return;Ht=2}let Yt=ot.drawRange,oe=ot.attributes.position,Bt=Yt.start*Ht,S=(Yt.start+Yt.count)*Ht;wt!==null&&(Bt=Math.max(Bt,wt.start*Ht),S=Math.min(S,(wt.start+wt.count)*Ht)),Lt!==null?(Bt=Math.max(Bt,0),S=Math.min(S,Lt.count)):oe!=null&&(Bt=Math.max(Bt,0),S=Math.min(S,oe.count));let F=S-Bt;if(F<0||F===1/0)return;At.setup(nt,Z,Et,ot,Lt);let J,rt=ct;if(Lt!==null&&(J=x.get(Lt),rt=xt,rt.setIndex(J)),nt.isMesh)Z.wireframe===!0?(N.setLineWidth(Z.wireframeLinewidth*qe()),rt.setMode(v.LINES)):rt.setMode(v.TRIANGLES);else if(nt.isLine){let Mt=Z.linewidth;Mt===void 0&&(Mt=1),N.setLineWidth(Mt*qe()),nt.isLineSegments?rt.setMode(v.LINES):nt.isLineLoop?rt.setMode(v.LINE_LOOP):rt.setMode(v.LINE_STRIP)}else nt.isPoints?rt.setMode(v.POINTS):nt.isSprite&&rt.setMode(v.TRIANGLES);if(nt.isBatchedMesh)if(z.get("WEBGL_multi_draw"))rt.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Mt=nt._multiDrawStarts,Q=nt._multiDrawCounts,Vt=nt._multiDrawCount,Ft=Lt?x.get(Lt).bytesPerElement:1,Me=et.get(Z).currentProgram.getUniforms();for(let pe=0;pe<Vt;pe++)Me.setValue(v,"_gl_DrawID",pe),rt.render(Mt[pe]/Ft,Q[pe])}else if(nt.isInstancedMesh)rt.renderInstances(Bt,F,nt.count);else if(ot.isInstancedBufferGeometry){let Mt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Q=Math.min(ot.instanceCount,Mt);rt.renderInstances(Bt,F,Q)}else rt.render(Bt,F)};function Vs(b,G,ot,Z){$!==null&&b.isNodeMaterial&&$.setObject(Z,b),se===!0&&st.setState(b,ot,!1),b.transparent===!0&&b.side===Un&&b.forceSinglePass===!1?(b.side=dn,b.needsUpdate=!0,yi(b,G,Z),b.side=Li,b.needsUpdate=!0,yi(b,G,Z),b.side=Un):yi(b,G,Z)}this.compile=function(b,G,ot=null){ot===null&&(ot=b),$!==null&&$.renderStart(b,G,ot),T=j.get(ot),T.init(G),A.push(T),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test(G.layers)&&(T.pushLight(nt),nt.castShadow&&T.pushShadow(nt))}),b!==ot&&b.traverseVisible(function(nt){nt.isLight&&nt.layers.test(G.layers)&&(T.pushLight(nt),nt.castShadow&&T.pushShadow(nt))}),T.setupLights(),$!==null&&$.updateLights(T.state.lightsArray),Fe=this.localClippingEnabled,se=st.init(this.clippingPlanes,Fe),se===!0&&st.setGlobalState(this.clippingPlanes,G),$!==null&&mt.render(T.state.shadowsArray,ot,G);let Z=new Set;return b.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let wt=nt.material;if(wt)if(Array.isArray(wt))for(let Ut=0;Ut<wt.length;Ut++){let Et=wt[Ut];Vs(Et,ot,G,nt),Z.add(Et)}else Vs(wt,ot,G,nt),Z.add(wt)}),T=A.pop(),$!==null&&$.renderEnd(),Z},this.compileAsync=function(b,G,ot=null){let Z=this.compile(b,G,ot);return new Promise(nt=>{function wt(){if(Z.forEach(function(Ut){let Lt=et.get(Ut).currentProgram;(Lt===void 0||Lt.isReady())&&Z.delete(Ut)}),Z.size===0){nt(b);return}setTimeout(wt,10)}z.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Qi=null;function Xo(b){Qi&&Qi(b)}function ts(){In.stop()}function Mn(){In.start()}let In=new uu;In.setAnimationLoop(Xo),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(b){Qi=b,_t.setAnimationLoop(b),b===null?In.stop():In.start()},_t.addEventListener("sessionstart",ts),_t.addEventListener("sessionend",Mn),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;$!==null&&$.renderStart(b,G);let ot=_t.enabled===!0&&_t.isPresenting===!0,Z=B!==null&&(pt===null||ot)&&B.begin(L,pt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(G),G=_t.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,G,pt),T=j.get(b,A.length),T.init(G),T.state.textureUnits=H.getTextureUnits(),A.push(T),ee.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Re.setFromArrayCamera(G):Kt.setFromProjectionMatrix(ee,Ln,G.reversedDepth),Fe=this.localClippingEnabled,se=st.init(this.clippingPlanes,Fe),R=dt.get(b,g.length),R.init(),g.push(R),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Ut=L.xr.getDepthSensingMesh();Ut!==null&&es(Ut,G,-1/0,L.sortObjects)}es(b,G,0,L.sortObjects),R.finish(),$!==null&&$.updateLights(T.state.lightsArray),L.sortObjects===!0&&R.sort(kt,fe),Xe=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Xe&&bt.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),se===!0&&st.beginShadows();let nt=T.state.shadowsArray;if(mt.render(nt,b,G),se===!0&&st.endShadows(),(Z&&B.hasRenderPass())===!1){let Ut=R.opaque,Et=R.transmissive;if(T.setupLights(),G.isArrayCamera){let Lt=G.cameras;if(Et.length>0)for(let Ht=0,Yt=Lt.length;Ht<Yt;Ht++){let oe=Lt[Ht];Ni(Ut,Et,b,oe)}Xe&&bt.render(b);for(let Ht=0,Yt=Lt.length;Ht<Yt;Ht++){let oe=Lt[Ht];ns(R,b,oe,oe.viewport)}}else Et.length>0&&Ni(Ut,Et,b,G),Xe&&bt.render(b),ns(R,b,G)}pt!==null&&K===0&&(H.updateMultisampleRenderTarget(pt),H.updateRenderTargetMipmap(pt)),Z&&B.end(L),b.isScene===!0&&b.onAfterRender(L,b,G),At.resetDefaultState(),lt=-1,ft=null,A.pop(),A.length>0?(T=A[A.length-1],H.setTextureUnits(T.state.textureUnits),se===!0&&st.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,$!==null&&$.renderEnd()};function es(b,G,ot,Z){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)ot=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Ut=G.isArrayCamera?Re:Kt;if(!b.frustumCulled||b.intersectsFrustum(Ut)){Z&&ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ee);let Et=tt.update(b),Lt=b.material;Lt.visible&&R.push(b,Et,Lt,ot,ge.z,null,G)}}else if(b.isMesh||b.isLine||b.isPoints){let Ut=G.isArrayCamera?Re:Kt;if(!b.frustumCulled||b.intersectsFrustum(Ut)){let Et=tt.update(b),Lt=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ge.copy(b.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ge.copy(Et.boundingSphere.center)),ge.applyMatrix4(b.matrixWorld).applyMatrix4(ee)),Array.isArray(Lt)){let Ht=Et.groups;for(let Yt=0,oe=Ht.length;Yt<oe;Yt++){let Bt=Ht[Yt],S=Lt[Bt.materialIndex];S&&S.visible&&R.push(b,Et,S,ot,ge.z,Bt,G)}}else Lt.visible&&R.push(b,Et,Lt,ot,ge.z,null,G)}}}let wt=b.children;for(let Ut=0,Et=wt.length;Ut<Et;Ut++)es(wt[Ut],G,ot,Z)}function ns(b,G,ot,Z){let{opaque:nt,transmissive:wt,transparent:Ut}=b;T.setupLightsView(ot),se===!0&&st.setGlobalState(L.clippingPlanes,ot),Z&&N.viewport(yt.copy(Z)),nt.length>0&&vi(nt,G,ot),wt.length>0&&vi(wt,G,ot),Ut.length>0&&vi(Ut,G,ot),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Ni(b,G,ot,Z){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){let Bt=z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new hn(1,1,{generateMipmaps:!0,type:Bt?An:an,minFilter:gi,samples:Math.max(4,U.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let wt=T.state.transmissionRenderTarget[Z.id],Ut=Z.viewport||yt;wt.setSize(Ut.z*L.transmissionResolutionScale,Ut.w*L.transmissionResolutionScale);let Et=L.getRenderTarget(),Lt=L.getActiveCubeFace(),Ht=L.getActiveMipmapLevel();L.setRenderTarget(wt),L.getClearColor(ut),Rt=L.getClearAlpha(),Rt<1&&L.setClearColor(16777215,.5),L.clear(),Xe&&bt.render(ot);let Yt=L.toneMapping;L.toneMapping=On;let oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),se===!0&&st.setGlobalState(L.clippingPlanes,Z),vi(b,ot,Z),H.updateMultisampleRenderTarget(wt),H.updateRenderTargetMipmap(wt),z.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let S=0,F=G.length;S<F;S++){let J=G[S],{object:rt,geometry:Mt,material:Q,group:Vt}=J;if(Q.side===Un&&rt.layers.test(Z.layers)){let Ft=Q.side;Q.side=dn,Q.needsUpdate=!0,Dr(rt,ot,Z,Mt,Q,Vt),Q.side=Ft,Q.needsUpdate=!0,Bt=!0}}Bt===!0&&(H.updateMultisampleRenderTarget(wt),H.updateRenderTargetMipmap(wt))}L.setRenderTarget(Et,Lt,Ht),L.setClearColor(ut,Rt),oe!==void 0&&(Z.viewport=oe),L.toneMapping=Yt}function vi(b,G,ot){let Z=G.isScene===!0?G.overrideMaterial:null;for(let nt=0,wt=b.length;nt<wt;nt++){let Ut=b[nt],{object:Et,geometry:Lt,group:Ht}=Ut,Yt=Ut.material;Yt.allowOverride===!0&&Z!==null&&(Yt=Z),Et.layers.test(ot.layers)&&Dr(Et,G,ot,Lt,Yt,Ht)}}function Dr(b,G,ot,Z,nt,wt){$!==null&&nt.isNodeMaterial&&$.setObject(b,nt),b.onBeforeRender(L,G,ot,Z,nt,wt),b.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),nt.onBeforeRender(L,G,ot,Z,b,wt),nt.transparent===!0&&nt.side===Un&&nt.forceSinglePass===!1?(nt.side=dn,nt.needsUpdate=!0,L.renderBufferDirect(ot,G,Z,nt,b,wt),nt.side=Li,nt.needsUpdate=!0,L.renderBufferDirect(ot,G,Z,nt,b,wt),nt.side=Un):L.renderBufferDirect(ot,G,Z,nt,b,wt),b.onAfterRender(L,G,ot,Z,nt,wt)}function Hs(b){let G=0;for(let ot of b)ot.texture!==null&&G++;return G}function yi(b,G,ot){G.isScene!==!0&&(G=ze);let Z=et.get(b),nt=T.state.lights,wt=T.state.shadowsArray,Ut=nt.state.version,Et=V.getParameters(b,nt.state,wt,G,ot,T.state.lightProbeGridArray),Lt=V.getProgramCacheKey(Et),Ht=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,Z.fog=G.fog;let Yt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=y.get(b.envMap||Z.environment,Yt),Z.envMapRotation=Z.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,Ht===void 0&&(b.addEventListener("dispose",Qt),Ht=new Map,Z.programs=Ht,Z.programVariants=new Map);let oe=Ht.get(Lt);if(oe!==void 0){if(Z.currentProgram===oe&&Z.lightsStateVersion===Ut)return Fr(b,Et),oe}else Et.uniforms=V.getUniforms(b),$!==null&&b.isNodeMaterial&&$.build(b,ot,Et),b.onBeforeCompile(Et,L),oe=V.acquireProgram(Et,Lt),Ht.set(Lt,oe),Z.uniforms=Et.uniforms;let Bt=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Bt.clippingPlanes=st.uniform),Fr(b,Et),Z.needsLights=is(b),Z.lightsStateVersion=Ut,Z.needsLights&&(Bt.ambientLightColor.value=nt.state.ambient,Bt.sunLights.value=nt.state.sun,Bt.sunLightShadows.value=nt.state.sunShadow,Bt.directionalLights.value=nt.state.directional,Bt.directionalLightShadows.value=nt.state.directionalShadow,Bt.spotLights.value=nt.state.spot,Bt.spotLightShadows.value=nt.state.spotShadow,Bt.rectAreaLights.value=nt.state.rectArea,Bt.ltc_1.value=nt.state.rectAreaLTC1,Bt.ltc_2.value=nt.state.rectAreaLTC2,Bt.pointLights.value=nt.state.point,Bt.pointLightShadows.value=nt.state.pointShadow,Bt.hemisphereLights.value=nt.state.hemi,Bt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Bt.sunShadowCascade.value=nt.state.sunShadowCascade,Bt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Bt.spotLightMatrix.value=nt.state.spotLightMatrix,Bt.spotLightMap.value=nt.state.spotLightMap,Bt.pointShadowMatrix.value=nt.state.pointShadowMatrix),Z.numLightProbeGrids=Hs(T.state.lightProbeGridArray),Z.currentProgram=oe,Z.uniformsList=null,oe}function oi(b,G,ot,Z,nt){let wt=et.get(b),Ut=wt.currentProgram.id+","+Z+","+nt,Et=wt.programVariants.get(Ut);return Et===void 0?(Et=yi(b,G,ot),wt.programVariants.set(Ut,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=Z,wt.toneMapping=nt),Et}function Yn(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=Os.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function Fr(b,G){let ot=et.get(b);ot.outputColorSpace=G.outputColorSpace,ot.batching=G.batching,ot.batchingColor=G.batchingColor,ot.instancing=G.instancing,ot.instancingColor=G.instancingColor,ot.instancingMorph=G.instancingMorph,ot.skinning=G.skinning,ot.morphTargets=G.morphTargets,ot.morphNormals=G.morphNormals,ot.morphColors=G.morphColors,ot.morphTargetsCount=G.morphTargetsCount,ot.numClippingPlanes=G.numClippingPlanes,ot.numIntersection=G.numClipIntersection,ot.vertexAlphas=G.vertexAlphas,ot.vertexTangents=G.vertexTangents,ot.toneMapping=G.toneMapping}function Nr(b,G,ot,Z,nt){G.isScene!==!0&&(G=ze),H.resetTextureUnits();let wt=G.fog,Ut=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?G.environment:null,Et=pt===null?L.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:he.workingColorSpace,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ht=y.get(Z.envMap||Ut,Lt),Yt=Z.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,oe=!!ot.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Bt=!!ot.morphAttributes.position,S=!!ot.morphAttributes.normal,F=!!ot.morphAttributes.color,J=On;Z.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(J=L.toneMapping);let rt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Mt=rt!==void 0?rt.length:0,Q=et.get(Z),Vt=T.state.lights;if(se===!0&&(Fe===!0||b!==ft)){let Se=b===ft&&Z.id===lt;st.setState(Z,b,Se)}let Ft=!1,Me=!1;Z.version===Q.__version?Q.needsLights&&Q.lightsStateVersion!==Vt.state.version||nt.isBatchedMesh&&Q.batching===!1||!nt.isBatchedMesh&&Q.batching===!0||nt.isBatchedMesh&&Q.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Q.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Q.instancing===!1||!nt.isInstancedMesh&&Q.instancing===!0||nt.isSkinnedMesh&&Q.skinning===!1||!nt.isSkinnedMesh&&Q.skinning===!0||nt.isInstancedMesh&&Q.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Q.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Q.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Q.instancingMorph===!1&&nt.morphTexture!==null||Q.envMap!==Ht||Z.fog===!0&&Q.fog!==wt||Q.numClippingPlanes!==void 0&&(Q.numClippingPlanes!==st.numPlanes||Q.numIntersection!==st.numIntersection)||Q.vertexAlphas!==Yt||Q.vertexTangents!==oe||Q.morphTargets!==Bt||Q.morphNormals!==S||Q.morphColors!==F||Q.morphTargetsCount!==Mt||Q.numLightProbeGrids!==Hs(T.state.lightProbeGridArray)?Ft=!0:(Q.outputColorSpace!==Et||Q.toneMapping!==J)&&(Me=!0):(Ft=!0,Q.__version=Z.version);let pe=Q.currentProgram;(Ft===!0||Me===!0)&&(pe=Me===!0?oi(Z,G,nt,Et,J):yi(Z,G,nt),$&&Z.isNodeMaterial&&$.onUpdateProgram(Z,pe,Q));let Ye=!1,we=!1,gn=!1,ae=pe.getUniforms(),Ae=Q.uniforms;if(N.useProgram(pe.program)&&(Ye=!0,we=!0,gn=!0),Z.id!==lt&&(lt=Z.id,we=!0),Ye||ft!==b){N.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ae.setValue(v,"projectionMatrix",b.projectionMatrix),ae.setValue(v,"viewMatrix",b.matrixWorldInverse);let Oe=ae.map.cameraPosition;Oe!==void 0&&Oe.setValue(v,Ne.setFromMatrixPosition(b.matrixWorld)),U.logarithmicDepthBuffer&&ae.setValue(v,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ae.setValue(v,"isOrthographic",b.isOrthographicCamera===!0),ft!==b&&(ft=b,we=!0,gn=!0)}if(Q.needsLights&&(Vt.state.sunShadowMap.length>0&&ae.setValue(v,"sunShadowMap",Vt.state.sunShadowMap,H),Vt.state.directionalShadowMap.length>0&&ae.setValue(v,"directionalShadowMap",Vt.state.directionalShadowMap,H),Vt.state.spotShadowMap.length>0&&ae.setValue(v,"spotShadowMap",Vt.state.spotShadowMap,H),Vt.state.pointShadowMap.length>0&&ae.setValue(v,"pointShadowMap",Vt.state.pointShadowMap,H)),nt.isSkinnedMesh){ae.setOptional(v,nt,"bindMatrix"),ae.setOptional(v,nt,"bindMatrixInverse");let Se=nt.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),ae.setValue(v,"boneTexture",Se.boneTexture,H))}nt.isBatchedMesh&&(ae.setOptional(v,nt,"batchingTexture"),ae.setValue(v,"batchingTexture",nt._matricesTexture,H),ae.setOptional(v,nt,"batchingIdTexture"),ae.setValue(v,"batchingIdTexture",nt._indirectTexture,H),ae.setOptional(v,nt,"batchingColorTexture"),nt._colorsTexture!==null&&ae.setValue(v,"batchingColorTexture",nt._colorsTexture,H));let xn=ot.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&O.update(nt,ot,pe),(we||Q.receiveShadow!==nt.receiveShadow)&&(Q.receiveShadow=nt.receiveShadow,ae.setValue(v,"receiveShadow",nt.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&G.environment!==null&&(Ae.envMapIntensity.value=G.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=u0()),we){if(ae.setValue(v,"toneMappingExposure",L.toneMappingExposure),Q.needsLights&&Ur(Ae,gn),wt&&Z.fog===!0&&at.refreshFogUniforms(Ae,wt),at.refreshMaterialUniforms(Ae,Z,gt,zt,T.state.transmissionRenderTarget[b.id]),Q.needsLights&&Q.numLightProbeGrids>0){let Se=E,Oe=0;for(let _n of T.state.lightProbeGridArray)_n.texture!==null&&(Se.textures[Oe]=_n.texture,Se.min[Oe]=_n.boundingBox.min,Se.max[Oe]=_n.boundingBox.max,Se.resolution[Oe]=_n.resolution,Se.intensity[Oe]=_n.intensity,Oe++);for(let _n in Se)Se[_n].length=Oe;Ae.probesSH.value=Se.textures,Ae.probesMin.value=Se.min,Ae.probesMax.value=Se.max,Ae.probesResolution.value=Se.resolution,Ae.probesIntensity.value=Se.intensity}Os.upload(v,Yn(Q),Ae,H)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Os.upload(v,Yn(Q),Ae,H),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ae.setValue(v,"center",nt.center),ae.setValue(v,"modelViewMatrix",nt.modelViewMatrix),ae.setValue(v,"normalMatrix",nt.normalMatrix),ae.setValue(v,"modelMatrix",nt.matrixWorld),Z.uniformsGroups!==void 0){let Se=Z.uniformsGroups;for(let Oe=0,_n=Se.length;Oe<_n;Oe++){let Mi=Se[Oe];It.update(Mi,pe),It.bind(Mi,pe)}}return pe}function Ur(b,G){b.ambientLightColor.needsUpdate=G,b.sunLights.needsUpdate=G,b.sunLightShadows.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function is(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(b,G,ot){let Z=et.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),et.get(b.texture).__webglTexture=G,et.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ot,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){let ot=et.get(b);ot.__webglFramebuffer=G,ot.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,ot=0){pt=b,ht=G,K=ot;let Z=null,nt=!1,wt=!1;if(b){let Et=et.get(b);if(Et.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(v.FRAMEBUFFER,Et.__webglFramebuffer),yt.copy(b.viewport),Tt.copy(b.scissor),re=b.scissorTest,N.viewport(yt),N.scissor(Tt),N.setScissorTest(re),lt=-1;return}else if(Et.__webglFramebuffer===void 0)H.setupRenderTarget(b);else if(Et.__hasExternalTextures)H.rebindTextures(b,et.get(b.texture).__webglTexture,et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Yt=b.depthTexture;if(Et.__boundDepthTexture!==Yt){if(Yt!==null&&et.has(Yt)&&(b.width!==Yt.image.width||b.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(b)}}let Lt=b.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(wt=!0);let Ht=et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ht[G])?Z=Ht[G][ot]:Z=Ht[G],nt=!0):b.samples>0&&H.useMultisampledRTT(b)===!1?Z=et.get(b).__webglMultisampledFramebuffer:Array.isArray(Ht)?Z=Ht[ot]:Z=Ht,yt.copy(b.viewport),Tt.copy(b.scissor),re=b.scissorTest}else yt.copy(Nt).multiplyScalar(gt).round(),Tt.copy(ie).multiplyScalar(gt).round(),re=ye;if(ot!==0&&(Z=k),N.bindFramebuffer(v.FRAMEBUFFER,Z)&&N.drawBuffers(b,Z),N.viewport(yt),N.scissor(Tt),N.setScissorTest(re),nt){let Et=et.get(b.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+G,Et.__webglTexture,ot)}else if(wt){let Et=G;for(let Lt=0;Lt<b.textures.length;Lt++){let Ht=et.get(b.textures[Lt]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Lt,Ht.__webglTexture,ot,Et)}}else if(b!==null&&ot!==0){let Et=et.get(b.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Et.__webglTexture,ot)}lt=-1};function Ws(b){let G=et.get(b);return(G.__readFormat!==b.format||G.__readType!==b.type)&&(G.__readFormat=b.format,G.__readType=b.type,G.__formatReadable=U.textureFormatReadable(b.format),G.__typeReadable=U.textureTypeReadable(b.type)),G}this.readRenderTargetPixels=function(b,G,ot,Z,nt,wt,Ut,Et=0){if(!(b&&b.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Ht=N.getBoundFramebuffer(v.READ_FRAMEBUFFER);N.bindFramebuffer(v.READ_FRAMEBUFFER,Lt);try{let Yt=b.textures[Et],oe=Yt.format,Bt=Yt.type;b.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Et);let S=Ws(Yt);if(S.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(S.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-Z&&ot>=0&&ot<=b.height-nt&&v.readPixels(G,ot,Z,nt,St.convert(oe),St.convert(Bt),wt)}finally{N.bindFramebuffer(v.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(b,G,ot,Z,nt,wt,Ut,Et=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(G>=0&&G<=b.width-Z&&ot>=0&&ot<=b.height-nt){let Ht=N.getBoundFramebuffer(v.READ_FRAMEBUFFER);N.bindFramebuffer(v.READ_FRAMEBUFFER,Lt);let Yt=b.textures[Et],oe=Yt.format,Bt=Yt.type;b.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Et);let S=Ws(Yt);if(S.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(S.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let F=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,F),v.bufferData(v.PIXEL_PACK_BUFFER,wt.byteLength,v.STREAM_READ),v.readPixels(G,ot,Z,nt,St.convert(oe),St.convert(Bt),0),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(v.READ_FRAMEBUFFER,Ht);let J=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Bh(v,J,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,F),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,wt),v.bindBuffer(v.PIXEL_PACK_BUFFER,null),v.deleteBuffer(F),v.deleteSync(J),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,ot=0){let Z=Math.pow(2,-ot),nt=Math.floor(b.image.width*Z),wt=Math.floor(b.image.height*Z),Ut=G!==null?G.x:0,Et=G!==null?G.y:0;H.setTexture2D(b,0),N.activeTexture(v.TEXTURE0),v.copyTexSubImage2D(v.TEXTURE_2D,ot,0,0,Ut,Et,nt,wt),N.unbindTexture()},this.copyTextureToTexture=function(b,G,ot=null,Z=null,nt=0,wt=0){let Ut,Et,Lt,Ht,Yt,oe,Bt,S,F,J=b.isCompressedTexture?b.mipmaps[wt]:b.image;if(ot!==null)Ut=ot.max.x-ot.min.x,Et=ot.max.y-ot.min.y,Lt=ot.isBox3?ot.max.z-ot.min.z:1,Ht=ot.min.x,Yt=ot.min.y,oe=ot.isBox3?ot.min.z:0;else{let ae=Math.pow(2,-nt);Ut=Math.floor(b.width*ae),Et=Math.floor(b.height*ae),b.isDataArrayTexture?Lt=J.depth:b.isData3DTexture?Lt=Math.floor(J.depth*ae):Lt=1,Ht=0,Yt=0,oe=0}Z!==null?(Bt=Z.x,S=Z.y,F=Z.z):(Bt=0,S=0,F=0);let rt=St.convert(G.format),Mt=St.convert(G.type),Q;G.isData3DTexture?(H.setTexture3D(G,0),Q=v.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(H.setTexture2DArray(G,0),Q=v.TEXTURE_2D_ARRAY):(H.setTexture2D(G,0),Q=v.TEXTURE_2D),N.activeTexture(v.TEXTURE0),N.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(v.UNPACK_ALIGNMENT,G.unpackAlignment);let Vt=N.getParameter(v.UNPACK_ROW_LENGTH),Ft=N.getParameter(v.UNPACK_IMAGE_HEIGHT),Me=N.getParameter(v.UNPACK_SKIP_PIXELS),pe=N.getParameter(v.UNPACK_SKIP_ROWS),Ye=N.getParameter(v.UNPACK_SKIP_IMAGES);N.pixelStorei(v.UNPACK_ROW_LENGTH,J.width),N.pixelStorei(v.UNPACK_IMAGE_HEIGHT,J.height),N.pixelStorei(v.UNPACK_SKIP_PIXELS,Ht),N.pixelStorei(v.UNPACK_SKIP_ROWS,Yt),N.pixelStorei(v.UNPACK_SKIP_IMAGES,oe);let we=b.isDataArrayTexture||b.isData3DTexture,gn=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let ae=et.get(b),Ae=et.get(G),xn=et.get(ae.__renderTarget),Se=et.get(Ae.__renderTarget);N.bindFramebuffer(v.READ_FRAMEBUFFER,xn.__webglFramebuffer),N.bindFramebuffer(v.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Oe=0;Oe<Lt;Oe++)we&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,et.get(b).__webglTexture,nt,oe+Oe),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,et.get(G).__webglTexture,wt,F+Oe)),v.blitFramebuffer(Ht,Yt,Ht+Ut,Yt+Et,Bt,S,Bt+Ut,S+Et,v.DEPTH_BUFFER_BIT,v.NEAREST);N.bindFramebuffer(v.READ_FRAMEBUFFER,null),N.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(nt!==0||b.isRenderTargetTexture||et.has(b)){let ae=et.get(b),Ae=et.get(G);N.bindFramebuffer(v.READ_FRAMEBUFFER,W),N.bindFramebuffer(v.DRAW_FRAMEBUFFER,it);for(let xn=0;xn<Lt;xn++)we?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ae.__webglTexture,nt,oe+xn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,ae.__webglTexture,nt),gn?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ae.__webglTexture,wt,F+xn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ae.__webglTexture,wt),nt!==0?v.blitFramebuffer(Ht,Yt,Ht+Ut,Yt+Et,Bt,S,Bt+Ut,S+Et,v.COLOR_BUFFER_BIT,v.NEAREST):gn?v.copyTexSubImage3D(Q,wt,Bt,S,F+xn,Ht,Yt,Ut,Et):v.copyTexSubImage2D(Q,wt,Bt,S,Ht,Yt,Ut,Et);N.bindFramebuffer(v.READ_FRAMEBUFFER,null),N.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else gn?b.isDataTexture||b.isData3DTexture?v.texSubImage3D(Q,wt,Bt,S,F,Ut,Et,Lt,rt,Mt,J.data):G.isCompressedArrayTexture?v.compressedTexSubImage3D(Q,wt,Bt,S,F,J.width,J.height,Lt,rt,J.data):v.texSubImage3D(Q,wt,Bt,S,F,Ut,Et,Lt,rt,Mt,J):b.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,wt,Bt,S,Ut,Et,rt,Mt,J.data):b.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,wt,Bt,S,J.width,J.height,rt,J.data):v.texSubImage2D(v.TEXTURE_2D,wt,Bt,S,Ut,Et,rt,Mt,J);N.pixelStorei(v.UNPACK_ROW_LENGTH,Vt),N.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Ft),N.pixelStorei(v.UNPACK_SKIP_PIXELS,Me),N.pixelStorei(v.UNPACK_SKIP_ROWS,pe),N.pixelStorei(v.UNPACK_SKIP_IMAGES,Ye),wt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&v.generateMipmap(Q),N.unbindTexture()},this.initRenderTarget=function(b){et.get(b).__webglFramebuffer===void 0&&H.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?H.setTextureCube(b,0):b.isData3DTexture?H.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?H.setTexture2DArray(b,0):H.setTexture2D(b,0),N.unbindTexture()},this.resetState=function(){ht=0,K=0,pt=null,N.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function _c(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Dn;l.morphTargetsRelative=o;let u=0;for(let f=0;f<i.length;++f){let _=i[f],h=0,m=0;if(e!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in _.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(_.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in _.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(_.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(_.morphAttributes[d]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=_.index.count;else if(_.attributes.position!==void 0)d=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,d,f),u+=d}}if(e){let f=0,_=[];for(let h=0;h<i.length;++h){let m=i[h].index;for(let d=0;d<m.count;++d)_.push(m.getX(d)+f);f+=i[h].attributes.position.count}l.setIndex(_)}for(let f in r){let _=Su(r[f]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,_)}for(let f in a){let _=a[f][0].length;if(_!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<_;++h){let m=[];for(let M=0;M<a[f].length;++M)m.push(a[f][M][h]);let d=Su(m);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(d)}}}return l}function Su(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){let f=i[u];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let _=f.isInterleavedBufferAttribute?je:f.gpuType;if(s===-1&&(s=_),s!==_)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new sn(a,e,n),l=0;for(let u=0;u<i.length;++u){let f=i[u];if(f.isInterleavedBufferAttribute){let _=l/e;for(let h=0,m=f.count;h<m;h++)for(let d=0;d<e;d++){let M=f.getComponent(h,d);o.setComponent(h+_,d,M)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var d0=new Float64Array(1),Zv=new Int32Array(d0.buffer);var P={ink:"#1D1D1F",paper:"#F6F3EA",plat:"#E7E2D5",b:"#2F5BEA",y:"#FFD21F",r:"#FF4B3A",g:"#19C25F",p:"#FF8DEA",sky:"#7CCBEE"},ks=[["MORNING",`Prompt first,
coffee second.`,"\u671D\u3044\u3061\u3070\u3093\u306B\u3001\u65B0\u3057\u3044AI\u3092\u3055\u308F\u308B\u3002"],["BUILD",`Tool not found?
Make it.`,"\u898B\u3064\u304B\u3089\u306A\u3044\u9053\u5177\u306F\u3001\u3064\u304F\u3063\u3066\u3057\u307E\u3046\u3002"],["CRAFT",`Human
in the loop.`,"AI\u306E\u51FA\u529B\u306F\u3001\u6700\u5F8C\u306B\u4EBA\u306E\u76EE\u3067\u4ED5\u4E0A\u3052\u308B\u3002"],["OPEN",`Show
the recipe.`,"\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u306F\u3001\u305C\u3093\u3076\u898B\u305B\u308B\u3002"],["AUTOMATE",`Boring first,
to the AI.`,"\u9000\u5C48\u306A\u4F5C\u696D\u304B\u3089\u3001\u5148\u306BAI\u3078\u307E\u304B\u305B\u308B\u3002"],["SPEED",`First draft
in a week.`,"\u521D\u56DE\u30A2\u30C3\u30D7\u306F\u30011\u9031\u9593\u4EE5\u5185\u306B\u3002"],["UPDATE",`Yesterday\u2019s
best is old.`,"\u6628\u65E5\u306E\u6B63\u89E3\u3082\u3001\u4ECA\u65E5\u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3059\u308B\u3002"],["PLAY",`Play is
a feature.`,"\u904A\u3073\u5FC3\u306F\u3001\u4ED5\u69D8\u306E\u3072\u3068\u3064\u3002"],["TOGETHER",`Mania is
contagious.`,"\u5922\u4E2D\u306F\u3001\u3068\u306A\u308A\u306E\u4EBA\u306B\u3046\u3064\u308B\u3002"],["POLICY",`Stay hungry,
Stay mania.`,"\u305A\u3063\u3068\u3001\u5922\u4E2D\u3067\u3002"]],Er=[["SR","\u307E\u308F\u3059","SNS\u306E\u81EA\u52D5\u904B\u7528","\u6295\u7A3F\u306E\u753B\u50CF\u3065\u304F\u308A\u304B\u3089\u4E88\u7D04\u6295\u7A3F\u307E\u3067\u3001\u6BCE\u65E5\u307E\u308F\u308B\u4ED5\u7D44\u307F\u306B\u3002","#FFD21F"],["SR","\u307E\u308F\u3059","\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304F\u308A\u8FD4\u3057\u306E\u4F5C\u696D\u3092\u6D17\u3044\u51FA\u3057\u3066\u3001AI\u306B\u307E\u304B\u305B\u3089\u308C\u308B\u5F62\u3078\u3002","#19C25F"],["R","\u307E\u308F\u3059","\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u3042\u3061\u3053\u3061\u306E\u6570\u5B57\u3092\u96C6\u3081\u3066\u3001\u3072\u3068\u76EE\u3067\u898B\u3089\u308C\u308B\u3088\u3046\u306B\u3002","#7CCBEE"],["SSR","\u3064\u304F\u308B","\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\u4F01\u753B\u304B\u3089LP\u30FB\u52D5\u753B\u30FB\u30DF\u30CB\u30B2\u30FC\u30E0\u307E\u3067\u3001\u7A93\u53E3\u3072\u3068\u3064\u3067\u3002","#FF4B3A"],["R","\u3064\u304F\u308B","LP\u30C7\u30B6\u30A4\u30F3","\u69CB\u6210\u30FB\u30B3\u30D4\u30FC\u304B\u3089\u30D3\u30B8\u30E5\u30A2\u30EB\u3001\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u307E\u3067\u3002","#2F5BEA"],["R","\u3064\u304F\u308B","\u52D5\u753B\u4F5C\u6210","AI\u306E\u6620\u50CF\u7D20\u6750\u3068\u7DE8\u96C6\u6280\u8853\u3067\u3001\u4E00\u672C\u306E\u52D5\u753B\u306B\u3002","#FF8DEA"],["SR","\u3064\u304F\u308B","\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\u30EA\u30F3\u30AF\u3092\u958B\u304F\u3060\u3051\u3067\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3002","#19C25F"],["SR","\u3064\u304F\u308B","\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9","3D\u306E\u30D6\u30FC\u30B9\u6848\u304B\u3089\u3001\u6620\u50CF\u30FB\u30B2\u30FC\u30E0\u30FB\u51FA\u5C55LP\u307E\u3067\u3002","#FFD21F"],["SSR","\u305D\u3060\u3066\u308B","AI\u6D3B\u7528\u306E\u4F34\u8D70","\u793E\u5185\u306B\u300C\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u300D\u304C\u751F\u307E\u308C\u308B\u307E\u3067\u3001\u3068\u306A\u308A\u3067\u3002","#FF4B3A"],["R","\u305D\u3060\u3066\u308B","\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u30921\u679A\u306B\u3002\u6B21\u306E\u4F01\u753B\u306B\u3082\u6D3B\u304B\u305B\u307E\u3059\u3002","#7CCBEE"]],Cr=[{id:"create",ja:"\u3064\u304F\u308B",en:"Create.",c:P.b,li:[["\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\xA5200,000\u301C"],["LP\u30C7\u30B6\u30A4\u30F3","\xA550,000\u301C"],["\u52D5\u753B\u4F5C\u6210","\xA580,000\u301C"],["\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\xA580,000\u301C"],["\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u30FB\u30A2\u30D7\u30EA","\u304A\u898B\u7A4D\u308A"]]},{id:"automate",ja:"\u307E\u308F\u3059",en:"Automate.",c:P.y,li:[["SNS\u306E\u81EA\u52D5\u904B\u7528","\u304A\u898B\u7A4D\u308A"],["\u30B3\u30F3\u30C6\u30F3\u30C4\u751F\u6210\u306E\u4ED5\u7D44\u307F\u5316","\u304A\u898B\u7A4D\u308A"],["\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304A\u898B\u7A4D\u308A"],["\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u304A\u898B\u7A4D\u308A"]]},{id:"grow",ja:"\u305D\u3060\u3066\u308B",en:"Grow.",c:P.r,li:[["AI\u6D3B\u7528\u306E\u4F34\u8D70","\u304A\u898B\u7A4D\u308A"],["\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u7D0D\u54C1\u6642"],["\u3046\u307E\u304F\u3044\u3063\u305F\u578B\u306E\u898B\u3048\u308B\u5316","\u304A\u898B\u7A4D\u308A"]]}],Rr=[["07:00","\u65B0\u3057\u3044AI\u306E\u30CB\u30E5\u30FC\u30B9\u3092\u78BA\u8A8D","ok"],["07:10","SNS\u7528\u306E\u753B\u50CF\u3092\u4F5C\u6210","3 files"],["07:12","\u6295\u7A3F\u3092\u4E88\u7D04","done"],["09:00","\u65B0\u7740\u6848\u4EF6\u3092\u30C1\u30A7\u30C3\u30AF","ok"],["09:05","\u63D0\u6848\u6587\u306E\u4E0B\u66F8\u304D\u3092\u4F5C\u6210","\u8981\u78BA\u8A8D"],["12:00","\u5E83\u544A\u306E\u6570\u5B57\u3092\u96C6\u8A08","ok"],["12:02","\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u66F4\u65B0","done"],["18:00","\u4ECA\u65E5\u306E\u307E\u3068\u3081\u3092\u4F5C\u6210","sent"],["18:01","\u660E\u65E5\u306E\u6E96\u5099","ready"]],ji="https://aimania.tech",qn=[{id:"omron",k:"WORK",y:"2026",t:"\u30AA\u30E0\u30ED\u30F3 \u30D5\u30A3\u30FC\u30EB\u30C9\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0 \u69D8",s:"\u5C55\u793A\u4F1ALP",i:"omron-dx2026.jpg",u:"https://socialsolution.omron.com/field-engineering/industrydx2026/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"grani",k:"WORK",y:"2026",t:"GRANI \u69D8",s:"\u516C\u5F0F\u30B5\u30A4\u30C8\u30FBEC",i:"grani-web.jpg",u:"https://grani-beauty.com/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"odjaseiki",k:"WORK",y:"2026",t:"\u30AA\u30C2\u30E4\u30BB\u30A4\u30AD \u69D8",s:"\u30D7\u30ED\u30E2\u30FC\u30B7\u30E7\u30F3\u6620\u50CF",i:"yt_guB39evxSbs.jpg",yt:"guB39evxSbs",u:"https://www.youtube.com/watch?v=guB39evxSbs",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"grani-ig",k:"AUTO",y:"2026",t:"GRANI \u69D8",s:"Instagram\u81EA\u52D5\u904B\u7528",i:null,u:"#contact",a:"\u3053\u306E\u4ED5\u7D44\u307F\u306B\u3064\u3044\u3066\u805E\u304F"},{id:"ecolead",k:"WORK",y:"2026",t:"\u30A8\u30B3\u30EA\u30FC\u30C9 \u69D8",s:"\u96C6\u5BA2\u30B5\u30A4\u30C8",i:"ecolead.jpg",u:"https://ecolead.jp/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"jci",k:"WORK",y:"2024",t:"JCI\u6771\u4EAC \u69D8",s:"75\u5468\u5E74\u8A18\u5FF5\u6620\u50CF",i:"yt_vPu_x7cImTY.jpg",yt:"vPu_x7cImTY",u:"https://www.youtube.com/watch?v=vPu_x7cImTY",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"secret",k:"SECRET",y:"\xD74",t:"\u5927\u624B\u4F01\u696D\u3055\u307E\u306E\u975E\u516C\u958B\u4E8B\u4F8B",s:"\u304A\u4F1A\u3044\u3057\u305F\u3068\u304D\u306B\u304A\u898B\u305B\u3057\u307E\u3059",i:"confidential-web.jpg",u:"#contact",a:"\u898B\u305B\u3066\u3082\u3089\u3046"},{id:"hayate",k:"PLAY",y:"",t:"\u75BE\u98A8\u5FCD\u4F1D",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"game3.jpg",u:ji+"/hayate/",a:"\u904A\u3076"},{id:"sanpai",k:"PLAY",y:"",t:"\u53C2\u62DD\u30AF\u30A8\u30B9\u30C8",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"sanpai.jpg",u:"https://claudecreative.github.io/sanpai-quest/",a:"\u904A\u3076"},{id:"salon",k:"LP",y:"SAMPLE",t:"\u7F8E\u5BB9\u30B5\u30ED\u30F3LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-salon.jpg",u:ji+"/samples/salon/",a:"\u898B\u308B"},{id:"ramen",k:"LP",y:"SAMPLE",t:"\u98F2\u98DF\u5E97LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-ramen.jpg",u:ji+"/samples/ramen/",a:"\u898B\u308B"},{id:"english",k:"LP",y:"SAMPLE",t:"\u30AA\u30F3\u30E9\u30A4\u30F3\u8B1B\u5EA7LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-english.jpg",u:ji+"/samples/english/",a:"\u898B\u308B"},{id:"recruit",k:"LP",y:"SAMPLE",t:"\u63A1\u7528LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-recruit.jpg",u:ji+"/samples/recruit/",a:"\u898B\u308B"},{id:"kicks",k:"LP",y:"SAMPLE",t:"EC\u5546\u54C1LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-kicks.jpg",u:ji+"/samples/kicks/",a:"\u898B\u308B"},{id:"fes",k:"LP",y:"SAMPLE",t:"\u30A4\u30D9\u30F3\u30C8\u544A\u77E5LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-fes.jpg",u:ji+"/samples/fes/",a:"\u898B\u308B"},{id:"jump",k:"GAME",y:"",t:"\u30B8\u30E3\u30F3\u30D7\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game4.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"puzzle",k:"GAME",y:"",t:"\u30D1\u30BA\u30EB\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game1.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"race",k:"GAME",y:"",t:"\u30EC\u30FC\u30B9\u30B2\u30FC\u30E0",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game2.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"movie",k:"MOVIE",y:"",t:"\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u52D5\u753B",s:"\u52D5\u753B",i:"video.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"app",k:"APP",y:"",t:"\u4E88\u7D04\u7BA1\u7406Web\u30A2\u30D7\u30EA",s:"\u30A2\u30D7\u30EA",i:"app.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"}],fn=[{id:"start",n:"START",t:"\u306F\u3058\u307E\u308A\u306E\u5E83\u5834",e:"Stay hungry, Stay mania.",z:4},{id:"manifesto",n:"STAGE 01",t:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",e:"Here\u2019s to the manias.",z:-26},{id:"words",n:"STAGE 02",t:"10\u306E\u3053\u3068\u3070",e:"Working with 10 words.",z:-45},{id:"gacha",n:"STAGE 03",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",e:"Turn the knob.",z:-85},{id:"services",n:"STAGE 04",t:"\u3067\u304D\u308B\u3053\u3068",e:"What we do.",z:-109},{id:"live",n:"STAGE 05",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",e:"We eat our own dogfood.",z:-137},{id:"booth",n:"STAGE 05.5",t:"3D\u30D6\u30FC\u30B9",e:"Booth, in 3D.",z:-156},{id:"works",n:"STAGE 06",t:"\u5B9F\u7E3E\u30FB\u30B5\u30F3\u30D7\u30EB",e:"All works.",z:-172},{id:"motto",n:"STAGE 07",t:"\u30E2\u30C3\u30C8\u30FC",e:"\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002",z:-237},{id:"contact",n:"GOAL",t:"\u76F8\u8AC7\u3059\u308B",e:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",z:-269}];var Wt={con:0,grass:1,dirt:2,stone:3,plank:4,log:5,leaf:6,sand:7,brick:8,road:9,metal:10,water:11,gem:12,glass:13,tile:14},xe=32,vc=16;function f0(){let i=11,t=()=>(i=i*16807%2147483647,i/2147483647),e=d=>{let M=Array.from({length:d*d},t);return(p,c)=>{let w=p/xe*d,C=c/xe*d,E=w|0,R=C|0,T=w-E,g=C-R,A=(q,$)=>M[($%d+d)%d*d+(q%d+d)%d],B=T*T*(3-2*T),L=g*g*(3-2*g);return(A(E,R)*(1-B)+A(E+1,R)*B)*(1-L)+(A(E,R+1)*(1-B)+A(E+1,R+1)*B)*L}},n=e(4),s=e(8),r=e(5),a=Array.from({length:xe*xe},t),o=(d,M)=>a[(M+xe)%xe*xe+(d+xe)%xe],l=(d,M)=>{let p=Array.from({length:d*d},(c,w)=>[(w%d+.15+t()*.7)*xe/d,((w/d|0)+.15+t()*.7)*xe/d,t()]);return(c,w)=>{let C=1e9,E=1e9,R=0;return p.forEach(T=>{let g=Math.abs(c-T[0]),A=Math.abs(w-T[1]);g=Math.min(g,xe-g),A=Math.min(A,xe-A);let B=Math.hypot(g,A*M);B<C?(E=C,C=B,R=T[2]):B<E&&(E=B)}),[E-C,R]}},u=l(3,1.25),f=l(5,1),_=[(d,M)=>{let p=Math.min(d,M,xe-1-d,xe-1-M),c=.95+.05*o(d,M)+.05*(s(d,M)-.5);return[c,c,c,p<1?.25:.8+.06*o(d,M)]},(d,M)=>{let p=.62+.34*o(d,M)+.3*(s(d,M)-.5)+.22*(n(d,M)-.5);return[p*(.96+.1*o(M,d)),p*1.04,p*.8,p]},(d,M)=>{let p=.7+.26*o(d,M)+.35*(s(d,M)-.5);return o(d*3+1,M*7)>.955?[1.35,1.38,1.42,1]:[p,p,p*.98,p]},(d,M)=>{let p=.8+.14*o(d,M)+.35*(r(d,M)-.5)+.12*(s(d,M)-.5),[c]=u(d,M),w=c<1.1?.72:1;return[p*w,p*w,p*w*1.02,p*w]},(d,M)=>{let p=M/8|0,c=M%8,w=(d+p*13)%xe,C=.86+.12*Math.sin((d+p*9)*.45+s(d,M)*5+c*.9)*.5+.1*o(d>>2,M),E=c==0||w==0,R=c==4&&(w==2||w==30),T=E?.52:R?.6:1;return[C*T,C*T,C*T*.97,E?0:C]},(d,M)=>{let p=d+Math.sin(M*.5+n(d,M)*4)*1.2,c=.66+.34*Math.abs(Math.sin(p*.82))+.14*(o(d,M>>2)-.5);return[c,c,c*.96,c]},(d,M)=>{let[p,c]=f(d,M),w=.5+.62*c*Math.min(1,p/2.4+.35)+.14*o(d,M),C=p<.55&&o(d>>1,M>>1)>.35;return[w*.94,w*1.05,w*.78,C?0:.3+w*.6]},(d,M)=>{let[p,c]=f(d,M),w=.8+.1*o(d,M)+.18*(c-.5),C=p<.8?.8:1;return[w*C,w*C*.99,w*C*.96,Math.min(1,p/3)*.6+.3]},(d,M)=>{let p=M>>3,c=M&7,w=d+(p&1)*8&15,C=c==0||w==0,R=(.8+.26*o((d+(p&1)*8>>4)*5+3,p*3+1))*(.92+.16*o(d,M));return C?[.95,.93,.9,.1].map((T,g)=>g<3?T*.78:T):[R,R*.98,R*.96,.75+.1*o(d,M)]},(d,M)=>{let p=M>>4,c=d+(p?8:0)&15,w=M&15,C=c==0||w==0,R=(.84+.2*o((d+(p?8:0)>>4)*7,p*5+2))*(.9+.18*o(d,M));return C?[.55,.55,.58,.1]:[R,R,R*1.02,.7+.1*o(d,M)]},(d,M)=>{let p=Math.min(d,M,xe-1-d,xe-1-M),c=(d%26==3||d%26==2)&&(M%26==3||M%26==2),w=.86+.05*o(0,M)+.04*o(d,M);return c?[1.15,1.15,1.18,1]:p<1?[.6,.6,.62,0]:[w,w,w*1.02,.6]},(d,M)=>{let p=.9+.25*(s(d,M)-.5);return[p,p,p,p]},(d,M)=>{let p=.44+.12*o(d,M)+.25*(r(d,M)-.5),[c,w]=f(d,M);return w>.62&&c>1.3?[2.2+c*.25,2.2+c*.25,2.2+c*.25,1]:[p*.62,p*.62,p*.66,p]},(d,M)=>{let p=Math.min(d,M,xe-1-d,xe-1-M),c=(d-M+xe)%xe,w=c>8&&c<12||c>14&&c<16;return p<2?[1.1,1.1,1.1,1]:w?[1.15,1.18,1.2,.5]:[.82,.88,.95,.5]},(d,M)=>{let p=(d&15)==0||(M&15)==0,c=.94+.05*o(d,M)+.08*o((d>>4)*3,(M>>4)*5);return p?[.72,.72,.74,.1]:[c,c,c,.7]},(d,M)=>{let p=Math.max(Math.abs(d-15.5),Math.abs(M-15.5))+(s(d,M)-.5)*2,c=p>13.5?.55:.98+.16*Math.sin(p*1.9)+.06*o(d,M);return[c*1.15,c*1.08,c*.92,c*.7]}],h=new Uint8Array(xe*xe*4*vc);for(let d=0;d<vc;d++)for(let M=0;M<xe;M++)for(let p=0;p<xe;p++){let c=_[d](p,M),w=(d*xe*xe+M*xe+p)*4;for(let C=0;C<3;C++)h[w+C]=Math.max(0,Math.min(255,c[C]*100));h[w+3]=Math.max(0,Math.min(255,c[3]*255))}let m=new Hi(h,xe,xe,vc);return m.format=En,m.type=an,m.wrapS=m.wrapT=Ms,m.magFilter=me,m.minFilter=gi,m.generateMipmaps=!0,m.anisotropy=8,m.needsUpdate=!0,m}var p0="uniform vec2 uC;attribute float aM;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;",m0="precision highp sampler2DArray;uniform sampler2DArray uA;uniform float uT;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;float gH;vec2 gG;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}";function bu(i){let t=new Ue;return t.onBeforeCompile=e=>{e.uniforms.uC=i.cut,e.uniforms.uT=i.time,e.uniforms.uA={value:f0()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+p0).replace("#include <begin_vertex>",`#include <begin_vertex>
 {vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=(position+.5)*sz;vF=normal;vM=aM;vO=instanceMatrix[3].xyz-sz*.5;
 vec3 tl=abs(normal.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),bl=abs(normal.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);mat3 R3=mat3(instanceMatrix[0].xyz/sz.x,instanceMatrix[1].xyz/sz.y,instanceMatrix[2].xyz/sz.z);vTv=normalMatrix*(R3*tl);vBv=normalMatrix*(R3*bl);}
 `+yc),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+m0).replace("#include <color_fragment>",`#include <color_fragment>
 {int M=int(vM+.5);bool up=vF.y>.5,dn=vF.y<-.5;vec2 uv=abs(vF.y)>.5?vL.xz:(abs(vF.x)>.5?vL.zy:vL.xy);float l=float(M);
 if(M==1)l=up?1.:2.;if(M==5&&abs(vF.y)>.5)l=15.;
 vec2 tuv=uv;if(M==11)tuv=uv*.5+(up?vec2(uT*.05,uT*.03):vec2(0.,uT*1.6));
 vec4 t=texture(uA,vec3(tuv,l));vec3 c=t.rgb*2.55;vec3 cell=floor(vL+vO+.01);float rv=hh(floor(vL+.001)+floor(vO*3.));
 if(M==6&&t.a<.08)discard;
 if(M==1&&!up){float col=floor(uv.x*32.);float fr=(5.+floor(hh(vec3(col,floor(vO.x),floor(vO.z)))*6.))/32.;float top=fract(uv.y+.0001);vec3 g=texture(uA,vec3(uv,1.)).rgb*2.55;if(!dn&&top>1.-fr)diffuseColor.rgb*=g*(.80+.2*step(1.-fr+.07,top));else diffuseColor.rgb=vec3(.33,.19,.105)*c;}
 else diffuseColor.rgb*=c;
 diffuseColor.rgb*=.93+.14*rv;
 gH=t.a;float e=1./32.;gG=vec2(texture(uA,vec3(tuv+vec2(e,0.),l)).a-t.a,texture(uA,vec3(tuv+vec2(0.,e),l)).a-t.a);if(M==0)gG*=.25;if(M==11)gG=vec2(0.);
 float k=1.-smoothstep(45.,110.,length(vViewPosition));gG*=k;
 if(M!=6&&M!=11){vec2 fq=fract(uv+.0005);vec2 lo2=smoothstep(.055,.0,fq),hi2=smoothstep(.945,1.,fq);float ed=max(max(lo2.x,lo2.y),max(hi2.x,hi2.y));float kk=k*(M==1&&up?.35:M==7?.4:1.);diffuseColor.rgb*=1.-.20*ed*kk;gG+=(lo2-hi2)*.55*kk;}}
 `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal-(normalize(vTv)*gG.x+normalize(vBv)*gG.y)*.85);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
if(int(vM+.5)==11){gl_FragColor.a=.5;}else if(int(vM+.5)==12){float b=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));gl_FragColor.rgb+=diffuseColor.rgb*smoothstep(.5,.9,b)*.9;}`).replace("varying vec3 vViewPosition;","varying vec3 vViewPosition;")},t}var yc="{float hz_=instanceMatrix[3].z;float cap_=mix(80.,2.4,smoothstep(uC.x+1.5,uC.x+6.,hz_))+uC.y;float hh_=length(instanceMatrix[1].xyz)*.5;float lo_=instanceMatrix[3].y-hh_;if(lo_>cap_)transformed*=0.;else if(instanceMatrix[3].y+hh_>cap_)transformed.y=min(transformed.y,(cap_-lo_)/(2.*hh_)-.5);}",ko=36,g0=new Le(1,1,1),Go=class{constructor(t,e){this.s=t,this.mats=e,this.c={},this.hash=new Map,this.q=new Ze,this.e=new un(0,0,0,"YXZ"),this.m=new ce,this.v=new Y,this.k=new Y,this.co=new Gt,this.n=0}key(t){return(t.g?"g":"b")+Math.floor(t.z/-ko)}mesh(t,e){let n=g0.clone();n.setAttribute("aM",new pi(new Float32Array(e),1));let s=t[0]=="g",r=new ni(n,this.mats[s?1:0],e);return r.instanceColor=new pi(new Float32Array(e*3),3),r.castShadow=r.receiveShadow=!s,r.count=0,r.boundingSphere=new ei(new Y(0,0,-(+t.slice(1)+.5)*ko),75),r}write(t,e,n){this.q.setFromEuler(this.e.set(n.rx||0,n.ry||0,n.rz||0)),this.m.compose(this.v.set(n.x,n.y,n.z),this.q,this.k.set(n.w,n.h,n.d)),t.im.setMatrixAt(e,this.m),t.im.setColorAt(e,this.co.set(n.c)),t.im.geometry.attributes.aM.setX(e,n.m||0)}load(t){let e={};t.forEach(n=>(e[this.key(n)]||(e[this.key(n)]=[])).push(n));for(let n in e){let s=e[n],r={im:this.mesh(n,s.length+400),b:[]};this.c[n]=r,s.forEach((a,o)=>{this.write(r,o,a),a.ch=r,a.i=o,r.b.push(a),this.reg(a,1)}),r.im.count=s.length,this.s.add(r.im),this.n+=s.length}}cells(t){let e=t.ry||t.rx?Math.hypot(t.w,t.d)/2:0,n=e||t.w/2,s=e||t.d/2,r=[];for(let a=Math.floor((t.x-n)/4);a<=Math.floor((t.x+n)/4);a++)for(let o=Math.floor((t.z-s)/4);o<=Math.floor((t.z+s)/4);o++)r.push(a+","+o);return r}reg(t,e){this.cells(t).forEach(n=>{let s=this.hash.get(n);s||this.hash.set(n,s=new Set),e?s.add(t):s.delete(t)})}add(t){let e=this.key(t),n=this.c[e];if(n||(n=this.c[e]={im:this.mesh(e,400),b:[]},this.s.add(n.im)),n.b.length>=n.im.instanceMatrix.count){let s=this.mesh(e,n.b.length+1200);this.s.remove(n.im),n.im.geometry.dispose(),n.im.dispose(),n.im=s,n.b.forEach((r,a)=>this.write(n,a,r)),this.s.add(s)}return t.ch=n,t.i=n.b.length,n.b.push(t),this.write(n,t.i,t),n.im.count=n.b.length,this.dirty(n),this.reg(t,1),this.n++,t}dirty(t){t.im.instanceMatrix.needsUpdate=t.im.instanceColor.needsUpdate=t.im.geometry.attributes.aM.needsUpdate=!0}del(t){let e=t.ch;if(!e)return;let n=e.b.pop();n!==t&&(e.b[t.i]=n,n.i=t.i,this.write(e,n.i,n)),e.im.count=e.b.length,this.dirty(e),this.reg(t,0),t.ch=null,this.n--}near(t,e){return this.hash.get(Math.floor(t/4)+","+Math.floor(e/4))||[]}inside(t,e,n,s){let r=e-t.x,a=n-t.z;if(t.ry){let o=Math.cos(t.ry),l=Math.sin(t.ry),u=r*o-a*l;a=r*l+a*o,r=u}return Math.abs(r)<t.w/2+s&&Math.abs(a)<t.d/2+s}floor(t,e,n){let s=-99;for(let r of this.near(t,e)){if(r.m==11||r.rx)continue;let a=r.y+r.h/2;a<=n&&a>s&&this.inside(r,t,e,.22)&&(s=a)}return s}wall(t,e,n){for(let s=-1;s<2;s+=2)for(let r=-1;r<2;r+=2)for(let a of this.near(t+s*.7,e+r*.7))if(!(a.m==11||a.rx)&&a.y+a.h/2>n+1.32&&a.y-a.h/2<n+1.9&&this.inside(a,t,e,.62))return a;return null}ray(t,e,n,s){let r=null,a=1e9,o=new Y,l=new Y,u=new Ze;for(let f in this.c){let _=-(+f.slice(1)+.5)*ko;if(!(Math.abs(_-n)>ko*1.6))for(let h of this.c[f].b){if(Math.abs(h.z-n)>34||h.z>s.z&&h.y+h.h/2>s.y)continue;o.set(t.x-h.x,t.y-h.y,t.z-h.z),l.copy(e),(h.ry||h.rx||h.rz)&&(u.setFromEuler(this.e.set(h.rx||0,h.ry||0,h.rz||0)).invert(),o.applyQuaternion(u),l.applyQuaternion(u));let m=0,d=a,M=0,p=!0;for(let c=0;c<3;c++){let w=[h.w,h.h,h.d][c]/2,C=o.getComponent(c),E=l.getComponent(c);if(Math.abs(E)<1e-7){if(Math.abs(C)>w){p=!1;break}continue}let R=(-w-C)/E,T=(w-C)/E;if(R>T&&([R,T]=[T,R]),R>m&&(m=R,M=c),T<d&&(d=T),m>d){p=!1;break}}p&&m>.01&&m<a&&h.m!=11&&(a=m,r={b:h,t:m,ax:M,s:-Math.sign(l.getComponent(M)),p:o.clone().addScaledVector(l,m)})}}return r}cell(t){let e=t.b,n=[e.w,e.h,e.d],s=n.map(_=>Math.max(1,Math.round(_))),r=n.map((_,h)=>_/s[h]),a=[t.p.x,t.p.y,t.p.z];a[t.ax]-=t.s*.02;let o=a.map((_,h)=>Math.min(s[h]-1,Math.max(0,Math.floor((_+n[h]/2)/r[h])))),l=new Y(...o.map((_,h)=>(_+.5)*r[h]-n[h]/2)),u=new Ze().setFromEuler(this.e.set(e.rx||0,e.ry||0,e.rz||0)),f=new Y().setComponent(t.ax,t.s).applyQuaternion(u);return{n:s,sz:r,ix:o,lc:l,q:u,nr:f,c:l.clone().applyQuaternion(u).add(this.v.set(e.x,e.y,e.z)).clone()}}dig(t){let e=t.b,n=this.cell(t);this.del(e);let s={c:n.c,col:e.c,m:e.m,sz:n.sz,g:e.g};if(n.n[0]*n.n[1]*n.n[2]==1){if(Math.max(e.w,e.h,e.d)<.7){let o=[];for(let l of this.near(e.x,e.z))Math.max(l.h,l.d)<.7&&Math.abs(l.x-e.x)<.8&&Math.abs(l.y-e.y)<.7&&Math.abs(l.z-e.z)<.8&&o.push(l);o.forEach(l=>this.del(l))}return s}let r=Math.min(...n.n)>=4&&e.m!=Wt.dirt&&e.m!=Wt.stone,a=new Y;for(let o=0;o<n.n[0];o++)for(let l=0;l<n.n[1];l++)for(let u=0;u<n.n[2];u++){if(o==n.ix[0]&&l==n.ix[1]&&u==n.ix[2]||r&&o>0&&l>0&&u>0&&o<n.n[0]-1&&l<n.n[1]-1&&u<n.n[2]-1)continue;a.set((o+.5)*n.sz[0]-e.w/2,(l+.5)*n.sz[1]-e.h/2,(u+.5)*n.sz[2]-e.d/2).applyQuaternion(n.q);let f={x:e.x+a.x,y:e.y+a.y,z:e.z+a.z,w:n.sz[0],h:n.sz[1],d:n.sz[2],c:e.c,ry:e.ry,rx:e.rx,rz:e.rz,m:e.m,g:e.g};e.m==Wt.stone&&Math.random()<.13&&(f.m=Wt.gem,f.c=["#2F5BEA","#FFD21F","#FF4B3A","#19C25F","#FF8DEA","#7CCBEE"][Math.random()*6|0]),this.add(f)}return s}};var Mc=7,yn=()=>(Mc=Mc*16807%2147483647,Mc/2147483647),Ee=(i,t)=>i+(t-i)*yn(),Te=i=>i[yn()*i.length|0],Xt=i=>Math.sin(i*.026)*6*Math.min(1,Math.max(0,(-i-4)/30))*Math.min(1,Math.max(0,(i+262)/30)),De=i=>i>-240?0:i<-263?9:Math.floor((-240-i)/1.15+1)*.45;var Tu=new Le(1,1,1);function wu(i,t){let s=[],r=0,a=new ce,o=new Ze,l=new un(0,0,0,"YXZ"),u=new Y,f=new Y,_=(v,D,z,U,N,X,et,H,y=0,x=0,I=0)=>{s.push({x:D,y:z+X/2,z:U,w:N,h:X,d:et,c:H,ry:y,rx:x,rz:I,m:v?0:r,g:v})},h=(v,D,z,U,N,X,et,H,y,x)=>_(0,v,D,z,U,N,X,et,H,y,x),m=(v,D,z,U,N,X,et,H,y,x)=>_(1,v,D,z,U,N,X,et,H,y,x),d=(v,D,z,...U)=>h(v+Xt(z),D+De(z),z,...U),M=(v,D,z,...U)=>m(v+Xt(z),D+De(z),z,...U),p=[],c=[],w=[],C=[],E=[],R=[],T=new cr,g=v=>{let D=T.load("img/"+v);return D.colorSpace=Ke,D.anisotropy=8,D},A=t.hi||4,B=(v,D,z)=>{let U=Math.min(A,2048/Math.max(v,D)),N=document.createElement("canvas");N.width=Math.round(v*U),N.height=Math.round(D*U);let X=N.getContext("2d");X.scale(N.width/v,N.height/D),z(X,v,D);let et=new Ci(N);return et.colorSpace=Ke,et.anisotropy=8,et.userData={x:X,fn:z},et},L=(v,D,z,U,N,X,et=0,H=1,y=i)=>{let x=new de(new Fn(N,X),new Tn({map:v,color:new Gt(H,H,H)}));return x.position.set(D,z,U),x.rotation.order="YXZ",x.rotation.y=et,y.add(x),w.push(x),x},q=(v,D,z)=>{let U=v.material.map,N=()=>{let X=U.image;if(!X||!X.width)return;let et=X.width/X.height;et>D?(U.repeat.set(D/et,1),U.offset.set((1-D/et)/2,0)):(U.repeat.set(1,et/D),U.offset.set(0,z?1-et/D:(1-et/D)/2))};if(U.image&&U.image.width)N();else{let X=setInterval(()=>{U.image&&U.image.width&&(N(),clearInterval(X))},200)}},$=(v,D,z,U,N,X,et,H=P.ink,y=1.02,x=0)=>{let I=Math.cos(x)*.28;h(D-Math.sin(et)*I,z-Math.sin(x)*.28-X/2-.3,U-Math.cos(et)*I,N+.6,X+.6,.4,H,et,-x);let tt=L(g(v),D,z,U,N,X,et,y);return tt.rotation.x=-x,q(tt,N/X,!0),tt},k=(v,D,z,U,N,X,et,H={})=>{let y=Math.round(N*24),x=Math.round(X*24);return h(D-Math.sin(et)*.2,z-X/2-.15,U-Math.cos(et)*.2,N+.3,X+.3,.3,H.fr||P.ink,et),L(B(y,x,I=>{I.fillStyle=H.bg||P.ink,I.fillRect(0,0,y,x),I.fillStyle=H.fg||"#fff",I.textAlign="center",I.textBaseline="middle";let tt=H.v?[...v]:v.split(`
`),V=H.font||"DotGothic16",at=H.px||Math.min(x/(tt.length*1.25),H.v?y*.8:999);if(I.font=`${H.st||""} ${at}px '${V}'`,!H.v)for(;at>8&&Math.max(...tt.map(dt=>I.measureText(dt).width))>y*.9;)at--,I.font=`${H.st||""} ${at}px '${V}'`;tt.forEach((dt,j)=>I.fillText(dt,y/2,x/2+(j-(tt.length-1)/2)*at*1.16+1))}),D,z,U,N,X,et,H.k||1)},W=(v,D,z,U,N,X,et,H,y,x)=>{let I=document.createElement("canvas"),tt=I.getContext("2d",{willReadFrequently:!0});tt.font=D.replace("PX",z);let V=Math.ceil(tt.measureText(v).width)+8;I.width=V,I.height=z*1.6|0,tt.font=D.replace("PX",z),tt.textBaseline="alphabetic",tt.fillText(v,4,z*1.15);let at=tt.getImageData(0,0,V,I.height).data,dt=0;for(let j=0;j<I.height;j++)for(let st=0;st<V;)if(at[(j*V+st)*4+3]>110){let mt=st;for(;mt<V&&at[(j*V+mt)*4+3]>110;)mt++;let bt=mt-st;(x?m:h)(U+(st+bt/2-V/2)*et,N+(z*1.15-j)*et,X,bt*et,et,H,typeof y=="function"?y((st+bt/2)/V):y),st=mt,dt++}else st++;return V*et},it=["#789A48","#6F9142","#82A352"],ht=["#96714C","#8D6844","#9E7A55"],K=["#8B8E95","#81848C","#969aa1"],pt=(v,D)=>{let z=(H,y)=>{let x=Math.sin(H*127.1+y*311.7)*43758.5;return x-Math.floor(x)},U=Math.floor(v),N=Math.floor(D),X=v-U,et=D-N;return(z(U,N)*(1-X)+z(U+1,N)*X)*(1-et)+(z(U,N+1)*(1-X)+z(U+1,N+1)*X)*et},lt=(v,D)=>{let z=Math.abs(v);return D<-77||z<9.5||D<-22&&D>-44||v<0&&D<0&&D>-15||z<13&&D>-8&&D<2?0:Math.floor(pt(v*.13+9,D*.11+40)*2.9)},ft=[];for(let v=24;v>-298;v-=2){let D=v>-168?20+Math.sin(v*.13)*2.5+yn()*2:v>-238?23:v>-264?13+yn()*2:17+Math.sin(v*.3)*2+yn()*2,z=Xt(v-1),U=De(v-1),N=v>10?(24-v)*1.2+8:v<-284?(v+298)*1.2+4:99,X=Math.min(D,N),et=v<=-36&&v>-42||v<=-160&&v>-166;for(let H=-24;H<24;H+=2){let y=Math.abs(H+1);if(y>X)continue;let x=y<(v>-168?3.2:v>-238?6.2:4),I,tt=et?0:lt(H+1,v-1),V=0;v>-78?x?(I=Te(["#D9C9A3","#D2C199","#DFD0AD"]),r=Wt.sand):(I=Te(it),r=Wt.grass,V=1):v>-104?(I=v/2+H/2&1?"#3E68EE":"#2F5BEA",r=Wt.tile):v>-134?(I=Te(x?["#CDBF9F","#C6B796"]:["#B9AE98","#B0A58F"]),r=x?Wt.road:Wt.sand):v>-152?(I=x?"#BDB4A2":Te(["#8F969F","#878E98"]),r=Wt.road):v>-168?(I=x?"#CFC4AE":Te(["#A997C6","#A08DBE"]),r=Wt.tile):v>-238?(I=y<6.2?Te(["#3A3C46","#35373F","#40424D"]):Te(["#565966","#50535F"]),r=Wt.road):v>-264?(I=x?v/2&1?"#EFEBDF":"#DDD7C8":Te(["#4C6B8F","#55769B"]),r=Wt.tile):x?(I=Te(["#D8C59A","#D1BD90"]),r=Wt.sand):(I=Te(it),r=Wt.grass,V=1);let at=H+1+z,dt=v-1,j=U+tt;if(et){if(V=0,r=Wt.water,h(at,U-1.2,dt,2,1,2,"#2F86B8"),y>X-2){let bt=Math.sign(H+1);h(at+bt*1.2,U-24,dt,.5,23.8,1.9,"#4FA3CF")}j=U-1.2,r=Wt.sand,I="#C9B78C"}h(at,j-1,dt,2,1,2,I),r=Wt.dirt,h(at,j-3,dt,2,2,2,Te(ht)),r=Wt.stone;let st=X-y,mt=Math.max(1,Math.min(9,Math.round(st*.55+Ee(0,3))));if(h(at,j-3-mt,dt,2,mt,2,Te(K)),yn()<.35&&h(at,j-5-mt,dt,1,2,1,Te(K)),V){for(let bt=0;bt<3;bt++)yn()<.62&&ft.push([at+Ee(-.85,.85),j,dt+Ee(-.85,.85),Ee(.55,1.05)]);y>8&&yn()<.075&&yt(at,j,dt)}}et&&(r=Wt.plank,h(z,U,v-1,8.4,.25,1.9,"#B07A45"),[-4.2,4.2].forEach(H=>{h(H+z,U,v-1,.3,1.3,.3,"#7C5232"),h(H+z,U+1.1,v-1,.25,.25,2,"#7C5232")}))}function yt(v,D,z){r=0;for(let U=0;U<3;U++){let N=v+Ee(-.8,.8),X=z+Ee(-.8,.8);h(N,D,X,.07,.5,.07,"#4F8A34"),h(N,D+.46,X,.26,.2,.26,Te(["#D8402F","#F0C21A","#EE86C8","#F4F2EA"]))}}let Tt=[["#56813B","#628E45","#4C7534"],["#426B39","#4D7843","#3B6133"]],re=["#F0A3C4","#F6B7D2","#E890B6"],ut=(v,D,z=1,U)=>{let N=Math.round(v+Xt(D))+.5,X=De(D)+lt(v,D);D=Math.round(D)+.5;let et=U?re:Te([Tt[0],Tt[1],Tt[0],re]),H=Math.round(3+z*1.6);r=Wt.log,h(N,X,D,1,H,1,"#7A5234"),r=Wt.leaf;let y=z>1.25?3:2;for(let x=0;x<y+2;x++){let I=x==0||x<y?y:y+1-x;for(let tt=-I;tt<=I;tt++)for(let V=-I;V<=I;V++)!tt&&!V&&x<2||Math.abs(tt)==I&&Math.abs(V)==I&&(I<2||yn()<.75)||y==3&&Math.hypot(tt,V)>3.3||I>1&&Math.abs(tt)<I&&Math.abs(V)<I&&x>0&&x<y-1||h(N+tt,X+H-1+x-(y>2?1:0),D+V,1,1,1,Te(et))}},Rt=(v,D,z=1)=>{let U=Math.round(v+Xt(D))+.5,N=De(D)+lt(v,D);D=Math.round(D)+.5;let X=["#3F6B49","#375F40","#487552"];r=Wt.log,h(U,N,D,1,3,1,"#5E4029"),r=Wt.leaf;let et=Math.round(6*z);for(let H=0;H<et;H++){let y=H==et-1?0:Math.max(0,Math.round((et-H)*.42)-(H&1));for(let x=-y;x<=y;x++)for(let I=-y;I<=y;I++)Math.abs(x)+Math.abs(I)<=y+(y>1?1:0)&&(H>2||x||I)&&h(U+x,N+2+H,D+I,1,1,1,Te(X))}};[[-12,14],[13,12],[-16,6],[16,2],[-15,-2],[14.5,-8],[-16,-13],[14,-20],[-13,-31],[-14,-47],[14,-51],[-15,-60],[15,-64],[-13,-72],[13,-74],[-17,20],[8,19]].forEach(([v,D],z)=>z%3==2?Rt(v,D,1.25):ut(v,D,Ee(1,1.4))),[[-11,-52],[12,-57],[-11,-66],[17,-57],[-18,-54]].forEach(([v,D])=>Rt(v,D,1));let Pt=(v,D,z="#FFE9A8")=>{r=Wt.metal,d(v,0,D,.8,.4,.8,P.ink),d(v,.4,D,.26,3.5,.26,P.ink),d(v,3.8,D,.9,.18,.9,P.ink),M(v,3.95,D,.62,.7,.62,z),d(v,4.65,D,.9,.18,.9,P.ink),r=0};for(let v=14;v>-162;v-=13)v<-34&&v>-106||(Pt(-6.3,v),Pt(6.3,v-6));let zt=(v,D,z)=>{r=Wt.plank;for(let U=D;U>z;U-=1.6)d(v,0,U,.3,1.1,.3,"#fff"),d(v,.65,U-.8,.18,.22,1.6,"#fff")};zt(-7.6,-46,-76),zt(7.6,-46,-76),r=0;let gt=(v,D,z)=>{r=Wt.metal,d(v,0,D,1,1.1,1,z),d(v,.35,D,1.06,.2,1.06,P.ink)};[[-44,-6,-20,5],[46,-9,-62,6],[-48,2,-104,6],[50,-2,-140,5],[-46,4,-262,6],[44,8,-282,5]].forEach(([v,D,z,U])=>{for(let N=-U;N<=U;N+=2)for(let X=-U;X<=U;X+=2){let et=Math.hypot(N,X);if(et>U)continue;r=Wt.grass,h(v+N,D,z+X,2,1,2,Te(it));let H=(U-et)*1.1+1;r=et>U*.5?Wt.dirt:Wt.stone,h(v+N,D-H,z+X,2,H,2,Te(r==Wt.dirt?ht:K))}r=Wt.log,h(v,D+1,z,1,3,1,"#7A5234"),r=Wt.leaf,h(v,D+3,z,4,2,4,"#4F8A34"),h(v,D+5,z,2,1,2,"#5A9A3C")}),r=0;let kt=new Ge;i.add(kt);{let v=new Le(1,1,1),D=new Ue({color:"#fff",emissive:"#fff",emissiveIntensity:.18}),z=new ni(v,D,260),U=0;for(let N=0;N<44&&U<255;N++){let X=N%3?Ee(13,32):Ee(-24,-14),et=Ee(30,-320),H=Te([-1,1])*Ee(26,95);X>0&&H>0&&(H=-H-10);let y=Ee(1,2.4);[[0,0,0,7,1.6,4],[1,1.2,0,4.4,1.6,3],[-1.6,.8,.5,2.6,1.4,2.6],[3,.3,-.6,3,1.2,2.4]].forEach(x=>{a.compose(u.set(H+x[0]*y,X+x[1]*y,et+x[2]*y),o.identity(),f.set(x[3]*y,x[4]*y,x[5]*y)),z.setMatrixAt(U++,a)})}z.count=U,z.frustumCulled=!1,kt.add(z),kt.userData.mat=D}W("AI mania","italic 500 PXpx 'EB Garamond'",56,Xt(-18),8,-18,.135,.9,P.ink),[-9.4,9.4].forEach(v=>{r=Wt.brick,d(v,0,-18,1.5,9.2,1.5,"#F2EEE2"),r=0,d(v,9.2,-18,2,.5,2,P.ink),d(v,0,-18,2,.6,2,P.ink),[P.b,P.y,P.r,P.g,P.p].forEach((D,z)=>d(v,1.6+z*1.4,-18,1.56,.45,1.56,D))}),d(0,8.7,-18,19.4,.55,1,"#F6F3EA"),[P.b,P.y,P.r,P.g,P.p].forEach((v,D)=>d(-7.76+D*3.88,8.35,-18,3.88,.4,1.05,v));{let z=-9.6+Xt(-7),U=.5,N=(tt,V,at)=>[z+tt*Math.cos(U)+at*Math.sin(U),V,-7-tt*Math.sin(U)+at*Math.cos(U)],X=(tt,V,at,dt,j,st,mt)=>{let bt=N(tt,V,at);h(bt[0],bt[1],bt[2],dt,j,st,mt,U)};X(0,0,0,6.6,.7,5.2,"#CFC8B8"),X(0,.7,0,6.2,7.2,5,"#E7E2D5"),X(0,7.9,-.2,5.6,.35,4.4,"#DAD3C3"),X(0,3,2.45,5.2,4.2,.25,"#CFC8B8"),X(0,3.25,2.5,4.7,3.7,.25,P.ink),X(1.3,1.55,2.5,2.4,.28,.2,P.ink),[P.b,P.y,P.r,P.g,P.p].forEach((tt,V)=>X(-2.3+V*.22,1.4,2.52,.22,.5,.15,tt));let et=B(120,92,()=>{}),H=N(0,5.1,2.66),y=L(et,H[0],H[1],H[2],4.4,3.4,U,1.05),x=et.userData.x,I=0;C.push((tt,V,at)=>{at(-7,60)&&(I+=V,!(I<.25)&&(I=0,x.fillStyle="#fff",x.fillRect(0,0,120,92),x.fillStyle=P.ink,x.font="14px 'DotGothic16'",x.textAlign="center",x.fillText("hello, mania.",60,30),x.fillText("\u4ECA\u65E5\u306EAI\u306F",60,52),x.fillText("\u4F55\u3092\u3059\u308B\uFF1F",60,68),tt%1<.5&&x.fillRect(56,75,8,9),et.needsUpdate=!0))}),c.push([z,-7,4])}k("MANIA WORLD",Xt(-2)+9.8,3.2,-3,5.4,1.5,-.45,{bg:P.y,fg:P.ink}),d(8.3,0,-2.6,.3,2.6,.3,P.ink),d(11.2,0,-3.6,.3,2.6,.3,P.ink),gt(7,8,P.r),gt(8.2,8.6,P.y),gt(-7,9,P.b),r=0;{h(Xt(-31)+11.2,0,-32,.8,9.6,.8,P.ink),h(Xt(-31)-0+19.4,0,-31-2.6,.8,9.6,.8,P.ink);let D=B(320,200,(U,N,X)=>{U.fillStyle="#1D1D1F",U.fillRect(0,0,N,X),U.strokeStyle="#2c2c30";for(let H=0;H<N;H+=16)U.beginPath(),U.moveTo(H,0),U.lineTo(H,X),U.stroke();for(let H=0;H<X;H+=16)U.beginPath(),U.moveTo(0,H),U.lineTo(N,H),U.stroke();U.fillStyle="#fff",U.font="italic 50px 'EB Garamond'",U.fillText("Here\u2019s to",18,58),U.fillText("the manias.",18,104);let et=[P.b,P.y,P.r,P.g,P.p];for(let H=0;H<64;H++)U.fillStyle="#8a8a8a",H%2==0&&U.fillRect(H*5,150-H*.12,3,3),U.fillStyle=et[Math.min(4,H/13|0)],U.fillRect(H*5,Math.max(8,182-Math.pow(H/10,2.55)*1.35),5,4)}),z=Xt(-31)+15.2;h(z-.08,2.9,-31-1.95,10.9,7,.5,P.ink,-.2),L(D,z,6.4,-31-1.6,10.3,6.4,-.2,1.05);for(let U=0;U<3;U++)for(let N=0;N<4;N++)d(10+N*1.8,0,-22-U*2,1.2,.6,.7,Te([P.r,P.b,P.y]));c.push([z,-32,6])}let fe=[];ks.forEach((v,D)=>{let z=-46.5-D*3.05,U=D%2?1:-1,N=Xt(z)+U*5.9,X=-U*.62,et=new Ge;et.position.set(N,2.55,z),et.rotation.order="YXZ",et.rotation.y=X,et.rotation.x=-.24;let H=tt=>B(180,200,(V,at,dt)=>{V.fillStyle=tt?"#14151B":"#F8F4EA",V.fillRect(0,0,at,dt);let j=[P.b,P.y,P.r,P.g,P.p][D%5];if(V.fillStyle=j,V.fillRect(0,0,at,16),V.fillStyle=tt?"#7CCBEE":P.ink,V.font="20px 'DotGothic16'",V.fillText("No."+(D+1),12,46),V.fillStyle=tt?j:"#5A5A5A",V.fillText(v[0],at-12-V.measureText(v[0]).width,46),tt){V.fillStyle="#C3E88D",V.font="16px 'DotGothic16'";let st=v[2],mt=102;for(let bt=0;bt<st.length;bt+=8)V.fillText(st.slice(bt,bt+8),11,mt),mt+=22;V.fillStyle="#19C25F",V.fillText("\u25CF running",11,186)}else{V.fillStyle=P.ink;let st=44,mt=v[1].split(`
`);for(V.font=`italic 500 ${st}px 'EB Garamond'`;Math.max(...mt.map(bt=>V.measureText(bt).width))>at-22;)st--,V.font=`italic 500 ${st}px 'EB Garamond'`;V.strokeStyle=P.ink,V.lineWidth=.7,mt.forEach((bt,O)=>{V.fillText(bt,11,118+O*42),V.strokeText(bt,11,118+O*42)})}}),y=new de(new Le(3.8,4.2,.3),new Ue({color:P.ink}));y.castShadow=!0,et.add(y);let x=new de(new Fn(3.6,4),new Tn({map:H(0)}));x.position.z=.16;let I=new de(new Fn(3.6,4),new Tn({map:H(1)}));I.position.z=-.16,I.rotation.y=Math.PI,et.add(x,I),i.add(et),h(N,0,z,1.4,.45,1.4,P.ink),fe.push({g:et,z,ry:X,on:!1,t:0,x:N}),c.push([N,z,1.5])});let Nt={};{let D=Xt(-95)-9;r=Wt.metal;let z=new Ge;z.position.set(D-0,0,-95),i.add(z),h(D,0,-95,11,.6,9,P.ink),h(D,.6,-95,10,.4,8,"#fff"),h(D,1,-95,7.4,6,6,P.r),h(D,7,-95,8,.5,6.6,P.ink),[-3.7,3.7].forEach(H=>[-3,3].forEach(y=>h(D+H,7.5,-95+y,.35,6,.35,P.ink))),h(D,13.5,-95,8,.5,6.6,P.ink),h(D,14,-95,6.4,1,5.2,P.r),h(D,15,-95,2.2,1.2,2.2,P.y),h(D,7.5,-98,7.2,6,.15,"#CFE0FF"),h(D+1.9,1.7,-95+3.05,2.6,2.3,.3,P.ink),h(D+1.9,1.4,-95+3.6,3,.3,1.4,P.ink),k("AI MANIA \xA50",D-1.6,6.05,-95+3.2,3.3,.8,0,{bg:P.y,fg:P.ink}),k("\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",D,10.6+4,-95+3.6,6,1.1,0,{bg:P.ink,fg:P.y});let U=new Ge;U.position.set(D-1.6,3.7,-95+3.25);let N=new de(new Is(1.35,1.35,.4,8),new Ue({color:"#fff"}));N.rotation.x=Math.PI/2;let X=new de(new Le(.55,2.3,.5),new Ue({color:P.ink}));X.position.z=.4,U.add(N,X),i.add(U),Nt.knob=U;let et=H=>{let y=new or(.85,1),x=y.attributes.position.count,I=new Float32Array(x*3),tt=new Gt(H),V=new Gt("#fff");for(let at=0;at<x;at+=3){let j=(y.attributes.position.getY(at)+y.attributes.position.getY(at+1)+y.attributes.position.getY(at+2))/3>0?tt:V;for(let st=0;st<3;st++)I[(at+st)*3]=j.r,I[(at+st)*3+1]=j.g,I[(at+st)*3+2]=j.b}return y.setAttribute("color",new sn(I,3)),new de(y,new Ue({vertexColors:!0,flatShading:!0}))};Nt.balls=[];for(let H=0;H<34;H++){let y=et([P.b,P.y,P.r,P.g,P.p,P.sky][H%6]);y.position.set(D+Ee(-2.8,2.8),8.4+Math.floor(H/9)*1.25+Ee(0,.3),-95+Ee(-2,2.2)),y.rotation.set(Ee(0,6),Ee(0,6),0),y.userData.p=y.position.clone(),y.castShadow=!0,i.add(y),Nt.balls.push(y)}Nt.drop=et(P.y),Nt.drop.visible=!1,i.add(Nt.drop),Nt.pos=new Y(D,0,-95),Nt.cg=et,c.push([D,-95,5.6]),[[15,-82],[16.5,-90],[15.5,-98],[-17,-81]].forEach(([H,y],x)=>{let I=H+Xt(y);h(I,0,y,3.4,.5,3.4,P.ink),h(I,.5,y,2.8,3,2.8,[P.y,P.p,P.g,P.sky][x]),h(I,3.5,y,3.2,.3,3.2,P.ink),h(I,3.8,y,2.6,2.4,2.6,"#CFE0FF"),h(I,6.2,y,3.2,.4,3.2,P.ink),k("\u30AC\u30C1\u30E3",I,1.9,y+1.6,2.2,.9,0,{bg:P.ink,fg:"#fff"})});for(let H=0;H<10;H++)M(-10.6,.02,-79-H*2.5,.5,.1,.5,P.y),M(10.6,.02,-79-H*2.5,.5,.1,.5,P.y)}let ie=(v,D,z,U,N,X=0,et="#FFE3A0")=>m(v,D,z,U,N,.12,et,X);Cr.forEach((v,D)=>{r=Wt.metal;let z=[-114,-121,-128][D],U=[-1,1,-1][D],N=U*13,X=N+Xt(z),et=U*-0,H={0:"#2448BD",1:"#E0B400",2:"#D63A2B"}[D];h(X,0,z,10.4,.5,7.4,P.ink),r=Wt.brick,h(X,.5,z,9.6,6,6.6,"#F2EEE2"),r=Wt.metal,h(X,.5,z,9.7,.6,6.7,v.c);for(let x=0;x<4;x++)h(X-3.6+x*2.4,6.5,z,2.4,1,6.6,H),h(X-3+x*2.4,7.5,z,1.2,.8,6.6,v.c);[-3.2,-1.1].forEach(x=>ie(X+x*1+(U<0?-.4:.4),2.6,z+3.36,1.5,1.7)),[-1.8,.6].forEach(x=>ie(X-U*4.86,2.6,z+x,1.5,1.7,Math.PI/2)),h(X+U*3.2,6.5,z-1.6,1.5,6.4,1.5,v.c),h(X+U*3.2,11.4,z-1.6,1.6,.7,1.6,"#fff"),h(X+U*3.2,12.9,z-1.6,1.8,.4,1.8,P.ink),k(v.ja,X-U*1,5.35,z+3.6,4.6,1.9,0,{bg:v.c,fg:D==1?P.ink:"#fff",font:"Shippori Mincho",st:"700"}),k(v.en,X-U*1,9.6,z+.4,5.2,1.5,0,{bg:P.ink,fg:"#fff",font:"EB Garamond",st:"italic"}),h(X-U*1,7.6,z+.2,.3,1.4,.3,P.ink);let y=X-U*7.2;h(y,0,z,1.8,.8,6.4,P.ink),h(y,.8,z,1.5,.12,6.4,"#5a5a62");for(let x=0;x<3;x++){let I=new de(Tu,new Ue({color:[v.c,"#fff",P.ink][x]}));I.scale.setScalar(0),I.castShadow=!0,i.add(I),C.push((tt,V,at)=>{if(!at(z,60))return;let dt=(tt*.9+x*2.1)%6.3;I.position.set(y,1.4,z-3.1+dt),I.scale.setScalar(dt<.4?dt/.4*.9:dt>5.9?(6.3-dt)/.4*.9:.9)})}ye(X+U*3.2,13.4,z-1.6),c.push([X,z,6])});function ye(v,D,z){let U=[];for(let N=0;N<5;N++){let X=new de(Tu,new Ue({color:"#fff",emissive:"#fff",emissiveIntensity:.15}));X.visible=!1,i.add(X),U.push(X)}C.push((N,X,et)=>{let H=et(z,75);U.forEach((y,x)=>{if(y.visible=H,!H)return;let I=(N*.22+x/5)%1;y.position.set(v+Math.sin(I*5+x)*.7+I*2,D+I*6,z),y.scale.setScalar(.5+I*2*(1-I*.55)),y.rotation.y=I*3})})}k("CREATE \u25B6 AUTOMATE \u25B6 GROW",Xt(-106),8.4,-106.5,12,1.2,0,{bg:P.ink,fg:P.y}),d(-7,0,-106.6,.6,9.4,.6,P.ink),d(7,0,-106.6,.6,9.4,.6,P.ink),d(0,9,-106.6,14.6,.4,.6,P.ink),r=Wt.metal;{let D=Xt(-144)+12.6;h(D,0,-144,9,.5,7,P.ink),h(D,.5,-144,8.2,7.4,6.2,"#23242C"),h(D,7.9,-144,8.8,.5,6.8,P.ink),h(D,8.4,-144,3,1.4,3,"#3a3c48"),h(D,9.8,-144,.3,4.6,.3,P.ink),m(D,14.2,-144,.8,.8,.8,P.r),[1.4,2.6].forEach((H,y)=>h(D,10.6+y*1.4,-144,H==1.4?3:2,.2,.2,P.ink));let z=B(210,150,()=>{});L(z,D-.4,4.7,-144+3.2,6.6,4.7,-0,1.15);let U=z.userData.x,N=0,X=1;C.push((H,y,x)=>{X+=y,!(!x(-144,60)||X<.9)&&(X=0,N=(N+1)%(Rr.length+3),U.fillStyle="#0A0C11",U.fillRect(0,0,210,150),U.fillStyle="#E7E2D5",U.fillRect(0,0,210,16),U.fillStyle=P.ink,U.font="13px 'DotGothic16'",U.textAlign="left",U.fillText("mania_daily.log",8,13),Rr.slice(Math.max(0,N-7),N).forEach((I,tt)=>{let V=34+tt*16;U.fillStyle="#7CCBEE",U.fillText(I[0],6,V),U.fillStyle="#fff",U.fillText(I[1].slice(0,11),44,V),U.fillStyle=I[2]=="\u8981\u78BA\u8A8D"?P.y:P.g,U.fillText(I[2],166,V)}),z.needsUpdate=!0)});for(let H=0;H<3;H++)for(let y=0;y<5;y++)m(D-4.2,1.4+y*1.2,-146+H*2,.14,.5,.9,Te([P.g,P.sky,P.y,P.p]));k("\u25CF running",D-.4,8.6,-141,4,1,0,{bg:P.g,fg:"#fff"}),c.push([D,-144,5.6]);let et=Xt(-144)-13;for(let H=0;H<4;H++){h(et+Ee(-1,1),0,-139-H*3.4,3,3.6+H%2,2.2,"#2C2E38");for(let y=0;y<5;y++)for(let x=0;x<3;x++)m(et-.9+x*.9,.7+y*.65,-139-H*3.4+1.14,.5,.24,.1,Te([P.g,P.sky,P.y,P.r]))}c.push([et,-144,4.4])}r=Wt.tile;{let D=Xt(-157.5)-13;h(D,0,-157.5,11,.35,8,"#fff"),h(D,.35,-157.5,10.6,.1,7.6,P.b),h(D,.4,-157.5-3.6,10.6,7,.5,"#F6F3EA"),h(D-5.1,.4,-157.5,.5,7,7.6,"#F6F3EA"),h(D,7.4,-157.5,10.8,.9,7.8,P.b),h(D+5,.4,-157.5+3.4,.6,7,.6,P.ink),$("booth-3d.jpg",D+.6,4.1,-157.5-3.2,7.2,4.4,0,P.ink),k("Booth, in 3D.",D,7.86,-157.5+4.05,7,.86,0,{bg:P.b,fg:"#fff",font:"EB Garamond",st:"italic",fr:P.b}),h(D+2,.4,-157.5+1.6,3,1.6,1.2,"#fff"),h(D+2,2,-157.5+1.6,3.2,.2,1.4,P.ink),h(D-2.4,.4,-157.5+1.2,1.2,1,1.2,P.y),[-3,0,3].forEach(z=>m(D+z,7.2,-157.5+3.4,.7,.25,.7,"#fff")),c.push([D,-157.5,6.2])}r=0;let Kt=["#4B4A72","#3F4B74","#54456F","#46506F","#5A4668","#40546C","#4E4C7C"],Re=(v,D,z,U,N,X,et)=>{r=yn()<.6?Wt.brick:Wt.metal,h(v,0,D,z,U,N,X),r=0,h(v,0,D,z+.4,.6,N+.4,P.ink),h(v,U,D,z+.3,.5,N+.3,P.ink);let y=Math.floor((z-1)/1.5),x=Math.floor((N-1)/1.5),I=Math.floor((U-4)/2),tt=["#FFDDA0","#FFD27A","#FFE3B4","#FFDDA0","#9FDDF5"];for(let at=0;at<I;at++){for(let dt=0;dt<y;dt++)yn()<.45&&m(v-(y-1)*.75+dt*1.5,4+at*2,D+N/2+.03,.85,1,.1,Te(tt));for(let dt=0;dt<x;dt++)yn()<.45&&m(v-et*(z/2+.03),4+at*2,D-(x-1)*.75+dt*1.5,.1,1,.85,Te(tt))}let V=yn();V<.35?(h(v+1,U+.5,D,2,1.4,2,"#6B5A3A"),h(v+1,U+1.9,D,2.3,.3,2.3,P.ink)):V<.7?(h(v-1,U+.5,D,.25,4,.25,P.ink),m(v-1,U+4.4,D,.4,.4,.4,P.r)):h(v,U+.5,D-1,2.4,1,1.6,"#5b5f70"),c.push([v,D,Math.max(z,N)/2+.3,1])};for(let v=0;v<8;v++)[-1,1].forEach(D=>{let z=-173-v*8.4-(D>0?3:0),U=Ee(7,8.6),N=Ee(8,12.5),X=Xt(z)+D*(8.2+U/2);Re(X,z,U,N,7.4,Kt[(v*2+(D>0?1:0))%Kt.length],D),Re(Xt(z)+D*(20+Ee(0,3)),z-3,Ee(6,9),Ee(13,24),7,Kt[(v*3+2)%Kt.length],D)});let se=v=>qn.find(D=>D.id===v),Fe=[],ee=(v,D,z,U,N,X,et,H=.42)=>{let y=se(v),x=Xt(z)+D*(6.9+N/2*.55),I=y.i?$(y.i,x,U,z,N,X,-D*H,et,1.02,.38):null;return h(x+D*N*.42,U-X/2-.2,z-.9,.5,X*.5,.5,P.ink),Fe.push({id:v,x,y:U,z,m:I,h:X}),x};ee("omron",-1,-171,8.2,8.6,5.2,"#fff"),ee("grani",1,-175.5,8.8,8.6,5.2,P.p),ee("odjaseiki",-1,-184,9.8,8,6,P.sky),ee("ecolead",1,-189,8,7.6,5,P.g),ee("jci",-1,-196.5,8.4,7.6,5.6,P.y);{let D=ee("grani-ig",1,-202.5,8.6,7,7,P.p),z=B(180,180,X=>{X.fillStyle="#FFF4C9",X.fillRect(0,0,180,180);let et=[P.y,P.p,P.sky,P.g,P.r,P.b,"#fff",P.y,P.g];for(let H=0;H<9;H++)X.fillStyle=P.ink,X.fillRect(17+H%3*50,14+(H/3|0)*50,46,46),X.fillStyle=et[H],X.fillRect(20+H%3*50,17+(H/3|0)*50,40,40);X.fillStyle=P.ink,X.font="17px 'DotGothic16'",X.fillText("AUTO POST \u25CF",38,173)});h(D-0+Math.sin(.42)*.28,8.6-3.8,-202.5-.28,7.6,7.6,.4,P.p,-.42,-.38);let U=L(z,D,8.6,-202.5,7,7,-.42,1.02);U.rotation.x=-.38;let N=Fe.find(X=>X.id==="grani-ig");N.y=8.6,N.m=U}ee("secret",-1,-209,8.6,7,5,"#888"),ee("hayate",1,-215.5,9.4,8,5.4,P.b),ee("sanpai",-1,-221.5,8.4,7.4,5.4,P.r);let Ne=(v,D,z,U)=>{let N=se(v),X=D+Xt(z),et=Math.sign(D),H=-et*.5;h(X,0,z,2,1.5,1.9,U,H),h(X,1.5,z,2,.25,2.1,P.ink,H),h(X-Math.sin(H)*.4,1.75,z-Math.cos(H)*.4,2,2.4,1.1,U,H);let y=$(N.i,X+Math.sin(H)*.2,3,z+Math.cos(H)*.2,1.6,1.3,H,P.ink,1.25);m(X-Math.sin(H)*.3,4.1,z-Math.cos(H)*.3,2.1,.6,1.3,P.y,H),Fe.push({id:v,x:X,y:2.6,z,m:y,h:3,small:1}),c.push([X,z,1.4])};Ne("jump",-5.2,-178.5,P.r),Ne("puzzle",5.2,-182,P.b),Ne("race",-5.2,-190.5,P.g),Ne("app",5.2,-195.5,P.p),Ne("movie",-5.2,-203,P.y),["salon","ramen","english","recruit","kicks","fes"].forEach((v,D)=>{let z=-207-D*5,U=D%2?-1:1,N=Xt(z)+U*5.4,X=-U*.7;h(N,0,z,.3,1.2,.3,P.ink,X);let et=$(se(v).i,N,2.8,z,2.9,3.6,X,"#fff",1.1,.42);Fe.push({id:v,x:N,y:2.8,z,m:et,h:3.4,small:1}),c.push([N,z,1.3])}),[["\u3064\u304F\u308B",-1,-179.5,15,"#1FA9E0"],["\u30B2\u30FC\u30E0",-1,-190.5,16,"#E23FA0"],["\u307E\u308F\u3059",1,-195.5,16,"#E3A900"],["\u305D\u3060\u3066\u308B",1,-209,15,"#E23FA0"],["LP",-1,-215.5,13,"#1FA9E0"],["AI",-1,-228,14,"#E3A900"]].forEach(([v,D,z,U,N])=>{let X=[...v].length,et=X*1.25+.5;k(v,Xt(z)+D*7.9,U*.78-et/2,z,1.35,et,0,{v:1,bg:N,fg:"#fff",k:1.7,fr:"#fff"})});for(let v=-171;v>-236;v-=8){let D=Xt(v);if([-1,1].forEach(z=>m(D+z*6.35,.02,v,.16,.08,6,z>0?P.p:P.sky)),Math.round(v+171)%24==0)for(let z=0;z<=16;z++){let U=z/16;m(D-7+U*14,10.8-Math.sin(U*Math.PI)*1.7,v-4,.32,.4,.32,["#FFD9A0","#FFD9A0","#FFE9C8"][z%3])}for(let z=0;z<2;z++)h(D,0,v-2-z*3,.3,.03,1.6,"#F6F3EA")}for(let v=0;v<6;v++)h(Xt(-169.5)-5+v*2,0,-169.5,1.1,.04,3,"#F6F3EA");{let D=Xt(-168.5);[-7.4,7.4].forEach(z=>{h(D+z,0,-168.5,1.1,11,1.1,P.ink),m(D+z,1,-168.5+.6,.4,9,.1,P.p)}),h(D,11,-168.5,16.4,3.4,1.2,P.ink),W("All works.","italic 500 PXpx 'EB Garamond'",40,D,11,-168.5+.7,.081,.3,"#FFF1C4",1);for(let z=0;z<20;z++)m(D-7.8+z*.82,14.15,-168.5+.6,.3,.3,.2,z&1?P.y:P.r),m(D-7.8+z*.82,11.05,-168.5+.6,.3,.3,.2,z&1?P.r:P.y)}for(let v=0;v<12;v++){let D=Te([P.y,P.p,P.sky,P.r]),z=new Ge,U=new de(new Le(1.1,.6,2.6),new Ue({color:D,emissive:D,emissiveIntensity:.35})),N=new de(new Le(.9,.2,.2),new Tn({color:new Gt(3,.5,.4)}));N.position.z=1.35;let X=new de(new Le(.9,.2,.2),new Tn({color:new Gt(2.4,2.3,1.8)}));X.position.z=-1.35,z.add(U,N,X),i.add(z);let et=yn()*70,H=Ee(5,11),y=v&1?1:-1,x=Ee(15,26),I=Ee(-5,5)+(v%3-1)*9;C.push(tt=>{let V=(tt*H+et)%90,at=y>0?-160-V:-250+V;z.position.set(Xt(at)+I,x+Math.sin(tt+v)*.4,at),z.rotation.y=y>0?0:Math.PI})}["\u96A0\u3055\u306A\u3044\u3002","\u5171\u6709\u3059\u308B\u3002","\u4F38\u3070\u3059\u3002"].forEach((v,D)=>{let z=[-243,-250.5,-258][D],U=[-1,1,-1][D],N=Xt(z)+U*7.6,X=De(z);r=Wt.stone,h(N,X-3,z,5.4,3.4,2.2,"#F6F3EA"),h(N,X+.4,z,5,.3,1.8,P.ink);let et=[P.b,P.y,P.r][D];h(N,X+.7,z-.1,.4,1,.4,P.ink),k(v,N,X+3.2,z+.2,5.6,2.6,-U*.3,{bg:"#fff",fg:P.ink,font:"Shippori Mincho",st:"700"}),h(N,X+4.65,z,5.7,.4,.6,et,-U*.3),c.push([N,z,2.6])});{let v=1,D=-8,z=[P.b,P.y,P.r,P.g,P.p];for(let U=0;U<70;U++){let N=-238-U*.42,X=U/70;v=De(N)+1.2+Math.pow(X,5)*46+X*2,m(Xt(N)+11+X*2.5,v,N,.8,.8+Math.pow(X,4)*4,.5,z[Math.min(4,U/14|0)])}}{let D=Xt(-279),z=De(-279);r=Wt.tile;for(let N=0;N<3;N++)h(D,z+N*.4,-279,12-N*2,.4,10-N*2,N&1?"#E7E2D5":"#F6F3EA");r=Wt.metal;let U=z+1.2;[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(N=>h(D+N[0],U,-279+N[1],.5,6,.5,P.r)),h(D,U,-279,4,.4,4,P.r),h(D,U+6,-279,4.4,1.1,4.4,P.r),h(D,U+7.1,-279,3.4,.6,3.4,P.r),h(D,U+7.7,-279,1.2,.5,1.2,P.y),h(D,U+.4,-279-1.6,3,5.6,.15,"#CFE0FF"),[-1.85,1.85].forEach(N=>[1.6,3.2,4.8].forEach(X=>h(D+N,U+X,-279,.2,.2,3.2,P.r))),k("TALK ABOUT AI",D,U+6.55,-279+2.35,3.8,.8,0,{bg:"#fff",fg:P.ink,fr:P.r}),h(D,U+.4,-279-.9,1.1,2.4,.9,P.ink),h(D,U+2.8,-279-.7,1.3,.5,1,P.y),m(D,U+5.7,-279,2.4,.3,2.4,"#FFF1C4"),[-5.4,5.4].forEach(N=>[3.6,-3.6].forEach(X=>{r=Wt.metal,h(D+N,z+.4,-279+X,.8,1,.8,P.ink),m(D+N,z+1.4,-279+X,.6,.8,.6,"#FFD98A")})),c.push([D,-279,3]),ut(-9,-272,1.3,["#FF9EC4","#FFB3D2"]),ut(9.5,-275,1.4,["#FF9EC4","#FFB3D2"]),ut(-11,-284,1.5,["#FF9EC4","#FFC4DC"]),ut(10.5,-286,1.2,["#FF9EC4","#FFB3D2"]),r=0,W("Stay hungry,","italic 500 PXpx 'EB Garamond'",60,D,z+14.4,-293,.0625,.6,P.ink),W("Stay mania.","italic 500 PXpx 'EB Garamond'",60,D,z+10.9,-293,.0625,.6,P.ink)}{let v=new Is(.46,.46,.16,8);v.rotateX(Math.PI/2);let D=new Ue({color:P.y,emissive:"#FFB000",emissiveIntensity:.55,flatShading:!0}),z=[],U=(N,X,et)=>{for(let H=0;H<X;H++){let y=N-H*2;z.push([et(H)+Xt(y),1.2,y])}};U(-6,3,()=>0),U(-20,5,N=>Math.sin(N)*2),U(-37,4,()=>0),U(-50,6,N=>(N&1?1:-1)*1.6),U(-66,4,()=>0),U(-82,3,N=>(N-1)*4),U(-108,6,N=>Math.sin(N*1.2)*3),U(-136,5,()=>0),U(-160,3,()=>0),U(-174,6,N=>Math.sin(N)*2.4),U(-192,6,()=>0),U(-210,8,N=>Math.sin(N*.9)*2.6),U(-242,8,()=>0),z.forEach((N,X)=>{N[1]+=De(N[2])+(X%7==3?1.7:0);let et=new de(v,D);et.position.set(...N),et.castShadow=!0,i.add(et),E.push(et)})}let ge={night:{value:0},time:{value:0},cut:{value:new $t(1e4,0)}},ze=bu(ge),Xe=new Tn;Xe.onBeforeCompile=v=>{v.uniforms.uN=ge.night,v.uniforms.uT=ge.time,v.uniforms.uC=ge.cut,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);`+yc.replace("hz_=instanceMatrix[3].z","hz_=instanceMatrix[3].z+3.")),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN,uT;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
float fl=vR>.93?step(.35,fract(uT*.7+vR*9.)):1.;diffuseColor.rgb*=mix(.92,1.35+vR*.75,uN)*mix(1.,mix(.25,1.,fl),uN);`)};let qe=new Go(i,[ze,Xe]);qe.load(s);{let v=document.createElement("canvas");v.width=v.height=32;let D=v.getContext("2d");for(let I=0;I<15;I++){let tt=2+I*2,V=10+I*7%19;D.fillStyle=["#86AE55","#9CC168","#769D4A","#B0CF7C"][I%4];for(let at=0;at<V;at++)D.fillRect(tt+Math.round(Math.sin(I*2.1)*at*at*.012),31-at,at>V*.6?1:2,1)}let z=new Ci(v);z.colorSpace=Ke,z.magFilter=me;let U=new Fn(1,1).translate(0,.5,0),N=U.clone().rotateY(Math.PI/2),X=_c([U,N]),et=X.attributes.normal;for(let I=0;I<et.count;I++)et.setXYZ(I,0,1,0);let H=new Ue({map:z,alphaTest:.5,side:Un});H.onBeforeCompile=I=>{I.uniforms.uT=ge.time,I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 q_=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(uT*1.7+q_.x*.6+q_.z*.4),cos(uT*1.3+q_.x*.5))*.10*position.y;}`)};let y=new ni(X,H,ft.length);ft.forEach((I,tt)=>{a.compose(u.set(I[0],I[1],I[2]),o.setFromEuler(l.set(0,tt*1.3,0)),f.set(I[3],I[3]*.8,I[3])),y.setMatrixAt(tt,a)}),y.frustumCulled=!1,i.add(y);let x=new ce().makeScale(0,0,0);qe.mow=(I,tt,V)=>{let at=0;ft.forEach((dt,j)=>{dt[3]&&Math.abs(dt[0]-I)<.55&&Math.abs(dt[2]-V)<.55&&Math.abs(dt[1]-tt)<.9&&(dt[3]=0,y.setMatrixAt(j,x),at++)}),at&&(y.instanceMatrix.needsUpdate=!0)}}return{pins:p,solids:c,boards:w,anim:C,coins:E,cards:fe,gacha:Nt,spots:Fe,clouds:kt,shade:ge,yard:qe,count:s.length}}function Sc(i){let t=[],e=(m,d,M,p,c,w,C)=>{let E=new Le(p,c,w);E.translate(m,d+c/2,M);let R=E.attributes.position.count,T=new Float32Array(R*3),g=new Gt(C);for(let A=0;A<R;A++)T[A*3]=g.r,T[A*3+1]=g.g,T[A*3+2]=g.b;E.setAttribute("color",new sn(T,3)),E.deleteAttribute("uv"),t.push(E)},n=i.c,s="#1D1D1F",r=i.a||"#FF4B3A",a=.34;e(0,a,0,1.5,.98,1.1,n),e(0,a+.12,0,1.72,.74,1,n),e(0,a+.12,0,1.4,.74,1.26,n),e(0,a+.92,0,1.3,.14,.96,i.cap||s),i.pants&&e(0,a-.02,0,1.52,.3,1.12,i.pants);let o=.64;i.gl?([-.33,.33].forEach(m=>{e(m,a+.42,o,.46,.4,.06,s),e(m,a+.49,o+.03,.3,.26,.06,"#fff"),e(m+.02,a+.55,o+.06,.12,.14,.05,s)}),e(0,a+.58,o,.24,.08,.06,s),e(0,a+.24,o,.34,.09,.05,s)):([-.3,.3].forEach(m=>e(m,a+.44,o,.18,.34,.06,s)),e(0,a+.26,o,.34,.1,.06,s)),i.t==="cat"?[-.5,.5].forEach(m=>{e(m,a+.98,0,.34,.36,.3,s),e(m,a+1,.1,.18,.22,.14,"#FF8DEA")}):i.t==="horn"?[-.45,.45].forEach(m=>e(m,a+.98,0,.18,.44,.18,r)):(e(0,a+1.04,0,.14,.26,.14,s),e(0,a+1.28,0,.34,.24,.34,r));let l=new de(_c(t),new Ue({vertexColors:!0}));l.castShadow=!0;let u=new Ge,f=new Ge;f.add(l),u.add(f);let _=[];[-.38,.38].forEach(m=>{let d=new de(new Le(.42,.34,.66),new Ue({color:s}));d.position.set(m,.17,.06),d.castShadow=!0,u.add(d),_.push(d)});let h=[];return[-.98,.98].forEach(m=>{let d=new de(new Le(.24,.42,.3),new Ue({color:n}));d.position.set(m,.78,0),d.castShadow=!0,f.add(d),h.push(d)}),u.userData={body:f,ft:_,ar:h},u}function bc(i,t,e){let n=i.userData,s=Math.min(1,e),r=Math.sin(t*13);n.ft[0].position.set(-.38,.17+Math.max(0,r)*.22*s,.06+r*.3*s),n.ft[1].position.set(.38,.17+Math.max(0,-r)*.22*s,.06-r*.3*s),n.body.position.y=Math.abs(r)*.1*s+(1-s)*Math.sin(t*3)*.03,n.ar[0].rotation.x=-r*.9*s,n.ar[1].rotation.x=r*.9*s,n.body.rotation.z=r*.05*s}var x0="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Au="float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",_0=`precision highp float;varying vec2 vUv;
uniform sampler2D tC,tD,tG;uniform mat4 iPV,PV;uniform vec3 cam,top,mid,bot,sunDir,sunCol,hero;uniform vec2 res;uniform float nr,fr,fogD,night,sunset,wet,time,codeR,codeOn,ink,th,gain;
${Au}
float D(vec2 u){return texture2D(tD,u).x;}
float iz(float d){return (fr-d*(fr-nr))/(nr*fr);}
vec3 W(vec2 u,float d){vec4 p=iPV*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
float bayer(vec2 p){vec2 a=mod(floor(p),4.);float x=a.x,y=a.y;float m=mod(x+y*2.,4.)*4.+mod(x*3.+y,4.);return (m+.5)/16.;}
vec3 sky(vec3 r){float y=r.y;
 vec3 c=mix(bot,mid,smoothstep(-.02,.20,y));c=mix(c,top,smoothstep(.14,.62,y));c=mix(c,bot*.92,smoothstep(0.,-.5,y));
 float s=dot(normalize(r),sunDir);float R=mix(.9965,.984,sunset);
 float disk=step(R,s);if(sunset>.1){float yy=(r.y-sunDir.y)*60.;disk*=step(.0,sin(yy*3.)+.55+yy*.32*1.);}
 c=mix(c,mix(vec3(1.,.97,.8)*1.5,mix(vec3(1.,.25,.45),vec3(1.,.85,.25),smoothstep(-.1,.18,r.y-sunDir.y+.02))*1.5,sunset),disk*(1.-night));
 c+=sunCol*pow(max(s,0.),18.)*.35*(1.-night*.8);
 vec3 md=normalize(vec3(-.34,.30,-.9));float m=dot(normalize(r),md);
 if(night>.05&&r.y>0.){vec2 g=floor(vec2(atan(r.x,-r.z)*90.,r.y*110.));float st=h2(g);float tw=.6+.4*sin(time*2.+st*90.);c+=step(.988,st)*tw*night*vec3(.9,.9,1.)*smoothstep(.02,.2,r.y);
  if(m>.9915){vec2 q=floor((r.xy/length(r)-md.xy)*90.);c=mix(c,vec3(1.,.93,.72)*(1.25-.22*step(.72,h2(floor(q/2.)))),night);}
  c+=vec3(.35,.3,.5)*pow(max(m,0.),60.)*.5*night;}
 return c;}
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
 if(bg){o=sk;}else{o=col;
  if(wet>.01&&n.y>.8&&wp.y<.25&&wp.y>-2.){float w=wet*step(wp.z,-165.)*step(-238.,wp.z);if(wp.y<-.3)w=.75;
   if(w>.01){vec3 rr=reflect(rd,normalize(vec3((h2(floor(wp.xz*3.))-.5)*.010,1.,(h2(floor(wp.xz*3.)+9.)-.5)*.010)));vec3 rc=sky(rr)*.6;float st=.35;vec3 p=wp+vec3(0.,.05,0.);
    for(int i=0;i<18;i++){p+=rr*st;st*=1.22;vec4 q=PV*vec4(p,1.);if(q.w<=0.)break;vec3 qq=q.xyz/q.w*.5+.5;if(qq.x<0.||qq.x>1.||qq.y<0.||qq.y>1.)break;float dd=D(qq.xy);if(qq.z>dd&&dd<.9999){float za=1./iz(qq.z),zb=1./iz(dd);if(za-zb<st*2.2){rc=texture2D(tC,qq.xy).rgb;break;}}}
    float fr_=mix(.25,.85,pow(1.-max(dot(-rd,n),0.),2.));float pud=mix(.55,1.,step(.45,h2(floor(wp.xz/2.5))));o=mix(o,rc*vec3(.95,.95,1.05),w*fr_*pud);}}
  if(texture2D(tC,vUv).a<.75){vec2 q=wp.xz;vec2 wv=vec2(sin(q.x*1.9+time*1.6)+sin(q.y*2.7-time*1.2+q.x),cos(q.y*2.1+time*1.4)+sin(q.x*3.1+q.y*1.3-time*1.9))*.022;
   if(n.y>.5){vec3 nn=normalize(vec3(wv.x,1.,wv.y)),rr=reflect(rd,nn);vec3 rc=sky(rr);float st=.3;vec3 p=wp+vec3(0.,.06,0.);for(int i=0;i<18;i++){p+=rr*st;st*=1.24;vec4 z_=PV*vec4(p,1.);if(z_.w<=0.)break;vec3 qq=z_.xyz/z_.w*.5+.5;if(qq.x<0.||qq.x>1.||qq.y<0.||qq.y>1.)break;float dd=D(qq.xy);if(qq.z>dd&&dd<.9999){float za=1./iz(qq.z),zb=1./iz(dd);if(za-zb<st*2.4){rc=texture2D(tC,qq.xy).rgb;break;}}}
    float fz=.10+.75*pow(1.-max(dot(-rd,nn),0.),3.);o=mix(col*vec3(.75,.95,1.05),rc,clamp(fz,0.,.9));o+=sunCol*pow(max(dot(rr,sunDir),0.),160.)*1.5;}
   else{float a_=sin((wp.x+wp.z)*5.)*.5+sin((wp.x-wp.z)*11.+1.)*.5;float y_=fract(wp.y*.35+time*1.3+a_*.3);o=mix(o,vec3(.85,.95,1.)*(.35+.65*max(o.b,.4)),.25+.35*smoothstep(.5,1.,y_));}
  }else if(dist<120.){
   float ao=0.;float rp=clamp(1.5/dist*res.y*.9,3.,90.);float r0=bayer(gl_FragCoord.xy)*6.283;for(int i=0;i<12;i++){float fi=(float(i)+.5)/12.;float an=r0+fi*14.;vec2 uo=vec2(cos(an),sin(an))*rp*sqrt(fi)/res;float dd=D(vUv+uo);if(dd>=.9999)continue;vec3 v_=W(vUv+uo,dd)-wp;float l_=length(v_);ao+=max(0.,dot(n,v_)/(l_+.02)-.12)*smoothstep(2.6,.4,l_);}
   float lm_=max(col.r,max(col.g,col.b));o*=mix(1.,clamp(1.-ao/12.*2.3,0.,1.),.9*(1.-smoothstep(1.,1.4,lm_)));}
  vec3 inkc=mix(vec3(.012,.011,.013),o*.22,.45);
  o=mix(o,inkc,sil*fade*ink*(1.-smoothstep(1.2,2.2,max(o.r,max(o.g,o.b)))));o*=1.+cv*fade*.10;o*=1.-cc*fade*.12;
  float f=1.-exp(-pow(dist*fogD,1.6));float lum=max(o.r,max(o.g,o.b));f*=1.-.55*smoothstep(1.,2.,lum);vec3 fc=sky(normalize(vec3(rd.x,max(rd.y*.4,.02),rd.z)));o=mix(o,fc,f);}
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
 gl_FragColor=vec4(o,1.);}`,v0="precision highp float;varying vec2 vUv;uniform sampler2D t;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float f=float(i);float g=exp(-f*f/11.);vec3 c=texture2D(t,vUv+dir*f).rgb;if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.9,m);}s+=min(c,vec3(6.))*g;w+=g;}gl_FragColor=vec4(s/w,1.);}",y0=`precision highp float;varying vec2 vUv;uniform sampler2D tS,tB,tL,tD;uniform vec2 res,out_;uniform float nr,fr,focus,time,bloom,dofK,codeOn,flash,soft,css;${Au}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));}
float lu(vec3 c){return dot(min(c,vec3(1.)),vec3(.3,.6,.1));}
void main(){vec2 p=vUv*res,e=1./res;vec3 c=texture2D(tS,vUv).rgb;
 float a1=lu(texture2D(tS,vUv+vec2(-1.,-1.)*e*.5).rgb),a2=lu(texture2D(tS,vUv+vec2(1.,-1.)*e*.5).rgb),a3=lu(texture2D(tS,vUv+vec2(-1.,1.)*e*.5).rgb),a4=lu(texture2D(tS,vUv+vec2(1.,1.)*e*.5).rgb),a0=lu(c);
 float mn=min(a0,min(min(a1,a2),min(a3,a4))),mxx=max(a0,max(max(a1,a2),max(a3,a4)));
 if(mxx-mn>.04){vec2 g=vec2(-((a1+a2)-(a3+a4)),(a1+a3)-(a2+a4));g=normalize(g+1e-5);vec3 m1=.5*(texture2D(tS,vUv+g*e*.35).rgb+texture2D(tS,vUv-g*e*.35).rgb);vec3 m2=m1*.5+.25*(texture2D(tS,vUv+g*e*1.1).rgb+texture2D(tS,vUv-g*e*1.1).rgb);float l2=lu(m2);c=(l2<mn||l2>mxx)?m1:m2;}
 c+=texture2D(tL,vUv).rgb*bloom;
 c*=1.06;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
 vec2 v=vUv-.5;c*=1.-dot(v,v)*.26;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.);
 c=srgb(clamp(c,0.,1.));c+=(h2(floor(p)+floor(time*12.))-.5)*.006;
 c*=1.-codeOn*.10*step(.5,fract(p.y/css/3.));c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`;function Eu(i,t){let e=new qi(-1,1,1,-1,0,1),n=new de(new Fn(2,2)),s=new Wi;s.add(n);let r=(R,T)=>new Nn({vertexShader:x0,fragmentShader:R,uniforms:T,depthTest:!1,depthWrite:!1}),a=R=>({value:R}),o=document.createElement("canvas");o.width=256,o.height=16;let l=o.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,256,16),l.fillStyle="#fff",l.font="15px DotGothic16,monospace",l.textAlign="center",[..."01<>/{}=;AImania#"].slice(0,16).forEach((R,T)=>l.fillText(R,T*16+8,13));let u=new Ci(o);u.magFilter=u.minFilter=me,u.generateMipmaps=!1;let f,_,h,m,d,M,p=(R,T,g={})=>new hn(R,T,{type:An,minFilter:$e,magFilter:$e,depthBuffer:!1,...g}),c=r(_0,{tC:a(null),tD:a(null),tG:a(u),iPV:a(new ce),PV:a(new ce),cam:a(new Y),top:a(new Gt),mid:a(new Gt),bot:a(new Gt),sunDir:a(new Y(0,1,0)),sunCol:a(new Gt),hero:a(new Y),res:a(new $t),nr:a(1),fr:a(500),fogD:a(.006),night:a(0),sunset:a(0),wet:a(0),time:a(0),codeR:a(0),codeOn:a(0),ink:a(0),th:a(1),gain:a(1)}),w=r(v0,{t:a(null),dir:a(new $t),th:a(0)}),C=r(y0,{tS:a(null),tB:a(null),tL:a(null),tD:a(null),res:a(new $t),out_:a(new $t),nr:a(1),fr:a(500),focus:a(14),time:a(0),bloom:a(.8),dofK:a(1),codeOn:a(0),flash:a(0),soft:a(0),css:a(1)}),E={S:c.uniforms,F:C.uniforms,w:0,h:0,size(R,T,g){let A=Math.max(160,Math.round(R/g)),B=Math.max(160,Math.round(T/g));E.w=A,E.h=B,[f,_,h,m,d,M].forEach(k=>k&&k.dispose()),f=p(A,B,{depthBuffer:!0,minFilter:me,magFilter:me}),f.depthTexture=new Wn(A,B,je),f.depthTexture.minFilter=f.depthTexture.magFilter=me,_=p(A,B);let L=Math.round(R/7),q=Math.round(T/7);d=p(L,q),M=p(L,q);let $=Math.max(1,Math.round(1.15/g));c.uniforms.th.value=$,c.uniforms.gain.value=Math.max(1,1.7/($*g)),C.uniforms.css.value=1/g,c.uniforms.res.value.set(A,B),C.uniforms.res.value.set(A,B)},render(R,T,g){let A=(k,W)=>{n.material=k,i.setRenderTarget(W),i.render(s,e)};i.setRenderTarget(f),i.clear(),i.render(R,T);let B=c.uniforms;B.tC.value=f.texture,B.tD.value=f.depthTexture,B.PV.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),B.iPV.value.copy(B.PV.value).invert(),B.cam.value.copy(T.position),B.nr.value=T.near,B.fr.value=T.far,A(c,_);let L=w.uniforms;((k,W,it,ht,K)=>{L.t.value=k.texture,L.th.value=K,L.dir.value.set(ht/W.width,0),A(w,W),L.t.value=W.texture,L.th.value=0,L.dir.value.set(0,ht/W.height),A(w,it)})(_,d,M,1.25,.95);let $=C.uniforms;$.tS.value=_.texture,$.tB.value=_.texture,$.tL.value=M.texture,$.tD.value=f.depthTexture,$.nr.value=T.near,$.fr.value=T.far,$.out_.value.set(g.x,g.y),A(C,null)}};return E}var Be,pn,Pr,Ir=!1,Tc=0,_i=0,Vo=0,wc,M0=i=>440*Math.pow(2,(i-69)/12),S0=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],b0=[[76,0,72,74,0,69,0,72,74,0,76,0,79,0,76,74],[72,0,69,0,72,74,0,77,76,0,72,0,69,0,0,67],[67,0,72,0,76,0,79,76,0,74,72,0,74,0,0,72],[74,0,71,0,74,76,0,74,71,0,67,0,71,74,0,0]];function Cn(i,t,e,n,s,r=Pr){let a=Be.createOscillator(),o=Be.createGain();a.type=n,a.frequency.value=M0(t),o.gain.setValueAtTime(s,i),o.gain.exponentialRampToValueAtTime(8e-4,i+e),a.connect(o).connect(r),a.start(i),a.stop(i+e+.02)}function Gs(i,t,e,n){let s=Be.createBuffer(1,Be.sampleRate*t,Be.sampleRate),r=s.getChannelData(0);for(let u=0;u<r.length;u++)r[u]=(Math.random()*2-1)*(1-u/r.length);let a=Be.createBufferSource(),o=Be.createGain(),l=Be.createBiquadFilter();l.type="highpass",l.frequency.value=n,a.buffer=s,o.gain.value=e,a.connect(l).connect(o).connect(Pr),a.start(i)}function Cu(){if(Ir){for(;_i<Be.currentTime+.18;){let i=(Tc>>4)%8,t=Tc&15,e=S0[i&3],n=Vo>=7,s=n?.125:.135;t%4==0&&Cn(_i,e[0]-12+(t==12?7:0),.22,"triangle",.2),t%2==0&&Cn(_i,e[t>>1&3]+(n?0:12),n?.16:.09,"square",.022);let r=b0[i&3][t];r&&(i<4||t%3!=1)&&Vo!=8&&Cn(_i,r+0,.2,n?"sawtooth":"square",n?.026:.034),Vo>=2&&(t%8==0&&Gs(_i,.06,.1,60),t%8==4&&Gs(_i,.09,.055,1800),t%2&&Gs(_i,.025,.018,7e3)),_i+=s,Tc++}wc=setTimeout(Cu,60)}}var Ce={get on(){return Ir},start(){Be||(Be=new(window.AudioContext||window.webkitAudioContext),pn=Be.createGain(),pn.gain.value=.55,pn.connect(Be.destination),Pr=Be.createGain(),Pr.gain.value=.8,Pr.connect(pn)),Be.resume(),Ir=!0,_i=Be.currentTime+.05,clearTimeout(wc),Cu()},stop(){Ir=!1,clearTimeout(wc),Be&&Be.suspend()},zone(i){Vo=i},fx(i){if(!Ir)return;let t=Be.currentTime;if(i=="dig")Gs(t,.12,.5,300),Gs(t+.02,.07,.35,1200),Cn(t,38+Math.random()*6,.09,"triangle",.25,pn);else if(i=="put")Gs(t,.06,.3,200),Cn(t,50,.08,"triangle",.25,pn);else if(i=="coin")Cn(t,88,.08,"square",.07,pn),Cn(t+.07,95,.22,"square",.07,pn);else if(i=="jump"){let e=Be.createOscillator(),n=Be.createGain();e.type="square",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(720,t+.16),n.gain.setValueAtTime(.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n).connect(pn),e.start(t),e.stop(t+.22)}else if(i=="open")[72,76,79].forEach((e,n)=>Cn(t+n*.05,e,.14,"square",.05,pn));else if(i=="card")[84,88].forEach((e,n)=>Cn(t+n*.05,e,.1,"triangle",.12,pn));else if(i=="gacha")for(let e=0;e<9;e++)Cn(t+e*.09,60+e*2+(e&1)*5,.07,"square",.05,pn);else if(i=="get")[72,76,79,84,79,84,88].forEach((e,n)=>Cn(t+n*.08,e,.2,"square",.055,pn));else if(i=="code")for(let e=0;e<14;e++)Cn(t+e*.035,90-e*3,.05,"sawtooth",.03,pn);else i=="clear"&&[72,72,72,76,79,76,79,84].forEach((e,n)=>Cn(t+n*.12,e,.3,"square",.06,pn))}};var qt=i=>document.querySelector(i),Lr=i=>[...document.querySelectorAll(i)],ln=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ho=new URLSearchParams(location.search),Rn=matchMedia("(hover:none)").matches,Ru=matchMedia("(prefers-reduced-motion:reduce)").matches,ai=(i,t,e)=>i+(t-i)*e,mn=(i,t,e)=>Math.min(e,Math.max(t,i)),Wo=(i,t,e)=>(e=mn((e-i)/(t-i),0,1),e*e*(3-2*e)),T0="https://aimania.tech/";w0().catch(i=>{console.error(i),document.body.classList.add("nogl"),qt("#boot").classList.add("err")});async function w0(){let i=qt("#cv"),t;try{t=new Uo({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(S){throw S}let e={sh:Rn?2048:4096,hi:Rn?3:5},n=qt("#ld i"),s=qt("#ld b"),r=S=>{n.style.width=S+"%",s.textContent=Math.round(S)+"%"};r(8),await Promise.race([Promise.all(["italic 500 40px 'EB Garamond'","16px DotGothic16","700 20px 'Shippori Mincho'"].map((S,F)=>document.fonts.load(S,["Stay hungry,mania.","\u3042\u25B60","\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002\u3064\u304F\u308B\u307E\u308F\u3059\u305D\u3060\u3066\u308B"][F]))),new Promise(S=>setTimeout(S,4500))]),r(35),await new Promise(S=>setTimeout(S,30)),t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.type=Yi,t.toneMapping=On;let a=new Wi,o=new nn(40,1,1,620),l=new hr("#fff","#c9b48a",1.1),u=new fr("#fff",2.4);u.castShadow=!0,u.shadow.mapSize.set(e.sh,e.sh),Object.assign(u.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:190}),u.shadow.bias=-6e-4,u.shadow.normalBias=.06,a.add(l,u,u.target);let f=new Xi("#FF4FD0",0,26,1.6),_=new Xi("#38B6FF",0,26,1.6),h=new Xi("#FFE0A0",0,14,1.5);a.add(f,_,h);let m=wu(a,e);r(75),await new Promise(S=>setTimeout(S,20));let d=Eu(t,e),M=Sc({c:P.y,gl:1,pants:P.b,a:P.r});M.scale.setScalar(1.55),a.add(M);let p=new Ge;{let S=new Ue({color:"#FFD21F",emissive:"#FFB000",emissiveIntensity:.5});[[0,0,0,1.1,.22,.9]].concat([-.45,0,.45].flatMap(F=>[[F,.28,.36,.2,.36,.18],[F,.28,-.36,.2,.36,.18]])).forEach(F=>{let J=new de(new Le(F[3],F[4],F[5]),S);J.position.set(F[0],F[1],F[2]),p.add(J)}),p.position.set(0,1.62,0),p.visible=!1,M.userData.body.add(p)}let c={x:0,z:9,y:0,vy:0,a:0,sp:0,walk:0,auto:null},w=[[P.p,"",4.5,-1,"one more thing\u2026"],[P.sky,"cat",-3.5,-9,"hello, mania."],[P.g,"horn",6,-25,"\u4ECA\u65E5\u306F\u4F55\u3092\u3055\u308F\u308B\uFF1F"],[P.y,"cat",-6,-62,"\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046"],[P.p,"horn",7.6,-88,"\u307E\u308F\u3057\u3066\u307F\u3066"],[P.g,"",-8,-90,"\u4F55\u304C\u51FA\u308B\u304B\u306A"],[P.y,"cat",5.4,-118,"\u307E\u308F\u3059\u3002"],[P.r,"horn",-5,-124,"\u305D\u3060\u3066\u308B\u3002"],[P.b,"",4.6,-112,"\u3064\u304F\u308B\u3002"],[P.sky,"cat",5.6,-142,"\u25CF running"],[P.p,"",-6,-153,"\u3050\u308B\u3063\u3068\u56DE\u3057\u3066\u307F\u3066"],[P.sky,"horn",3.6,-181,"All works."],[P.p,"cat",-3.4,-194,"\u3055\u308F\u3063\u3066\u3001\u306E\u305E\u3044\u3066"],[P.g,"",3.8,-206,"\u904A\u3093\u3067\u3044\u3063\u3066"],[P.y,"horn",-3.6,-219,"\u5922\u4E2D\u306F\u3001\u3046\u3064\u308B\u3002"],[P.p,"",5.4,-271,"\u307E\u305A\u306F\u8A71\u3057\u3066\u307F\u308B\uFF1F"],[P.sky,"cat",-5.2,-274,"\u304A\u3064\u304B\u308C\u3055\u307E\uFF01"]].map(([S,F,J,rt,Mt],Q)=>{let Vt=Sc({c:S,t:F,a:F=="horn"?P.y:P.r});Vt.position.set(J+Xt(rt),De(rt),rt),Vt.scale.setScalar(1.3),a.add(Vt);let Ft=document.createElement("div");return Ft.className="say",Ft.textContent=Mt,qt("#tags").append(Ft),{r:Vt,u:J,z:rt,el:Ft,o:Q*1.7,hx:J+Xt(rt)}}),C=new Y,E=[{id:"manifesto",l:"Here\u2019s to the manias.",s:"STAGE 01",x:Xt(-31)+15.2,y:11,z:-32,r:13},{id:"gacha",l:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",s:"STAGE 03",x:Xt(-95)-9,y:17,z:-92,r:11.5},{id:"create",l:"\u3064\u304F\u308B",s:"STAGE 04",x:Xt(-114)-13,y:12,z:-112,r:9.5},{id:"automate",l:"\u307E\u308F\u3059",s:"STAGE 04",x:Xt(-121)+13,y:12,z:-119,r:9.5},{id:"grow",l:"\u305D\u3060\u3066\u308B",s:"STAGE 04",x:Xt(-128)-13,y:12,z:-126,r:9.5},{id:"live",l:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",s:"STAGE 05",x:Xt(-144)+12.6,y:11,z:-141,r:11},{id:"booth",l:"3D\u30D6\u30FC\u30B9",s:"STAGE 05.5",x:Xt(-157)-13,y:9.6,z:-153,r:11.5},{id:"contact",l:"\u76F8\u8AC7\u3059\u308B",s:"GOAL",x:Xt(-279),y:15.2,z:-277,r:8}];m.spots.forEach(S=>{let F=qn.find(J=>J.id==S.id);E.push({id:"w-"+S.id,l:F.t.replace(" \u69D8","")+(F.t.includes("\u69D8")?" \u69D8":""),s:F.k+(F.y?" "+F.y:""),x:S.x,y:S.y+(S.small?S.h/2+.6:S.h/2+.7),z:S.z,r:S.small?4.6:9.5,small:S.small,work:S.id})}),E.forEach(S=>{let F=document.createElement("button");F.type="button",F.className="pin"+(S.small?" sm":""),F.innerHTML=`<small>${ln(S.s)}</small><span>${ln(S.l)}</span>`,F.addEventListener("click",J=>{J.stopPropagation(),Fe(S)}),F.tabIndex=-1,qt("#tags").append(F),S.el=F,S.v=new Y(S.x,S.y+De(S.z)*(S.id=="contact"?0:1),S.z)});let R=[[30,"#2C8FDC","#74BFEC","#9FD6F0","#FFF1D0",4.1,"#DDEBF7","#B9AE90",1.35,[-.6,.62,.4],0,0,0,.0026,19,20,1.2],[-30,"#2C8FDC","#74BFEC","#9FD6F0","#FFF1D0",4.1,"#DDEBF7","#B9AE90",1.35,[-.6,.62,.4],0,0,0,.0026,19,20,1.2],[-60,"#2C8FDC","#7CC0EC","#A9D8EE","#FFF0CC",4.1,"#DDEBF7","#B9AE90",1.35,[-.58,.62,.34],0,0,0,.0027,19,20,1],[-100,"#3F8FE8","#A7C8F5","#FFE4B8","#FFE6B0",4.2,"#EAE6F7","#BBA386",1.4,[-.6,.55,.1],0,.1,0,.0031,21,23,2.5],[-128,"#5A5FC4","#E99BA8","#FFC46B","#FFB765",5,"#F2D3D6","#A2849A",1.8,[-.62,.26,-.62],0,.75,0,.0035,20.5,22,1.5],[-152,"#3A2F8E","#D9548F","#FF9A4E","#FF8F55",3.8,"#E2B4E8","#7C66AC",2,[-.34,.1,-.93],.12,1,.1,.0039,19.5,21,1.5],[-172,"#0C0E33","#3B1F70","#C2418F","#A79BFF",1.4,"#8F90E0","#5A4A84",1.7,[-.35,.55,.3],.9,0,1,.0047,17.5,20,1.8],[-205,"#080A26","#1D1B55","#6A2C8E","#A6A8FF",1.2,"#868EDC","#4E4278",1.6,[-.35,.6,.3],1,0,1,.0048,17.5,20,1.8],[-236,"#0A0D30","#2A2467","#8E3F93","#B4B0FF",1.4,"#969CE0","#544676",1.6,[-.35,.6,-.2],1,0,.9,.0042,18,21,1.5],[-253,"#28307E","#B56FB0","#FFA58A","#FFB9A0",2.6,"#D6C6FF","#7E6A9C",1.6,[.1,.1,-.99],.25,.6,0,.0031,16,22,2],[-264,"#2F8FDD","#8CC6EE","#F9D2AE","#FFE9BE",4.3,"#E8EBFA","#C9B593",1.7,[.24,.3,-.92],0,.3,0,.0014,10.5,23,6.2],[-300,"#2F8FDD","#8CC6EE","#F9D2AE","#FFE9BE",4.3,"#E8EBFA","#C9B593",1.7,[.24,.3,-.92],0,.3,0,.0014,10.5,23,6.2]].map(S=>S.map(F=>typeof F=="string"?new Gt(F):Array.isArray(F)?new Y(...F).normalize():F)),T={top:new Gt,mid:new Gt,bot:new Gt,sc:new Gt,hc:new Gt,gc:new Gt,sd:new Y,n:[]};function g(S){let F=0;for(;F<R.length-2&&S<R[F+1][0];)F++;let J=R[F],rt=R[F+1],Mt=Wo(0,1,mn((J[0]-S)/(J[0]-rt[0]),0,1));T.top.lerpColors(J[1],rt[1],Mt),T.mid.lerpColors(J[2],rt[2],Mt),T.bot.lerpColors(J[3],rt[3],Mt),T.sc.lerpColors(J[4],rt[4],Mt),T.hc.lerpColors(J[6],rt[6],Mt),T.gc.lerpColors(J[7],rt[7],Mt),T.sd.lerpVectors(J[9],rt[9],Mt).normalize(),T.si=ai(J[5],rt[5],Mt),T.hi=ai(J[8],rt[8],Mt),["night","sunset","wet","fog","ch","cd","cl"].forEach((Q,Vt)=>T[Q]=ai(J[10+Vt],rt[10+Vt],Mt))}let A=new $t,B=!1,L=1,q=1;function $(){let S=innerWidth,F=innerHeight,J=Math.min(devicePixelRatio||1,Rn?2.5:2);B=F>S,t.setPixelRatio(J),t.setSize(S,F,!1),A.set(S*J,F*J),L=Math.max(+Ho.get("px")||Math.max(1/J,Math.sqrt(S*F/(Rn?15e5:5e6))),.3)*q,d.size(S,F,L),o.aspect=S/F,o.fov=B?52:40,o.updateProjectionMatrix()}addEventListener("resize",$),$();let k=["\u5165\u53E3","\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8","10\u306E\u3053\u3068\u3070","\u30AC\u30C1\u30E3","\u3067\u304D\u308B\u3053\u3068","\u4ED5\u7D44\u307F","3D\u30D6\u30FC\u30B9","\u5B9F\u7E3E","\u30E2\u30C3\u30C8\u30FC","\u76F8\u8AC7"];qt("#rail ol").innerHTML=fn.map((S,F)=>`<li><button type="button" data-r="${S.id}" style="--c:${[P.y,P.sky,P.p,P.b,P.r,P.g,P.p,P.y,P.sky,P.r][F]}"><i></i><span>${k[F]}</span></button></li>`).join(""),qt("#rail").addEventListener("click",S=>{let F=S.target.closest("[data-r]");F&&V(F.dataset.r)});let W="title",it=0,ht=0,K=0,pt=0,lt=0,ft=0,yt=null,Tt=null,re=0,ut=!1,Rt=0,Pt=0,zt={},gt={on:!1,x:0,y:0,sx:0,sy:0,id:null,m:0},kt=0,fe=()=>{qt("#h-s").textContent=("00000"+lt).slice(-5),qt("#h-w").textContent=ft+"/10"};fe();let Nt=(S,F="")=>{let J=document.createElement("p");J.className=F,J.innerHTML=S,qt("#toast").append(J),setTimeout(()=>J.classList.add("x"),2300),setTimeout(()=>J.remove(),2800)},ie=(S,F,J="")=>`<div class="win ${J}"><div class="tb"><button type="button" class="cl" data-x aria-label="\u3068\u3058\u308B"></button><b>${S}</b></div><div class="bd">${F}</div></div>`,ye=S=>S=="#contact"?'data-go="contact" href="#contact"':`href="${ln(S)}" target="_blank" rel="noopener"`,Kt={manifesto:()=>ie("MANIFESTO.TXT",'<div class="mf"><h2>Here\u2019s to<br>the manias.</h2><p>\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001<br>\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002</p><p>\u3046\u307E\u304F\u3044\u304B\u306A\u304B\u3063\u305F\u591C\u3082\u3001<br>\u300C\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046\u300D\u3068\u30E1\u30E2\u3092\u6B8B\u3059\u4EBA\u305F\u3061\u3002</p><p>\u79C1\u305F\u3061\u306F\u3001\u305D\u3046\u3044\u3046\u30DE\u30CB\u30A2\u3067\u3044\u305F\u3044\u3002<br>\u305D\u3057\u3066\u3001\u3042\u306A\u305F\u306E\u4F1A\u793E\u306B\u3082\u3001<br>\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u3092\u3002</p><p class="en">Stay hungry, Stay mania.</p></div>',"dk"),words:()=>ie("10_words.app",`<h2 class="en">Working with 10 words.</h2><ol class="wd">${ks.map((S,F)=>`<li style="--c:${[P.b,P.y,P.r,P.g,P.p][F%5]}"><small>No.${F+1} ${S[0]}</small><b>${ln(S[1]).replace(`
`," ")}</b><span>${S[2]}</span></li>`).join("")}</ol>`,"wide"),gacha:()=>ie("mania_gacha.app",'<div class="gc"><p class="px">AI\u3067\u3067\u304D\u308B\u3053\u3068\u3001\u30AC\u30C1\u30E3\u30671\u3064\u3002</p><div id="gr" class="gr"><small>PRESS START</small><b>\u30CF\u30F3\u30C9\u30EB\u3092\u3001\u307E\u308F\u3057\u3066\u307F\u3088\u3046</b><span>\u4F55\u304C\u51FA\u308B\u304B\u306F\u3001\u304A\u697D\u3057\u307F\u3002</span></div><button type="button" class="btn y" data-spin>\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059</button></div>',"side"),live:()=>ie("mania_daily.log",`<h2 class="mc">\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067<br>\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002</h2><p class="px">01 SNS\u306E\u6295\u7A3F\u3065\u304F\u308A \uFF0F 02 \u55B6\u696D\u306E\u4E0B\u66F8\u304D \uFF0F 03 \u6570\u5B57\u306E\u307E\u3068\u3081</p><ul class="lg">${Rr.map((S,F)=>`<li style="animation-delay:${F*.09}s"><i>${S[0]}</i><span>${S[1]}</span><b class="${S[2]=="\u8981\u78BA\u8A8D"?"y":""}">${S[2]}</b></li>`).join("")}</ul><p class="nt">\u753B\u9762\u306F\u30A4\u30E1\u30FC\u30B8\u3067\u3059</p>`,"dk"),booth:()=>ie("booth3d.app \u2014 \u5C55\u793A\u4F1A\u30D6\u30FC\u30B9 A\u30FBB\u30FBC\u6848",'<div class="bt3"><button type="button" class="pl" data-booth><img src="img/booth-3d.jpg" alt="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u306E3D\u30E2\u30C7\u30EB"><span>\u25B6 3D\u3092\u52D5\u304B\u3059</span></button></div><p>\u5CF6\u5C0F\u9593\u30FB\u89D2\u5C0F\u9593\u30FB\u4E26\u5217\u5C0F\u9593\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\uFF08\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u306F\u67B6\u7A7A\u306E\u898B\u672C\u3067\u3059\uFF09</p><p><a class="btn" href="https://aimania.tech/booth/" target="_blank" rel="noopener">\u5168\u753B\u9762\u3067\u958B\u304F \u2197</a></p>',"wide"),contact:()=>ie(innerWidth<760?"contact.app":"contact.app \u2014 \u3054\u76F8\u8AC7\u30FB\u304A\u898B\u7A4D\u308A\u306F\u7121\u6599\u3067\u3059",qt("#t-form").innerHTML,"wide"),map:()=>ie("WORLD MAP",`<nav class="mp">${fn.map((S,F)=>`<button type="button" data-warp="${S.id}" class="${F==Pt?"on":""}"><i style="--c:${[P.y,P.sky,P.p,P.b,P.r,P.g,P.p,P.y,P.sky,P.r][F]}"></i><small>${S.n}</small><b>${S.t}</b><span>${ln(S.e)}</span></button>`).join("")}</nav><p class="ft2"><button type="button" data-open="list">\u5B9F\u7E3E\u3092\u4E00\u89A7\u3067\u898B\u308B</button><a href="${T0}">\u3075\u3064\u3046\u306E\u30B5\u30A4\u30C8\u3067\u898B\u308B</a><a href="mailto:info@aimania.tech">info@aimania.tech</a></p>`,"wide"),list:()=>ie("works.app",`<h2 class="en">All works.</h2><div class="wl">${qn.map(S=>`<button type="button" data-open="w-${S.id}">${S.i?`<img src="img/${S.i}" alt="" loading="lazy">`:"<em>AUTO POST \u25CF</em>"}<small>${S.k} ${S.y}</small><b>${ln(S.t)}</b><span>${ln(S.s)}</span></button>`).join("")}</div>`,"wide"),help:()=>ie("HOW TO PLAY",`<dl class="hp"><dt>\u3042\u308B\u304F</dt><dd>${Rn?"\u753B\u9762\u3092\u6307\u3067\u30C9\u30E9\u30C3\u30B0":"\u77E2\u5370\u30AD\u30FC \u307E\u305F\u306F W A S D"}</dd><dt>\u3059\u3059\u3080</dt><dd>${Rn?"\u53F3\u4E0B\u306E\u300C\u3059\u3059\u3080\u300D\u3092\u9577\u62BC\u3057":"\u30DE\u30A6\u30B9\u306E\u30DB\u30A4\u30FC\u30EB\uFF08\u30B9\u30AF\u30ED\u30FC\u30EB\uFF09"}</dd><dt>\u306F\u3044\u308B</dt><dd>${Rn?"\u51FA\u3066\u304D\u305F\u672D\u3092\u30BF\u30C3\u30D7":"\u672D\u3092\u30AF\u30EA\u30C3\u30AF \u307E\u305F\u306F Enter"}</dd><dt>\u30B8\u30E3\u30F3\u30D7</dt><dd>${Rn?"\u300C\u30B8\u30E3\u30F3\u30D7\u300D\u30DC\u30BF\u30F3":"\u30B9\u30DA\u30FC\u30B9\u30AD\u30FC"}</dd><dt>\u307B\u308B</dt><dd>${Rn?"\u30D6\u30ED\u30C3\u30AF\u3092\u30BF\u30C3\u30D7":"\u30D6\u30ED\u30C3\u30AF\u3092\u30AF\u30EA\u30C3\u30AF\uFF08\u62BC\u3057\u3064\u3065\u3051\u308B\u3068\u9023\u7D9A\uFF09"}</dd><dt>\u7F6E\u304F</dt><dd>${Rn?"\u5DE6\u306E\u9053\u5177\u304B\u3089\u7D20\u6750\u3092\u3048\u3089\u3093\u3067\u3001\u30BF\u30C3\u30D7":"\u5DE6\u306E\u9053\u5177\u304B\u3089\u7D20\u6750\u3092\u3048\u3089\u3093\u3067\u30AF\u30EA\u30C3\u30AF\u3002\u53F3\u30AF\u30EA\u30C3\u30AF\u3067\u3082\u7F6E\u3051\u307E\u3059"}</dd><dt>CODE</dt><dd>\u53F3\u4E0B\u306E\u30B9\u30A4\u30C3\u30C1\u3067\u3001\u4E16\u754C\u306F\u305C\u3093\u3076\u30B3\u30FC\u30C9\u306B\u3002</dd></dl>`),clear:()=>ie("STAGE CLEAR",`<div class="mf c"><h2>Stay hungry,<br>Stay mania.</h2><p class="px">SCORE ${("00000"+lt).slice(-5)}\u3000WORDS ${ft}/10</p><p>\u6700\u5F8C\u307E\u3067\u6B69\u3044\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002<br>\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002</p><p><button type="button" class="btn y" data-open="contact">\u30D5\u30A9\u30FC\u30E0\u3067\u76F8\u8AC7\u3059\u308B</button> <button type="button" class="btn lt" data-x>\u3082\u3046\u5C11\u3057\u6B69\u304F</button></p></div>`,"dk")};Cr.forEach(S=>Kt[S.id]=()=>ie(S.en,`<div class="sv" style="--c:${S.c}"><h2 class="mc">${S.ja}</h2><ul>${S.li.map(F=>`<li><b>${F[0]}</b><span>${F[1]}</span></li>`).join("")}</ul><p><button type="button" class="btn" data-open="contact">\u76F8\u8AC7\u3059\u308B \u2192</button></p></div>`,"side")),qn.forEach((S,F)=>Kt["w-"+S.id]=()=>{let J=qn[(F+qn.length-1)%qn.length],rt=qn[(F+1)%qn.length];return`<div class="wkp"><div class="hd"><button type="button" data-open="w-${J.id}">\u25C0 \u524D\u3078</button><p><small>${S.k} ${S.y}</small></p><button type="button" data-open="w-${rt.id}">\u6B21\u3078 \u25B6</button></div><h2>${ln(S.t)}</h2><p class="sb">${ln(S.s)}</p>${S.yt?`<button type="button" class="ph" data-yt="${S.yt}"><img src="img/${S.i}" alt="${ln(S.t)} ${ln(S.s)}"><span>\u25B6 \u518D\u751F</span></button>`:S.i?`<div class="ph ${/confid|game|video|app/.test(S.i)?"fit":""}"><img src="img/${S.i}" alt="${ln(S.t)} ${ln(S.s)}"></div>`:`<div class="ph au">${Array.from({length:9},(Mt,Q)=>`<i style="--c:${[P.y,P.p,P.sky,P.g,P.r,P.b,"#fff",P.y,P.g][Q]};--d:${Q*.12}s"></i>`).join("")}<span>AUTO POST \u25CF</span></div>`}<p class="ac"><a class="btn y" ${ye(S.u)}>${S.a} ${S.u[0]=="#"?"\u2192":"\u2197"}</a><button type="button" class="btn lt" data-open="list">\u5B9F\u7E3E\u306E\u4E00\u89A7</button><button type="button" class="btn lt" data-x>\u8857\u306B\u3082\u3069\u308B</button></p></div>`});let Re=null,se=null;function Fe(S){if(se&&se.w)return;if(Ru||S.id=="gacha"||S.id=="contact"){ee(S.id);return}let F=S.work&&m.spots.find(Q=>Q.id==S.work),J=F&&F.m,rt=new Y,Mt=new Y;if(J){rt.copy(J.position),Mt.set(0,0,1).applyQuaternion(J.quaternion);let Q=J.geometry.parameters,Vt=Math.tan(o.fov*Math.PI/360);Mt.multiplyScalar(Math.max(Q.height/(2*Vt),Q.width/(2*Vt*o.aspect))*1.12)}else{let Q=Math.sign(S.x-Xt(S.z));rt.set(S.x,De(S.z)+5,S.z),Mt.set(-Q*3,3.5,B?26:17)}se={p:S,c:rt,e:Mt.add(rt),w:1},Ce.fx("jump"),setTimeout(()=>{se&&(se.w=0),ee(S.id)},620)}function ee(S,F){if(!Kt[S])return;b&&Z(!1);let J=qt("#panel");yt||(Re=document.activeElement),yt=S,J.innerHTML='<div class="sh" data-x></div>'+Kt[S](),J.className="on "+(S.startsWith("w-")?"work":"")+(S=="gacha"?" clearbg":""),document.body.classList.add("pn"),Ce.fx("open"),lt+=50,fe(),E.find(Q=>Q.id==S)&&!F&&(c.auto=null,kt=0),S=="contact"&&Zt();let Mt=J.querySelector(".cl,.hd button");Mt&&Mt.focus({preventScroll:!0});try{history.replaceState(null,"","#"+S)}catch{}}function Ne(){if(yt){yt=null,qt("#panel").className="",document.body.classList.remove("pn"),setTimeout(()=>{yt||(qt("#panel").innerHTML="")},260);try{history.replaceState(null,"",location.pathname+location.search)}catch{}Re&&Re.focus&&Re.focus({preventScroll:!0})}}qt("#panel").addEventListener("click",S=>{let F=S.target.closest("[data-x],[data-open],[data-warp],[data-go],[data-spin],[data-booth],[data-yt]");if(!F)return;let J=F.dataset;"x"in J?Ne():J.open?ee(J.open):J.warp?V(J.warp):J.go?(S.preventDefault(),ee("contact")):"spin"in J?Xe():"booth"in J?F.outerHTML='<iframe src="https://aimania.tech/booth/" title="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B93D" allow="fullscreen"></iframe>':J.yt&&(F.outerHTML=`<div class="ph"><iframe src="https://www.youtube-nocookie.com/embed/${J.yt}?autoplay=1" title="\u6620\u50CF" allow="autoplay;fullscreen;encrypted-media" allowfullscreen></iframe></div>`)});let ge=0,ze=-1;function Xe(){if(ge)return;ge=.001,Ce.fx("gacha");let S=qt("#gr");S&&(S.className="gr go")}function qe(S){let F=m.gacha;if(!ge){F.balls.forEach((rt,Mt)=>{rt.position.y=rt.userData.p.y});return}ge+=S;let J=ge;if(F.knob.rotation.z=-Wo(0,1.1,J)*Math.PI*2,F.balls.forEach((rt,Mt)=>{let Q=Wo(0,.2,J)*(1-Wo(1,1.4,J));rt.position.y=rt.userData.p.y+Math.abs(Math.sin(J*14+Mt*2.1))*1.3*Q,rt.rotation.x+=S*6*Q}),J>1.1&&!F.drop.visible){ze=(ze+1+(Math.random()*(Er.length-1)|0))%Er.length;let rt=F.cg(Er[ze][4]);F.drop.geometry.dispose(),F.drop.geometry=rt.geometry,F.drop.visible=!0}if(F.drop.visible){let rt=mn((J-1.1)/.9,0,1);F.drop.position.set(F.pos.x+1.9,1.9+Math.abs(Math.cos(rt*Math.PI*2.5))*2.4*(1-rt)+.4,F.pos.z+3.6+rt*3.4),F.drop.rotation.x=rt*9,F.drop.scale.setScalar(1+rt*.5)}if(J>2.1){let rt=Er[ze];ge=0,F.drop.visible=!1,Ce.fx("get"),pt=.5,X(F.pos.x+1.9,2.4,F.pos.z+7,40);let Mt=qt("#gr");Mt&&(Mt.className="gr get",Mt.style.setProperty("--c",rt[4]),Mt.innerHTML=`<em>${rt[0]}</em><small>GET! \uFF0F ${rt[1]}</small><b>${rt[2]}</b><span>${rt[3]}</span><button type="button" class="btn lt" data-open="contact">\u3053\u308C\u306B\u3064\u3044\u3066\u76F8\u8AC7\u3059\u308B \u2192</button>`),lt+=500,fe()}}let v=220,D=new ni(new Le(.26,.26,.26),new Ue,v),z=[];{let S=new Gt,F=new ce().makeScale(0,0,0);for(let J=0;J<v;J++)D.setColorAt(J,S.set([P.b,P.y,P.r,P.g,P.p][J%5])),D.setMatrixAt(J,F),z.push({l:0});D.frustumCulled=!1,a.add(D)}let U=0,N=new Gt;function X(S,F,J,rt,Mt=1,Q){for(let Vt=0;Vt<rt;Vt++){let Ft=z[U=(U+1)%v];D.setColorAt(U,N.set(Q||[P.b,P.y,P.r,P.g,P.p][U%5])),D.instanceColor.needsUpdate=!0,Ft.x=S,Ft.y=F,Ft.z=J;let Me=Math.random()*6.28,pe=2+Math.random()*6*Mt;Ft.vx=Math.cos(Me)*pe,Ft.vz=Math.sin(Me)*pe,Ft.vy=4+Math.random()*9*Mt,Ft.l=1.2+Math.random(),Ft.gy=Q?F-1.4:null}}let et=new ce,H=new Ze,y=new un,x=new Y,I=new Y;function tt(S,F){for(let J=0;J<v;J++){let rt=z[J];if(rt.l<=0&&!rt.z0)continue;rt.l-=S,rt.vy-=18*S,rt.x+=rt.vx*S,rt.y+=rt.vy*S,rt.z+=rt.vz*S;let Mt=(rt.gy==null?De(rt.z):rt.gy)+.14;rt.y<Mt&&(rt.y=Mt,rt.vy*=-.3,rt.vx*=.6,rt.vz*=.6);let Q=rt.l>0?Math.min(1,rt.l*2):0;rt.z0=Q>0,et.compose(I.set(rt.x,rt.y,rt.z),H.setFromEuler(y.set(F*5+J,F*4+J,0)),x.setScalar(Q)),D.setMatrixAt(J,et)}D.instanceMatrix.needsUpdate=!0}function V(S){b&&Z(!1);let F=fn.find(rt=>rt.id==S);if(!F)return;Ne(),Ce.fx("open");let J=qt("#wipe");J.className="go",setTimeout(()=>{c.z=F.z,c.x=Xt(F.z),c.y=De(F.z),c.a=0,c.vy=0,kt=0,W=="title"&&j(!1,!0),dt(),J.className="back",setTimeout(()=>J.className="",520)},420)}let at=!0,dt=()=>{at=!0};function j(S,F){W=="title"&&(W="play",document.body.classList.add("play"),qt("#boot").classList.add("bye"),S&&(Ce.start(),st()),re=performance.now(),mt=F?1:0,F||(setTimeout(()=>Nt(Rn?"\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u6B69\u3051\u307E\u3059":"\u77E2\u5370\u30AD\u30FC\u30FB\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u3001\u5965\u3078","hp"),1700),setTimeout(()=>Nt(Rn?"\u30D6\u30ED\u30C3\u30AF\u3092\u30BF\u30C3\u30D7\u3059\u308B\u3068\u3001\u307B\u308C\u307E\u3059":"\u30D6\u30ED\u30C3\u30AF\u3092\u30AF\u30EA\u30C3\u30AF\u3059\u308B\u3068\u3001\u307B\u308C\u307E\u3059","hp"),4600)))}let st=()=>{qt("#snd").classList.toggle("on",Ce.on),qt("#snd").setAttribute("aria-pressed",Ce.on),qt("#snd span").textContent=Ce.on?"ON":"OFF"},mt=0;qt("#go").addEventListener("click",()=>j(!0)),qt("#go2").addEventListener("click",()=>j(!1)),qt("#snd").addEventListener("click",()=>{Ce.on?Ce.stop():Ce.start(),st()}),qt("#mapb").addEventListener("click",()=>Z(!b)),Lr("[data-ov]").forEach(S=>S.addEventListener("click",()=>{let F=S.dataset.ov;Z(!1),F!="x"&&ee(F)})),qt("#helpb").addEventListener("click",()=>ee("help")),qt("#cta").addEventListener("click",()=>{W=="title"&&j(!1,!0),ee("contact")}),qt("#logo").addEventListener("click",()=>V("start")),qt("#code").addEventListener("click",()=>bt(!it));function bt(S){it=S?1:0,qt("#code").classList.toggle("on",!!it),qt("#code").setAttribute("aria-checked",!!it),qt("#code b").textContent=it?"ON":"OFF",document.body.classList.toggle("codeon",!!it),Ce.fx("code"),ht=1,it&&(K=0)}let O={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"},ct=S=>/INPUT|TEXTAREA|SELECT/.test(S.target.tagName);addEventListener("keydown",S=>{if(S.key=="Escape"){b?Z(!1):Ne();return}if(!(ct(S)||S.metaKey||S.ctrlKey||S.altKey)){if(W=="title"){S.key=="Enter"&&document.activeElement==document.body&&j(!0);return}if(yt){yt.startsWith("w-")&&(S.key=="ArrowLeft"||S.key=="ArrowRight")&&(Lr("#panel .hd button")[S.key=="ArrowLeft"?0:1].click(),S.preventDefault());return}O[S.code]?(zt[O[S.code]]=1,kt=0,S.preventDefault()):S.code=="Space"&&!/BUTTON|A/.test(document.activeElement.tagName)?(xt(),S.preventDefault()):S.key=="Enter"&&Tt&&!b&&!/BUTTON|A/.test(document.activeElement.tagName)?(Fe(Tt),S.preventDefault()):S.key=="m"?Z(!b):S.key=="c"?bt(!it):S.key>="1"&&S.key<="8"&&ts(+S.key-1)}}),addEventListener("keyup",S=>{O[S.code]&&(zt[O[S.code]]=0)}),addEventListener("blur",()=>{Ot=!1;for(let S in zt)zt[S]=0;gt.on=!1});function xt(){c.y<=(c.g||0)+.08&&(c.vy=9.6,Ce.fx("jump"))}addEventListener("wheel",S=>{if(W=="title"){S.deltaY>20&&j(!1);return}if(yt||b)return;let F=mn(S.deltaY*(S.deltaMode?30:1),-240,240);kt=mn(kt+F*.028,-26,26)},{passive:!0}),i.addEventListener("pointerdown",S=>{if(!(W!="play"||yt||b||se)){if(S.pointerType=="mouse"){Ct=S.clientX,Qt=S.clientY,Ot=S.button==2?2:1,Ie=.32,Ni(Ct,Qt,Ot==2,!0);return}gt.on=!0,gt.id=S.pointerId,gt.sx=S.clientX,gt.sy=S.clientY,gt.x=gt.y=gt.m=0;try{i.setPointerCapture(S.pointerId)}catch{}}}),i.addEventListener("pointermove",S=>{if(!gt.on||S.pointerId!=gt.id)return;let F=S.clientX-gt.sx,J=S.clientY-gt.sy,rt=Math.hypot(F,J);if(gt.m=Math.max(gt.m,rt),rt<8){gt.x=gt.y=0;return}let Mt=Math.min(1,rt/60);gt.x=F/rt*Mt,gt.y=J/rt*Mt,kt=0;let Q=qt("#joy");Q.style.transform=`translate(${gt.sx-55}px,${gt.sy-55}px)`,Q.classList.add("on"),Q.firstElementChild.style.transform=`translate(${gt.x*34}px,${gt.y*34}px)`}),addEventListener("pointerup",()=>Ot=!1);let St=S=>{if(gt.on){if(gt.on=!1,qt("#joy").classList.remove("on"),gt.m<8){let F=null,J=34;E.forEach(rt=>{if(rt.sx==null||!rt.vis)return;let Mt=Math.hypot(rt.sx-S.clientX,rt.sy+40-S.clientY);Mt<J&&(J=Mt,F=rt)}),F?Fe(F):Ni(S.clientX,S.clientY,!1,!0)}gt.x=gt.y=0}};i.addEventListener("pointerup",St),i.addEventListener("pointercancel",St);let At=0,It=qt("#fwd");["pointerdown"].forEach(S=>It.addEventListener(S,F=>{At=1,F.preventDefault()})),["pointerup","pointercancel","pointerleave"].forEach(S=>It.addEventListener(S,()=>At=0)),qt("#jmp").addEventListener("pointerdown",S=>{S.preventDefault(),xt()});function Zt(){let S=qt("#panel form"),F=rt=>S.elements[rt].value.trim(),J=qt("#panel .msg");S.addEventListener("submit",rt=>{if(rt.preventDefault(),F("_honey"))return;let Mt=S.querySelector("[type=submit]");Mt.disabled=!0,Mt.textContent="\u9001\u4FE1\u4E2D\u2026";let Q="\u304A\u540D\u524D: "+F("name")+`
\u4F1A\u793E\u540D: `+(F("org")||"\uFF08\u672A\u8A18\u5165\uFF09")+`
\u30E1\u30FC\u30EB: `+F("mail")+`
\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9: `+F("kind")+`
\u5E0C\u671B\u6642\u671F: `+F("when")+`

\u3054\u76F8\u8AC7\u5185\u5BB9:
`+(F("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"),Vt=()=>{Mt.disabled=!1,Mt.textContent="\u9001\u4FE1\u3059\u308B \u2192",J.className="msg ng",J.innerHTML=`\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u304A\u624B\u6570\u3067\u3059\u304C <a href="mailto:info@aimania.tech?subject=${encodeURIComponent("AI mania inc. \u3078\u306E\u3054\u76F8\u8AC7")}&body=${encodeURIComponent(Q)}">info@aimania.tech</a> \u3078\u30E1\u30FC\u30EB\u3067\u304A\u9001\u308A\u304F\u3060\u3055\u3044\u3002`};fetch("https://formsubmit.co/ajax/info@aimania.tech",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"\u3010AI mania inc.\u3011\u3054\u76F8\u8AC7\uFF08"+F("kind")+"\uFF09",_template:"table",_captcha:"false",\u304A\u540D\u524D:F("name"),\u4F1A\u793E\u540D:F("org")||"\uFF08\u672A\u8A18\u5165\uFF09",email:F("mail"),\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9:F("kind"),\u5E0C\u671B\u6642\u671F:F("when"),\u3054\u76F8\u8AC7\u5185\u5BB9:F("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"})}).then(Ft=>Ft.json()).then(Ft=>{Ft&&String(Ft.success)=="true"?(S.hidden=!0,J.className="msg ok",J.textContent="\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u3054\u76F8\u8AC7\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30E1\u30FC\u30EB\u3067\u3054\u9023\u7D61\u3057\u307E\u3059\u3002",Ce.fx("clear")):Vt()}).catch(Vt)})}let _t=[[Wt.brick,"#D8573F","\u308C\u3093\u304C"],[Wt.plank,"#C08A50","\u6728\u306E\u677F"],[Wt.stone,"#9A9DA4","\u77F3"],[Wt.grass,"#7DB046","\u8349"],[Wt.glass,"#BFE6F5","\u30AC\u30E9\u30B9"],[Wt.con,P.y,"\u9EC4"],[Wt.con,P.b,"\u9752"]],ne=0,Ot=!1,Ct=0,Qt=0,Ie=0,Je=0,Vs=-9,Qi=(S,F)=>"#"+new Gt(S).multiplyScalar(F).getHexString(),Xo=S=>`<svg viewBox="0 0 24 24"><path d="M12 2l9 5-9 5-9-5z" fill="${S}"/><path d="M3 7l9 5v10l-9-5z" fill="${Qi(S,.62)}"/><path d="M21 7l-9 5v10l9-5z" fill="${Qi(S,.38)}"/></svg>`;qt("#tools").innerHTML='<button type="button" class="on" aria-label="\u307B\u308B"><svg viewBox="0 0 24 24"><path d="M4 21l-1-1L14 8l2 2z" fill="#B07A45"/><path d="M7 3c6-1 12 4 14 13l-2 1C16 10 12 7 6 6z" fill="#7CCBEE" stroke="#1D1D1F"/></svg><span>\u307B\u308B</span></button>'+_t.map(S=>`<button type="button" aria-label="${S[2]}\u3092\u7F6E\u304F">${Xo(S[1])}<span>${S[2]}</span></button>`).join("");let ts=S=>{ne=S,Lr("#tools button").forEach((F,J)=>F.classList.toggle("on",S==J))};qt("#tools").addEventListener("click",S=>{let F=S.target.closest("button");F&&ts(Lr("#tools button").indexOf(F))});let Mn=new Ge;{let S=new Tn({color:new Gt(1.6,1.6,1.6)});for(let F=0;F<3;F++)for(let J=-1;J<2;J+=2)for(let rt=-1;rt<2;rt+=2){let Mt=new de(new Le(F==0?1.06:.05,F==1?1.06:.05,F==2?1.06:.05),S);Mt.position.setComponent((F+1)%3,J*.515),Mt.position.setComponent((F+2)%3,rt*.515),Mn.add(Mt)}Mn.visible=!1,a.add(Mn)}{let S=new Ge,F=Mt=>new Ue({color:Mt}),J=new de(new Le(.12,1.25,.12),F("#8A5A36")),rt=new de(new Le(.16,.2,1),F("#7CCBEE"));rt.position.y=.6,S.add(J,rt),S.position.set(0,.25,.42),S.rotation.x=.7,S.traverse(Mt=>Mt.castShadow=!0),M.userData.ar[1].add(S)}let In=new pr,es=new $t;function ns(S,F){es.set(S/innerWidth*2-1,1-F/innerHeight*2),In.setFromCamera(es,o);let J=m.yard.ray(In.ray.origin,In.ray.direction,c.z,{z:c.z+2,y:c.y+2.4}),rt=null,Mt=J?J.t+.6:1e9;if(m.spots.forEach(Vt=>{if(!Vt.m||!Vt.m.visible||Math.abs(Vt.z-c.z)>50)return;let Ft=In.intersectObject(Vt.m)[0];Ft&&Ft.distance<Mt&&(Mt=Ft.distance,rt=Vt)}),rt)return{spot:rt};if(!J)return null;let Q=m.yard.cell(J);return{h:J,c:Q,ok:Q.c.distanceTo(C.set(c.x,c.y+1,c.z))<13.5}}function Ni(S,F,J,rt){let Mt=ns(S,F);if(Mt){if(Mt.spot){if(rt){let Q=E.find(Vt=>Vt.work==Mt.spot.id);Q&&Fe(Q)}return}if(!Mt.ok){rt&&is-Vs>3&&(Vs=is,Nt("\u3082\u3046\u5C11\u3057\u8FD1\u3065\u304F\u3068\u3001\u3055\u308F\u308C\u307E\u3059"));return}if(Je=1,c.a=Math.atan2(Mt.c.c.x-c.x,Mt.c.c.z-c.z),ne==0&&!J){let Q=m.yard.dig(Mt.h);m.yard.mow(Q.c.x,Q.c.y+.5,Q.c.z),Ce.fx("dig"),X(Q.c.x,Q.c.y,Q.c.z,14,.42,Q.m==Wt.grass?"#8C5E3A":Q.col),lt+=10,Q.m==Wt.gem&&(lt+=300,Ce.fx("get"),X(Q.c.x,Q.c.y,Q.c.z,26,.8,Q.col),Nt("\u5149\u308B\u77F3\u3092\u898B\u3064\u3051\u305F\uFF01\u3000+300")),fe()}else{let Q=_t[Math.max(0,ne-1)],Vt=Mt.c.nr,Ft=Mt.c.c.clone(),Me=Mt.c.sz,pe=Math.abs(Vt.x)>.7?Me[0]:Math.abs(Vt.y)>.7?Me[1]:Me[2];if(Ft.addScaledVector(Vt,pe/2+.5),Math.abs(Ft.x-c.x)<.95&&Math.abs(Ft.z-c.z)<.95&&Ft.y>c.y-.4&&Ft.y<c.y+2.2)return;m.yard.add({x:Ft.x,y:Ft.y,z:Ft.z,w:1,h:1,d:1,c:Q[1],m:Q[0],g:0}),Ce.fx("put"),lt+=10,fe()}}}document.addEventListener("click",S=>{let F=S.target.closest("button");F&&S.detail>0&&!F.closest("#panel")&&F.blur()}),i.addEventListener("contextmenu",S=>S.preventDefault()),addEventListener("pointermove",S=>{Ct=S.clientX,Qt=S.clientY,S.pointerType=="mouse"&&(Mn._m=S.target==i)});let vi=0;function Dr(S){if(Je=Math.max(0,Je-S*4.5),Ot&&W=="play"&&!yt&&!b&&(Ie-=S,Ie<=0&&(Ie=.2,Ni(Ct,Qt,Ot==2,!1))),vi-=S,vi<=0&&(vi=.045,Mn.visible=!1,Mn._m&&W=="play"&&!yt&&!b&&!se)){let F=ns(Ct,Qt);i.style.cursor=F&&F.spot?"pointer":F&&F.ok?"crosshair":"",F&&F.ok&&(Mn.visible=!0,Mn.position.copy(F.c.c),Mn.quaternion.copy(F.c.q),Mn.scale.set(...F.c.sz.map(J=>Math.max(J,.12))))}}let Hs=new Y,yi=new Y,oi=new Y,Yn=new Y,Fr=(S,F)=>b||Math.abs(S-c.z+8)<F,Nr=0,Ur=0;addEventListener("pointermove",S=>{Nr=S.clientX/innerWidth-.5,Ur=S.clientY/innerHeight-.5});let is=0,Ws=performance.now(),b=!1,G=[17,11,8,17,14,15,10,15,8,19],ot=fn.map((S,F)=>{let J=document.createElement("button");J.type="button",J.className="pin ovp"+(F%2?" dn":""),J.innerHTML=`<small>${S.n}</small><span>${S.t}</span>`,J.style.setProperty("--c",[P.y,P.sky,P.p,P.b,P.r,P.g,P.p,P.y,P.sky,P.r][F]),J.addEventListener("click",()=>{Z(!1),V(S.id)}),qt("#tags").append(J);let rt=[-6,-33,-60,-95,-121,-144,-158,-203,-250,-279][F];return{b:J,s:S,z:rt,i:F}});function Z(S){S!=b&&(S&&(Ne(),W=="title"&&j(!1,!0)),b=S,kt=0,document.body.classList.toggle("ov",S),Ce.fx("open"),qt("#mapb").textContent=S?"\u3082\u3069\u308B":"\u5168\u4F53\u56F3",fe())}function nt(){ot.forEach(S=>{let F=b;if(F){let J=S.i%2,rt=B;C.set(Xt(S.z)+(rt?J?19:-19:J?20:0),De(S.z)+(rt?2:J?-6:G[S.i]+3),S.z).project(o);let Mt=(C.x*.5+.5)*innerWidth,Q=(-C.y*.5+.5)*innerHeight,Vt=(S.b.offsetWidth||120)/2+6;S.b.style.transform=`translate(${mn(Mt,Vt,innerWidth-Vt)|0}px,${Q+(J&&!rt?16:-12)|0}px) translate(-50%,${J&&!rt?0:-100}%)`}S.b._v!=F&&(S.b._v=F,S.b.classList.toggle("on",F),S.b.tabIndex=F?0:-1),S.b.classList.toggle("nr",F&&S.i==Pt)})}function wt(S){is+=S;let F=is,J=0,rt=0;if(W=="play"&&!yt&&!b&&!se&&mt>.35&&(J=(zt.r||0)-(zt.l||0)+gt.x,rt=(zt.d||0)-(zt.u||0)+gt.y-At,!J&&!rt&&Math.abs(kt)>.2)){let vt=Math.sign(kt);rt=-vt*mn(Math.abs(kt)/3,.4,1.5);let _e=Xt(c.z-vt*2);J=mn((_e-c.x)*.6,-.8,.8),kt-=vt*Math.min(Math.abs(kt),Math.abs(rt)*8.6*S)}let Mt=Math.hypot(J,rt);Mt>1&&Math.abs(kt)<=.2&&(J/=Mt,rt/=Mt);let Q=8.6;c.vx=ai(c.vx||0,J*Q,1-Math.exp(-S*10)),c.vz=ai(c.vz||0,rt*Q,1-Math.exp(-S*10));let Vt=m.yard,Ft=mn(c.x+c.vx*S,-34,34),Me=mn(c.z+c.vz*S,-296,23);m.solids.forEach(vt=>{if(vt[2]>1.45||vt[3])return;let _e=Ft-vt[0],cn=Me-vt[1],Bn=Math.hypot(_e,cn),Ui=vt[2]+.5;Bn<Ui&&Bn>.01&&(Ft=vt[0]+_e/Bn*Ui,Me=vt[1]+cn/Bn*Ui)}),W=="play"&&!Vt.wall(c.x,c.z,c.y)&&(Vt.wall(Ft,c.z,c.y)&&(Ft=c.x),Vt.wall(Ft,Me,c.y)&&(Me=c.z)),c.x=Ft,c.z=Me;let pe=Math.hypot(c.vx,c.vz)/Q,Ye=W=="play"?Vt.floor(c.x,c.z,c.y+1.32):De(c.z);if(c.vy-=26*S,c.y+=c.vy*S,c.y<Ye&&(c.y=c.y<Ye-.02&&c.vy<=0?ai(c.y,Ye,1-Math.exp(-S*24)):Ye,c.y>Ye-.03&&(c.y=Ye),c.vy=0),c.g=Ye,c.y<De(c.z)-20){let vt=fn[Pt];c.z=vt.z,c.x=Xt(c.z),c.y=De(c.z)+7,c.vy=0,kt=0,at=!0,Nt("\u304A\u3063\u3068\uFF01\u3000\u5CF6\u304B\u3089\u843D\u3061\u307E\u3057\u305F")}if(pe>.08){let _e=Math.atan2(c.vx,c.vz)-c.a;_e=Math.atan2(Math.sin(_e),Math.cos(_e)),c.a+=_e*(1-Math.exp(-S*12))}M.position.set(c.x,c.y,c.z),M.rotation.y=c.a,c.walk+=S*Math.max(.4,pe),bc(M,c.walk,pe),c.y>Ye+.1?M.userData.ar.forEach((vt,_e)=>vt.rotation.z=(_e?1:-1)*1.2):M.userData.ar.forEach(vt=>vt.rotation.z=0),Je>0&&(M.userData.ar[1].rotation.x=-2.3*Math.sin(Je*Math.PI)),Dr(S),g(c.z),w.forEach((vt,_e)=>{let cn=b||Math.abs(vt.z-c.z)<62;if(vt.r.visible=cn,!cn)return;let Bn=F*.5+vt.o,Ui=Math.max(0,Math.sin(Bn*1.3));vt.r.position.x=vt.hx+Math.sin(Bn)*1.1,vt.r.position.z=vt.z+Math.cos(Bn*.7)*.8;let Oi=Math.hypot(c.x-vt.r.position.x,c.z-vt.r.position.z);vt.r.rotation.y=Oi<6?Math.atan2(c.x-vt.r.position.x,c.z-vt.r.position.z):Math.sin(Bn*.6)*1.4,bc(vt.r,F+vt.o,Oi<6?0:.5),vt.d=Oi,Oi<6?vt.r.position.y=De(vt.z)+Math.abs(Math.sin(F*6+_e))*.22:vt.r.position.y=De(vt.z)}),m.coins.forEach((vt,_e)=>{vt.visible&&(vt.rotation.y=F*3+_e*.4,Math.abs(vt.position.z-c.z)<1.3&&Math.abs(vt.position.x-c.x)<1.4&&Math.abs(vt.position.y-c.y-.9)<1.7&&W=="play"&&(vt.visible=!1,lt+=100,fe(),Ce.fx("coin"),X(vt.position.x,vt.position.y,vt.position.z,5,.4)))}),m.cards.forEach((vt,_e)=>{!vt.on&&c.z<vt.z+1.6&&W=="play"&&c.z>vt.z-14&&(vt.on=!0,ft++,lt+=200,fe(),Ce.fx("card"),Nt(`<small>No.${_e+1} ${ks[_e][0]}</small>${ks[_e][2]}`,"wd"),ft==10&&setTimeout(()=>{p.visible=!0,Nt("10\u306E\u3053\u3068\u3070\u3001\u305C\u3093\u3076\u96C6\u3081\u305F\uFF01\u3000\u738B\u51A0\u3092\u3069\u3046\u305E","big"),Ce.fx("get"),X(c.x,c.y+2,c.z,80,1.2),lt+=1e3,fe()},900)),vt.t=ai(vt.t,vt.on?1:0,1-Math.exp(-S*5)),vt.g.rotation.y=vt.ry+vt.t*Math.PI*2*(vt.on,1)-(vt.t<.99&&vt.on,0),vt.g.position.y=2.55+Math.sin(F*1.6+_e)*.1+Math.sin(vt.t*Math.PI)*.8}),m.anim.forEach(vt=>vt(F,S,Fr)),qe(S),tt(S,F),m.clouds.position.x=Math.sin(F*.02)*7;let we=B,gn=T.ch*(we?1.25:1),ae=T.cd*(we?1.12:1),Ae=Xt(c.z-12);if(oi.set(ai(c.x,Xt(c.z),.55)+Nr*2.4,c.y*.8+De(c.z-4)*.2+gn-Ur*1.4,c.z+ae),Yn.set(ai(c.x,Ae,.55),c.y+T.cl,c.z-9),Tt&&Tt.id=="gacha"&&yt=="gacha"&&(oi.set(m.gacha.pos.x+(we?0:4),7.4,m.gacha.pos.z+(we?33:25)),Yn.set(m.gacha.pos.x-(we?0:5.2),we?2:7,m.gacha.pos.z)),se&&(!se.w&&yt!=se.p.id?se=null:(oi.copy(se.e),Yn.copy(se.c))),b)if(we)oi.set(48,205,78),Yn.set(0,0,-118);else{let vt=Math.max(1,1.72/o.aspect);oi.set(200*vt,158*vt,-32),Yn.set(0,-4,-129)}if(W=="title"){let vt=Ru?0:F*.1;oi.set(we?20:36+Math.sin(vt)*5,we?30:24+Math.sin(vt*.8)*2.4,we?44:38+Math.cos(vt)*4),Yn.set(we?-6:-41,we?8:2,we?-40:-44)}else mt<1&&(mt=Math.min(1,mt+S/1.9));let xn=at?1:1-Math.exp(-S*(W=="title"?1.4:mt<1?2.2:b?3.4:se?6.5:4.2));Hs.lerp(oi,xn),yi.lerp(Yn,xn),at=!1,o.position.copy(Hs),Rt>0&&(Rt-=S,o.position.x+=Math.sin(F*70)*Rt*.3),o.lookAt(yi),o.updateMatrixWorld(),u.color.copy(T.sc),u.intensity=T.si;let Se=Math.round(c.x/2)*2,Oe=Math.round((c.z-15)/2)*2;u.target.position.set(Se,c.y,Oe);let _n=T.sd.y<.3?C.copy(T.sd).setY(.32).normalize():T.sd;u.position.set(Se+_n.x*95,c.y+_n.y*95,Oe+_n.z*95),l.color.copy(T.hc),l.groundColor.copy(T.gc),l.intensity=T.hi,m.shade.night.value=Math.max(T.night,T.sunset*.55),m.shade.time.value=F;let Mi=b||se||W=="title"?1e4:c.z;m.shade.cut.value.set(Mi,c.y),m.boards.forEach(vt=>vt.visible=vt.position.z<Mi+4.5),m.cards.forEach(vt=>vt.g.visible=vt.z<Mi+7),m.gacha.balls.forEach(vt=>vt.visible=m.gacha.pos.z<Mi+4),m.gacha.knob.visible=m.gacha.pos.z<Mi+6,m.clouds.userData.mat.emissiveIntensity=.18*(1-T.night)+.02,f.intensity=_.intensity=T.night*95,h.intensity=T.night*16,f.position.set(Xt(c.z-10)-5,6,c.z-9),_.position.set(Xt(c.z-3)+5,6,c.z-4),h.position.set(c.x,c.y+3.4,c.z+1.5);let Qe=d.S,Or=d.F;Qe.top.value.copy(T.top),Qe.mid.value.copy(T.mid),Qe.bot.value.copy(T.bot),Qe.sunDir.value.copy(T.sd),Qe.sunCol.value.copy(T.sc),Qe.hero.value.set(c.x,c.y+1,c.z),Qe.fogD.value=b?4e-4:T.fog*(W=="title"?.6:1),(W=="title"||b)&&(Qe.bot.value.set("#9BD3EF"),Qe.mid.value.set("#78C0EB"),Qe.top.value.set("#2C8FDC")),Qe.night.value=T.night,Qe.sunset.value=T.sunset,Qe.wet.value=T.wet,Qe.time.value=F,ht&&(K+=(it?1:-1)*S*(30+Math.abs(K)*1.8),it&&K>420&&(K=420,ht=0),!it&&K<=0&&(K=0,ht=0),!it&&K>150&&(K=150)),Qe.codeR.value=K,Qe.codeOn.value=K>0?1:0,Or.codeOn.value=K>40?1:0,pt=Math.max(0,pt-S*1.8),Or.flash.value=pt*.7,Or.time.value=F,Or.bloom.value=ai(.18,.42,T.night)+(K>40?.2:0);let Xs=0;if(fn.forEach((vt,_e)=>{c.z<=vt.z+3&&(Xs=_e)}),Xs!=Pt&&W=="play"){Pt=Xs;let vt=fn[Xs],_e=qt("#stg");if(_e.innerHTML=`<small>${vt.n}</small><b>${ln(vt.e)}</b><span>${vt.t}</span>`,_e.classList.remove("on"),_e.offsetWidth,_e.classList.add("on"),qt("#h-n").textContent=vt.n,Ce.zone(Xs),vt.id=="contact"&&!ut){ut=!0,Ce.fx("clear");for(let cn=0;cn<9;cn++)setTimeout(()=>{X(Xt(-279)+(cn%3-1)*8,De(-279)+11+cn%2*4,-281,24,1.3),cn%3==0&&Ce.fx("get")},cn*420);setTimeout(()=>{!yt&&!b&&ee("clear")},4600)}}{let vt=0;for(;vt<fn.length-1&&c.z<=fn[vt+1].z;)vt++;let _e=fn[vt],cn=fn[vt+1],Bn=mn((vt+(cn?mn((_e.z-c.z)/(_e.z-cn.z),0,1):0))/(fn.length-1),0,1);qt("#rail").style.setProperty("--p",Bn.toFixed(4)),qt("#rail")._c!=Pt&&(qt("#rail")._c=Pt,Lr("#rail li").forEach((Ui,Oi)=>{Ui.classList.toggle("on",Oi==Pt),Ui.classList.toggle("done",Oi<Pt)}))}Lt(),nt()}let Ut=[];E.forEach(S=>S.z_=S.z);let Et=[...E].sort((S,F)=>F.z-S.z);function Lt(){let S=innerWidth,F=innerHeight,J=null,rt=1e9;Ut.length=0;let Mt=S<760?86:64;if(Et.forEach(Q=>{let Vt=Math.hypot(Q.x-c.x,Q.z-c.z);if(Vt<Q.r&&Q.z<c.z+4){let pe=Vt-(Q.small?0:3);pe<rt&&(rt=pe,J=Q)}C.copy(Q.v).project(o);let Ft=Q.small?24:Q.work?44:62,Me=W=="play"&&!yt&&!b&&!se&&C.z<1&&c.z-Q.z<Ft&&c.z-Q.z>-7&&Math.abs(C.x)<.97&&C.y>-.9&&mt>.5;if(Me){Q.w_||(Q.w_=Q.el.offsetWidth,Q.h_=Q.el.offsetHeight+14);let pe=mn(1.08-(c.z-Q.z)/95,.7,1),Ye=Q.w_*pe/2,we=Q.h_*pe,gn=mn((C.x*.5+.5)*S,Ye+8,S-Ye-8),ae=(-C.y*.5+.5)*F-12;ae-we<Mt||Ut.some(Ae=>Math.abs(Ae[0]-gn)<Ae[2]+Ye+4&&ae-we<Ae[1]&&ae>Ae[1]-Ae[3])?Me=!1:(Ut.push([gn,ae,Ye,we]),Q.sx=gn,Q.sy=ae,Q.el.style.transform=`translate(${gn|0}px,${ae|0}px) translate(-50%,-100%) scale(${pe.toFixed(2)})`)}Q.vis=Me,Q.el._v!=Me&&(Q.el._v=Me,Q.el.classList.toggle("on",Me))}),J!=Tt){Tt&&Tt.el.classList.remove("nr"),Tt=J,Tt&&Tt.el.classList.add("nr");let Q=qt("#act");Q.classList.toggle("on",!!Tt),Tt&&(Q.innerHTML=Rn?`<b>\u306F\u3044\u308B</b>${ln(Tt.l)}`:`<kbd>Enter</kbd>${ln(Tt.l)}`)}qt("#act").classList.toggle("on",!!Tt&&!yt&&!b&&W=="play"),w.forEach(Q=>{let Vt=Q.r.visible&&Q.d<9&&!yt&&!b&&W=="play";Vt&&(C.set(Q.r.position.x,Q.r.position.y+3.1,Q.r.position.z).project(o),Q.el.style.transform=`translate(${mn((C.x*.5+.5)*S,64,S-64)|0}px,${(-C.y*.5+.5)*F|0}px) translate(-50%,-100%)`),Q.el._v!=Vt&&(Q.el._v=Vt,Q.el.classList.toggle("on",Vt))})}qt("#act").addEventListener("click",()=>Tt&&Fe(Tt));let Ht=0,Yt=0,oe=0;function Bt(){requestAnimationFrame(Bt);let S=performance.now(),F=Math.min(.05,(S-Ws)/1e3);if(Ws=S,!document.hidden&&(wt(F),d.render(a,o,A),!Ho.has("shot")&&(Ht+=S-(Bt.p||S),Bt.p=S,Yt++,Yt==45))){let J=Ht/45;Yt=Ht=0,J>24&&oe<5&&(oe++,q*=1.28,$(),oe==3&&(u.shadow.mapSize.set(1024,1024),u.shadow.map&&u.shadow.map.dispose(),u.shadow.map=null))}}window.__w={P:c,step:wt,render:()=>d.render(a,o,A),go(S,F){c.z=S,c.x=Xt(S)+(F||0),c.y=De(S),at=!0},start:j,hit:Ni,aim:ns,setTool:ts,yard:m.yard,open:ee,close:Ne,setCode:bt,spin:Xe,over:Z,code(S){K=S,ht=0,it=S>0?1:0},title(){},info:()=>[t.info.render,m.count,m.yard.n],cam:o,poi:E,skip(){mt=1}},wt(.016),at=!0,wt(.016),d.render(a,o,A),r(100),setTimeout(()=>{qt("#boot").classList.add("rdy");let S=decodeURIComponent(location.hash.slice(1));if(!Ho.has("shot")&&S&&(Kt[S]||fn.some(F=>F.id==S))){let F=fn.find(J=>J.id==(S.startsWith("w-")||S=="list"?"works":Cr.some(rt=>rt.id==S)?"services":S));F&&(c.z=F.z,c.x=Xt(F.z),c.y=De(F.z),dt()),j(!1,!0),Kt[S]&&setTimeout(()=>ee(S),500)}},250),Ho.has("shot")||Bt()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
