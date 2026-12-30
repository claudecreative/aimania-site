(()=>{var Bc=0,al=1,zc=2;var Oi=1,kc=2,Ts=3,Ti=0,on=1,$n=2,Bi=0,As=1,ol=2,ll=3,cl=4,Gc=5;var zi=100,Vc=101,Hc=102,Wc=103,Xc=104,qc=200,Yc=201,$c=202,Zc=203,hl=204,ul=205,Jc=206,Kc=207,jc=208,Qc=209,th=210,eh=211,nh=212,ih=213,sh=214,Jr=0,Kr=1,jr=2,us=3,Qr=4,ta=5,ea=6,na=7,Ca=0,rh=1,ah=2,Tn=0,dl=1,fl=2,pl=3,ml=4,gl=5,_l=6,xl=7;var vl=300,li=301,Ai=302,er=303,nr=304,ia=1e3,Hn=1001,sa=1002,Ae=1003,Ra=1004;var yl=1005;var $e=1006,oh=1007;var ki=1008;var dn=1009,Ml=1010,Sl=1011,ws=1012,Ia=1013,Un=1014,Je=1015,xn=1016,Pa=1017,La=1018,Gi=1020,bl=35902,Tl=35899,Al=1021,wl=1022,On=1023,Xn=1026,Zn=1027,Da=1028,Fa=1029,wi=1030,Na=1031;var Ua=1033,ir=33776,sr=33777,rr=33778,ar=33779,Oa=35840,Ba=35841,za=35842,ka=35843,Ga=36196,Va=37492,Ha=37496,Wa=37488,Xa=37489,or=37490,qa=37491,Ya=37808,$a=37809,Za=37810,Ja=37811,Ka=37812,ja=37813,Qa=37814,to=37815,eo=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,oo=36492,lo=36494,co=36495,ho=36283,uo=36284,lr=36285,fo=36286;var Bs=2300,ra=2301,Yr=2302,jo=2303,Qo=2400,tl=2401,el=2402;var lh=3200;var po=0,ch=1,ci="",Qe="srgb",zs="srgb-linear",ks="linear",be="srgb";var $r=7680;var hh=519,uh=512,dh=513,fh=514,El=515,ph=516,mh=517,Cl=518,Rl=519,gh=35044;var Il="300 es",Mn=2e3,ds=2001;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var du={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(du.Float16Array=Float16Array);function fu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _h(){let i=fs("canvas");return i.style.display="block",i}var cc={},ps=null;function Pl(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function xh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=xh(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=xh(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wn(...i){let t=i.join(" ");t in cc||(cc[t]=!0,ne(...i))}function vh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yh={[Jr]:Jr,[jr]:ea,[Qr]:Qr,[us]:ta,[Kr]:Kr,[ea]:jr,[na]:na,[ta]:us},qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Co=Math.PI/180,aa=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function pu(i,t){return(i%t+t)%t}function Ro(i,t,e){return(1-e)*i+e*t}function mo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ol=class Ol{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;var Kt=Ol,hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],l=n[s+2],p=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],T=r[a+3];if(p!==T||c!==d||h!==m||l!==_){let g=c*d+h*m+l*_+p*T;g<0&&(d=-d,m=-m,_=-_,T=-T,g=-g);let u=1-o;if(g<.9995){let A=Math.acos(g),I=Math.sin(A);u=Math.sin(u*A)/I,o=Math.sin(o*A)/I,c=c*u+d*o,h=h*u+m*o,l=l*u+_*o,p=p*u+T*o}else{c=c*u+d*o,h=h*u+m*o,l=l*u+_*o,p=p*u+T*o;let A=1/Math.sqrt(c*c+h*h+l*l+p*p);c*=A,h*=A,l*=A,p*=A}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],l=n[s+3],p=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+l*p+c*m-h*d,t[e+1]=c*_+l*d+h*p-o*m,t[e+2]=h*_+l*m+o*d-c*p,t[e+3]=l*_-o*p-c*d-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),l=o(s/2),p=o(r/2),d=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*l*p+h*m*_,this._y=h*m*p-d*l*_,this._z=h*l*_+d*m*p,this._w=h*l*p-d*m*_;break;case"YXZ":this._x=d*l*p+h*m*_,this._y=h*m*p-d*l*_,this._z=h*l*_-d*m*p,this._w=h*l*p+d*m*_;break;case"ZXY":this._x=d*l*p-h*m*_,this._y=h*m*p+d*l*_,this._z=h*l*_+d*m*p,this._w=h*l*p-d*m*_;break;case"ZYX":this._x=d*l*p-h*m*_,this._y=h*m*p+d*l*_,this._z=h*l*_-d*m*p,this._w=h*l*p+d*m*_;break;case"YZX":this._x=d*l*p+h*m*_,this._y=h*m*p+d*l*_,this._z=h*l*_-d*m*p,this._w=h*l*p-d*m*_;break;case"XZY":this._x=d*l*p-h*m*_,this._y=h*m*p-d*l*_,this._z=h*l*_+d*m*p,this._w=h*l*p+d*m*_;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],l=e[6],p=e[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(l-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(l-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+l)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+a*o+s*h-r*c,this._y=s*l+a*c+r*o-n*h,this._z=r*l+a*h+n*c-s*o,this._w=a*l-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),l=Math.sin(h);c=Math.sin(c*h)/l,e=Math.sin(e*h)/l,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bl=class Bl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),l=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*h+a*p-o*l,this.y=n+c*l+o*h-r*p,this.z=s+c*p+r*l-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bl.prototype.isVector3=!0;var q=Bl,Io=new q,hc=new hn,zl=class zl{constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],l=n[4],p=n[7],d=n[2],m=n[5],_=n[8],T=s[0],g=s[3],u=s[6],A=s[1],I=s[4],E=s[7],R=s[2],y=s[5],f=s[8];return r[0]=a*T+o*A+c*R,r[3]=a*g+o*I+c*y,r[6]=a*u+o*E+c*f,r[1]=h*T+l*A+p*R,r[4]=h*g+l*I+p*y,r[7]=h*u+l*E+p*f,r[2]=d*T+m*A+_*R,r[5]=d*g+m*I+_*y,r[8]=d*u+m*E+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8];return e*a*l-e*o*h-n*r*l+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],p=l*a-o*h,d=o*c-l*r,m=h*r-a*c,_=e*p+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return t[0]=p*T,t[1]=(s*h-l*n)*T,t[2]=(o*n-s*a)*T,t[3]=d*T,t[4]=(l*e-s*c)*T,t[5]=(s*r-o*e)*T,t[6]=m*T,t[7]=(n*c-h*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Po.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;var ae=zl,Po=new ae,uc=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _u(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:t,whitePoint:n,transfer:ks,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var me=_u();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zi,oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zi===void 0&&(Zi=fs("canvas")),Zi.width=t.width,Zi.height=t.height;let s=Zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xu=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lo(s[a].image)):r.push(Lo(s[a]))}else r=Lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var vu=0,Do=new q,nn=class i extends qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=$e,a=ki,o=On,c=dn,h=i.DEFAULT_ANISOTROPY,l=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=cr(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ia:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ia:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=vl;nn.DEFAULT_ANISOTROPY=1;var kl=class kl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],l=c[4],p=c[8],d=c[1],m=c[5],_=c[9],T=c[2],g=c[6],u=c[10];if(Math.abs(l-d)<.01&&Math.abs(p-T)<.01&&Math.abs(_-g)<.01){if(Math.abs(l+d)<.1&&Math.abs(p+T)<.1&&Math.abs(_+g)<.1&&Math.abs(h+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(h+1)/2,E=(m+1)/2,R=(u+1)/2,y=(l+d)/4,f=(p+T)/4,S=(_+g)/4;return I>E&&I>R?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=y/n,r=f/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=y/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=f/r,s=S/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-_)*(g-_)+(p-T)*(p-T)+(d-l)*(d-l));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(p-T)/A,this.z=(d-l)/A,this.w=Math.acos((h+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;var Ee=kl,la=class extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends la{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gs=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ea=class Ea{constructor(t,e,n,s,r,a,o,c,h,l,p,d,m,_,T,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,l,p,d,m,_,T,g)}set(t,e,n,s,r,a,o,c,h,l,p,d,m,_,T,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=h,u[6]=l,u[10]=p,u[14]=d,u[3]=m,u[7]=_,u[11]=T,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ea().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=a*l,m=a*p,_=o*l,T=o*p;e[0]=c*l,e[4]=-c*p,e[8]=h,e[1]=m+_*h,e[5]=d-T*h,e[9]=-o*c,e[2]=T-d*h,e[6]=_+m*h,e[10]=a*c}else if(t.order==="YXZ"){let d=c*l,m=c*p,_=h*l,T=h*p;e[0]=d+T*o,e[4]=_*o-m,e[8]=a*h,e[1]=a*p,e[5]=a*l,e[9]=-o,e[2]=m*o-_,e[6]=T+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*l,m=c*p,_=h*l,T=h*p;e[0]=d-T*o,e[4]=-a*p,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*l,e[9]=T-d*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*l,m=a*p,_=o*l,T=o*p;e[0]=c*l,e[4]=_*h-m,e[8]=d*h+T,e[1]=c*p,e[5]=T*h+d,e[9]=m*h-_,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*h,_=o*c,T=o*h;e[0]=c*l,e[4]=T-d*p,e[8]=_*p+m,e[1]=p,e[5]=a*l,e[9]=-o*l,e[2]=-h*l,e[6]=m*p+_,e[10]=d-T*p}else if(t.order==="XZY"){let d=a*c,m=a*h,_=o*c,T=o*h;e[0]=c*l,e[4]=-p,e[8]=h*l,e[1]=d*p+T,e[5]=a*l,e[9]=m*p-_,e[2]=_*p-m,e[6]=o*l,e[10]=T*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yu,t,Mu)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),fi.crossVectors(n,pn),fi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),fi.crossVectors(n,pn)),fi.normalize(),Mr.crossVectors(pn,fi),s[0]=fi.x,s[4]=Mr.x,s[8]=pn.x,s[1]=fi.y,s[5]=Mr.y,s[9]=pn.y,s[2]=fi.z,s[6]=Mr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],l=n[1],p=n[5],d=n[9],m=n[13],_=n[2],T=n[6],g=n[10],u=n[14],A=n[3],I=n[7],E=n[11],R=n[15],y=s[0],f=s[4],S=s[8],O=s[12],P=s[1],k=s[5],H=s[9],z=s[13],V=s[2],Q=s[6],nt=s[10],K=s[14],ut=s[3],tt=s[7],dt=s[11],Tt=s[15];return r[0]=a*y+o*P+c*V+h*ut,r[4]=a*f+o*k+c*Q+h*tt,r[8]=a*S+o*H+c*nt+h*dt,r[12]=a*O+o*z+c*K+h*Tt,r[1]=l*y+p*P+d*V+m*ut,r[5]=l*f+p*k+d*Q+m*tt,r[9]=l*S+p*H+d*nt+m*dt,r[13]=l*O+p*z+d*K+m*Tt,r[2]=_*y+T*P+g*V+u*ut,r[6]=_*f+T*k+g*Q+u*tt,r[10]=_*S+T*H+g*nt+u*dt,r[14]=_*O+T*z+g*K+u*Tt,r[3]=A*y+I*P+E*V+R*ut,r[7]=A*f+I*k+E*Q+R*tt,r[11]=A*S+I*H+E*nt+R*dt,r[15]=A*O+I*z+E*K+R*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],l=t[2],p=t[6],d=t[10],m=t[14],_=t[3],T=t[7],g=t[11],u=t[15],A=c*m-h*d,I=o*m-h*p,E=o*d-c*p,R=a*m-h*l,y=a*d-c*l,f=a*p-o*l;return e*(T*A-g*I+u*E)-n*(_*A-g*R+u*y)+s*(_*I-T*R+u*f)-r*(_*E-T*y+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],l=t[10];return e*(a*l-o*h)-n*(r*l-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],p=t[9],d=t[10],m=t[11],_=t[12],T=t[13],g=t[14],u=t[15],A=e*o-n*a,I=e*c-s*a,E=e*h-r*a,R=n*c-s*o,y=n*h-r*o,f=s*h-r*c,S=l*T-p*_,O=l*g-d*_,P=l*u-m*_,k=p*g-d*T,H=p*u-m*T,z=d*u-m*g,V=A*z-I*H+E*k+R*P-y*O+f*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/V;return t[0]=(o*z-c*H+h*k)*Q,t[1]=(s*H-n*z-r*k)*Q,t[2]=(T*f-g*y+u*R)*Q,t[3]=(d*y-p*f-m*R)*Q,t[4]=(c*P-a*z-h*O)*Q,t[5]=(e*z-s*P+r*O)*Q,t[6]=(g*E-_*f-u*I)*Q,t[7]=(l*f-d*E+m*I)*Q,t[8]=(a*H-o*P+h*S)*Q,t[9]=(n*P-e*H-r*S)*Q,t[10]=(_*y-T*E+u*A)*Q,t[11]=(p*E-l*y-m*A)*Q,t[12]=(o*O-a*k-c*S)*Q,t[13]=(e*k-n*O+s*S)*Q,t[14]=(T*I-_*R-g*A)*Q,t[15]=(l*R-p*I+d*A)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,l=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,l*o+n,l*c-s*a,0,h*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,l=a+a,p=o+o,d=r*h,m=r*l,_=r*p,T=a*l,g=a*p,u=o*p,A=c*h,I=c*l,E=c*p,R=n.x,y=n.y,f=n.z;return s[0]=(1-(T+u))*R,s[1]=(m+E)*R,s[2]=(_-I)*R,s[3]=0,s[4]=(m-E)*y,s[5]=(1-(d+u))*y,s[6]=(g+A)*y,s[7]=0,s[8]=(_+I)*f,s[9]=(g-A)*f,s[10]=(1-(d+T))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),c=Ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);let h=1/a,l=1/o,p=1/c;return Cn.elements[0]*=h,Cn.elements[1]*=h,Cn.elements[2]*=h,Cn.elements[4]*=l,Cn.elements[5]*=l,Cn.elements[6]*=l,Cn.elements[8]*=p,Cn.elements[9]*=p,Cn.elements[10]*=p,e.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Mn,c=!1){let h=this.elements,l=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),_,T;if(c)_=r/(a-r),T=a*r/(a-r);else if(o===Mn)_=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===ds)_=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mn,c=!1){let h=this.elements,l=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),_,T;if(c)_=1/(a-r),T=a/(a-r);else if(o===Mn)_=-2/(a-r),T=-(a+r)/(a-r);else if(o===ds)_=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=p,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=_,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ea.prototype.isMatrix4=!0;var _e=Ea,Ji=new q,Cn=new _e,yu=new q(0,0,0),Mu=new q(1,1,1),fi=new q,Mr=new q,pn=new q,fc=new _e,pc=new hn,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],l=s[9],p=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ge(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Su=0,mc=new q,Ki=new hn,ni=new _e,Sr=new q,Ls=new q,bu=new q,Tu=new hn,gc=new q(1,0,0),_c=new q(0,1,0),xc=new q(0,0,1),vc={type:"added"},Au={type:"removed"},ji={type:"childadded",child:null},Fo={type:"childremoved",child:null},No=!0,Uo=!0,un=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new gn,n=new hn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ae}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=No,this.matrixWorldAutoUpdate=Uo,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ls,Sr,this.up):ni.lookAt(Sr,Ls,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(ni),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),ji.child=t,this.dispatchEvent(ji),ji.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Au),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let p=c[h];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),l=a(t.images),p=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uo=t}};un.DEFAULT_UP=new q(0,1,0);var Ze=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},wu={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let T of t.hand.values()){let g=e.getJointPose(T,n),u=this._getHandJoint(h,T);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let l=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],d=l.position.distanceTo(p.position),m=.02,_=.005;h.inputState.pinching&&d>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=pu(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return me.workingToColorSpace(je.copy(this),t),Math.round(ge(je.r*255,0,255))*65536+Math.round(ge(je.g*255,0,255))*256+Math.round(ge(je.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let p=a-o;switch(h=l<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Qe){me.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Ci),Rn.s===0&&(Rn.h=Ci.h),Ci.s===0&&(Ci.h=Rn.h);let n=Ro(Rn.h,Ci.h,e),s=Ro(Rn.s,Ci.s,e),r=Ro(Rn.l,Ci.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Xt;Xt.NAMES=Mh;var Di=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new q,ii=new q,Bo=new q,si=new q,Qi=new q,ts=new q,yc=new q,zo=new q,ko=new q,Go=new q,Vo=new Ee,Ho=new Ee,Wo=new Ee,Hs=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ii.subVectors(n,e),Bo.subVectors(t,e);let a=In.dot(In),o=In.dot(ii),c=In.dot(Bo),h=ii.dot(ii),l=ii.dot(Bo),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(h*c-o*l)*d,_=(a*l-o*c)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vo.setScalar(0),Ho.setScalar(0),Wo.setScalar(0),Vo.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ii.subVectors(t,e),In.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),In.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),ts.subVectors(r,n),zo.subVectors(t,n);let c=Qi.dot(zo),h=ts.dot(zo);if(c<=0&&h<=0)return e.copy(n);ko.subVectors(t,s);let l=Qi.dot(ko),p=ts.dot(ko);if(l>=0&&p<=l)return e.copy(s);let d=c*p-l*h;if(d<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),e.copy(n).addScaledVector(Qi,a);Go.subVectors(t,r);let m=Qi.dot(Go),_=ts.dot(Go);if(_>=0&&m<=_)return e.copy(r);let T=m*h-c*_;if(T<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(n).addScaledVector(ts,o);let g=l*_-m*p;if(g<=0&&p-l>=0&&m-_>=0)return yc.subVectors(r,s),o=(p-l)/(p-l+(m-_)),e.copy(s).addScaledVector(yc,o);let u=1/(g+T+d);return a=T*u,o=d*u,e.copy(n).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(t.matrixWorld),this.union(br)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ds),Tr.subVectors(this.max,Ds),es.subVectors(t.a,Ds),ns.subVectors(t.b,Ds),is.subVectors(t.c,Ds),!Xo(Eu,es,ns,is,Tr)))return!1;pi.subVectors(ns,es),mi.subVectors(is,ns),Ri.subVectors(es,is);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ri.z,Ri.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ri.z,0,-Ri.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ri.y,Ri.x,0];return Xo(e,es,ns,is,Tr)?(Ar.crossVectors(pi,mi),e=[Ar.x,Ar.y,Ar.z],Xo(e,es,ns,is,Tr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new q,new q,new q,new q,new q,new q,new q,new q],Pn=new q,br=new Yn,es=new q,ns=new q,is=new q,pi=new q,mi=new q,Ri=new q,Ds=new q,Tr=new q,Ar=new q,Ii=new q,Eu=[1,0,0,0,1,0,0,0,1];function Xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),c=t.dot(Ii),h=e.dot(Ii),l=n.dot(Ii);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var Be=new q,wr=new Kt,Cu=0,en=class extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?Ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gu(t,this.array)}};var _s=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xs=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ru=new Yn,Fs=new q,qo=new q,_i=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ru.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(qo)),this.expandByPoint(Fs.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Iu=0,yn=new _e,Yo=new un,ss=new q,mn=new Yn,Ns=new Yn,Gn=new q,Er=new q,Cr=new q,Sn=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?xs:_s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,mn.min),Cr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Er),this.boundingBox.expandByPoint(Cr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Er.addVectors(mn.min,Ns.min),Cr.addVectors(mn.max,Ns.max),mn.expandByPoint(Er),mn.expandByPoint(Cr)):(mn.expandByPoint(Ns.min),mn.expandByPoint(Ns.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)Gn.fromBufferAttribute(o,h),c&&(ss.fromBufferAttribute(t,h),Gn.add(ss)),s=Math.max(s,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new q,c[O]=new q;let l=new q,p=new q,d=new q,m=new Kt,_=new Kt,T=new Kt,g=new q,u=new q;function A(O,P,k){h[O]=h[P]=h[k]=1,l.fromBufferAttribute(n,O),p.fromBufferAttribute(n,P),d.fromBufferAttribute(n,k),m.fromBufferAttribute(r,O),_.fromBufferAttribute(r,P),T.fromBufferAttribute(r,k),p.sub(l),d.sub(l),_.sub(m),T.sub(m);let H=1/(_.x*T.y-T.x*_.y);isFinite(H)&&(g.copy(p).multiplyScalar(T.y).addScaledVector(d,-_.y).multiplyScalar(H),u.copy(d).multiplyScalar(_.x).addScaledVector(p,-T.x).multiplyScalar(H),o[O].add(g),o[P].add(g),o[k].add(g),c[O].add(u),c[P].add(u),c[k].add(u))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let O=0,P=I.length;O<P;++O){let k=I[O],H=k.start,z=k.count;for(let V=H,Q=Math.min(t.count,H+z);V<Q;V+=3)A(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let E=new q,R=new q,y=new q,f=new q;function S(O){y.fromBufferAttribute(s,O),f.copy(y);let P=o[O];E.copy(P),E.sub(y.multiplyScalar(y.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(f.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(f,E).normalize()),R.crossVectors(f,P);let H=R.dot(c[O])<0?-1:1;a.setXYZW(O,E.x,E.y,E.z,H)}for(let O=0,P=n.count;O<P;++O)h[O]&&S(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,a=new q,o=new q,c=new q,h=new q,l=new q,p=new q;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),T=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,g),l.subVectors(a,r),p.subVectors(s,r),l.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,g),o.add(l),c.add(l),h.add(l),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),l.subVectors(a,r),p.subVectors(s,r),l.cross(p),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gn.fromBufferAttribute(t,e),Gn.normalize(),t.setXYZ(e,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function t(o,c){let h=o.array,l=o.itemSize,p=o.normalized,d=new h.constructor(c.length*l),m=0,_=0;for(let T=0,g=c.length;T<g;T++){o.isInterleavedBufferAttribute?m=c[T]*o.data.stride+o.offset:m=c[T]*l;for(let u=0;u<l;u++)d[_++]=h[m++]}return new en(d,l,p)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let l=0,p=h.length;l<p;l++){let d=h[l],m=t(d,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let p=0,d=h.length;p<d;p++){let m=h[p];l.push(m.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],p=r[h];for(let d=0,m=p.length;d<m;d++)l.push(p[d].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,l=a.length;h<l;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=new q,Pu=new q,Lu=new ae,Ln=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$o.subVectors(n,e).cross(Pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lu.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Du=0,xi=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=As,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hl,this.blendDst=ul,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ai=new q,Zo=new q,Rr=new q,Ir=new q,ha=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),Ir.copy(this.origin).sub(Zo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rr),o=Ir.dot(this.direction),c=-Ir.dot(Rr),h=Ir.lengthSq(),l=Math.abs(1-a*a),p,d,m,_;if(l>0)if(p=a*c-o,d=a*o-c,_=r*l,p>=0)if(d>=-_)if(d<=_){let T=1/l;p*=T,d*=T,m=p*(p+a*d+2*o)+d*(a*p+d+2*c)+h}else d=r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*c)+h;else d=-r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*c)+h;else d<=-_?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+d*(d+2*c)+h):d<=_?(p=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+h):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+d*(d+2*c)+h);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Zo).addScaledVector(Rr,d),m}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,l=1/this.direction.y,p=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),l>=0?(r=(t.min.y-d.y)*l,a=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,a=(t.min.y-d.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-d.z)*p,c=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,c=(t.min.z-d.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,l=o.z,p=t.x-a.x,d=t.y-a.y,m=t.z-a.z,_=e.x-a.x,T=e.y-a.y,g=e.z-a.z,u=n.x-a.x,A=n.y-a.y,I=n.z-a.z,E=Math.abs(c),R=Math.abs(h),y=Math.abs(l),f,S,O,P,k,H,z,V,Q,nt,K,ut;if(E>=R&&E>=y?(O=c,H=p,Q=_,ut=u,c>=0?(f=h,S=l,P=d,k=m,z=T,V=g,nt=A,K=I):(f=l,S=h,P=m,k=d,z=g,V=T,nt=I,K=A)):R>=y?(O=h,H=d,Q=T,ut=A,h>=0?(f=l,S=c,P=m,k=p,z=g,V=_,nt=I,K=u):(f=c,S=l,P=p,k=m,z=_,V=g,nt=u,K=I)):(O=l,H=m,Q=g,ut=I,l>=0?(f=c,S=h,P=p,k=d,z=_,V=T,nt=u,K=A):(f=h,S=c,P=d,k=p,z=T,V=_,nt=A,K=u)),O===0)return null;let tt=f/O,dt=S/O,Tt=1/O,Rt=P-tt*H,Qt=k-dt*H,ct=z-tt*Q,Lt=V-dt*Q,Ut=nt-tt*ut,Vt=K-dt*ut,mt=Ut*Lt-Vt*ct,Ht=Rt*Vt-Qt*Ut,fe=ct*Qt-Lt*Rt;if(s){if(mt<0||Ht<0||fe<0)return null}else if((mt<0||Ht<0||fe<0)&&(mt>0||Ht>0||fe>0))return null;let Wt=mt+Ht+fe;if(Wt===0)return null;let ie=Tt*(mt*H+Ht*Q+fe*ut);return(Wt>0?ie<0:ie>0)?null:this.at(ie/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mc=new _e,Pi=new ha,Pr=new _i,Sc=new q,Lr=new q,Dr=new q,Fr=new q,bc=new q,Tc=new q,Ac=new q,Nr=new Kt,Ur=new Kt,Or=new Kt,Jo=new Ee,Br=new Ee,wc=new q,zr=new q,Me=class extends un{constructor(t=new Sn,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Br.setScalar(0);for(let h=0,l=a.length;h<l;h++){let p=c[h];p!==0&&(Jo.fromBufferAttribute(a[h],e),o?Br.addScaledVector(Jo,p):Br.addScaledVector(Jo.sub(n),p))}n.add(Br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Pr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Pr,Sc)===null||Pi.origin.distanceToSquared(Sc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,T=d.length;_<T;_++){let g=d[_],u=a[g.materialIndex],A=Math.max(g.start,m.start),I=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let E=A,R=I;E<R;E+=3){let y=o.getX(E),f=o.getX(E+1),S=o.getX(E+2);s=kr(this,u,t,n,h,l,p,y,f,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),T=Math.min(o.count,m.start+m.count);for(let g=_,u=T;g<u;g+=3){let A=o.getX(g),I=o.getX(g+1),E=o.getX(g+2);s=kr(this,a,t,n,h,l,p,A,I,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,T=d.length;_<T;_++){let g=d[_],u=a[g.materialIndex],A=Math.max(g.start,m.start),I=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let E=A,R=I;E<R;E+=3){let y=E,f=E+1,S=E+2;s=kr(this,u,t,n,h,l,p,y,f,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),T=Math.min(c.count,m.start+m.count);for(let g=_,u=T;g<u;g+=3){let A=g,I=g+1,E=g+2;s=kr(this,a,t,n,h,l,p,A,I,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fu(i,t,e,n,s,r,a,o){let c;if(t.side===on?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ti,o),c===null)return null;zr.copy(o),zr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(zr);return h<e.near||h>e.far?null:{distance:h,point:zr.clone(),object:i}}function kr(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,Lr),i.getVertexAttribute("position",c,Dr),i.getVertexAttribute("position",h,Fr);let l=Fu(i,t,e,n,Lr,Dr,Fr,wc);if(l){let p=new q;Hs.getBarycoord(wc,Lr,Dr,Fr,p),s&&(i.getVertexAttribute("uv",o,Nr),i.getVertexAttribute("uv",c,Ur),i.getVertexAttribute("uv",h,Or),l.uv=new Kt().addScaledVector(Nr,p.x).addScaledVector(Ur,p.y).addScaledVector(Or,p.z)),r&&(i.getVertexAttribute("uv1",o,Nr),i.getVertexAttribute("uv1",c,Ur),i.getVertexAttribute("uv1",h,Or),l.uv1=new Kt().addScaledVector(Nr,p.x).addScaledVector(Ur,p.y).addScaledVector(Or,p.z)),a&&(i.getVertexAttribute("normal",o,bc),i.getVertexAttribute("normal",c,Tc),i.getVertexAttribute("normal",h,Ac),l.normal=new q().addScaledVector(bc,p.x).addScaledVector(Tc,p.y).addScaledVector(Ac,p.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new q,materialIndex:0};Hs.getNormal(Lr,Dr,Fr,d.normal),l.face=d,l.barycoord=p}return l}var Ws=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Ae,l=Ae,p,d){super(null,a,o,c,h,l,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rs=new _e,Ec=new _e,Gr=[],Cc=new Yn,Nu=new _e,Us=new Me,Os=new _i,vi=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Cc.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(Cc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Os.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),t.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Ec.multiplyMatrices(n,rs),Us.matrixWorld=Ec,Us.raycast(t,Gr);for(let a=0,o=Gr.length;a<o;a++){let c=Gr[a];c.instanceId=r,c.object=this,e.push(c)}Gr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,Da,Je));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Li=new _i,Uu=new Kt(.5,.5),Vr=new q,yi=class{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],l=r[4],p=r[5],d=r[6],m=r[7],_=r[8],T=r[9],g=r[10],u=r[11],A=r[12],I=r[13],E=r[14],R=r[15];if(s[0].setComponents(h-a,m-l,u-_,R-A).normalize(),s[1].setComponents(h+a,m+l,u+_,R+A).normalize(),s[2].setComponents(h+o,m+p,u+T,R+I).normalize(),s[3].setComponents(h-o,m-p,u-T,R-I).normalize(),n)s[4].setComponents(c,d,g,E).normalize(),s[5].setComponents(h-c,m-d,u-g,R-E).normalize();else if(s[4].setComponents(h-c,m-d,u-g,R-E).normalize(),e===Mn)s[5].setComponents(h+c,m+d,u+g,R+E).normalize();else if(e===ds)s[5].setComponents(c,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let e=Uu.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rc=new _e,ua=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yi),n[s].setFromProjectionMatrix(Rc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Xs=class extends nn{constructor(t=[],e=li,n,s,r,a,o,c,h,l){super(t,e,n,s,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fi=class extends nn{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends nn{constructor(t,e,n=Un,s,r,a,o=Ae,c=Ae,h,l=Xn,p=1){if(l!==Xn&&l!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,a,o,c,l,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qs=class extends Fn{constructor(t,e=Un,n=li,s,r,a=Ae,o=Ae,c,h=Xn){let l={width:t,height:t,depth:1},p=[l,l,l,l,l,l];super(t,t,e,n,s,r,a,o,c,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ys=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class i extends Sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],l=[],p=[],d=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(p,2));function _(T,g,u,A,I,E,R,y,f,S,O){let P=E/f,k=R/S,H=E/2,z=R/2,V=y/2,Q=f+1,nt=S+1,K=0,ut=0,tt=new q;for(let dt=0;dt<nt;dt++){let Tt=dt*k-z;for(let Rt=0;Rt<Q;Rt++){let Qt=Rt*P-H;tt[T]=Qt*A,tt[g]=Tt*I,tt[u]=V,h.push(tt.x,tt.y,tt.z),tt[T]=0,tt[g]=0,tt[u]=y>0?1:-1,l.push(tt.x,tt.y,tt.z),p.push(Rt/f),p.push(1-dt/S),K+=1}}for(let dt=0;dt<S;dt++)for(let Tt=0;Tt<f;Tt++){let Rt=d+Tt+Q*dt,Qt=d+Tt+Q*(dt+1),ct=d+(Tt+1)+Q*(dt+1),Lt=d+(Tt+1)+Q*dt;c.push(Rt,Qt,Lt),c.push(Qt,ct,Lt),ut+=6}o.addGroup(m,ut,O),m+=ut,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ys=class i extends Sn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],p=[],d=[],m=[],_=0,T=[],g=n/2,u=0;A(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(l),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(m,2));function A(){let E=new q,R=new q,y=0,f=(e-t)/n;for(let S=0;S<=r;S++){let O=[],P=S/r,k=P*(e-t)+t;for(let H=0;H<=s;H++){let z=H/s,V=z*c+o,Q=Math.sin(V),nt=Math.cos(V);R.x=k*Q,R.y=-P*n+g,R.z=k*nt,p.push(R.x,R.y,R.z),E.set(Q,f,nt).normalize(),d.push(E.x,E.y,E.z),m.push(z,1-P),O.push(_++)}T.push(O)}for(let S=0;S<s;S++)for(let O=0;O<r;O++){let P=T[O][S],k=T[O+1][S],H=T[O+1][S+1],z=T[O][S+1];(t>0||O!==0)&&(l.push(P,k,z),y+=3),(e>0||O!==r-1)&&(l.push(k,H,z),y+=3)}h.addGroup(u,y,0),u+=y}function I(E){let R=_,y=new Kt,f=new q,S=0,O=E===!0?t:e,P=E===!0?1:-1;for(let H=1;H<=s;H++)p.push(0,g*P,0),d.push(0,P,0),m.push(.5,.5),_++;let k=_;for(let H=0;H<=s;H++){let V=H/s*c+o,Q=Math.cos(V),nt=Math.sin(V);f.x=O*nt,f.y=g*P,f.z=O*Q,p.push(f.x,f.y,f.z),d.push(0,P,0),y.x=Q*.5+.5,y.y=nt*.5*P+.5,m.push(y.x,y.y),_++}for(let H=0;H<s;H++){let z=R+H,V=k+H;E===!0?l.push(V,V+1,z):l.push(V+1,V,z),S+=3}h.addGroup(u,S,E===!0?1:2),u+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var da=class i extends Sn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),l(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let I=new q,E=new q,R=new q;for(let y=0;y<e.length;y+=3)m(e[y+0],I),m(e[y+1],E),m(e[y+2],R),c(I,E,R,A)}function c(A,I,E,R){let y=R+1,f=[];for(let S=0;S<=y;S++){f[S]=[];let O=A.clone().lerp(E,S/y),P=I.clone().lerp(E,S/y),k=y-S;for(let H=0;H<=k;H++)H===0&&S===y?f[S][H]=O:f[S][H]=O.clone().lerp(P,H/k)}for(let S=0;S<y;S++)for(let O=0;O<2*(y-S)-1;O++){let P=Math.floor(O/2);O%2===0?(d(f[S][P+1]),d(f[S+1][P]),d(f[S][P])):(d(f[S][P+1]),d(f[S+1][P+1]),d(f[S+1][P]))}}function h(A){let I=new q;for(let E=0;E<r.length;E+=3)I.x=r[E+0],I.y=r[E+1],I.z=r[E+2],I.normalize().multiplyScalar(A),r[E+0]=I.x,r[E+1]=I.y,r[E+2]=I.z}function l(){let A=new q;for(let I=0;I<r.length;I+=3){A.x=r[I+0],A.y=r[I+1],A.z=r[I+2];let E=g(A)/2/Math.PI+.5,R=u(A)/Math.PI+.5;a.push(E,1-R)}_(),p()}function p(){for(let A=0;A<a.length;A+=6){let I=a[A+0],E=a[A+2],R=a[A+4],y=Math.max(I,E,R),f=Math.min(I,E,R);y>.9&&f<.1&&(I<.2&&(a[A+0]+=1),E<.2&&(a[A+2]+=1),R<.2&&(a[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function m(A,I){let E=A*3;I.x=t[E+0],I.y=t[E+1],I.z=t[E+2]}function _(){let A=new q,I=new q,E=new q,R=new q,y=new Kt,f=new Kt,S=new Kt;for(let O=0,P=0;O<r.length;O+=9,P+=6){A.set(r[O+0],r[O+1],r[O+2]),I.set(r[O+3],r[O+4],r[O+5]),E.set(r[O+6],r[O+7],r[O+8]),y.set(a[P+0],a[P+1]),f.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),R.copy(A).add(I).add(E).divideScalar(3);let k=g(R);T(y,P+0,A,k),T(f,P+2,I,k),T(S,P+4,E,k)}}function T(A,I,E,R){R<0&&A.x===1&&(a[I]=A.x-1),E.x===0&&E.z===0&&(a[I]=R/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function u(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var $s=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Nn=class i extends Sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,l=c+1,p=t/o,d=e/c,m=[],_=[],T=[],g=[];for(let u=0;u<l;u++){let A=u*d-a;for(let I=0;I<h;I++){let E=I*p-r;_.push(E,-A,0),T.push(0,0,1),g.push(I/o),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let A=0;A<o;A++){let I=A+h*u,E=A+h*(u+1),R=A+1+h*(u+1),y=A+1+h*u;m.push(I,E,y),m.push(E,R,y)}this.setIndex(m),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(T,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Vi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ic(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ic(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=Vi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ic(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ou(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Sh={clone:Vi,merge:sn},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ke=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pa=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function as(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Mi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Mi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qo,endingEnd:Qo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tl:r=t,o=2*e-n;break;case el:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tl:a=t,c=2*n-e;break;case el:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),T=_*_,g=T*_,u=-d*g+2*d*T-d*_,A=(1+d)*g+(-1.5-2*d)*T+(-.5+d)*_+1,I=(-1-m)*g+(1.5+m)*T+.5*_,E=m*g-m*T;for(let R=0;R!==o;++R)r[R]=u*a[l+R]+A*a[h+R]+I*a[c+R]+E*a[p+R];return r}},_a=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=(n-e)/(s-e),p=1-l;for(let d=0;d!==o;++d)r[d]=a[h+d]*p+a[c+d]*l;return r}},xa=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},va=class extends Mi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=this.inTangents,p=this.outTangents;if(!l||!p){let _=(n-e)/(s-e),T=1-_;for(let g=0;g!==o;++g)r[g]=a[h+g]*T+a[c+g]*_;return r}let d=o*2,m=t-1;for(let _=0;_!==o;++_){let T=a[h+_],g=a[c+_],u=m*d+_*2,A=p[u],I=p[u+1],E=t*d+_*2,R=l[E],y=l[E+1],f=Gu(n,e,A,R,s);r[_]=bh(f,T,I,y,g)}return r}};function bh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ku(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=ku(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=as(e,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:as(t.times,Array),values:as(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Hr(t.settings)&&(n.settings={inTangents:as(t.settings.inTangents,Array),outTangents:as(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case ra:e=this.InterpolantFactoryMethodLinear;break;case Yr:e=this.InterpolantFactoryMethodSmooth;break;case jo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return Yr;case this.InterpolantFactoryMethodBezier:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Hr(this.settings)&&(Pc(this.settings.inTangents,t),Pc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Hr(this.settings)&&(Lc(this.settings.inTangents,t),Lc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ee("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&fu(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){ee("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],l=t[o+1];if(h!==l&&(o!==1||h!==t[0]))if(s)c=!0;else{let p=o*n,d=p-n,m=p+n;for(let _=0;_!==n;++_){let T=e[p+_];if(T!==e[d+_]||T!==e[m+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Hr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ra;var Si=class extends _n{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Bs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="color";var Ma=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="number";var Sa=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let l=h+o;h!==l;h+=4)hn.slerpFlat(r,0,a,h-o,a,h,c);return r}},Zs=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends _n{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Bs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="vector";var Zr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Dc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Dc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ta=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,p){return h.push(l,p),this},this.removeHandler=function(l){let p=h.indexOf(l);return p!==-1&&h.splice(p,2),this},this.getHandler=function(l){for(let p=0,d=h.length;p<d;p+=2){let m=h[p],_=h[p+1];if(m.global&&(m.lastIndex=0),m.test(l))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Th=new Ta,Ms=class{constructor(t){this.manager=t!==void 0?t:Th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=new WeakMap,Aa=class extends Ms{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Zr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=os.get(a);p===void 0&&(p=[],os.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=fs("img");function c(){l(),e&&e(this);let p=os.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onLoad&&m.onLoad(this)}os.delete(this),r.manager.itemEnd(t)}function h(p){l(),s&&s(p),Zr.remove(`image:${t}`);let d=os.get(this)||[];for(let m=0;m<d.length;m++){let _=d[m];_.onError&&_.onError(p)}os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Js=class extends Ms{constructor(t){super(t)}load(t,e,n,s){let r=new nn,a=new Aa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ss=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ks=class extends Ss{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ko=new _e,Fc=new q,Nc=new q,js=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Nc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ko,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ds||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wr=new q,Xr=new hn,Vn=new q,Qs=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wr,Xr,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wr,Xr,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wr,Xr,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gi=new q,Uc=new Kt,Oc=new Kt,tn=class extends Qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Uc,Oc),e.subVectors(Oc,Uc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nl=class extends js{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},Ni=class extends Ss{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ui=class extends Qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},il=class extends js{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new il}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ls=-90,cs=1,bs=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(ls,cs,t,e);s.layers=this.layers,this.add(s);let r=new tn(ls,cs,t,e);r.layers=this.layers,this.add(r);let a=new tn(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new tn(ls,cs,t,e);o.layers=this.layers,this.add(o);let c=new tn(ls,cs,t,e);c.layers=this.layers,this.add(c);let h=new tn(ls,cs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,l]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(p,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},wa=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fl="\\[\\]\\.:\\/",Vu=new RegExp("["+Fl+"]","g"),Nl="[^"+Fl+"]",Hu="[^"+Fl.replace("\\.","")+"]",Wu=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Xu=/(WCOD+)?/.source.replace("WCOD",Hu),qu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Yu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),$u=new RegExp("^"+Wu+Xu+qu+Yu+"$"),Zu=["material","materials","bones","map"],qr=["__proto__","constructor","prototype"],sl=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vu,"")}static parseTrackName(t){let e=$u.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(qr.includes(n)||qr.includes(e.objectIndex)||qr.includes(s)||qr.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=sl;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i0=new Float32Array(1);var Gl=class Gl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gl.prototype.isMatrix2=!0;var rl=Gl;function Ul(i,t,e,n){let s=Ju(n);switch(e){case Al:return i*t;case Da:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case wi:return i*t*2/s.components*s.byteLength;case Na:return i*t*2/s.components*s.byteLength;case wl:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Ua:return i*t*4/s.components*s.byteLength;case ir:case sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:case ka:return Math.max(i,16)*Math.max(t,8)/4;case Oa:case za:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case Va:case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ha:case or:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lr:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ju(i){switch(i){case dn:case Ml:return{byteLength:1,components:1};case ws:case Sl:case xn:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case Un:case Ia:case Je:return{byteLength:4,components:1};case bl:case Tl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sd(i){let t=new WeakMap;function e(c,h){let l=c.array,p=c.usage,d=l.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,l,p),c.onUploadCallback();let _;if(l instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)_=i.HALF_FLOAT;else if(l instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)_=i.SHORT;else if(l instanceof Uint32Array)_=i.UNSIGNED_INT;else if(l instanceof Int32Array)_=i.INT;else if(l instanceof Int8Array)_=i.BYTE;else if(l instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:_,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,h,l){let p=h.array,d=h.updateRanges;if(i.bindBuffer(l,c),d.length===0)i.bufferSubData(l,0,p);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let T=d[m],g=d[_];g.start<=T.start+T.count+1?T.count=Math.max(T.count,g.start+g.count-T.start):(++m,d[m]=g)}d.length=m+1;for(let _=0,T=d.length;_<T;_++){let g=d[_];i.bufferSubData(l,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=t.get(c);if(l===void 0)t.set(c,e(c,h));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,h),l.version=c.version}}return{get:r,remove:a,update:o}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ad=`#ifdef USE_ALPHAHASH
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
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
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
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cd=`#define PI 3.141592653589793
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
} // validated`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jd=`#ifdef USE_ANISOTROPY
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ef=`PhysicalMaterial material;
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
#endif`,nf=`uniform sampler2D dfgLUT;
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
}`,sf=`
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,of=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mf=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vf=`#if defined( USE_MORPHCOLORS )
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
#endif`,yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`#ifdef USE_MORPHTARGETS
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
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cf=`#ifdef USE_NORMALMAP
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
#endif`,Rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,If=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wf=`float getShadowMask() {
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ap=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform float backgroundBlurriness;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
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
}`,xp=`uniform vec3 diffuse;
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
}`,vp=`#include <common>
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,Sp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,wp=`#define NORMAL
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
}`,Ep=`#define PHONG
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
}`,Cp=`#define PHONG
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
}`,Rp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Pp=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Dp=`uniform float size;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:rd,alphahash_pars_fragment:ad,alphamap_fragment:od,alphamap_pars_fragment:ld,alphatest_fragment:cd,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:dd,batching_pars_vertex:fd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:_d,iridescence_fragment:xd,bumpmap_pars_fragment:vd,clipping_planes_fragment:yd,clipping_planes_pars_fragment:Md,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:bd,color_fragment:Td,color_pars_fragment:Ad,color_pars_vertex:wd,color_vertex:Ed,common:Cd,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Id,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Dd,colorspace_fragment:Fd,colorspace_pars_fragment:Nd,envmap_fragment:Ud,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Jd,envmap_vertex:kd,fog_vertex:Gd,fog_pars_vertex:Vd,fog_fragment:Hd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:$d,lights_pars_begin:Zd,lights_toon_fragment:Kd,lights_toon_pars_fragment:jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:tf,lights_physical_fragment:ef,lights_physical_pars_fragment:nf,lights_fragment_begin:sf,lights_fragment_maps:rf,lights_fragment_end:af,lightprobes_pars_fragment:of,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:cf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:uf,map_fragment:df,map_pars_fragment:ff,map_particle_fragment:pf,map_particle_pars_fragment:mf,metalnessmap_fragment:gf,metalnessmap_pars_fragment:_f,morphinstance_vertex:xf,morphcolor_vertex:vf,morphnormal_vertex:yf,morphtarget_pars_vertex:Mf,morphtarget_vertex:Sf,normal_fragment_begin:bf,normal_fragment_maps:Tf,normal_pars_fragment:Af,normal_pars_vertex:wf,normal_vertex:Ef,normalmap_pars_fragment:Cf,clearcoat_normal_fragment_begin:Rf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Pf,iridescence_pars_fragment:Lf,opaque_fragment:Df,packing:Ff,premultiplied_alpha_fragment:Nf,project_vertex:Uf,dithering_fragment:Of,dithering_pars_fragment:Bf,roughnessmap_fragment:zf,roughnessmap_pars_fragment:kf,shadowmap_pars_fragment:Gf,shadowmap_pars_vertex:Vf,shadowmap_vertex:Hf,shadowmask_pars_fragment:Wf,skinbase_vertex:Xf,skinning_pars_vertex:qf,skinning_vertex:Yf,skinnormal_vertex:$f,specularmap_fragment:Zf,specularmap_pars_fragment:Jf,tonemapping_fragment:Kf,tonemapping_pars_fragment:jf,transmission_fragment:Qf,transmission_pars_fragment:tp,uv_pars_fragment:ep,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:sp,background_vert:rp,background_frag:ap,backgroundCube_vert:op,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:up,depth_frag:dp,distance_vert:fp,distance_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:_p,linedashed_frag:xp,meshbasic_vert:vp,meshbasic_frag:yp,meshlambert_vert:Mp,meshlambert_frag:Sp,meshmatcap_vert:bp,meshmatcap_frag:Tp,meshnormal_vert:Ap,meshnormal_frag:wp,meshphong_vert:Ep,meshphong_frag:Cp,meshphysical_vert:Rp,meshphysical_frag:Ip,meshtoon_vert:Pp,meshtoon_frag:Lp,points_vert:Dp,points_frag:Fp,shadow_vert:Np,shadow_frag:Up,sprite_vert:Op,sprite_frag:Bp},dr=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=$e),new bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new bs(1,10,null),this._boxMesh=new Me(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===li||t.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ah(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vo(i,t,e){return new dr(i,{minFilter:ki,generateMipmaps:t,type:xn,colorSpace:zs,depthBuffer:e})}function Cs(i,t,e){return new bn({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:on,blending:Bi,depthTest:!1,depthWrite:!1})}function Ah(i){return Cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wh(i){return Cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zp=256,Eh=256,kp=512,Wl=class{constructor(t){this._cubeMapGenerator=new xo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(mo(6/r),16),zp),o=Math.min(2*a,Eh),c=2/o,h=2/a,l=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=vo(a,!1,!1),n.texture.minFilter=$e);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gp());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===li||t.mapping===Ai?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mo(s),Eh),kp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gp(){return Cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Kn={basic:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:sn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:sn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Xt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:sn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:sn([Ot.points,Ot.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:sn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:sn([Ot.common,Ot.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:sn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:sn([Ot.sprite,Ot.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:sn([Ot.common,Ot.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:sn([Ot.lights,Ot.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Kn.physical={uniforms:sn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var go={r:0,b:0,g:0},Vp=new _e,Yh=new ae;Yh.set(-1,0,0,0,1,0,0,0,1);function Hp(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,c,h,l=null,p=0,d=null,m=new WeakMap,_=null;function T(R){let y=R.isScene===!0?R.background:null;if(y&&y.isTexture){let f=y.mapping;(f===li||f===Ai||f===er||f===nr)&&R.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(R):y=t.get(y)}return y}function g(R){let y=R.background,f=m.get(R);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(R,f));let S=R.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==S){let O=y.image;if(!(O&&(y.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;_===null&&(_=new Wl(i)),f.renderTarget=_.fromTexture(y,S,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=S}return f.renderTarget.texture}function u(R){let y=!1,f=T(R);f===null?I(a,o):f&&f.isColor&&(I(f,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(R,y){let f=T(y);f&&f.isCubeTexture?(h===void 0&&(h=new Me(new ze(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Vi(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Yh),h.material.toneMapped=me.getTransfer(f.colorSpace)!==be,(l!==f||p!==f.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,l=f,p=f.version,d=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new Me(new Nn(2,2),new bn({name:"BackgroundMaterial",uniforms:Vi(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(f.colorSpace)!==be,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(l!==f||p!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=f,p=f.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function I(R,y){R.getRGB(go,Dl(i)),e.buffers.color.setClear(go.r,go.g,go.b,y,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,y=1){a.set(R),o=y,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,I(a,o)},render:u,addToRenderList:A,dispose:E}}function Wp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(k,H,z,V,Q){let nt=!1,K=p(k,V,z,H);r!==K&&(r=K,h(r.object)),nt=m(k,V,z,Q),nt&&_(k,V,z,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,E(k,H,z,V),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function l(k){return i.deleteVertexArray(k)}function p(k,H,z,V){let Q=V.wireframe===!0,nt=n[H.id];nt===void 0&&(nt={},n[H.id]=nt);let K=k.isInstancedMesh===!0?k.id:0,ut=nt[K];ut===void 0&&(ut={},nt[K]=ut);let tt=ut[z.id];tt===void 0&&(tt={},ut[z.id]=tt);let dt=tt[Q];return dt===void 0&&(dt=d(c()),tt[Q]=dt),dt}function d(k){let H=[],z=[],V=[];for(let Q=0;Q<e;Q++)H[Q]=0,z[Q]=0,V[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:V,object:k,attributes:{},index:null}}function m(k,H,z,V){let Q=r.attributes,nt=H.attributes,K=0,ut=z.getAttributes();for(let tt in ut)if(ut[tt].location>=0){let Tt=Q[tt],Rt=nt[tt];if(Rt===void 0&&(tt==="instanceMatrix"&&k.instanceMatrix&&(Rt=k.instanceMatrix),tt==="instanceColor"&&k.instanceColor&&(Rt=k.instanceColor)),Tt===void 0||Tt.attribute!==Rt||Rt&&Tt.data!==Rt.data)return!0;K++}return r.attributesNum!==K||r.index!==V}function _(k,H,z,V){let Q={},nt=H.attributes,K=0,ut=z.getAttributes();for(let tt in ut)if(ut[tt].location>=0){let Tt=nt[tt];Tt===void 0&&(tt==="instanceMatrix"&&k.instanceMatrix&&(Tt=k.instanceMatrix),tt==="instanceColor"&&k.instanceColor&&(Tt=k.instanceColor));let Rt={};Rt.attribute=Tt,Tt&&Tt.data&&(Rt.data=Tt.data),Q[tt]=Rt,K++}r.attributes=Q,r.attributesNum=K,r.index=V}function T(){let k=r.newAttributes;for(let H=0,z=k.length;H<z;H++)k[H]=0}function g(k){u(k,0)}function u(k,H){let z=r.newAttributes,V=r.enabledAttributes,Q=r.attributeDivisors;z[k]=1,V[k]===0&&(i.enableVertexAttribArray(k),V[k]=1),Q[k]!==H&&(i.vertexAttribDivisor(k,H),Q[k]=H)}function A(){let k=r.newAttributes,H=r.enabledAttributes;for(let z=0,V=H.length;z<V;z++)H[z]!==k[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function I(k,H,z,V,Q,nt,K){K===!0?i.vertexAttribIPointer(k,H,z,Q,nt):i.vertexAttribPointer(k,H,z,V,Q,nt)}function E(k,H,z,V){T();let Q=V.attributes,nt=z.getAttributes(),K=H.defaultAttributeValues;for(let ut in nt){let tt=nt[ut];if(tt.location>=0){let dt=Q[ut];if(dt===void 0&&(ut==="instanceMatrix"&&k.instanceMatrix&&(dt=k.instanceMatrix),ut==="instanceColor"&&k.instanceColor&&(dt=k.instanceColor)),dt!==void 0){let Tt=dt.normalized,Rt=dt.itemSize,Qt=t.get(dt);if(Qt===void 0)continue;let ct=Qt.buffer,Lt=Qt.type,Ut=Qt.bytesPerElement,Vt=Lt===i.INT||Lt===i.UNSIGNED_INT||dt.gpuType===Ia;if(dt.isInterleavedBufferAttribute){let mt=dt.data,Ht=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,fe=dt.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Wt=0;Wt<tt.locationSize;Wt++)u(tt.location+Wt,mt.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Wt=0;Wt<tt.locationSize;Wt++)g(tt.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Wt=0;Wt<tt.locationSize;Wt++)I(tt.location+Wt,Rt/tt.locationSize,Lt,Tt,Ht*Ut,(fe+Rt/tt.locationSize*Wt)*Ut,Vt)}else{if(dt.isInstancedBufferAttribute){for(let mt=0;mt<tt.locationSize;mt++)u(tt.location+mt,dt.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let mt=0;mt<tt.locationSize;mt++)g(tt.location+mt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let mt=0;mt<tt.locationSize;mt++)I(tt.location+mt,Rt/tt.locationSize,Lt,Tt,Rt*Ut,Rt/tt.locationSize*mt*Ut,Vt)}}else if(K!==void 0){let Tt=K[ut];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(tt.location,Tt);break;case 3:i.vertexAttrib3fv(tt.location,Tt);break;case 4:i.vertexAttrib4fv(tt.location,Tt);break;default:i.vertexAttrib1fv(tt.location,Tt)}}}}A()}function R(){O();for(let k in n){let H=n[k];for(let z in H){let V=H[z];for(let Q in V){let nt=V[Q];for(let K in nt)l(nt[K].object),delete nt[K];delete V[Q]}}delete n[k]}}function y(k){if(n[k.id]===void 0)return;let H=n[k.id];for(let z in H){let V=H[z];for(let Q in V){let nt=V[Q];for(let K in nt)l(nt[K].object),delete nt[K];delete V[Q]}}delete n[k.id]}function f(k){for(let H in n){let z=n[H];for(let V in z){let Q=z[V];if(Q[k.id]===void 0)continue;let nt=Q[k.id];for(let K in nt)l(nt[K].object),delete nt[K];delete Q[k.id]}}}function S(k){for(let H in n){let z=n[H],V=k.isInstancedMesh===!0?k.id:0,Q=z[V];if(Q!==void 0){for(let nt in Q){let K=Q[nt];for(let ut in K)l(K[ut].object),delete K[ut];delete Q[nt]}delete z[V],Object.keys(z).length===0&&delete n[H]}}}function O(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:T,enableAttribute:g,disableUnusedAttributes:A}}function Xp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,l){l!==0&&(i.drawArraysInstanced(n,c,h,l),e.update(h,n,l))}function o(c,h,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,l);let d=0;for(let m=0;m<l;m++)d+=h[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==On&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let S=f===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==dn&&f!==Je&&!S&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(ne("WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:E,maxSamples:R,samples:y}}function Yp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ln,o=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=l(p,d,0)},this.setState=function(p,d,m){let _=p.clippingPlanes,T=p.clipIntersection,g=p.clipShadows,u=i.get(p);if(!s||_===null||_.length===0||r&&!g)r?l(null):h();else{let A=r?0:n,I=A*4,E=u.clippingState||null;c.value=E,E=l(_,d,I,m);for(let R=0;R!==I;++R)E[R]=e[R];u.clippingState=E,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(p,d,m,_){let T=p!==null?p.length:0,g=null;if(T!==0){if(g=c.value,_!==!0||g===null){let u=m+T*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<u)&&(g=new Float32Array(u));for(let I=0,E=m;I!==T;++I,E+=4)a.copy(p[I]).applyMatrix4(A,o),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,g}}var Ch=256,$p=3,Zp=20,$h=256,Zh=16,Jp=3,Kp=new q,jp=new Xt,yo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Kp}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,_=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(jp));let g=new bs(n,s,l);return g.position.copy(o),g.update(c,t),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=_,t.background=T,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ch,mo(t))}_fromTexture(t,e){t.mapping===li||t.mapping===Ai?this._setSize(t.image.length===0?Ch:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=vo(t,!1,!1),n=Math.log2(t)-$p;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qp(),this._integrationMaterial=tm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/($h*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=em());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Qp(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$h}u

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
	`)}function tm(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zh}},`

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
	`)}function em(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zp}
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
	`)}function nm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===er||m===nr)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let T=new dr(_.height);return T.fromEquirectangularTexture(i,d),t.set(d,T),d.addEventListener("dispose",h),o(T.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===er||m===nr,T=m===li||m===Ai;if(_||T){let g=e.get(d),u=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new yo(i)),g=_?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let A=d.image;return _&&A&&A.height>0||T&&A&&c(A)?(n===null&&(n=new yo(i)),g=_?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",l),g.texture):null}}}return d}function o(d,m){return m===er?d.mapping=li:m===nr&&(d.mapping=Ai),d}function c(d){let m=0,_=6;for(let T=0;T<_;T++)d[T]!==void 0&&m++;return m===_}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function l(d){let m=d.target;m.removeEventListener("dispose",l);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function im(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function sm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let T=r.get(_);T&&(t.remove(T),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function l(_){let T=_.attributes;for(let g in T)t.update(T[g],i.ARRAY_BUFFER)}function p(_){let T=_.index,g=_.attributes.position,u=0;if(g===void 0)return;let A=T!==null?T.count:g.count-1,I=g.count>=65535?xs:_s,E=new I(Math.ceil(A/3)*6,1),R=E.array;if(T!==null){let f=T.array;u=T.version;for(let S=0,O=0;S<A;S+=3){let P=f[S+0],k=f[S+1],H=f[S+2];R[O++]=P,R[O++]=k,R[O++]=k,R[O++]=H,R[O++]=H,R[O++]=P}}else{u=g.version;for(let f=0,S=0;f<A;f+=3){let O=f+0,P=f+1,k=f+2;R[S++]=O,R[S++]=P,R[S++]=P,R[S++]=k,R[S++]=k,R[S++]=O}}E.version=u;let y=r.get(_);y&&t.remove(y),r.set(_,E)}function d(_){let T=r.get(_);if(T){let g=_.index;g!==null&&T.version<g.version&&p(_)}else p(_);return r.get(_)}function m(){for(let _ in s){let T=s[_].deref();T!==void 0&&c(T)}}return{get:h,update:l,getWireframeAttribute:d,dispose:m}}function rm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function h(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*a,m),e.update(d,n,m))}function l(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let T=0;for(let g=0;g<m;g++)T+=d[g];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l}function am(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){let n=new WeakMap,s=new Ee;function r(a,o,c){let h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=l!==void 0?l.length:0,d=n.get(o);if(d===void 0||d.count!==p){let O=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],I=0;m===!0&&(I=1),_===!0&&(I=2),T===!0&&(I=3);let E=o.attributes.position.count*I,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let y=new Float32Array(E*R*4*p),f=new Gs(y,E,R,p);f.type=Je,f.needsUpdate=!0;let S=I*4;for(let P=0;P<p;P++){let k=g[P],H=u[P],z=A[P],V=E*R*4*P;for(let Q=0;Q<k.count;Q++){let nt=Q*S;m===!0&&(s.fromBufferAttribute(k,Q),y[V+nt+0]=s.x,y[V+nt+1]=s.y,y[V+nt+2]=s.z,y[V+nt+3]=0),_===!0&&(s.fromBufferAttribute(H,Q),y[V+nt+4]=s.x,y[V+nt+5]=s.y,y[V+nt+6]=s.z,y[V+nt+7]=0),T===!0&&(s.fromBufferAttribute(z,Q),y[V+nt+8]=s.x,y[V+nt+9]=s.y,y[V+nt+10]=s.z,y[V+nt+11]=z.itemSize===4?s.w:1)}}d={count:p,texture:f,size:new Kt(E,R)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let T=0;T<h.length;T++)m+=h[T];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function lm(i,t,e,n,s){let r=new WeakMap;function a(h){let l=s.render.frame,p=h.geometry,d=t.get(h,p);if(r.get(d)!==l&&(t.update(d),r.set(d,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==l&&(m.update(),r.set(m,l))}return d}function o(){r=new WeakMap}function c(h){let l=h.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var cm={[dl]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[_l]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function hm(i,t,e,n,s,r){let a=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,l=new Sn;l.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new We([0,2,0,0,2,0],2));let p=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Me(l,p),m=new Ui(-1,1,1,-1,0,1),_=null,T=null,g=!1,u,A=null,I=[],E=!1,R=performance.now();this.setSize=function(y,f){a.setSize(y,f),o!==null&&o.setSize(y,f),c!==null&&c.setSize(y,f);for(let S=0;S<I.length;S++){let O=I[S];O.setSize&&O.setSize(y,f)}},this.setEffects=function(y){I=y,E=I.length>0&&I[0].isRenderPass===!0;let f=a.width,S=a.height;I.length>0&&o===null&&(o=new an(f,S,{type:xn,depthBuffer:!1,stencilBuffer:!1}),c=new an(f,S,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&I.some(P=>P.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&h===null&&(h=new Fn(f,S),r===!0&&(h.format=Zn,h.type=Gi)),a.dispose(),a.depthTexture=O?h:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let P=0;P<I.length;P++){let k=I[P];k.setSize&&k.setSize(f,S),O&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(y,f){if(g||y.toneMapping===Tn&&I.length===0)return!1;if(A=f,f!==null){let S=f.width,O=f.height;(a.width!==S||a.height!==O)&&this.setSize(S,O)}return E===!1&&y.setRenderTarget(a),u=y.toneMapping,y.toneMapping=Tn,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=u,g=!0;let f=performance.now(),S=(f-R)/1e3;R=f;let O=a,P=o;for(let k=0;k<I.length;k++){let H=I[k];H.enabled!==!1&&(H.render(y,P,O,S),H.needsSwap!==!1&&(O=P,P=P===o?c:o))}if(_!==y.outputColorSpace||T!==y.toneMapping){_=y.outputColorSpace,T=y.toneMapping,p.defines={},me.getTransfer(_)===be&&(p.defines.SRGB_TRANSFER="");let k=cm[T];k&&(p.defines[k]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=O.texture,y.setRenderTarget(A),y.render(d,m),A=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),l.dispose(),p.dispose()}}var Jh=new nn,Kh=new Fn(1,1),jh=new qs(1),Qh=new Gs,tu=new ca,eu=new Xs,Rh=[],Ih=[],Ph=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function So(i,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),qe(e,n)}}function gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),qe(e,n)}}function _m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),qe(e,n)}}function xm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function Sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function bo(i){return i.version===0&&(i.compareFunction=Rl,i.needsUpdate=!0),i}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bo(Kh):r=Jh,e.setTexture2D(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tu,s)}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bo(jh):r=eu,e.setTextureCube(t||r,s)}function Rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qh,s)}function Im(i){switch(i){case 5126:return um;case 35664:return dm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return _m;case 5124:case 35670:return xm;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return bm;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Rm}}function Pm(i,t){i.uniform1fv(this.addr,t)}function Lm(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Dm(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Fm(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Nm(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Um(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Om(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bm(i,t){i.uniform1iv(this.addr,t)}function zm(i,t){i.uniform2iv(this.addr,t)}function km(i,t){i.uniform3iv(this.addr,t)}function Gm(i,t){i.uniform4iv(this.addr,t)}function Vm(i,t){i.uniform1uiv(this.addr,t)}function Hm(i,t){i.uniform2uiv(this.addr,t)}function Wm(i,t){i.uniform3uiv(this.addr,t)}function Xm(i,t){i.uniform4uiv(this.addr,t)}function qm(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bo(Kh):a=Jh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ym(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tu,r[a])}function $m(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bo(jh):a=eu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Zm(i,t,e){let n=this.cache,s=t.length,r=So(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qh,r[a])}function Jm(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Fm;case 35674:return Nm;case 35675:return Um;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return zm;case 35668:case 35672:return km;case 35669:case 35673:return Gm;case 5125:return Vm;case 36294:return Hm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Zm}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Im(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jm(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Fh(i,t){i.seq.push(t),i.map[t.id]=t}function Km(i,t,e){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),a=Vl.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Fh(e,h===void 0?new Xl(o,i,t):new ql(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Yl(o),Fh(e,p)),e=p}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Km(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jm=37297,Qm=0;function tg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Uh=new ae;function eg(i){me._getMatrix(Uh,me.workingColorSpace,i);let t=`mat3( ${Uh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case ks:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tg(i.getShaderSource(t),o)}else return r}function ng(i,t){let e=eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ig={[dl]:"Linear",[fl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[_l]:"AgX",[xl]:"Neutral",[gl]:"Custom"};function sg(i,t){let e=ig[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new q;function rg(){me.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function og(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ur(i){return i!==""}function Bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(cg,hg)}function hg(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $l(e)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(ug,dg)}function dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var fg={[Oi]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function pg(i){return fg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mg={[Ai]:"ENVMAP_MODE_REFRACTION"};function gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _g={[Ca]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function xg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_g[i.combine]||"ENVMAP_BLENDING_NONE"}function vg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=pg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=gg(e),p=xg(e),d=ag(e),m=og(r),_=s.createProgram(),T,g,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ur).join(`
`),T.length>0&&(T+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ur).join(`
`),g.length>0&&(g+=`
`)):(T=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),g=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?he.tonemapping_pars_fragment:"",e.toneMapping!==Tn?sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,ng("linearToOutputTexel",e.outputColorSpace),rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),a=$l(a),a=Bh(a,e),a=zh(a,e),o=$l(o),o=Bh(o,e),o=zh(o,e),a=kh(a),o=kh(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,T=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,g=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=u+T+a,I=u+g+o,E=Nh(s,s.VERTEX_SHADER,A),R=Nh(s,s.FRAGMENT_SHADER,I);s.attachShader(_,E),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(P){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(R)||"",V=k.trim(),Q=H.trim(),nt=z.trim(),K=!0,ut=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,R);else{let tt=Oh(s,E,"vertex"),dt=Oh(s,R,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+tt+`
`+dt)}else V!==""?ne("WebGLProgram: Program Info Log:",V):(Q===""||nt==="")&&(ut=!1);ut&&(P.diagnostics={runnable:K,programLog:V,vertexShader:{log:Q,prefix:T},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(E),s.deleteShader(R),f=new Es(s,_),S=lg(s,_)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(_,jm)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=R,this}var yg=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jl(t),e.set(t,n)),n}},Jl=class{constructor(t){this.id=yg++,this.code=t,this.usedTimes=0}};function Mg(i){return i===wi||i===or||i===lr}function Sg(i,t,e,n,s,r){let a=new Vs,o=new Zl,c=new Set,h=[],l=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return c.add(f),f===0?"uv":`uv${f}`}function _(f,S,O,P,k,H){let z=P.fog,V=k.geometry,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,nt=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,K=t.get(f.envMap||Q,nt),ut=d[f.type],tt=n.precision;f.precision!==null&&(tt=n.getMaxPrecision(f.precision),tt!==f.precision&&ne("WebGLProgram.getParameters:",f.precision,"not supported, using",tt,"instead."));let dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Tt=dt!==void 0?dt.length:0,Rt=0;V.morphAttributes.position!==void 0&&(Rt=1),V.morphAttributes.normal!==void 0&&(Rt=2),V.morphAttributes.color!==void 0&&(Rt=3);let Qt,ct,Lt,Ut;if(ut){let Nt=Kn[ut];Qt=Nt.vertexShader,ct=Nt.fragmentShader}else{Qt=f.vertexShader,ct=f.fragmentShader;let Nt=o.getVertexShaderStage(f),le=o.getFragmentShaderStage(f);o.update(f,Nt,le),Lt=Nt.id,Ut=le.id}let Vt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ht=k.isInstancedMesh===!0,fe=k.isBatchedMesh===!0,Wt=!!f.map,ie=!!f.matcap,Te=!!K,re=Te&&K.isPMREMTexture===!0,Re=!!f.aoMap,ce=!!f.lightMap,Ge=!!f.bumpMap&&f.wireframe===!1,pe=!!f.normalMap,N=!!f.displacementMap,D=!!f.emissiveMap,L=!!f.metalnessMap,B=!!f.roughnessMap,Z=f.anisotropy>0,M=f.clearcoat>0,ot=f.diffuseRoughness>0,J=f.dispersion>0,it=f.retroreflectivity>0,X=f.iridescence>0,St=f.sheen>0,yt=f.transmission>0,gt=Z&&!!f.anisotropyMap,b=M&&!!f.clearcoatMap,v=M&&!!f.clearcoatNormalMap,W=M&&!!f.clearcoatRoughnessMap,at=ot&&!!f.diffuseRoughnessMap,et=X&&!!f.iridescenceMap,vt=X&&!!f.iridescenceThicknessMap,At=St&&!!f.sheenColorMap,lt=St&&!!f.sheenRoughnessMap,st=!!f.specularMap,Ct=!!f.specularColorMap,zt=!!f.specularIntensityMap,F=yt&&!!f.transmissionMap,rt=yt&&!!f.thicknessMap,_t=!!f.gradientMap,wt=!!f.alphaMap,It=f.alphaTest>0,Ft=!!f.alphaHash,Zt=!!f.extensions,xt=Tn;f.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let te=re?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,kt={shaderID:ut,shaderType:f.type,shaderName:f.name,vertexShader:Qt,fragmentShader:ct,defines:f.defines,customVertexShaderID:Lt,customFragmentShaderID:Ut,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:tt,batching:fe,batchingColor:fe&&k._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&k.instanceColor!==null,instancingMorph:Ht&&k.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Wt,matcap:ie,envMap:Te,envMapMode:Te&&K.mapping,envMapPMREM:re,envMapMaxLod:re?te.length-1:null,envMapSize:re?te[0].width:null,aoMap:Re,lightMap:ce,bumpMap:Ge,normalMap:pe,displacementMap:N,emissiveMap:D,normalMapObjectSpace:pe&&f.normalMapType===ch,normalMapTangentSpace:pe&&f.normalMapType===po,packedNormalMap:pe&&f.normalMapType===po&&Mg(f.normalMap.format),metalnessMap:L,roughnessMap:B,anisotropy:Z,anisotropyMap:gt,clearcoat:M,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:W,diffuseRoughness:ot,diffuseRoughnessMap:at,dispersion:J,retroreflection:it,iridescence:X,iridescenceMap:et,iridescenceThicknessMap:vt,sheen:St,sheenColorMap:At,sheenRoughnessMap:lt,specularMap:st,specularColorMap:Ct,specularIntensityMap:zt,transmission:yt,transmissionMap:F,thicknessMap:rt,gradientMap:_t,opaque:f.transparent===!1&&f.blending===As&&f.alphaToCoverage===!1,alphaMap:wt,alphaTest:It,alphaHash:Ft,combine:f.combine,mapUv:Wt&&m(f.map.channel),aoMapUv:Re&&m(f.aoMap.channel),lightMapUv:ce&&m(f.lightMap.channel),bumpMapUv:Ge&&m(f.bumpMap.channel),normalMapUv:pe&&m(f.normalMap.channel),displacementMapUv:N&&m(f.displacementMap.channel),emissiveMapUv:D&&m(f.emissiveMap.channel),metalnessMapUv:L&&m(f.metalnessMap.channel),roughnessMapUv:B&&m(f.roughnessMap.channel),anisotropyMapUv:gt&&m(f.anisotropyMap.channel),clearcoatMapUv:b&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:et&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:lt&&m(f.sheenRoughnessMap.channel),specularMapUv:st&&m(f.specularMap.channel),specularColorMapUv:Ct&&m(f.specularColorMap.channel),specularIntensityMapUv:zt&&m(f.specularIntensityMap.channel),transmissionMapUv:F&&m(f.transmissionMap.channel),thicknessMapUv:rt&&m(f.thicknessMap.channel),alphaMapUv:wt&&m(f.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(pe||Z),vertexNormals:!!V.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(Wt||wt),fog:!!z,useFog:f.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||V.attributes.normal===void 0&&pe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:mt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Wt&&f.map.isVideoTexture===!0&&me.getTransfer(f.map.colorSpace)===be,decodeVideoTextureEmissive:D&&f.emissiveMap.isVideoTexture===!0&&me.getTransfer(f.emissiveMap.colorSpace)===be,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===$n,flipSided:f.side===on,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Zt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&f.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function T(f){let S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(let O in f.defines)S.push(O),S.push(f.defines[O]);return f.isRawShaderMaterial===!1&&(g(S,f),u(S,f)),S.push(f.customProgramCacheKey),S.join()}function g(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function u(f,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function A(f){let S=d[f.type],O;if(S){let P=Kn[S];O=Sh.clone(P.uniforms)}else O=f.uniforms;return O}function I(f,S){let O=l.get(S);return O!==void 0?++O.usedTimes:(O=new vg(i,S,f,s),h.push(O),l.set(S,O)),O}function E(f){if(--f.usedTimes===0){let S=h.indexOf(f);h[S]=h[h.length-1],h.pop(),l.delete(f.cacheKey),f.destroy()}}function R(f){o.remove(f)}function y(){o.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:A,acquireProgram:I,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:y}}function bg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,T,g,u){let A=i[t];return A===void 0?(A={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:T,renderOrder:d.renderOrder,z:g,group:u},i[t]=A):(A.id=d.id,A.object=d,A.geometry=m,A.material=_,A.materialVariant=a(d),A.groupOrder=T,A.renderOrder=d.renderOrder,A.z=g,A.group=u),t++,A}function c(d,m,_,T,g,u,A){A.reversedDepth===!0&&(g=-g);let I=o(d,m,_,T,g,u);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):e.push(I)}function h(d,m,_,T,g,u){let A=o(d,m,_,T,g,u);_.transmission>0?n.unshift(A):_.transparent===!0?s.unshift(A):e.unshift(A)}function l(d,m){e.length>1&&e.sort(d||Tg),n.length>1&&n.sort(m||Vh),s.length>1&&s.sort(m||Vh)}function p(){for(let d=t,m=i.length;d<m;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:p,sort:l}}function Ag(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hh,i.set(n,[a])):s>=r.length?(a=new Hh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Xt};break;case"SpotLight":e={position:new q,direction:new q,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cg=0;function Rg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ig(i){let t=new wg,e=Eg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new _e,a=new _e;function o(h){let l=0,p=0,d=0,m=0,_=0,T=0,g=0,u=0,A=0,I=0,E=0,R=0,y=0,f=0,S=0,O=0;h.sort(Rg);for(let k=0,H=h.length;k<H;k++){let z=h[k],V=z.color,Q=z.intensity,nt=z.distance,K=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===wi?K=z.shadow.map.texture:K=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)l+=V.r*Q,p+=V.g*Q,d+=V.b*Q;else if(z.isSunLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let tt=z.shadow,dt=e.get(z);dt.shadowIntensity=tt.intensity,dt.shadowBias=tt.bias,dt.shadowNormalBias=tt.normalBias,dt.shadowRadius=tt.radius,dt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),n.sunShadow[_]=dt,n.sunShadowMap[_]=K;let Tt=tt.getViewportCount();for(let Rt=0;Rt<Tt;Rt++)n.sunShadowMatrix[T+Rt]=tt.getMatrix(Rt),n.sunShadowCascade[T+Rt]=tt._cascadeData[Rt];T+=Tt,_++}n.sun[m]=ut,m++}else if(z.isDirectionalLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let tt=z.shadow,dt=e.get(z);dt.shadowIntensity=tt.intensity,dt.shadowBias=tt.bias,dt.shadowNormalBias=tt.normalBias,dt.shadowRadius=tt.radius,dt.shadowMapSize=tt.mapSize,n.directionalShadow[g]=dt,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=z.shadow.matrix,R++}n.directional[g]=ut,g++}else if(z.isSpotLight){let ut=t.get(z);ut.position.setFromMatrixPosition(z.matrixWorld),ut.color.copy(V).multiplyScalar(Q),ut.distance=nt,ut.coneCos=Math.cos(z.angle),ut.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ut.decay=z.decay,n.spot[A]=ut;let tt=z.shadow;if(z.map&&(n.spotLightMap[S]=z.map,S++,tt.updateMatrices(z),z.castShadow&&O++),n.spotLightMatrix[A]=tt.matrix,z.castShadow){let dt=e.get(z);dt.shadowIntensity=tt.intensity,dt.shadowBias=tt.bias,dt.shadowNormalBias=tt.normalBias,dt.shadowRadius=tt.radius,dt.shadowMapSize=tt.mapSize,n.spotShadow[A]=dt,n.spotShadowMap[A]=K,f++}A++}else if(z.isRectAreaLight){let ut=t.get(z);ut.color.copy(V).multiplyScalar(Q),ut.halfWidth.set(z.width*.5,0,0),ut.halfHeight.set(0,z.height*.5,0),n.rectArea[I]=ut,I++}else if(z.isPointLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),ut.distance=z.distance,ut.decay=z.decay,z.castShadow){let tt=z.shadow,dt=e.get(z);dt.shadowIntensity=tt.intensity,dt.shadowBias=tt.bias,dt.shadowNormalBias=tt.normalBias,dt.shadowRadius=tt.radius,dt.shadowMapSize=tt.mapSize,dt.shadowCameraNear=tt.camera.near,dt.shadowCameraFar=tt.camera.far,n.pointShadow[u]=dt,n.pointShadowMap[u]=K,n.pointShadowMatrix[u]=z.shadow.matrix,y++}n.point[u]=ut,u++}else if(z.isHemisphereLight){let ut=t.get(z);ut.skyColor.copy(z.color).multiplyScalar(Q),ut.groundColor.copy(z.groundColor).multiplyScalar(Q),n.hemi[E]=ut,E++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=p,n.ambient[2]=d;let P=n.hash;(P.sunLength!==m||P.directionalLength!==g||P.pointLength!==u||P.spotLength!==A||P.rectAreaLength!==I||P.hemiLength!==E||P.numSunShadows!==_||P.numDirectionalShadows!==R||P.numPointShadows!==y||P.numSpotShadows!==f||P.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=g,n.spot.length=A,n.rectArea.length=I,n.point.length=u,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+S-O,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=O,P.sunLength=m,P.directionalLength=g,P.pointLength=u,P.spotLength=A,P.rectAreaLength=I,P.hemiLength=E,P.numSunShadows=_,P.numDirectionalShadows=R,P.numPointShadows=y,P.numSpotShadows=f,P.numSpotMaps=S,n.version=Cg++)}function c(h,l){let p=0,d=0,m=0,_=0,T=0,g=0,u=l.matrixWorldInverse;for(let A=0,I=h.length;A<I;A++){let E=h[A];if(E.isSunLight){let R=n.sun[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(u),p++}else if(E.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(u),d++}else if(E.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(u),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(u),_++}else if(E.isRectAreaLight){let R=n.rectArea[T];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(u),a.identity(),r.copy(E.matrixWorld),r.premultiply(u),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),T++}else if(E.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(u),m++}else if(E.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(u),g++}}}return{setup:o,setupView:c,state:n}}function Wh(i){let t=new Ig(i),e=[],n=[],s=[];function r(p){l.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function c(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function h(p){t.setupView(e,p)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Pg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wh(i),t.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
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
}`,Fg=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Ng=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Xh=new _e,hr=new q,Hl=new q;function Ug(i,t,e){let n=new yi,s=new Kt,r=new Kt,a=new Ee,o=new pa,c=new ma,h={},l=e.maxTextureSize,p={[Ti]:on,[on]:Ti,[$n]:$n},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Sn;_.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Me(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let u=this.type;this.render=function(y,f,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===kc&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let O=i.getRenderTarget(),P=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Bi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=u!==this.type;z&&f.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Q=>Q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Q=y.length;V<Q;V++){let nt=y[V],K=nt.shadow;if(K===void 0){ne("WebGLShadowMap:",nt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ut=K.getFrameExtents();s.multiply(ut),r.copy(K.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/ut.x),s.x=r.x*ut.x,K.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/ut.y),s.y=r.y*ut.y,K.mapSize.y=r.y));let tt=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=tt,K.map===null||z===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ts){if(nt.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new an(s.x,s.y,{format:wi,type:xn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),K.map.texture.name=nt.name+".shadowMap",K.map.depthTexture=new Fn(s.x,s.y,Je),K.map.depthTexture.name=nt.name+".shadowMapDepth",K.map.depthTexture.format=Xn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ae,K.map.depthTexture.magFilter=Ae}else nt.isPointLight?(K.map=new dr(s.x),K.map.depthTexture=new qs(s.x,Un)):(K.map=new an(s.x,s.y),K.map.depthTexture=new Fn(s.x,s.y,Un)),K.map.depthTexture.name=nt.name+".shadowMap",K.map.depthTexture.format=Xn,this.type===Oi?(K.map.depthTexture.compareFunction=tt?Cl:El,K.map.depthTexture.minFilter=$e,K.map.depthTexture.magFilter=$e):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ae,K.map.depthTexture.magFilter=Ae);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let dt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();nt.isPointLight!==!0&&K.updateMatrices(nt,S);let Tt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:S.layers;for(let Rt=0;Rt<dt;Rt++){let Qt=K.getCamera(Rt);if(nt.isPointLight){let ct=K.camera,Lt=K.matrix,Ut=nt.distance||ct.far;Ut!==ct.far&&(ct.far=Ut,ct.updateProjectionMatrix()),hr.setFromMatrixPosition(nt.matrixWorld),ct.position.copy(hr),Hl.copy(ct.position),Hl.add(Fg[Rt]),ct.up.copy(Ng[Rt]),ct.lookAt(Hl),ct.updateMatrixWorld(),Lt.makeTranslation(-hr.x,-hr.y,-hr.z),Xh.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Xh,ct.coordinateSystem,ct.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(K.map),i.clear());let ct=K.getViewport(Rt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),H.viewport(a)}n=K.getFrustum(Rt),E(f,S,Qt,nt,Tt,this.type)}K.isPointLightShadow!==!0&&this.type===Ts&&A(K,S),K.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(O,P,k)};function A(y,f){let S=t.update(T);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null?y.mapPass=new an(s.x,s.y,{format:wi,type:xn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(f,null,S,d,T,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(f,null,S,m,T,null)}function I(y,f,S,O){let P=null,k=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(k!==void 0)P=k;else if(P=S.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let H=P.uuid,z=f.uuid,V=h[H];V===void 0&&(V={},h[H]=V);let Q=V[z];Q===void 0&&(Q=P.clone(),V[z]=Q,f.addEventListener("dispose",R)),P=Q}if(P.visible=f.visible,P.wireframe=f.wireframe,O===Ts?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:p[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=i.properties.get(P);H.light=S}return P}function E(y,f,S,O,P,k){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&k===Ts)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let V=t.update(y),Q=y.material;if(Array.isArray(Q)){let nt=V.groups;for(let K=0,ut=nt.length;K<ut;K++){let tt=nt[K],dt=Q[tt.materialIndex];if(dt&&dt.visible){let Tt=I(y,dt,O,k);y.onBeforeShadow(i,y,f,S,V,Tt,tt),i.renderBufferDirect(S,null,V,Tt,y,tt),y.onAfterShadow(i,y,f,S,V,Tt,tt)}}}else if(Q.visible){let nt=I(y,Q,O,k);y.onBeforeShadow(i,y,f,S,V,nt,null),i.renderBufferDirect(S,null,V,nt,y,null),y.onAfterShadow(i,y,f,S,V,nt,null)}}let z=y.children;for(let V=0,Q=z.length;V<Q;V++)E(z[V],f,S,O,P,k)}function R(y){y.target.removeEventListener("dispose",R);for(let S in h){let O=h[S],P=y.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function Og(i,t){function e(){let F=!1,rt=new Ee,_t=null,wt=new Ee(0,0,0,0);return{setMask:function(It){_t!==It&&!F&&(i.colorMask(It,It,It,It),_t=It)},setLocked:function(It){F=It},setClear:function(It,Ft,Zt,xt,te){te===!0&&(It*=xt,Ft*=xt,Zt*=xt),rt.set(It,Ft,Zt,xt),wt.equals(rt)===!1&&(i.clearColor(It,Ft,Zt,xt),wt.copy(rt))},reset:function(){F=!1,_t=null,wt.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,_t=null,wt=null,It=null;return{setReversed:function(Ft){if(rt!==Ft){let Zt=t.get("EXT_clip_control");Ft?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),rt=Ft;let xt=It;It=null,this.setClear(xt)}},getReversed:function(){return rt},setTest:function(Ft){Ft?mt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(Ft){_t!==Ft&&!F&&(i.depthMask(Ft),_t=Ft)},setFunc:function(Ft){if(rt&&(Ft=yh[Ft]),wt!==Ft){switch(Ft){case Jr:i.depthFunc(i.NEVER);break;case Kr:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Qr:i.depthFunc(i.EQUAL);break;case ta:i.depthFunc(i.GEQUAL);break;case ea:i.depthFunc(i.GREATER);break;case na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Ft}},setLocked:function(Ft){F=Ft},setClear:function(Ft){It!==Ft&&(It=Ft,rt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){F=!1,_t=null,wt=null,It=null,rt=!1}}}function s(){let F=!1,rt=null,_t=null,wt=null,It=null,Ft=null,Zt=null,xt=null,te=null;return{setTest:function(kt){F||(kt?mt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(kt){rt!==kt&&!F&&(i.stencilMask(kt),rt=kt)},setFunc:function(kt,Nt,le){(_t!==kt||wt!==Nt||It!==le)&&(i.stencilFunc(kt,Nt,le),_t=kt,wt=Nt,It=le)},setOp:function(kt,Nt,le){(Ft!==kt||Zt!==Nt||xt!==le)&&(i.stencilOp(kt,Nt,le),Ft=kt,Zt=Nt,xt=le)},setLocked:function(kt){F=kt},setClear:function(kt){te!==kt&&(i.clearStencil(kt),te=kt)},reset:function(){F=!1,rt=null,_t=null,wt=null,It=null,Ft=null,Zt=null,xt=null,te=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,l={},p={},d={},m=new WeakMap,_=[],T=null,g=!1,u=null,A=null,I=null,E=null,R=null,y=null,f=null,S=new Xt(0,0,0),O=0,P=!1,k=null,H=null,z=null,V=null,Q=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ut=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(tt)[1]),K=ut>=1):tt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),K=ut>=2);let dt=null,Tt={},Rt=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),ct=new Ee().fromArray(Rt),Lt=new Ee().fromArray(Qt);function Ut(F,rt,_t,wt){let It=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(F,Ft),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<_t;Zt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(rt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ft}let Vt={};Vt[i.TEXTURE_2D]=Ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(us),pe(!1),N(al),mt(i.CULL_FACE),ce(Bi);function mt(F){l[F]!==!0&&(i.enable(F),l[F]=!0)}function Ht(F){l[F]!==!1&&(i.disable(F),l[F]=!1)}function fe(F,rt){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===rt&&d[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),d[i.DRAW_FRAMEBUFFER]=rt,d[i.READ_FRAMEBUFFER]=rt,!0):d[F]===rt?!1:(i.bindFramebuffer(F,rt),d[F]=rt,!0)}function Wt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function ie(F,rt){let _t=_,wt=!1;if(F){_t=m.get(rt),_t===void 0&&(_t=[],m.set(rt,_t));let It=F.textures;if(_t.length!==It.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,Zt=It.length;Ft<Zt;Ft++)_t[Ft]=i.COLOR_ATTACHMENT0+Ft;_t.length=It.length,wt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,wt=!0);wt&&i.drawBuffers(_t)}function Te(F){return T!==F?(i.useProgram(F),T=F,!0):!1}let re={[zi]:i.FUNC_ADD,[Vc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};re[Wc]=i.MIN,re[Xc]=i.MAX;let Re={[qc]:i.ZERO,[Yc]:i.ONE,[$c]:i.SRC_COLOR,[hl]:i.SRC_ALPHA,[th]:i.SRC_ALPHA_SATURATE,[jc]:i.DST_COLOR,[Jc]:i.DST_ALPHA,[Zc]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[Qc]:i.ONE_MINUS_DST_COLOR,[Kc]:i.ONE_MINUS_DST_ALPHA,[eh]:i.CONSTANT_COLOR,[nh]:i.ONE_MINUS_CONSTANT_COLOR,[ih]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(F,rt,_t,wt,It,Ft,Zt,xt,te,kt){if(F===Bi){g===!0&&(Ht(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),F!==Gc){if(F!==u||kt!==P){if((A!==zi||R!==zi)&&(i.blendEquation(i.FUNC_ADD),A=zi,R=zi),kt)switch(F){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",F);break}else switch(F){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ll:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",F);break}I=null,E=null,y=null,f=null,S.set(0,0,0),O=0,u=F,P=kt}return}It=It||rt,Ft=Ft||_t,Zt=Zt||wt,(rt!==A||It!==R)&&(i.blendEquationSeparate(re[rt],re[It]),A=rt,R=It),(_t!==I||wt!==E||Ft!==y||Zt!==f)&&(i.blendFuncSeparate(Re[_t],Re[wt],Re[Ft],Re[Zt]),I=_t,E=wt,y=Ft,f=Zt),(xt.equals(S)===!1||te!==O)&&(i.blendColor(xt.r,xt.g,xt.b,te),S.copy(xt),O=te),u=F,P=!1}function Ge(F,rt){F.side===$n?Ht(i.CULL_FACE):mt(i.CULL_FACE);let _t=F.side===on;rt&&(_t=!_t),pe(_t),F.blending===As&&F.transparent===!1?ce(Bi):ce(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let wt=F.stencilWrite;o.setTest(wt),wt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),L(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(F){k!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),k=F)}function N(F){F!==Bc?(mt(i.CULL_FACE),F!==H&&(F===al?i.cullFace(i.BACK):F===zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),H=F}function D(F){F!==z&&(K&&i.lineWidth(F),z=F)}function L(F,rt,_t){F?(mt(i.POLYGON_OFFSET_FILL),(V!==rt||Q!==_t)&&(V=rt,Q=_t,a.getReversed()&&(rt=-rt,_t=-_t),i.polygonOffset(rt,_t))):Ht(i.POLYGON_OFFSET_FILL)}function B(F){F?mt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function Z(F){F===void 0&&(F=i.TEXTURE0+nt-1),dt!==F&&(i.activeTexture(F),dt=F)}function M(F,rt,_t){_t===void 0&&(dt===null?_t=i.TEXTURE0+nt-1:_t=dt);let wt=Tt[_t];wt===void 0&&(wt={type:void 0,texture:void 0},Tt[_t]=wt),(wt.type!==F||wt.texture!==rt)&&(dt!==_t&&(i.activeTexture(_t),dt=_t),i.bindTexture(F,rt||Vt[F]),wt.type=F,wt.texture=rt)}function ot(){let F=Tt[dt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function X(){try{i.texSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function St(){try{i.texSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function yt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function b(){try{i.texStorage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function v(){try{i.texStorage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){ee("WebGLState:",F)}}function at(){try{i.texImage3D(...arguments)}catch(F){ee("WebGLState:",F)}}function et(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function vt(F,rt){p[F]!==rt&&(i.pixelStorei(F,rt),p[F]=rt)}function At(F){ct.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ct.copy(F))}function lt(F){Lt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Lt.copy(F))}function st(F,rt){let _t=h.get(rt);_t===void 0&&(_t=new WeakMap,h.set(rt,_t));let wt=_t.get(F);wt===void 0&&(wt=i.getUniformBlockIndex(rt,F.name),i.uniformBlockBinding(rt,wt,wt),_t.set(F,wt))}function Ct(F,rt,_t){let It=h.get(rt).get(F);c[It]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,_t),c[It]=_t)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},p={},dt=null,Tt={},d={},c={},m=new WeakMap,_=[],T=null,g=!1,u=null,A=null,I=null,E=null,R=null,y=null,f=null,S=new Xt(0,0,0),O=0,P=!1,k=null,H=null,z=null,V=null,Q=null,ct.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ht,bindFramebuffer:fe,getBoundFramebuffer:Wt,drawBuffers:ie,useProgram:Te,setBlending:ce,setMaterial:Ge,setFlipSided:pe,setCullFace:N,setLineWidth:D,setPolygonOffset:L,setScissorTest:B,activeTexture:Z,bindTexture:M,unbindTexture:ot,compressedTexImage2D:J,compressedTexImage3D:it,texImage2D:W,texImage3D:at,pixelStorei:vt,getParameter:et,updateUBOMapping:st,uniformBlockBinding:Ct,texStorage2D:b,texStorage3D:v,texSubImage2D:X,texSubImage3D:St,compressedTexSubImage2D:yt,compressedTexSubImage3D:gt,scissor:At,viewport:lt,reset:zt}}function Bg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Kt,l=new WeakMap,p=new Set,d,m=new WeakMap,_=new Set,T=new FinalizationRegistry(b=>_.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(b,v){return g?new OffscreenCanvas(b,v):fs("canvas")}function A(b,v,W){let at=1,et=gt(b);if((et.width>W||et.height>W)&&(at=W/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let vt=Math.floor(at*et.width),At=Math.floor(at*et.height);d===void 0&&(d=u(vt,At));let lt=v?u(vt,At):d;return lt.width=vt,lt.height=At,lt.getContext("2d").drawImage(b,0,0,vt,At),ne("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+vt+"x"+At+")."),lt}else return"data"in b&&ne("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),b;return b}function I(b){return b.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function E(b){i.generateMipmap(b)}function R(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(b,v,W,at,et,vt=!1){if(b!==null){if(i[b]!==void 0)return i[b];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let At;at&&(At=t.get("EXT_texture_norm16"),At||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=v;if(v===i.RED&&(W===i.FLOAT&&(lt=i.R32F),W===i.HALF_FLOAT&&(lt=i.R16F),W===i.UNSIGNED_BYTE&&(lt=i.R8),W===i.UNSIGNED_SHORT&&At&&(lt=At.R16_EXT),W===i.SHORT&&At&&(lt=At.R16_SNORM_EXT)),v===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.R8UI),W===i.UNSIGNED_SHORT&&(lt=i.R16UI),W===i.UNSIGNED_INT&&(lt=i.R32UI),W===i.BYTE&&(lt=i.R8I),W===i.SHORT&&(lt=i.R16I),W===i.INT&&(lt=i.R32I)),v===i.RG&&(W===i.FLOAT&&(lt=i.RG32F),W===i.HALF_FLOAT&&(lt=i.RG16F),W===i.UNSIGNED_BYTE&&(lt=i.RG8),W===i.UNSIGNED_SHORT&&At&&(lt=At.RG16_EXT),W===i.SHORT&&At&&(lt=At.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RG8UI),W===i.UNSIGNED_SHORT&&(lt=i.RG16UI),W===i.UNSIGNED_INT&&(lt=i.RG32UI),W===i.BYTE&&(lt=i.RG8I),W===i.SHORT&&(lt=i.RG16I),W===i.INT&&(lt=i.RG32I)),v===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),W===i.UNSIGNED_INT&&(lt=i.RGB32UI),W===i.BYTE&&(lt=i.RGB8I),W===i.SHORT&&(lt=i.RGB16I),W===i.INT&&(lt=i.RGB32I)),v===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),W===i.UNSIGNED_INT&&(lt=i.RGBA32UI),W===i.BYTE&&(lt=i.RGBA8I),W===i.SHORT&&(lt=i.RGBA16I),W===i.INT&&(lt=i.RGBA32I)),v===i.RGB&&(W===i.UNSIGNED_SHORT&&At&&(lt=At.RGB16_EXT),W===i.SHORT&&At&&(lt=At.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),v===i.RGBA){let st=vt?ks:me.getTransfer(et);W===i.FLOAT&&(lt=i.RGBA32F),W===i.HALF_FLOAT&&(lt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(lt=st===be?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&At&&(lt=At.RGBA16_EXT),W===i.SHORT&&At&&(lt=At.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function f(b,v){let W;return b?v===null||v===Un||v===Gi?W=i.DEPTH24_STENCIL8:v===Je?W=i.DEPTH32F_STENCIL8:v===ws&&(W=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Un||v===Gi?W=i.DEPTH_COMPONENT24:v===Je?W=i.DEPTH_COMPONENT32F:v===ws&&(W=i.DEPTH_COMPONENT16),W}function S(b,v){return I(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ae&&b.minFilter!==$e?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function O(b){let v=new WeakRef(b);n.get(b).__ref=v,_.add(v),T.register(b,v,v)}function P(b){let v=n.get(b).__ref;v!==void 0&&(_.delete(v),T.unregister(v))}function k(b){z(b.target)}function H(b){V(b.target)}function z(b){b.removeEventListener("dispose",k),P(b),nt(b),b.isVideoTexture&&l.delete(b),b.isHTMLTexture&&p.delete(b)}function V(b){b.removeEventListener("dispose",H),P(b),ut(b)}function Q(){for(let b of _){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):z(v))}_.clear(),p.clear()}function nt(b){let v=n.get(b);if(v.__webglInit===void 0)return;let W=b.source,at=m.get(W);if(at){let et=at[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&K(b),Object.keys(at).length===0&&m.delete(W)}n.remove(b)}function K(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let W=b.source,at=m.get(W);delete at[v.__cacheKey],a.memory.textures--}function ut(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let W=b.depthTexture;if(W&&W.renderTarget===b&&z(W),b.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let vt=0;vt<v.__webglFramebuffer[et].length;vt++)i.deleteFramebuffer(v.__webglFramebuffer[et][vt]);else i.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)i.deleteFramebuffer(v.__webglFramebuffer[et]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let at=b.textures;for(let et=0,vt=at.length;et<vt;et++){let At=n.get(at[et]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(at[et])}n.remove(b)}let tt=0;function dt(){tt=0}function Tt(){return tt}function Rt(b){tt=b}function Qt(){let b=tt;return b>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),tt+=1,b}function ct(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function Lt(b,v){let W=n.get(b);if(b.isVideoTexture&&St(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&W.__version!==b.version){let at=b.image;if(at===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(W,b,v);return}}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+v)}function Ut(b,v){let W=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){ce(W,b,v);return}else b.isExternalTexture&&(W.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+v)}function Vt(b,v){let W=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&W.__version!==b.version){ce(W,b,v);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+v)}function mt(b,v){let W=n.get(b);if(b.version>0&&W.__version!==b.version){Ge(W,b,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+v)}let Ht={[ia]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},fe={[Ae]:i.NEAREST,[Ra]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[oh]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},Wt={[uh]:i.NEVER,[Rl]:i.ALWAYS,[dh]:i.LESS,[El]:i.LEQUAL,[fh]:i.EQUAL,[Cl]:i.GEQUAL,[ph]:i.GREATER,[mh]:i.NOTEQUAL};function ie(b,v){let W=v.magFilter,at=v.minFilter;if(v.type===Je&&v.format!==Xn&&v.format!==Zn&&t.has("OES_texture_float_linear")===!1&&((W!==Ae||at!==Ae&&at!==Ra)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ae,at=at!==Ae&&at!==$e&&v.mipmaps.length>0?Ra:Ae),i.texParameteri(b,i.TEXTURE_WRAP_S,Ht[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Ht[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Ht[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,fe[W]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,fe[at]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ae||v.minFilter!==yl&&v.minFilter!==ki||v.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Te(b,v){let W=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",k),O(v));let at=v.source,et=m.get(at);et===void 0&&(et={},m.set(at,et));let vt=ct(v);if(vt!==b.__cacheKey){et[vt]===void 0&&(et[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[vt].usedTimes++;let At=et[b.__cacheKey];At!==void 0&&(et[b.__cacheKey].usedTimes--,At.usedTimes===0&&K(v)),b.__cacheKey=vt,b.__webglTexture=et[vt].texture}return W}function re(b,v,W){return Math.floor(Math.floor(b/W)/v)}function Re(b,v,W,at){let vt=b.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,W,at,v.data);else{vt.sort((zt,F)=>zt.start-F.start);let At=0;for(let zt=1;zt<vt.length;zt++){let F=vt[At],rt=vt[zt],_t=F.start+F.count,wt=re(rt.start,v.width,4),It=re(F.start,v.width,4);rt.start<=_t+1&&wt===It&&re(rt.start+rt.count-1,v.width,4)===wt?F.count=Math.max(F.count,rt.start+rt.count-F.start):(++At,vt[At]=rt)}vt.length=At+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let zt=0,F=vt.length;zt<F;zt++){let rt=vt[zt],_t=Math.floor(rt.start/4),wt=Math.ceil(rt.count/4),It=_t%v.width,Ft=Math.floor(_t/v.width),Zt=wt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,It,Ft,Zt,xt,W,at,v.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function ce(b,v,W){let at=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=i.TEXTURE_3D);let et=Te(b,v),vt=v.source;e.bindTexture(at,b.__webglTexture,i.TEXTURE0+W);let At=n.get(vt);if(vt.version!==At.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let xt=me.getPrimaries(me.workingColorSpace),te=v.colorSpace===ci?null:me.getPrimaries(v.colorSpace),kt=v.colorSpace===ci||xt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let st=A(v.image,!1,s.maxTextureSize);st=yt(v,st);let Ct=r.convert(v.format,v.colorSpace),zt=r.convert(v.type),F=y(v.internalFormat,Ct,zt,v.normalized,v.colorSpace,v.isVideoTexture);ie(at,v);let rt,_t=v.mipmaps,wt=v.isVideoTexture!==!0,It=At.__version===void 0||et===!0,Ft=vt.dataReady,Zt=S(v,st);if(v.isDepthTexture)F=f(v.format===Zn,v.type),It&&(wt?e.texStorage2D(i.TEXTURE_2D,1,F,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,F,st.width,st.height,0,Ct,zt,null));else if(v.isDataTexture)if(_t.length>0){wt&&It&&e.texStorage2D(i.TEXTURE_2D,Zt,F,_t[0].width,_t[0].height);for(let xt=0,te=_t.length;xt<te;xt++)rt=_t[xt],wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,Ct,zt,rt.data):e.texImage2D(i.TEXTURE_2D,xt,F,rt.width,rt.height,0,Ct,zt,rt.data);v.generateMipmaps=!1}else wt?(It&&e.texStorage2D(i.TEXTURE_2D,Zt,F,st.width,st.height),Ft&&Re(v,st,Ct,zt)):e.texImage2D(i.TEXTURE_2D,0,F,st.width,st.height,0,Ct,zt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){wt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,F,_t[0].width,_t[0].height,st.depth);for(let xt=0,te=_t.length;xt<te;xt++)if(rt=_t[xt],v.format!==On)if(Ct!==null)if(wt){if(Ft)if(v.layerUpdates.size>0){let kt=Ul(rt.width,rt.height,v.format,v.type);for(let Nt of v.layerUpdates){let le=rt.data.subarray(Nt*kt/rt.data.BYTES_PER_ELEMENT,(Nt+1)*kt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Nt,rt.width,rt.height,1,Ct,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,st.depth,Ct,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,F,rt.width,rt.height,st.depth,0,rt.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,st.depth,Ct,zt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,F,rt.width,rt.height,st.depth,0,Ct,zt,rt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{wt&&It&&e.texStorage2D(i.TEXTURE_2D,Zt,F,_t[0].width,_t[0].height);for(let xt=0,te=_t.length;xt<te;xt++)rt=_t[xt],v.format!==On?Ct!==null?wt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,Ct,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,F,rt.width,rt.height,0,rt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,Ct,zt,rt.data):e.texImage2D(i.TEXTURE_2D,xt,F,rt.width,rt.height,0,Ct,zt,rt.data)}else if(v.isDataArrayTexture)if(wt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,F,st.width,st.height,st.depth),Ft)if(v.layerUpdates.size>0){let xt=Ul(st.width,st.height,v.format,v.type);for(let te of v.layerUpdates){let kt=st.data.subarray(te*xt/st.data.BYTES_PER_ELEMENT,(te+1)*xt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,st.width,st.height,1,Ct,zt,kt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Ct,zt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,st.width,st.height,st.depth,0,Ct,zt,st.data);else if(v.isData3DTexture)wt?(It&&e.texStorage3D(i.TEXTURE_3D,Zt,F,st.width,st.height,st.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Ct,zt,st.data)):e.texImage3D(i.TEXTURE_3D,0,F,st.width,st.height,st.depth,0,Ct,zt,st.data);else if(v.isFramebufferTexture){if(It)if(wt)e.texStorage2D(i.TEXTURE_2D,Zt,F,st.width,st.height);else{let xt=st.width,te=st.height;for(let kt=0;kt<Zt;kt++)e.texImage2D(i.TEXTURE_2D,kt,F,xt,te,0,Ct,zt,null),xt>>=1,te>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==xt){xt.appendChild(st),p.add(v),xt.onpaint=le=>{let Ne=le.changedElements;for(let cn of p)Ne.includes(cn.image)&&(cn.needsUpdate=!0)},xt.requestPaint();return}let te;try{te=xt.getElementImageDefaultSize(st)}catch(le){if(le.name!=="InvalidStateError")throw le;xt.requestPaint();return}let kt=Math.ceil(te.width),Nt=Math.ceil(te.height);if(kt===0||Nt===0)return;(It||b.__width!==kt||b.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=kt,b.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:kt,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(wt&&It){let xt=gt(_t[0]);e.texStorage2D(i.TEXTURE_2D,Zt,F,xt.width,xt.height)}for(let xt=0,te=_t.length;xt<te;xt++)rt=_t[xt],wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ct,zt,rt):e.texImage2D(i.TEXTURE_2D,xt,F,Ct,zt,rt);v.generateMipmaps=!1}else if(wt){if(It){let xt=gt(st);e.texStorage2D(i.TEXTURE_2D,Zt,F,xt.width,xt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,zt,st)}else e.texImage2D(i.TEXTURE_2D,0,F,Ct,zt,st);I(v)&&v.mipmapsAutoUpdate===!0&&E(at),At.__version=vt.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Ge(b,v,W){if(v.image.length!==6)return;let at=Te(b,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+W);let vt=n.get(et);if(et.version!==vt.__version||at===!0){e.activeTexture(i.TEXTURE0+W);let At=me.getPrimaries(me.workingColorSpace),lt=v.colorSpace===ci?null:me.getPrimaries(v.colorSpace),st=v.colorSpace===ci||At===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ct=v.isCompressedTexture||v.image[0].isCompressedTexture,zt=v.image[0]&&v.image[0].isDataTexture,F=[];for(let Nt=0;Nt<6;Nt++)!Ct&&!zt?F[Nt]=A(v.image[Nt],!0,s.maxCubemapSize):F[Nt]=zt?v.image[Nt].image:v.image[Nt],F[Nt]=yt(v,F[Nt]);let rt=F[0],_t=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),It=y(v.internalFormat,_t,wt,v.normalized,v.colorSpace),Ft=v.isVideoTexture!==!0,Zt=vt.__version===void 0||at===!0,xt=et.dataReady,te=S(v,rt);ie(i.TEXTURE_CUBE_MAP,v);let kt;if(v.isDepthTexture){if(It=f(v.format===Zn,v.type),Zt)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,rt.width,rt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,rt.width,rt.height,0,_t,wt,null)}else if(Ct){Ft&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,It,rt.width,rt.height);for(let Nt=0;Nt<6;Nt++){kt=F[Nt].mipmaps;for(let le=0;le<kt.length;le++){let Ne=kt[le];v.format!==On?_t!==null?Ft?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le,0,0,Ne.width,Ne.height,_t,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le,It,Ne.width,Ne.height,0,Ne.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le,0,0,Ne.width,Ne.height,_t,wt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le,It,Ne.width,Ne.height,0,_t,wt,Ne.data)}}}else{if(kt=v.mipmaps,Ft&&Zt){kt.length>0&&te++;let Nt=gt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,It,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(zt){Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,F[Nt].width,F[Nt].height,_t,wt,F[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,F[Nt].width,F[Nt].height,0,_t,wt,F[Nt].data);for(let le=0;le<kt.length;le++){let cn=kt[le].image[Nt].image;Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le+1,0,0,cn.width,cn.height,_t,wt,cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le+1,It,cn.width,cn.height,0,_t,wt,cn.data)}}else{Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,_t,wt,F[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,_t,wt,F[Nt]);for(let le=0;le<kt.length;le++){let Ne=kt[le];Ft?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le+1,0,0,_t,wt,Ne.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,le+1,It,_t,wt,Ne.image[Nt])}}}I(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),vt.__version=et.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function pe(b,v,W,at,et,vt){let At=r.convert(W.format,W.colorSpace),lt=r.convert(W.type),st=y(W.internalFormat,At,lt,W.normalized,W.colorSpace),Ct=n.get(v),zt=n.get(W);if(zt.__renderTarget=v,!Ct.__hasExternalTextures){let F=Math.max(1,v.width>>vt),rt=Math.max(1,v.height>>vt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,vt,st,F,rt,v.depth,0,At,lt,null):e.texImage2D(et,vt,st,F,rt,0,At,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),X(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,et,zt.__webglTexture,0,it(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,et,zt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function N(b,v,W){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let at=v.depthTexture,et=at&&at.isDepthTexture?at.type:null,vt=f(v.stencilBuffer,et),At=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;X(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(v),vt,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(v),vt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,vt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,b)}else{let at=v.textures;for(let et=0;et<at.length;et++){let vt=at[et],At=r.convert(vt.format,vt.colorSpace),lt=r.convert(vt.type),st=y(vt.internalFormat,At,lt,vt.normalized,vt.colorSpace);X(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(v),st,v.width,v.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(v),st,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,st,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function D(b,v,W){let at=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(v.depthTexture);et.__renderTarget=v;let vt=at?v.depthTexture.image[0]:v.depthTexture.image;(!et.__webglTexture||vt.width!==v.width||vt.height!==v.height)&&(vt.width=v.width,vt.height=v.height,v.depthTexture.needsUpdate=!0),at?mt(v.depthTexture,0):Lt(v.depthTexture,0);let At=et.__webglTexture,lt=it(v),st=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Ct=v.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xn)X(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,st,At,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,st,At,0);else if(v.depthTexture.format===Zn)X(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,st,At,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,st,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function L(b){let v=n.get(b),W=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let at=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=at}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)D(v.__webglFramebuffer[at],b,at);else b.texture.mipmaps.length>0?D(v.__webglFramebuffer[0],b,0):D(v.__webglFramebuffer,b,0);else if(W){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=i.createRenderbuffer(),N(v.__webglDepthbuffer[at],b,!1);else{let et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,vt)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),N(v.__webglDepthbuffer,b,!1);else{let et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function B(b,v,W){let at=n.get(b);v!==void 0&&pe(at.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&L(b)}function Z(b){let v=b.texture,W=n.get(b),at=n.get(v);b.addEventListener("dispose",H),O(b);let et=b.textures,vt=b.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=v.version,a.memory.textures++),vt){W.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps.length>0){W.__webglFramebuffer[lt]=[];for(let st=0;st<v.mipmaps.length;st++)W.__webglFramebuffer[lt][st]=i.createFramebuffer()}else W.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(v.mipmaps.length>0){W.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)W.__webglFramebuffer[lt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(At)for(let lt=0,st=et.length;lt<st;lt++){let Ct=n.get(et[lt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&X(b)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let lt=0;lt<et.length;lt++){let st=et[lt];W.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[lt]);let Ct=r.convert(st.format,st.colorSpace),zt=r.convert(st.type),F=y(st.internalFormat,Ct,zt,st.normalized,st.colorSpace,b.isXRRenderTarget===!0),rt=it(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,F,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,W.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),N(W.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ie(i.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)pe(W.__webglFramebuffer[lt][st],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,st);else pe(W.__webglFramebuffer[lt],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);I(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(At){for(let lt=0,st=et.length;lt<st;lt++){let Ct=et[lt],zt=n.get(Ct),F=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(F=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,zt.__webglTexture),ie(F,Ct),pe(W.__webglFramebuffer,b,Ct,i.COLOR_ATTACHMENT0+lt,F,0),I(Ct)&&E(F)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(lt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,at.__webglTexture),ie(lt,v),v.mipmaps.length>0)for(let st=0;st<v.mipmaps.length;st++)pe(W.__webglFramebuffer[st],b,v,i.COLOR_ATTACHMENT0,lt,st);else pe(W.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,lt,0);I(v)?E(lt):v.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&L(b)}function M(b){let v=b.textures;for(let W=0,at=v.length;W<at;W++){let et=v[W];if(I(et)&&et.mipmapsAutoUpdate===!0){let vt=R(b),At=n.get(et).__webglTexture;e.bindTexture(vt,At),E(vt),e.unbindTexture()}}}let ot=[];function J(b){if(b.samples>0){if(X(b)===!1){let v=b.textures,W=b.width,at=b.height,et=i.COLOR_BUFFER_BIT,vt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(b),lt=v.length>1;if(lt)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ct]);let zt=n.get(v[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,et,i.NEAREST),c===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+Ct),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&ot.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ct]);let zt=n.get(v[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function it(b){return Math.min(s.maxSamples,b.samples)}function X(b){let v=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function St(b){let v=a.render.frame;l.get(b)!==v&&(l.set(b,v),b.update())}function yt(b,v){let W=b.colorSpace,at=b.format,et=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||W!==zs&&W!==ci&&(me.getTransfer(W)===be?(at!==On||et!==dn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",W)),v}function gt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=Qt,this.resetTextureUnits=dt,this.getTextureUnits=Tt,this.setTextureUnits=Rt,this.setTexture2D=Lt,this.setTexture2DArray=Ut,this.setTexture3D=Vt,this.setTextureCube=mt,this.rebindTextures=B,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=M,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=X,this.dispose=Q}function zg(i,t){function e(n,s=ci){let r,a=me.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===Ia)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Je)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Al)return i.ALPHA;if(n===wl)return i.RGB;if(n===On)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===ir||n===sr||n===rr||n===ar)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===za||n===ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Va||n===Ha||n===Wa||n===Xa||n===or||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Va)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ha)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ya||n===$a||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oo)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ho||n===uo||n===lr||n===fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ys(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:kg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,p=null,d=null,m=null,_=null,T=typeof XRWebGLBinding<"u",g=new Kl,u={},A=e.getContextAttributes(),I=null,E=null,R=[],y=[],f=new Kt,S=null,O=null,P=new tn;P.viewport=new Ee;let k=new tn;k.viewport=new Ee;let H=[P,k],z=new wa,V=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Lt=R[ct];return Lt===void 0&&(Lt=new gs,R[ct]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Lt=R[ct];return Lt===void 0&&(Lt=new gs,R[ct]=Lt),Lt.getGripSpace()},this.getHand=function(ct){let Lt=R[ct];return Lt===void 0&&(Lt=new gs,R[ct]=Lt),Lt.getHandSpace()};function nt(ct){let Lt=y.indexOf(ct.inputSource);if(Lt===-1)return;let Ut=R[Lt];Ut!==void 0&&(Ut.update(ct.inputSource,ct.frame,h||a),Ut.dispatchEvent({type:ct.type,data:ct.inputSource}))}function K(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ut);for(let ct=0;ct<R.length;ct++){let Lt=y[ct];Lt!==null&&(y[ct]=null,R[ct].disconnect(Lt))}V=null,Q=null,g.reset();for(let ct in u)delete u[ct];if(t.setRenderTarget(I),m=null,d=null,p=null,s=null,E=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(f.width,f.height,!1),O!==null){let ct=O.camera;ct.fov=O.fov,ct.zoom=O.zoom,ct.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ct){h=ct},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ut),A.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(f),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ut=null,Vt=null,mt=null;A.depth&&(mt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ut=A.stencil?Zn:Xn,Vt=A.stencil?Gi:Un);let Ht={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new an(d.textureWidth,d.textureHeight,{format:On,type:dn,depthTexture:new Fn(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Ut),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ut={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ut),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new an(m.framebufferWidth,m.framebufferHeight,{format:On,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ut(ct){for(let Lt=0;Lt<ct.removed.length;Lt++){let Ut=ct.removed[Lt],Vt=y.indexOf(Ut);Vt>=0&&(y[Vt]=null,R[Vt].disconnect(Ut))}for(let Lt=0;Lt<ct.added.length;Lt++){let Ut=ct.added[Lt],Vt=y.indexOf(Ut);if(Vt===-1){for(let Ht=0;Ht<R.length;Ht++)if(Ht>=y.length){y.push(Ut),Vt=Ht;break}else if(y[Ht]===null){y[Ht]=Ut,Vt=Ht;break}if(Vt===-1)break}let mt=R[Vt];mt&&mt.connect(Ut)}}function tt(ct,Lt){Lt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Lt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Lt=ct.near,Ut=ct.far;g.texture!==null&&(g.depthNear>0&&(Lt=g.depthNear),g.depthFar>0&&(Ut=g.depthFar)),z.near=k.near=P.near=Lt,z.far=k.far=P.far=Ut,(V!==z.near||Q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,Q=z.far),z.layers.mask=ct.layers.mask|6,P.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;let Vt=ct.parent,mt=z.cameras;tt(z,Vt);for(let Ht=0;Ht<mt.length;Ht++)tt(mt[Ht],Vt);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&ct.isPerspectiveCamera&&(O={camera:ct,fov:ct.fov,zoom:ct.zoom}),dt(ct,z,Vt)};function dt(ct,Lt,Ut){Ut===null?ct.matrix.copy(Lt.matrixWorld):(ct.matrix.copy(Ut.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Lt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Lt.projectionMatrix),ct.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=aa*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(ct){c=ct,d!==null&&(d.fixedFoveation=ct),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(ct){return u[ct]};let Tt=null;function Rt(ct,Lt){if(l=Lt.getViewerPose(h||a),_=Lt,l!==null){let Ut=l.views;m!==null&&(t.setRenderTargetFramebuffer(E,m.framebuffer),t.setRenderTarget(E));let Vt=!1;Ut.length!==z.cameras.length&&(z.cameras.length=0,Vt=!0);for(let Wt=0;Wt<Ut.length;Wt++){let ie=Ut[Wt],Te=null;if(m!==null)Te=m.getViewport(ie);else{let Re=p.getViewSubImage(d,ie);Te=Re.viewport,Wt===0&&(t.setRenderTargetTextures(E,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(E))}let re=H[Wt];re===void 0&&(re=new tn,re.layers.enable(Wt),re.viewport=new Ee,H[Wt]=re),re.matrix.fromArray(ie.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ie.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Te.x,Te.y,Te.width,Te.height),Wt===0&&(z.matrix.copy(re.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Vt===!0&&z.cameras.push(re)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let Wt=p.getDepthInformation(Ut[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(Wt,s.renderState)}if(mt&&mt.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let Wt=0;Wt<Ut.length;Wt++){let ie=Ut[Wt].camera;if(ie){let Te=u[ie];Te||(Te=new Ys,u[ie]=Te);let re=p.getCameraImage(ie);Te.sourceTexture=re}}}}for(let Ut=0;Ut<R.length;Ut++){let Vt=y[Ut],mt=R[Ut];Vt!==null&&mt!==void 0&&mt.update(Vt,Lt,h||a)}Tt&&Tt(ct,Lt),Lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Lt}),_=null}let Qt=new qh;Qt.setAnimationLoop(Rt),this.setAnimationLoop=function(ct){Tt=ct},this.dispose=function(){}}},Vg=new _e,nu=new ae;nu.set(-1,0,0,0,1,0,0,0,1);function Hg(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Dl(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,A,I,E){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(g,u):u.isMeshLambertMaterial?(r(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(g,u),p(g,u)):u.isMeshPhongMaterial?(r(g,u),l(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(g,u),d(g,u),u.isMeshPhysicalMaterial&&m(g,u,E)):u.isMeshMatcapMaterial?(r(g,u),_(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),T(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?c(g,u,A,I):u.isSpriteMaterial?h(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===on&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===on&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let A=t.get(u),I=A.envMap,E=A.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nu),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,A,I){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*A,g.scale.value=I*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,A){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===on&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function T(g,u){let A=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wg(i,t,e,n){let s={},r={};function a(A,I){let E=I.program;n.uniformBlockBinding(A,E,s[A.id])}function o(A,I){let E=s[A.id];E===void 0&&(_(A),E=c(A),s[A.id]=E,A.addEventListener("dispose",g));let R=I.program;n.updateUBOMapping(A,R);let y=t.render.frame;r[A.id]!==y&&(h(A),r[A.id]=y)}function c(A){let I=i.createBuffer(),E=A.__size,R=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function h(A){let I=s[A.id],E=A.uniforms,R=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let y=0,f=E.length;y<f;y++){let S=E[y];if(Array.isArray(S))for(let O=0,P=S.length;O<P;O++)l(S[O],y,O,R);else l(S,y,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(A,I,E,R){if(d(A,I,E,R)===!0){let y=A.__offset,f=A.value;if(Array.isArray(f)){let S=0;for(let O=0;O<f.length;O++){let P=f[O],k=T(P,!0);p(P,A.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,A.__data)}}function p(A,I,E){typeof A=="number"||typeof A=="boolean"?I[E]=A:A.isMatrix3?(I[E]=A.elements[0],I[E+1]=A.elements[1],I[E+2]=A.elements[2],I[E+3]=0,I[E+4]=A.elements[3],I[E+5]=A.elements[4],I[E+6]=A.elements[5],I[E+7]=0,I[E+8]=A.elements[6],I[E+9]=A.elements[7],I[E+10]=A.elements[8],I[E+11]=0):ArrayBuffer.isView(A)?I.set(A.subarray(0,I.length-E),E):A.toArray(I,E)}function d(A,I,E,R){let y=A.value,f=I+"_"+E;if(Array.isArray(y)){R[f]===void 0&&(R[f]=[]);let S=R[f],O=!1;for(let P=0;P<y.length;P++)m(y[P],S,P)===!0&&(O=!0);return O}return m(y,R,f)}function m(A,I,E){if(I[E]===void 0)return typeof A=="number"||typeof A=="boolean"?I[E]=A:ArrayBuffer.isView(A)?I[E]=A.slice():I[E]=A.clone(),!0;{let R=I[E];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return I[E]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(R.equals(A)===!1)return R.copy(A),!0}}return!1}function _(A){let I=A.uniforms,E=0,R=16;for(let f=0,S=I.length;f<S;f++){let O=Array.isArray(I[f])?I[f]:[I[f]];for(let P=0,k=O.length;P<k;P++){let H=O[P],z=Array.isArray(H.value)?H.value:[H.value],V=Array.isArray(I[f])||Array.isArray(H.value),Q=E;for(let K=0,ut=z.length;K<ut;K++){let tt=z[K],dt=T(tt,V),Tt=E%R,Rt=Tt%dt.boundary,Qt=Tt+Rt;E+=Rt,Qt!==0&&R-Qt<dt.storage&&(E+=R-Qt),K===0&&(Q=E),E+=dt.storage}let nt=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new nt((E-Q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Q}}let y=E%R;return y>0&&(E+=R-y),A.__size=E,A.__cache={},this}function T(A,I){let E={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(E.boundary=4,E.storage=4):A.isVector2?(E.boundary=8,E.storage=8):A.isVector3||A.isColor?(E.boundary=16,E.storage=12):A.isVector4?(E.boundary=16,E.storage=16):A.isMatrix3?(E.boundary=16,E.storage=48):A.isMatrix4?(E.boundary=16,E.storage=64):A.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(E.boundary=16,E.storage=A.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",A),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(A){let I=A.target;I.removeEventListener("dispose",g),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function u(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:o,dispose:u}}var Xg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function qg(){return Jn===null&&(Jn=new Ws(Xg,16,16,wi,xn),Jn.name="DFG_LUT",Jn.minFilter=$e,Jn.magFilter=$e,Jn.wrapS=Hn,Jn.wrapT=Hn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var Mo=class{constructor(t={}){let{canvas:e=_h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=dn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let T=m,g=new Set([Ua,Na,Fa]),u=new Set([dn,Un,ws,Gi,Pa,La]),A=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,y=null,f=[],S=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,k=!1,H=null,z=null,V=null,Q=null;this._outputColorSpace=Qe;let nt=0,K=0,ut=null,tt=-1,dt=null,Tt=new Ee,Rt=new Ee,Qt=null,ct=new Xt(0),Lt=0,Ut=e.width,Vt=e.height,mt=1,Ht=null,fe=null,Wt=new Ee(0,0,Ut,Vt),ie=new Ee(0,0,Ut,Vt),Te=!1,re=new yi,Re=new ua,ce=!1,Ge=!1,pe=new _e,N=new q,D=new Ee,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function Z(){return ut===null?mt:1}let M=n;function ot(x,U){return e.getContext(x,U)}let J,it,X,St,yt,gt,b,v,W,at,et,vt,At,lt,st,Ct,zt,F,rt,_t,wt,It,Ft;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),M===null){let U="webgl2";if(M=ot(U,x),M===null)throw ot(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(x){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ee("WebGLRenderer: "+x.message),x}function Zt(){J=new im(M),J.init(),wt=new zg(M,J),it=new qp(M,J,t,wt),X=new Og(M,J),it.reversedDepthBuffer&&d&&X.buffers.depth.setReversed(!0),z=M.createFramebuffer(),V=M.createFramebuffer(),Q=M.createFramebuffer(),St=new am(M),yt=new bg,gt=new Bg(M,J,X,yt,it,wt,St),b=new nm(P),v=new sd(M),It=new Wp(M,v),W=new sm(M,v,St,It),at=new lm(M,W,v,It,St),F=new om(M,it,gt),st=new Yp(yt),et=new Sg(P,b,J,it,It,st),vt=new Hg(P,yt),At=new Ag,lt=new Pg(J),zt=new Hp(P,b,X,at,_,c),Ct=new Ug(P,at,it),Ft=new Wg(M,St,it,X),rt=new Xp(M,J,St),_t=new rm(M,J,St),St.programs=et.programs,P.capabilities=it,P.extensions=J,P.properties=yt,P.renderLists=At,P.shadowMap=Ct,P.state=X,P.info=St}T!==dn&&(O=new hm(T,e.width,e.height,o,s,r));let xt=new jl(P,M);this.xr=xt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let x=J.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=J.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(x){x===void 0||x===mt||(mt=x,this.setSize(Ut,Vt,!1))},this.getSize=function(x){return x.set(Ut,Vt)},this.setSize=function(x,U,j=!0){if(xt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=x,Vt=U,e.width=Math.floor(x*mt),e.height=Math.floor(U*mt),j===!0&&(e.style.width=x+"px",e.style.height=U+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set(Ut*mt,Vt*mt).floor()},this.setDrawingBufferSize=function(x,U,j){Ut=x,Vt=U,mt=j,e.width=Math.floor(x*j),e.height=Math.floor(U*j),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,x,U)},this.setEffects=function(x){if(T===dn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let U=0;U<x.length;U++)if(x[U].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Tt)},this.getViewport=function(x){return x.copy(Wt)},this.setViewport=function(x,U,j,Y){x.isVector4?Wt.set(x.x,x.y,x.z,x.w):Wt.set(x,U,j,Y),X.viewport(Tt.copy(Wt).multiplyScalar(Z()).round())},this.getScissor=function(x){return x.copy(ie)},this.setScissor=function(x,U,j,Y){x.isVector4?ie.set(x.x,x.y,x.z,x.w):ie.set(x,U,j,Y),X.scissor(Rt.copy(ie).multiplyScalar(Z()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(x){X.setScissorTest(Te=x)},this.setOpaqueSort=function(x){Ht=x},this.setTransparentSort=function(x){fe=x},this.getClearColor=function(x){return x.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(x=!0,U=!0,j=!0){let Y=0;if(x){let $=!1;if(ut!==null){let Mt=ut.texture.format;$=g.has(Mt)}if($){let Mt=ut.texture.type,Bt=u.has(Mt),Et=zt.getClearColor(),Pt=zt.getClearAlpha(),qt=Et.r,Jt=Et.g,ue=Et.b;Bt?(A[0]=qt,A[1]=Jt,A[2]=ue,A[3]=Pt,M.clearBufferuiv(M.COLOR,0,A)):(I[0]=qt,I[1]=Jt,I[2]=ue,I[3]=Pt,M.clearBufferiv(M.COLOR,0,I))}else Y|=M.COLOR_BUFFER_BIT}U&&(Y|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&M.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),H=x},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),O!==null&&O.dispose(),zt.dispose(),At.dispose(),lt.dispose(),gt.dispose(),yt.dispose(),b.dispose(),at.dispose(),W.dispose(),It.dispose(),Ft.dispose(),et.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",xr),xt.removeEventListener("sessionend",wn),ti.stop()};function te(x){x.preventDefault(),Pl("WebGLRenderer: Context Lost."),k=!0}function kt(){Pl("WebGLRenderer: Context Restored."),k=!1;let x=St.autoReset,U=Ct.enabled,j=Ct.autoUpdate,Y=Ct.needsUpdate,$=Ct.type;Zt(),St.autoReset=x,Ct.enabled=U,Ct.autoUpdate=j,Ct.needsUpdate=Y,Ct.type=$}function Nt(x){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function le(x){let U=x.target;U.removeEventListener("dispose",le),Ne(U)}function Ne(x){cn(x),yt.remove(x)}function cn(x){let U=yt.get(x).programs;U!==void 0&&(U.forEach(function(j){et.releaseProgram(j)}),(x.isShaderMaterial||x.isNodeMaterial)&&et.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,j,Y,$,Mt){U===null&&(U=L);let Bt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Et=ht(x,U,j,Y,$);X.setMaterial(Y,Bt);let Pt=j.index,qt=1;if(Y.wireframe===!0){if(Pt=W.getWireframeAttribute(j),Pt===void 0)return;qt=2}let Jt=j.drawRange,ue=j.attributes.position,Gt=Jt.start*qt,oe=(Jt.start+Jt.count)*qt;Mt!==null&&(Gt=Math.max(Gt,Mt.start*qt),oe=Math.min(oe,(Mt.start+Mt.count)*qt)),Pt!==null?(Gt=Math.max(Gt,0),oe=Math.min(oe,Pt.count)):ue!=null&&(Gt=Math.max(Gt,0),oe=Math.min(oe,ue.count));let de=oe-Gt;if(de<0||de===1/0)return;It.setup($,Y,Et,j,Pt);let Se,ve=rt;if(Pt!==null&&(Se=v.get(Pt),ve=_t,ve.setIndex(Se)),$.isMesh)Y.wireframe===!0?(X.setLineWidth(Y.wireframeLinewidth*Z()),ve.setMode(M.LINES)):ve.setMode(M.TRIANGLES);else if($.isLine){let ft=Y.linewidth;ft===void 0&&(ft=1),X.setLineWidth(ft*Z()),$.isLineSegments?ve.setMode(M.LINES):$.isLineLoop?ve.setMode(M.LINE_LOOP):ve.setMode(M.LINE_STRIP)}else $.isPoints?ve.setMode(M.POINTS):$.isSprite&&ve.setMode(M.TRIANGLES);if($.isBatchedMesh)if(J.get("WEBGL_multi_draw"))ve.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ft=$._multiDrawStarts,bt=$._multiDrawCounts,xe=$._multiDrawCount,se=Pt?v.get(Pt).bytesPerElement:1,Ve=yt.get(Y).currentProgram.getUniforms();for(let Le=0;Le<xe;Le++)Ve.setValue(M,"_gl_DrawID",Le),ve.render(ft[Le]/se,bt[Le])}else if($.isInstancedMesh)ve.renderInstances(Gt,de,$.count);else if(j.isInstancedBufferGeometry){let ft=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,bt=Math.min(j.instanceCount,ft);ve.renderInstances(Gt,de,bt)}else ve.render(Gt,de)};function Ps(x,U,j,Y){H!==null&&x.isNodeMaterial&&H.setObject(Y,x),ce===!0&&st.setState(x,j,!1),x.transparent===!0&&x.side===$n&&x.forceSinglePass===!1?(x.side=on,x.needsUpdate=!0,ei(x,U,Y),x.side=Ti,x.needsUpdate=!0,ei(x,U,Y),x.side=$n):ei(x,U,Y)}this.compile=function(x,U,j=null){j===null&&(j=x),H!==null&&H.renderStart(x,U,j),y=lt.get(j),y.init(U),S.push(y),j.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),x!==j&&x.traverseVisible(function($){$.isLight&&$.layers.test(U.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights(),H!==null&&H.updateLights(y.state.lightsArray),Ge=this.localClippingEnabled,ce=st.init(this.clippingPlanes,Ge),ce===!0&&st.setGlobalState(this.clippingPlanes,U),H!==null&&Ct.render(y.state.shadowsArray,j,U);let Y=new Set;return x.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Mt=$.material;if(Mt)if(Array.isArray(Mt))for(let Bt=0;Bt<Mt.length;Bt++){let Et=Mt[Bt];Ps(Et,j,U,$),Y.add(Et)}else Ps(Mt,j,U,$),Y.add(Mt)}),y=S.pop(),H!==null&&H.renderEnd(),Y},this.compileAsync=function(x,U,j=null){let Y=this.compile(x,U,j);return new Promise($=>{function Mt(){if(Y.forEach(function(Bt){let Pt=yt.get(Bt).currentProgram;(Pt===void 0||Pt.isReady())&&Y.delete(Bt)}),Y.size===0){$(x);return}setTimeout(Mt,10)}J.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let we=null;function Eo(x){we&&we(x)}function xr(){ti.stop()}function wn(){ti.start()}let ti=new qh;ti.setAnimationLoop(Eo),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(x){we=x,xt.setAnimationLoop(x),x===null?ti.stop():ti.start()},xt.addEventListener("sessionstart",xr),xt.addEventListener("sessionend",wn),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;H!==null&&H.renderStart(x,U);let j=xt.enabled===!0&&xt.isPresenting===!0,Y=O!==null&&(ut===null||j)&&O.begin(P,ut);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(U),U=xt.getCamera()),x.isScene===!0&&x.onBeforeRender(P,x,U,ut),y=lt.get(x,S.length),y.init(U),y.state.textureUnits=gt.getTextureUnits(),S.push(y),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Re.setFromArrayCamera(U):re.setFromProjectionMatrix(pe,Mn,U.reversedDepth),Ge=this.localClippingEnabled,ce=st.init(this.clippingPlanes,Ge),R=At.get(x,f.length),R.init(),f.push(R),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Bt=P.xr.getDepthSensingMesh();Bt!==null&&ui(Bt,U,-1/0,P.sortObjects)}ui(x,U,0,P.sortObjects),R.finish(),H!==null&&H.updateLights(y.state.lightsArray),P.sortObjects===!0&&R.sort(Ht,fe),B=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,B&&zt.addToRenderList(R,x),this.info.autoReset===!0&&this.info.reset(),ce===!0&&st.beginShadows();let $=y.state.shadowsArray;if(Ct.render($,x,U),ce===!0&&st.endShadows(),(Y&&O.hasRenderPass())===!1){let Bt=R.opaque,Et=R.transmissive;if(y.setupLights(),U.isArrayCamera){let Pt=U.cameras;if(Et.length>0)for(let qt=0,Jt=Pt.length;qt<Jt;qt++){let ue=Pt[qt];vr(Bt,Et,x,ue)}B&&zt.render(x);for(let qt=0,Jt=Pt.length;qt<Jt;qt++){let ue=Pt[qt];Wi(R,x,ue,ue.viewport)}}else Et.length>0&&vr(Bt,Et,x,U),B&&zt.render(x),Wi(R,x,U)}ut!==null&&K===0&&(gt.updateMultisampleRenderTarget(ut),gt.updateRenderTargetMipmap(ut)),Y&&O.end(P),x.isScene===!0&&x.onAfterRender(P,x,U),It.resetDefaultState(),tt=-1,dt=null,S.pop(),S.length>0?(y=S[S.length-1],gt.setTextureUnits(y.state.textureUnits),ce===!0&&st.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?R=f[f.length-1]:R=null,H!==null&&H.renderEnd()};function ui(x,U,j,Y){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)j=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)y.pushLight(x),x.castShadow&&y.pushShadow(x);else if(x.isSprite){let Bt=U.isArrayCamera?Re:re;if(!x.frustumCulled||x.intersectsFrustum(Bt)){Y&&D.setFromMatrixPosition(x.matrixWorld).applyMatrix4(pe);let Et=at.update(x),Pt=x.material;Pt.visible&&R.push(x,Et,Pt,j,D.z,null,U)}}else if(x.isMesh||x.isLine||x.isPoints){let Bt=U.isArrayCamera?Re:re;if(!x.frustumCulled||x.intersectsFrustum(Bt)){let Et=at.update(x),Pt=x.material;if(Y&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),D.copy(x.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),D.copy(Et.boundingSphere.center)),D.applyMatrix4(x.matrixWorld).applyMatrix4(pe)),Array.isArray(Pt)){let qt=Et.groups;for(let Jt=0,ue=qt.length;Jt<ue;Jt++){let Gt=qt[Jt],oe=Pt[Gt.materialIndex];oe&&oe.visible&&R.push(x,Et,oe,j,D.z,Gt,U)}}else Pt.visible&&R.push(x,Et,Pt,j,D.z,null,U)}}}let Mt=x.children;for(let Bt=0,Et=Mt.length;Bt<Et;Bt++)ui(Mt[Bt],U,j,Y)}function Wi(x,U,j,Y){let{opaque:$,transmissive:Mt,transparent:Bt}=x;y.setupLightsView(j),ce===!0&&st.setGlobalState(P.clippingPlanes,j),Y&&X.viewport(Tt.copy(Y)),$.length>0&&Xi($,U,j),Mt.length>0&&Xi(Mt,U,j),Bt.length>0&&Xi(Bt,U,j),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function vr(x,U,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){let Gt=J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new an(1,1,{generateMipmaps:!0,type:Gt?xn:dn,minFilter:ki,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Mt=y.state.transmissionRenderTarget[Y.id],Bt=Y.viewport||Tt;Mt.setSize(Bt.z*P.transmissionResolutionScale,Bt.w*P.transmissionResolutionScale);let Et=P.getRenderTarget(),Pt=P.getActiveCubeFace(),qt=P.getActiveMipmapLevel();P.setRenderTarget(Mt),P.getClearColor(ct),Lt=P.getClearAlpha(),Lt<1&&P.setClearColor(16777215,.5),P.clear(),B&&zt.render(j);let Jt=P.toneMapping;P.toneMapping=Tn;let ue=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),ce===!0&&st.setGlobalState(P.clippingPlanes,Y),Xi(x,j,Y),gt.updateMultisampleRenderTarget(Mt),gt.updateRenderTargetMipmap(Mt),J.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let oe=0,de=U.length;oe<de;oe++){let Se=U[oe],{object:ve,geometry:ft,material:bt,group:xe}=Se;if(bt.side===$n&&ve.layers.test(Y.layers)){let se=bt.side;bt.side=on,bt.needsUpdate=!0,qi(ve,j,Y,ft,bt,xe),bt.side=se,bt.needsUpdate=!0,Gt=!0}}Gt===!0&&(gt.updateMultisampleRenderTarget(Mt),gt.updateRenderTargetMipmap(Mt))}P.setRenderTarget(Et,Pt,qt),P.setClearColor(ct,Lt),ue!==void 0&&(Y.viewport=ue),P.toneMapping=Jt}function Xi(x,U,j){let Y=U.isScene===!0?U.overrideMaterial:null;for(let $=0,Mt=x.length;$<Mt;$++){let Bt=x[$],{object:Et,geometry:Pt,group:qt}=Bt,Jt=Bt.material;Jt.allowOverride===!0&&Y!==null&&(Jt=Y),Et.layers.test(j.layers)&&qi(Et,U,j,Pt,Jt,qt)}}function qi(x,U,j,Y,$,Mt){H!==null&&$.isNodeMaterial&&H.setObject(x,$),x.onBeforeRender(P,U,j,Y,$,Mt),x.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),$.onBeforeRender(P,U,j,Y,x,Mt),$.transparent===!0&&$.side===$n&&$.forceSinglePass===!1?($.side=on,$.needsUpdate=!0,P.renderBufferDirect(j,U,Y,$,x,Mt),$.side=Ti,$.needsUpdate=!0,P.renderBufferDirect(j,U,Y,$,x,Mt),$.side=$n):P.renderBufferDirect(j,U,Y,$,x,Mt),x.onAfterRender(P,U,j,Y,$,Mt)}function Yi(x){let U=0;for(let j of x)j.texture!==null&&U++;return U}function ei(x,U,j){U.isScene!==!0&&(U=L);let Y=yt.get(x),$=y.state.lights,Mt=y.state.shadowsArray,Bt=$.state.version,Et=et.getParameters(x,$.state,Mt,U,j,y.state.lightProbeGridArray),Pt=et.getProgramCacheKey(Et),qt=Y.programs;Y.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,Y.fog=U.fog;let Jt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;Y.envMap=b.get(x.envMap||Y.environment,Jt),Y.envMapRotation=Y.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,qt===void 0&&(x.addEventListener("dispose",le),qt=new Map,Y.programs=qt,Y.programVariants=new Map);let ue=qt.get(Pt);if(ue!==void 0){if(Y.currentProgram===ue&&Y.lightsStateVersion===Bt)return G(x,Et),ue}else Et.uniforms=et.getUniforms(x),H!==null&&x.isNodeMaterial&&H.build(x,j,Et),x.onBeforeCompile(Et,P),ue=et.acquireProgram(Et,Pt),qt.set(Pt,ue),Y.uniforms=Et.uniforms;let Gt=Y.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Gt.clippingPlanes=st.uniform),G(x,Et),Y.needsLights=$t(x),Y.lightsStateVersion=Bt,Y.needsLights&&(Gt.ambientLightColor.value=$.state.ambient,Gt.sunLights.value=$.state.sun,Gt.sunLightShadows.value=$.state.sunShadow,Gt.directionalLights.value=$.state.directional,Gt.directionalLightShadows.value=$.state.directionalShadow,Gt.spotLights.value=$.state.spot,Gt.spotLightShadows.value=$.state.spotShadow,Gt.rectAreaLights.value=$.state.rectArea,Gt.ltc_1.value=$.state.rectAreaLTC1,Gt.ltc_2.value=$.state.rectAreaLTC2,Gt.pointLights.value=$.state.point,Gt.pointLightShadows.value=$.state.pointShadow,Gt.hemisphereLights.value=$.state.hemi,Gt.sunShadowMatrix.value=$.state.sunShadowMatrix,Gt.sunShadowCascade.value=$.state.sunShadowCascade,Gt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Gt.spotLightMatrix.value=$.state.spotLightMatrix,Gt.spotLightMap.value=$.state.spotLightMap,Gt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=Yi(y.state.lightProbeGridArray),Y.currentProgram=ue,Y.uniformsList=null,ue}function $i(x,U,j,Y,$){let Mt=yt.get(x),Bt=Mt.currentProgram.id+","+Y+","+$,Et=Mt.programVariants.get(Bt);return Et===void 0?(Et=ei(x,U,j),Mt.programVariants.set(Bt,Et)):(Mt.currentProgram=Et,Mt.uniformsList=null,Mt.outputColorSpace=Y,Mt.toneMapping=$),Et}function w(x){if(x.uniformsList===null){let U=x.currentProgram.getUniforms();x.uniformsList=Es.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function G(x,U){let j=yt.get(x);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function ht(x,U,j,Y,$){U.isScene!==!0&&(U=L),gt.resetTextureUnits();let Mt=U.fog,Bt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?U.environment:null,Et=ut===null?P.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:me.workingColorSpace,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qt=b.get(Y.envMap||Bt,Pt),Jt=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ue=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Gt=!!j.morphAttributes.position,oe=!!j.morphAttributes.normal,de=!!j.morphAttributes.color,Se=Tn;Y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Se=P.toneMapping);let ve=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ft=ve!==void 0?ve.length:0,bt=yt.get(Y),xe=y.state.lights;if(ce===!0&&(Ge===!0||x!==dt)){let Ie=x===dt&&Y.id===tt;st.setState(Y,x,Ie)}let se=!1,Ve=!1;Y.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==xe.state.version||$.isBatchedMesh&&bt.batching===!1||!$.isBatchedMesh&&bt.batching===!0||$.isBatchedMesh&&bt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&bt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&bt.instancing===!1||!$.isInstancedMesh&&bt.instancing===!0||$.isSkinnedMesh&&bt.skinning===!1||!$.isSkinnedMesh&&bt.skinning===!0||$.isInstancedMesh&&bt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&bt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&bt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&bt.instancingMorph===!1&&$.morphTexture!==null||bt.envMap!==qt||Y.fog===!0&&bt.fog!==Mt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==st.numPlanes||bt.numIntersection!==st.numIntersection)||bt.vertexAlphas!==Jt||bt.vertexTangents!==ue||bt.morphTargets!==Gt||bt.morphNormals!==oe||bt.morphColors!==de||bt.morphTargetsCount!==ft||bt.numLightProbeGrids!==Yi(y.state.lightProbeGridArray)?se=!0:(bt.outputColorSpace!==Et||bt.toneMapping!==Se)&&(Ve=!0):(se=!0,bt.__version=Y.version);let Le=bt.currentProgram;(se===!0||Ve===!0)&&(Le=Ve===!0?$i(Y,U,$,Et,Se):ei(Y,U,$),H&&Y.isNodeMaterial&&H.onUpdateProgram(Y,Le,bt));let yr=!1,di=!1,Ei=!1,ye=Le.getUniforms(),Ye=bt.uniforms;if(X.useProgram(Le.program)&&(yr=!0,di=!0,Ei=!0),Y.id!==tt&&(tt=Y.id,di=!0),yr||dt!==x){X.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),ye.setValue(M,"projectionMatrix",x.projectionMatrix),ye.setValue(M,"viewMatrix",x.matrixWorldInverse);let He=ye.map.cameraPosition;He!==void 0&&He.setValue(M,N.setFromMatrixPosition(x.matrixWorld)),it.logarithmicDepthBuffer&&ye.setValue(M,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ye.setValue(M,"isOrthographic",x.isOrthographicCamera===!0),dt!==x&&(dt=x,di=!0,Ei=!0)}if(bt.needsLights&&(xe.state.sunShadowMap.length>0&&ye.setValue(M,"sunShadowMap",xe.state.sunShadowMap,gt),xe.state.directionalShadowMap.length>0&&ye.setValue(M,"directionalShadowMap",xe.state.directionalShadowMap,gt),xe.state.spotShadowMap.length>0&&ye.setValue(M,"spotShadowMap",xe.state.spotShadowMap,gt),xe.state.pointShadowMap.length>0&&ye.setValue(M,"pointShadowMap",xe.state.pointShadowMap,gt)),$.isSkinnedMesh){ye.setOptional(M,$,"bindMatrix"),ye.setOptional(M,$,"bindMatrixInverse");let Ie=$.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ye.setValue(M,"boneTexture",Ie.boneTexture,gt))}$.isBatchedMesh&&(ye.setOptional(M,$,"batchingTexture"),ye.setValue(M,"batchingTexture",$._matricesTexture,gt),ye.setOptional(M,$,"batchingIdTexture"),ye.setValue(M,"batchingIdTexture",$._indirectTexture,gt),ye.setOptional(M,$,"batchingColorTexture"),$._colorsTexture!==null&&ye.setValue(M,"batchingColorTexture",$._colorsTexture,gt));let En=j.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&F.update($,j,Le),(di||bt.receiveShadow!==$.receiveShadow)&&(bt.receiveShadow=$.receiveShadow,ye.setValue(M,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&U.environment!==null&&(Ye.envMapIntensity.value=U.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=qg()),di){if(ye.setValue(M,"toneMappingExposure",P.toneMappingExposure),bt.needsLights&&pt(Ye,Ei),Mt&&Y.fog===!0&&vt.refreshFogUniforms(Ye,Mt),vt.refreshMaterialUniforms(Ye,Y,mt,Vt,y.state.transmissionRenderTarget[x.id]),bt.needsLights&&bt.numLightProbeGrids>0){let Ie=E,He=0;for(let kn of y.state.lightProbeGridArray)kn.texture!==null&&(Ie.textures[He]=kn.texture,Ie.min[He]=kn.boundingBox.min,Ie.max[He]=kn.boundingBox.max,Ie.resolution[He]=kn.resolution,Ie.intensity[He]=kn.intensity,He++);for(let kn in Ie)Ie[kn].length=He;Ye.probesSH.value=Ie.textures,Ye.probesMin.value=Ie.min,Ye.probesMax.value=Ie.max,Ye.probesResolution.value=Ie.resolution,Ye.probesIntensity.value=Ie.intensity}Es.upload(M,w(bt),Ye,gt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Es.upload(M,w(bt),Ye,gt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ye.setValue(M,"center",$.center),ye.setValue(M,"modelViewMatrix",$.modelViewMatrix),ye.setValue(M,"normalMatrix",$.normalMatrix),ye.setValue(M,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Ie=Y.uniformsGroups;for(let He=0,kn=Ie.length;He<kn;He++){let lc=Ie[He];Ft.update(lc,Le),Ft.bind(lc,Le)}}return Le}function pt(x,U){x.ambientLightColor.needsUpdate=U,x.sunLights.needsUpdate=U,x.sunLightShadows.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function $t(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(x,U,j){let Y=yt.get(x);Y.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),yt.get(x.texture).__webglTexture=U,yt.get(x.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,U){let j=yt.get(x);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(x,U=0,j=0){ut=x,nt=U,K=j;let Y=null,$=!1,Mt=!1;if(x){let Et=yt.get(x);if(Et.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(M.FRAMEBUFFER,Et.__webglFramebuffer),Tt.copy(x.viewport),Rt.copy(x.scissor),Qt=x.scissorTest,X.viewport(Tt),X.scissor(Rt),X.setScissorTest(Qt),tt=-1;return}else if(Et.__webglFramebuffer===void 0)gt.setupRenderTarget(x);else if(Et.__hasExternalTextures)gt.rebindTextures(x,yt.get(x.texture).__webglTexture,yt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Jt=x.depthTexture;if(Et.__boundDepthTexture!==Jt){if(Jt!==null&&yt.has(Jt)&&(x.width!==Jt.image.width||x.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(x)}}let Pt=x.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Mt=!0);let qt=yt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(qt[U])?Y=qt[U][j]:Y=qt[U],$=!0):x.samples>0&&gt.useMultisampledRTT(x)===!1?Y=yt.get(x).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[j]:Y=qt,Tt.copy(x.viewport),Rt.copy(x.scissor),Qt=x.scissorTest}else Tt.copy(Wt).multiplyScalar(mt).round(),Rt.copy(ie).multiplyScalar(mt).round(),Qt=Te;if(j!==0&&(Y=z),X.bindFramebuffer(M.FRAMEBUFFER,Y)&&X.drawBuffers(x,Y),X.viewport(Tt),X.scissor(Rt),X.setScissorTest(Qt),$){let Et=yt.get(x.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+U,Et.__webglTexture,j)}else if(Mt){let Et=U;for(let Pt=0;Pt<x.textures.length;Pt++){let qt=yt.get(x.textures[Pt]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Pt,qt.__webglTexture,j,Et)}}else if(x!==null&&j!==0){let Et=yt.get(x.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Et.__webglTexture,j)}tt=-1};function Dt(x){let U=yt.get(x);return(U.__readFormat!==x.format||U.__readType!==x.type)&&(U.__readFormat=x.format,U.__readType=x.type,U.__formatReadable=it.textureFormatReadable(x.format),U.__typeReadable=it.textureTypeReadable(x.type)),U}this.readRenderTargetPixels=function(x,U,j,Y,$,Mt,Bt,Et=0){if(!(x&&x.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=yt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let qt=X.getBoundFramebuffer(M.READ_FRAMEBUFFER);X.bindFramebuffer(M.READ_FRAMEBUFFER,Pt);try{let Jt=x.textures[Et],ue=Jt.format,Gt=Jt.type;x.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Et);let oe=Dt(Jt);if(oe.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-Y&&j>=0&&j<=x.height-$&&M.readPixels(U,j,Y,$,wt.convert(ue),wt.convert(Gt),Mt)}finally{X.bindFramebuffer(M.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(x,U,j,Y,$,Mt,Bt,Et=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=yt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(U>=0&&U<=x.width-Y&&j>=0&&j<=x.height-$){let qt=X.getBoundFramebuffer(M.READ_FRAMEBUFFER);X.bindFramebuffer(M.READ_FRAMEBUFFER,Pt);let Jt=x.textures[Et],ue=Jt.format,Gt=Jt.type;x.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Et);let oe=Dt(Jt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,de),M.bufferData(M.PIXEL_PACK_BUFFER,Mt.byteLength,M.STREAM_READ),M.readPixels(U,j,Y,$,wt.convert(ue),wt.convert(Gt),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),X.bindFramebuffer(M.READ_FRAMEBUFFER,qt);let Se=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await vh(M,Se,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,de),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Mt),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(de),M.deleteSync(Se),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,U=null,j=0){let Y=Math.pow(2,-j),$=Math.floor(x.image.width*Y),Mt=Math.floor(x.image.height*Y),Bt=U!==null?U.x:0,Et=U!==null?U.y:0;gt.setTexture2D(x,0),X.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,j,0,0,Bt,Et,$,Mt),X.unbindTexture()},this.copyTextureToTexture=function(x,U,j=null,Y=null,$=0,Mt=0){let Bt,Et,Pt,qt,Jt,ue,Gt,oe,de,Se=x.isCompressedTexture?x.mipmaps[Mt]:x.image;if(j!==null)Bt=j.max.x-j.min.x,Et=j.max.y-j.min.y,Pt=j.isBox3?j.max.z-j.min.z:1,qt=j.min.x,Jt=j.min.y,ue=j.isBox3?j.min.z:0;else{let ye=Math.pow(2,-$);Bt=Math.floor(x.width*ye),Et=Math.floor(x.height*ye),x.isDataArrayTexture?Pt=Se.depth:x.isData3DTexture?Pt=Math.floor(Se.depth*ye):Pt=1,qt=0,Jt=0,ue=0}Y!==null?(Gt=Y.x,oe=Y.y,de=Y.z):(Gt=0,oe=0,de=0);let ve=wt.convert(U.format),ft=wt.convert(U.type),bt;U.isData3DTexture?(gt.setTexture3D(U,0),bt=M.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(gt.setTexture2DArray(U,0),bt=M.TEXTURE_2D_ARRAY):(gt.setTexture2D(U,0),bt=M.TEXTURE_2D),X.activeTexture(M.TEXTURE0),X.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,U.flipY),X.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),X.pixelStorei(M.UNPACK_ALIGNMENT,U.unpackAlignment);let xe=X.getParameter(M.UNPACK_ROW_LENGTH),se=X.getParameter(M.UNPACK_IMAGE_HEIGHT),Ve=X.getParameter(M.UNPACK_SKIP_PIXELS),Le=X.getParameter(M.UNPACK_SKIP_ROWS),yr=X.getParameter(M.UNPACK_SKIP_IMAGES);X.pixelStorei(M.UNPACK_ROW_LENGTH,Se.width),X.pixelStorei(M.UNPACK_IMAGE_HEIGHT,Se.height),X.pixelStorei(M.UNPACK_SKIP_PIXELS,qt),X.pixelStorei(M.UNPACK_SKIP_ROWS,Jt),X.pixelStorei(M.UNPACK_SKIP_IMAGES,ue);let di=x.isDataArrayTexture||x.isData3DTexture,Ei=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){let ye=yt.get(x),Ye=yt.get(U),En=yt.get(ye.__renderTarget),Ie=yt.get(Ye.__renderTarget);X.bindFramebuffer(M.READ_FRAMEBUFFER,En.__webglFramebuffer),X.bindFramebuffer(M.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let He=0;He<Pt;He++)di&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,yt.get(x).__webglTexture,$,ue+He),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,Mt,de+He)),M.blitFramebuffer(qt,Jt,qt+Bt,Jt+Et,Gt,oe,Gt+Bt,oe+Et,M.DEPTH_BUFFER_BIT,M.NEAREST);X.bindFramebuffer(M.READ_FRAMEBUFFER,null),X.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if($!==0||x.isRenderTargetTexture||yt.has(x)){let ye=yt.get(x),Ye=yt.get(U);X.bindFramebuffer(M.READ_FRAMEBUFFER,V),X.bindFramebuffer(M.DRAW_FRAMEBUFFER,Q);for(let En=0;En<Pt;En++)di?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ye.__webglTexture,$,ue+En):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ye.__webglTexture,$),Ei?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ye.__webglTexture,Mt,de+En):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ye.__webglTexture,Mt),$!==0?M.blitFramebuffer(qt,Jt,qt+Bt,Jt+Et,Gt,oe,Gt+Bt,oe+Et,M.COLOR_BUFFER_BIT,M.NEAREST):Ei?M.copyTexSubImage3D(bt,Mt,Gt,oe,de+En,qt,Jt,Bt,Et):M.copyTexSubImage2D(bt,Mt,Gt,oe,qt,Jt,Bt,Et);X.bindFramebuffer(M.READ_FRAMEBUFFER,null),X.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else Ei?x.isDataTexture||x.isData3DTexture?M.texSubImage3D(bt,Mt,Gt,oe,de,Bt,Et,Pt,ve,ft,Se.data):U.isCompressedArrayTexture?M.compressedTexSubImage3D(bt,Mt,Gt,oe,de,Se.width,Se.height,Pt,ve,Se.data):M.texSubImage3D(bt,Mt,Gt,oe,de,Bt,Et,Pt,ve,ft,Se):x.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Mt,Gt,oe,Bt,Et,ve,ft,Se.data):x.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Mt,Gt,oe,Se.width,Se.height,ve,Se.data):M.texSubImage2D(M.TEXTURE_2D,Mt,Gt,oe,Bt,Et,ve,ft,Se);X.pixelStorei(M.UNPACK_ROW_LENGTH,xe),X.pixelStorei(M.UNPACK_IMAGE_HEIGHT,se),X.pixelStorei(M.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(M.UNPACK_SKIP_ROWS,Le),X.pixelStorei(M.UNPACK_SKIP_IMAGES,yr),Mt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&M.generateMipmap(bt),X.unbindTexture()},this.initRenderTarget=function(x){yt.get(x).__webglFramebuffer===void 0&&gt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?gt.setTextureCube(x,0):x.isData3DTexture?gt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?gt.setTexture2DArray(x,0):gt.setTexture2D(x,0),X.unbindTexture()},this.resetState=function(){nt=0,K=0,ut=null,X.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};function su(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Sn;c.morphTargetsRelative=o;let h=0;for(let l=0;l<i.length;++l){let p=i[l],d=0,m=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in p.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(p.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in p.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(p.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,_,l),h+=_}}if(e){let l=0,p=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let _=0;_<m.count;++_)p.push(m.getX(_)+l);l+=i[d].attributes.position.count}c.setIndex(p)}for(let l in r){let p=iu(r[l]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,p)}for(let l in a){let p=a[l][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<p;++d){let m=[];for(let T=0;T<a[l].length;++T)m.push(a[l][T][d]);let _=iu(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(_)}}}return c}function iu(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let l=i[h];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=l.isInterleavedBufferAttribute?Je:l.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let a=new t(r),o=new en(a,e,n),c=0;for(let h=0;h<i.length;++h){let l=i[h];if(l.isInterleavedBufferAttribute){let p=c/e;for(let d=0,m=l.count;d<m;d++)for(let _=0;_<e;_++){let T=l.getComponent(d,_);o.setComponent(d+p,_,T)}}else a.set(l.array,c);c+=l.count*e}return s!==void 0&&(o.gpuType=s),o}var Yg=new Float64Array(1),Ev=new Int32Array(Yg.buffer);var C={ink:"#1D1D1F",paper:"#F6F3EA",plat:"#E7E2D5",b:"#2F5BEA",y:"#FFD21F",r:"#FF4B3A",g:"#19C25F",p:"#FF8DEA",sky:"#7CCBEE"},Is=[["MORNING",`Prompt first,
coffee second.`,"\u671D\u3044\u3061\u3070\u3093\u306B\u3001\u65B0\u3057\u3044AI\u3092\u3055\u308F\u308B\u3002"],["BUILD",`Tool not found?
Make it.`,"\u898B\u3064\u304B\u3089\u306A\u3044\u9053\u5177\u306F\u3001\u3064\u304F\u3063\u3066\u3057\u307E\u3046\u3002"],["CRAFT",`Human
in the loop.`,"AI\u306E\u51FA\u529B\u306F\u3001\u6700\u5F8C\u306B\u4EBA\u306E\u76EE\u3067\u4ED5\u4E0A\u3052\u308B\u3002"],["OPEN",`Show
the recipe.`,"\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u306F\u3001\u305C\u3093\u3076\u898B\u305B\u308B\u3002"],["AUTOMATE",`Boring first,
to the AI.`,"\u9000\u5C48\u306A\u4F5C\u696D\u304B\u3089\u3001\u5148\u306BAI\u3078\u307E\u304B\u305B\u308B\u3002"],["SPEED",`First draft
in a week.`,"\u521D\u56DE\u30A2\u30C3\u30D7\u306F\u30011\u9031\u9593\u4EE5\u5185\u306B\u3002"],["UPDATE",`Yesterday\u2019s
best is old.`,"\u6628\u65E5\u306E\u6B63\u89E3\u3082\u3001\u4ECA\u65E5\u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3059\u308B\u3002"],["PLAY",`Play is
a feature.`,"\u904A\u3073\u5FC3\u306F\u3001\u4ED5\u69D8\u306E\u3072\u3068\u3064\u3002"],["TOGETHER",`Mania is
contagious.`,"\u5922\u4E2D\u306F\u3001\u3068\u306A\u308A\u306E\u4EBA\u306B\u3046\u3064\u308B\u3002"],["POLICY",`Stay hungry,
Stay mania.`,"\u305A\u3063\u3068\u3001\u5922\u4E2D\u3067\u3002"]],fr=[["SR","\u307E\u308F\u3059","SNS\u306E\u81EA\u52D5\u904B\u7528","\u6295\u7A3F\u306E\u753B\u50CF\u3065\u304F\u308A\u304B\u3089\u4E88\u7D04\u6295\u7A3F\u307E\u3067\u3001\u6BCE\u65E5\u307E\u308F\u308B\u4ED5\u7D44\u307F\u306B\u3002","#FFD21F"],["SR","\u307E\u308F\u3059","\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304F\u308A\u8FD4\u3057\u306E\u4F5C\u696D\u3092\u6D17\u3044\u51FA\u3057\u3066\u3001AI\u306B\u307E\u304B\u305B\u3089\u308C\u308B\u5F62\u3078\u3002","#19C25F"],["R","\u307E\u308F\u3059","\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u3042\u3061\u3053\u3061\u306E\u6570\u5B57\u3092\u96C6\u3081\u3066\u3001\u3072\u3068\u76EE\u3067\u898B\u3089\u308C\u308B\u3088\u3046\u306B\u3002","#7CCBEE"],["SSR","\u3064\u304F\u308B","\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\u4F01\u753B\u304B\u3089LP\u30FB\u52D5\u753B\u30FB\u30DF\u30CB\u30B2\u30FC\u30E0\u307E\u3067\u3001\u7A93\u53E3\u3072\u3068\u3064\u3067\u3002","#FF4B3A"],["R","\u3064\u304F\u308B","LP\u30C7\u30B6\u30A4\u30F3","\u69CB\u6210\u30FB\u30B3\u30D4\u30FC\u304B\u3089\u30D3\u30B8\u30E5\u30A2\u30EB\u3001\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u307E\u3067\u3002","#2F5BEA"],["R","\u3064\u304F\u308B","\u52D5\u753B\u4F5C\u6210","AI\u306E\u6620\u50CF\u7D20\u6750\u3068\u7DE8\u96C6\u6280\u8853\u3067\u3001\u4E00\u672C\u306E\u52D5\u753B\u306B\u3002","#FF8DEA"],["SR","\u3064\u304F\u308B","\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\u30EA\u30F3\u30AF\u3092\u958B\u304F\u3060\u3051\u3067\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3002","#19C25F"],["SR","\u3064\u304F\u308B","\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9","3D\u306E\u30D6\u30FC\u30B9\u6848\u304B\u3089\u3001\u6620\u50CF\u30FB\u30B2\u30FC\u30E0\u30FB\u51FA\u5C55LP\u307E\u3067\u3002","#FFD21F"],["SSR","\u305D\u3060\u3066\u308B","AI\u6D3B\u7528\u306E\u4F34\u8D70","\u793E\u5185\u306B\u300C\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u300D\u304C\u751F\u307E\u308C\u308B\u307E\u3067\u3001\u3068\u306A\u308A\u3067\u3002","#FF4B3A"],["R","\u305D\u3060\u3066\u308B","\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u30921\u679A\u306B\u3002\u6B21\u306E\u4F01\u753B\u306B\u3082\u6D3B\u304B\u305B\u307E\u3059\u3002","#7CCBEE"]],pr=[{id:"create",ja:"\u3064\u304F\u308B",en:"Create.",c:C.b,li:[["\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\xA5200,000\u301C"],["LP\u30C7\u30B6\u30A4\u30F3","\xA550,000\u301C"],["\u52D5\u753B\u4F5C\u6210","\xA580,000\u301C"],["\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\xA580,000\u301C"],["\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u30FB\u30A2\u30D7\u30EA","\u304A\u898B\u7A4D\u308A"]]},{id:"automate",ja:"\u307E\u308F\u3059",en:"Automate.",c:C.y,li:[["SNS\u306E\u81EA\u52D5\u904B\u7528","\u304A\u898B\u7A4D\u308A"],["\u30B3\u30F3\u30C6\u30F3\u30C4\u751F\u6210\u306E\u4ED5\u7D44\u307F\u5316","\u304A\u898B\u7A4D\u308A"],["\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304A\u898B\u7A4D\u308A"],["\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u304A\u898B\u7A4D\u308A"]]},{id:"grow",ja:"\u305D\u3060\u3066\u308B",en:"Grow.",c:C.r,li:[["AI\u6D3B\u7528\u306E\u4F34\u8D70","\u304A\u898B\u7A4D\u308A"],["\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u7D0D\u54C1\u6642"],["\u3046\u307E\u304F\u3044\u3063\u305F\u578B\u306E\u898B\u3048\u308B\u5316","\u304A\u898B\u7A4D\u308A"]]}],mr=[["07:00","\u65B0\u3057\u3044AI\u306E\u30CB\u30E5\u30FC\u30B9\u3092\u78BA\u8A8D","ok"],["07:10","SNS\u7528\u306E\u753B\u50CF\u3092\u4F5C\u6210","3 files"],["07:12","\u6295\u7A3F\u3092\u4E88\u7D04","done"],["09:00","\u65B0\u7740\u6848\u4EF6\u3092\u30C1\u30A7\u30C3\u30AF","ok"],["09:05","\u63D0\u6848\u6587\u306E\u4E0B\u66F8\u304D\u3092\u4F5C\u6210","\u8981\u78BA\u8A8D"],["12:00","\u5E83\u544A\u306E\u6570\u5B57\u3092\u96C6\u8A08","ok"],["12:02","\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u66F4\u65B0","done"],["18:00","\u4ECA\u65E5\u306E\u307E\u3068\u3081\u3092\u4F5C\u6210","sent"],["18:01","\u660E\u65E5\u306E\u6E96\u5099","ready"]],Hi="https://aimania.tech",Bn=[{id:"omron",k:"WORK",y:"2026",t:"\u30AA\u30E0\u30ED\u30F3 \u30D5\u30A3\u30FC\u30EB\u30C9\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0 \u69D8",s:"\u5C55\u793A\u4F1ALP",i:"omron-dx2026.jpg",u:"https://socialsolution.omron.com/field-engineering/industrydx2026/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"grani",k:"WORK",y:"2026",t:"GRANI \u69D8",s:"\u516C\u5F0F\u30B5\u30A4\u30C8\u30FBEC",i:"grani-web.jpg",u:"https://grani-beauty.com/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"odjaseiki",k:"WORK",y:"2026",t:"\u30AA\u30C2\u30E4\u30BB\u30A4\u30AD \u69D8",s:"\u30D7\u30ED\u30E2\u30FC\u30B7\u30E7\u30F3\u6620\u50CF",i:"yt_guB39evxSbs.jpg",yt:"guB39evxSbs",u:"https://www.youtube.com/watch?v=guB39evxSbs",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"grani-ig",k:"AUTO",y:"2026",t:"GRANI \u69D8",s:"Instagram\u81EA\u52D5\u904B\u7528",i:null,u:"#contact",a:"\u3053\u306E\u4ED5\u7D44\u307F\u306B\u3064\u3044\u3066\u805E\u304F"},{id:"ecolead",k:"WORK",y:"2026",t:"\u30A8\u30B3\u30EA\u30FC\u30C9 \u69D8",s:"\u96C6\u5BA2\u30B5\u30A4\u30C8",i:"ecolead.jpg",u:"https://ecolead.jp/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"jci",k:"WORK",y:"2024",t:"JCI\u6771\u4EAC \u69D8",s:"75\u5468\u5E74\u8A18\u5FF5\u6620\u50CF",i:"yt_vPu_x7cImTY.jpg",yt:"vPu_x7cImTY",u:"https://www.youtube.com/watch?v=vPu_x7cImTY",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"secret",k:"SECRET",y:"\xD74",t:"\u5927\u624B\u4F01\u696D\u3055\u307E\u306E\u975E\u516C\u958B\u4E8B\u4F8B",s:"\u304A\u4F1A\u3044\u3057\u305F\u3068\u304D\u306B\u304A\u898B\u305B\u3057\u307E\u3059",i:"confidential-web.jpg",u:"#contact",a:"\u898B\u305B\u3066\u3082\u3089\u3046"},{id:"hayate",k:"PLAY",y:"",t:"\u75BE\u98A8\u5FCD\u4F1D",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"game3.jpg",u:Hi+"/hayate/",a:"\u904A\u3076"},{id:"sanpai",k:"PLAY",y:"",t:"\u53C2\u62DD\u30AF\u30A8\u30B9\u30C8",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"sanpai.jpg",u:"https://claudecreative.github.io/sanpai-quest/",a:"\u904A\u3076"},{id:"salon",k:"LP",y:"SAMPLE",t:"\u7F8E\u5BB9\u30B5\u30ED\u30F3LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-salon.jpg",u:Hi+"/samples/salon/",a:"\u898B\u308B"},{id:"ramen",k:"LP",y:"SAMPLE",t:"\u98F2\u98DF\u5E97LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-ramen.jpg",u:Hi+"/samples/ramen/",a:"\u898B\u308B"},{id:"english",k:"LP",y:"SAMPLE",t:"\u30AA\u30F3\u30E9\u30A4\u30F3\u8B1B\u5EA7LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-english.jpg",u:Hi+"/samples/english/",a:"\u898B\u308B"},{id:"recruit",k:"LP",y:"SAMPLE",t:"\u63A1\u7528LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-recruit.jpg",u:Hi+"/samples/recruit/",a:"\u898B\u308B"},{id:"kicks",k:"LP",y:"SAMPLE",t:"EC\u5546\u54C1LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-kicks.jpg",u:Hi+"/samples/kicks/",a:"\u898B\u308B"},{id:"fes",k:"LP",y:"SAMPLE",t:"\u30A4\u30D9\u30F3\u30C8\u544A\u77E5LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-fes.jpg",u:Hi+"/samples/fes/",a:"\u898B\u308B"},{id:"jump",k:"GAME",y:"",t:"\u30B8\u30E3\u30F3\u30D7\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game4.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"puzzle",k:"GAME",y:"",t:"\u30D1\u30BA\u30EB\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game1.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"race",k:"GAME",y:"",t:"\u30EC\u30FC\u30B9\u30B2\u30FC\u30E0",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game2.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"movie",k:"MOVIE",y:"",t:"\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u52D5\u753B",s:"\u52D5\u753B",i:"video.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"app",k:"APP",y:"",t:"\u4E88\u7D04\u7BA1\u7406Web\u30A2\u30D7\u30EA",s:"\u30A2\u30D7\u30EA",i:"app.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"}],fn=[{id:"start",n:"START",t:"\u306F\u3058\u307E\u308A\u306E\u5E83\u5834",e:"Stay hungry, Stay mania.",z:4},{id:"manifesto",n:"STAGE 01",t:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",e:"Here\u2019s to the manias.",z:-26},{id:"words",n:"STAGE 02",t:"10\u306E\u3053\u3068\u3070",e:"Working with 10 words.",z:-45},{id:"gacha",n:"STAGE 03",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",e:"Turn the knob.",z:-85},{id:"services",n:"STAGE 04",t:"\u3067\u304D\u308B\u3053\u3068",e:"What we do.",z:-109},{id:"live",n:"STAGE 05",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",e:"We eat our own dogfood.",z:-137},{id:"booth",n:"STAGE 05.5",t:"3D\u30D6\u30FC\u30B9",e:"Booth, in 3D.",z:-156},{id:"works",n:"STAGE 06",t:"\u5B9F\u7E3E\u30FB\u30B5\u30F3\u30D7\u30EB",e:"All works.",z:-172},{id:"motto",n:"STAGE 07",t:"\u30E2\u30C3\u30C8\u30FC",e:"\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002",z:-237},{id:"contact",n:"GOAL",t:"\u76F8\u8AC7\u3059\u308B",e:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",z:-269}];var tc=7,An=()=>(tc=tc*16807%2147483647,tc/2147483647),Ce=(i,t)=>i+(t-i)*An(),De=i=>i[An()*i.length|0],Yt=i=>Math.sin(i*.026)*6*Math.min(1,Math.max(0,(-i-4)/30))*Math.min(1,Math.max(0,(i+262)/30)),Fe=i=>i>-240?0:i<-263?9:Math.floor((-240-i)/1.15+1)*.45,ru=i=>i>-22?10:i>-44?8:i>-78?5.5:i>-104?11:i>-134?12:i>-152||i>-168?9:i>-238?6.2:i>-263?4.6:11,ec=new ze(1,1,1);function au(i,t){let e={},n={},s=new _e,r=new hn,a=new gn(0,0,0,"YXZ"),o=new q,c=new q,h=(N,D,L,B,Z,M,ot,J,it=0,X=0,St=0)=>{let yt=Math.floor(B/-36);(N[yt]||(N[yt]=[])).push([D,L+M/2,B,Z,M,ot,J,it,X,St])},l=(N,D,L,B,Z,M,ot,J,it,X)=>h(e,N,D,L,B,Z,M,ot,J,it,X),p=(N,D,L,B,Z,M,ot,J,it,X)=>h(n,N,D,L,B,Z,M,ot,J,it,X),d=(N,D,L,...B)=>l(N+Yt(L),D+Fe(L),L,...B),m=(N,D,L,...B)=>p(N+Yt(L),D+Fe(L),L,...B),_=[],T=[],g=[],u=[],A=[],I=[],E=new Js,R=N=>{let D=E.load("img/"+N);return D.colorSpace=Qe,D.anisotropy=8,D},y=t.hi||4,f=(N,D,L)=>{let B=Math.min(y,2048/Math.max(N,D)),Z=document.createElement("canvas");Z.width=Math.round(N*B),Z.height=Math.round(D*B);let M=Z.getContext("2d");M.scale(Z.width/N,Z.height/D),L(M,N,D);let ot=new Fi(Z);return ot.colorSpace=Qe,ot.anisotropy=8,ot.userData={x:M,fn:L},ot},S=(N,D,L,B,Z,M,ot=0,J=1,it=i)=>{let X=new Me(new Nn(Z,M),new Dn({map:N,color:new Xt(J,J,J)}));return X.position.set(D,L,B),X.rotation.order="YXZ",X.rotation.y=ot,it.add(X),g.push(X),X},O=(N,D,L)=>{let B=N.material.map,Z=()=>{let M=B.image;if(!M||!M.width)return;let ot=M.width/M.height;ot>D?(B.repeat.set(D/ot,1),B.offset.set((1-D/ot)/2,0)):(B.repeat.set(1,ot/D),B.offset.set(0,L?1-ot/D:(1-ot/D)/2))};if(B.image&&B.image.width)Z();else{let M=setInterval(()=>{B.image&&B.image.width&&(Z(),clearInterval(M))},200)}},P=(N,D,L,B,Z,M,ot,J=C.ink,it=1.02,X=0)=>{let St=Math.cos(X)*.28;l(D-Math.sin(ot)*St,L-Math.sin(X)*.28-M/2-.3,B-Math.cos(ot)*St,Z+.6,M+.6,.4,J,ot,-X);let yt=S(R(N),D,L,B,Z,M,ot,it);return yt.rotation.x=-X,O(yt,Z/M,!0),yt},k=(N,D,L,B,Z,M,ot,J={})=>{let it=Math.round(Z*24),X=Math.round(M*24);return l(D-Math.sin(ot)*.2,L-M/2-.15,B-Math.cos(ot)*.2,Z+.3,M+.3,.3,J.fr||C.ink,ot),S(f(it,X,St=>{St.fillStyle=J.bg||C.ink,St.fillRect(0,0,it,X),St.fillStyle=J.fg||"#fff",St.textAlign="center",St.textBaseline="middle";let yt=J.v?[...N]:N.split(`
`),gt=J.font||"DotGothic16",b=J.px||Math.min(X/(yt.length*1.25),J.v?it*.8:999);if(St.font=`${J.st||""} ${b}px '${gt}'`,!J.v)for(;b>8&&Math.max(...yt.map(v=>St.measureText(v).width))>it*.9;)b--,St.font=`${J.st||""} ${b}px '${gt}'`;yt.forEach((v,W)=>St.fillText(v,it/2,X/2+(W-(yt.length-1)/2)*b*1.16+1))}),D,L,B,Z,M,ot,J.k||1)},H=(N,D,L,B,Z,M,ot,J,it,X)=>{let St=document.createElement("canvas"),yt=St.getContext("2d",{willReadFrequently:!0});yt.font=D.replace("PX",L);let gt=Math.ceil(yt.measureText(N).width)+8;St.width=gt,St.height=L*1.6|0,yt.font=D.replace("PX",L),yt.textBaseline="alphabetic",yt.fillText(N,4,L*1.15);let b=yt.getImageData(0,0,gt,St.height).data,v=0;for(let W=0;W<St.height;W++)for(let at=0;at<gt;)if(b[(W*gt+at)*4+3]>110){let et=at;for(;et<gt&&b[(W*gt+et)*4+3]>110;)et++;let vt=et-at;(X?p:l)(B+(at+vt/2-gt/2)*ot,Z+(L*1.15-W)*ot,M,vt*ot,ot,J,typeof it=="function"?it((at+vt/2)/gt):it),at=et,v++}else at++;return gt*ot},z=["#9BD56B","#8FCC62","#A5DB74"],V=["#34363F","#2F3139","#383A45"];for(let N=24;N>-298;N-=2){let D=N>-168?20+Math.sin(N*.13)*2.5+An()*2:N>-238?23:N>-264?13+An()*2:17+Math.sin(N*.3)*2+An()*2,L=Yt(N-1),B=Fe(N-1),Z=N>10?(24-N)*1.2+8:N<-284?(N+298)*1.2+4:99,M=Math.min(D,Z),ot=N<=-36&&N>-42||N<=-160&&N>-166;for(let J=-24;J<24;J+=2){let it=Math.abs(J+1);if(it>M)continue;let X=it<(N>-168?3.2:N>-238?6.2:4),St,yt=0;if(N>-78?St=De(X?["#F3E7C9","#EFE0BD","#F6ECD4"]:z):N>-104?St=N/2+J/2&1?"#3E68EE":"#2F5BEA":N>-134?St=X?De(["#E9DFC9","#E2D7BE"]):N/2+J/2&1?"#D9CFB9":"#CFC4AC":N>-152?St=X?"#DCD3C0":De(["#A9B1BC","#A1AAB6"]):N>-168?St=X?"#E7DDC8":De(["#C9B6E4","#BFA9DF"]):N>-238?St=it<6.2?De(V):De(["#4A4C59","#454754"]):N>-264?St=X?N/2&1?"#F6F3EA":"#E7E2D5":De(["#4C6B8F","#55769B"]):St=De(X?["#F3E7C9","#EFE0BD"]:["#8FCC62","#A8DB78","#9BD56B"]),ot&&!X&&(yt=-1.1,St=De(["#59B9E8","#64C2EE"])),l(J+1+L,B-1+yt,N-1,2,1,2,St),it>M-5||ot){let gt=Ce(1.5,4)+(M-it<2?Ce(0,2):Ce(2,6));l(J+1+L,B-1+yt-gt,N-1,2,gt,2,De(["#A8774B","#9A6A41","#8D5F39"])),An()<.4&&l(J+1+L,B-1+yt-gt-Ce(1,4),N-1,1.2,3,1.2,"#7A5131")}else An()<.1&&l(J+1+L,B-8+yt,N-1,2,7,2,"#7A5131")}if((N>-168||N<-264)&&An()<.55&&!ot){let J=De([-1,1])*Ce(9,M-1);Math.abs(J)>8.5&&Q(J+L,B,N)}ot&&(l(L,B,N-1,8.4,.25,1.9,"#C98F55"),[-4.2,4.2].forEach(J=>{l(J+L,B,N-1,.3,1.3,.3,"#8D5F39"),l(J+L,B+1.1,N-1,.25,.25,2,"#8D5F39")}))}function Q(N,D,L){for(let B=0;B<3;B++){let Z=N+Ce(-1,1),M=L+Ce(-1,1);l(Z,D,M,.12,.4,.12,"#5FA544"),l(Z,D+.38,M,.34,.2,.34,De([C.r,C.y,C.p,"#fff"]))}}let nt=(N,D,L=1,B)=>{let Z=N+Yt(D),M=Fe(D);l(Z,M,D,.7*L,2*L,.7*L,"#8D5F39");let ot=B||De([["#4FAF4B","#5CBC55"],["#3F9F5A","#4DAE67"],["#FF9EC4","#FFB3D2"]]);l(Z,M+1.7*L,D,3.4*L,1.6*L,3.4*L,ot[0]),l(Z+.2*L,M+3.1*L,D-.1,2.6*L,1.3*L,2.6*L,ot[1]),l(Z-.2*L,M+4.2*L,D,1.4*L,.9*L,1.4*L,ot[1]),l(Z+1.5*L,M+2.4*L,D+1.2*L,1*L,1*L,1*L,ot[1])},K=(N,D,L=1)=>{let B=N+Yt(D),Z=Fe(D);l(B,Z,D,.6*L,1.4*L,.6*L,"#7A5131"),[[3,1.2],[2.3,1.1],[1.6,1],[.8,1]].forEach((M,ot)=>l(B,Z+(1.1+ot*1)*L,D,M[0]*L,M[1]*L,M[0]*L,ot&1?"#2F8F63":"#278056"))};[[-12,14],[13,12],[-16,6],[16,2],[-13,-3],[14.5,-8],[-15,-13],[13,-18],[-12,-33],[12,-33],[-14,-47],[14,-51],[-15,-60],[15,-64],[-13,-72],[13,-74]].forEach(([N,D],L)=>L%3==2?K(N,D,1.25):nt(N,D,Ce(1,1.4))),[[-9,-46],[9,-56],[-9.5,-66],[17,-57],[-18,-54]].forEach(([N,D])=>K(N,D,1));let ut=(N,D,L="#FFE9A8")=>{d(N,0,D,.7,.3,.7,C.ink),d(N,.3,D,.24,3.6,.24,C.ink),d(N,3.8,D,.9,.18,.9,C.ink),m(N,3.95,D,.62,.7,.62,L),d(N,4.65,D,.9,.18,.9,C.ink)};for(let N=14;N>-162;N-=13)N<-34&&N>-106||(ut(-6.3,N),ut(6.3,N-6));let tt=(N,D,L)=>{for(let B=D;B>L;B-=1.6)d(N,0,B,.3,1.1,.3,"#fff"),d(N,.65,B-.8,.18,.22,1.6,"#fff")};tt(-7.6,-46,-76),tt(7.6,-46,-76);let dt=(N,D,L)=>{d(N,0,D,1,1.1,1,L),d(N,.35,D,1.06,.2,1.06,C.ink)};[[-44,-6,-20,5],[46,-9,-62,6],[-48,2,-104,6],[50,-2,-140,5],[-46,4,-262,6],[44,8,-282,5]].forEach(([N,D,L,B])=>{for(let Z=-B;Z<=B;Z+=2)for(let M=-B;M<=B;M+=2){let ot=Math.hypot(Z,M);if(ot>B)continue;l(N+Z,D,L+M,2,1,2,De(z));let J=(B-ot)*1.1+1;l(N+Z,D-J,L+M,2,J,2,De(["#A8774B","#8D5F39"]))}l(N,D+1,L,.7,2.4,.7,"#8D5F39"),l(N,D+3,L,3.6,2,3.6,"#4FAF4B"),l(N,D+4.8,L,2.2,1.4,2.2,"#5CBC55")});let Tt=new Ze;i.add(Tt);{let N=new ze(1,1,1),D=new ke({color:"#fff",emissive:"#fff",emissiveIntensity:.18}),L=new vi(N,D,260),B=0;for(let Z=0;Z<44&&B<255;Z++){let M=Z%3?Ce(13,32):Ce(-24,-14),ot=Ce(30,-320),J=De([-1,1])*Ce(26,95);M>0&&J>0&&(J=-J-10);let it=Ce(1,2.4);[[0,0,0,7,1.6,4],[1,1.2,0,4.4,1.6,3],[-1.6,.8,.5,2.6,1.4,2.6],[3,.3,-.6,3,1.2,2.4]].forEach(X=>{s.compose(o.set(J+X[0]*it,M+X[1]*it,ot+X[2]*it),r.identity(),c.set(X[3]*it,X[4]*it,X[5]*it)),L.setMatrixAt(B++,s)})}L.count=B,L.frustumCulled=!1,Tt.add(L),Tt.userData.mat=D}H("AI mania","italic 500 PXpx 'EB Garamond'",56,Yt(-18),8,-18,.135,.9,C.ink),[-9.4,9.4].forEach(N=>{d(N,0,-18,1.5,9.2,1.5,"#F6F3EA"),d(N,9.2,-18,2,.5,2,C.ink),d(N,0,-18,2,.6,2,C.ink),[C.b,C.y,C.r,C.g,C.p].forEach((D,L)=>d(N,1.6+L*1.4,-18,1.56,.45,1.56,D))}),d(0,8.7,-18,19.4,.55,1,"#F6F3EA"),[C.b,C.y,C.r,C.g,C.p].forEach((N,D)=>d(-7.76+D*3.88,8.35,-18,3.88,.4,1.05,N));{let L=-9.6+Yt(-7),B=.5,Z=(yt,gt,b)=>[L+yt*Math.cos(B)+b*Math.sin(B),gt,-7-yt*Math.sin(B)+b*Math.cos(B)],M=(yt,gt,b,v,W,at,et)=>{let vt=Z(yt,gt,b);l(vt[0],vt[1],vt[2],v,W,at,et,B)};M(0,0,0,6.6,.7,5.2,"#CFC8B8"),M(0,.7,0,6.2,7.2,5,"#E7E2D5"),M(0,7.9,-.2,5.6,.35,4.4,"#DAD3C3"),M(0,3,2.45,5.2,4.2,.25,"#CFC8B8"),M(0,3.25,2.5,4.7,3.7,.25,C.ink),M(1.3,1.55,2.5,2.4,.28,.2,C.ink),[C.b,C.y,C.r,C.g,C.p].forEach((yt,gt)=>M(-2.3+gt*.22,1.4,2.52,.22,.5,.15,yt));let ot=f(120,92,()=>{}),J=Z(0,5.1,2.66),it=S(ot,J[0],J[1],J[2],4.4,3.4,B,1.05),X=ot.userData.x,St=0;u.push((yt,gt,b)=>{b(-7,60)&&(St+=gt,!(St<.25)&&(St=0,X.fillStyle="#fff",X.fillRect(0,0,120,92),X.fillStyle=C.ink,X.font="14px 'DotGothic16'",X.textAlign="center",X.fillText("hello, mania.",60,30),X.fillText("\u4ECA\u65E5\u306EAI\u306F",60,52),X.fillText("\u4F55\u3092\u3059\u308B\uFF1F",60,68),yt%1<.5&&X.fillRect(56,75,8,9),ot.needsUpdate=!0))}),T.push([L,-7,4])}k("MANIA WORLD",Yt(-2)+9.8,3.2,-3,5.4,1.5,-.45,{bg:C.y,fg:C.ink}),d(8.3,0,-2.6,.3,2.6,.3,C.ink),d(11.2,0,-3.6,.3,2.6,.3,C.ink),dt(7,8,C.r),dt(8.2,8.6,C.y),dt(-7,9,C.b);{l(Yt(-31)+11.2,0,-32,.8,9.6,.8,C.ink),l(Yt(-31)-0+19.4,0,-31-2.6,.8,9.6,.8,C.ink);let D=f(320,200,(B,Z,M)=>{B.fillStyle="#1D1D1F",B.fillRect(0,0,Z,M),B.strokeStyle="#2c2c30";for(let J=0;J<Z;J+=16)B.beginPath(),B.moveTo(J,0),B.lineTo(J,M),B.stroke();for(let J=0;J<M;J+=16)B.beginPath(),B.moveTo(0,J),B.lineTo(Z,J),B.stroke();B.fillStyle="#fff",B.font="italic 50px 'EB Garamond'",B.fillText("Here\u2019s to",18,58),B.fillText("the manias.",18,104);let ot=[C.b,C.y,C.r,C.g,C.p];for(let J=0;J<64;J++)B.fillStyle="#8a8a8a",J%2==0&&B.fillRect(J*5,150-J*.12,3,3),B.fillStyle=ot[Math.min(4,J/13|0)],B.fillRect(J*5,Math.max(8,182-Math.pow(J/10,2.55)*1.35),5,4)}),L=Yt(-31)+15.2;l(L-.08,2.9,-31-1.95,10.9,7,.5,C.ink,-.2),S(D,L,6.4,-31-1.6,10.3,6.4,-.2,1.05);for(let B=0;B<3;B++)for(let Z=0;Z<4;Z++)d(10+Z*1.8,0,-22-B*2,1.2,.6,.7,De([C.r,C.b,C.y]));T.push([L,-32,6])}let Rt=[];Is.forEach((N,D)=>{let L=-46.5-D*3.05,B=D%2?1:-1,Z=Yt(L)+B*5.9,M=-B*.62,ot=new Ze;ot.position.set(Z,2.55,L),ot.rotation.y=M;let J=yt=>f(150,200,(gt,b,v)=>{gt.fillStyle=yt?"#14151B":"#fff",gt.fillRect(0,0,b,v);let W=[C.b,C.y,C.r,C.g,C.p][D%5];if(gt.fillStyle=W,gt.fillRect(0,0,b,16),gt.fillStyle=yt?"#7CCBEE":C.ink,gt.font="16px 'DotGothic16'",gt.fillText("No."+(D+1),12,44),gt.fillStyle=yt?W:"#5A5A5A",gt.fillText(N[0],12,64),yt){gt.fillStyle="#C3E88D",gt.font="16px 'DotGothic16'";let at=N[2],et=102;for(let vt=0;vt<at.length;vt+=8)gt.fillText(at.slice(vt,vt+8),11,et),et+=22;gt.fillStyle="#19C25F",gt.fillText("\u25CF running",11,186)}else{gt.fillStyle=C.ink;let at=29,et=N[1].split(`
`);for(gt.font=`italic 500 ${at}px 'EB Garamond'`;Math.max(...et.map(vt=>gt.measureText(vt).width))>b-22;)at--,gt.font=`italic 500 ${at}px 'EB Garamond'`;et.forEach((vt,At)=>gt.fillText(vt,11,112+At*31))}}),it=new Me(new ze(3.2,4.2,.24),new ke({color:C.ink}));it.castShadow=!0,ot.add(it);let X=new Me(new Nn(3,4),new Dn({map:J(0)}));X.position.z=.13;let St=new Me(new Nn(3,4),new Dn({map:J(1)}));St.position.z=-.13,St.rotation.y=Math.PI,ot.add(X,St),i.add(ot),l(Z,0,L,1.4,.45,1.4,C.ink),Rt.push({g:ot,z:L,ry:M,on:!1,t:0,x:Z}),T.push([Z,L,1.5])});let Qt={};{let D=Yt(-95)-9,L=new Ze;L.position.set(D-0,0,-95),i.add(L),l(D,0,-95,11,.6,9,C.ink),l(D,.6,-95,10,.4,8,"#fff"),l(D,1,-95,7.4,6,6,C.r),l(D,7,-95,8,.5,6.6,C.ink),[-3.7,3.7].forEach(J=>[-3,3].forEach(it=>l(D+J,7.5,-95+it,.35,6,.35,C.ink))),l(D,13.5,-95,8,.5,6.6,C.ink),l(D,14,-95,6.4,1,5.2,C.r),l(D,15,-95,2.2,1.2,2.2,C.y),l(D,7.5,-98,7.2,6,.15,"#CFE0FF"),l(D+1.9,1.7,-95+3.05,2.6,2.3,.3,C.ink),l(D+1.9,1.4,-95+3.6,3,.3,1.4,C.ink),k("AI MANIA \xA50",D-1.6,6.05,-95+3.2,3.3,.8,0,{bg:C.y,fg:C.ink}),k("\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",D,10.6+4,-95+3.6,6,1.1,0,{bg:C.ink,fg:C.y});let B=new Ze;B.position.set(D-1.6,3.7,-95+3.25);let Z=new Me(new ys(1.35,1.35,.4,8),new ke({color:"#fff"}));Z.rotation.x=Math.PI/2;let M=new Me(new ze(.55,2.3,.5),new ke({color:C.ink}));M.position.z=.4,B.add(Z,M),i.add(B),Qt.knob=B;let ot=J=>{let it=new $s(.85,1),X=it.attributes.position.count,St=new Float32Array(X*3),yt=new Xt(J),gt=new Xt("#fff");for(let b=0;b<X;b+=3){let W=(it.attributes.position.getY(b)+it.attributes.position.getY(b+1)+it.attributes.position.getY(b+2))/3>0?yt:gt;for(let at=0;at<3;at++)St[(b+at)*3]=W.r,St[(b+at)*3+1]=W.g,St[(b+at)*3+2]=W.b}return it.setAttribute("color",new en(St,3)),new Me(it,new ke({vertexColors:!0,flatShading:!0}))};Qt.balls=[];for(let J=0;J<34;J++){let it=ot([C.b,C.y,C.r,C.g,C.p,C.sky][J%6]);it.position.set(D+Ce(-2.8,2.8),8.4+Math.floor(J/9)*1.25+Ce(0,.3),-95+Ce(-2,2.2)),it.rotation.set(Ce(0,6),Ce(0,6),0),it.userData.p=it.position.clone(),it.castShadow=!0,i.add(it),Qt.balls.push(it)}Qt.drop=ot(C.y),Qt.drop.visible=!1,i.add(Qt.drop),Qt.pos=new q(D,0,-95),Qt.cg=ot,T.push([D,-95,5.6]),[[15,-82],[16.5,-90],[15.5,-98],[-17,-81]].forEach(([J,it],X)=>{let St=J+Yt(it);l(St,0,it,3.4,.5,3.4,C.ink),l(St,.5,it,2.8,3,2.8,[C.y,C.p,C.g,C.sky][X]),l(St,3.5,it,3.2,.3,3.2,C.ink),l(St,3.8,it,2.6,2.4,2.6,"#CFE0FF"),l(St,6.2,it,3.2,.4,3.2,C.ink),k("\u30AC\u30C1\u30E3",St,1.9,it+1.6,2.2,.9,0,{bg:C.ink,fg:"#fff"})});for(let J=0;J<10;J++)m(-10.6,.02,-79-J*2.5,.5,.1,.5,C.y),m(10.6,.02,-79-J*2.5,.5,.1,.5,C.y)}let ct=(N,D,L,B,Z,M=0,ot="#FFE3A0")=>p(N,D,L,B,Z,.12,ot,M);pr.forEach((N,D)=>{let L=[-114,-121,-128][D],B=[-1,1,-1][D],Z=B*13,M=Z+Yt(L),ot=B*-0,J={0:"#2448BD",1:"#E0B400",2:"#D63A2B"}[D];l(M,0,L,10.4,.5,7.4,C.ink),l(M,.5,L,9.6,6,6.6,"#F6F3EA"),l(M,.5,L,9.7,1.3,6.7,N.c);for(let X=0;X<4;X++)l(M-3.6+X*2.4,6.5,L,2.4,1,6.6,J),l(M-3+X*2.4,7.5,L,1.2,.8,6.6,N.c);[-3.2,-1.1].forEach(X=>ct(M+X*1+(B<0?-.4:.4),2.6,L+3.36,1.5,1.7)),[-1.8,.6].forEach(X=>ct(M-B*4.86,2.6,L+X,1.5,1.7,Math.PI/2)),l(M+B*3.2,6.5,L-1.6,1.5,6.4,1.5,N.c),l(M+B*3.2,11.4,L-1.6,1.6,.7,1.6,"#fff"),l(M+B*3.2,12.9,L-1.6,1.8,.4,1.8,C.ink),k(N.ja,M-B*1,5.35,L+3.6,4.6,1.9,0,{bg:N.c,fg:D==1?C.ink:"#fff",font:"Shippori Mincho",st:"700"}),k(N.en,M-B*1,9.6,L+.4,5.2,1.5,0,{bg:C.ink,fg:"#fff",font:"EB Garamond",st:"italic"}),l(M-B*1,7.6,L+.2,.3,1.4,.3,C.ink);let it=M-B*7.2;l(it,0,L,1.8,.8,6.4,C.ink),l(it,.8,L,1.5,.12,6.4,"#5a5a62");for(let X=0;X<3;X++){let St=new Me(ec,new ke({color:[N.c,"#fff",C.ink][X]}));St.scale.setScalar(.9),St.castShadow=!0,i.add(St),u.push((yt,gt,b)=>{if(!b(L,60))return;let v=(yt*.9+X*2.1)%6.3;St.position.set(it,1.4,L-3.1+v),St.scale.setScalar(v<.4?v/.4*.9:v>5.9?(6.3-v)/.4*.9:.9)})}Lt(M+B*3.2,13.4,L-1.6),T.push([M,L,6])});function Lt(N,D,L){let B=[];for(let Z=0;Z<5;Z++){let M=new Me(ec,new ke({color:"#fff",emissive:"#fff",emissiveIntensity:.15}));i.add(M),B.push(M)}u.push((Z,M,ot)=>{let J=ot(L,75);B.forEach((it,X)=>{if(it.visible=J,!J)return;let St=(Z*.22+X/5)%1;it.position.set(N+Math.sin(St*5+X)*.7+St*2,D+St*6,L),it.scale.setScalar(.5+St*2*(1-St*.55)),it.rotation.y=St*3})})}k("CREATE \u25B6 AUTOMATE \u25B6 GROW",Yt(-106),8.4,-106.5,12,1.2,0,{bg:C.ink,fg:C.y}),d(-7,0,-106.6,.6,9.4,.6,C.ink),d(7,0,-106.6,.6,9.4,.6,C.ink),d(0,9,-106.6,14.6,.4,.6,C.ink);{let D=Yt(-144)+12.6;l(D,0,-144,9,.5,7,C.ink),l(D,.5,-144,8.2,7.4,6.2,"#23242C"),l(D,7.9,-144,8.8,.5,6.8,C.ink),l(D,8.4,-144,3,1.4,3,"#3a3c48"),l(D,9.8,-144,.3,4.6,.3,C.ink),p(D,14.2,-144,.8,.8,.8,C.r),[1.4,2.6].forEach((J,it)=>l(D,10.6+it*1.4,-144,J==1.4?3:2,.2,.2,C.ink));let L=f(210,150,()=>{});S(L,D-.4,4.7,-144+3.2,6.6,4.7,-0,1.15);let B=L.userData.x,Z=0,M=1;u.push((J,it,X)=>{M+=it,!(!X(-144,60)||M<.9)&&(M=0,Z=(Z+1)%(mr.length+3),B.fillStyle="#0A0C11",B.fillRect(0,0,210,150),B.fillStyle="#E7E2D5",B.fillRect(0,0,210,16),B.fillStyle=C.ink,B.font="13px 'DotGothic16'",B.textAlign="left",B.fillText("mania_daily.log",8,13),mr.slice(Math.max(0,Z-7),Z).forEach((St,yt)=>{let gt=34+yt*16;B.fillStyle="#7CCBEE",B.fillText(St[0],6,gt),B.fillStyle="#fff",B.fillText(St[1].slice(0,11),44,gt),B.fillStyle=St[2]=="\u8981\u78BA\u8A8D"?C.y:C.g,B.fillText(St[2],166,gt)}),L.needsUpdate=!0)});for(let J=0;J<3;J++)for(let it=0;it<5;it++)p(D-4.2,1.4+it*1.2,-146+J*2,.14,.5,.9,De([C.g,C.sky,C.y,C.p]));k("\u25CF running",D-.4,8.6,-141,4,1,0,{bg:C.g,fg:"#fff"}),T.push([D,-144,5.6]);let ot=Yt(-144)-13;for(let J=0;J<4;J++){l(ot+Ce(-1,1),0,-139-J*3.4,3,3.6+J%2,2.2,"#2C2E38");for(let it=0;it<5;it++)for(let X=0;X<3;X++)p(ot-.9+X*.9,.7+it*.65,-139-J*3.4+1.14,.5,.24,.1,De([C.g,C.sky,C.y,C.r]))}T.push([ot,-144,4.4])}{let D=Yt(-157.5)-13;l(D,0,-157.5,11,.35,8,"#fff"),l(D,.35,-157.5,10.6,.1,7.6,C.b),l(D,.4,-157.5-3.6,10.6,7,.5,"#F6F3EA"),l(D-5.1,.4,-157.5,.5,7,7.6,"#F6F3EA"),l(D,7.4,-157.5,10.8,.9,7.8,C.b),l(D+5,.4,-157.5+3.4,.6,7,.6,C.ink),P("booth-3d.jpg",D+.6,4.1,-157.5-3.2,7.2,4.4,0,C.ink),k("Booth, in 3D.",D,7.86,-157.5+4.05,7,.86,0,{bg:C.b,fg:"#fff",font:"EB Garamond",st:"italic",fr:C.b}),l(D+2,.4,-157.5+1.6,3,1.6,1.2,"#fff"),l(D+2,2,-157.5+1.6,3.2,.2,1.4,C.ink),l(D-2.4,.4,-157.5+1.2,1.2,1,1.2,C.y),[-3,0,3].forEach(L=>p(D+L,7.2,-157.5+3.4,.7,.25,.7,"#fff")),T.push([D,-157.5,6.2])}let Ut=["#2A2350","#1F2A5C","#3A2354","#25304F","#40254A","#1E3350","#332B62"],Vt=(N,D,L,B,Z,M,ot)=>{l(N,0,D,L,B,Z,M),l(N,0,D,L+.4,.6,Z+.4,C.ink),l(N,B,D,L+.3,.5,Z+.3,C.ink);let it=Math.floor((L-1)/1.5),X=Math.floor((Z-1)/1.5),St=Math.floor((B-4)/2),yt=["#FFE3A0","#FFD27A","#9FE4FF","#FF9EEB","#FFE3A0"];for(let b=0;b<St;b++){for(let v=0;v<it;v++)An()<.62&&p(N-(it-1)*.75+v*1.5,4+b*2,D+Z/2+.03,.85,1,.1,De(yt));for(let v=0;v<X;v++)An()<.62&&p(N-ot*(L/2+.03),4+b*2,D-(X-1)*.75+v*1.5,.1,1,.85,De(yt))}let gt=An();gt<.35?(l(N+1,B+.5,D,2,1.4,2,"#6B5A3A"),l(N+1,B+1.9,D,2.3,.3,2.3,C.ink)):gt<.7?(l(N-1,B+.5,D,.25,4,.25,C.ink),p(N-1,B+4.4,D,.4,.4,.4,C.r)):l(N,B+.5,D-1,2.4,1,1.6,"#5b5f70"),T.push([N,D,Math.max(L,Z)/2+.3,1])};for(let N=0;N<8;N++)[-1,1].forEach(D=>{let L=-173-N*8.4-(D>0?3:0),B=Ce(7,8.6),Z=Ce(8,12.5),M=Yt(L)+D*(8.2+B/2);Vt(M,L,B,Z,7.4,Ut[(N*2+(D>0?1:0))%Ut.length],D),Vt(Yt(L)+D*(20+Ce(0,3)),L-3,Ce(6,9),Ce(13,24),7,Ut[(N*3+2)%Ut.length],D)});let mt=N=>Bn.find(D=>D.id===N),Ht=[],fe=(N,D,L,B,Z,M,ot,J=.42)=>{let it=mt(N),X=Yt(L)+D*(6.9+Z/2*.55),St=it.i?P(it.i,X,B,L,Z,M,-D*J,ot,1.02,.38):null;return l(X+D*Z*.42,B-M/2-.2,L-.9,.5,M*.5,.5,C.ink),Ht.push({id:N,x:X,y:B,z:L,m:St,h:M}),X};fe("omron",-1,-171,8.2,8.6,5.2,"#fff"),fe("grani",1,-175.5,8.8,8.6,5.2,C.p),fe("odjaseiki",-1,-184,9.8,8,6,C.sky),fe("ecolead",1,-189,8,7.6,5,C.g),fe("jci",-1,-196.5,8.4,7.6,5.6,C.y);{let D=fe("grani-ig",1,-202.5,8.6,7,7,C.p),L=f(180,180,M=>{M.fillStyle="#FFF4C9",M.fillRect(0,0,180,180);let ot=[C.y,C.p,C.sky,C.g,C.r,C.b,"#fff",C.y,C.g];for(let J=0;J<9;J++)M.fillStyle=C.ink,M.fillRect(17+J%3*50,14+(J/3|0)*50,46,46),M.fillStyle=ot[J],M.fillRect(20+J%3*50,17+(J/3|0)*50,40,40);M.fillStyle=C.ink,M.font="17px 'DotGothic16'",M.fillText("AUTO POST \u25CF",38,173)});l(D-0+Math.sin(.42)*.28,8.6-3.8,-202.5-.28,7.6,7.6,.4,C.p,-.42,-.38);let B=S(L,D,8.6,-202.5,7,7,-.42,1.02);B.rotation.x=-.38;let Z=Ht.find(M=>M.id==="grani-ig");Z.y=8.6,Z.m=B}fe("secret",-1,-209,8.6,7,5,"#888"),fe("hayate",1,-215.5,9.4,8,5.4,C.b),fe("sanpai",-1,-221.5,8.4,7.4,5.4,C.r);let Wt=(N,D,L,B)=>{let Z=mt(N),M=D+Yt(L),ot=Math.sign(D),J=-ot*.5;l(M,0,L,2,1.5,1.9,B,J),l(M,1.5,L,2,.25,2.1,C.ink,J),l(M-Math.sin(J)*.4,1.75,L-Math.cos(J)*.4,2,2.4,1.1,B,J);let it=P(Z.i,M+Math.sin(J)*.2,3,L+Math.cos(J)*.2,1.6,1.3,J,C.ink,1.25);p(M-Math.sin(J)*.3,4.1,L-Math.cos(J)*.3,2.1,.6,1.3,C.y,J),Ht.push({id:N,x:M,y:2.6,z:L,m:it,h:3,small:1}),T.push([M,L,1.4])};Wt("jump",-5.2,-178.5,C.r),Wt("puzzle",5.2,-182,C.b),Wt("race",-5.2,-190.5,C.g),Wt("app",5.2,-195.5,C.p),Wt("movie",-5.2,-203,C.y),["salon","ramen","english","recruit","kicks","fes"].forEach((N,D)=>{let L=-207-D*5,B=D%2?-1:1,Z=Yt(L)+B*5.4,M=-B*.7;l(Z,0,L,.3,1.2,.3,C.ink,M);let ot=P(mt(N).i,Z,2.8,L,2.9,3.6,M,"#fff",1.1,.42);Ht.push({id:N,x:Z,y:2.8,z:L,m:ot,h:3.4,small:1}),T.push([Z,L,1.3])}),[["\u3064\u304F\u308B",-1,-179,15,C.b],["\u52D5\u753B",1,-181,14,C.r],["\u30B2\u30FC\u30E0",-1,-190.5,17,C.g],["\u307E\u308F\u3059",1,-195,16,"#E0A800"],["SNS",-1,-203,14,C.p],["\u305D\u3060\u3066\u308B",1,-208.5,15,C.r],["LP",-1,-215.5,13,C.sky],["3D",1,-221,15,C.g],["AI",-1,-228,14,"#E0A800"],["\u3042\u305D\u3076",1,-228,16,C.p]].forEach(([N,D,L,B,Z])=>{let M=[...N].length,ot=M*1.25+.5;k(N,Yt(L)+D*7.9,B*.78-ot/2,L,1.35,ot,0,{v:1,bg:Z,fg:"#fff",k:1.7,fr:"#fff"})});for(let N=-171;N>-236;N-=8){let D=Yt(N);if([-1,1].forEach(L=>p(D+L*6.35,.02,N,.16,.08,6,L>0?C.p:C.sky)),Math.round(N+171)%24==0)for(let L=0;L<=16;L++){let B=L/16;p(D-7+B*14,10.8-Math.sin(B*Math.PI)*1.7,N-4,.32,.4,.32,[C.r,C.y,C.g,C.sky,C.p][L%5])}for(let L=0;L<2;L++)l(D,0,N-2-L*3,.3,.03,1.6,"#F6F3EA")}for(let N=0;N<6;N++)l(Yt(-169.5)-5+N*2,0,-169.5,1.1,.04,3,"#F6F3EA");{let D=Yt(-168.5);[-7.4,7.4].forEach(L=>{l(D+L,0,-168.5,1.1,11,1.1,C.ink),p(D+L,1,-168.5+.6,.4,9,.1,C.p)}),l(D,11,-168.5,16.4,3.4,1.2,C.ink),H("All works.","italic 500 PXpx 'EB Garamond'",40,D,11,-168.5+.7,.081,.3,"#FFF1C4",1);for(let L=0;L<20;L++)p(D-7.8+L*.82,14.15,-168.5+.6,.3,.3,.2,L&1?C.y:C.r),p(D-7.8+L*.82,11.05,-168.5+.6,.3,.3,.2,L&1?C.r:C.y)}for(let N=0;N<12;N++){let D=De([C.y,C.p,C.sky,C.r]),L=new Ze,B=new Me(new ze(1.1,.6,2.6),new ke({color:D,emissive:D,emissiveIntensity:.35})),Z=new Me(new ze(.9,.2,.2),new Dn({color:new Xt(3,.5,.4)}));Z.position.z=1.35;let M=new Me(new ze(.9,.2,.2),new Dn({color:new Xt(2.4,2.3,1.8)}));M.position.z=-1.35,L.add(B,Z,M),i.add(L);let ot=An()*70,J=Ce(5,11),it=N&1?1:-1,X=Ce(15,26),St=Ce(-5,5)+(N%3-1)*9;u.push(yt=>{let gt=(yt*J+ot)%90,b=it>0?-160-gt:-250+gt;L.position.set(Yt(b)+St,X+Math.sin(yt+N)*.4,b),L.rotation.y=it>0?0:Math.PI})}["\u96A0\u3055\u306A\u3044\u3002","\u5171\u6709\u3059\u308B\u3002","\u4F38\u3070\u3059\u3002"].forEach((N,D)=>{let L=[-243,-250.5,-258][D],B=[-1,1,-1][D],Z=Yt(L)+B*7.6,M=Fe(L);l(Z,M-3,L,5.4,3.4,2.2,"#F6F3EA"),l(Z,M+.4,L,5,.3,1.8,C.ink);let ot=[C.b,C.y,C.r][D];l(Z,M+.7,L-.1,.4,1,.4,C.ink),k(N,Z,M+3.2,L+.2,5.6,2.6,-B*.3,{bg:"#fff",fg:C.ink,font:"Shippori Mincho",st:"700"}),l(Z,M+4.65,L,5.7,.4,.6,ot,-B*.3),T.push([Z,L,2.6])});{let N=1,D=-8,L=[C.b,C.y,C.r,C.g,C.p];for(let B=0;B<70;B++){let Z=-238-B*.42,M=B/70;N=Fe(Z)+1.2+Math.pow(M,5)*46+M*2,p(Yt(Z)+11+M*2.5,N,Z,.8,.8+Math.pow(M,4)*4,.5,L[Math.min(4,B/14|0)])}}{let D=Yt(-279),L=Fe(-279);for(let Z=0;Z<3;Z++)l(D,L+Z*.4,-279,12-Z*2,.4,10-Z*2,Z&1?"#E7E2D5":"#F6F3EA");let B=L+1.2;[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(Z=>l(D+Z[0],B,-279+Z[1],.5,6,.5,C.r)),l(D,B,-279,4,.4,4,C.r),l(D,B+6,-279,4.4,1.1,4.4,C.r),l(D,B+7.1,-279,3.4,.6,3.4,C.r),l(D,B+7.7,-279,1.2,.5,1.2,C.y),l(D,B+.4,-279-1.6,3,5.6,.15,"#CFE0FF"),[-1.85,1.85].forEach(Z=>[1.6,3.2,4.8].forEach(M=>l(D+Z,B+M,-279,.2,.2,3.2,C.r))),k("TALK ABOUT AI",D,B+6.55,-279+2.35,3.8,.8,0,{bg:"#fff",fg:C.ink,fr:C.r}),l(D,B+.4,-279-.9,1.1,2.4,.9,C.ink),l(D,B+2.8,-279-.7,1.3,.5,1,C.y),p(D,B+5.7,-279,1.6,.25,1.6,"#FFF1C4"),T.push([D,-279,3]),nt(-9,-272,1.3,["#FF9EC4","#FFB3D2"]),nt(9.5,-275,1.4,["#FF9EC4","#FFB3D2"]),nt(-11,-284,1.5,["#FF9EC4","#FFC4DC"]),nt(10.5,-286,1.2,["#FF9EC4","#FFB3D2"]),H("Stay hungry,","italic 500 PXpx 'EB Garamond'",60,D,L+14.4,-293,.0625,.6,C.ink),H("Stay mania.","italic 500 PXpx 'EB Garamond'",60,D,L+10.9,-293,.0625,.6,C.ink)}{let N=new ys(.46,.46,.16,8);N.rotateX(Math.PI/2);let D=new ke({color:C.y,emissive:"#FFB000",emissiveIntensity:.55,flatShading:!0}),L=[],B=(Z,M,ot)=>{for(let J=0;J<M;J++){let it=Z-J*2;L.push([ot(J)+Yt(it),1.2,it])}};B(-6,3,()=>0),B(-20,5,Z=>Math.sin(Z)*2),B(-37,4,()=>0),B(-50,6,Z=>(Z&1?1:-1)*1.6),B(-66,4,()=>0),B(-82,3,Z=>(Z-1)*4),B(-108,6,Z=>Math.sin(Z*1.2)*3),B(-136,5,()=>0),B(-160,3,()=>0),B(-174,6,Z=>Math.sin(Z)*2.4),B(-192,6,()=>0),B(-210,8,Z=>Math.sin(Z*.9)*2.6),B(-242,8,()=>0),L.forEach((Z,M)=>{Z[1]+=Fe(Z[2])+(M%7==3?1.7:0);let ot=new Me(N,D);ot.position.set(...Z),ot.castShadow=!0,i.add(ot),A.push(ot)})}let ie={night:{value:0},time:{value:0},cut:{value:new Kt(1e4,0)}},Te="float hz_=instanceMatrix[3].z;float cap_=mix(80.,2.4,smoothstep(uC.x+1.5,uC.x+6.,hz_))+uC.y;float hh_=length(instanceMatrix[1].xyz)*.5;float lo_=instanceMatrix[3].y-hh_;if(lo_>cap_)transformed*=0.;else if(instanceMatrix[3].y+hh_>cap_)transformed.y=min(transformed.y,(cap_-lo_)/(2.*hh_)-.5);",re=new ke;re.onBeforeCompile=N=>{N.uniforms.uC=ie.cut,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uC;varying vec3 vW;varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=position.y;`+Te).replace("#include <project_vertex>",`#include <project_vertex>
vec4 ww=vec4(transformed,1.);
#ifdef USE_INSTANCING
ww=instanceMatrix*ww;
#endif
vW=(modelMatrix*ww).xyz;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vG;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.80,1.04,smoothstep(-.5,.35,vG));diffuseColor.rgb*=.93+.12*hh(floor(vW*3.+.01));`)};let Re=new Dn;Re.onBeforeCompile=N=>{N.uniforms.uN=ie.night,N.uniforms.uT=ie.time,N.uniforms.uC=ie.cut,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);`+Te.replace("hz_=instanceMatrix[3].z","hz_=instanceMatrix[3].z+3.")),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN,uT;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
float fl=vR>.93?step(.35,fract(uT*.7+vR*9.)):1.;diffuseColor.rgb*=mix(.92,1.35+vR*.75,uN)*mix(1.,mix(.25,1.,fl),uN);`)};let ce=(N,D,L)=>{let B=0;for(let Z in N){let M=N[Z],ot=new vi(ec,D,M.length),J=new Xt;M.forEach((it,X)=>{r.setFromEuler(a.set(it[8],it[7],it[9])),s.compose(o.set(it[0],it[1],it[2]),r,c.set(it[3],it[4],it[5])),ot.setMatrixAt(X,s),ot.setColorAt(X,J.set(it[6]))}),ot.castShadow=L,ot.receiveShadow=L,ot.computeBoundingSphere(),i.add(ot),B+=M.length}return B},Ge=ce(e,re,!0),pe=ce(n,Re,!1);return{pins:_,solids:T,boards:g,anim:u,coins:A,cards:Rt,gacha:Qt,spots:Ht,clouds:Tt,shade:ie,count:[Ge,pe]}}function nc(i){let t=[],e=(m,_,T,g,u,A,I)=>{let E=new ze(g,u,A);E.translate(m,_+u/2,T);let R=E.attributes.position.count,y=new Float32Array(R*3),f=new Xt(I);for(let S=0;S<R;S++)y[S*3]=f.r,y[S*3+1]=f.g,y[S*3+2]=f.b;E.setAttribute("color",new en(y,3)),E.deleteAttribute("uv"),t.push(E)},n=i.c,s="#1D1D1F",r=i.a||"#FF4B3A",a=.34;e(0,a,0,1.5,.98,1.1,n),e(0,a+.12,0,1.72,.74,1,n),e(0,a+.12,0,1.4,.74,1.26,n),e(0,a+.92,0,1.3,.14,.96,i.cap||s),i.pants&&e(0,a-.02,0,1.52,.3,1.12,i.pants);let o=.64;i.gl?([-.33,.33].forEach(m=>{e(m,a+.42,o,.46,.4,.06,s),e(m,a+.49,o+.03,.3,.26,.06,"#fff"),e(m+.02,a+.55,o+.06,.12,.14,.05,s)}),e(0,a+.58,o,.24,.08,.06,s),e(0,a+.24,o,.34,.09,.05,s)):([-.3,.3].forEach(m=>e(m,a+.44,o,.18,.34,.06,s)),e(0,a+.26,o,.34,.1,.06,s)),i.t==="cat"?[-.5,.5].forEach(m=>{e(m,a+.98,0,.34,.36,.3,s),e(m,a+1,.1,.18,.22,.14,"#FF8DEA")}):i.t==="horn"?[-.45,.45].forEach(m=>e(m,a+.98,0,.18,.44,.18,r)):(e(0,a+1.04,0,.14,.26,.14,s),e(0,a+1.28,0,.34,.24,.34,r));let c=new Me(su(t),new ke({vertexColors:!0}));c.castShadow=!0;let h=new Ze,l=new Ze;l.add(c),h.add(l);let p=[];[-.38,.38].forEach(m=>{let _=new Me(new ze(.42,.34,.66),new ke({color:s}));_.position.set(m,.17,.06),_.castShadow=!0,h.add(_),p.push(_)});let d=[];return[-.98,.98].forEach(m=>{let _=new Me(new ze(.24,.42,.3),new ke({color:n}));_.position.set(m,.78,0),_.castShadow=!0,l.add(_),d.push(_)}),h.userData={body:l,ft:p,ar:d},h}function ic(i,t,e){let n=i.userData,s=Math.min(1,e),r=Math.sin(t*13);n.ft[0].position.set(-.38,.17+Math.max(0,r)*.22*s,.06+r*.3*s),n.ft[1].position.set(.38,.17+Math.max(0,-r)*.22*s,.06-r*.3*s),n.body.position.y=Math.abs(r)*.1*s+(1-s)*Math.sin(t*3)*.03,n.ar[0].rotation.x=-r*.9*s,n.ar[1].rotation.x=r*.9*s,n.body.rotation.z=r*.05*s}var $g="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",ou="float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",Zg=`precision highp float;varying vec2 vUv;
uniform sampler2D tC,tD,tG;uniform mat4 iPV,PV;uniform vec3 cam,top,mid,bot,sunDir,sunCol,hero;uniform vec2 res;uniform float nr,fr,fogD,night,sunset,wet,time,codeR,codeOn,ink,th,gain;
${ou}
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
  vec3 inkc=mix(vec3(.012,.011,.013),o*.22,.45);
  o=mix(o,inkc,sil*fade*ink*(1.-smoothstep(1.2,2.2,max(o.r,max(o.g,o.b)))));o*=1.+cv*fade*.22;o*=1.-cc*fade*.30;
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
 gl_FragColor=vec4(o,1.);}`,Jg="precision highp float;varying vec2 vUv;uniform sampler2D t;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float f=float(i);float g=exp(-f*f/11.);vec3 c=texture2D(t,vUv+dir*f).rgb;if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.9,m);}s+=min(c,vec3(6.))*g;w+=g;}gl_FragColor=vec4(s/w,1.);}",Kg=`precision highp float;varying vec2 vUv;uniform sampler2D tS,tB,tL,tD;uniform vec2 res,out_;uniform float nr,fr,focus,time,bloom,dofK,codeOn,flash,soft,css;${ou}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));}
float lu(vec3 c){return dot(min(c,vec3(1.)),vec3(.3,.6,.1));}
void main(){vec2 p=vUv*res,e=1./res;vec3 c=texture2D(tS,vUv).rgb;
 float a1=lu(texture2D(tS,vUv+vec2(-1.,-1.)*e*.5).rgb),a2=lu(texture2D(tS,vUv+vec2(1.,-1.)*e*.5).rgb),a3=lu(texture2D(tS,vUv+vec2(-1.,1.)*e*.5).rgb),a4=lu(texture2D(tS,vUv+vec2(1.,1.)*e*.5).rgb),a0=lu(c);
 float mn=min(a0,min(min(a1,a2),min(a3,a4))),mxx=max(a0,max(max(a1,a2),max(a3,a4)));
 if(mxx-mn>.04){vec2 g=vec2(-((a1+a2)-(a3+a4)),(a1+a3)-(a2+a4));g=normalize(g+1e-5);vec3 m1=.5*(texture2D(tS,vUv+g*e*.35).rgb+texture2D(tS,vUv-g*e*.35).rgb);vec3 m2=m1*.5+.25*(texture2D(tS,vUv+g*e*1.1).rgb+texture2D(tS,vUv-g*e*1.1).rgb);float l2=lu(m2);c=(l2<mn||l2>mxx)?m1:m2;}
 c+=texture2D(tL,vUv).rgb*bloom;
 c=c/(1.+max(vec3(0.),c-.82)*.62);
 vec2 v=vUv-.5;c*=1.-dot(v,v)*.26;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.09);
 c=srgb(clamp(c,0.,1.));c+=(h2(floor(p)+floor(time*12.))-.5)*.006;
 c*=1.-codeOn*.10*step(.5,fract(p.y/css/3.));c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`;function lu(i,t){let e=new Ui(-1,1,1,-1,0,1),n=new Me(new Nn(2,2)),s=new Di;s.add(n);let r=(R,y)=>new bn({vertexShader:$g,fragmentShader:R,uniforms:y,depthTest:!1,depthWrite:!1}),a=R=>({value:R}),o=document.createElement("canvas");o.width=256,o.height=16;let c=o.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,256,16),c.fillStyle="#fff",c.font="15px DotGothic16,monospace",c.textAlign="center",[..."01<>/{}=;AImania#"].slice(0,16).forEach((R,y)=>c.fillText(R,y*16+8,13));let h=new Fi(o);h.magFilter=h.minFilter=Ae,h.generateMipmaps=!1;let l,p,d,m,_,T,g=(R,y,f={})=>new an(R,y,{type:xn,minFilter:$e,magFilter:$e,depthBuffer:!1,...f}),u=r(Zg,{tC:a(null),tD:a(null),tG:a(h),iPV:a(new _e),PV:a(new _e),cam:a(new q),top:a(new Xt),mid:a(new Xt),bot:a(new Xt),sunDir:a(new q(0,1,0)),sunCol:a(new Xt),hero:a(new q),res:a(new Kt),nr:a(1),fr:a(500),fogD:a(.006),night:a(0),sunset:a(0),wet:a(0),time:a(0),codeR:a(0),codeOn:a(0),ink:a(1),th:a(1),gain:a(1)}),A=r(Jg,{t:a(null),dir:a(new Kt),th:a(0)}),I=r(Kg,{tS:a(null),tB:a(null),tL:a(null),tD:a(null),res:a(new Kt),out_:a(new Kt),nr:a(1),fr:a(500),focus:a(14),time:a(0),bloom:a(.8),dofK:a(1),codeOn:a(0),flash:a(0),soft:a(0),css:a(1)}),E={S:u.uniforms,F:I.uniforms,w:0,h:0,size(R,y,f){let S=Math.max(160,Math.round(R/f)),O=Math.max(160,Math.round(y/f));E.w=S,E.h=O,[l,p,d,m,_,T].forEach(z=>z&&z.dispose()),l=g(S,O,{depthBuffer:!0,minFilter:Ae,magFilter:Ae}),l.depthTexture=new Fn(S,O,Je),l.depthTexture.minFilter=l.depthTexture.magFilter=Ae,p=g(S,O);let P=Math.round(R/7),k=Math.round(y/7);_=g(P,k),T=g(P,k);let H=Math.max(1,Math.round(1.15/f));u.uniforms.th.value=H,u.uniforms.gain.value=Math.max(1,1.7/(H*f)),I.uniforms.css.value=1/f,u.uniforms.res.value.set(S,O),I.uniforms.res.value.set(S,O)},render(R,y,f){let S=(z,V)=>{n.material=z,i.setRenderTarget(V),i.render(s,e)};i.setRenderTarget(l),i.clear(),i.render(R,y);let O=u.uniforms;O.tC.value=l.texture,O.tD.value=l.depthTexture,O.PV.value.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),O.iPV.value.copy(O.PV.value).invert(),O.cam.value.copy(y.position),O.nr.value=y.near,O.fr.value=y.far,S(u,p);let P=A.uniforms;((z,V,Q,nt,K)=>{P.t.value=z.texture,P.th.value=K,P.dir.value.set(nt/V.width,0),S(A,V),P.t.value=V.texture,P.th.value=0,P.dir.value.set(0,nt/V.height),S(A,Q)})(p,_,T,1.25,.95);let H=I.uniforms;H.tS.value=p.texture,H.tB.value=p.texture,H.tL.value=T.texture,H.tD.value=l.depthTexture,H.nr.value=y.near,H.fr.value=y.far,H.out_.value.set(f.x,f.y),S(I,null)}};return E}var Oe,vn,_r,gr=!1,sc=0,hi=0,To=0,ac,jg=i=>440*Math.pow(2,(i-69)/12),Qg=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],t0=[[76,0,72,74,0,69,0,72,74,0,76,0,79,0,76,74],[72,0,69,0,72,74,0,77,76,0,72,0,69,0,0,67],[67,0,72,0,76,0,79,76,0,74,72,0,74,0,0,72],[74,0,71,0,74,76,0,74,71,0,67,0,71,74,0,0]];function zn(i,t,e,n,s,r=_r){let a=Oe.createOscillator(),o=Oe.createGain();a.type=n,a.frequency.value=jg(t),o.gain.setValueAtTime(s,i),o.gain.exponentialRampToValueAtTime(8e-4,i+e),a.connect(o).connect(r),a.start(i),a.stop(i+e+.02)}function rc(i,t,e,n){let s=Oe.createBuffer(1,Oe.sampleRate*t,Oe.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*(1-h/r.length);let a=Oe.createBufferSource(),o=Oe.createGain(),c=Oe.createBiquadFilter();c.type="highpass",c.frequency.value=n,a.buffer=s,o.gain.value=e,a.connect(c).connect(o).connect(_r),a.start(i)}function cu(){if(gr){for(;hi<Oe.currentTime+.18;){let i=(sc>>4)%8,t=sc&15,e=Qg[i&3],n=To>=7,s=n?.125:.135;t%4==0&&zn(hi,e[0]-12+(t==12?7:0),.22,"triangle",.2),t%2==0&&zn(hi,e[t>>1&3]+(n?0:12),n?.16:.09,"square",.022);let r=t0[i&3][t];r&&(i<4||t%3!=1)&&To!=8&&zn(hi,r+0,.2,n?"sawtooth":"square",n?.026:.034),To>=2&&(t%8==0&&rc(hi,.06,.1,60),t%8==4&&rc(hi,.09,.055,1800),t%2&&rc(hi,.025,.018,7e3)),hi+=s,sc++}ac=setTimeout(cu,60)}}var Ue={get on(){return gr},start(){Oe||(Oe=new(window.AudioContext||window.webkitAudioContext),vn=Oe.createGain(),vn.gain.value=.55,vn.connect(Oe.destination),_r=Oe.createGain(),_r.gain.value=.8,_r.connect(vn)),Oe.resume(),gr=!0,hi=Oe.currentTime+.05,clearTimeout(ac),cu()},stop(){gr=!1,clearTimeout(ac),Oe&&Oe.suspend()},zone(i){To=i},fx(i){if(!gr)return;let t=Oe.currentTime;if(i=="coin")zn(t,88,.08,"square",.07,vn),zn(t+.07,95,.22,"square",.07,vn);else if(i=="jump"){let e=Oe.createOscillator(),n=Oe.createGain();e.type="square",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(720,t+.16),n.gain.setValueAtTime(.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n).connect(vn),e.start(t),e.stop(t+.22)}else if(i=="open")[72,76,79].forEach((e,n)=>zn(t+n*.05,e,.14,"square",.05,vn));else if(i=="card")[84,88].forEach((e,n)=>zn(t+n*.05,e,.1,"triangle",.12,vn));else if(i=="gacha")for(let e=0;e<9;e++)zn(t+e*.09,60+e*2+(e&1)*5,.07,"square",.05,vn);else if(i=="get")[72,76,79,84,79,84,88].forEach((e,n)=>zn(t+n*.08,e,.2,"square",.055,vn));else if(i=="code")for(let e=0;e<14;e++)zn(t+e*.035,90-e*3,.05,"sawtooth",.03,vn);else i=="clear"&&[72,72,72,76,79,76,79,84].forEach((e,n)=>zn(t+n*.12,e,.3,"square",.06,vn))}};var jt=i=>document.querySelector(i),oc=i=>[...document.querySelectorAll(i)],rn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ao=new URLSearchParams(location.search),jn=matchMedia("(hover:none)").matches,hu=matchMedia("(prefers-reduced-motion:reduce)").matches,Qn=(i,t,e)=>i+(t-i)*e,ln=(i,t,e)=>Math.min(e,Math.max(t,i)),wo=(i,t,e)=>(e=ln((e-i)/(t-i),0,1),e*e*(3-2*e)),e0="https://aimania.tech/";n0().catch(i=>{console.error(i),document.body.classList.add("nogl"),jt("#boot").classList.add("err")});async function n0(){let i=jt("#cv"),t;try{t=new Mo({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(w){throw w}let e={sh:jn?2048:4096,hi:jn?3:5},n=jt("#ld i"),s=jt("#ld b"),r=w=>{n.style.width=w+"%",s.textContent=Math.round(w)+"%"};r(8),await Promise.race([Promise.all(["italic 500 40px 'EB Garamond'","16px DotGothic16","700 20px 'Shippori Mincho'"].map((w,G)=>document.fonts.load(w,["Stay hungry,mania.","\u3042\u25B60","\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002\u3064\u304F\u308B\u307E\u308F\u3059\u305D\u3060\u3066\u308B"][G]))),new Promise(w=>setTimeout(w,4500))]),r(35),await new Promise(w=>setTimeout(w,30)),t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.type=Oi,t.toneMapping=Tn;let a=new Di,o=new tn(40,1,1,620),c=new Ks("#fff","#c9b48a",1.1),h=new tr("#fff",2.4);h.castShadow=!0,h.shadow.mapSize.set(e.sh,e.sh),Object.assign(h.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:190}),h.shadow.bias=-6e-4,h.shadow.normalBias=.05,a.add(c,h,h.target);let l=new Ni("#FF4FD0",0,26,1.6),p=new Ni("#38B6FF",0,26,1.6),d=new Ni("#FFE0A0",0,14,1.5);a.add(l,p,d);let m=au(a,e);r(75),await new Promise(w=>setTimeout(w,20));let _=lu(t,e),T=nc({c:C.y,gl:1,pants:C.b,a:C.r});T.scale.setScalar(1.55),a.add(T);let g=new Ze;{let w=new ke({color:"#FFD21F",emissive:"#FFB000",emissiveIntensity:.5});[[0,0,0,1.1,.22,.9]].concat([-.45,0,.45].flatMap(G=>[[G,.28,.36,.2,.36,.18],[G,.28,-.36,.2,.36,.18]])).forEach(G=>{let ht=new Me(new ze(G[3],G[4],G[5]),w);ht.position.set(G[0],G[1],G[2]),g.add(ht)}),g.position.set(0,1.62,0),g.visible=!1,T.userData.body.add(g)}let u={x:0,z:9,y:0,vy:0,a:0,sp:0,walk:0,auto:null},A=[[C.p,"",4.5,-1,"one more thing\u2026"],[C.sky,"cat",-3.5,-9,"hello, mania."],[C.g,"horn",6,-25,"\u4ECA\u65E5\u306F\u4F55\u3092\u3055\u308F\u308B\uFF1F"],[C.y,"cat",-6,-62,"\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046"],[C.p,"horn",7.6,-88,"\u307E\u308F\u3057\u3066\u307F\u3066"],[C.g,"",-8,-90,"\u4F55\u304C\u51FA\u308B\u304B\u306A"],[C.y,"cat",5.4,-118,"\u307E\u308F\u3059\u3002"],[C.r,"horn",-5,-124,"\u305D\u3060\u3066\u308B\u3002"],[C.b,"",4.6,-112,"\u3064\u304F\u308B\u3002"],[C.sky,"cat",5.6,-142,"\u25CF running"],[C.p,"",-6,-153,"\u3050\u308B\u3063\u3068\u56DE\u3057\u3066\u307F\u3066"],[C.sky,"horn",3.6,-181,"All works."],[C.p,"cat",-3.4,-194,"\u3055\u308F\u3063\u3066\u3001\u306E\u305E\u3044\u3066"],[C.g,"",3.8,-206,"\u904A\u3093\u3067\u3044\u3063\u3066"],[C.y,"horn",-3.6,-219,"\u5922\u4E2D\u306F\u3001\u3046\u3064\u308B\u3002"],[C.p,"",5.4,-271,"\u307E\u305A\u306F\u8A71\u3057\u3066\u307F\u308B\uFF1F"],[C.sky,"cat",-5.2,-274,"\u304A\u3064\u304B\u308C\u3055\u307E\uFF01"]].map(([w,G,ht,pt,$t],Dt)=>{let x=nc({c:w,t:G,a:G=="horn"?C.y:C.r});x.position.set(ht+Yt(pt),Fe(pt),pt),x.scale.setScalar(1.3),a.add(x);let U=document.createElement("div");return U.className="say",U.textContent=$t,jt("#tags").append(U),{r:x,u:ht,z:pt,el:U,o:Dt*1.7,hx:ht+Yt(pt)}}),I=new q,E=[{id:"manifesto",l:"Here\u2019s to the manias.",s:"STAGE 01",x:Yt(-31)+15.2,y:11,z:-32,r:13},{id:"gacha",l:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",s:"STAGE 03",x:Yt(-95)-9,y:17,z:-92,r:11.5},{id:"create",l:"\u3064\u304F\u308B",s:"STAGE 04",x:Yt(-114)-13,y:12,z:-112,r:9.5},{id:"automate",l:"\u307E\u308F\u3059",s:"STAGE 04",x:Yt(-121)+13,y:12,z:-119,r:9.5},{id:"grow",l:"\u305D\u3060\u3066\u308B",s:"STAGE 04",x:Yt(-128)-13,y:12,z:-126,r:9.5},{id:"live",l:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",s:"STAGE 05",x:Yt(-144)+12.6,y:11,z:-141,r:11},{id:"booth",l:"3D\u30D6\u30FC\u30B9",s:"STAGE 05.5",x:Yt(-157)-13,y:9.6,z:-153,r:11.5},{id:"contact",l:"\u76F8\u8AC7\u3059\u308B",s:"GOAL",x:Yt(-279),y:15.2,z:-277,r:8}];m.spots.forEach(w=>{let G=Bn.find(ht=>ht.id==w.id);E.push({id:"w-"+w.id,l:G.t.replace(" \u69D8","")+(G.t.includes("\u69D8")?" \u69D8":""),s:G.k+(G.y?" "+G.y:""),x:w.x,y:w.y+(w.small?w.h/2+.6:w.h/2+.7),z:w.z,r:w.small?4.6:9.5,small:w.small,work:w.id})}),E.forEach(w=>{let G=document.createElement("button");G.type="button",G.className="pin"+(w.small?" sm":""),G.innerHTML=`<small>${rn(w.s)}</small><span>${rn(w.l)}</span>`,G.addEventListener("click",ht=>{ht.stopPropagation(),Ge(w)}),G.tabIndex=-1,jt("#tags").append(G),w.el=G,w.v=new q(w.x,w.y+Fe(w.z)*(w.id=="contact"?0:1),w.z)});let R=[[30,"#4FB2EE","#A9DDF3","#CDEBF7","#FFF1D0",3.45,"#EAF6FF","#D0C3A6",1.9,[-.5,.72,.42],0,0,0,.0026,19,20,1.2],[-30,"#4FB2EE","#A9DDF3","#CDEBF7","#FFF1D0",3.45,"#EAF6FF","#D0C3A6",1.9,[-.5,.72,.42],0,0,0,.0026,19,20,1.2],[-60,"#4AAAF0","#9AD4F4","#D3EDF6","#FFF0CC",3.45,"#EAF6FF","#D0C3A6",1.9,[-.45,.75,.35],0,0,0,.0027,19,20,1],[-100,"#3F8FE8","#A7C8F5","#FFE4B8","#FFE6B0",3.6,"#F2EEFF","#C9AE92",1.9,[-.6,.55,.1],0,.1,0,.0031,21,23,2.5],[-128,"#5A5FC4","#E99BA8","#FFC46B","#FFB765",4.6,"#FFD9D0","#B08AA0",2.2,[-.62,.26,-.62],0,.75,0,.0035,20.5,22,1.5],[-152,"#3A2F8E","#D9548F","#FF9A4E","#FF8F55",3.8,"#E2B4E8","#7C66AC",2,[-.34,.1,-.93],.12,1,.1,.0039,19.5,21,1.5],[-172,"#0C0E33","#3B1F70","#C2418F","#8E7BFF",1.1,"#7072E8","#40306E",1.15,[-.35,.55,.3],.9,0,1,.0047,17.5,20,1.8],[-205,"#080A26","#1D1B55","#6A2C8E","#8A8CFF",.8,"#5F6BE6","#33265E",.95,[-.35,.6,.3],1,0,1,.0048,17.5,20,1.8],[-236,"#0A0D30","#2A2467","#8E3F93","#A6A0FF",1,"#7A83EE","#3A2C66",1,[-.35,.6,-.2],1,0,.9,.0042,18,21,1.5],[-253,"#28307E","#B56FB0","#FFA58A","#FFB9A0",2.6,"#D6C6FF","#7E6A9C",1.6,[.1,.1,-.99],.25,.6,0,.0031,16,22,2],[-264,"#4AA3E8","#BFDDF4","#FFE7B0","#FFE9BE",3.9,"#F4F4FF","#D3BC98",2.1,[.24,.3,-.92],0,.3,0,.0014,10.5,23,6.2],[-300,"#4AA3E8","#BFDDF4","#FFE7B0","#FFE9BE",3.9,"#F4F4FF","#D3BC98",2.1,[.24,.3,-.92],0,.3,0,.0014,10.5,23,6.2]].map(w=>w.map(G=>typeof G=="string"?new Xt(G):Array.isArray(G)?new q(...G).normalize():G)),y={top:new Xt,mid:new Xt,bot:new Xt,sc:new Xt,hc:new Xt,gc:new Xt,sd:new q,n:[]};function f(w){let G=0;for(;G<R.length-2&&w<R[G+1][0];)G++;let ht=R[G],pt=R[G+1],$t=wo(0,1,ln((ht[0]-w)/(ht[0]-pt[0]),0,1));y.top.lerpColors(ht[1],pt[1],$t),y.mid.lerpColors(ht[2],pt[2],$t),y.bot.lerpColors(ht[3],pt[3],$t),y.sc.lerpColors(ht[4],pt[4],$t),y.hc.lerpColors(ht[6],pt[6],$t),y.gc.lerpColors(ht[7],pt[7],$t),y.sd.lerpVectors(ht[9],pt[9],$t).normalize(),y.si=Qn(ht[5],pt[5],$t),y.hi=Qn(ht[8],pt[8],$t),["night","sunset","wet","fog","ch","cd","cl"].forEach((Dt,x)=>y[Dt]=Qn(ht[10+x],pt[10+x],$t))}let S=new Kt,O=!1,P=1,k=1;function H(){let w=innerWidth,G=innerHeight,ht=Math.min(devicePixelRatio||1,jn?2.5:2);O=G>w,t.setPixelRatio(ht),t.setSize(w,G,!1),S.set(w*ht,G*ht),P=Math.max(+Ao.get("px")||Math.max(1/ht,Math.sqrt(w*G/(jn?15e5:5e6))),.3)*k,_.size(w,G,P),o.aspect=w/G,o.fov=O?52:40,o.updateProjectionMatrix()}addEventListener("resize",H),H();let z=["\u5165\u53E3","\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8","10\u306E\u3053\u3068\u3070","\u30AC\u30C1\u30E3","\u3067\u304D\u308B\u3053\u3068","\u4ED5\u7D44\u307F","3D\u30D6\u30FC\u30B9","\u5B9F\u7E3E","\u30E2\u30C3\u30C8\u30FC","\u76F8\u8AC7"];jt("#rail ol").innerHTML=fn.map((w,G)=>`<li><button type="button" data-r="${w.id}" style="--c:${[C.y,C.sky,C.p,C.b,C.r,C.g,C.p,C.y,C.sky,C.r][G]}"><i></i><span>${z[G]}</span></button></li>`).join(""),jt("#rail").addEventListener("click",w=>{let G=w.target.closest("[data-r]");G&&at(G.dataset.r)});let V="title",Q=0,nt=0,K=0,ut=0,tt=0,dt=0,Tt=null,Rt=null,Qt=0,ct=!1,Lt=0,Ut=0,Vt={},mt={on:!1,x:0,y:0,sx:0,sy:0,id:null,m:0},Ht=0,fe=()=>{jt("#h-s").textContent=("00000"+tt).slice(-5),jt("#h-w").textContent=dt+"/10"};fe();let Wt=(w,G="")=>{let ht=document.createElement("p");ht.className=G,ht.innerHTML=w,jt("#toast").append(ht),setTimeout(()=>ht.classList.add("x"),2300),setTimeout(()=>ht.remove(),2800)},ie=(w,G,ht="")=>`<div class="win ${ht}"><div class="tb"><button type="button" class="cl" data-x aria-label="\u3068\u3058\u308B"></button><b>${w}</b></div><div class="bd">${G}</div></div>`,Te=w=>w=="#contact"?'data-go="contact" href="#contact"':`href="${rn(w)}" target="_blank" rel="noopener"`,re={manifesto:()=>ie("MANIFESTO.TXT",'<div class="mf"><h2>Here\u2019s to<br>the manias.</h2><p>\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001<br>\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002</p><p>\u3046\u307E\u304F\u3044\u304B\u306A\u304B\u3063\u305F\u591C\u3082\u3001<br>\u300C\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046\u300D\u3068\u30E1\u30E2\u3092\u6B8B\u3059\u4EBA\u305F\u3061\u3002</p><p>\u79C1\u305F\u3061\u306F\u3001\u305D\u3046\u3044\u3046\u30DE\u30CB\u30A2\u3067\u3044\u305F\u3044\u3002<br>\u305D\u3057\u3066\u3001\u3042\u306A\u305F\u306E\u4F1A\u793E\u306B\u3082\u3001<br>\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u3092\u3002</p><p class="en">Stay hungry, Stay mania.</p></div>',"dk"),words:()=>ie("10_words.app",`<h2 class="en">Working with 10 words.</h2><ol class="wd">${Is.map((w,G)=>`<li style="--c:${[C.b,C.y,C.r,C.g,C.p][G%5]}"><small>No.${G+1} ${w[0]}</small><b>${rn(w[1]).replace(`
`," ")}</b><span>${w[2]}</span></li>`).join("")}</ol>`,"wide"),gacha:()=>ie("mania_gacha.app",'<div class="gc"><p class="px">AI\u3067\u3067\u304D\u308B\u3053\u3068\u3001\u30AC\u30C1\u30E3\u30671\u3064\u3002</p><div id="gr" class="gr"><small>PRESS START</small><b>\u30CF\u30F3\u30C9\u30EB\u3092\u3001\u307E\u308F\u3057\u3066\u307F\u3088\u3046</b><span>\u4F55\u304C\u51FA\u308B\u304B\u306F\u3001\u304A\u697D\u3057\u307F\u3002</span></div><button type="button" class="btn y" data-spin>\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059</button></div>',"side"),live:()=>ie("mania_daily.log",`<h2 class="mc">\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067<br>\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002</h2><p class="px">01 SNS\u306E\u6295\u7A3F\u3065\u304F\u308A \uFF0F 02 \u55B6\u696D\u306E\u4E0B\u66F8\u304D \uFF0F 03 \u6570\u5B57\u306E\u307E\u3068\u3081</p><ul class="lg">${mr.map((w,G)=>`<li style="animation-delay:${G*.09}s"><i>${w[0]}</i><span>${w[1]}</span><b class="${w[2]=="\u8981\u78BA\u8A8D"?"y":""}">${w[2]}</b></li>`).join("")}</ul><p class="nt">\u753B\u9762\u306F\u30A4\u30E1\u30FC\u30B8\u3067\u3059</p>`,"dk"),booth:()=>ie("booth3d.app \u2014 \u5C55\u793A\u4F1A\u30D6\u30FC\u30B9 A\u30FBB\u30FBC\u6848",'<div class="bt3"><button type="button" class="pl" data-booth><img src="img/booth-3d.jpg" alt="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u306E3D\u30E2\u30C7\u30EB"><span>\u25B6 3D\u3092\u52D5\u304B\u3059</span></button></div><p>\u5CF6\u5C0F\u9593\u30FB\u89D2\u5C0F\u9593\u30FB\u4E26\u5217\u5C0F\u9593\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\uFF08\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u306F\u67B6\u7A7A\u306E\u898B\u672C\u3067\u3059\uFF09</p><p><a class="btn" href="https://aimania.tech/booth/" target="_blank" rel="noopener">\u5168\u753B\u9762\u3067\u958B\u304F \u2197</a></p>',"wide"),contact:()=>ie(innerWidth<760?"contact.app":"contact.app \u2014 \u3054\u76F8\u8AC7\u30FB\u304A\u898B\u7A4D\u308A\u306F\u7121\u6599\u3067\u3059",jt("#t-form").innerHTML,"wide"),map:()=>ie("WORLD MAP",`<nav class="mp">${fn.map((w,G)=>`<button type="button" data-warp="${w.id}" class="${G==Ut?"on":""}"><i style="--c:${[C.y,C.sky,C.p,C.b,C.r,C.g,C.p,C.y,C.sky,C.r][G]}"></i><small>${w.n}</small><b>${w.t}</b><span>${rn(w.e)}</span></button>`).join("")}</nav><p class="ft2"><button type="button" data-open="list">\u5B9F\u7E3E\u3092\u4E00\u89A7\u3067\u898B\u308B</button><a href="${e0}">\u3075\u3064\u3046\u306E\u30B5\u30A4\u30C8\u3067\u898B\u308B</a><a href="mailto:info@aimania.tech">info@aimania.tech</a></p>`,"wide"),list:()=>ie("works.app",`<h2 class="en">All works.</h2><div class="wl">${Bn.map(w=>`<button type="button" data-open="w-${w.id}">${w.i?`<img src="img/${w.i}" alt="" loading="lazy">`:"<em>AUTO POST \u25CF</em>"}<small>${w.k} ${w.y}</small><b>${rn(w.t)}</b><span>${rn(w.s)}</span></button>`).join("")}</div>`,"wide"),help:()=>ie("HOW TO PLAY",`<dl class="hp"><dt>\u3042\u308B\u304F</dt><dd>${jn?"\u753B\u9762\u3092\u6307\u3067\u30C9\u30E9\u30C3\u30B0":"\u77E2\u5370\u30AD\u30FC \u307E\u305F\u306F W A S D"}</dd><dt>\u3059\u3059\u3080</dt><dd>${jn?"\u53F3\u4E0B\u306E\u300C\u3059\u3059\u3080\u300D\u3092\u9577\u62BC\u3057":"\u30DE\u30A6\u30B9\u306E\u30DB\u30A4\u30FC\u30EB\uFF08\u30B9\u30AF\u30ED\u30FC\u30EB\uFF09"}</dd><dt>\u306F\u3044\u308B</dt><dd>${jn?"\u51FA\u3066\u304D\u305F\u672D\u3092\u30BF\u30C3\u30D7":"\u672D\u3092\u30AF\u30EA\u30C3\u30AF \u307E\u305F\u306F Enter"}</dd><dt>\u30B8\u30E3\u30F3\u30D7</dt><dd>${jn?"\u300C\u30B8\u30E3\u30F3\u30D7\u300D\u30DC\u30BF\u30F3":"\u30B9\u30DA\u30FC\u30B9\u30AD\u30FC"}</dd><dt>CODE</dt><dd>\u53F3\u4E0B\u306E\u30B9\u30A4\u30C3\u30C1\u3067\u3001\u4E16\u754C\u306F\u305C\u3093\u3076\u30B3\u30FC\u30C9\u306B\u3002</dd></dl>`),clear:()=>ie("STAGE CLEAR",`<div class="mf c"><h2>Stay hungry,<br>Stay mania.</h2><p class="px">SCORE ${("00000"+tt).slice(-5)}\u3000WORDS ${dt}/10</p><p>\u6700\u5F8C\u307E\u3067\u6B69\u3044\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002<br>\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002</p><p><button type="button" class="btn y" data-open="contact">\u30D5\u30A9\u30FC\u30E0\u3067\u76F8\u8AC7\u3059\u308B</button> <button type="button" class="btn lt" data-x>\u3082\u3046\u5C11\u3057\u6B69\u304F</button></p></div>`,"dk")};pr.forEach(w=>re[w.id]=()=>ie(w.en,`<div class="sv" style="--c:${w.c}"><h2 class="mc">${w.ja}</h2><ul>${w.li.map(G=>`<li><b>${G[0]}</b><span>${G[1]}</span></li>`).join("")}</ul><p><button type="button" class="btn" data-open="contact">\u76F8\u8AC7\u3059\u308B \u2192</button></p></div>`,"side")),Bn.forEach((w,G)=>re["w-"+w.id]=()=>{let ht=Bn[(G+Bn.length-1)%Bn.length],pt=Bn[(G+1)%Bn.length];return`<div class="wkp"><div class="hd"><button type="button" data-open="w-${ht.id}">\u25C0 \u524D\u3078</button><p><small>${w.k} ${w.y}</small></p><button type="button" data-open="w-${pt.id}">\u6B21\u3078 \u25B6</button></div><h2>${rn(w.t)}</h2><p class="sb">${rn(w.s)}</p>${w.yt?`<button type="button" class="ph" data-yt="${w.yt}"><img src="img/${w.i}" alt="${rn(w.t)} ${rn(w.s)}"><span>\u25B6 \u518D\u751F</span></button>`:w.i?`<div class="ph ${/confid|game|video|app/.test(w.i)?"fit":""}"><img src="img/${w.i}" alt="${rn(w.t)} ${rn(w.s)}"></div>`:`<div class="ph au">${Array.from({length:9},($t,Dt)=>`<i style="--c:${[C.y,C.p,C.sky,C.g,C.r,C.b,"#fff",C.y,C.g][Dt]};--d:${Dt*.12}s"></i>`).join("")}<span>AUTO POST \u25CF</span></div>`}<p class="ac"><a class="btn y" ${Te(w.u)}>${w.a} ${w.u[0]=="#"?"\u2192":"\u2197"}</a><button type="button" class="btn lt" data-open="list">\u5B9F\u7E3E\u306E\u4E00\u89A7</button><button type="button" class="btn lt" data-x>\u8857\u306B\u3082\u3069\u308B</button></p></div>`});let Re=null,ce=null;function Ge(w){if(ce&&ce.w)return;if(hu||w.id=="gacha"||w.id=="contact"){pe(w.id);return}let G=w.work&&m.spots.find(Dt=>Dt.id==w.work),ht=G&&G.m,pt=new q,$t=new q;if(ht){pt.copy(ht.position),$t.set(0,0,1).applyQuaternion(ht.quaternion);let Dt=ht.geometry.parameters,x=Math.tan(o.fov*Math.PI/360);$t.multiplyScalar(Math.max(Dt.height/(2*x),Dt.width/(2*x*o.aspect))*1.12)}else{let Dt=Math.sign(w.x-Yt(w.z));pt.set(w.x,Fe(w.z)+5,w.z),$t.set(-Dt*3,3.5,O?26:17)}ce={p:w,c:pt,e:$t.add(pt),w:1},Ue.fx("jump"),setTimeout(()=>{ce&&(ce.w=0),pe(w.id)},620)}function pe(w,G){if(!re[w])return;we&&wn(!1);let ht=jt("#panel");Tt||(Re=document.activeElement),Tt=w,ht.innerHTML='<div class="sh" data-x></div>'+re[w](),ht.className="on "+(w.startsWith("w-")?"work":"")+(w=="gacha"?" clearbg":""),document.body.classList.add("pn"),Ue.fx("open"),tt+=50,fe(),E.find(Dt=>Dt.id==w)&&!G&&(u.auto=null,Ht=0),w=="contact"&&Ft();let $t=ht.querySelector(".cl,.hd button");$t&&$t.focus({preventScroll:!0});try{history.replaceState(null,"","#"+w)}catch{}}function N(){if(Tt){Tt=null,jt("#panel").className="",document.body.classList.remove("pn"),setTimeout(()=>{Tt||(jt("#panel").innerHTML="")},260);try{history.replaceState(null,"",location.pathname+location.search)}catch{}Re&&Re.focus&&Re.focus({preventScroll:!0})}}jt("#panel").addEventListener("click",w=>{let G=w.target.closest("[data-x],[data-open],[data-warp],[data-go],[data-spin],[data-booth],[data-yt]");if(!G)return;let ht=G.dataset;"x"in ht?N():ht.open?pe(ht.open):ht.warp?at(ht.warp):ht.go?(w.preventDefault(),pe("contact")):"spin"in ht?B():"booth"in ht?G.outerHTML='<iframe src="https://aimania.tech/booth/" title="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B93D" allow="fullscreen"></iframe>':ht.yt&&(G.outerHTML=`<div class="ph"><iframe src="https://www.youtube-nocookie.com/embed/${ht.yt}?autoplay=1" title="\u6620\u50CF" allow="autoplay;fullscreen;encrypted-media" allowfullscreen></iframe></div>`)});let D=0,L=-1;function B(){if(D)return;D=.001,Ue.fx("gacha");let w=jt("#gr");w&&(w.className="gr go")}function Z(w){let G=m.gacha;if(!D){G.balls.forEach((pt,$t)=>{pt.position.y=pt.userData.p.y});return}D+=w;let ht=D;if(G.knob.rotation.z=-wo(0,1.1,ht)*Math.PI*2,G.balls.forEach((pt,$t)=>{let Dt=wo(0,.2,ht)*(1-wo(1,1.4,ht));pt.position.y=pt.userData.p.y+Math.abs(Math.sin(ht*14+$t*2.1))*1.3*Dt,pt.rotation.x+=w*6*Dt}),ht>1.1&&!G.drop.visible){L=(L+1+(Math.random()*(fr.length-1)|0))%fr.length;let pt=G.cg(fr[L][4]);G.drop.geometry.dispose(),G.drop.geometry=pt.geometry,G.drop.visible=!0}if(G.drop.visible){let pt=ln((ht-1.1)/.9,0,1);G.drop.position.set(G.pos.x+1.9,1.9+Math.abs(Math.cos(pt*Math.PI*2.5))*2.4*(1-pt)+.4,G.pos.z+3.6+pt*3.4),G.drop.rotation.x=pt*9,G.drop.scale.setScalar(1+pt*.5)}if(ht>2.1){let pt=fr[L];D=0,G.drop.visible=!1,Ue.fx("get"),ut=.5,X(G.pos.x+1.9,2.4,G.pos.z+7,40);let $t=jt("#gr");$t&&($t.className="gr get",$t.style.setProperty("--c",pt[4]),$t.innerHTML=`<em>${pt[0]}</em><small>GET! \uFF0F ${pt[1]}</small><b>${pt[2]}</b><span>${pt[3]}</span><button type="button" class="btn lt" data-open="contact">\u3053\u308C\u306B\u3064\u3044\u3066\u76F8\u8AC7\u3059\u308B \u2192</button>`),tt+=500,fe()}}let M=220,ot=new vi(new ze(.26,.26,.26),new ke,M),J=[];{let w=new Xt,G=new _e().makeScale(0,0,0);for(let ht=0;ht<M;ht++)ot.setColorAt(ht,w.set([C.b,C.y,C.r,C.g,C.p][ht%5])),ot.setMatrixAt(ht,G),J.push({l:0});ot.frustumCulled=!1,a.add(ot)}let it=0;function X(w,G,ht,pt,$t=1){for(let Dt=0;Dt<pt;Dt++){let x=J[it=(it+1)%M];x.x=w,x.y=G,x.z=ht;let U=Math.random()*6.28,j=2+Math.random()*6*$t;x.vx=Math.cos(U)*j,x.vz=Math.sin(U)*j,x.vy=4+Math.random()*9*$t,x.l=1.2+Math.random()}}let St=new _e,yt=new hn,gt=new gn,b=new q,v=new q;function W(w,G){for(let ht=0;ht<M;ht++){let pt=J[ht];if(pt.l<=0&&!pt.z0)continue;pt.l-=w,pt.vy-=18*w,pt.x+=pt.vx*w,pt.y+=pt.vy*w,pt.z+=pt.vz*w;let $t=Fe(pt.z)+.14;pt.y<$t&&(pt.y=$t,pt.vy*=-.3,pt.vx*=.6,pt.vz*=.6);let Dt=pt.l>0?Math.min(1,pt.l*2):0;pt.z0=Dt>0,St.compose(v.set(pt.x,pt.y,pt.z),yt.setFromEuler(gt.set(G*5+ht,G*4+ht,0)),b.setScalar(Dt)),ot.setMatrixAt(ht,St)}ot.instanceMatrix.needsUpdate=!0}function at(w){we&&wn(!1);let G=fn.find(pt=>pt.id==w);if(!G)return;N(),Ue.fx("open");let ht=jt("#wipe");ht.className="go",setTimeout(()=>{u.z=G.z,u.x=Yt(G.z),u.y=Fe(G.z),u.a=0,u.vy=0,Ht=0,V=="title"&&At(!1,!0),vt(),ht.className="back",setTimeout(()=>ht.className="",520)},420)}let et=!0,vt=()=>{et=!0};function At(w,G){V=="title"&&(V="play",document.body.classList.add("play"),jt("#boot").classList.add("bye"),w&&(Ue.start(),lt()),Qt=performance.now(),st=G?1:0,G||setTimeout(()=>Wt(jn?"\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u6B69\u3051\u307E\u3059":"\u77E2\u5370\u30AD\u30FC\u30FB\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u3001\u5965\u3078","hp"),1700))}let lt=()=>{jt("#snd").classList.toggle("on",Ue.on),jt("#snd").setAttribute("aria-pressed",Ue.on),jt("#snd span").textContent=Ue.on?"ON":"OFF"},st=0;jt("#go").addEventListener("click",()=>At(!0)),jt("#go2").addEventListener("click",()=>At(!1)),jt("#snd").addEventListener("click",()=>{Ue.on?Ue.stop():Ue.start(),lt()}),jt("#mapb").addEventListener("click",()=>wn(!we)),oc("[data-ov]").forEach(w=>w.addEventListener("click",()=>{let G=w.dataset.ov;wn(!1),G!="x"&&pe(G)})),jt("#helpb").addEventListener("click",()=>pe("help")),jt("#cta").addEventListener("click",()=>{V=="title"&&At(!1,!0),pe("contact")}),jt("#logo").addEventListener("click",()=>at("start")),jt("#code").addEventListener("click",()=>Ct(!Q));function Ct(w){Q=w?1:0,jt("#code").classList.toggle("on",!!Q),jt("#code").setAttribute("aria-checked",!!Q),jt("#code b").textContent=Q?"ON":"OFF",document.body.classList.toggle("codeon",!!Q),Ue.fx("code"),nt=1,Q&&(K=0)}let zt={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"},F=w=>/INPUT|TEXTAREA|SELECT/.test(w.target.tagName);addEventListener("keydown",w=>{if(w.key=="Escape"){we?wn(!1):N();return}if(!(F(w)||w.metaKey||w.ctrlKey||w.altKey)){if(V=="title"){w.key=="Enter"&&document.activeElement==document.body&&At(!0);return}if(Tt){Tt.startsWith("w-")&&(w.key=="ArrowLeft"||w.key=="ArrowRight")&&(oc("#panel .hd button")[w.key=="ArrowLeft"?0:1].click(),w.preventDefault());return}zt[w.code]?(Vt[zt[w.code]]=1,Ht=0,w.preventDefault()):w.code=="Space"&&!/BUTTON|A/.test(document.activeElement.tagName)?(rt(),w.preventDefault()):w.key=="Enter"&&Rt&&!we&&!/BUTTON|A/.test(document.activeElement.tagName)?(Ge(Rt),w.preventDefault()):w.key=="m"?wn(!we):w.key=="c"&&Ct(!Q)}}),addEventListener("keyup",w=>{zt[w.code]&&(Vt[zt[w.code]]=0)}),addEventListener("blur",()=>{for(let w in Vt)Vt[w]=0;mt.on=!1});function rt(){u.y<=Fe(u.z)+.05&&(u.vy=9.6,Ue.fx("jump"))}addEventListener("wheel",w=>{if(V=="title"){w.deltaY>20&&At(!1);return}if(Tt||we)return;let G=ln(w.deltaY*(w.deltaMode?30:1),-240,240);Ht=ln(Ht+G*.028,-26,26)},{passive:!0}),i.addEventListener("pointerdown",w=>{if(!(V!="play"||Tt||we)){mt.on=!0,mt.id=w.pointerId,mt.sx=w.clientX,mt.sy=w.clientY,mt.x=mt.y=mt.m=0;try{i.setPointerCapture(w.pointerId)}catch{}}}),i.addEventListener("pointermove",w=>{if(!mt.on||w.pointerId!=mt.id)return;let G=w.clientX-mt.sx,ht=w.clientY-mt.sy,pt=Math.hypot(G,ht);if(mt.m=Math.max(mt.m,pt),pt<8){mt.x=mt.y=0;return}let $t=Math.min(1,pt/60);mt.x=G/pt*$t,mt.y=ht/pt*$t,Ht=0;let Dt=jt("#joy");Dt.style.transform=`translate(${mt.sx-55}px,${mt.sy-55}px)`,Dt.classList.add("on"),Dt.firstElementChild.style.transform=`translate(${mt.x*34}px,${mt.y*34}px)`});let _t=w=>{if(mt.on){if(mt.on=!1,jt("#joy").classList.remove("on"),mt.m<8){let G=null,ht=90;E.forEach(pt=>{if(pt.sx==null||!pt.vis)return;let $t=Math.hypot(pt.sx-w.clientX,pt.sy+40-w.clientY);$t<ht&&(ht=$t,G=pt)}),G&&Ge(G)}mt.x=mt.y=0}};i.addEventListener("pointerup",_t),i.addEventListener("pointercancel",_t);let wt=0,It=jt("#fwd");["pointerdown"].forEach(w=>It.addEventListener(w,G=>{wt=1,G.preventDefault()})),["pointerup","pointercancel","pointerleave"].forEach(w=>It.addEventListener(w,()=>wt=0)),jt("#jmp").addEventListener("pointerdown",w=>{w.preventDefault(),rt()});function Ft(){let w=jt("#panel form"),G=pt=>w.elements[pt].value.trim(),ht=jt("#panel .msg");w.addEventListener("submit",pt=>{if(pt.preventDefault(),G("_honey"))return;let $t=w.querySelector("[type=submit]");$t.disabled=!0,$t.textContent="\u9001\u4FE1\u4E2D\u2026";let Dt="\u304A\u540D\u524D: "+G("name")+`
\u4F1A\u793E\u540D: `+(G("org")||"\uFF08\u672A\u8A18\u5165\uFF09")+`
\u30E1\u30FC\u30EB: `+G("mail")+`
\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9: `+G("kind")+`
\u5E0C\u671B\u6642\u671F: `+G("when")+`

\u3054\u76F8\u8AC7\u5185\u5BB9:
`+(G("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"),x=()=>{$t.disabled=!1,$t.textContent="\u9001\u4FE1\u3059\u308B \u2192",ht.className="msg ng",ht.innerHTML=`\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u304A\u624B\u6570\u3067\u3059\u304C <a href="mailto:info@aimania.tech?subject=${encodeURIComponent("AI mania inc. \u3078\u306E\u3054\u76F8\u8AC7")}&body=${encodeURIComponent(Dt)}">info@aimania.tech</a> \u3078\u30E1\u30FC\u30EB\u3067\u304A\u9001\u308A\u304F\u3060\u3055\u3044\u3002`};fetch("https://formsubmit.co/ajax/info@aimania.tech",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"\u3010AI mania inc.\u3011\u3054\u76F8\u8AC7\uFF08"+G("kind")+"\uFF09",_template:"table",_captcha:"false",\u304A\u540D\u524D:G("name"),\u4F1A\u793E\u540D:G("org")||"\uFF08\u672A\u8A18\u5165\uFF09",email:G("mail"),\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9:G("kind"),\u5E0C\u671B\u6642\u671F:G("when"),\u3054\u76F8\u8AC7\u5185\u5BB9:G("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"})}).then(U=>U.json()).then(U=>{U&&String(U.success)=="true"?(w.hidden=!0,ht.className="msg ok",ht.textContent="\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u3054\u76F8\u8AC7\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30E1\u30FC\u30EB\u3067\u3054\u9023\u7D61\u3057\u307E\u3059\u3002",Ue.fx("clear")):x()}).catch(x)})}let Zt=new q,xt=new q,te=new q,kt=new q,Nt=(w,G)=>we||Math.abs(w-u.z+8)<G,le=0,Ne=0;addEventListener("pointermove",w=>{le=w.clientX/innerWidth-.5,Ne=w.clientY/innerHeight-.5});let cn=0,Ps=performance.now(),we=!1,Eo=[17,11,8,17,14,15,10,15,8,19],xr=fn.map((w,G)=>{let ht=document.createElement("button");ht.type="button",ht.className="pin ovp"+(G%2?" dn":""),ht.innerHTML=`<small>${w.n}</small><span>${w.t}</span>`,ht.style.setProperty("--c",[C.y,C.sky,C.p,C.b,C.r,C.g,C.p,C.y,C.sky,C.r][G]),ht.addEventListener("click",()=>{wn(!1),at(w.id)}),jt("#tags").append(ht);let pt=[-6,-33,-60,-95,-121,-144,-158,-203,-250,-279][G];return{b:ht,s:w,z:pt,i:G}});function wn(w){w!=we&&(w&&(N(),V=="title"&&At(!1,!0)),we=w,Ht=0,document.body.classList.toggle("ov",w),Ue.fx("open"),jt("#mapb").textContent=w?"\u3082\u3069\u308B":"\u5168\u4F53\u56F3",fe())}function ti(){xr.forEach(w=>{let G=we;if(G){let ht=w.i%2,pt=O;I.set(Yt(w.z)+(pt?ht?19:-19:ht?20:0),Fe(w.z)+(pt?2:ht?-3:Eo[w.i]),w.z).project(o);let $t=(I.x*.5+.5)*innerWidth,Dt=(-I.y*.5+.5)*innerHeight,x=(w.b.offsetWidth||120)/2+6;w.b.style.transform=`translate(${ln($t,x,innerWidth-x)|0}px,${Dt+(ht&&!pt?16:-12)|0}px) translate(-50%,${ht&&!pt?0:-100}%)`}w.b._v!=G&&(w.b._v=G,w.b.classList.toggle("on",G),w.b.tabIndex=G?0:-1),w.b.classList.toggle("nr",G&&w.i==Ut)})}function ui(w){cn+=w;let G=cn,ht=0,pt=0;if(V=="play"&&!Tt&&!we&&!ce&&st>.35&&(ht=(Vt.r||0)-(Vt.l||0)+mt.x,pt=(Vt.d||0)-(Vt.u||0)+mt.y-wt,!ht&&!pt&&Math.abs(Ht)>.2)){let ft=Math.sign(Ht);pt=-ft*ln(Math.abs(Ht)/3,.4,1.5);let bt=Yt(u.z-ft*2);ht=ln((bt-u.x)*.6,-.8,.8),Ht-=ft*Math.min(Math.abs(Ht),Math.abs(pt)*8.6*w)}let $t=Math.hypot(ht,pt);$t>1&&Math.abs(Ht)<=.2&&(ht/=$t,pt/=$t);let Dt=8.6;u.vx=Qn(u.vx||0,ht*Dt,1-Math.exp(-w*10)),u.vz=Qn(u.vz||0,pt*Dt,1-Math.exp(-w*10));let x=u.x+u.vx*w,U=ln(u.z+u.vz*w,-273.5,13),j=ru(U)-.7;x=ln(x,Yt(U)-j,Yt(U)+j),m.solids.forEach(ft=>{let bt=x-ft[0],xe=U-ft[1],se=Math.hypot(bt,xe),Ve=ft[2]+.7;se<Ve&&se>.01&&ft[2]<3.2&&!ft[3]&&(x=ft[0]+bt/se*Ve,U=ft[1]+xe/se*Ve)});{let ft=m.gacha.pos,bt=x-ft.x,xe=U-ft.z,se=6.3-Math.abs(bt),Ve=5.4-Math.abs(xe);se>0&&Ve>0&&(se<Ve?x+=Math.sign(bt)*se:U+=Math.sign(xe)*Ve)}u.x=x,u.z=U;let Y=Math.hypot(u.vx,u.vz)/Dt,$=Fe(u.z);if(u.vy-=26*w,u.y+=u.vy*w,u.y<$&&(u.y=u.y<$-.02&&u.vy<=0?Qn(u.y,$,1-Math.exp(-w*24)):$,u.y>$-.03&&(u.y=$),u.vy=0),Y>.08){let bt=Math.atan2(u.vx,u.vz)-u.a;bt=Math.atan2(Math.sin(bt),Math.cos(bt)),u.a+=bt*(1-Math.exp(-w*12))}T.position.set(u.x,u.y,u.z),T.rotation.y=u.a,u.walk+=w*Math.max(.4,Y),ic(T,u.walk,Y),u.y>$+.1?T.userData.ar.forEach((ft,bt)=>ft.rotation.z=(bt?1:-1)*1.2):T.userData.ar.forEach(ft=>ft.rotation.z=0),f(u.z),A.forEach((ft,bt)=>{let xe=we||Math.abs(ft.z-u.z)<62;if(ft.r.visible=xe,!xe)return;let se=G*.5+ft.o,Ve=Math.max(0,Math.sin(se*1.3));ft.r.position.x=ft.hx+Math.sin(se)*1.1,ft.r.position.z=ft.z+Math.cos(se*.7)*.8;let Le=Math.hypot(u.x-ft.r.position.x,u.z-ft.r.position.z);ft.r.rotation.y=Le<6?Math.atan2(u.x-ft.r.position.x,u.z-ft.r.position.z):Math.sin(se*.6)*1.4,ic(ft.r,G+ft.o,Le<6?0:.5),ft.d=Le,Le<6?ft.r.position.y=Fe(ft.z)+Math.abs(Math.sin(G*6+bt))*.22:ft.r.position.y=Fe(ft.z)}),m.coins.forEach((ft,bt)=>{ft.visible&&(ft.rotation.y=G*3+bt*.4,Math.abs(ft.position.z-u.z)<1.3&&Math.abs(ft.position.x-u.x)<1.4&&Math.abs(ft.position.y-u.y-.9)<1.7&&V=="play"&&(ft.visible=!1,tt+=100,fe(),Ue.fx("coin"),X(ft.position.x,ft.position.y,ft.position.z,5,.4)))}),m.cards.forEach((ft,bt)=>{!ft.on&&u.z<ft.z+1.6&&V=="play"&&u.z>ft.z-14&&(ft.on=!0,dt++,tt+=200,fe(),Ue.fx("card"),Wt(`<small>No.${bt+1} ${Is[bt][0]}</small>${Is[bt][2]}`,"wd"),dt==10&&setTimeout(()=>{g.visible=!0,Wt("10\u306E\u3053\u3068\u3070\u3001\u305C\u3093\u3076\u96C6\u3081\u305F\uFF01\u3000\u738B\u51A0\u3092\u3069\u3046\u305E","big"),Ue.fx("get"),X(u.x,u.y+2,u.z,80,1.2),tt+=1e3,fe()},900)),ft.t=Qn(ft.t,ft.on?1:0,1-Math.exp(-w*5)),ft.g.rotation.y=ft.ry+ft.t*Math.PI*2*(ft.on,1)-(ft.t<.99&&ft.on,0),ft.g.position.y=2.55+Math.sin(G*1.6+bt)*.1+Math.sin(ft.t*Math.PI)*.8}),m.anim.forEach(ft=>ft(G,w,Nt)),Z(w),W(w,G),m.clouds.position.x=Math.sin(G*.02)*7;let Mt=O,Bt=y.ch*(Mt?1.25:1),Et=y.cd*(Mt?1.12:1),Pt=Yt(u.z-12);if(te.set(Qn(u.x,Yt(u.z),.55)+le*2.4,u.y*.8+Fe(u.z-4)*.2+Bt-Ne*1.4,u.z+Et),kt.set(Qn(u.x,Pt,.55),u.y+y.cl,u.z-9),Rt&&Rt.id=="gacha"&&Tt=="gacha"&&(te.set(m.gacha.pos.x+(Mt?0:4),7.4,m.gacha.pos.z+(Mt?33:25)),kt.set(m.gacha.pos.x-(Mt?0:5.2),Mt?2:7,m.gacha.pos.z)),ce&&(!ce.w&&Tt!=ce.p.id?ce=null:(te.copy(ce.e),kt.copy(ce.c))),we)if(Mt)te.set(48,205,78),kt.set(0,0,-118);else{let ft=Math.max(1,1.72/o.aspect);te.set(208*ft,158*ft,-30),kt.set(-4,0,-131)}if(V=="title"){let ft=hu?0:G*.1;te.set(Mt?20:36+Math.sin(ft)*5,Mt?30:24+Math.sin(ft*.8)*2.4,Mt?44:38+Math.cos(ft)*4),kt.set(Mt?-6:-35,Mt?8:3,Mt?-40:-46)}else st<1&&(st=Math.min(1,st+w/1.9));let qt=et?1:1-Math.exp(-w*(V=="title"?1.4:st<1?2.2:we?3.4:ce?6.5:4.2));Zt.lerp(te,qt),xt.lerp(kt,qt),et=!1,o.position.copy(Zt),Lt>0&&(Lt-=w,o.position.x+=Math.sin(G*70)*Lt*.3),o.lookAt(xt),o.updateMatrixWorld(),h.color.copy(y.sc),h.intensity=y.si;let Jt=Math.round(u.x/2)*2,ue=Math.round((u.z-15)/2)*2;h.target.position.set(Jt,u.y,ue);let Gt=y.sd.y<.3?I.copy(y.sd).setY(.32).normalize():y.sd;h.position.set(Jt+Gt.x*95,u.y+Gt.y*95,ue+Gt.z*95),c.color.copy(y.hc),c.groundColor.copy(y.gc),c.intensity=y.hi,m.shade.night.value=Math.max(y.night,y.sunset*.55),m.shade.time.value=G;let oe=we||ce||V=="title"?1e4:u.z;m.shade.cut.value.set(oe,u.y),m.boards.forEach(ft=>ft.visible=ft.position.z<oe+4.5),m.cards.forEach(ft=>ft.g.visible=ft.z<oe+7),m.gacha.balls.forEach(ft=>ft.visible=m.gacha.pos.z<oe+4),m.gacha.knob.visible=m.gacha.pos.z<oe+6,m.clouds.userData.mat.emissiveIntensity=.18*(1-y.night)+.02,l.intensity=p.intensity=y.night*95,d.intensity=y.night*16,l.position.set(Yt(u.z-10)-5,6,u.z-9),p.position.set(Yt(u.z-3)+5,6,u.z-4),d.position.set(u.x,u.y+3.4,u.z+1.5);let de=_.S,Se=_.F;de.top.value.copy(y.top),de.mid.value.copy(y.mid),de.bot.value.copy(y.bot),de.sunDir.value.copy(y.sd),de.sunCol.value.copy(y.sc),de.hero.value.set(u.x,u.y+1,u.z),de.fogD.value=we?4e-4:y.fog*(V=="title"?.6:1),(V=="title"||we)&&(de.bot.value.set("#D3EEF8"),de.mid.value.set("#A6DCF2"),de.top.value.set("#4FB2EE")),de.night.value=y.night,de.sunset.value=y.sunset,de.wet.value=y.wet,de.time.value=G,nt&&(K+=(Q?1:-1)*w*(30+Math.abs(K)*1.8),Q&&K>420&&(K=420,nt=0),!Q&&K<=0&&(K=0,nt=0),!Q&&K>150&&(K=150)),de.codeR.value=K,de.codeOn.value=K>0?1:0,Se.codeOn.value=K>40?1:0,ut=Math.max(0,ut-w*1.8),Se.flash.value=ut*.7,Se.time.value=G,Se.bloom.value=Qn(.22,.55,y.night)+(K>40?.2:0);let ve=0;if(fn.forEach((ft,bt)=>{u.z<=ft.z+3&&(ve=bt)}),ve!=Ut&&V=="play"){Ut=ve;let ft=fn[ve],bt=jt("#stg");if(bt.innerHTML=`<small>${ft.n}</small><b>${rn(ft.e)}</b><span>${ft.t}</span>`,bt.classList.remove("on"),bt.offsetWidth,bt.classList.add("on"),jt("#h-n").textContent=ft.n,Ue.zone(ve),ft.id=="contact"&&!ct){ct=!0,Ue.fx("clear");for(let xe=0;xe<9;xe++)setTimeout(()=>{X(Yt(-279)+(xe%3-1)*8,Fe(-279)+11+xe%2*4,-281,24,1.3),xe%3==0&&Ue.fx("get")},xe*420);setTimeout(()=>{!Tt&&!we&&pe("clear")},4600)}}{let ft=0;for(;ft<fn.length-1&&u.z<=fn[ft+1].z;)ft++;let bt=fn[ft],xe=fn[ft+1],se=ln((ft+(xe?ln((bt.z-u.z)/(bt.z-xe.z),0,1):0))/(fn.length-1),0,1);jt("#rail").style.setProperty("--p",se.toFixed(4)),jt("#rail")._c!=Ut&&(jt("#rail")._c=Ut,oc("#rail li").forEach((Ve,Le)=>{Ve.classList.toggle("on",Le==Ut),Ve.classList.toggle("done",Le<Ut)}))}Xi(),ti()}let Wi=[];E.forEach(w=>w.z_=w.z);let vr=[...E].sort((w,G)=>G.z-w.z);function Xi(){let w=innerWidth,G=innerHeight,ht=null,pt=1e9;Wi.length=0;let $t=w<760?86:64;if(vr.forEach(Dt=>{let x=Math.hypot(Dt.x-u.x,Dt.z-u.z);if(x<Dt.r&&Dt.z<u.z+4){let Y=x-(Dt.small?0:3);Y<pt&&(pt=Y,ht=Dt)}I.copy(Dt.v).project(o);let U=Dt.small?24:Dt.work?44:62,j=V=="play"&&!Tt&&!we&&!ce&&I.z<1&&u.z-Dt.z<U&&u.z-Dt.z>-7&&Math.abs(I.x)<.97&&I.y>-.9&&st>.5;if(j){Dt.w_||(Dt.w_=Dt.el.offsetWidth,Dt.h_=Dt.el.offsetHeight+14);let Y=ln(1.08-(u.z-Dt.z)/95,.7,1),$=Dt.w_*Y/2,Mt=Dt.h_*Y,Bt=ln((I.x*.5+.5)*w,$+8,w-$-8),Et=(-I.y*.5+.5)*G-12;Et-Mt<$t||Wi.some(Pt=>Math.abs(Pt[0]-Bt)<Pt[2]+$+4&&Et-Mt<Pt[1]&&Et>Pt[1]-Pt[3])?j=!1:(Wi.push([Bt,Et,$,Mt]),Dt.sx=Bt,Dt.sy=Et,Dt.el.style.transform=`translate(${Bt|0}px,${Et|0}px) translate(-50%,-100%) scale(${Y.toFixed(2)})`)}Dt.vis=j,Dt.el._v!=j&&(Dt.el._v=j,Dt.el.classList.toggle("on",j))}),ht!=Rt){Rt&&Rt.el.classList.remove("nr"),Rt=ht,Rt&&Rt.el.classList.add("nr");let Dt=jt("#act");Dt.classList.toggle("on",!!Rt),Rt&&(Dt.innerHTML=jn?`<b>\u306F\u3044\u308B</b>${rn(Rt.l)}`:`<kbd>Enter</kbd>${rn(Rt.l)}`)}jt("#act").classList.toggle("on",!!Rt&&!Tt&&!we&&V=="play"),A.forEach(Dt=>{let x=Dt.r.visible&&Dt.d<9&&!Tt&&!we&&V=="play";x&&(I.set(Dt.r.position.x,Dt.r.position.y+3.1,Dt.r.position.z).project(o),Dt.el.style.transform=`translate(${ln((I.x*.5+.5)*w,64,w-64)|0}px,${(-I.y*.5+.5)*G|0}px) translate(-50%,-100%)`),Dt.el._v!=x&&(Dt.el._v=x,Dt.el.classList.toggle("on",x))})}jt("#act").addEventListener("click",()=>Rt&&Ge(Rt));let qi=0,Yi=0,ei=0;function $i(){requestAnimationFrame($i);let w=performance.now(),G=Math.min(.05,(w-Ps)/1e3);if(Ps=w,!document.hidden&&(ui(G),_.render(a,o,S),!Ao.has("shot")&&(qi+=w-($i.p||w),$i.p=w,Yi++,Yi==45))){let ht=qi/45;Yi=qi=0,ht>24&&ei<5&&(ei++,k*=1.28,H(),ei==3&&(h.shadow.mapSize.set(1024,1024),h.shadow.map&&h.shadow.map.dispose(),h.shadow.map=null))}}window.__w={P:u,step:ui,render:()=>_.render(a,o,S),go(w,G){u.z=w,u.x=Yt(w)+(G||0),u.y=Fe(w),et=!0},start:At,open:pe,close:N,setCode:Ct,spin:B,over:wn,code(w){K=w,nt=0,Q=w>0?1:0},title(){},info:()=>[t.info.render,m.count],cam:o,poi:E,skip(){st=1}},ui(.016),et=!0,ui(.016),_.render(a,o,S),r(100),setTimeout(()=>{jt("#boot").classList.add("rdy");let w=decodeURIComponent(location.hash.slice(1));if(!Ao.has("shot")&&w&&(re[w]||fn.some(G=>G.id==w))){let G=fn.find(ht=>ht.id==(w.startsWith("w-")||w=="list"?"works":pr.some(pt=>pt.id==w)?"services":w));G&&(u.z=G.z,u.x=Yt(G.z),u.y=Fe(G.z),vt()),At(!1,!0),re[w]&&setTimeout(()=>pe(w),500)}},250),Ao.has("shot")||$i()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
