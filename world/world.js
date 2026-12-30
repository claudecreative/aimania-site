(()=>{var ru=0,vc=1,au=2;var yc=0,$r=1,ou=2,sr=3,$i=0,Pn=1,Yn=2,ls=0,rr=1,Mc=2,Sc=3,bc=4,lu=5;var cs=100,cu=101,hu=102,uu=103,du=104,fu=200,pu=201,mu=202,gu=203,wc=204,Tc=205,xu=206,_u=207,vu=208,yu=209,Mu=210,Su=211,bu=212,wu=213,Tu=214,no=0,io=1,so=2,ks=3,ro=4,ao=5,oo=6,lo=7,Do=0,Au=1,Eu=2,$n=0,Ac=1,Ec=2,Cc=3,Rc=4,Ic=5,Pc=6,Lc=7;var Dc=300,Fi=301,Zi=302,Zr=303,Jr=304,Gs=1e3,ci=1001,co=1002,be=1003,Fo=1004;var Fc=1005;var on=1006,Cu=1007;var Ni=1008;var Sn=1009,Nc=1010,Uc=1011,ar=1012,No=1013,si=1014,dn=1015,kn=1016,Uo=1017,Oo=1018,hs=1020,Oc=35902,Bc=35899,zc=1021,kc=1022,Gn=1023,ui=1026,xi=1027,Bo=1028,zo=1029,Ji=1030,ko=1031;var Go=1033,Kr=33776,jr=33777,Qr=33778,ta=33779,Vo=35840,Ho=35841,Wo=35842,Xo=35843,qo=36196,Yo=37492,$o=37496,Zo=37488,Jo=37489,ea=37490,Ko=37491,jo=37808,Qo=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,dl=36492,fl=36494,pl=36495,ml=36283,gl=36284,na=36285,xl=36286;var Rr=2300,ho=2301,Qa=2302,hc=2303,uc=2400,dc=2401,fc=2402;var Ru=3200;var ia=0,Iu=1,Ui="",hn="srgb",Ir="srgb-linear",Pr="linear",Ee="srgb";var to=7680;var Pu=519,Lu=512,Du=513,Fu=514,Gc=515,Nu=516,Uu=517,Vc=518,Hc=519,Wc=35044;var Xc="300 es",Hn=2e3,Vs=2001;function zd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(kd.Float16Array=Float16Array);function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ou(){let i=Hs("canvas");return i.style.display="block",i}var Th={},Ws=null;function Lr(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function Bu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=Bu(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Bu(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in Th||(Th[t]=!0,Qt(...i))}function zu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ku={[no]:no,[so]:oo,[ro]:ro,[ks]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:ks},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,uo=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Vd(i,t){return(i%t+t)%t}function kl(i,t,e){return(1-e)*i+e*t}function _l(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Jc=class Jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jc.prototype.isVector2=!0;var Ht=Jc,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],v=n[s+3],h=r[a+0],x=r[a+1],p=r[a+2],S=r[a+3];if(v!==S||l!==h||c!==x||f!==p){let m=l*h+c*x+f*p+v*S;m<0&&(h=-h,x=-x,p=-p,S=-S,m=-m);let g=1-o;if(m<.9995){let u=Math.acos(m),P=Math.sin(u);g=Math.sin(g*u)/P,o=Math.sin(o*u)/P,l=l*g+h*o,c=c*g+x*o,f=f*g+p*o,v=v*g+S*o}else{l=l*g+h*o,c=c*g+x*o,f=f*g+p*o,v=v*g+S*o;let u=1/Math.sqrt(l*l+c*c+f*f+v*v);l*=u,c*=u,f*=u,v*=u}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],v=r[a],h=r[a+1],x=r[a+2],p=r[a+3];return t[e]=o*p+f*v+l*x-c*h,t[e+1]=l*p+f*h+c*v-o*x,t[e+2]=c*p+f*x+o*h-l*v,t[e+3]=f*p-o*v-l*h-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),v=o(r/2),h=l(n/2),x=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*v+c*x*p,this._y=c*x*v-h*f*p,this._z=c*f*p+h*x*v,this._w=c*f*v-h*x*p;break;case"YXZ":this._x=h*f*v+c*x*p,this._y=c*x*v-h*f*p,this._z=c*f*p-h*x*v,this._w=c*f*v+h*x*p;break;case"ZXY":this._x=h*f*v-c*x*p,this._y=c*x*v+h*f*p,this._z=c*f*p+h*x*v,this._w=c*f*v-h*x*p;break;case"ZYX":this._x=h*f*v-c*x*p,this._y=c*x*v+h*f*p,this._z=c*f*p-h*x*v,this._w=c*f*v+h*x*p;break;case"YZX":this._x=h*f*v+c*x*p,this._y=c*x*v+h*f*p,this._z=c*f*p-h*x*v,this._w=c*f*v-h*x*p;break;case"XZY":this._x=h*f*v-c*x*p,this._y=c*x*v-h*f*p,this._z=c*f*p+h*x*v,this._w=c*f*v+h*x*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],v=e[10],h=n+o+v;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(f-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>v){let x=2*Math.sqrt(1+n-o-v);this._w=(f-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>v){let x=2*Math.sqrt(1+o-n-v);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+f)/x}else{let x=2*Math.sqrt(1+v-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Kc=class Kc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),v=2*(r*n-a*e);return this.x=e+l*c+a*v-o*f,this.y=n+l*f+o*c-r*v,this.z=s+l*v+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kc.prototype.isVector3=!0;var Z=Kc,Gl=new Z,Ah=new Je,jc=class jc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],v=n[7],h=n[2],x=n[5],p=n[8],S=s[0],m=s[3],g=s[6],u=s[1],P=s[4],E=s[7],A=s[2],w=s[5],d=s[8];return r[0]=a*S+o*u+l*A,r[3]=a*m+o*P+l*w,r[6]=a*g+o*E+l*d,r[1]=c*S+f*u+v*A,r[4]=c*m+f*P+v*w,r[7]=c*g+f*E+v*d,r[2]=h*S+x*u+p*A,r[5]=h*m+x*P+p*w,r[8]=h*g+x*E+p*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],v=f*a-o*c,h=o*l-f*r,x=c*r-a*l,p=e*v+n*h+s*x;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=v*S,t[1]=(s*c-f*n)*S,t[2]=(o*n-s*a)*S,t[3]=h*S,t[4]=(f*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=x*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jc.prototype.isMatrix3=!0;var ie=jc,Vl=new ie,Eh=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Eh,fromXYZ:Ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var me=Hd();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=Hs("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wd=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hl(s[a].image)):r.push(Hl(s[a]))}else r=Hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Xd=0,Wl=new Z,Mn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=on,a=Ni,o=Gn,l=Sn,c=i.DEFAULT_ANISOTROPY,f=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=us(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Dc;Mn.DEFAULT_ANISOTROPY=1;var Qc=class Qc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],v=l[8],h=l[1],x=l[5],p=l[9],S=l[2],m=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(v-S)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(v+S)<.1&&Math.abs(p+m)<.1&&Math.abs(c+x+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,E=(x+1)/2,A=(g+1)/2,w=(f+h)/4,d=(v+S)/4,b=(p+m)/4;return P>E&&P>A?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=w/n,r=d/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=b/r),this.set(n,s,r,e),this}let u=Math.sqrt((m-p)*(m-p)+(v-S)*(v-S)+(h-f)*(h-f));return Math.abs(u)<.001&&(u=1),this.x=(m-p)/u,this.y=(v-S)/u,this.z=(h-f)/u,this.w=Math.acos((c+x+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qc.prototype.isVector4=!0;var Pe=Qc,po=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ss=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Lo=class Lo{constructor(t,e,n,s,r,a,o,l,c,f,v,h,x,p,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,v,h,x,p,S,m)}set(t,e,n,s,r,a,o,l,c,f,v,h,x,p,S,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=v,g[14]=h,g[3]=x,g[7]=p,g[11]=S,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let h=a*f,x=a*v,p=o*f,S=o*v;e[0]=l*f,e[4]=-l*v,e[8]=c,e[1]=x+p*c,e[5]=h-S*c,e[9]=-o*l,e[2]=S-h*c,e[6]=p+x*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,x=l*v,p=c*f,S=c*v;e[0]=h+S*o,e[4]=p*o-x,e[8]=a*c,e[1]=a*v,e[5]=a*f,e[9]=-o,e[2]=x*o-p,e[6]=S+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,x=l*v,p=c*f,S=c*v;e[0]=h-S*o,e[4]=-a*v,e[8]=p+x*o,e[1]=x+p*o,e[5]=a*f,e[9]=S-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,x=a*v,p=o*f,S=o*v;e[0]=l*f,e[4]=p*c-x,e[8]=h*c+S,e[1]=l*v,e[5]=S*c+h,e[9]=x*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,x=a*c,p=o*l,S=o*c;e[0]=l*f,e[4]=S-h*v,e[8]=p*v+x,e[1]=v,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=x*v+p,e[10]=h-S*v}else if(t.order==="XZY"){let h=a*l,x=a*c,p=o*l,S=o*c;e[0]=l*f,e[4]=-v,e[8]=c*f,e[1]=h*v+S,e[5]=a*f,e[9]=x*v-p,e[2]=p*v-x,e[6]=o*f,e[10]=S*v+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qd,t,Yd)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ki.crossVectors(n,Un),ki.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ki.crossVectors(n,Un)),ki.normalize(),wa.crossVectors(Un,ki),s[0]=ki.x,s[4]=wa.x,s[8]=Un.x,s[1]=ki.y,s[5]=wa.y,s[9]=Un.y,s[2]=ki.z,s[6]=wa.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],v=n[5],h=n[9],x=n[13],p=n[2],S=n[6],m=n[10],g=n[14],u=n[3],P=n[7],E=n[11],A=n[15],w=s[0],d=s[4],b=s[8],D=s[12],I=s[1],q=s[5],$=s[9],k=s[13],Q=s[2],rt=s[6],ht=s[10],j=s[14],ft=s[3],ot=s[7],st=s[11],et=s[15];return r[0]=a*w+o*I+l*Q+c*ft,r[4]=a*d+o*q+l*rt+c*ot,r[8]=a*b+o*$+l*ht+c*st,r[12]=a*D+o*k+l*j+c*et,r[1]=f*w+v*I+h*Q+x*ft,r[5]=f*d+v*q+h*rt+x*ot,r[9]=f*b+v*$+h*ht+x*st,r[13]=f*D+v*k+h*j+x*et,r[2]=p*w+S*I+m*Q+g*ft,r[6]=p*d+S*q+m*rt+g*ot,r[10]=p*b+S*$+m*ht+g*st,r[14]=p*D+S*k+m*j+g*et,r[3]=u*w+P*I+E*Q+A*ft,r[7]=u*d+P*q+E*rt+A*ot,r[11]=u*b+P*$+E*ht+A*st,r[15]=u*D+P*k+E*j+A*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],v=t[6],h=t[10],x=t[14],p=t[3],S=t[7],m=t[11],g=t[15],u=l*x-c*h,P=o*x-c*v,E=o*h-l*v,A=a*x-c*f,w=a*h-l*f,d=a*v-o*f;return e*(S*u-m*P+g*E)-n*(p*u-m*A+g*w)+s*(p*P-S*A+g*d)-r*(p*E-S*w+m*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],v=t[9],h=t[10],x=t[11],p=t[12],S=t[13],m=t[14],g=t[15],u=e*o-n*a,P=e*l-s*a,E=e*c-r*a,A=n*l-s*o,w=n*c-r*o,d=s*c-r*l,b=f*S-v*p,D=f*m-h*p,I=f*g-x*p,q=v*m-h*S,$=v*g-x*S,k=h*g-x*m,Q=u*k-P*$+E*q+A*I-w*D+d*b;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let rt=1/Q;return t[0]=(o*k-l*$+c*q)*rt,t[1]=(s*$-n*k-r*q)*rt,t[2]=(S*d-m*w+g*A)*rt,t[3]=(h*w-v*d-x*A)*rt,t[4]=(l*I-a*k-c*D)*rt,t[5]=(e*k-s*I+r*D)*rt,t[6]=(m*E-p*d-g*P)*rt,t[7]=(f*d-h*E+x*P)*rt,t[8]=(a*$-o*I+c*b)*rt,t[9]=(n*I-e*$-r*b)*rt,t[10]=(p*w-S*E+g*u)*rt,t[11]=(v*E-f*w-x*u)*rt,t[12]=(o*D-a*q-l*b)*rt,t[13]=(e*q-n*D+s*b)*rt,t[14]=(S*P-p*A-m*u)*rt,t[15]=(f*A-v*P+h*u)*rt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,v=o+o,h=r*c,x=r*f,p=r*v,S=a*f,m=a*v,g=o*v,u=l*c,P=l*f,E=l*v,A=n.x,w=n.y,d=n.z;return s[0]=(1-(S+g))*A,s[1]=(x+E)*A,s[2]=(p-P)*A,s[3]=0,s[4]=(x-E)*w,s[5]=(1-(h+g))*w,s[6]=(m+u)*w,s[7]=0,s[8]=(p+P)*d,s[9]=(m-u)*d,s[10]=(1-(h+S))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,f=1/o,v=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=f,Kn.elements[5]*=f,Kn.elements[6]*=f,Kn.elements[8]*=v,Kn.elements[9]*=v,Kn.elements[10]*=v,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,f=2*r/(e-t),v=2*r/(n-s),h=(e+t)/(e-t),x=(n+s)/(n-s),p,S;if(l)p=r/(a-r),S=a*r/(a-r);else if(o===Hn)p=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Vs)p=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=v,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,f=2/(e-t),v=2/(n-s),h=-(e+t)/(e-t),x=-(n+s)/(n-s),p,S;if(l)p=1/(a-r),S=a/(a-r);else if(o===Hn)p=-2/(a-r),S=-(a+r)/(a-r);else if(o===Vs)p=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=v,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Lo.prototype.isMatrix4=!0;var ae=Lo,Ms=new Z,Kn=new ae,qd=new Z(0,0,0),Yd=new Z(1,1,1),ki=new Z,wa=new Z,Un=new Z,Rh=new ae,Ih=new Je,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],v=s[2],h=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$d=0,Ph=new Z,Ss=new Je,Ei=new ae,Ta=new Z,yr=new Z,Zd=new Z,Jd=new Je,Lh=new Z(1,0,0),Dh=new Z(0,1,0),Fh=new Z(0,0,1),Nh={type:"added"},Kd={type:"removed"},bs={type:"childadded",child:null},Xl={type:"childremoved",child:null},ql=!0,Yl=!0,In=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new ln,n=new Je,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ie}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Yl,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ta.copy(t):Ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(yr,Ta,this.up):Ei.lookAt(Ta,yr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),bs.child=t,this.dispatchEvent(bs),bs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kd),Xl.child=t,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let v=l[c];r(t.shapes,v)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),v=a(t.shapes),h=a(t.skeletons),x=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),h.length>0&&(n.skeletons=h),x.length>0&&(n.animations=x),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl=t}};In.DEFAULT_UP=new Z(0,1,0);var an=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),g=this._getHandJoint(c,S);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],v=c.joints["thumb-tip"],h=f.position.distanceTo(v.position),x=.02,p=.005;c.inputState.pinching&&h>x+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=x-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function $l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Vd(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$l(a,r,t+1/3),this.g=$l(a,r,t),this.b=$l(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return me.workingToColorSpace(vn.copy(this),t),Math.round(ge(vn.r*255,0,255))*65536+Math.round(ge(vn.g*255,0,255))*256+Math.round(ge(vn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let v=a-o;switch(c=f<=.5?v/(a+o):v/(2-a-o),a){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=hn){me.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Qi),jn.s===0&&(jn.h=Qi.h),Qi.s===0&&(Qi.h=jn.h);let n=kl(jn.h,Qi.h,e),s=kl(jn.s,Qi.s,e),r=kl(jn.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ft;Ft.NAMES=Hu;var rs=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new Z,Ci=new Z,Zl=new Z,Ri=new Z,ws=new Z,Ts=new Z,Uh=new Z,Jl=new Z,Kl=new Z,jl=new Z,Ql=new Pe,tc=new Pe,ec=new Pe,$s=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),Ci.subVectors(n,e),Zl.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Ci),l=Qn.dot(Zl),c=Ci.dot(Ci),f=Ci.dot(Zl),v=a*c-o*o;if(v===0)return r.set(0,0,0),null;let h=1/v,x=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-x-p,p,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ql.setScalar(0),tc.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(t,e),tc.fromBufferAttribute(t,n),ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ql,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(ec,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),Ci.subVectors(t,e),Qn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Qn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Ts.subVectors(r,n),Jl.subVectors(t,n);let l=ws.dot(Jl),c=Ts.dot(Jl);if(l<=0&&c<=0)return e.copy(n);Kl.subVectors(t,s);let f=ws.dot(Kl),v=Ts.dot(Kl);if(f>=0&&v<=f)return e.copy(s);let h=l*v-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(ws,a);jl.subVectors(t,r);let x=ws.dot(jl),p=Ts.dot(jl);if(p>=0&&x<=p)return e.copy(r);let S=x*c-l*p;if(S<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ts,o);let m=f*p-x*v;if(m<=0&&v-f>=0&&x-p>=0)return Uh.subVectors(r,s),o=(v-f)/(v-f+(x-p)),e.copy(s).addScaledVector(Uh,o);let g=1/(m+S+h);return a=S*g,o=h*g,e.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Mr),Ea.subVectors(this.max,Mr),As.subVectors(t.a,Mr),Es.subVectors(t.b,Mr),Cs.subVectors(t.c,Mr),!nc(Qd,As,Es,Cs,Ea)))return!1;Gi.subVectors(Es,As),Vi.subVectors(Cs,Es),ts.subVectors(As,Cs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ts.z,ts.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ts.z,0,-ts.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ts.y,ts.x,0];return nc(e,As,Es,Cs,Ea)?(Ca.crossVectors(Gi,Vi),e=[Ca.x,Ca.y,Ca.z],nc(e,As,Es,Cs,Ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ti=new Z,Aa=new fi,As=new Z,Es=new Z,Cs=new Z,Gi=new Z,Vi=new Z,ts=new Z,Mr=new Z,Ea=new Z,Ca=new Z,es=new Z,Qd=[1,0,0,0,1,0,0,0,1];function nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),f=n.dot(es);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ze=new Z,Ra=new Ht,tf=0,un=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?vl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.array)}};var Zs=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var en=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},ef=new fi,Sr=new Z,ic=new Z,pi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ef.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(ic)),this.expandByPoint(Sr.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nf=0,Vn=new ae,sc=new In,Rs=new Z,On=new fi,br=new fi,oi=new Z,Ia=new Z,Pa=new Z,Bn=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?Js:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Ia.addVectors(this.boundingBox.min,On.min),Pa.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(Pa)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];br.setFromBufferAttribute(o),this.morphTargetsRelative?(Ia.addVectors(On.min,br.min),Pa.addVectors(On.max,br.max),On.expandByPoint(Ia),On.expandByPoint(Pa)):(On.expandByPoint(br.min),On.expandByPoint(br.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)oi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)oi.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),oi.add(Rs)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new Z,l[D]=new Z;let f=new Z,v=new Z,h=new Z,x=new Ht,p=new Ht,S=new Ht,m=new Z,g=new Z;function u(D,I,q){c[D]=c[I]=c[q]=1,f.fromBufferAttribute(n,D),v.fromBufferAttribute(n,I),h.fromBufferAttribute(n,q),x.fromBufferAttribute(r,D),p.fromBufferAttribute(r,I),S.fromBufferAttribute(r,q),v.sub(f),h.sub(f),p.sub(x),S.sub(x);let $=1/(p.x*S.y-S.x*p.y);isFinite($)&&(m.copy(v).multiplyScalar(S.y).addScaledVector(h,-p.y).multiplyScalar($),g.copy(h).multiplyScalar(p.x).addScaledVector(v,-S.x).multiplyScalar($),o[D].add(m),o[I].add(m),o[q].add(m),l[D].add(g),l[I].add(g),l[q].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let D=0,I=P.length;D<I;++D){let q=P[D],$=q.start,k=q.count;for(let Q=$,rt=Math.min(t.count,$+k);Q<rt;Q+=3)u(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let E=new Z,A=new Z,w=new Z,d=new Z;function b(D){w.fromBufferAttribute(s,D),d.copy(w);let I=o[D];E.copy(I),E.sub(w.multiplyScalar(w.dot(I))).normalize(),E.lengthSq()===0&&(Math.abs(d.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(d,E).normalize()),A.crossVectors(d,I);let $=A.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,$)}for(let D=0,I=n.count;D<I;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,x=n.count;h<x;h++)n.setXYZ(h,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,f=new Z,v=new Z;if(t)for(let h=0,x=t.count;h<x;h+=3){let p=t.getX(h+0),S=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),f.subVectors(a,r),v.subVectors(s,r),f.cross(v),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,x=e.count;h<x;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),v.subVectors(s,r),f.cross(v),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,v=o.normalized,h=new c.constructor(l.length*f),x=0,p=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?x=l[S]*o.data.stride+o.offset:x=l[S]*f;for(let g=0;g<f;g++)h[p++]=c[x++]}return new un(h,f,v)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,v=c.length;f<v;f++){let h=c[f],x=t(h,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let v=0,h=c.length;v<h;v++){let x=c[v];f.push(x.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],v=r[c];for(let h=0,x=v.length;h<x;h++)f.push(v[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let v=a[c];this.addGroup(v.start,v.count,v.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Oh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Oh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Oh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new Z,Ks=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?vl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Lr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Lr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.data.array)}},rc=new Z,sf=new Z,rf=new ie,ei=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=rc.subVectors(n,e).cross(sf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rf.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},af=0,mi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=us(),this.name="",this.type="Material",this.blending=rr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},js=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Is,wr=new Z,Ps=new Z,Ls=new Z,Ds=new Ht,Tr=new Ht,Wu=new ae,La=new Z,Ar=new Z,Da=new Z,Bh=new Ht,ac=new Ht,zh=new Ht,Fr=class extends In{constructor(t=new js){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new Bn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dr(e,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new Ks(n,3,0,!1)),Is.setAttribute("uv",new Ks(n,2,3,!1))}this.geometry=Is,this.material=t,this.center=new Ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),Wu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Fa(La.set(-.5,-.5,0),Ls,a,Ps,s,r),Fa(Ar.set(.5,-.5,0),Ls,a,Ps,s,r),Fa(Da.set(.5,.5,0),Ls,a,Ps,s,r),Bh.set(0,0),ac.set(1,0),zh.set(1,1);let o=t.ray.intersectTriangle(La,Ar,Da,!1,wr);if(o===null&&(Fa(Ar.set(-.5,.5,0),Ls,a,Ps,s,r),ac.set(0,1),o=t.ray.intersectTriangle(La,Da,Ar,!1,wr),o===null))return;let l=t.ray.origin.distanceTo(wr);l<t.near||l>t.far||e.push({distance:l,point:wr.clone(),uv:$s.getInterpolation(wr,La,Ar,Da,Bh,ac,zh,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Fa(i,t,e,n,s,r){Ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Tr.x=r*Ds.x-s*Ds.y,Tr.y=s*Ds.x+r*Ds.y):Tr.copy(Ds),i.copy(t),i.x+=Tr.x,i.y+=Tr.y,i.applyMatrix4(Wu)}var Pi=new Z,oc=new Z,Na=new Z,Ua=new Z,Nr=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Na),o=Ua.dot(this.direction),l=-Ua.dot(Na),c=Ua.lengthSq(),f=Math.abs(1-a*a),v,h,x,p;if(f>0)if(v=a*l-o,h=a*o-l,p=r*f,v>=0)if(h>=-p)if(h<=p){let S=1/f;v*=S,h*=S,x=v*(v+a*h+2*o)+h*(a*v+h+2*l)+c}else h=r,v=Math.max(0,-(a*h+o)),x=-v*v+h*(h+2*l)+c;else h=-r,v=Math.max(0,-(a*h+o)),x=-v*v+h*(h+2*l)+c;else h<=-p?(v=Math.max(0,-(-a*r+o)),h=v>0?-r:Math.min(Math.max(-r,-l),r),x=-v*v+h*(h+2*l)+c):h<=p?(v=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(v=Math.max(0,-(a*r+o)),h=v>0?r:Math.min(Math.max(-r,-l),r),x=-v*v+h*(h+2*l)+c);else h=a>0?-r:r,v=Math.max(0,-(a*h+o)),x=-v*v+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(oc).addScaledVector(Na,h),x}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,v=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(t.min.z-h.z)*v,l=(t.max.z-h.z)*v):(o=(t.max.z-h.z)*v,l=(t.min.z-h.z)*v),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,v=t.x-a.x,h=t.y-a.y,x=t.z-a.z,p=e.x-a.x,S=e.y-a.y,m=e.z-a.z,g=n.x-a.x,u=n.y-a.y,P=n.z-a.z,E=Math.abs(l),A=Math.abs(c),w=Math.abs(f),d,b,D,I,q,$,k,Q,rt,ht,j,ft;if(E>=A&&E>=w?(D=l,$=v,rt=p,ft=g,l>=0?(d=c,b=f,I=h,q=x,k=S,Q=m,ht=u,j=P):(d=f,b=c,I=x,q=h,k=m,Q=S,ht=P,j=u)):A>=w?(D=c,$=h,rt=S,ft=u,c>=0?(d=f,b=l,I=x,q=v,k=m,Q=p,ht=P,j=g):(d=l,b=f,I=v,q=x,k=p,Q=m,ht=g,j=P)):(D=f,$=x,rt=m,ft=P,f>=0?(d=l,b=c,I=v,q=h,k=p,Q=S,ht=g,j=u):(d=c,b=l,I=h,q=v,k=S,Q=p,ht=u,j=g)),D===0)return null;let ot=d/D,st=b/D,et=1/D,At=I-ot*$,Kt=q-st*$,ut=k-ot*rt,wt=Q-st*rt,Ct=ht-ot*ft,Wt=j-st*ft,pt=Ct*wt-Wt*ut,Xt=At*Wt-Kt*Ct,ce=ut*Kt-wt*At;if(s){if(pt<0||Xt<0||ce<0)return null}else if((pt<0||Xt<0||ce<0)&&(pt>0||Xt>0||ce>0))return null;let Ot=pt+Xt+ce;if(Ot===0)return null;let jt=et*(pt*$+Xt*rt+ce*ft);return(Ot>0?jt<0:jt>0)?null:this.at(jt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kh=new ae,ns=new Nr,Oa=new pi,Gh=new Z,Ba=new Z,za=new Z,ka=new Z,Vh=new Z,Hh=new Z,Wh=new Z,Ga=new Ht,Va=new Ht,Ha=new Ht,lc=new Pe,Wa=new Pe,Xh=new Z,Xa=new Z,Te=class extends In{constructor(t=new Bn,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Wa.setScalar(0);for(let c=0,f=a.length;c<f;c++){let v=l[c];v!==0&&(lc.fromBufferAttribute(a[c],e),o?Wa.addScaledVector(lc,v):Wa.addScaledVector(lc.sub(n),v))}n.add(Wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Oa.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Oa,Gh)===null||ns.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(kh.copy(r).invert(),ns.copy(t.ray).applyMatrix4(kh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,v=r.attributes.normal,h=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,S=h.length;p<S;p++){let m=h[p],g=a[m.materialIndex],u=Math.max(m.start,x.start),P=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let E=u,A=P;E<A;E+=3){let w=o.getX(E),d=o.getX(E+1),b=o.getX(E+2);s=qa(this,g,t,n,c,f,v,w,d,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let m=p,g=S;m<g;m+=3){let u=o.getX(m),P=o.getX(m+1),E=o.getX(m+2);s=qa(this,a,t,n,c,f,v,u,P,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,S=h.length;p<S;p++){let m=h[p],g=a[m.materialIndex],u=Math.max(m.start,x.start),P=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let E=u,A=P;E<A;E+=3){let w=E,d=E+1,b=E+2;s=qa(this,g,t,n,c,f,v,w,d,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,x.start),S=Math.min(l.count,x.start+x.count);for(let m=p,g=S;m<g;m+=3){let u=m,P=m+1,E=m+2;s=qa(this,a,t,n,c,f,v,u,P,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function of(i,t,e,n,s,r,a,o){let l;if(t.side===Pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$i,o),l===null)return null;Xa.copy(o),Xa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xa);return c<e.near||c>e.far?null:{distance:c,point:Xa.clone(),object:i}}function qa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ba),i.getVertexAttribute("position",l,za),i.getVertexAttribute("position",c,ka);let f=of(i,t,e,n,Ba,za,ka,Xh);if(f){let v=new Z;$s.getBarycoord(Xh,Ba,za,ka,v),s&&(i.getVertexAttribute("uv",o,Ga),i.getVertexAttribute("uv",l,Va),i.getVertexAttribute("uv",c,Ha),f.uv=new Ht().addScaledVector(Ga,v.x).addScaledVector(Va,v.y).addScaledVector(Ha,v.z)),r&&(i.getVertexAttribute("uv1",o,Ga),i.getVertexAttribute("uv1",l,Va),i.getVertexAttribute("uv1",c,Ha),f.uv1=new Ht().addScaledVector(Ga,v.x).addScaledVector(Va,v.y).addScaledVector(Ha,v.z)),a&&(i.getVertexAttribute("normal",o,Vh),i.getVertexAttribute("normal",l,Hh),i.getVertexAttribute("normal",c,Wh),f.normal=new Z().addScaledVector(Vh,v.x).addScaledVector(Hh,v.y).addScaledVector(Wh,v.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new Z,materialIndex:0};$s.getNormal(Ba,za,ka,h.normal),f.face=h,f.barycoord=v}return f}var Ur=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,f=be,v,h){super(null,a,o,l,c,f,s,r,v,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ae,qh=new ae,Ya=[],Yh=new fi,lf=new ae,Er=new Te,Cr=new pi,Xn=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Yh.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Cr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),qh.multiplyMatrices(n,Fs),Er.matrixWorld=qh,Er.raycast(t,Ya);for(let a=0,o=Ya.length;a<o;a++){let l=Ya[a];l.instanceId=r,l.object=this,e.push(l)}Ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Bo,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new pi,cf=new Ht(.5,.5),$a=new Z,Wi=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],v=r[5],h=r[6],x=r[7],p=r[8],S=r[9],m=r[10],g=r[11],u=r[12],P=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,x-f,g-p,A-u).normalize(),s[1].setComponents(c+a,x+f,g+p,A+u).normalize(),s[2].setComponents(c+o,x+v,g+S,A+P).normalize(),s[3].setComponents(c-o,x-v,g-S,A-P).normalize(),n)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,x-h,g-m,A-E).normalize();else if(s[4].setComponents(c-l,x-h,g-m,A-E).normalize(),e===Hn)s[5].setComponents(c+l,x+h,g+m,A+E).normalize();else if(e===Vs)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=cf.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$h=new ae,go=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Or=class extends Mn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Di=class extends Mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ii=class extends Mn{constructor(t,e,n=si,s,r,a,o=be,l=be,c,f=ui,v=1){if(f!==ui&&f!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:v};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends ii{constructor(t,e=si,n=Fi,s,r,a=be,o=be,l,c=ui){let f={width:t,height:t,depth:1},v=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oe=class i extends Bn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],v=[],h=0,x=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(v,2));function p(S,m,g,u,P,E,A,w,d,b,D){let I=E/d,q=A/b,$=E/2,k=A/2,Q=w/2,rt=d+1,ht=b+1,j=0,ft=0,ot=new Z;for(let st=0;st<ht;st++){let et=st*q-k;for(let At=0;At<rt;At++){let Kt=At*I-$;ot[S]=Kt*u,ot[m]=et*P,ot[g]=Q,c.push(ot.x,ot.y,ot.z),ot[S]=0,ot[m]=0,ot[g]=w>0?1:-1,f.push(ot.x,ot.y,ot.z),v.push(At/d),v.push(1-st/b),j+=1}}for(let st=0;st<b;st++)for(let et=0;et<d;et++){let At=h+et+rt*st,Kt=h+et+rt*(st+1),ut=h+(et+1)+rt*(st+1),wt=h+(et+1)+rt*st;l.push(At,Kt,wt),l.push(Kt,ut,wt),ft+=6}o.addGroup(x,ft,D),x+=ft,h+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qs=class i extends Bn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],v=[],h=[],x=[],p=0,S=[],m=n/2,g=0;u(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new en(v,3)),this.setAttribute("normal",new en(h,3)),this.setAttribute("uv",new en(x,2));function u(){let E=new Z,A=new Z,w=0,d=(e-t)/n;for(let b=0;b<=r;b++){let D=[],I=b/r,q=I*(e-t)+t;for(let $=0;$<=s;$++){let k=$/s,Q=k*l+o,rt=Math.sin(Q),ht=Math.cos(Q);A.x=q*rt,A.y=-I*n+m,A.z=q*ht,v.push(A.x,A.y,A.z),E.set(rt,d,ht).normalize(),h.push(E.x,E.y,E.z),x.push(k,1-I),D.push(p++)}S.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let I=S[D][b],q=S[D+1][b],$=S[D+1][b+1],k=S[D][b+1];(t>0||D!==0)&&(f.push(I,q,k),w+=3),(e>0||D!==r-1)&&(f.push(q,$,k),w+=3)}c.addGroup(g,w,0),g+=w}function P(E){let A=p,w=new Ht,d=new Z,b=0,D=E===!0?t:e,I=E===!0?1:-1;for(let $=1;$<=s;$++)v.push(0,m*I,0),h.push(0,I,0),x.push(.5,.5),p++;let q=p;for(let $=0;$<=s;$++){let Q=$/s*l+o,rt=Math.cos(Q),ht=Math.sin(Q);d.x=D*ht,d.y=m*I,d.z=D*rt,v.push(d.x,d.y,d.z),h.push(0,I,0),w.x=rt*.5+.5,w.y=ht*.5*I+.5,x.push(w.x,w.y),p++}for(let $=0;$<s;$++){let k=A+$,Q=q+$;E===!0?f.push(Q,Q+1,k):f.push(Q+1,Q,k),b+=3}c.addGroup(g,b,E===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xo=class i extends Bn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new en(r,3)),this.setAttribute("normal",new en(r.slice(),3)),this.setAttribute("uv",new en(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(u){let P=new Z,E=new Z,A=new Z;for(let w=0;w<e.length;w+=3)x(e[w+0],P),x(e[w+1],E),x(e[w+2],A),l(P,E,A,u)}function l(u,P,E,A){let w=A+1,d=[];for(let b=0;b<=w;b++){d[b]=[];let D=u.clone().lerp(E,b/w),I=P.clone().lerp(E,b/w),q=w-b;for(let $=0;$<=q;$++)$===0&&b===w?d[b][$]=D:d[b][$]=D.clone().lerp(I,$/q)}for(let b=0;b<w;b++)for(let D=0;D<2*(w-b)-1;D++){let I=Math.floor(D/2);D%2===0?(h(d[b][I+1]),h(d[b+1][I]),h(d[b][I])):(h(d[b][I+1]),h(d[b+1][I+1]),h(d[b+1][I]))}}function c(u){let P=new Z;for(let E=0;E<r.length;E+=3)P.x=r[E+0],P.y=r[E+1],P.z=r[E+2],P.normalize().multiplyScalar(u),r[E+0]=P.x,r[E+1]=P.y,r[E+2]=P.z}function f(){let u=new Z;for(let P=0;P<r.length;P+=3){u.x=r[P+0],u.y=r[P+1],u.z=r[P+2];let E=m(u)/2/Math.PI+.5,A=g(u)/Math.PI+.5;a.push(E,1-A)}p(),v()}function v(){for(let u=0;u<a.length;u+=6){let P=a[u+0],E=a[u+2],A=a[u+4],w=Math.max(P,E,A),d=Math.min(P,E,A);w>.9&&d<.1&&(P<.2&&(a[u+0]+=1),E<.2&&(a[u+2]+=1),A<.2&&(a[u+4]+=1))}}function h(u){r.push(u.x,u.y,u.z)}function x(u,P){let E=u*3;P.x=t[E+0],P.y=t[E+1],P.z=t[E+2]}function p(){let u=new Z,P=new Z,E=new Z,A=new Z,w=new Ht,d=new Ht,b=new Ht;for(let D=0,I=0;D<r.length;D+=9,I+=6){u.set(r[D+0],r[D+1],r[D+2]),P.set(r[D+3],r[D+4],r[D+5]),E.set(r[D+6],r[D+7],r[D+8]),w.set(a[I+0],a[I+1]),d.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),A.copy(u).add(P).add(E).divideScalar(3);let q=m(A);S(w,I+0,u,q),S(d,I+2,P,q),S(b,I+4,E,q)}}function S(u,P,E,A){A<0&&u.x===1&&(a[P]=u.x-1),E.x===0&&E.z===0&&(a[P]=A/2/Math.PI+.5)}function m(u){return Math.atan2(u.z,-u.x)}function g(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var kr=class i extends xo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gi=class i extends Bn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,v=t/o,h=e/l,x=[],p=[],S=[],m=[];for(let g=0;g<f;g++){let u=g*h-a;for(let P=0;P<c;P++){let E=P*v-r;p.push(E,-u,0),S.push(0,0,1),m.push(P/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let u=0;u<o;u++){let P=u+c*g,E=u+c*(g+1),A=u+1+c*(g+1),w=u+1+c*g;x.push(P,E,w),x.push(E,A,w)}this.setIndex(x),this.setAttribute("position",new en(p,3)),this.setAttribute("normal",new en(S,3)),this.setAttribute("uv",new en(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Zh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Zh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Zh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Xu={clone:ds,merge:bn},uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uf,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_o=class extends qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tr=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xe=class extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Do,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vo=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yo=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=t,o=2*e-n;break;case fc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,l=2*n-e;break;case fc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,v=this._offsetNext,h=this._weightPrev,x=this._weightNext,p=(n-e)/(s-e),S=p*p,m=S*p,g=-h*m+2*h*S-h*p,u=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*p+1,P=(-1-x)*m+(1.5+x)*S+.5*p,E=x*m-x*S;for(let A=0;A!==o;++A)r[A]=g*a[f+A]+u*a[c+A]+P*a[l+A]+E*a[v+A];return r}},So=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),v=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*v+a[l+h]*f;return r}},bo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wo=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,v=this.outTangents;if(!f||!v){let p=(n-e)/(s-e),S=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*p;return r}let h=o*2,x=t-1;for(let p=0;p!==o;++p){let S=a[c+p],m=a[l+p],g=x*h+p*2,u=v[g],P=v[g+1],E=t*h+p*2,A=f[E],w=f[E+1],d=pf(n,e,u,A,s);r[p]=qu(d,S,P,w,m)}return r}};function qu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ff(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=qu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ff(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Za(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break;case hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Za(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Za(this.settings)&&(Kh(this.settings.inTangents,t),Kh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let v=o*n,h=v-n,x=v+n;for(let p=0;p!==n;++p){let S=e[v+p];if(S!==e[h+p]||S!==e[x+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let v=o*n,h=a*n;for(let x=0;x!==n;++x)e[h+x]=e[v+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Kh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ho;var qi=class extends zn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Rr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};To.prototype.ValueTypeName="color";var Ao=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Ao.prototype.ValueTypeName="number";var Eo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gr=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends zn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Rr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="vector";var eo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(jh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!jh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ro=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,v){return c.push(f,v),this},this.removeHandler=function(f){let v=c.indexOf(f);return v!==-1&&c.splice(v,2),this},this.getHandler=function(f){for(let v=0,h=c.length;v<h;v+=2){let x=c[v],p=c[v+1];if(x.global&&(x.lastIndex=0),x.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new Ro,er=class{constructor(t){this.manager=t!==void 0?t:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,Io=class extends er{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=eo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let v=Us.get(a);v===void 0&&(v=[],Us.set(a,v)),v.push({onLoad:e,onError:s})}return a}let o=Hs("img");function l(){f(),e&&e(this);let v=Us.get(this)||[];for(let h=0;h<v.length;h++){let x=v[h];x.onLoad&&x.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function c(v){f(),s&&s(v),eo.remove(`image:${t}`);let h=Us.get(this)||[];for(let x=0;x<h.length;x++){let p=h[x];p.onError&&p.onError(v)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),eo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Vr=class extends er{constructor(t){super(t)}load(t,e,n,s){let r=new Mn,a=new Io(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},nr=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hr=class extends nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cc=new ae,Qh=new Z,tu=new Z,Wr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qh),tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new Z,Ka=new Je,li=new Z,Xr=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,Ka,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ja,Ka,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new Z,eu=new Ht,nu=new Ht,yn=class extends Xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pc=class extends Wr{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends Xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mc=class extends Wr{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Os=-90,Bs=1,ir=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new yn(Os,Bs,t,e);r.layers=this.layers,this.add(r);let a=new yn(Os,Bs,t,e);a.layers=this.layers,this.add(a);let o=new yn(Os,Bs,t,e);o.layers=this.layers,this.add(o);let l=new yn(Os,Bs,t,e);l.layers=this.layers,this.add(l);let c=new yn(Os,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,v=t.getRenderTarget(),h=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(v,h,x),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Po=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",mf=new RegExp("["+Yc+"]","g"),$c="[^"+Yc+"]",gf="[^"+Yc.replace("\\.","")+"]",xf=/((?:WC+[\/:])*)/.source.replace("WC",$c),_f=/(WCOD+)?/.source.replace("WCOD",gf),vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),Mf=new RegExp("^"+xf+_f+vf+yf+"$"),Sf=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],gc=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mf,"")}static parseTrackName(t){let e=Mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(e.objectIndex)||ja.includes(s)||ja.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=gc;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dx=new Float32Array(1);var iu=new ae,Yr=class{constructor(t,e,n=0,s=1/0){this.ray=new Nr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return iu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(t,e=!0,n=[]){return xc(t,this,n,e),n.sort(su),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)xc(t[s],this,n,e);return n.sort(su),n}};function su(i,t){return i.distance-t.distance}function xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xc(r[a],t,e,!0)}}var th=class th{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};th.prototype.isMatrix2=!0;var _c=th;function Zc(i,t,e,n){let s=bf(n);switch(e){case zc:return i*t;case Bo:return i*t/s.components*s.byteLength;case zo:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case ko:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case Go:return i*t*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Xo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Wo:return Math.max(i,8)*Math.max(t,8)/2;case qo:case Yo:case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case ea:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bf(i){switch(i){case Sn:case Nc:return{byteLength:1,components:1};case ar:case Uc:case kn:return{byteLength:2,components:1};case Uo:case Oo:return{byteLength:2,components:4};case si:case No:case dn:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function md(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rf(i){let t=new WeakMap;function e(l,c){let f=l.array,v=l.usage,h=f.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,f,v),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let v=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,v);else{h.sort(s);let x=0;for(let p=1;p<h.length;p++){let S=h[x],m=h[p];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++x,h[x]=m)}h.length=x+1;for(let p=0,S=h.length;p<S;p++){let m=h[p];i.bufferSubData(f,m.start*v.BYTES_PER_ELEMENT,v,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let v=t.get(l);(!v||v.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mp=`#ifdef USE_ANISOTROPY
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,Ep=`uniform sampler2D dfgLUT;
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
}`,Cp=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform float backgroundBlurriness;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,og=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:If,alphahash_pars_fragment:Pf,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:Ff,alphatest_pars_fragment:Nf,aomap_fragment:Uf,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:kf,beginnormal_vertex:Gf,bsdfs:Vf,iridescence_fragment:Hf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:$f,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:Kf,color_vertex:jf,common:Qf,defaultnormal_vertex:tp,displacementmap_pars_vertex:ep,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:wp,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ap,lights_physical_pars_fragment:Ep,lights_fragment_begin:Cp,lights_fragment_maps:Rp,lights_fragment_end:Ip,lightprobes_pars_fragment:Pp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:Vp,morphcolor_vertex:Hp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:$p,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:Kp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:em,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:am,dithering_fragment:om,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:xm,skinnormal_vertex:_m,specularmap_fragment:vm,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:bm,transmission_pars_fragment:wm,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Em,worldpos_vertex:Cm,background_vert:Rm,background_frag:Im,backgroundCube_vert:Pm,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Fm,depth_vert:Nm,depth_frag:Um,distance_vert:Om,distance_frag:Bm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Gm,linedashed_frag:Vm,meshbasic_vert:Hm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:$m,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:Km,meshphong_frag:jm,meshphysical_vert:Qm,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:ag,sprite_vert:og,sprite_frag:lg},aa=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:ls});r.uniforms.tEquirect.value=e;let a=new Te(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=on),new ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Sl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Te(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bl(i,t,e){return new aa(i,{minFilter:Ni,generateMipmaps:t,type:kn,colorSpace:Ir,depthBuffer:e})}function lr(i,t,e){return new qn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Pn,blending:ls,depthTest:!1,depthWrite:!1})}function $u(i){return lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(i){return lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cg=256,Ju=256,hg=512,ih=class{constructor(t){this._cubeMapGenerator=new Sl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_l(6/r),16),cg),o=Math.min(2*a,Ju),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bl(a,!1,!1),n.texture.minFilter=on);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ug());let h=this._blurMaterial.uniforms;return h.envMap.value=v.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(v.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_l(s),Ju),hg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ug(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},vi={basic:{uniforms:bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:bn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:bn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:bn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:bn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:bn([Pt.points,Pt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:bn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:bn([Pt.common,Pt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:bn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:bn([Pt.sprite,Pt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:bn([Pt.common,Pt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:bn([Pt.lights,Pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};vi.physical={uniforms:bn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var yl={r:0,b:0,g:0},dg=new ae,gd=new ie;gd.set(-1,0,0,0,1,0,0,0,1);function fg(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,f=null,v=0,h=null,x=new WeakMap,p=null;function S(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let d=w.mapping;(d===Fi||d===Zi||d===Zr||d===Jr)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(A):w=t.get(w)}return w}function m(A){let w=A.background,d=x.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},x.set(A,d));let b=A.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==b){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new ih(i)),d.renderTarget=p.fromTexture(w,b,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function g(A){let w=!1,d=S(A);d===null?P(a,o):d&&d.isColor&&(P(d,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(A,w){let d=S(w);d&&d.isCubeTexture?(c===void 0&&(c=new Te(new Oe(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:ds(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=me.getTransfer(d.colorSpace)!==Ee,(f!==d||v!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=d,v=d.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Te(new gi(2,2),new qn({name:"BackgroundMaterial",uniforms:ds(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=me.getTransfer(d.colorSpace)!==Ee,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(f!==d||v!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=d,v=d.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function P(A,w){A.getRGB(yl,qc(i)),e.buffers.color.setClear(yl.r,yl.g,yl.b,w,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,P(a,o)},render:g,addToRenderList:u,dispose:E}}function pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(q,$,k,Q,rt){let ht=!1,j=v(q,Q,k,$);r!==j&&(r=j,c(r.object)),ht=x(q,Q,k,rt),ht&&p(q,Q,k,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,E(q,$,k,Q),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return i.createVertexArray()}function c(q){return i.bindVertexArray(q)}function f(q){return i.deleteVertexArray(q)}function v(q,$,k,Q){let rt=Q.wireframe===!0,ht=n[$.id];ht===void 0&&(ht={},n[$.id]=ht);let j=q.isInstancedMesh===!0?q.id:0,ft=ht[j];ft===void 0&&(ft={},ht[j]=ft);let ot=ft[k.id];ot===void 0&&(ot={},ft[k.id]=ot);let st=ot[rt];return st===void 0&&(st=h(l()),ot[rt]=st),st}function h(q){let $=[],k=[],Q=[];for(let rt=0;rt<e;rt++)$[rt]=0,k[rt]=0,Q[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:k,attributeDivisors:Q,object:q,attributes:{},index:null}}function x(q,$,k,Q){let rt=r.attributes,ht=$.attributes,j=0,ft=k.getAttributes();for(let ot in ft)if(ft[ot].location>=0){let et=rt[ot],At=ht[ot];if(At===void 0&&(ot==="instanceMatrix"&&q.instanceMatrix&&(At=q.instanceMatrix),ot==="instanceColor"&&q.instanceColor&&(At=q.instanceColor)),et===void 0||et.attribute!==At||At&&et.data!==At.data)return!0;j++}return r.attributesNum!==j||r.index!==Q}function p(q,$,k,Q){let rt={},ht=$.attributes,j=0,ft=k.getAttributes();for(let ot in ft)if(ft[ot].location>=0){let et=ht[ot];et===void 0&&(ot==="instanceMatrix"&&q.instanceMatrix&&(et=q.instanceMatrix),ot==="instanceColor"&&q.instanceColor&&(et=q.instanceColor));let At={};At.attribute=et,et&&et.data&&(At.data=et.data),rt[ot]=At,j++}r.attributes=rt,r.attributesNum=j,r.index=Q}function S(){let q=r.newAttributes;for(let $=0,k=q.length;$<k;$++)q[$]=0}function m(q){g(q,0)}function g(q,$){let k=r.newAttributes,Q=r.enabledAttributes,rt=r.attributeDivisors;k[q]=1,Q[q]===0&&(i.enableVertexAttribArray(q),Q[q]=1),rt[q]!==$&&(i.vertexAttribDivisor(q,$),rt[q]=$)}function u(){let q=r.newAttributes,$=r.enabledAttributes;for(let k=0,Q=$.length;k<Q;k++)$[k]!==q[k]&&(i.disableVertexAttribArray(k),$[k]=0)}function P(q,$,k,Q,rt,ht,j){j===!0?i.vertexAttribIPointer(q,$,k,rt,ht):i.vertexAttribPointer(q,$,k,Q,rt,ht)}function E(q,$,k,Q){S();let rt=Q.attributes,ht=k.getAttributes(),j=$.defaultAttributeValues;for(let ft in ht){let ot=ht[ft];if(ot.location>=0){let st=rt[ft];if(st===void 0&&(ft==="instanceMatrix"&&q.instanceMatrix&&(st=q.instanceMatrix),ft==="instanceColor"&&q.instanceColor&&(st=q.instanceColor)),st!==void 0){let et=st.normalized,At=st.itemSize,Kt=t.get(st);if(Kt===void 0)continue;let ut=Kt.buffer,wt=Kt.type,Ct=Kt.bytesPerElement,Wt=wt===i.INT||wt===i.UNSIGNED_INT||st.gpuType===No;if(st.isInterleavedBufferAttribute){let pt=st.data,Xt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=st.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ot=0;Ot<ot.locationSize;Ot++)g(ot.location+Ot,pt.meshPerAttribute);q.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ot=0;Ot<ot.locationSize;Ot++)m(ot.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Ot=0;Ot<ot.locationSize;Ot++)P(ot.location+Ot,At/ot.locationSize,wt,et,Xt*Ct,(ce+At/ot.locationSize*Ot)*Ct,Wt)}else{if(st.isInstancedBufferAttribute){for(let pt=0;pt<ot.locationSize;pt++)g(ot.location+pt,st.meshPerAttribute);q.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<ot.locationSize;pt++)m(ot.location+pt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let pt=0;pt<ot.locationSize;pt++)P(ot.location+pt,At/ot.locationSize,wt,et,At*Ct,At/ot.locationSize*pt*Ct,Wt)}}else if(j!==void 0){let et=j[ft];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(ot.location,et);break;case 3:i.vertexAttrib3fv(ot.location,et);break;case 4:i.vertexAttrib4fv(ot.location,et);break;default:i.vertexAttrib1fv(ot.location,et)}}}}u()}function A(){D();for(let q in n){let $=n[q];for(let k in $){let Q=$[k];for(let rt in Q){let ht=Q[rt];for(let j in ht)f(ht[j].object),delete ht[j];delete Q[rt]}}delete n[q]}}function w(q){if(n[q.id]===void 0)return;let $=n[q.id];for(let k in $){let Q=$[k];for(let rt in Q){let ht=Q[rt];for(let j in ht)f(ht[j].object),delete ht[j];delete Q[rt]}}delete n[q.id]}function d(q){for(let $ in n){let k=n[$];for(let Q in k){let rt=k[Q];if(rt[q.id]===void 0)continue;let ht=rt[q.id];for(let j in ht)f(ht[j].object),delete ht[j];delete rt[q.id]}}}function b(q){for(let $ in n){let k=n[$],Q=q.isInstancedMesh===!0?q.id:0,rt=k[Q];if(rt!==void 0){for(let ht in rt){let j=rt[ht];for(let ft in j)f(j[ft].object),delete j[ft];delete rt[ht]}delete k[Q],Object.keys(k).length===0&&delete n[$]}}}function D(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:m,disableUnusedAttributes:u}}function mg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let x=0;x<f;x++)h+=c[x];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Gn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let b=d===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Sn&&d!==dn&&!b&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:v,maxTextures:x,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:u,maxVaryings:P,maxFragmentUniforms:E,maxSamples:A,samples:w}}function xg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,h){let x=v.length!==0||h||n!==0||s;return s=h,n=v.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,h){e=f(v,h,0)},this.setState=function(v,h,x){let p=v.clippingPlanes,S=v.clipIntersection,m=v.clipShadows,g=i.get(v);if(!s||p===null||p.length===0||r&&!m)r?f(null):c();else{let u=r?0:n,P=u*4,E=g.clippingState||null;l.value=E,E=f(p,h,P,x);for(let A=0;A!==P;++A)E[A]=e[A];g.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=u}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(v,h,x,p){let S=v!==null?v.length:0,m=null;if(S!==0){if(m=l.value,p!==!0||m===null){let g=x+S*4,u=h.matrixWorldInverse;o.getNormalMatrix(u),(m===null||m.length<g)&&(m=new Float32Array(g));for(let P=0,E=x;P!==S;++P,E+=4)a.copy(v[P]).applyMatrix4(u,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var Ku=256,_g=3,vg=20,xd=256,_d=16,yg=3,Mg=new Z,Sg=new Ft,wl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,h=l.autoClearColor,x=l.autoClearDepth,p=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Sg));let m=new ir(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=v,l.autoClearColor=h,l.autoClearDepth=x,l.autoClearStencil=p,t.background=S,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ku,_l(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===Zi?this._setSize(t.image.length===0?Ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bl(t,!1,!1),n=Math.log2(t)-_g;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=wg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_d);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function bg(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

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
	`)}function wg(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`)}function Tg(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vg}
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
	`)}function Ag(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,x=!1){return h==null?null:x?a(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===Zr||x===Jr)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let S=new aa(p.height);return S.fromEquirectangularTexture(i,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,p=x===Zr||x===Jr,S=x===Fi||x===Zi;if(p||S){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new wl(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let u=h.image;return p&&u&&u.height>0||S&&u&&l(u)?(n===null&&(n=new wl(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,x){return x===Zr?h.mapping=Fi:x===Jr&&(h.mapping=Zi),h}function l(h){let x=0,p=6;for(let S=0;S<p;S++)h[S]!==void 0&&x++;return x===p}function c(h){let x=h.target;x.removeEventListener("dispose",c);let p=t.get(x);p!==void 0&&(t.delete(x),p.dispose())}function f(h){let x=h.target;x.removeEventListener("dispose",f);let p=e.get(x);p!==void 0&&(e.delete(x),p.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function Eg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function Cg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let S=r.get(p);S&&(t.remove(S),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function f(p){let S=p.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function v(p){let S=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let u=S!==null?S.count:m.count-1,P=m.count>=65535?Js:Zs,E=new P(Math.ceil(u/3)*6,1),A=E.array;if(S!==null){let d=S.array;g=S.version;for(let b=0,D=0;b<u;b+=3){let I=d[b+0],q=d[b+1],$=d[b+2];A[D++]=I,A[D++]=q,A[D++]=q,A[D++]=$,A[D++]=$,A[D++]=I}}else{g=m.version;for(let d=0,b=0;d<u;d+=3){let D=d+0,I=d+1,q=d+2;A[b++]=D,A[b++]=I,A[b++]=I,A[b++]=q,A[b++]=q,A[b++]=D}}E.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,E)}function h(p){let S=r.get(p);if(S){let m=p.index;m!==null&&S.version<m.version&&v(p)}else v(p);return r.get(p)}function x(){for(let p in s){let S=s[p].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:h,dispose:x}}function Rg(i,t,e){let n;function s(v){n=v}let r,a;function o(v){r=v.type,a=v.bytesPerElement}function l(v,h){i.drawElements(n,h,r,v*a),e.update(h,n,1)}function c(v,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,v*a,x),e.update(h,n,x))}function f(v,h,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,v,0,x);let S=0;for(let m=0;m<x;m++)S+=h[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==v){let D=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let x=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],P=0;x===!0&&(P=1),p===!0&&(P=2),S===!0&&(P=3);let E=o.attributes.position.count*P,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let w=new Float32Array(E*A*4*v),d=new ss(w,E,A,v);d.type=dn,d.needsUpdate=!0;let b=P*4;for(let I=0;I<v;I++){let q=m[I],$=g[I],k=u[I],Q=E*A*4*I;for(let rt=0;rt<q.count;rt++){let ht=rt*b;x===!0&&(s.fromBufferAttribute(q,rt),w[Q+ht+0]=s.x,w[Q+ht+1]=s.y,w[Q+ht+2]=s.z,w[Q+ht+3]=0),p===!0&&(s.fromBufferAttribute($,rt),w[Q+ht+4]=s.x,w[Q+ht+5]=s.y,w[Q+ht+6]=s.z,w[Q+ht+7]=0),S===!0&&(s.fromBufferAttribute(k,rt),w[Q+ht+8]=s.x,w[Q+ht+9]=s.y,w[Q+ht+10]=s.z,w[Q+ht+11]=k.itemSize===4?s.w:1)}}h={count:v,texture:d,size:new Ht(E,A)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let S=0;S<c.length;S++)x+=c[S];let p=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Lg(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,v=c.geometry,h=t.get(c,v);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Dg={[Ac]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Cc]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function Fg(i,t,e,n,s,r){let a=new Rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Bn;f.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new en([0,2,0,0,2,0],2));let v=new _o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Te(f,v),x=new os(-1,1,1,-1,0,1),p=null,S=null,m=!1,g,u=null,P=[],E=!1,A=performance.now();this.setSize=function(w,d){a.setSize(w,d),o!==null&&o.setSize(w,d),l!==null&&l.setSize(w,d);for(let b=0;b<P.length;b++){let D=P[b];D.setSize&&D.setSize(w,d)}},this.setEffects=function(w){P=w,E=P.length>0&&P[0].isRenderPass===!0;let d=a.width,b=a.height;P.length>0&&o===null&&(o=new Rn(d,b,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(d,b,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&P.some(I=>I.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ii(d,b),r===!0&&(c.format=xi,c.type=hs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let I=0;I<P.length;I++){let q=P[I];q.setSize&&q.setSize(d,b),D&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(w,d){if(m||w.toneMapping===$n&&P.length===0)return!1;if(u=d,d!==null){let b=d.width,D=d.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return E===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=$n,!0},this.hasRenderPass=function(){return E},this.end=function(w){w.toneMapping=g,m=!0;let d=performance.now(),b=(d-A)/1e3;A=d;let D=a,I=o;for(let q=0;q<P.length;q++){let $=P[q];$.enabled!==!1&&($.render(w,I,D,b),$.needsSwap!==!1&&(D=I,I=I===o?l:o))}if(p!==w.outputColorSpace||S!==w.toneMapping){p=w.outputColorSpace,S=w.toneMapping,v.defines={},me.getTransfer(p)===Ee&&(v.defines.SRGB_TRANSFER="");let q=Dg[S];q&&(v.defines[q]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(u),w.render(h,x),u=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),v.dispose()}}var vd=new Mn,yd=new ii(1,1),Md=new Br(1),Sd=new ss,bd=new mo,wd=new Or,ju=[],Qu=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ju[s];if(r===void 0&&(r=new Float32Array(s),ju[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Qu[t];e===void 0&&(e=new Int32Array(t),Qu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),sn(e,n)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),sn(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),sn(e,n)}}function Vg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function El(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function Jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=El(yd):r=vd,e.setTexture2D(t||r,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=El(Md):r=wd,e.setTextureCube(t||r,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function t0(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Og;case 35666:return Bg;case 35674:return zg;case 35675:return kg;case 35676:return Gg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return $g;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Qg}}function e0(i,t){i.uniform1fv(this.addr,t)}function n0(i,t){let e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function i0(i,t){let e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function s0(i,t){let e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function r0(i,t){let e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a0(i,t){let e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function o0(i,t){let e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l0(i,t){i.uniform1iv(this.addr,t)}function c0(i,t){i.uniform2iv(this.addr,t)}function h0(i,t){i.uniform3iv(this.addr,t)}function u0(i,t){i.uniform4iv(this.addr,t)}function d0(i,t){i.uniform1uiv(this.addr,t)}function f0(i,t){i.uniform2uiv(this.addr,t)}function p0(i,t){i.uniform3uiv(this.addr,t)}function m0(i,t){i.uniform4uiv(this.addr,t)}function g0(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=El(yd):a=vd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function x0(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bd,r[a])}function _0(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=El(Md):a=wd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function v0(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sd,r[a])}function y0(i){switch(i){case 5126:return e0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return v0}}var sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t0(e.type)}},rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y0(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function id(i,t){i.seq.push(t),i.map[t.id]=t}function M0(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){id(e,c===void 0?new sh(o,i,t):new rh(o,i,t));break}else{let v=e.map[o];v===void 0&&(v=new ah(o),id(e,v)),e=v}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);M0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S0=37297,b0=0;function w0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rd=new ie;function T0(i){me._getMatrix(rd,me.workingColorSpace,i);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+w0(i.getShaderSource(t),o)}else return r}function A0(i,t){let e=T0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E0={[Ac]:"Linear",[Ec]:"Reinhard",[Cc]:"Cineon",[Rc]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function C0(i,t){let e=E0[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new Z;function R0(){me.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function P0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ra(i){return i!==""}function od(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D0=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(D0,F0)}function F0(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return oh(e)}var N0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(N0,U0)}function U0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var O0={[$r]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function B0(i){return O0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z0={[Zi]:"ENVMAP_MODE_REFRACTION"};function k0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G0={[Do]:"ENVMAP_BLENDING_MULTIPLY",[Au]:"ENVMAP_BLENDING_MIX",[Eu]:"ENVMAP_BLENDING_ADD"};function V0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G0[i.combine]||"ENVMAP_BLENDING_NONE"}function H0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=B0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=k0(e),v=V0(e),h=I0(e),x=P0(r),p=s.createProgram(),S,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ra).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ra).join(`
`),m.length>0&&(m+=`
`)):(S=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?le.tonemapping_pars_fragment:"",e.toneMapping!==$n?C0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,A0("linearToOutputTexel",e.outputColorSpace),R0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=oh(a),a=od(a,e),a=ld(a,e),o=oh(o),o=od(o,e),o=ld(o,e),a=cd(a),o=cd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===Xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let u=g+S+a,P=g+m+o,E=sd(s,s.VERTEX_SHADER,u),A=sd(s,s.FRAGMENT_SHADER,P);s.attachShader(p,E),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(I){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(p)||"",$=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(A)||"",Q=q.trim(),rt=$.trim(),ht=k.trim(),j=!0,ft=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,A);else{let ot=ad(s,E,"vertex"),st=ad(s,A,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Q+`
`+ot+`
`+st)}else Q!==""?Qt("WebGLProgram: Program Info Log:",Q):(rt===""||ht==="")&&(ft=!1);ft&&(I.diagnostics={runnable:j,programLog:Q,vertexShader:{log:rt,prefix:S},fragmentShader:{log:ht,prefix:m}})}s.deleteShader(E),s.deleteShader(A),d=new or(s,p),b=L0(s,p)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,S0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=A,this}var W0=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ch(t),e.set(t,n)),n}},ch=class{constructor(t){this.id=W0++,this.code=t,this.usedTimes=0}};function X0(i){return i===Ji||i===ea||i===na}function q0(i,t,e,n,s,r){let a=new qs,o=new lh,l=new Set,c=[],f=new Map,v=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function p(d,b,D,I,q,$){let k=I.fog,Q=q.geometry,rt=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?I.environment:null,ht=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,j=t.get(d.envMap||rt,ht),ft=h[d.type],ot=n.precision;d.precision!==null&&(ot=n.getMaxPrecision(d.precision),ot!==d.precision&&Qt("WebGLProgram.getParameters:",d.precision,"not supported, using",ot,"instead."));let st=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,et=st!==void 0?st.length:0,At=0;Q.morphAttributes.position!==void 0&&(At=1),Q.morphAttributes.normal!==void 0&&(At=2),Q.morphAttributes.color!==void 0&&(At=3);let Kt,ut,wt,Ct;if(ft){let Rt=vi[ft];Kt=Rt.vertexShader,ut=Rt.fragmentShader}else{Kt=d.vertexShader,ut=d.fragmentShader;let Rt=o.getVertexShaderStage(d),se=o.getFragmentShaderStage(d);o.update(d,Rt,se),wt=Rt.id,Ct=se.id}let Wt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Xt=q.isInstancedMesh===!0,ce=q.isBatchedMesh===!0,Ot=!!d.map,jt=!!d.matcap,he=!!j,Yt=he&&j.isPMREMTexture===!0,ue=!!d.aoMap,ve=!!d.lightMap,Fe=!!d.bumpMap&&d.wireframe===!1,Me=!!d.normalMap,rn=!!d.displacementMap,Le=!!d.emissiveMap,De=!!d.metalnessMap,Be=!!d.roughnessMap,$t=d.anisotropy>0,X=d.clearcoat>0,We=d.diffuseRoughness>0,oe=d.dispersion>0,B=d.retroreflectivity>0,R=d.iridescence>0,V=d.sheen>0,F=d.transmission>0,Y=$t&&!!d.anisotropyMap,M=X&&!!d.clearcoatMap,_=X&&!!d.clearcoatNormalMap,C=X&&!!d.clearcoatRoughnessMap,U=We&&!!d.diffuseRoughnessMap,z=R&&!!d.iridescenceMap,G=R&&!!d.iridescenceThicknessMap,at=V&&!!d.sheenColorMap,J=V&&!!d.sheenRoughnessMap,K=!!d.specularMap,dt=!!d.specularColorMap,Mt=!!d.specularIntensityMap,N=F&&!!d.transmissionMap,ct=F&&!!d.thicknessMap,mt=!!d.gradientMap,xt=!!d.alphaMap,Et=d.alphaTest>0,St=!!d.alphaHash,qt=!!d.extensions,_t=$n;d.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let ee=Yt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,kt={shaderID:ft,shaderType:d.type,shaderName:d.name,vertexShader:Kt,fragmentShader:ut,defines:d.defines,customVertexShaderID:wt,customFragmentShaderID:Ct,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:ot,batching:ce,batchingColor:ce&&q._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&q.instanceColor!==null,instancingMorph:Xt&&q.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ot,matcap:jt,envMap:he,envMapMode:he&&j.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?ee.length-1:null,envMapSize:Yt?ee[0].width:null,aoMap:ue,lightMap:ve,bumpMap:Fe,normalMap:Me,displacementMap:rn,emissiveMap:Le,normalMapObjectSpace:Me&&d.normalMapType===Iu,normalMapTangentSpace:Me&&d.normalMapType===ia,packedNormalMap:Me&&d.normalMapType===ia&&X0(d.normalMap.format),metalnessMap:De,roughnessMap:Be,anisotropy:$t,anisotropyMap:Y,clearcoat:X,clearcoatMap:M,clearcoatNormalMap:_,clearcoatRoughnessMap:C,diffuseRoughness:We,diffuseRoughnessMap:U,dispersion:oe,retroreflection:B,iridescence:R,iridescenceMap:z,iridescenceThicknessMap:G,sheen:V,sheenColorMap:at,sheenRoughnessMap:J,specularMap:K,specularColorMap:dt,specularIntensityMap:Mt,transmission:F,transmissionMap:N,thicknessMap:ct,gradientMap:mt,opaque:d.transparent===!1&&d.blending===rr&&d.alphaToCoverage===!1,alphaMap:xt,alphaTest:Et,alphaHash:St,combine:d.combine,mapUv:Ot&&x(d.map.channel),aoMapUv:ue&&x(d.aoMap.channel),lightMapUv:ve&&x(d.lightMap.channel),bumpMapUv:Fe&&x(d.bumpMap.channel),normalMapUv:Me&&x(d.normalMap.channel),displacementMapUv:rn&&x(d.displacementMap.channel),emissiveMapUv:Le&&x(d.emissiveMap.channel),metalnessMapUv:De&&x(d.metalnessMap.channel),roughnessMapUv:Be&&x(d.roughnessMap.channel),anisotropyMapUv:Y&&x(d.anisotropyMap.channel),clearcoatMapUv:M&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:z&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:G&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:J&&x(d.sheenRoughnessMap.channel),specularMapUv:K&&x(d.specularMap.channel),specularColorMapUv:dt&&x(d.specularColorMap.channel),specularIntensityMapUv:Mt&&x(d.specularIntensityMap.channel),transmissionMapUv:N&&x(d.transmissionMap.channel),thicknessMapUv:ct&&x(d.thicknessMap.channel),alphaMapUv:xt&&x(d.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Me||$t),vertexNormals:!!Q.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Q.attributes.uv&&(Ot||xt),fog:!!k,useFog:d.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||Q.attributes.normal===void 0&&Me===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:pt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:At,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Ot&&d.map.isVideoTexture===!0&&me.getTransfer(d.map.colorSpace)===Ee,decodeVideoTextureEmissive:Le&&d.emissiveMap.isVideoTexture===!0&&me.getTransfer(d.emissiveMap.colorSpace)===Ee,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Yn,flipSided:d.side===Pn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:qt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&d.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function S(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)b.push(D),b.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(m(b,d),g(b,d)),b.push(d.customProgramCacheKey),b.join()}function m(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function g(d,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function u(d){let b=h[d.type],D;if(b){let I=vi[b];D=Xu.clone(I.uniforms)}else D=d.uniforms;return D}function P(d,b){let D=f.get(b);return D!==void 0?++D.usedTimes:(D=new H0(i,b,d,s),c.push(D),f.set(b,D)),D}function E(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),f.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:u,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:w}}function Y0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function o(h,x,p,S,m,g){let u=i[t];return u===void 0?(u={id:h.id,object:h,geometry:x,material:p,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:g},i[t]=u):(u.id=h.id,u.object=h,u.geometry=x,u.material=p,u.materialVariant=a(h),u.groupOrder=S,u.renderOrder=h.renderOrder,u.z=m,u.group=g),t++,u}function l(h,x,p,S,m,g,u){u.reversedDepth===!0&&(m=-m);let P=o(h,x,p,S,m,g);p.transmission>0?n.push(P):p.transparent===!0?s.push(P):e.push(P)}function c(h,x,p,S,m,g){let u=o(h,x,p,S,m,g);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function f(h,x){e.length>1&&e.sort(h||$0),n.length>1&&n.sort(x||ud),s.length>1&&s.sort(x||ud)}function v(){for(let h=t,x=i.length;h<x;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:v,sort:f}}function Z0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new dd,i.set(n,[a])):s>=r.length?(a=new dd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function J0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Ft};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function K0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j0=0;function Q0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tx(i){let t=new J0,e=K0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new ae,a=new ae;function o(c){let f=0,v=0,h=0,x=0,p=0,S=0,m=0,g=0,u=0,P=0,E=0,A=0,w=0,d=0,b=0,D=0;c.sort(Q0);for(let q=0,$=c.length;q<$;q++){let k=c[q],Q=k.color,rt=k.intensity,ht=k.distance,j=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ji?j=k.shadow.map.texture:j=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)f+=Q.r*rt,v+=Q.g*rt,h+=Q.b*rt;else if(k.isSunLight){let ft=t.get(k);if(ft.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ot=k.shadow,st=e.get(k);st.shadowIntensity=ot.intensity,st.shadowBias=ot.bias,st.shadowNormalBias=ot.normalBias,st.shadowRadius=ot.radius,st.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=j;let et=ot.getViewportCount();for(let At=0;At<et;At++)n.sunShadowMatrix[S+At]=ot.getMatrix(At),n.sunShadowCascade[S+At]=ot._cascadeData[At];S+=et,p++}n.sun[x]=ft,x++}else if(k.isDirectionalLight){let ft=t.get(k);if(ft.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ot=k.shadow,st=e.get(k);st.shadowIntensity=ot.intensity,st.shadowBias=ot.bias,st.shadowNormalBias=ot.normalBias,st.shadowRadius=ot.radius,st.shadowMapSize=ot.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=k.shadow.matrix,A++}n.directional[m]=ft,m++}else if(k.isSpotLight){let ft=t.get(k);ft.position.setFromMatrixPosition(k.matrixWorld),ft.color.copy(Q).multiplyScalar(rt),ft.distance=ht,ft.coneCos=Math.cos(k.angle),ft.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ft.decay=k.decay,n.spot[u]=ft;let ot=k.shadow;if(k.map&&(n.spotLightMap[b]=k.map,b++,ot.updateMatrices(k),k.castShadow&&D++),n.spotLightMatrix[u]=ot.matrix,k.castShadow){let st=e.get(k);st.shadowIntensity=ot.intensity,st.shadowBias=ot.bias,st.shadowNormalBias=ot.normalBias,st.shadowRadius=ot.radius,st.shadowMapSize=ot.mapSize,n.spotShadow[u]=st,n.spotShadowMap[u]=j,d++}u++}else if(k.isRectAreaLight){let ft=t.get(k);ft.color.copy(Q).multiplyScalar(rt),ft.halfWidth.set(k.width*.5,0,0),ft.halfHeight.set(0,k.height*.5,0),n.rectArea[P]=ft,P++}else if(k.isPointLight){let ft=t.get(k);if(ft.color.copy(k.color).multiplyScalar(k.intensity),ft.distance=k.distance,ft.decay=k.decay,k.castShadow){let ot=k.shadow,st=e.get(k);st.shadowIntensity=ot.intensity,st.shadowBias=ot.bias,st.shadowNormalBias=ot.normalBias,st.shadowRadius=ot.radius,st.shadowMapSize=ot.mapSize,st.shadowCameraNear=ot.camera.near,st.shadowCameraFar=ot.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=k.shadow.matrix,w++}n.point[g]=ft,g++}else if(k.isHemisphereLight){let ft=t.get(k);ft.skyColor.copy(k.color).multiplyScalar(rt),ft.groundColor.copy(k.groundColor).multiplyScalar(rt),n.hemi[E]=ft,E++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=h;let I=n.hash;(I.sunLength!==x||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==u||I.rectAreaLength!==P||I.hemiLength!==E||I.numSunShadows!==p||I.numDirectionalShadows!==A||I.numPointShadows!==w||I.numSpotShadows!==d||I.numSpotMaps!==b)&&(n.sun.length=x,n.directional.length=m,n.spot.length=u,n.rectArea.length=P,n.point.length=g,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,I.sunLength=x,I.directionalLength=m,I.pointLength=g,I.spotLength=u,I.rectAreaLength=P,I.hemiLength=E,I.numSunShadows=p,I.numDirectionalShadows=A,I.numPointShadows=w,I.numSpotShadows=d,I.numSpotMaps=b,n.version=j0++)}function l(c,f){let v=0,h=0,x=0,p=0,S=0,m=0,g=f.matrixWorldInverse;for(let u=0,P=c.length;u<P;u++){let E=c[u];if(E.isSunLight){let A=n.sun[v];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(g),v++}else if(E.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),h++}else if(E.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let A=n.point[x];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(g),x++}else if(E.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function fd(i){let t=new tx(i),e=[],n=[],s=[];function r(v){f.camera=v,e.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):e.push(v)}function o(v){n.push(v)}function l(){t.setup(e),s.sort((v,h)=>v.priority-h.priority||v.id-h.id)}function c(v){t.setupView(e,v)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ex(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fd(i),t.set(s,[o])):r>=a.length?(o=new fd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`,sx=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],rx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],pd=new ae,sa=new Z,nh=new Z;function ax(i,t,e){let n=new Wi,s=new Ht,r=new Ht,a=new Pe,o=new vo,l=new yo,c={},f=e.maxTextureSize,v={[$i]:Pn,[Pn]:$i,[Yn]:Yn},h=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let p=new Bn;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Te(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let g=this.type;this.render=function(w,d,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===ou&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ls),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let k=g!==this.type;k&&d.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(rt=>rt.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,rt=w.length;Q<rt;Q++){let ht=w[Q],j=ht.shadow;if(j===void 0){Qt("WebGLShadowMap:",ht,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ft=j.getFrameExtents();s.multiply(ft),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ft.x),s.x=r.x*ft.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ft.y),s.y=r.y*ft.y,j.mapSize.y=r.y));let ot=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ot,j.map===null||k===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===sr){if(ht.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Rn(s.x,s.y,{format:Ji,type:kn,minFilter:on,magFilter:on,generateMipmaps:!1}),j.map.texture.name=ht.name+".shadowMap",j.map.depthTexture=new ii(s.x,s.y,dn),j.map.depthTexture.name=ht.name+".shadowMapDepth",j.map.depthTexture.format=ui,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=be,j.map.depthTexture.magFilter=be}else ht.isPointLight?(j.map=new aa(s.x),j.map.depthTexture=new Br(s.x,si)):(j.map=new Rn(s.x,s.y),j.map.depthTexture=new ii(s.x,s.y,si)),j.map.depthTexture.name=ht.name+".shadowMap",j.map.depthTexture.format=ui,this.type===$r?(j.map.depthTexture.compareFunction=ot?Vc:Gc,j.map.depthTexture.minFilter=on,j.map.depthTexture.magFilter=on):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=be,j.map.depthTexture.magFilter=be);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let st=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ht.isPointLight!==!0&&j.updateMatrices(ht,b);let et=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:b.layers;for(let At=0;At<st;At++){let Kt=j.getCamera(At);if(ht.isPointLight){let ut=j.camera,wt=j.matrix,Ct=ht.distance||ut.far;Ct!==ut.far&&(ut.far=Ct,ut.updateProjectionMatrix()),sa.setFromMatrixPosition(ht.matrixWorld),ut.position.copy(sa),nh.copy(ut.position),nh.add(sx[At]),ut.up.copy(rx[At]),ut.lookAt(nh),ut.updateMatrixWorld(),wt.makeTranslation(-sa.x,-sa.y,-sa.z),pd.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),j._frustum.setFromProjectionMatrix(pd,ut.coordinateSystem,ut.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,At),i.clear();else{At===0&&(i.setRenderTarget(j.map),i.clear());let ut=j.getViewport(At);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),$.viewport(a)}n=j.getFrustum(At),E(d,b,Kt,ht,et,this.type)}j.isPointLightShadow!==!0&&this.type===sr&&u(j,b),j.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,I,q)};function u(w,d){let b=t.update(S);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,x.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),w.mapPass===null?w.mapPass=new Rn(s.x,s.y,{format:Ji,type:kn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(d,null,b,h,S,null),x.uniforms.shadow_pass.value=w.mapPass.texture,x.uniforms.resolution.value.set(w.map.width,w.map.height),x.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(d,null,b,x,S,null)}function P(w,d,b,D){let I=null,q=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(q!==void 0)I=q;else if(I=b.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let $=I.uuid,k=d.uuid,Q=c[$];Q===void 0&&(Q={},c[$]=Q);let rt=Q[k];rt===void 0&&(rt=I.clone(),Q[k]=rt,d.addEventListener("dispose",A)),I=rt}if(I.visible=d.visible,I.wireframe=d.wireframe,D===sr?I.side=d.shadowSide!==null?d.shadowSide:d.side:I.side=d.shadowSide!==null?d.shadowSide:v[d.side],I.alphaMap=d.alphaMap,I.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,I.map=d.map,I.clipShadows=d.clipShadows,I.clippingPlanes=d.clippingPlanes,I.clipIntersection=d.clipIntersection,I.displacementMap=d.displacementMap,I.displacementScale=d.displacementScale,I.displacementBias=d.displacementBias,I.wireframeLinewidth=d.wireframeLinewidth,I.linewidth=d.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let $=i.properties.get(I);$.light=b}return I}function E(w,d,b,D,I,q){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&q===sr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let Q=t.update(w),rt=w.material;if(Array.isArray(rt)){let ht=Q.groups;for(let j=0,ft=ht.length;j<ft;j++){let ot=ht[j],st=rt[ot.materialIndex];if(st&&st.visible){let et=P(w,st,D,q);w.onBeforeShadow(i,w,d,b,Q,et,ot),i.renderBufferDirect(b,null,Q,et,w,ot),w.onAfterShadow(i,w,d,b,Q,et,ot)}}}else if(rt.visible){let ht=P(w,rt,D,q);w.onBeforeShadow(i,w,d,b,Q,ht,null),i.renderBufferDirect(b,null,Q,ht,w,null),w.onAfterShadow(i,w,d,b,Q,ht,null)}}let k=w.children;for(let Q=0,rt=k.length;Q<rt;Q++)E(k[Q],d,b,D,I,q)}function A(w){w.target.removeEventListener("dispose",A);for(let b in c){let D=c[b],I=w.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function ox(i,t){function e(){let N=!1,ct=new Pe,mt=null,xt=new Pe(0,0,0,0);return{setMask:function(Et){mt!==Et&&!N&&(i.colorMask(Et,Et,Et,Et),mt=Et)},setLocked:function(Et){N=Et},setClear:function(Et,St,qt,_t,ee){ee===!0&&(Et*=_t,St*=_t,qt*=_t),ct.set(Et,St,qt,_t),xt.equals(ct)===!1&&(i.clearColor(Et,St,qt,_t),xt.copy(ct))},reset:function(){N=!1,mt=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,ct=!1,mt=null,xt=null,Et=null;return{setReversed:function(St){if(ct!==St){let qt=t.get("EXT_clip_control");St?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ct=St;let _t=Et;Et=null,this.setClear(_t)}},getReversed:function(){return ct},setTest:function(St){St?pt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(St){mt!==St&&!N&&(i.depthMask(St),mt=St)},setFunc:function(St){if(ct&&(St=ku[St]),xt!==St){switch(St){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=St}},setLocked:function(St){N=St},setClear:function(St){Et!==St&&(Et=St,ct&&(St=1-St),i.clearDepth(St))},reset:function(){N=!1,mt=null,xt=null,Et=null,ct=!1}}}function s(){let N=!1,ct=null,mt=null,xt=null,Et=null,St=null,qt=null,_t=null,ee=null;return{setTest:function(kt){N||(kt?pt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(kt){ct!==kt&&!N&&(i.stencilMask(kt),ct=kt)},setFunc:function(kt,Rt,se){(mt!==kt||xt!==Rt||Et!==se)&&(i.stencilFunc(kt,Rt,se),mt=kt,xt=Rt,Et=se)},setOp:function(kt,Rt,se){(St!==kt||qt!==Rt||_t!==se)&&(i.stencilOp(kt,Rt,se),St=kt,qt=Rt,_t=se)},setLocked:function(kt){N=kt},setClear:function(kt){ee!==kt&&(i.clearStencil(kt),ee=kt)},reset:function(){N=!1,ct=null,mt=null,xt=null,Et=null,St=null,qt=null,_t=null,ee=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},v={},h={},x=new WeakMap,p=[],S=null,m=!1,g=null,u=null,P=null,E=null,A=null,w=null,d=null,b=new Ft(0,0,0),D=0,I=!1,q=null,$=null,k=null,Q=null,rt=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ft=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(ot)[1]),j=ft>=1):ot.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),j=ft>=2);let st=null,et={},At=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),ut=new Pe().fromArray(At),wt=new Pe().fromArray(Kt);function Ct(N,ct,mt,xt){let Et=new Uint8Array(4),St=i.createTexture();i.bindTexture(N,St),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<mt;qt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(ct+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return St}let Wt={};Wt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(ks),Me(!1),rn(vc),pt(i.CULL_FACE),ve(ls);function pt(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function Xt(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function ce(N,ct){return N===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ct&&h[i.READ_FRAMEBUFFER]===ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ct),h[i.DRAW_FRAMEBUFFER]=ct,h[i.READ_FRAMEBUFFER]=ct,!0):h[N]===ct?!1:(i.bindFramebuffer(N,ct),h[N]=ct,!0)}function Ot(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),h[N]||null}function jt(N,ct){let mt=p,xt=!1;if(N){mt=x.get(ct),mt===void 0&&(mt=[],x.set(ct,mt));let Et=N.textures;if(mt.length!==Et.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,qt=Et.length;St<qt;St++)mt[St]=i.COLOR_ATTACHMENT0+St;mt.length=Et.length,xt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(mt)}function he(N){return S!==N?(i.useProgram(N),S=N,!0):!1}let Yt={[cs]:i.FUNC_ADD,[cu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};Yt[uu]=i.MIN,Yt[du]=i.MAX;let ue={[fu]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[wc]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[xu]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[Tc]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[Su]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(N,ct,mt,xt,Et,St,qt,_t,ee,kt){if(N===ls){m===!0&&(Xt(i.BLEND),m=!1);return}if(m===!1&&(pt(i.BLEND),m=!0),N!==lu){if(N!==g||kt!==I){if((u!==cs||A!==cs)&&(i.blendEquation(i.FUNC_ADD),u=cs,A=cs),kt)switch(N){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",N);break}else switch(N){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",N);break}P=null,E=null,w=null,d=null,b.set(0,0,0),D=0,g=N,I=kt}return}Et=Et||ct,St=St||mt,qt=qt||xt,(ct!==u||Et!==A)&&(i.blendEquationSeparate(Yt[ct],Yt[Et]),u=ct,A=Et),(mt!==P||xt!==E||St!==w||qt!==d)&&(i.blendFuncSeparate(ue[mt],ue[xt],ue[St],ue[qt]),P=mt,E=xt,w=St,d=qt),(_t.equals(b)===!1||ee!==D)&&(i.blendColor(_t.r,_t.g,_t.b,ee),b.copy(_t),D=ee),g=N,I=!1}function Fe(N,ct){N.side===Yn?Xt(i.CULL_FACE):pt(i.CULL_FACE);let mt=N.side===Pn;ct&&(mt=!mt),Me(mt),N.blending===rr&&N.transparent===!1?ve(ls):ve(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),De(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(N){q!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),q=N)}function rn(N){N!==ru?(pt(i.CULL_FACE),N!==$&&(N===vc?i.cullFace(i.BACK):N===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),$=N}function Le(N){N!==k&&(j&&i.lineWidth(N),k=N)}function De(N,ct,mt){N?(pt(i.POLYGON_OFFSET_FILL),(Q!==ct||rt!==mt)&&(Q=ct,rt=mt,a.getReversed()&&(ct=-ct,mt=-mt),i.polygonOffset(ct,mt))):Xt(i.POLYGON_OFFSET_FILL)}function Be(N){N?pt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function $t(N){N===void 0&&(N=i.TEXTURE0+ht-1),st!==N&&(i.activeTexture(N),st=N)}function X(N,ct,mt){mt===void 0&&(st===null?mt=i.TEXTURE0+ht-1:mt=st);let xt=et[mt];xt===void 0&&(xt={type:void 0,texture:void 0},et[mt]=xt),(xt.type!==N||xt.texture!==ct)&&(st!==mt&&(i.activeTexture(mt),st=mt),i.bindTexture(N,ct||Wt[N]),xt.type=N,xt.texture=ct)}function We(){let N=et[st];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function R(){try{i.texSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function V(){try{i.texSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function M(){try{i.texStorage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function _(){try{i.texStorage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function C(){try{i.texImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function U(){try{i.texImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function z(N){return v[N]!==void 0?v[N]:i.getParameter(N)}function G(N,ct){v[N]!==ct&&(i.pixelStorei(N,ct),v[N]=ct)}function at(N){ut.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ut.copy(N))}function J(N){wt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),wt.copy(N))}function K(N,ct){let mt=c.get(ct);mt===void 0&&(mt=new WeakMap,c.set(ct,mt));let xt=mt.get(N);xt===void 0&&(xt=i.getUniformBlockIndex(ct,N.name),i.uniformBlockBinding(ct,xt,xt),mt.set(N,xt))}function dt(N,ct,mt){let Et=c.get(ct).get(N);l[Et]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,mt),l[Et]=mt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},v={},st=null,et={},h={},l={},x=new WeakMap,p=[],S=null,m=!1,g=null,u=null,P=null,E=null,A=null,w=null,d=null,b=new Ft(0,0,0),D=0,I=!1,q=null,$=null,k=null,Q=null,rt=null,ut.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Xt,bindFramebuffer:ce,getBoundFramebuffer:Ot,drawBuffers:jt,useProgram:he,setBlending:ve,setMaterial:Fe,setFlipSided:Me,setCullFace:rn,setLineWidth:Le,setPolygonOffset:De,setScissorTest:Be,activeTexture:$t,bindTexture:X,unbindTexture:We,compressedTexImage2D:oe,compressedTexImage3D:B,texImage2D:C,texImage3D:U,pixelStorei:G,getParameter:z,updateUBOMapping:K,uniformBlockBinding:dt,texStorage2D:M,texStorage3D:_,texSubImage2D:R,texSubImage3D:V,compressedTexSubImage2D:F,compressedTexSubImage3D:Y,scissor:at,viewport:J,reset:Mt}}function lx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,f=new WeakMap,v=new Set,h,x=new WeakMap,p=new Set,S=new FinalizationRegistry(M=>p.delete(M)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,_){return m?new OffscreenCanvas(M,_):Hs("canvas")}function u(M,_,C){let U=1,z=Y(M);if((z.width>C||z.height>C)&&(U=C/Math.max(z.width,z.height)),U<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let G=Math.floor(U*z.width),at=Math.floor(U*z.height);h===void 0&&(h=g(G,at));let J=_?g(G,at):h;return J.width=G,J.height=at,J.getContext("2d").drawImage(M,0,0,G,at),Qt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+G+"x"+at+")."),J}else return"data"in M&&Qt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),M;return M}function P(M){return M.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function E(M){i.generateMipmap(M)}function A(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(M,_,C,U,z,G=!1){if(M!==null){if(i[M]!==void 0)return i[M];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let at;U&&(at=t.get("EXT_texture_norm16"),at||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=_;if(_===i.RED&&(C===i.FLOAT&&(J=i.R32F),C===i.HALF_FLOAT&&(J=i.R16F),C===i.UNSIGNED_BYTE&&(J=i.R8),C===i.UNSIGNED_SHORT&&at&&(J=at.R16_EXT),C===i.SHORT&&at&&(J=at.R16_SNORM_EXT)),_===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(J=i.R8UI),C===i.UNSIGNED_SHORT&&(J=i.R16UI),C===i.UNSIGNED_INT&&(J=i.R32UI),C===i.BYTE&&(J=i.R8I),C===i.SHORT&&(J=i.R16I),C===i.INT&&(J=i.R32I)),_===i.RG&&(C===i.FLOAT&&(J=i.RG32F),C===i.HALF_FLOAT&&(J=i.RG16F),C===i.UNSIGNED_BYTE&&(J=i.RG8),C===i.UNSIGNED_SHORT&&at&&(J=at.RG16_EXT),C===i.SHORT&&at&&(J=at.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(J=i.RG8UI),C===i.UNSIGNED_SHORT&&(J=i.RG16UI),C===i.UNSIGNED_INT&&(J=i.RG32UI),C===i.BYTE&&(J=i.RG8I),C===i.SHORT&&(J=i.RG16I),C===i.INT&&(J=i.RG32I)),_===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(J=i.RGB8UI),C===i.UNSIGNED_SHORT&&(J=i.RGB16UI),C===i.UNSIGNED_INT&&(J=i.RGB32UI),C===i.BYTE&&(J=i.RGB8I),C===i.SHORT&&(J=i.RGB16I),C===i.INT&&(J=i.RGB32I)),_===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),C===i.UNSIGNED_INT&&(J=i.RGBA32UI),C===i.BYTE&&(J=i.RGBA8I),C===i.SHORT&&(J=i.RGBA16I),C===i.INT&&(J=i.RGBA32I)),_===i.RGB&&(C===i.UNSIGNED_SHORT&&at&&(J=at.RGB16_EXT),C===i.SHORT&&at&&(J=at.RGB16_SNORM_EXT),C===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),_===i.RGBA){let K=G?Pr:me.getTransfer(z);C===i.FLOAT&&(J=i.RGBA32F),C===i.HALF_FLOAT&&(J=i.RGBA16F),C===i.UNSIGNED_BYTE&&(J=K===Ee?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT&&at&&(J=at.RGBA16_EXT),C===i.SHORT&&at&&(J=at.RGBA16_SNORM_EXT),C===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function d(M,_){let C;return M?_===null||_===si||_===hs?C=i.DEPTH24_STENCIL8:_===dn?C=i.DEPTH32F_STENCIL8:_===ar&&(C=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===si||_===hs?C=i.DEPTH_COMPONENT24:_===dn?C=i.DEPTH_COMPONENT32F:_===ar&&(C=i.DEPTH_COMPONENT16),C}function b(M,_){return P(M)===!0||M.isFramebufferTexture&&M.minFilter!==be&&M.minFilter!==on?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function D(M){let _=new WeakRef(M);n.get(M).__ref=_,p.add(_),S.register(M,_,_)}function I(M){let _=n.get(M).__ref;_!==void 0&&(p.delete(_),S.unregister(_))}function q(M){k(M.target)}function $(M){Q(M.target)}function k(M){M.removeEventListener("dispose",q),I(M),ht(M),M.isVideoTexture&&f.delete(M),M.isHTMLTexture&&v.delete(M)}function Q(M){M.removeEventListener("dispose",$),I(M),ft(M)}function rt(){for(let M of p){let _=M.deref();_!==void 0&&(_.isRenderTarget===!0?Q(_):k(_))}p.clear(),v.clear()}function ht(M){let _=n.get(M);if(_.__webglInit===void 0)return;let C=M.source,U=x.get(C);if(U){let z=U[_.__cacheKey];z.usedTimes--,z.usedTimes===0&&j(M),Object.keys(U).length===0&&x.delete(C)}n.remove(M)}function j(M){let _=n.get(M);i.deleteTexture(_.__webglTexture);let C=M.source,U=x.get(C);delete U[_.__cacheKey],a.memory.textures--}function ft(M){let _=n.get(M);_.__depthDisposeCallback&&_.__depthDisposeCallback();let C=M.depthTexture;if(C&&C.renderTarget===M&&k(C),M.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(_.__webglFramebuffer[z]))for(let G=0;G<_.__webglFramebuffer[z].length;G++)i.deleteFramebuffer(_.__webglFramebuffer[z][G]);else i.deleteFramebuffer(_.__webglFramebuffer[z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[z])}else{if(Array.isArray(_.__webglFramebuffer))for(let z=0;z<_.__webglFramebuffer.length;z++)i.deleteFramebuffer(_.__webglFramebuffer[z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let z=0;z<_.__webglColorRenderbuffer.length;z++)_.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=M.textures;for(let z=0,G=U.length;z<G;z++){let at=n.get(U[z]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(U[z])}n.remove(M)}let ot=0;function st(){ot=0}function et(){return ot}function At(M){ot=M}function Kt(){let M=ot;return M>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),ot+=1,M}function ut(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.mipmapsAutoUpdate),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function wt(M,_){let C=n.get(M);if(M.isVideoTexture&&V(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&C.__version!==M.version){let U=M.image;if(U===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(C,M,_);return}}else M.isExternalTexture&&(C.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+_)}function Ct(M,_){let C=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&C.__version!==M.version){ve(C,M,_);return}else M.isExternalTexture&&(C.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+_)}function Wt(M,_){let C=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&C.__version!==M.version){ve(C,M,_);return}e.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+_)}function pt(M,_){let C=n.get(M);if(M.version>0&&C.__version!==M.version){Fe(C,M,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+_)}let Xt={[Gs]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},ce={[be]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[Fc]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Cu]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},Ot={[Lu]:i.NEVER,[Hc]:i.ALWAYS,[Du]:i.LESS,[Gc]:i.LEQUAL,[Fu]:i.EQUAL,[Vc]:i.GEQUAL,[Nu]:i.GREATER,[Uu]:i.NOTEQUAL};function jt(M,_){let C=_.magFilter,U=_.minFilter;if(_.type===dn&&_.format!==ui&&_.format!==xi&&t.has("OES_texture_float_linear")===!1&&((C!==be||U!==be&&U!==Fo)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=be,U=U!==be&&U!==on&&_.mipmaps.length>0?Fo:be),i.texParameteri(M,i.TEXTURE_WRAP_S,Xt[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Xt[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Xt[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ce[C]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ce[U]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Ot[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===be||_.minFilter!==Fc&&_.minFilter!==Ni||_.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function he(M,_){let C=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",q),D(_));let U=_.source,z=x.get(U);z===void 0&&(z={},x.set(U,z));let G=ut(_);if(G!==M.__cacheKey){z[G]===void 0&&(z[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,C=!0),z[G].usedTimes++;let at=z[M.__cacheKey];at!==void 0&&(z[M.__cacheKey].usedTimes--,at.usedTimes===0&&j(_)),M.__cacheKey=G,M.__webglTexture=z[G].texture}return C}function Yt(M,_,C){return Math.floor(Math.floor(M/C)/_)}function ue(M,_,C,U){let G=M.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,C,U,_.data);else{G.sort((Mt,N)=>Mt.start-N.start);let at=0;for(let Mt=1;Mt<G.length;Mt++){let N=G[at],ct=G[Mt],mt=N.start+N.count,xt=Yt(ct.start,_.width,4),Et=Yt(N.start,_.width,4);ct.start<=mt+1&&xt===Et&&Yt(ct.start+ct.count-1,_.width,4)===xt?N.count=Math.max(N.count,ct.start+ct.count-N.start):(++at,G[at]=ct)}G.length=at+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Mt=0,N=G.length;Mt<N;Mt++){let ct=G[Mt],mt=Math.floor(ct.start/4),xt=Math.ceil(ct.count/4),Et=mt%_.width,St=Math.floor(mt/_.width),qt=xt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Et,St,qt,_t,C,U,_.data)}M.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ve(M,_,C){let U=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(U=i.TEXTURE_3D);let z=he(M,_),G=_.source;e.bindTexture(U,M.__webglTexture,i.TEXTURE0+C);let at=n.get(G);if(G.version!==at.__version||z===!0){if(e.activeTexture(i.TEXTURE0+C),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let _t=me.getPrimaries(me.workingColorSpace),ee=_.colorSpace===Ui?null:me.getPrimaries(_.colorSpace),kt=_.colorSpace===Ui||_t===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let K=u(_.image,!1,s.maxTextureSize);K=F(_,K);let dt=r.convert(_.format,_.colorSpace),Mt=r.convert(_.type),N=w(_.internalFormat,dt,Mt,_.normalized,_.colorSpace,_.isVideoTexture);jt(U,_);let ct,mt=_.mipmaps,xt=_.isVideoTexture!==!0,Et=at.__version===void 0||z===!0,St=G.dataReady,qt=b(_,K);if(_.isDepthTexture)N=d(_.format===xi,_.type),Et&&(xt?e.texStorage2D(i.TEXTURE_2D,1,N,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,dt,Mt,null));else if(_.isDataTexture)if(mt.length>0){xt&&Et&&e.texStorage2D(i.TEXTURE_2D,qt,N,mt[0].width,mt[0].height);for(let _t=0,ee=mt.length;_t<ee;_t++)ct=mt[_t],xt?St&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,dt,Mt,ct.data):e.texImage2D(i.TEXTURE_2D,_t,N,ct.width,ct.height,0,dt,Mt,ct.data);_.generateMipmaps=!1}else xt?(Et&&e.texStorage2D(i.TEXTURE_2D,qt,N,K.width,K.height),St&&ue(_,K,dt,Mt)):e.texImage2D(i.TEXTURE_2D,0,N,K.width,K.height,0,dt,Mt,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){xt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,N,mt[0].width,mt[0].height,K.depth);for(let _t=0,ee=mt.length;_t<ee;_t++)if(ct=mt[_t],_.format!==Gn)if(dt!==null)if(xt){if(St)if(_.layerUpdates.size>0){let kt=Zc(ct.width,ct.height,_.format,_.type);for(let Rt of _.layerUpdates){let se=ct.data.subarray(Rt*kt/ct.data.BYTES_PER_ELEMENT,(Rt+1)*kt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Rt,ct.width,ct.height,1,dt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ct.width,ct.height,K.depth,dt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,N,ct.width,ct.height,K.depth,0,ct.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ct.width,ct.height,K.depth,dt,Mt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,N,ct.width,ct.height,K.depth,0,dt,Mt,ct.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{xt&&Et&&e.texStorage2D(i.TEXTURE_2D,qt,N,mt[0].width,mt[0].height);for(let _t=0,ee=mt.length;_t<ee;_t++)ct=mt[_t],_.format!==Gn?dt!==null?xt?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,dt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,N,ct.width,ct.height,0,ct.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?St&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,dt,Mt,ct.data):e.texImage2D(i.TEXTURE_2D,_t,N,ct.width,ct.height,0,dt,Mt,ct.data)}else if(_.isDataArrayTexture)if(xt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,N,K.width,K.height,K.depth),St)if(_.layerUpdates.size>0){let _t=Zc(K.width,K.height,_.format,_.type);for(let ee of _.layerUpdates){let kt=K.data.subarray(ee*_t/K.data.BYTES_PER_ELEMENT,(ee+1)*_t/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,K.width,K.height,1,dt,Mt,kt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,Mt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,K.width,K.height,K.depth,0,dt,Mt,K.data);else if(_.isData3DTexture)xt?(Et&&e.texStorage3D(i.TEXTURE_3D,qt,N,K.width,K.height,K.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,Mt,K.data)):e.texImage3D(i.TEXTURE_3D,0,N,K.width,K.height,K.depth,0,dt,Mt,K.data);else if(_.isFramebufferTexture){if(Et)if(xt)e.texStorage2D(i.TEXTURE_2D,qt,N,K.width,K.height);else{let _t=K.width,ee=K.height;for(let kt=0;kt<qt;kt++)e.texImage2D(i.TEXTURE_2D,kt,N,_t,ee,0,dt,Mt,null),_t>>=1,ee>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==_t){_t.appendChild(K),v.add(_),_t.onpaint=se=>{let Ce=se.changedElements;for(let An of v)Ce.includes(An.image)&&(An.needsUpdate=!0)},_t.requestPaint();return}let ee;try{ee=_t.getElementImageDefaultSize(K)}catch(se){if(se.name!=="InvalidStateError")throw se;_t.requestPaint();return}let kt=Math.ceil(ee.width),Rt=Math.ceil(ee.height);if(kt===0||Rt===0)return;(Et||M.__width!==kt||M.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=kt,M.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:kt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(xt&&Et){let _t=Y(mt[0]);e.texStorage2D(i.TEXTURE_2D,qt,N,_t.width,_t.height)}for(let _t=0,ee=mt.length;_t<ee;_t++)ct=mt[_t],xt?St&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,dt,Mt,ct):e.texImage2D(i.TEXTURE_2D,_t,N,dt,Mt,ct);_.generateMipmaps=!1}else if(xt){if(Et){let _t=Y(K);e.texStorage2D(i.TEXTURE_2D,qt,N,_t.width,_t.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Mt,K)}else e.texImage2D(i.TEXTURE_2D,0,N,dt,Mt,K);P(_)&&_.mipmapsAutoUpdate===!0&&E(U),at.__version=G.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function Fe(M,_,C){if(_.image.length!==6)return;let U=he(M,_),z=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+C);let G=n.get(z);if(z.version!==G.__version||U===!0){e.activeTexture(i.TEXTURE0+C);let at=me.getPrimaries(me.workingColorSpace),J=_.colorSpace===Ui?null:me.getPrimaries(_.colorSpace),K=_.colorSpace===Ui||at===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let dt=_.isCompressedTexture||_.image[0].isCompressedTexture,Mt=_.image[0]&&_.image[0].isDataTexture,N=[];for(let Rt=0;Rt<6;Rt++)!dt&&!Mt?N[Rt]=u(_.image[Rt],!0,s.maxCubemapSize):N[Rt]=Mt?_.image[Rt].image:_.image[Rt],N[Rt]=F(_,N[Rt]);let ct=N[0],mt=r.convert(_.format,_.colorSpace),xt=r.convert(_.type),Et=w(_.internalFormat,mt,xt,_.normalized,_.colorSpace),St=_.isVideoTexture!==!0,qt=G.__version===void 0||U===!0,_t=z.dataReady,ee=b(_,ct);jt(i.TEXTURE_CUBE_MAP,_);let kt;if(_.isDepthTexture){if(Et=d(_.format===xi,_.type),qt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,ct.width,ct.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,ct.width,ct.height,0,mt,xt,null)}else if(dt){St&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Et,ct.width,ct.height);for(let Rt=0;Rt<6;Rt++){kt=N[Rt].mipmaps;for(let se=0;se<kt.length;se++){let Ce=kt[se];_.format!==Gn?mt!==null?St?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,0,0,Ce.width,Ce.height,mt,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,Et,Ce.width,Ce.height,0,Ce.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,0,0,Ce.width,Ce.height,mt,xt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,Et,Ce.width,Ce.height,0,mt,xt,Ce.data)}}}else{if(kt=_.mipmaps,St&&qt){kt.length>0&&ee++;let Rt=Y(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Et,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Mt){St?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,N[Rt].width,N[Rt].height,mt,xt,N[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,N[Rt].width,N[Rt].height,0,mt,xt,N[Rt].data);for(let se=0;se<kt.length;se++){let An=kt[se].image[Rt].image;St?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,0,0,An.width,An.height,mt,xt,An.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,Et,An.width,An.height,0,mt,xt,An.data)}}else{St?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,mt,xt,N[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,mt,xt,N[Rt]);for(let se=0;se<kt.length;se++){let Ce=kt[se];St?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,0,0,mt,xt,Ce.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,Et,mt,xt,Ce.image[Rt])}}}P(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),G.__version=z.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function Me(M,_,C,U,z,G){let at=r.convert(C.format,C.colorSpace),J=r.convert(C.type),K=w(C.internalFormat,at,J,C.normalized,C.colorSpace),dt=n.get(_),Mt=n.get(C);if(Mt.__renderTarget=_,!dt.__hasExternalTextures){let N=Math.max(1,_.width>>G),ct=Math.max(1,_.height>>G);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,G,K,N,ct,_.depth,0,at,J,null):e.texImage2D(z,G,K,N,ct,0,at,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),R(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,z,Mt.__webglTexture,0,B(_)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,z,Mt.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(M,_,C){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){let U=_.depthTexture,z=U&&U.isDepthTexture?U.type:null,G=d(_.stencilBuffer,z),at=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;R(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B(_),G,_.width,_.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,B(_),G,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,G,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,M)}else{let U=_.textures;for(let z=0;z<U.length;z++){let G=U[z],at=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=w(G.internalFormat,at,J,G.normalized,G.colorSpace);R(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B(_),K,_.width,_.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,B(_),K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(M,_,C){let U=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(_.depthTexture);z.__renderTarget=_;let G=U?_.depthTexture.image[0]:_.depthTexture.image;(!z.__webglTexture||G.width!==_.width||G.height!==_.height)&&(G.width=_.width,G.height=_.height,_.depthTexture.needsUpdate=!0),U?pt(_.depthTexture,0):wt(_.depthTexture,0);let at=z.__webglTexture,J=B(_),K=U?i.TEXTURE_CUBE_MAP_POSITIVE_X+C:i.TEXTURE_2D,dt=_.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ui)R(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,at,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,at,0);else if(_.depthTexture.format===xi)R(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,at,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(M){let _=n.get(M),C=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let U=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),U){let z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,U.removeEventListener("dispose",z)};U.addEventListener("dispose",z),_.__depthDisposeCallback=z}_.__boundDepthTexture=U}if(M.depthTexture&&!_.__autoAllocateDepthBuffer)if(C)for(let U=0;U<6;U++)Le(_.__webglFramebuffer[U],M,U);else M.texture.mipmaps.length>0?Le(_.__webglFramebuffer[0],M,0):Le(_.__webglFramebuffer,M,0);else if(C){_.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[U]),_.__webglDepthbuffer[U]===void 0)_.__webglDepthbuffer[U]=i.createRenderbuffer(),rn(_.__webglDepthbuffer[U],M,!1);else{let z=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,G)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),rn(_.__webglDepthbuffer,M,!1);else{let z=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,G)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(M,_,C){let U=n.get(M);_!==void 0&&Me(U.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&De(M)}function $t(M){let _=M.texture,C=n.get(M),U=n.get(_);M.addEventListener("dispose",$),D(M);let z=M.textures,G=M.isWebGLCubeRenderTarget===!0,at=z.length>1;if(at||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=_.version,a.memory.textures++),G){C.__webglFramebuffer=[];for(let J=0;J<6;J++)if(_.mipmaps.length>0){C.__webglFramebuffer[J]=[];for(let K=0;K<_.mipmaps.length;K++)C.__webglFramebuffer[J][K]=i.createFramebuffer()}else C.__webglFramebuffer[J]=i.createFramebuffer()}else{if(_.mipmaps.length>0){C.__webglFramebuffer=[];for(let J=0;J<_.mipmaps.length;J++)C.__webglFramebuffer[J]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(at)for(let J=0,K=z.length;J<K;J++){let dt=n.get(z[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&R(M)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let J=0;J<z.length;J++){let K=z[J];C.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[J]);let dt=r.convert(K.format,K.colorSpace),Mt=r.convert(K.type),N=w(K.internalFormat,dt,Mt,K.normalized,K.colorSpace,M.isXRRenderTarget===!0),ct=B(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,N,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,C.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(C.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),jt(i.TEXTURE_CUBE_MAP,_);for(let J=0;J<6;J++)if(_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)Me(C.__webglFramebuffer[J][K],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Me(C.__webglFramebuffer[J],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);P(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(at){for(let J=0,K=z.length;J<K;J++){let dt=z[J],Mt=n.get(dt),N=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(N=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Mt.__webglTexture),jt(N,dt),Me(C.__webglFramebuffer,M,dt,i.COLOR_ATTACHMENT0+J,N,0),P(dt)&&E(N)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(J=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,U.__webglTexture),jt(J,_),_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)Me(C.__webglFramebuffer[K],M,_,i.COLOR_ATTACHMENT0,J,K);else Me(C.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,J,0);P(_)?E(J):_.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&De(M)}function X(M){let _=M.textures;for(let C=0,U=_.length;C<U;C++){let z=_[C];if(P(z)&&z.mipmapsAutoUpdate===!0){let G=A(M),at=n.get(z).__webglTexture;e.bindTexture(G,at),E(G),e.unbindTexture()}}}let We=[];function oe(M){if(M.samples>0){if(R(M)===!1){let _=M.textures,C=M.width,U=M.height,z=i.COLOR_BUFFER_BIT,G=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(M),J=_.length>1;if(J)for(let dt=0;dt<_.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let dt=0;dt<_.length;dt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[dt]);let Mt=n.get(_[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,C,U,0,0,C,U,z,i.NEAREST),l===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+dt),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&We.push(G),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<_.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,at.__webglColorRenderbuffer[dt]);let Mt=n.get(_[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function B(M){return Math.min(s.maxSamples,M.samples)}function R(M){let _=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function V(M){let _=a.render.frame;f.get(M)!==_&&(f.set(M,_),M.update())}function F(M,_){let C=M.colorSpace,U=M.format,z=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||C!==Ir&&C!==Ui&&(me.getTransfer(C)===Ee?(U!==Gn||z!==Sn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",C)),_}function Y(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=st,this.getTextureUnits=et,this.setTextureUnits=At,this.setTexture2D=wt,this.setTexture2DArray=Ct,this.setTexture3D=Wt,this.setTextureCube=pt,this.rebindTextures=Be,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=R,this.dispose=rt}function cx(i,t){function e(n,s=Ui){let r,a=me.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===kc)return i.RGB;if(n===Gn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===zo)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===ko)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===Kr||n===jr||n===Qr||n===ta)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Ho||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Yo||n===$o||n===Zo||n===Jo||n===ea||n===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Yo)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===fl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===na||n===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,v=null,h=null,x=null,p=null,S=typeof XRWebGLBinding<"u",m=new hh,g={},u=e.getContextAttributes(),P=null,E=null,A=[],w=[],d=new Ht,b=null,D=null,I=new yn;I.viewport=new Pe;let q=new yn;q.viewport=new Pe;let $=[I,q],k=new Po,Q=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let wt=A[ut];return wt===void 0&&(wt=new Ys,A[ut]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(ut){let wt=A[ut];return wt===void 0&&(wt=new Ys,A[ut]=wt),wt.getGripSpace()},this.getHand=function(ut){let wt=A[ut];return wt===void 0&&(wt=new Ys,A[ut]=wt),wt.getHandSpace()};function ht(ut){let wt=w.indexOf(ut.inputSource);if(wt===-1)return;let Ct=A[wt];Ct!==void 0&&(Ct.update(ut.inputSource,ut.frame,c||a),Ct.dispatchEvent({type:ut.type,data:ut.inputSource}))}function j(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ft);for(let ut=0;ut<A.length;ut++){let wt=w[ut];wt!==null&&(w[ut]=null,A[ut].disconnect(wt))}Q=null,rt=null,m.reset();for(let ut in g)delete g[ut];if(t.setRenderTarget(P),x=null,h=null,v=null,s=null,E=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(d.width,d.height,!1),D!==null){let ut=D.camera;ut.fov=D.fov,ut.zoom=D.zoom,ut.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return v===null&&S&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ft),u.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(d),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Wt=null,pt=null;u.depth&&(pt=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=u.stencil?xi:ui,Wt=u.stencil?hs:si);let Xt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};v=this.getBinding(),h=v.createProjectionLayer(Xt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new Rn(h.textureWidth,h.textureHeight,{format:Gn,type:Sn,depthTexture:new ii(h.textureWidth,h.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ct={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new Rn(x.framebufferWidth,x.framebufferHeight,{format:Gn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ft(ut){for(let wt=0;wt<ut.removed.length;wt++){let Ct=ut.removed[wt],Wt=w.indexOf(Ct);Wt>=0&&(w[Wt]=null,A[Wt].disconnect(Ct))}for(let wt=0;wt<ut.added.length;wt++){let Ct=ut.added[wt],Wt=w.indexOf(Ct);if(Wt===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=w.length){w.push(Ct),Wt=Xt;break}else if(w[Xt]===null){w[Xt]=Ct,Wt=Xt;break}if(Wt===-1)break}let pt=A[Wt];pt&&pt.connect(Ct)}}function ot(ut,wt){wt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(wt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let wt=ut.near,Ct=ut.far;m.texture!==null&&(m.depthNear>0&&(wt=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),k.near=q.near=I.near=wt,k.far=q.far=I.far=Ct,(Q!==k.near||rt!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Q=k.near,rt=k.far),k.layers.mask=ut.layers.mask|6,I.layers.mask=k.layers.mask&-5,q.layers.mask=k.layers.mask&-3;let Wt=ut.parent,pt=k.cameras;ot(k,Wt);for(let Xt=0;Xt<pt.length;Xt++)ot(pt[Xt],Wt);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&ut.isPerspectiveCamera&&(D={camera:ut,fov:ut.fov,zoom:ut.zoom}),st(ut,k,Wt)};function st(ut,wt,Ct){Ct===null?ut.matrix.copy(wt.matrixWorld):(ut.matrix.copy(Ct.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(wt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(wt.projectionMatrix),ut.projectionMatrixInverse.copy(wt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=uo*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(ut){l=ut,h!==null&&(h.fixedFoveation=ut),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ut)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(ut){return g[ut]};let et=null;function At(ut,wt){if(f=wt.getViewerPose(c||a),p=wt,f!==null){let Ct=f.views;x!==null&&(t.setRenderTargetFramebuffer(E,x.framebuffer),t.setRenderTarget(E));let Wt=!1;Ct.length!==k.cameras.length&&(k.cameras.length=0,Wt=!0);for(let Ot=0;Ot<Ct.length;Ot++){let jt=Ct[Ot],he=null;if(x!==null)he=x.getViewport(jt);else{let ue=v.getViewSubImage(h,jt);he=ue.viewport,Ot===0&&(t.setRenderTargetTextures(E,ue.colorTexture,ue.depthStencilTexture),t.setRenderTarget(E))}let Yt=$[Ot];Yt===void 0&&(Yt=new yn,Yt.layers.enable(Ot),Yt.viewport=new Pe,$[Ot]=Yt),Yt.matrix.fromArray(jt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(jt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(he.x,he.y,he.width,he.height),Ot===0&&(k.matrix.copy(Yt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Wt===!0&&k.cameras.push(Yt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){v=n.getBinding();let Ot=v.getDepthInformation(Ct[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(pt&&pt.includes("camera-access")&&S){t.state.unbindTexture(),v=n.getBinding();for(let Ot=0;Ot<Ct.length;Ot++){let jt=Ct[Ot].camera;if(jt){let he=g[jt];he||(he=new zr,g[jt]=he);let Yt=v.getCameraImage(jt);he.sourceTexture=Yt}}}}for(let Ct=0;Ct<A.length;Ct++){let Wt=w[Ct],pt=A[Ct];Wt!==null&&pt!==void 0&&pt.update(Wt,wt,c||a)}et&&et(ut,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),p=null}let Kt=new md;Kt.setAnimationLoop(At),this.setAnimationLoop=function(ut){et=ut},this.dispose=function(){}}},dx=new ae,Td=new ie;Td.set(-1,0,0,0,1,0,0,0,1);function fx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,qc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,u,P,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),v(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&x(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),S(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,u,P):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let u=t.get(g),P=u.envMap,E=u.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(dx.makeRotationFromEuler(E)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Td),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,u,P){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*u,m.scale.value=P*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function v(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function x(m,g,u){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=u.texture,m.transmissionSamplerSize.value.set(u.width,u.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function S(m,g){let u=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(u.matrixWorld),m.nearDistance.value=u.shadow.camera.near,m.farDistance.value=u.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function px(i,t,e,n){let s={},r={};function a(u,P){let E=P.program;n.uniformBlockBinding(u,E,s[u.id])}function o(u,P){let E=s[u.id];E===void 0&&(p(u),E=l(u),s[u.id]=E,u.addEventListener("dispose",m));let A=P.program;n.updateUBOMapping(u,A);let w=t.render.frame;r[u.id]!==w&&(c(u),r[u.id]=w)}function l(u){let P=i.createBuffer(),E=u.__size,A=u.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(u){let P=s[u.id],E=u.uniforms,A=u.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let w=0,d=E.length;w<d;w++){let b=E[w];if(Array.isArray(b))for(let D=0,I=b.length;D<I;D++)f(b[D],w,D,A);else f(b,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(u,P,E,A){if(h(u,P,E,A)===!0){let w=u.__offset,d=u.value;if(Array.isArray(d)){let b=0;for(let D=0;D<d.length;D++){let I=d[D],q=S(I,!0);v(I,u.__data,b),b+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else v(d,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,u.__data)}}function v(u,P,E){typeof u=="number"||typeof u=="boolean"?P[E]=u:u.isMatrix3?(P[E]=u.elements[0],P[E+1]=u.elements[1],P[E+2]=u.elements[2],P[E+3]=0,P[E+4]=u.elements[3],P[E+5]=u.elements[4],P[E+6]=u.elements[5],P[E+7]=0,P[E+8]=u.elements[6],P[E+9]=u.elements[7],P[E+10]=u.elements[8],P[E+11]=0):ArrayBuffer.isView(u)?P.set(u.subarray(0,P.length-E),E):u.toArray(P,E)}function h(u,P,E,A){let w=u.value,d=P+"_"+E;if(Array.isArray(w)){A[d]===void 0&&(A[d]=[]);let b=A[d],D=!1;for(let I=0;I<w.length;I++)x(w[I],b,I)===!0&&(D=!0);return D}return x(w,A,d)}function x(u,P,E){if(P[E]===void 0)return typeof u=="number"||typeof u=="boolean"?P[E]=u:ArrayBuffer.isView(u)?P[E]=u.slice():P[E]=u.clone(),!0;{let A=P[E];if(typeof u=="number"||typeof u=="boolean"){if(A!==u)return P[E]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(A.equals(u)===!1)return A.copy(u),!0}}return!1}function p(u){let P=u.uniforms,E=0,A=16;for(let d=0,b=P.length;d<b;d++){let D=Array.isArray(P[d])?P[d]:[P[d]];for(let I=0,q=D.length;I<q;I++){let $=D[I],k=Array.isArray($.value)?$.value:[$.value],Q=Array.isArray(P[d])||Array.isArray($.value),rt=E;for(let j=0,ft=k.length;j<ft;j++){let ot=k[j],st=S(ot,Q),et=E%A,At=et%st.boundary,Kt=et+At;E+=At,Kt!==0&&A-Kt<st.storage&&(E+=A-Kt),j===0&&(rt=E),E+=st.storage}let ht=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new ht((E-rt)/Float32Array.BYTES_PER_ELEMENT),$.__offset=rt}}let w=E%A;return w>0&&(E+=A-w),u.__size=E,u.__cache={},this}function S(u,P){let E={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(E.boundary=4,E.storage=4):u.isVector2?(E.boundary=8,E.storage=8):u.isVector3||u.isColor?(E.boundary=16,E.storage=12):u.isVector4?(E.boundary=16,E.storage=16):u.isMatrix3?(E.boundary=16,E.storage=48):u.isMatrix4?(E.boundary=16,E.storage=64):u.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(E.boundary=16,E.storage=u.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",u),P===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(u){let P=u.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function g(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}return{bind:a,update:o,dispose:g}}var mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function gx(){return _i===null&&(_i=new Ur(mx,16,16,Ji,kn),_i.name="DFG_LUT",_i.minFilter=on,_i.magFilter=on,_i.wrapS=ci,_i.wrapT=ci,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Tl=class{constructor(t={}){let{canvas:e=Ou(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:h=!1,outputBufferType:x=Sn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let S=x,m=new Set([Go,ko,zo]),g=new Set([Sn,si,ar,hs,Uo,Oo]),u=new Uint32Array(4),P=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,d=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,q=!1,$=null,k=null,Q=null,rt=null;this._outputColorSpace=hn;let ht=0,j=0,ft=null,ot=-1,st=null,et=new Pe,At=new Pe,Kt=null,ut=new Ft(0),wt=0,Ct=e.width,Wt=e.height,pt=1,Xt=null,ce=null,Ot=new Pe(0,0,Ct,Wt),jt=new Pe(0,0,Ct,Wt),he=!1,Yt=new Wi,ue=new go,ve=!1,Fe=!1,Me=new ae,rn=new Z,Le=new Pe,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function $t(){return ft===null?pt:1}let X=n;function We(T,W){return e.getContext(T,W)}let oe,B,R,V,F,Y,M,_,C,U,z,G,at,J,K,dt,Mt,N,ct,mt,xt,Et,St;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),X===null){let W="webgl2";if(X=We(W,T),X===null)throw We(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(T){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Jt("WebGLRenderer: "+T.message),T}function qt(){oe=new Eg(X),oe.init(),xt=new cx(X,oe),B=new gg(X,oe,t,xt),R=new ox(X,oe),B.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),k=X.createFramebuffer(),Q=X.createFramebuffer(),rt=X.createFramebuffer(),V=new Ig(X),F=new Y0,Y=new lx(X,oe,R,F,B,xt,V),M=new Ag(I),_=new Rf(X),Et=new pg(X,_),C=new Cg(X,_,V,Et),U=new Lg(X,C,_,Et,V),N=new Pg(X,B,Y),K=new xg(F),z=new q0(I,M,oe,B,Et,K),G=new fx(I,F),at=new Z0,J=new ex(oe),Mt=new fg(I,M,R,U,p,l),dt=new ax(I,U,B),St=new px(X,V,B,R),ct=new mg(X,oe,V),mt=new Rg(X,oe,V),V.programs=z.programs,I.capabilities=B,I.extensions=oe,I.properties=F,I.renderLists=at,I.shadowMap=dt,I.state=R,I.info=V}S!==Sn&&(D=new Fg(S,e.width,e.height,o,s,r));let _t=new uh(I,X);this.xr=_t,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let T=oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(T){T===void 0||T===pt||(pt=T,this.setSize(Ct,Wt,!1))},this.getSize=function(T){return T.set(Ct,Wt)},this.setSize=function(T,W,lt=!0){if(_t.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=T,Wt=W,e.width=Math.floor(T*pt),e.height=Math.floor(W*pt),lt===!0&&(e.style.width=T+"px",e.style.height=W+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(Ct*pt,Wt*pt).floor()},this.setDrawingBufferSize=function(T,W,lt){Ct=T,Wt=W,pt=lt,e.width=Math.floor(T*lt),e.height=Math.floor(W*lt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(S===Sn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(et)},this.getViewport=function(T){return T.copy(Ot)},this.setViewport=function(T,W,lt,tt){T.isVector4?Ot.set(T.x,T.y,T.z,T.w):Ot.set(T,W,lt,tt),R.viewport(et.copy(Ot).multiplyScalar($t()).round())},this.getScissor=function(T){return T.copy(jt)},this.setScissor=function(T,W,lt,tt){T.isVector4?jt.set(T.x,T.y,T.z,T.w):jt.set(T,W,lt,tt),R.scissor(At.copy(jt).multiplyScalar($t()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(T){R.setScissorTest(he=T)},this.setOpaqueSort=function(T){Xt=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,lt=!0){let tt=0;if(T){let it=!1;if(ft!==null){let Tt=ft.texture.format;it=m.has(Tt)}if(it){let Tt=ft.texture.type,Dt=g.has(Tt),bt=Mt.getClearColor(),It=Mt.getClearAlpha(),Gt=bt.r,Zt=bt.g,de=bt.b;Dt?(u[0]=Gt,u[1]=Zt,u[2]=de,u[3]=It,X.clearBufferuiv(X.COLOR,0,u)):(P[0]=Gt,P[1]=Zt,P[2]=de,P[3]=It,X.clearBufferiv(X.COLOR,0,P))}else tt|=X.COLOR_BUFFER_BIT}W&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),$=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),D!==null&&D.dispose(),Mt.dispose(),at.dispose(),J.dispose(),Y.dispose(),F.dispose(),M.dispose(),U.dispose(),C.dispose(),Et.dispose(),St.dispose(),z.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",fr),_t.removeEventListener("sessionend",fa),Mi.stop()};function ee(T){T.preventDefault(),Lr("WebGLRenderer: Context Lost."),q=!0}function kt(){Lr("WebGLRenderer: Context Restored."),q=!1;let T=V.autoReset,W=dt.enabled,lt=dt.autoUpdate,tt=dt.needsUpdate,it=dt.type;qt(),V.autoReset=T,dt.enabled=W,dt.autoUpdate=lt,dt.needsUpdate=tt,dt.type=it}function Rt(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let W=T.target;W.removeEventListener("dispose",se),Ce(W)}function Ce(T){An(T),F.remove(T)}function An(T){let W=F.get(T).programs;W!==void 0&&(W.forEach(function(lt){z.releaseProgram(lt)}),(T.isShaderMaterial||T.isNodeMaterial)&&z.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,lt,tt,it,Tt){W===null&&(W=De);let Dt=it.isMesh&&it.matrixWorld.determinantAffine()<0,bt=gs(T,W,lt,tt,it);R.setMaterial(tt,Dt);let It=lt.index,Gt=1;if(tt.wireframe===!0){if(It=C.getWireframeAttribute(lt),It===void 0)return;Gt=2}let Zt=lt.drawRange,de=lt.attributes.position,zt=Zt.start*Gt,re=(Zt.start+Zt.count)*Gt;Tt!==null&&(zt=Math.max(zt,Tt.start*Gt),re=Math.min(re,(Tt.start+Tt.count)*Gt)),It!==null?(zt=Math.max(zt,0),re=Math.min(re,It.count)):de!=null&&(zt=Math.max(zt,0),re=Math.min(re,de.count));let we=re-zt;if(we<0||we===1/0)return;Et.setup(it,tt,bt,lt,It);let pe,fe=ct;if(It!==null&&(pe=_.get(It),fe=mt,fe.setIndex(pe)),it.isMesh)tt.wireframe===!0?(R.setLineWidth(tt.wireframeLinewidth*$t()),fe.setMode(X.LINES)):fe.setMode(X.TRIANGLES);else if(it.isLine){let je=tt.linewidth;je===void 0&&(je=1),R.setLineWidth(je*$t()),it.isLineSegments?fe.setMode(X.LINES):it.isLineLoop?fe.setMode(X.LINE_LOOP):fe.setMode(X.LINE_STRIP)}else it.isPoints?fe.setMode(X.POINTS):it.isSprite&&fe.setMode(X.TRIANGLES);if(it.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))fe.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let je=it._multiDrawStarts,Ut=it._multiDrawCounts,Ye=it._multiDrawCount,xe=It?_.get(It).bytesPerElement:1,bi=F.get(tt).currentProgram.getUniforms();for(let Qe=0;Qe<Ye;Qe++)bi.setValue(X,"_gl_DrawID",Qe),fe.render(je[Qe]/xe,Ut[Qe])}else if(it.isInstancedMesh)fe.renderInstances(zt,we,it.count);else if(lt.isInstancedBufferGeometry){let je=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Ut=Math.min(lt.instanceCount,je);fe.renderInstances(zt,we,Ut)}else fe.render(zt,we)};function Ki(T,W,lt,tt){$!==null&&T.isNodeMaterial&&$.setObject(tt,T),ve===!0&&K.setState(T,lt,!1),T.transparent===!0&&T.side===Yn&&T.forceSinglePass===!1?(T.side=Pn,T.needsUpdate=!0,mn(T,W,tt),T.side=$i,T.needsUpdate=!0,mn(T,W,tt),T.side=Yn):mn(T,W,tt)}this.compile=function(T,W,lt=null){lt===null&&(lt=T),$!==null&&$.renderStart(T,W,lt),w=J.get(lt),w.init(W),b.push(w),lt.traverseVisible(function(it){it.isLight&&it.layers.test(W.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),T!==lt&&T.traverseVisible(function(it){it.isLight&&it.layers.test(W.layers)&&(w.pushLight(it),it.castShadow&&w.pushShadow(it))}),w.setupLights(),$!==null&&$.updateLights(w.state.lightsArray),Fe=this.localClippingEnabled,ve=K.init(this.clippingPlanes,Fe),ve===!0&&K.setGlobalState(this.clippingPlanes,W),$!==null&&dt.render(w.state.shadowsArray,lt,W);let tt=new Set;return T.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Tt=it.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){let bt=Tt[Dt];Ki(bt,lt,W,it),tt.add(bt)}else Ki(Tt,lt,W,it),tt.add(Tt)}),w=b.pop(),$!==null&&$.renderEnd(),tt},this.compileAsync=function(T,W,lt=null){let tt=this.compile(T,W,lt);return new Promise(it=>{function Tt(){if(tt.forEach(function(Dt){let It=F.get(Dt).currentProgram;(It===void 0||It.isReady())&&tt.delete(Dt)}),tt.size===0){it(T);return}setTimeout(Tt,10)}oe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let dr=null;function ri(T){dr&&dr(T)}function fr(){Mi.stop()}function fa(){Mi.start()}let Mi=new md;Mi.setAnimationLoop(ri),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(T){dr=T,_t.setAnimationLoop(T),T===null?Mi.stop():Mi.start()},_t.addEventListener("sessionstart",fr),_t.addEventListener("sessionend",fa),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;$!==null&&$.renderStart(T,W);let lt=_t.enabled===!0&&_t.isPresenting===!0,tt=D!==null&&(ft===null||lt)&&D.begin(I,ft);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(W),W=_t.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,W,ft),w=J.get(T,b.length),w.init(W),w.state.textureUnits=Y.getTextureUnits(),b.push(w),Me.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ue.setFromArrayCamera(W):Yt.setFromProjectionMatrix(Me,Hn,W.reversedDepth),Fe=this.localClippingEnabled,ve=K.init(this.clippingPlanes,Fe),A=at.get(T,d.length),A.init(),d.push(A),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Dt=I.xr.getDepthSensingMesh();Dt!==null&&pr(Dt,W,-1/0,I.sortObjects)}pr(T,W,0,I.sortObjects),A.finish(),$!==null&&$.updateLights(w.state.lightsArray),I.sortObjects===!0&&A.sort(Xt,ce),Be=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Be&&Mt.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&K.beginShadows();let it=w.state.shadowsArray;if(dt.render(it,T,W),ve===!0&&K.endShadows(),(tt&&D.hasRenderPass())===!1){let Dt=A.opaque,bt=A.transmissive;if(w.setupLights(),W.isArrayCamera){let It=W.cameras;if(bt.length>0)for(let Gt=0,Zt=It.length;Gt<Zt;Gt++){let de=It[Gt];ma(Dt,bt,T,de)}Be&&Mt.render(T);for(let Gt=0,Zt=It.length;Gt<Zt;Gt++){let de=It[Gt];pa(A,T,de,de.viewport)}}else bt.length>0&&ma(Dt,bt,T,W),Be&&Mt.render(T),pa(A,T,W)}ft!==null&&j===0&&(Y.updateMultisampleRenderTarget(ft),Y.updateRenderTargetMipmap(ft)),tt&&D.end(I),T.isScene===!0&&T.onAfterRender(I,T,W),Et.resetDefaultState(),ot=-1,st=null,b.pop(),b.length>0?(w=b[b.length-1],Y.setTextureUnits(w.state.textureUnits),ve===!0&&K.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,$!==null&&$.renderEnd()};function pr(T,W,lt,tt){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)lt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Dt=W.isArrayCamera?ue:Yt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){tt&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let bt=U.update(T),It=T.material;It.visible&&A.push(T,bt,It,lt,Le.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){let Dt=W.isArrayCamera?ue:Yt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){let bt=U.update(T),It=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Le.copy(bt.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(It)){let Gt=bt.groups;for(let Zt=0,de=Gt.length;Zt<de;Zt++){let zt=Gt[Zt],re=It[zt.materialIndex];re&&re.visible&&A.push(T,bt,re,lt,Le.z,zt,W)}}else It.visible&&A.push(T,bt,It,lt,Le.z,null,W)}}}let Tt=T.children;for(let Dt=0,bt=Tt.length;Dt<bt;Dt++)pr(Tt[Dt],W,lt,tt)}function pa(T,W,lt,tt){let{opaque:it,transmissive:Tt,transparent:Dt}=T;w.setupLightsView(lt),ve===!0&&K.setGlobalState(I.clippingPlanes,lt),tt&&R.viewport(et.copy(tt)),it.length>0&&Si(it,W,lt),Tt.length>0&&Si(Tt,W,lt),Dt.length>0&&Si(Dt,W,lt),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function ma(T,W,lt,tt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[tt.id]===void 0){let zt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[tt.id]=new Rn(1,1,{generateMipmaps:!0,type:zt?kn:Sn,minFilter:Ni,samples:Math.max(4,B.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Tt=w.state.transmissionRenderTarget[tt.id],Dt=tt.viewport||et;Tt.setSize(Dt.z*I.transmissionResolutionScale,Dt.w*I.transmissionResolutionScale);let bt=I.getRenderTarget(),It=I.getActiveCubeFace(),Gt=I.getActiveMipmapLevel();I.setRenderTarget(Tt),I.getClearColor(ut),wt=I.getClearAlpha(),wt<1&&I.setClearColor(16777215,.5),I.clear(),Be&&Mt.render(lt);let Zt=I.toneMapping;I.toneMapping=$n;let de=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),w.setupLightsView(tt),ve===!0&&K.setGlobalState(I.clippingPlanes,tt),Si(T,lt,tt),Y.updateMultisampleRenderTarget(Tt),Y.updateRenderTargetMipmap(Tt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let re=0,we=W.length;re<we;re++){let pe=W[re],{object:fe,geometry:je,material:Ut,group:Ye}=pe;if(Ut.side===Yn&&fe.layers.test(tt.layers)){let xe=Ut.side;Ut.side=Pn,Ut.needsUpdate=!0,ai(fe,lt,tt,je,Ut,Ye),Ut.side=xe,Ut.needsUpdate=!0,zt=!0}}zt===!0&&(Y.updateMultisampleRenderTarget(Tt),Y.updateRenderTargetMipmap(Tt))}I.setRenderTarget(bt,It,Gt),I.setClearColor(ut,wt),de!==void 0&&(tt.viewport=de),I.toneMapping=Zt}function Si(T,W,lt){let tt=W.isScene===!0?W.overrideMaterial:null;for(let it=0,Tt=T.length;it<Tt;it++){let Dt=T[it],{object:bt,geometry:It,group:Gt}=Dt,Zt=Dt.material;Zt.allowOverride===!0&&tt!==null&&(Zt=tt),bt.layers.test(lt.layers)&&ai(bt,W,lt,It,Zt,Gt)}}function ai(T,W,lt,tt,it,Tt){$!==null&&it.isNodeMaterial&&$.setObject(T,it),T.onBeforeRender(I,W,lt,tt,it,Tt),T.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),it.onBeforeRender(I,W,lt,tt,T,Tt),it.transparent===!0&&it.side===Yn&&it.forceSinglePass===!1?(it.side=Pn,it.needsUpdate=!0,I.renderBufferDirect(lt,W,tt,it,T,Tt),it.side=$i,it.needsUpdate=!0,I.renderBufferDirect(lt,W,tt,it,T,Tt),it.side=Yn):I.renderBufferDirect(lt,W,tt,it,T,Tt),T.onAfterRender(I,W,lt,tt,it,Tt)}function mr(T){let W=0;for(let lt of T)lt.texture!==null&&W++;return W}function mn(T,W,lt){W.isScene!==!0&&(W=De);let tt=F.get(T),it=w.state.lights,Tt=w.state.shadowsArray,Dt=it.state.version,bt=z.getParameters(T,it.state,Tt,W,lt,w.state.lightProbeGridArray),It=z.getProgramCacheKey(bt),Gt=tt.programs;tt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,tt.fog=W.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;tt.envMap=M.get(T.envMap||tt.environment,Zt),tt.envMapRotation=tt.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",se),Gt=new Map,tt.programs=Gt,tt.programVariants=new Map);let de=Gt.get(It);if(de!==void 0){if(tt.currentProgram===de&&tt.lightsStateVersion===Dt)return ms(T,bt),de}else bt.uniforms=z.getUniforms(T),$!==null&&T.isNodeMaterial&&$.build(T,lt,bt),T.onBeforeCompile(bt,I),de=z.acquireProgram(bt,It),Gt.set(It,de),tt.uniforms=bt.uniforms;let zt=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(zt.clippingPlanes=K.uniform),ms(T,bt),tt.needsLights=xa(T),tt.lightsStateVersion=Dt,tt.needsLights&&(zt.ambientLightColor.value=it.state.ambient,zt.sunLights.value=it.state.sun,zt.sunLightShadows.value=it.state.sunShadow,zt.directionalLights.value=it.state.directional,zt.directionalLightShadows.value=it.state.directionalShadow,zt.spotLights.value=it.state.spot,zt.spotLightShadows.value=it.state.spotShadow,zt.rectAreaLights.value=it.state.rectArea,zt.ltc_1.value=it.state.rectAreaLTC1,zt.ltc_2.value=it.state.rectAreaLTC2,zt.pointLights.value=it.state.point,zt.pointLightShadows.value=it.state.pointShadow,zt.hemisphereLights.value=it.state.hemi,zt.sunShadowMatrix.value=it.state.sunShadowMatrix,zt.sunShadowCascade.value=it.state.sunShadowCascade,zt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,zt.spotLightMatrix.value=it.state.spotLightMatrix,zt.spotLightMap.value=it.state.spotLightMap,zt.pointShadowMatrix.value=it.state.pointShadowMatrix),tt.numLightProbeGrids=mr(w.state.lightProbeGridArray),tt.currentProgram=de,tt.uniformsList=null,de}function ga(T,W,lt,tt,it){let Tt=F.get(T),Dt=Tt.currentProgram.id+","+tt+","+it,bt=Tt.programVariants.get(Dt);return bt===void 0?(bt=mn(T,W,lt),Tt.programVariants.set(Dt,bt)):(Tt.currentProgram=bt,Tt.uniformsList=null,Tt.outputColorSpace=tt,Tt.toneMapping=it),bt}function Jn(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=or.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function ms(T,W){let lt=F.get(T);lt.outputColorSpace=W.outputColorSpace,lt.batching=W.batching,lt.batchingColor=W.batchingColor,lt.instancing=W.instancing,lt.instancingColor=W.instancingColor,lt.instancingMorph=W.instancingMorph,lt.skinning=W.skinning,lt.morphTargets=W.morphTargets,lt.morphNormals=W.morphNormals,lt.morphColors=W.morphColors,lt.morphTargetsCount=W.morphTargetsCount,lt.numClippingPlanes=W.numClippingPlanes,lt.numIntersection=W.numClipIntersection,lt.vertexAlphas=W.vertexAlphas,lt.vertexTangents=W.vertexTangents,lt.toneMapping=W.toneMapping}function gs(T,W,lt,tt,it){W.isScene!==!0&&(W=De),Y.resetTextureUnits();let Tt=W.fog,Dt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?W.environment:null,bt=ft===null?I.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:me.workingColorSpace,It=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Gt=M.get(tt.envMap||Dt,It),Zt=tt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,de=!!lt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),zt=!!lt.morphAttributes.position,re=!!lt.morphAttributes.normal,we=!!lt.morphAttributes.color,pe=$n;tt.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(pe=I.toneMapping);let fe=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,je=fe!==void 0?fe.length:0,Ut=F.get(tt),Ye=w.state.lights;if(ve===!0&&(Fe===!0||T!==st)){let Se=T===st&&tt.id===ot;K.setState(tt,T,Se)}let xe=!1,bi=!1;tt.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Ye.state.version||it.isBatchedMesh&&Ut.batching===!1||!it.isBatchedMesh&&Ut.batching===!0||it.isBatchedMesh&&Ut.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Ut.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Ut.instancing===!1||!it.isInstancedMesh&&Ut.instancing===!0||it.isSkinnedMesh&&Ut.skinning===!1||!it.isSkinnedMesh&&Ut.skinning===!0||it.isInstancedMesh&&Ut.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ut.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ut.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ut.instancingMorph===!1&&it.morphTexture!==null||Ut.envMap!==Gt||tt.fog===!0&&Ut.fog!==Tt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==K.numPlanes||Ut.numIntersection!==K.numIntersection)||Ut.vertexAlphas!==Zt||Ut.vertexTangents!==de||Ut.morphTargets!==zt||Ut.morphNormals!==re||Ut.morphColors!==we||Ut.morphTargetsCount!==je||Ut.numLightProbeGrids!==mr(w.state.lightProbeGridArray)?xe=!0:(Ut.outputColorSpace!==bt||Ut.toneMapping!==pe)&&(bi=!0):(xe=!0,Ut.__version=tt.version);let Qe=Ut.currentProgram;(xe===!0||bi===!0)&&(Qe=bi===!0?ga(tt,W,it,bt,pe):mn(tt,W,it),$&&tt.isNodeMaterial&&$.onUpdateProgram(tt,Qe,Ut));let ji=!1,tn=!1,gn=!1,_e=Qe.getUniforms(),ze=Ut.uniforms;if(R.useProgram(Qe.program)&&(ji=!0,tn=!0,gn=!0),tt.id!==ot&&(ot=tt.id,tn=!0),ji||st!==T){R.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(X,"projectionMatrix",T.projectionMatrix),_e.setValue(X,"viewMatrix",T.matrixWorldInverse);let ke=_e.map.cameraPosition;ke!==void 0&&ke.setValue(X,rn.setFromMatrixPosition(T.matrixWorld)),B.logarithmicDepthBuffer&&_e.setValue(X,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&_e.setValue(X,"isOrthographic",T.isOrthographicCamera===!0),st!==T&&(st=T,tn=!0,gn=!0)}if(Ut.needsLights&&(Ye.state.sunShadowMap.length>0&&_e.setValue(X,"sunShadowMap",Ye.state.sunShadowMap,Y),Ye.state.directionalShadowMap.length>0&&_e.setValue(X,"directionalShadowMap",Ye.state.directionalShadowMap,Y),Ye.state.spotShadowMap.length>0&&_e.setValue(X,"spotShadowMap",Ye.state.spotShadowMap,Y),Ye.state.pointShadowMap.length>0&&_e.setValue(X,"pointShadowMap",Ye.state.pointShadowMap,Y)),it.isSkinnedMesh){_e.setOptional(X,it,"bindMatrix"),_e.setOptional(X,it,"bindMatrixInverse");let Se=it.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),_e.setValue(X,"boneTexture",Se.boneTexture,Y))}it.isBatchedMesh&&(_e.setOptional(X,it,"batchingTexture"),_e.setValue(X,"batchingTexture",it._matricesTexture,Y),_e.setOptional(X,it,"batchingIdTexture"),_e.setValue(X,"batchingIdTexture",it._indirectTexture,Y),_e.setOptional(X,it,"batchingColorTexture"),it._colorsTexture!==null&&_e.setValue(X,"batchingColorTexture",it._colorsTexture,Y));let En=lt.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&N.update(it,lt,Qe),(tn||Ut.receiveShadow!==it.receiveShadow)&&(Ut.receiveShadow=it.receiveShadow,_e.setValue(X,"receiveShadow",it.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&W.environment!==null&&(ze.envMapIntensity.value=W.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=gx()),tn){if(_e.setValue(X,"toneMappingExposure",I.toneMappingExposure),Ut.needsLights&&Fl(ze,gn),Tt&&tt.fog===!0&&G.refreshFogUniforms(ze,Tt),G.refreshMaterialUniforms(ze,tt,pt,Wt,w.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Se=E,ke=0;for(let ne of w.state.lightProbeGridArray)ne.texture!==null&&(Se.textures[ke]=ne.texture,Se.min[ke]=ne.boundingBox.min,Se.max[ke]=ne.boundingBox.max,Se.resolution[ke]=ne.resolution,Se.intensity[ke]=ne.intensity,ke++);for(let ne in Se)Se[ne].length=ke;ze.probesSH.value=Se.textures,ze.probesMin.value=Se.min,ze.probesMax.value=Se.max,ze.probesResolution.value=Se.resolution,ze.probesIntensity.value=Se.intensity}or.upload(X,Jn(Ut),ze,Y)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(or.upload(X,Jn(Ut),ze,Y),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&_e.setValue(X,"center",it.center),_e.setValue(X,"modelViewMatrix",it.modelViewMatrix),_e.setValue(X,"normalMatrix",it.normalMatrix),_e.setValue(X,"modelMatrix",it.matrixWorld),tt.uniformsGroups!==void 0){let Se=tt.uniformsGroups;for(let ke=0,ne=Se.length;ke<ne;ke++){let _a=Se[ke];St.update(_a,Qe),St.bind(_a,Qe)}}return Qe}function Fl(T,W){T.ambientLightColor.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function xa(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(T,W,lt){let tt=F.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),F.get(T.texture).__webglTexture=W,F.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:lt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let lt=F.get(T);lt.__webglFramebuffer=W,lt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,lt=0){ft=T,ht=W,j=lt;let tt=null,it=!1,Tt=!1;if(T){let bt=F.get(T);if(bt.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(X.FRAMEBUFFER,bt.__webglFramebuffer),et.copy(T.viewport),At.copy(T.scissor),Kt=T.scissorTest,R.viewport(et),R.scissor(At),R.setScissorTest(Kt),ot=-1;return}else if(bt.__webglFramebuffer===void 0)Y.setupRenderTarget(T);else if(bt.__hasExternalTextures)Y.rebindTextures(T,F.get(T.texture).__webglTexture,F.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(bt.__boundDepthTexture!==Zt){if(Zt!==null&&F.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let Gt=F.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[W])?tt=Gt[W][lt]:tt=Gt[W],it=!0):T.samples>0&&Y.useMultisampledRTT(T)===!1?tt=F.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?tt=Gt[lt]:tt=Gt,et.copy(T.viewport),At.copy(T.scissor),Kt=T.scissorTest}else et.copy(Ot).multiplyScalar(pt).round(),At.copy(jt).multiplyScalar(pt).round(),Kt=he;if(lt!==0&&(tt=k),R.bindFramebuffer(X.FRAMEBUFFER,tt)&&R.drawBuffers(T,tt),R.viewport(et),R.scissor(At),R.setScissorTest(Kt),it){let bt=F.get(T.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,bt.__webglTexture,lt)}else if(Tt){let bt=W;for(let It=0;It<T.textures.length;It++){let Gt=F.get(T.textures[It]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+It,Gt.__webglTexture,lt,bt)}}else if(T!==null&&lt!==0){let bt=F.get(T.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,bt.__webglTexture,lt)}ot=-1};function gr(T){let W=F.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=B.textureFormatReadable(T.format),W.__typeReadable=B.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,lt,tt,it,Tt,Dt,bt=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=F.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),Array.isArray(It)&&(It=It[0]),It){let Gt=R.getBoundFramebuffer(X.READ_FRAMEBUFFER);R.bindFramebuffer(X.READ_FRAMEBUFFER,It);try{let Zt=T.textures[bt],de=Zt.format,zt=Zt.type;T.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);let re=gr(Zt);if(re.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-tt&&lt>=0&&lt<=T.height-it&&X.readPixels(W,lt,tt,it,xt.convert(de),xt.convert(zt),Tt)}finally{R.bindFramebuffer(X.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,W,lt,tt,it,Tt,Dt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=F.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),Array.isArray(It)&&(It=It[0]),It)if(W>=0&&W<=T.width-tt&&lt>=0&&lt<=T.height-it){let Gt=R.getBoundFramebuffer(X.READ_FRAMEBUFFER);R.bindFramebuffer(X.READ_FRAMEBUFFER,It);let Zt=T.textures[bt],de=Zt.format,zt=Zt.type;T.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);let re=gr(Zt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,we),X.bufferData(X.PIXEL_PACK_BUFFER,Tt.byteLength,X.STREAM_READ),X.readPixels(W,lt,tt,it,xt.convert(de),xt.convert(zt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(X.READ_FRAMEBUFFER,Gt);let pe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await zu(X,pe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,we),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Tt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(we),X.deleteSync(pe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,lt=0){let tt=Math.pow(2,-lt),it=Math.floor(T.image.width*tt),Tt=Math.floor(T.image.height*tt),Dt=W!==null?W.x:0,bt=W!==null?W.y:0;Y.setTexture2D(T,0),R.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,lt,0,0,Dt,bt,it,Tt),R.unbindTexture()},this.copyTextureToTexture=function(T,W,lt=null,tt=null,it=0,Tt=0){let Dt,bt,It,Gt,Zt,de,zt,re,we,pe=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if(lt!==null)Dt=lt.max.x-lt.min.x,bt=lt.max.y-lt.min.y,It=lt.isBox3?lt.max.z-lt.min.z:1,Gt=lt.min.x,Zt=lt.min.y,de=lt.isBox3?lt.min.z:0;else{let _e=Math.pow(2,-it);Dt=Math.floor(T.width*_e),bt=Math.floor(T.height*_e),T.isDataArrayTexture?It=pe.depth:T.isData3DTexture?It=Math.floor(pe.depth*_e):It=1,Gt=0,Zt=0,de=0}tt!==null?(zt=tt.x,re=tt.y,we=tt.z):(zt=0,re=0,we=0);let fe=xt.convert(W.format),je=xt.convert(W.type),Ut;W.isData3DTexture?(Y.setTexture3D(W,0),Ut=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Y.setTexture2DArray(W,0),Ut=X.TEXTURE_2D_ARRAY):(Y.setTexture2D(W,0),Ut=X.TEXTURE_2D),R.activeTexture(X.TEXTURE0),R.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),R.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),R.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Ye=R.getParameter(X.UNPACK_ROW_LENGTH),xe=R.getParameter(X.UNPACK_IMAGE_HEIGHT),bi=R.getParameter(X.UNPACK_SKIP_PIXELS),Qe=R.getParameter(X.UNPACK_SKIP_ROWS),ji=R.getParameter(X.UNPACK_SKIP_IMAGES);R.pixelStorei(X.UNPACK_ROW_LENGTH,pe.width),R.pixelStorei(X.UNPACK_IMAGE_HEIGHT,pe.height),R.pixelStorei(X.UNPACK_SKIP_PIXELS,Gt),R.pixelStorei(X.UNPACK_SKIP_ROWS,Zt),R.pixelStorei(X.UNPACK_SKIP_IMAGES,de);let tn=T.isDataArrayTexture||T.isData3DTexture,gn=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let _e=F.get(T),ze=F.get(W),En=F.get(_e.__renderTarget),Se=F.get(ze.__renderTarget);R.bindFramebuffer(X.READ_FRAMEBUFFER,En.__webglFramebuffer),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ke=0;ke<It;ke++)tn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,F.get(T).__webglTexture,it,de+ke),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,F.get(W).__webglTexture,Tt,we+ke)),X.blitFramebuffer(Gt,Zt,Gt+Dt,Zt+bt,zt,re,zt+Dt,re+bt,X.DEPTH_BUFFER_BIT,X.NEAREST);R.bindFramebuffer(X.READ_FRAMEBUFFER,null),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(it!==0||T.isRenderTargetTexture||F.has(T)){let _e=F.get(T),ze=F.get(W);R.bindFramebuffer(X.READ_FRAMEBUFFER,Q),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,rt);for(let En=0;En<It;En++)tn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,_e.__webglTexture,it,de+En):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,_e.__webglTexture,it),gn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ze.__webglTexture,Tt,we+En):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ze.__webglTexture,Tt),it!==0?X.blitFramebuffer(Gt,Zt,Gt+Dt,Zt+bt,zt,re,zt+Dt,re+bt,X.COLOR_BUFFER_BIT,X.NEAREST):gn?X.copyTexSubImage3D(Ut,Tt,zt,re,we+En,Gt,Zt,Dt,bt):X.copyTexSubImage2D(Ut,Tt,zt,re,Gt,Zt,Dt,bt);R.bindFramebuffer(X.READ_FRAMEBUFFER,null),R.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else gn?T.isDataTexture||T.isData3DTexture?X.texSubImage3D(Ut,Tt,zt,re,we,Dt,bt,It,fe,je,pe.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Ut,Tt,zt,re,we,pe.width,pe.height,It,fe,pe.data):X.texSubImage3D(Ut,Tt,zt,re,we,Dt,bt,It,fe,je,pe):T.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Tt,zt,re,Dt,bt,fe,je,pe.data):T.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Tt,zt,re,pe.width,pe.height,fe,pe.data):X.texSubImage2D(X.TEXTURE_2D,Tt,zt,re,Dt,bt,fe,je,pe);R.pixelStorei(X.UNPACK_ROW_LENGTH,Ye),R.pixelStorei(X.UNPACK_IMAGE_HEIGHT,xe),R.pixelStorei(X.UNPACK_SKIP_PIXELS,bi),R.pixelStorei(X.UNPACK_SKIP_ROWS,Qe),R.pixelStorei(X.UNPACK_SKIP_IMAGES,ji),Tt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Ut),R.unbindTexture()},this.initRenderTarget=function(T){F.get(T).__webglFramebuffer===void 0&&Y.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Y.setTextureCube(T,0):T.isData3DTexture?Y.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Y.setTexture2DArray(T,0):Y.setTexture2D(T,0),R.unbindTexture()},this.resetState=function(){ht=0,j=0,ft=null,R.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Zn=14,ur=8;function Ad(i,{WORDS:t,C:e,cx:n,gy:s,cvt:r,z0:a=-46,gap:o=3.1}){let l=new Oe(1,1,1),c=Zn*ur,f=[],v=new ae,h=new Z,x=new Je,p=new ln,S=new Z,m=[e.b,e.y,e.r,e.g,e.p,"#F6F0E0"],g=["#2146B8","#D9A800","#CF3524","#0F9F4B","#E069CC","#D8CFB8"];[null,...t].forEach((A,w)=>{let d=a-w*o,b=n(d),D=s(d),I=A?(w-1)%5:5,q=I==0||I==2?"#fff":e.ink,$=r(420,240,(et,At,Kt)=>{et.fillStyle=m[I],et.fillRect(0,0,At,Kt);for(let jt=0;jt<ur;jt++)for(let he=0;he<Zn;he++){let Yt=he*30,ue=jt*30;for(let ve=0;ve<7;ve++){let Fe=Math.sin(he*91.7+jt*47.3+ve*13.1+w)*43758.5,Me=Fe-Math.floor(Fe),rn=Me*977.7,Le=rn-Math.floor(rn);et.fillStyle=ve&1?"rgba(255,255,255,.07)":"rgba(0,0,0,.045)",et.fillRect(Yt+Math.floor(Me*6)*5,ue+Math.floor(Le*6)*5,5,5)}et.fillStyle="rgba(255,255,255,.22)",et.fillRect(Yt,ue,30,1.2),et.fillRect(Yt,ue,1.2,30),et.fillStyle="rgba(0,0,0,.20)",et.fillRect(Yt,ue+28.8,30,1.2),et.fillRect(Yt+28.8,ue,1.2,30)}if(et.textBaseline="alphabetic",et.fillStyle=q,!A){et.textAlign="left",et.fillStyle=e.b,et.font="17px 'DotGothic16'",et.fillText("WORKING WITH 10 WORDS",20,36),et.fillStyle=e.ink,et.font="700 62px 'Noto Sans JP'",et.fillText("10\u306E\u3053\u3068\u3070",18,116),et.font="700 27px 'Noto Sans JP'",et.fillText("\u3053\u306E\u58C1\u3092\u3001\u3053\u308F\u3059\u3068",20,178),et.fillText("\u51FA\u3066\u304F\u308B\u3002",20,214);return}et.globalAlpha=.17,et.textAlign="right",et.font="700 150px 'Noto Sans JP'",et.fillText(w,At-14,Kt-96),et.globalAlpha=1,et.textAlign="left",et.font="17px 'DotGothic16'",et.fillText("No."+w+"  "+A[0],20,31);let ut=A[1].split(`
`),wt=61,Ct=()=>et.font=`italic 500 ${wt}px 'EB Garamond'`;for(Ct();Math.max(...ut.map(jt=>et.measureText(jt).width))>At-40;)wt--,Ct();et.strokeStyle=q,et.lineWidth=1;let Wt=Math.min(54,wt*.88);ut.forEach((jt,he)=>{let Yt=81+he*Wt;et.fillText(jt,20,Yt),et.strokeText(jt,20,Yt)});let pt=A[2].match(/^(.*?、)(.+)$/),Xt=pt?[pt[1],pt[2]]:[A[2]],ce=31,Ot=()=>et.font=`700 ${ce}px 'Noto Sans JP'`;for(Ot();Math.max(...Xt.map(jt=>et.measureText(jt).width))>300;)ce--,Ot();Xt.forEach((jt,he)=>et.fillText(jt,20,(pt?186:204)+he*(ce+7)))}),k={value:A?0:9},Q={value:new Ft(m[I])},rt=new Wn({map:$});rt.onBeforeCompile=et=>{et.uniforms.uR=k,et.uniforms.uB=Q,et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
uniform float uR;uniform vec3 uB;`).replace("#include <map_fragment>",`#include <map_fragment>
{vec2 ce=floor(vMapUv*vec2(${Zn}.,${ur}.));float th=(${ur}.-1.-ce.y)*.13+ce.x*.055,on=smoothstep(th,th+.05,uR);diffuseColor.rgb=mix(uB*.92,diffuseColor.rgb,on);diffuseColor.rgb+=(1.-diffuseColor.rgb)*.75*on*(1.-smoothstep(th+.05,th+.42,uR));}`),et.vertexShader=et.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aO;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=(uv+aO)/vec2(${Zn}.,${ur}.);`)};let ht=new Xe({color:g[I]}),j=l.clone(),ft=new Float32Array(c*2);for(let et=0;et<c;et++)ft[et*2]=et%Zn,ft[et*2+1]=et/Zn|0;j.setAttribute("aO",new ni(ft,2));let ot=new Xn(j,[ht,ht,ht,ht,rt,ht],c);ot.castShadow=ot.receiveShadow=!0,ot.frustumCulled=!1,i.add(ot);let st=[];for(let et=0;et<c;et++)st.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,a:0,b:0,wa:0,wb:0});f.push({i:w,z:d,X:b,Y:D,im:ot,P:st,uR:k,w:A,rv:-1,b:!1,t:0,up:0,c:m[I]}),P(f[w])});function u(A,w,d){d.x=A.X-Zn/2+.5+w%Zn,d.y=A.Y+.5+(w/Zn|0),d.z=A.z,d.a=d.b=0}function P(A){A.b=!1,A.rv=-1,A.uR.value=A.w?0:9,A.im.visible=!0;for(let w=0;w<c;w++)u(A,w,A.P[w]),v.makeTranslation(A.P[w].x,A.P[w].y,A.P[w].z),A.im.setMatrixAt(w,v);A.im.instanceMatrix.needsUpdate=!0}return{ws:f,next:()=>{let A=f.findIndex(w=>!w.b);return A<0?f.length:A},n:f.length,reveal(A,w=.12){let d=f[A];d&&d.w&&d.rv<0&&(d.rv=0,d.uR.value=-w)},z:A=>f[A].z,smash(A,w,d=1){let b=f[A];if(b.b)return!1;b.b=!0,b.t=0,b.up=0;for(let D=0;D<c;D++){let I=b.P[D];u(b,D,I);let q=I.x-w,$=I.y-b.Y-2.2,k=Math.hypot(q,$)+.6,Q=9/(1+k*.22);I.vx=q/k*Q*1.25+(Math.random()-.5)*4,I.vy=$/k*Q*.6+3+Math.random()*7,I.vz=d*(D%5==0?7+Math.random()*8:-1+Math.random()*4.5),I.wa=(Math.random()-.5)*13,I.wb=(Math.random()-.5)*13,I.dl=k*.012}return!0},reset(){f.forEach(A=>{P(A),A.up=1e-4})},tick(A){f.forEach(w=>{if(w.rv==0&&!w.b){let d=w.uR.value+=A*1.55;for(let b=0;b<c;b++){let D=w.P[b],I=b%Zn,q=b/Zn|0,$=d-((ur-1-q)*.13+I*.055),k=$>0&&$<.5?Math.sin($/.5*Math.PI)*.55:0;v.makeTranslation(D.x,D.y,D.z+k),w.im.setMatrixAt(b,v)}w.im.instanceMatrix.needsUpdate=!0,d>2.3&&(w.rv=1,w.uR.value=9)}if(w.up){w.up+=A;let d=!1;for(let b=0;b<c;b++){let D=w.P[b],I=Math.max(0,1-(w.up-(b/Zn|0)*.05-w.i*.03)/.35);I>0&&(d=!0),v.makeTranslation(D.x,D.y+I*I*16,D.z),w.im.setMatrixAt(b,v)}w.im.instanceMatrix.needsUpdate=!0,d||(w.up=0);return}if(!(!w.b||w.t>2.3)){if(w.t+=A,w.t>2.3){w.im.visible=!1;return}for(let d=0;d<c;d++){let b=w.P[d];if(w.t<b.dl)continue;b.vy-=24*A,b.x+=b.vx*A,b.y+=b.vy*A,b.z+=b.vz*A,b.a+=b.wa*A,b.b+=b.wb*A;let D=w.Y+.45;b.y<D&&b.vy<0&&(b.y=D,b.vy*=-.32,b.vx*=.6,b.vz*=.6,b.wa*=.5,b.wb*=.5);let I=Math.min(1,Math.max(1e-4,(2.2-w.t-d%7*.05)/.5));v.compose(h.set(b.x,b.y,b.z),x.setFromEuler(p.set(b.a,b.b,0)),S.setScalar(I*.96)),w.im.setMatrixAt(d,v)}w.im.instanceMatrix.needsUpdate=!0}})}}}function dh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Bn;l.morphTargetsRelative=o;let c=0;for(let f=0;f<i.length;++f){let v=i[f],h=0,x=0;if(e!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in v.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(v.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in v.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(v.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(v.morphAttributes[p]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=v.index.count;else if(v.attributes.position!==void 0)p=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,f),c+=p}}if(e){let f=0,v=[];for(let h=0;h<i.length;++h){let x=i[h].index;for(let p=0;p<x.count;++p)v.push(x.getX(p)+f);f+=i[h].attributes.position.count}l.setIndex(v)}for(let f in r){let v=Ed(r[f]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,v)}for(let f in a){let v=a[f][0].length;if(v!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<v;++h){let x=[];for(let S=0;S<a[f].length;++S)x.push(a[f][S][h]);let p=Ed(x);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Ed(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let v=f.isInterleavedBufferAttribute?dn:f.gpuType;if(s===-1&&(s=v),s!==v)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new un(a,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let v=l/e;for(let h=0,x=f.count;h<x;h++)for(let p=0;p<e;p++){let S=f.getComponent(h,p);o.setComponent(h+v,p,S)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var xx=new Float64Array(1),Qy=new Int32Array(xx.buffer);var O={ink:"#1D1D1F",paper:"#F6F3EA",plat:"#E7E2D5",b:"#2F5BEA",y:"#FFD21F",r:"#FF4B3A",g:"#19C25F",p:"#FF8DEA",sky:"#7CCBEE"},oa=[["MORNING",`Prompt first,
coffee second.`,"\u671D\u3044\u3061\u3070\u3093\u306B\u3001\u65B0\u3057\u3044AI\u3092\u3055\u308F\u308B\u3002"],["BUILD",`Tool not found?
Make it.`,"\u898B\u3064\u304B\u3089\u306A\u3044\u9053\u5177\u306F\u3001\u3064\u304F\u3063\u3066\u3057\u307E\u3046\u3002"],["CRAFT",`Human
in the loop.`,"AI\u306E\u51FA\u529B\u306F\u3001\u6700\u5F8C\u306B\u4EBA\u306E\u76EE\u3067\u4ED5\u4E0A\u3052\u308B\u3002"],["OPEN",`Show
the recipe.`,"\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u306F\u3001\u305C\u3093\u3076\u898B\u305B\u308B\u3002"],["AUTOMATE",`Boring first,
to the AI.`,"\u9000\u5C48\u306A\u4F5C\u696D\u304B\u3089\u3001\u5148\u306BAI\u3078\u307E\u304B\u305B\u308B\u3002"],["SPEED",`First draft
in a week.`,"\u521D\u56DE\u30A2\u30C3\u30D7\u306F\u30011\u9031\u9593\u4EE5\u5185\u306B\u3002"],["UPDATE",`Yesterday\u2019s
best is old.`,"\u6628\u65E5\u306E\u6B63\u89E3\u3082\u3001\u4ECA\u65E5\u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3059\u308B\u3002"],["PLAY",`Play is
a feature.`,"\u904A\u3073\u5FC3\u306F\u3001\u4ED5\u69D8\u306E\u3072\u3068\u3064\u3002"],["TOGETHER",`Mania is
contagious.`,"\u5922\u4E2D\u306F\u3001\u3068\u306A\u308A\u306E\u4EBA\u306B\u3046\u3064\u308B\u3002"],["POLICY",`Stay hungry,
Stay mania.`,"\u305A\u3063\u3068\u3001\u5922\u4E2D\u3067\u3002"]],la=[["SR","\u307E\u308F\u3059","SNS\u306E\u81EA\u52D5\u904B\u7528","\u6295\u7A3F\u306E\u753B\u50CF\u3065\u304F\u308A\u304B\u3089\u4E88\u7D04\u6295\u7A3F\u307E\u3067\u3001\u6BCE\u65E5\u307E\u308F\u308B\u4ED5\u7D44\u307F\u306B\u3002","#FFD21F"],["SR","\u307E\u308F\u3059","\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304F\u308A\u8FD4\u3057\u306E\u4F5C\u696D\u3092\u6D17\u3044\u51FA\u3057\u3066\u3001AI\u306B\u307E\u304B\u305B\u3089\u308C\u308B\u5F62\u3078\u3002","#19C25F"],["R","\u307E\u308F\u3059","\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u3042\u3061\u3053\u3061\u306E\u6570\u5B57\u3092\u96C6\u3081\u3066\u3001\u3072\u3068\u76EE\u3067\u898B\u3089\u308C\u308B\u3088\u3046\u306B\u3002","#7CCBEE"],["SSR","\u3064\u304F\u308B","\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\u4F01\u753B\u304B\u3089LP\u30FB\u52D5\u753B\u30FB\u30DF\u30CB\u30B2\u30FC\u30E0\u307E\u3067\u3001\u7A93\u53E3\u3072\u3068\u3064\u3067\u3002","#FF4B3A"],["R","\u3064\u304F\u308B","LP\u30C7\u30B6\u30A4\u30F3","\u69CB\u6210\u30FB\u30B3\u30D4\u30FC\u304B\u3089\u30D3\u30B8\u30E5\u30A2\u30EB\u3001\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u307E\u3067\u3002","#2F5BEA"],["R","\u3064\u304F\u308B","\u52D5\u753B\u4F5C\u6210","AI\u306E\u6620\u50CF\u7D20\u6750\u3068\u7DE8\u96C6\u6280\u8853\u3067\u3001\u4E00\u672C\u306E\u52D5\u753B\u306B\u3002","#FF8DEA"],["SR","\u3064\u304F\u308B","\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\u30EA\u30F3\u30AF\u3092\u958B\u304F\u3060\u3051\u3067\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3002","#19C25F"],["SR","\u3064\u304F\u308B","\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9","3D\u306E\u30D6\u30FC\u30B9\u6848\u304B\u3089\u3001\u6620\u50CF\u30FB\u30B2\u30FC\u30E0\u30FB\u51FA\u5C55LP\u307E\u3067\u3002","#FFD21F"],["SSR","\u305D\u3060\u3066\u308B","AI\u6D3B\u7528\u306E\u4F34\u8D70","\u793E\u5185\u306B\u300C\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u300D\u304C\u751F\u307E\u308C\u308B\u307E\u3067\u3001\u3068\u306A\u308A\u3067\u3002","#FF4B3A"],["R","\u305D\u3060\u3066\u308B","\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u30921\u679A\u306B\u3002\u6B21\u306E\u4F01\u753B\u306B\u3082\u6D3B\u304B\u305B\u307E\u3059\u3002","#7CCBEE"]],ps=[{id:"create",ja:"\u3064\u304F\u308B",en:"Create.",c:O.b,li:[["\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\xA5200,000\u301C"],["LP\u30C7\u30B6\u30A4\u30F3","\xA550,000\u301C"],["\u52D5\u753B\u4F5C\u6210","\xA580,000\u301C"],["\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\xA580,000\u301C"],["\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u30FB\u30A2\u30D7\u30EA","\u304A\u898B\u7A4D\u308A"]]},{id:"automate",ja:"\u307E\u308F\u3059",en:"Automate.",c:O.y,li:[["SNS\u306E\u81EA\u52D5\u904B\u7528","\u304A\u898B\u7A4D\u308A"],["\u30B3\u30F3\u30C6\u30F3\u30C4\u751F\u6210\u306E\u4ED5\u7D44\u307F\u5316","\u304A\u898B\u7A4D\u308A"],["\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304A\u898B\u7A4D\u308A"],["\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u304A\u898B\u7A4D\u308A"]]},{id:"grow",ja:"\u305D\u3060\u3066\u308B",en:"Grow.",c:O.r,li:[["AI\u6D3B\u7528\u306E\u4F34\u8D70","\u304A\u898B\u7A4D\u308A"],["\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u7D0D\u54C1\u6642"],["\u3046\u307E\u304F\u3044\u3063\u305F\u578B\u306E\u898B\u3048\u308B\u5316","\u304A\u898B\u7A4D\u308A"]]}],ca=[["07:00","\u65B0\u3057\u3044AI\u306E\u30CB\u30E5\u30FC\u30B9\u3092\u78BA\u8A8D","ok"],["07:10","SNS\u7528\u306E\u753B\u50CF\u3092\u4F5C\u6210","3 files"],["07:12","\u6295\u7A3F\u3092\u4E88\u7D04","done"],["09:00","\u65B0\u7740\u6848\u4EF6\u3092\u30C1\u30A7\u30C3\u30AF","ok"],["09:05","\u63D0\u6848\u6587\u306E\u4E0B\u66F8\u304D\u3092\u4F5C\u6210","\u8981\u78BA\u8A8D"],["12:00","\u5E83\u544A\u306E\u6570\u5B57\u3092\u96C6\u8A08","ok"],["12:02","\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u66F4\u65B0","done"],["18:00","\u4ECA\u65E5\u306E\u307E\u3068\u3081\u3092\u4F5C\u6210","sent"],["18:01","\u660E\u65E5\u306E\u6E96\u5099","ready"]],fs="https://aimania.tech",Ln=[{id:"omron",k:"WORK",y:"2026",t:"\u30AA\u30E0\u30ED\u30F3 \u30D5\u30A3\u30FC\u30EB\u30C9\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0 \u69D8",s:"\u5C55\u793A\u4F1ALP",i:"omron-dx2026.jpg",u:"https://socialsolution.omron.com/field-engineering/industrydx2026/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"grani",k:"WORK",y:"2026",t:"GRANI \u69D8",s:"\u516C\u5F0F\u30B5\u30A4\u30C8\u30FBEC",i:"grani-web.jpg",u:"https://grani-beauty.com/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"odjaseiki",k:"WORK",y:"2026",t:"\u30AA\u30C2\u30E4\u30BB\u30A4\u30AD \u69D8",s:"\u30D7\u30ED\u30E2\u30FC\u30B7\u30E7\u30F3\u6620\u50CF",i:"yt_guB39evxSbs.jpg",yt:"guB39evxSbs",u:"https://www.youtube.com/watch?v=guB39evxSbs",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"grani-ig",k:"AUTO",y:"2026",t:"GRANI \u69D8",s:"Instagram\u81EA\u52D5\u904B\u7528",i:null,u:"#contact",a:"\u3053\u306E\u4ED5\u7D44\u307F\u306B\u3064\u3044\u3066\u805E\u304F"},{id:"ecolead",k:"WORK",y:"2026",t:"\u30A8\u30B3\u30EA\u30FC\u30C9 \u69D8",s:"\u96C6\u5BA2\u30B5\u30A4\u30C8",i:"ecolead.jpg",u:"https://ecolead.jp/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"jci",k:"WORK",y:"2024",t:"JCI\u6771\u4EAC \u69D8",s:"75\u5468\u5E74\u8A18\u5FF5\u6620\u50CF",i:"yt_vPu_x7cImTY.jpg",yt:"vPu_x7cImTY",u:"https://www.youtube.com/watch?v=vPu_x7cImTY",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"secret",k:"SECRET",y:"\xD74",t:"\u5927\u624B\u4F01\u696D\u3055\u307E\u306E\u975E\u516C\u958B\u4E8B\u4F8B",s:"\u304A\u4F1A\u3044\u3057\u305F\u3068\u304D\u306B\u304A\u898B\u305B\u3057\u307E\u3059",i:"confidential-web.jpg",u:"#contact",a:"\u898B\u305B\u3066\u3082\u3089\u3046"},{id:"hayate",k:"PLAY",y:"",t:"\u75BE\u98A8\u5FCD\u4F1D",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"game3.jpg",u:fs+"/hayate/",a:"\u904A\u3076"},{id:"sanpai",k:"PLAY",y:"",t:"\u53C2\u62DD\u30AF\u30A8\u30B9\u30C8",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"sanpai.jpg",u:"https://claudecreative.github.io/sanpai-quest/",a:"\u904A\u3076"},{id:"salon",k:"LP",y:"SAMPLE",t:"\u7F8E\u5BB9\u30B5\u30ED\u30F3LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-salon.jpg",u:fs+"/samples/salon/",a:"\u898B\u308B"},{id:"ramen",k:"LP",y:"SAMPLE",t:"\u98F2\u98DF\u5E97LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-ramen.jpg",u:fs+"/samples/ramen/",a:"\u898B\u308B"},{id:"english",k:"LP",y:"SAMPLE",t:"\u30AA\u30F3\u30E9\u30A4\u30F3\u8B1B\u5EA7LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-english.jpg",u:fs+"/samples/english/",a:"\u898B\u308B"},{id:"recruit",k:"LP",y:"SAMPLE",t:"\u63A1\u7528LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-recruit.jpg",u:fs+"/samples/recruit/",a:"\u898B\u308B"},{id:"kicks",k:"LP",y:"SAMPLE",t:"EC\u5546\u54C1LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-kicks.jpg",u:fs+"/samples/kicks/",a:"\u898B\u308B"},{id:"fes",k:"LP",y:"SAMPLE",t:"\u30A4\u30D9\u30F3\u30C8\u544A\u77E5LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-fes.jpg",u:fs+"/samples/fes/",a:"\u898B\u308B"},{id:"jump",k:"GAME",y:"",t:"\u30B8\u30E3\u30F3\u30D7\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game4.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"puzzle",k:"GAME",y:"",t:"\u30D1\u30BA\u30EB\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game1.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"race",k:"GAME",y:"",t:"\u30EC\u30FC\u30B9\u30B2\u30FC\u30E0",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game2.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"movie",k:"MOVIE",y:"",t:"\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u52D5\u753B",s:"\u52D5\u753B",i:"video.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"app",k:"APP",y:"",t:"\u4E88\u7D04\u7BA1\u7406Web\u30A2\u30D7\u30EA",s:"\u30A2\u30D7\u30EA",i:"app.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"}],wn=[{id:"start",n:"START",t:"\u306F\u3058\u307E\u308A\u306E\u5E83\u5834",e:"Stay hungry, Stay mania.",z:4},{id:"manifesto",n:"STAGE 01",t:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",e:"Here\u2019s to the manias.",z:-26},{id:"words",n:"STAGE 02",t:"10\u306E\u3053\u3068\u3070",e:"Working with 10 words.",z:-45},{id:"gacha",n:"STAGE 03",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",e:"Turn the knob.",z:-85},{id:"services",n:"STAGE 04",t:"\u3067\u304D\u308B\u3053\u3068",e:"What we do.",z:-109},{id:"live",n:"STAGE 05",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",e:"We eat our own dogfood.",z:-137},{id:"booth",n:"STAGE 05.5",t:"3D\u30D6\u30FC\u30B9",e:"Booth, in 3D.",z:-156},{id:"works",n:"STAGE 06",t:"\u5B9F\u7E3E\u30FB\u30B5\u30F3\u30D7\u30EB",e:"All works.",z:-172},{id:"motto",n:"STAGE 07",t:"\u30E2\u30C3\u30C8\u30FC",e:"\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002",z:-237},{id:"contact",n:"GOAL",t:"\u76F8\u8AC7\u3059\u308B",e:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",z:-269}];var Bt={con:0,grass:1,dirt:2,stone:3,plank:4,log:5,leaf:6,sand:7,brick:8,road:9,metal:10,water:11,gem:12,glass:13,tile:14},Ae=32,fh=16;function _x(){let i=11,t=()=>(i=i*16807%2147483647,i/2147483647),e=p=>{let S=Array.from({length:p*p},t);return(m,g)=>{let u=m/Ae*p,P=g/Ae*p,E=u|0,A=P|0,w=u-E,d=P-A,b=(q,$)=>S[($%p+p)%p*p+(q%p+p)%p],D=w*w*(3-2*w),I=d*d*(3-2*d);return(b(E,A)*(1-D)+b(E+1,A)*D)*(1-I)+(b(E,A+1)*(1-D)+b(E+1,A+1)*D)*I}},n=e(4),s=e(8),r=e(5),a=Array.from({length:Ae*Ae},t),o=(p,S)=>a[(S+Ae)%Ae*Ae+(p+Ae)%Ae],l=(p,S)=>{let m=Array.from({length:p*p},(g,u)=>[(u%p+.15+t()*.7)*Ae/p,((u/p|0)+.15+t()*.7)*Ae/p,t()]);return(g,u)=>{let P=1e9,E=1e9,A=0;return m.forEach(w=>{let d=Math.abs(g-w[0]),b=Math.abs(u-w[1]);d=Math.min(d,Ae-d),b=Math.min(b,Ae-b);let D=Math.hypot(d,b*S);D<P?(E=P,P=D,A=w[2]):D<E&&(E=D)}),[E-P,A]}},c=l(3,1.25),f=l(5,1),v=[(p,S)=>{let m=Math.min(p,S,Ae-1-p,Ae-1-S),g=.95+.05*o(p,S)+.05*(s(p,S)-.5);return[g,g,g,m<1?.25:.8+.06*o(p,S)]},(p,S)=>{let m=.62+.34*o(p,S)+.3*(s(p,S)-.5)+.22*(n(p,S)-.5);return[m*(.96+.1*o(S,p)),m*1.04,m*.8,m]},(p,S)=>{let m=.7+.26*o(p,S)+.35*(s(p,S)-.5);return o(p*3+1,S*7)>.955?[1.35,1.38,1.42,1]:[m,m,m*.98,m]},(p,S)=>{let m=.8+.14*o(p,S)+.35*(r(p,S)-.5)+.12*(s(p,S)-.5),[g]=c(p,S),u=g<1.1?.72:1;return[m*u,m*u,m*u*1.02,m*u]},(p,S)=>{let m=S/8|0,g=S%8,u=(p+m*13)%Ae,P=.86+.12*Math.sin((p+m*9)*.45+s(p,S)*5+g*.9)*.5+.1*o(p>>2,S),E=g==0||u==0,A=g==4&&(u==2||u==30),w=E?.52:A?.6:1;return[P*w,P*w,P*w*.97,E?0:P]},(p,S)=>{let m=p+Math.sin(S*.5+n(p,S)*4)*1.2,g=.66+.34*Math.abs(Math.sin(m*.82))+.14*(o(p,S>>2)-.5);return[g,g,g*.96,g]},(p,S)=>{let[m,g]=f(p,S),u=.5+.62*g*Math.min(1,m/2.4+.35)+.14*o(p,S),P=m<.55&&o(p>>1,S>>1)>.35;return[u*.94,u*1.05,u*.78,P?0:.3+u*.6]},(p,S)=>{let[m,g]=f(p,S),u=.8+.1*o(p,S)+.18*(g-.5),P=m<.8?.8:1;return[u*P,u*P*.99,u*P*.96,Math.min(1,m/3)*.6+.3]},(p,S)=>{let m=S>>3,g=S&7,u=p+(m&1)*8&15,P=g==0||u==0,A=(.8+.26*o((p+(m&1)*8>>4)*5+3,m*3+1))*(.92+.16*o(p,S));return P?[.95,.93,.9,.1].map((w,d)=>d<3?w*.78:w):[A,A*.98,A*.96,.75+.1*o(p,S)]},(p,S)=>{let m=S>>4,g=p+(m?8:0)&15,u=S&15,P=g==0||u==0,A=(.84+.2*o((p+(m?8:0)>>4)*7,m*5+2))*(.9+.18*o(p,S));return P?[.55,.55,.58,.1]:[A,A,A*1.02,.7+.1*o(p,S)]},(p,S)=>{let m=Math.min(p,S,Ae-1-p,Ae-1-S),g=(p%26==3||p%26==2)&&(S%26==3||S%26==2),u=.86+.05*o(0,S)+.04*o(p,S);return g?[1.15,1.15,1.18,1]:m<1?[.6,.6,.62,0]:[u,u,u*1.02,.6]},(p,S)=>{let m=.9+.25*(s(p,S)-.5);return[m,m,m,m]},(p,S)=>{let m=.44+.12*o(p,S)+.25*(r(p,S)-.5),[g,u]=f(p,S);return u>.62&&g>1.3?[2.2+g*.25,2.2+g*.25,2.2+g*.25,1]:[m*.62,m*.62,m*.66,m]},(p,S)=>{let m=Math.min(p,S,Ae-1-p,Ae-1-S),g=(p-S+Ae)%Ae,u=g>8&&g<12||g>14&&g<16;return m<2?[1.1,1.1,1.1,1]:u?[1.15,1.18,1.2,.5]:[.82,.88,.95,.5]},(p,S)=>{let m=(p&15)==0||(S&15)==0,g=.94+.05*o(p,S)+.08*o((p>>4)*3,(S>>4)*5);return m?[.72,.72,.74,.1]:[g,g,g,.7]},(p,S)=>{let m=Math.max(Math.abs(p-15.5),Math.abs(S-15.5))+(s(p,S)-.5)*2,g=m>13.5?.55:.98+.16*Math.sin(m*1.9)+.06*o(p,S);return[g*1.15,g*1.08,g*.92,g*.7]}],h=new Uint8Array(Ae*Ae*4*fh);for(let p=0;p<fh;p++)for(let S=0;S<Ae;S++)for(let m=0;m<Ae;m++){let g=v[p](m,S),u=(p*Ae*Ae+S*Ae+m)*4;for(let P=0;P<3;P++)h[u+P]=Math.max(0,Math.min(255,g[P]*100));h[u+3]=Math.max(0,Math.min(255,g[3]*255))}let x=new ss(h,Ae,Ae,fh);return x.format=Gn,x.type=Sn,x.wrapS=x.wrapT=Gs,x.magFilter=be,x.minFilter=Ni,x.generateMipmaps=!0,x.anisotropy=8,x.needsUpdate=!0,x}var vx="uniform vec2 uC;attribute float aM;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;",yx="precision highp sampler2DArray;uniform sampler2DArray uA;uniform float uT;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;float gH;vec2 gG;float gR=.8,gF=.04;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}";function Cd(i){let t=new Xe;return t.onBeforeCompile=e=>{e.uniforms.uC=i.cut,e.uniforms.uT=i.time,e.uniforms.uA={value:_x()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+vx).replace("#include <begin_vertex>",`#include <begin_vertex>
 {vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=(position+.5)*sz;vF=normal;vM=aM;vO=instanceMatrix[3].xyz-sz*.5;
 vec3 tl=abs(normal.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),bl=abs(normal.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);mat3 R3=mat3(instanceMatrix[0].xyz/sz.x,instanceMatrix[1].xyz/sz.y,instanceMatrix[2].xyz/sz.z);vTv=normalMatrix*(R3*tl);vBv=normalMatrix*(R3*bl);}
 `+ph),e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`
 varying vec3 vViewPosition;
 struct LambertMaterial{vec3 diffuseColor;float specularStrength;};
 void RE_Direct_Lambert(const in IncidentLight L,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cc,const in LambertMaterial m,inout ReflectedLight o){float nl=saturate(dot(N,L.direction));o.directDiffuse+=nl*L.color*BRDF_Lambert(m.diffuseColor);
  vec3 h=normalize(L.direction+V);float a=gR*gR,nh=saturate(dot(N,h)),nv=saturate(dot(N,V))+.05,d=nh*nh*(a*a-1.)+1.;float D_=a*a/(3.1416*d*d+1e-4),G_=1./(4.*mix(nl,1.,gR*.5)*mix(nv,1.,gR*.5)+.2);float Fr=gF+(1.-gF)*pow(1.-saturate(dot(h,V)),5.);o.directDiffuse+=min(D_*G_*Fr,3.)*nl*L.color*.55;
  if(int(vM+.5)==6){float tr=pow(saturate(dot(V,-L.direction)),2.)*.55,wr=saturate((dot(N,L.direction)+.45)/1.45);o.directDiffuse+=m.diffuseColor*(m.diffuseColor.g>m.diffuseColor.r?vec3(1.05,1.12,.45):vec3(1.1,.95,1.))*L.color*(tr*.30+wr*.10);}}
 void RE_IndirectDiffuse_Lambert(const in vec3 ir,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cc,const in LambertMaterial m,inout ReflectedLight o){o.indirectDiffuse+=ir*BRDF_Lambert(m.diffuseColor);}
 #define RE_Direct RE_Direct_Lambert
 #define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
 `).replace("#include <common>",`#include <common>
`+yx).replace("#include <color_fragment>",`#include <color_fragment>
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
if(int(vM+.5)==11){gl_FragColor.a=.5;}else if(int(vM+.5)==12){float b=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));gl_FragColor.rgb+=diffuseColor.rgb*smoothstep(.5,.9,b)*.9;}`)},t}var ph="{float hz_=instanceMatrix[3].z;float cap_=mix(80.,2.4,smoothstep(uC.x+1.5,uC.x+4.6,hz_))+uC.y;float hh_=length(instanceMatrix[1].xyz)*.5;float lo_=instanceMatrix[3].y-hh_;if(lo_>cap_)transformed*=0.;else if(instanceMatrix[3].y+hh_>cap_)transformed.y=min(transformed.y,(cap_-lo_)/(2.*hh_)-.5);}",Cl=36,Mx=new Oe(1,1,1),Rl=class{constructor(t,e){this.s=t,this.mats=e,this.c={},this.hash=new Map,this.q=new Je,this.e=new ln(0,0,0,"YXZ"),this.m=new ae,this.v=new Z,this.k=new Z,this.co=new Ft,this.n=0}key(t){return(t.g?"g":"b")+Math.floor(t.z/-Cl)}mesh(t,e){let n=Mx.clone();n.setAttribute("aM",new ni(new Float32Array(e),1));let s=t[0]=="g",r=new Xn(n,this.mats[s?1:0],e);return r.instanceColor=new ni(new Float32Array(e*3),3),r.castShadow=r.receiveShadow=!s,r.count=0,r.boundingSphere=new pi(new Z(0,0,-(+t.slice(1)+.5)*Cl),75),r}write(t,e,n){this.q.setFromEuler(this.e.set(n.rx||0,n.ry||0,n.rz||0)),this.m.compose(this.v.set(n.x,n.y,n.z),this.q,this.k.set(n.w,n.h,n.d)),t.im.setMatrixAt(e,this.m),t.im.setColorAt(e,this.co.set(n.c)),t.im.geometry.attributes.aM.setX(e,n.m||0)}load(t){let e={};t.forEach(n=>(e[this.key(n)]||(e[this.key(n)]=[])).push(n));for(let n in e){let s=e[n],r={im:this.mesh(n,s.length+400),b:[]};this.c[n]=r,s.forEach((a,o)=>{this.write(r,o,a),a.ch=r,a.i=o,r.b.push(a),this.reg(a,1)}),r.im.count=s.length,this.s.add(r.im),this.n+=s.length}}cells(t){let e=t.ry||t.rx?Math.hypot(t.w,t.d)/2:0,n=e||t.w/2,s=e||t.d/2,r=[];for(let a=Math.floor((t.x-n)/4);a<=Math.floor((t.x+n)/4);a++)for(let o=Math.floor((t.z-s)/4);o<=Math.floor((t.z+s)/4);o++)r.push(a+","+o);return r}reg(t,e){this.cells(t).forEach(n=>{let s=this.hash.get(n);s||this.hash.set(n,s=new Set),e?s.add(t):s.delete(t)})}add(t){let e=this.key(t),n=this.c[e];if(n||(n=this.c[e]={im:this.mesh(e,400),b:[]},this.s.add(n.im)),n.b.length>=n.im.instanceMatrix.count){let s=this.mesh(e,n.b.length+1200);this.s.remove(n.im),n.im.geometry.dispose(),n.im.dispose(),n.im=s,n.b.forEach((r,a)=>this.write(n,a,r)),this.s.add(s)}return t.ch=n,t.i=n.b.length,n.b.push(t),this.write(n,t.i,t),n.im.count=n.b.length,this.dirty(n),this.reg(t,1),this.n++,t}dirty(t){t.im.instanceMatrix.needsUpdate=t.im.instanceColor.needsUpdate=t.im.geometry.attributes.aM.needsUpdate=!0}del(t){let e=t.ch;if(!e)return;let n=e.b.pop();n!==t&&(e.b[t.i]=n,n.i=t.i,this.write(e,n.i,n)),e.im.count=e.b.length,this.dirty(e),this.reg(t,0),t.ch=null,this.n--}near(t,e){return this.hash.get(Math.floor(t/4)+","+Math.floor(e/4))||[]}inside(t,e,n,s){let r=e-t.x,a=n-t.z;if(t.ry){let o=Math.cos(t.ry),l=Math.sin(t.ry),c=r*o-a*l;a=r*l+a*o,r=c}return Math.abs(r)<t.w/2+s&&Math.abs(a)<t.d/2+s}floor(t,e,n){let s=-99;for(let r of this.near(t,e)){if(r.m==11||r.rx)continue;let a=r.y+r.h/2;a<=n&&a>s&&this.inside(r,t,e,.22)&&(s=a)}return s}wall(t,e,n){for(let s=-1;s<2;s+=2)for(let r=-1;r<2;r+=2)for(let a of this.near(t+s*.7,e+r*.7))if(!(a.m==11||a.rx)&&a.y+a.h/2>n+1.32&&a.y-a.h/2<n+1.9&&this.inside(a,t,e,.62))return a;return null}ray(t,e,n,s){let r=null,a=1e9,o=new Z,l=new Z,c=new Je;for(let f in this.c){let v=-(+f.slice(1)+.5)*Cl;if(!(Math.abs(v-n)>Cl*1.6))for(let h of this.c[f].b){if(Math.abs(h.z-n)>34||h.z>s.z&&h.y+h.h/2>s.y)continue;o.set(t.x-h.x,t.y-h.y,t.z-h.z),l.copy(e),(h.ry||h.rx||h.rz)&&(c.setFromEuler(this.e.set(h.rx||0,h.ry||0,h.rz||0)).invert(),o.applyQuaternion(c),l.applyQuaternion(c));let x=0,p=a,S=0,m=!0;for(let g=0;g<3;g++){let u=[h.w,h.h,h.d][g]/2,P=o.getComponent(g),E=l.getComponent(g);if(Math.abs(E)<1e-7){if(Math.abs(P)>u){m=!1;break}continue}let A=(-u-P)/E,w=(u-P)/E;if(A>w&&([A,w]=[w,A]),A>x&&(x=A,S=g),w<p&&(p=w),x>p){m=!1;break}}m&&x>.01&&x<a&&h.m!=11&&(a=x,r={b:h,t:x,ax:S,s:-Math.sign(l.getComponent(S)),p:o.clone().addScaledVector(l,x)})}}return r}cell(t){let e=t.b,n=[e.w,e.h,e.d],s=n.map(v=>Math.max(1,Math.round(v))),r=n.map((v,h)=>v/s[h]),a=[t.p.x,t.p.y,t.p.z];a[t.ax]-=t.s*.02;let o=a.map((v,h)=>Math.min(s[h]-1,Math.max(0,Math.floor((v+n[h]/2)/r[h])))),l=new Z(...o.map((v,h)=>(v+.5)*r[h]-n[h]/2)),c=new Je().setFromEuler(this.e.set(e.rx||0,e.ry||0,e.rz||0)),f=new Z().setComponent(t.ax,t.s).applyQuaternion(c);return{n:s,sz:r,ix:o,lc:l,q:c,nr:f,c:l.clone().applyQuaternion(c).add(this.v.set(e.x,e.y,e.z)).clone()}}dig(t){let e=t.b,n=this.cell(t);this.del(e);let s={c:n.c,col:e.c,m:e.m,sz:n.sz,g:e.g};if(n.n[0]*n.n[1]*n.n[2]==1){if(Math.max(e.w,e.h,e.d)<.7){let o=[];for(let l of this.near(e.x,e.z))Math.max(l.h,l.d)<.7&&Math.abs(l.x-e.x)<.8&&Math.abs(l.y-e.y)<.7&&Math.abs(l.z-e.z)<.8&&o.push(l);o.forEach(l=>this.del(l))}return s}let r=Math.min(...n.n)>=4&&e.m!=Bt.dirt&&e.m!=Bt.stone,a=new Z;for(let o=0;o<n.n[0];o++)for(let l=0;l<n.n[1];l++)for(let c=0;c<n.n[2];c++){if(o==n.ix[0]&&l==n.ix[1]&&c==n.ix[2]||r&&o>0&&l>0&&c>0&&o<n.n[0]-1&&l<n.n[1]-1&&c<n.n[2]-1)continue;a.set((o+.5)*n.sz[0]-e.w/2,(l+.5)*n.sz[1]-e.h/2,(c+.5)*n.sz[2]-e.d/2).applyQuaternion(n.q);let f={x:e.x+a.x,y:e.y+a.y,z:e.z+a.z,w:n.sz[0],h:n.sz[1],d:n.sz[2],c:e.c,ry:e.ry,rx:e.rx,rz:e.rz,m:e.m,g:e.g};e.m==Bt.stone&&Math.random()<.13&&(f.m=Bt.gem,f.c=["#2F5BEA","#FFD21F","#FF4B3A","#19C25F","#FF8DEA","#7CCBEE"][Math.random()*6|0]),this.add(f)}return s}};var mh=7,yi=()=>(mh=mh*16807%2147483647,mh/2147483647),He=(i,t)=>i+(t-i)*yi(),Ue=i=>i[yi()*i.length|0],Lt=i=>Math.sin(i*.026)*6*Math.min(1,Math.max(0,(-i-4)/30))*Math.min(1,Math.max(0,(i+262)/30)),Re=i=>i>-240?0:i<-263?9:Math.floor((-240-i)/1.15+1)*.45;var Rd=new Oe(1,1,1);function Id(i,t){let s=[],r=0,a=new ae,o=new Je,l=new ln(0,0,0,"YXZ"),c=new Z,f=new Z,v=(B,R,V,F,Y,M,_,C,U=0,z=0,G=0)=>{s.push({x:R,y:V+M/2,z:F,w:Y,h:M,d:_,c:C,ry:U,rx:z,rz:G,m:B?0:r,g:B})},h=(B,R,V,F,Y,M,_,C,U,z)=>v(0,B,R,V,F,Y,M,_,C,U,z),x=(B,R,V,F,Y,M,_,C,U,z)=>v(1,B,R,V,F,Y,M,_,C,U,z),p=(B,R,V,...F)=>h(B+Lt(V),R+Re(V),V,...F),S=(B,R,V,...F)=>x(B+Lt(V),R+Re(V),V,...F),m=[],g=[],u=[],P=[],E=[],A=[],w=new Vr,d=B=>{let R=w.load("/world/img/"+B);return R.colorSpace=hn,R.anisotropy=8,R},b=t.hi||4,D=(B,R,V)=>{let F=Math.min(b,2048/Math.max(B,R)),Y=document.createElement("canvas");Y.width=Math.round(B*F),Y.height=Math.round(R*F);let M=Y.getContext("2d");M.scale(Y.width/B,Y.height/R),V(M,B,R);let _=new Di(Y);return _.colorSpace=hn,_.anisotropy=8,_.userData={x:M,fn:V},_},I=(B,R,V,F,Y,M,_=0,C=1,U=i)=>{let z=new Te(new gi(Y,M),new Wn({map:B,color:new Ft(C,C,C)}));return z.position.set(R,V,F),z.rotation.order="YXZ",z.rotation.y=_,U.add(z),u.push(z),z},q=(B,R,V)=>{let F=B.material.map,Y=()=>{let M=F.image;if(!M||!M.width)return;let _=M.width/M.height;if(Math.abs(_-4/3)<.02&&/yt_/.test(M.src||F.userData.src||"")){F.repeat.set(R/(16/9),.75),F.offset.set((1-R/(16/9))/2,.125);return}_>R?(F.repeat.set(R/_,1),F.offset.set((1-R/_)/2,0)):(F.repeat.set(1,_/R),F.offset.set(0,V?1-_/R:(1-_/R)/2))};if(F.image&&F.image.width)Y();else{let M=setInterval(()=>{F.image&&F.image.width&&(Y(),clearInterval(M))},200)}},$=(B,R,V,F,Y,M,_,C=O.ink,U=1.02,z=0)=>{let G=Math.cos(z)*.28;h(R-Math.sin(_)*G,V-Math.sin(z)*.28-M/2-.3,F-Math.cos(_)*G,Y+.6,M+.6,.4,C,_,-z);let at=I(d(B),R,V,F,Y,M,_,U);return at.rotation.x=-z,q(at,Y/M,!0),at},k=(B,R,V,F,Y,M,_,C={})=>{let U=Math.round(Y*24),z=Math.round(M*24);return h(R-Math.sin(_)*.2,V-M/2-.15,F-Math.cos(_)*.2,Y+.3,M+.3,.3,C.fr||O.ink,_),I(D(U,z,G=>{G.fillStyle=C.bg||O.ink,G.fillRect(0,0,U,z),G.fillStyle=C.fg||"#fff",G.textAlign="center",G.textBaseline="middle";let at=C.v?[...B]:B.split(`
`),J=C.font||"DotGothic16",K=C.px||Math.min(z/(at.length*1.25),C.v?U*.8:999);if(G.font=`${C.st||""} ${K}px '${J}'`,!C.v)for(;K>8&&Math.max(...at.map(dt=>G.measureText(dt).width))>U*.9;)K--,G.font=`${C.st||""} ${K}px '${J}'`;at.forEach((dt,Mt)=>G.fillText(dt,U/2,z/2+(Mt-(at.length-1)/2)*K*1.16+1))}),R,V,F,Y,M,_,C.k||1)},Q=(B,R,V,F,Y,M,_,C,U,z)=>{let G=document.createElement("canvas"),at=G.getContext("2d",{willReadFrequently:!0});at.font=R.replace("PX",V);let J=Math.ceil(at.measureText(B).width)+8;G.width=J,G.height=V*1.6|0,at.font=R.replace("PX",V),at.textBaseline="alphabetic",at.fillText(B,4,V*1.15);let K=at.getImageData(0,0,J,G.height).data,dt=0;for(let Mt=0;Mt<G.height;Mt++)for(let N=0;N<J;)if(K[(Mt*J+N)*4+3]>110){let ct=N;for(;ct<J&&K[(Mt*J+ct)*4+3]>110;)ct++;let mt=ct-N;(z?x:h)(F+(N+mt/2-J/2)*_,Y+(V*1.15-Mt)*_,M,mt*_,_,C,typeof U=="function"?U((N+mt/2)/J):U),N=ct,dt++}else N++;return J*_},rt=["#789A48","#6F9142","#82A352"],ht=["#96714C","#8D6844","#9E7A55"],j=["#8B8E95","#81848C","#969aa1"],ft=(B,R)=>{let V=(C,U)=>{let z=Math.sin(C*127.1+U*311.7)*43758.5;return z-Math.floor(z)},F=Math.floor(B),Y=Math.floor(R),M=B-F,_=R-Y;return(V(F,Y)*(1-M)+V(F+1,Y)*M)*(1-_)+(V(F,Y+1)*(1-M)+V(F+1,Y+1)*M)*_},ot=(B,R)=>{let V=Math.abs(B);return R<-77||V<9.5||R<-22&&R>-44||B<0&&R<0&&R>-15||V<13&&R>-8&&R<2?0:Math.floor(ft(B*.13+9,R*.11+40)*2.9)},st=[];for(let B=24;B>-298;B-=2){let R=B>-168?20+Math.sin(B*.13)*2.5+yi()*2:B>-238?25:B>-264?13+yi()*2:17+Math.sin(B*.3)*2+yi()*2,V=Lt(B-1),F=Re(B-1),Y=B>10?(24-B)*1.2+8:B<-284?(B+298)*1.2+4:99,M=Math.min(R,Y),_=B<=-36&&B>-42||B<=-160&&B>-166;for(let C=-26;C<26;C+=2){let U=Math.abs(C+1);if(U>M)continue;let z=U<(B<-43&&B>-79?5:B>-168?3.2:B>-238?6.2:4),G,at=_?0:ot(C+1,B-1),J=0;B>-78?z?(G=Ue(["#D9C9A3","#D2C199","#DFD0AD"]),r=Bt.sand):(G=Ue(rt),r=Bt.grass,J=1):B>-104?(G=B/2+C/2&1?"#3E68EE":"#2F5BEA",r=Bt.tile):B>-134?(G=Ue(z?["#CDBF9F","#C6B796"]:["#B9AE98","#B0A58F"]),r=z?Bt.road:Bt.sand):B>-152?(G=z?"#BDB4A2":Ue(["#8F969F","#878E98"]),r=Bt.road):B>-168?(G=z?"#CFC4AE":Ue(["#A997C6","#A08DBE"]),r=Bt.tile):B>-238?(G=U<4.2?Ue(["#3A3C46","#35373F","#40424D"]):C<0?Ue(["#7A6A58","#74644F"]):Ue(["#566A86","#4F6380"]),r=U<4.2?Bt.road:Bt.tile):B>-264?(G=z?B/2&1?"#EFEBDF":"#DDD7C8":Ue(["#4C6B8F","#55769B"]),r=Bt.tile):z?(G=Ue(["#D8C59A","#D1BD90"]),r=Bt.sand):(G=Ue(rt),r=Bt.grass,J=1);let K=C+1+V,dt=B-1,Mt=F+at;if(_){if(J=0,r=Bt.water,h(K,F-1.2,dt,2,1,2,"#2F86B8"),U>M-2){let mt=Math.sign(C+1);h(K+mt*1.2,F-24,dt,.5,23.8,1.9,"#4FA3CF")}Mt=F-1.2,r=Bt.sand,G="#C9B78C"}h(K,Mt-1,dt,2,1,2,G),r=Bt.dirt,h(K,Mt-3,dt,2,2,2,Ue(ht)),r=Bt.stone;let N=M-U,ct=Math.max(1,Math.min(9,Math.round(N*.55+He(0,3))));if(h(K,Mt-3-ct,dt,2,ct,2,Ue(j)),yi()<.35&&h(K,Mt-5-ct,dt,1,2,1,Ue(j)),J){for(let mt=0;mt<3;mt++)yi()<.62&&st.push([K+He(-.85,.85),Mt,dt+He(-.85,.85),He(.55,1.05)]);U>8&&yi()<.075&&et(K,Mt,dt)}}_&&(r=Bt.plank,h(V,F,B-1,8.4,.25,1.9,"#B07A45"),[-4.2,4.2].forEach(C=>{h(C+V,F,B-1,.3,1.3,.3,"#7C5232"),h(C+V,F+1.1,B-1,.25,.25,2,"#7C5232")}))}function et(B,R,V){r=0;for(let F=0;F<3;F++){let Y=B+He(-.8,.8),M=V+He(-.8,.8);h(Y,R,M,.07,.5,.07,"#4F8A34"),h(Y,R+.46,M,.26,.2,.26,Ue(["#D8402F","#F0C21A","#EE86C8","#F4F2EA"]))}}let At=[["#56813B","#628E45","#4C7534"],["#426B39","#4D7843","#3B6133"]],Kt=["#F0A3C4","#F6B7D2","#E890B6"],ut=(B,R,V=1,F)=>{let Y=Math.round(B+Lt(R))+.5,M=Re(R)+ot(B,R);R=Math.round(R)+.5;let _=F?Kt:Ue([At[0],At[1],At[0],Kt]),C=Math.round(3+V*1.6);r=Bt.log,h(Y,M,R,1,C,1,"#7A5234"),r=Bt.leaf;let U=V>1.25?3:2;for(let z=0;z<U+2;z++){let G=z==0||z<U?U:U+1-z;for(let at=-G;at<=G;at++)for(let J=-G;J<=G;J++)!at&&!J&&z<2||Math.abs(at)==G&&Math.abs(J)==G&&(G<2||yi()<.75)||U==3&&Math.hypot(at,J)>3.3||G>1&&Math.abs(at)<G&&Math.abs(J)<G&&z>0&&z<U-1||h(Y+at,M+C-1+z-(U>2?1:0),R+J,1,1,1,Ue(_))}},wt=(B,R,V=1)=>{let F=Math.round(B+Lt(R))+.5,Y=Re(R)+ot(B,R);R=Math.round(R)+.5;let M=["#3F6B49","#375F40","#487552"];r=Bt.log,h(F,Y,R,1,3,1,"#5E4029"),r=Bt.leaf;let _=Math.round(6*V);for(let C=0;C<_;C++){let U=C==_-1?0:Math.max(0,Math.round((_-C)*.42)-(C&1));for(let z=-U;z<=U;z++)for(let G=-U;G<=U;G++)Math.abs(z)+Math.abs(G)<=U+(U>1?1:0)&&(C>2||z||G)&&h(F+z,Y+2+C,R+G,1,1,1,Ue(M))}};[[-12,14],[13,12],[-16,6],[16,2],[-15,-2],[14.5,-8],[-16,-13],[14,-20],[-13,-31],[-14,-47],[14,-51],[-15,-60],[15,-64],[-13,-72],[13,-74],[-17,20],[8,19]].forEach(([B,R],V)=>V%3==2?wt(B,R,1.25):ut(B,R,He(1,1.4))),[[-14,-52],[14,-57],[-14,-66],[18,-57],[-19,-56]].forEach(([B,R])=>wt(B,R,1));let Ct=(B,R,V="#FFE9A8")=>{r=Bt.metal,p(B,0,R,.8,.4,.8,O.ink),p(B,.4,R,.26,3.5,.26,O.ink),p(B,3.8,R,.9,.18,.9,O.ink),S(B,3.95,R,.62,.7,.62,V),p(B,4.65,R,.9,.18,.9,O.ink),r=0};for(let B=14;B>-162;B-=13)B<-34&&B>-106||(Ct(-6.3,B),Ct(6.3,B-6));let Wt=(B,R,V)=>{r=Bt.plank;for(let F=R;F>V;F-=1.6)p(B,0,F,.3,1.1,.3,"#fff"),p(B,.65,F-.8,.18,.22,1.6,"#fff")};Wt(-9.6,-46,-76),Wt(9.6,-46,-76),r=0;let pt=(B,R,V)=>{r=Bt.metal,p(B,0,R,1,1.1,1,V),p(B,.35,R,1.06,.2,1.06,O.ink)};[[-44,-6,-20,5],[46,-9,-62,6],[-48,2,-104,6],[50,-2,-140,5],[-46,4,-262,6],[44,8,-282,5]].forEach(([B,R,V,F])=>{for(let Y=-F;Y<=F;Y+=2)for(let M=-F;M<=F;M+=2){let _=Math.hypot(Y,M);if(_>F)continue;r=Bt.grass,h(B+Y,R,V+M,2,1,2,Ue(rt));let C=(F-_)*1.1+1;r=_>F*.5?Bt.dirt:Bt.stone,h(B+Y,R-C,V+M,2,C,2,Ue(r==Bt.dirt?ht:j))}r=Bt.log,h(B,R+1,V,1,3,1,"#7A5234"),r=Bt.leaf,h(B,R+3,V,4,2,4,"#4F8A34"),h(B,R+5,V,2,1,2,"#5A9A3C")}),r=0;let Xt=new an;i.add(Xt);{let B=new Oe(1,1,1),R=new Xe({color:"#fff",emissive:"#fff",emissiveIntensity:.18}),V=new Xn(B,R,260),F=0;for(let Y=0;Y<44&&F<255;Y++){let M=Y%3?He(13,32):He(-24,-14),_=He(30,-320),C=Ue([-1,1])*He(26,95);M>0&&C>0&&(C=-C-10);let U=He(1,2.4);[[0,0,0,7,1.6,4],[1,1.2,0,4.4,1.6,3],[-1.6,.8,.5,2.6,1.4,2.6],[3,.3,-.6,3,1.2,2.4]].forEach(z=>{a.compose(c.set(C+z[0]*U,M+z[1]*U,_+z[2]*U),o.identity(),f.set(z[3]*U,z[4]*U,z[5]*U)),V.setMatrixAt(F++,a)})}V.count=F,V.frustumCulled=!1,Xt.add(V),Xt.userData.mat=R}Q("AI mania","italic 500 PXpx 'EB Garamond'",56,Lt(-18),8.9,-18,.066,.6,O.ink),[-9.4,9.4].forEach(B=>{r=Bt.brick,p(B,0,-18,1.5,9.2,1.5,"#F2EEE2"),r=0,p(B,9.2,-18,2,.5,2,O.ink),p(B,0,-18,2,.6,2,O.ink),[O.b,O.y,O.r,O.g,O.p].forEach((R,V)=>p(B,1.6+V*1.4,-18,1.56,.45,1.56,R))}),p(0,8.7,-18,19.4,.55,1,"#F6F3EA"),[O.b,O.y,O.r,O.g,O.p].forEach((B,R)=>p(-7.76+R*3.88,8.35,-18,3.88,.4,1.05,B));{let V=-9.6+Lt(-7),F=.5,Y=(at,J,K)=>[V+at*Math.cos(F)+K*Math.sin(F),J,-7-at*Math.sin(F)+K*Math.cos(F)],M=(at,J,K,dt,Mt,N,ct)=>{let mt=Y(at,J,K);h(mt[0],mt[1],mt[2],dt,Mt,N,ct,F)};M(0,0,0,6.6,.7,5.2,"#CFC8B8"),M(0,.7,0,6.2,7.2,5,"#E7E2D5"),M(0,7.9,-.2,5.6,.35,4.4,"#DAD3C3"),M(0,3,2.45,5.2,4.2,.25,"#CFC8B8"),M(0,3.25,2.5,4.7,3.7,.25,O.ink),M(1.3,1.55,2.5,2.4,.28,.2,O.ink),[O.b,O.y,O.r,O.g,O.p].forEach((at,J)=>M(-2.3+J*.22,1.4,2.52,.22,.5,.15,at));let _=D(120,92,()=>{}),C=Y(0,5.1,2.66),U=I(_,C[0],C[1],C[2],4.4,3.4,F,1.05),z=_.userData.x,G=0;P.push((at,J,K)=>{K(-7,60)&&(G+=J,!(G<.25)&&(G=0,z.fillStyle="#fff",z.fillRect(0,0,120,92),z.fillStyle=O.ink,z.font="14px 'DotGothic16'",z.textAlign="center",z.strokeStyle=O.ink,z.lineWidth=.5,[["hello, mania.",30],["\u4ECA\u65E5\u306EAI\u306F",52],["\u4F55\u3092\u3059\u308B\uFF1F",68]].forEach(dt=>{z.fillText(dt[0],60,dt[1]),z.strokeText(dt[0],60,dt[1])}),at%1<.5&&z.fillRect(56,75,8,9),_.needsUpdate=!0))}),g.push([V,-7,4])}k("MANIA WORLD",Lt(-2)+9.8,3.2,-3,5.4,1.5,-.45,{bg:O.y,fg:O.ink}),p(8.1,0,-3.35,.3,2.6,.3,O.ink),p(11,0,-4.3,.3,2.6,.3,O.ink),pt(7,8,O.r),pt(8.2,8.6,O.y),pt(-7,9,O.b),r=0;{h(Lt(-31)+12.4,0,-31-3.1,.8,9.6,.8,O.ink),h(Lt(-31)-0+20.9,0,-31-3.4,.8,9.6,.8,O.ink);let R=D(320,200,(F,Y,M)=>{F.fillStyle="#1D1D1F",F.fillRect(0,0,Y,M),F.strokeStyle="#2c2c30";for(let C=0;C<Y;C+=16)F.beginPath(),F.moveTo(C,0),F.lineTo(C,M),F.stroke();for(let C=0;C<M;C+=16)F.beginPath(),F.moveTo(0,C),F.lineTo(Y,C),F.stroke();F.fillStyle="#fff",F.font="italic 50px 'EB Garamond'",F.fillText("Here\u2019s to",18,58),F.fillText("the manias.",18,104);let _=[O.b,O.y,O.r,O.g,O.p];for(let C=0;C<64;C++)F.fillStyle="#8a8a8a",C%2==0&&F.fillRect(C*5,150-C*.12,3,3),F.fillStyle=_[Math.min(4,C/13|0)],F.fillRect(C*5,Math.max(8,182-Math.pow(C/10,2.55)*1.35),5,4)}),V=Lt(-31)+16.6;h(V-.08,2.9,-31-1.95,10.9,7,.5,O.ink,-.2),I(R,V,6.4,-31-1.6,10.3,6.4,-.2,1.05);for(let F=0;F<3;F++)for(let Y=0;Y<4;Y++)p(10+Y*1.8,0,-22-F*2,1.2,.6,.7,Ue([O.r,O.b,O.y]));g.push([V,-32,6])}let ce=Ad(i,{WORDS:oa,C:O,cx:Lt,gy:Re,cvt:D}),Ot={};{let R=Lt(-95)-9;r=Bt.metal;let V=new an;V.position.set(R-0,0,-95),i.add(V),h(R,0,-95,11,.6,9,O.ink),h(R,.6,-95,10,.4,8,"#fff"),h(R,1,-95,7.4,6,6,O.r),h(R,7,-95,8,.5,6.6,O.ink),[-3.7,3.7].forEach(C=>[-3,3].forEach(U=>h(R+C,7.5,-95+U,.35,6,.35,O.ink))),h(R,13.5,-95,8,.5,6.6,O.ink),h(R,14,-95,6.4,1,5.2,O.r),h(R,15,-95,2.2,1.2,2.2,O.y),h(R,7.5,-98,7.2,6,.15,"#CFE0FF"),h(R+1.9,1.7,-95+3.05,2.6,2.3,.3,O.ink),h(R+1.9,1.4,-95+3.6,3,.3,1.4,O.ink),k("AI MANIA \xA50",R-1.6,6.05,-95+3.2,3.3,.8,0,{bg:O.y,fg:O.ink}),k("\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",R,10.6+4,-95+3.6,6,1.1,0,{bg:O.ink,fg:O.y});let F=new an;F.position.set(R-1.6,3.7,-95+3.25);let Y=new Te(new Qs(1.35,1.35,.4,8),new Xe({color:"#fff"}));Y.rotation.x=Math.PI/2;let M=new Te(new Oe(.55,2.3,.5),new Xe({color:O.ink}));M.position.z=.4,F.add(Y,M),i.add(F),Ot.knob=F;let _=C=>{let U=new kr(.85,1),z=U.attributes.position.count,G=new Float32Array(z*3),at=new Ft(C),J=new Ft("#fff");for(let K=0;K<z;K+=3){let Mt=(U.attributes.position.getY(K)+U.attributes.position.getY(K+1)+U.attributes.position.getY(K+2))/3>0?at:J;for(let N=0;N<3;N++)G[(K+N)*3]=Mt.r,G[(K+N)*3+1]=Mt.g,G[(K+N)*3+2]=Mt.b}return U.setAttribute("color",new un(G,3)),new Te(U,new tr({vertexColors:!0,flatShading:!0,roughness:.22}))};Ot.balls=[];for(let C=0;C<34;C++){let U=_([O.b,O.y,O.r,O.g,O.p,O.sky][C%6]);U.position.set(R+He(-2.8,2.8),8.4+Math.floor(C/9)*1.25+He(0,.3),-95+He(-2,2.2)),U.rotation.set(He(0,6),He(0,6),0),U.userData.p=U.position.clone(),U.castShadow=!0,i.add(U),Ot.balls.push(U)}Ot.drop=_(O.y),Ot.drop.visible=!1,i.add(Ot.drop),Ot.pos=new Z(R,0,-95),Ot.cg=_,g.push([R,-95,5.6]),[[15,-82],[16.5,-90],[15.5,-98],[-17,-81]].forEach(([C,U],z)=>{let G=C+Lt(U);h(G,0,U,3.4,.5,3.4,O.ink),h(G,.5,U,2.8,3,2.8,[O.y,O.p,O.g,O.sky][z]),h(G,3.5,U,3.2,.3,3.2,O.ink),h(G,3.8,U,2.6,2.4,2.6,"#CFE0FF"),h(G,6.2,U,3.2,.4,3.2,O.ink),k("\u30AC\u30C1\u30E3",G,1.9,U+1.6,2.2,.9,0,{bg:O.ink,fg:"#fff"})});for(let C=0;C<10;C++)S(-10.6,.02,-79-C*2.5,.5,.1,.5,O.y),S(10.6,.02,-79-C*2.5,.5,.1,.5,O.y)}let jt=(B,R,V,F,Y,M=0,_="#FFE3A0")=>x(B,R,V,F,Y,.12,_,M);ps.forEach((B,R)=>{r=Bt.metal;let V=[-114,-121,-128][R],F=[-1,1,-1][R],Y=F*13,M=Y+Lt(V),_=F*-0,C={0:"#2448BD",1:"#E0B400",2:"#D63A2B"}[R];h(M,0,V,10.4,.5,7.4,O.ink),r=Bt.brick,h(M,.5,V,9.6,6,6.6,"#F2EEE2"),r=Bt.metal,h(M,.5,V,9.7,.6,6.7,B.c);for(let z=0;z<4;z++)h(M-3.6+z*2.4,6.5,V,2.4,1,6.6,C),h(M-3+z*2.4,7.5,V,1.2,.8,6.6,B.c);[-3.2,-1.1].forEach(z=>jt(M+z*1+(F<0?-.4:.4),2.6,V+3.36,1.5,1.7)),[-1.8,.6].forEach(z=>jt(M-F*4.86,2.6,V+z,1.5,1.7,Math.PI/2)),h(M+F*3.2,6.5,V-1.6,1.5,6.4,1.5,B.c),h(M+F*3.2,11.4,V-1.6,1.6,.7,1.6,"#fff"),h(M+F*3.2,12.9,V-1.6,1.8,.4,1.8,O.ink),k(B.ja,M-F*1,5.35,V+3.6,4.6,1.9,0,{bg:B.c,fg:R==1?O.ink:"#fff",font:"Shippori Mincho",st:"700"}),k(B.en,M-F*1,9.6,V+.4,5.2,1.5,0,{bg:O.ink,fg:"#fff",font:"EB Garamond",st:"italic"}),h(M-F*1,7.6,V+.2,.3,1.4,.3,O.ink);let U=M-F*7.2;h(U,0,V,1.8,.8,6.4,O.ink),h(U,.8,V,1.5,.12,6.4,"#5a5a62");for(let z=0;z<3;z++){let G=new Te(Rd,new Xe({color:[B.c,"#fff",O.ink][z]}));G.scale.setScalar(0),G.castShadow=!0,i.add(G),P.push((at,J,K)=>{if(!K(V,60))return;let dt=(at*.9+z*2.1)%6.3;G.position.set(U,1.4,V-3.1+dt),G.scale.setScalar(dt<.4?dt/.4*.9:dt>5.9?(6.3-dt)/.4*.9:.9)})}he(M+F*3.2,13.4,V-1.6),g.push([M,V,6])});function he(B,R,V){let F=[];for(let Y=0;Y<5;Y++){let M=new Te(Rd,new Xe({color:"#fff",emissive:"#fff",emissiveIntensity:.15}));M.visible=!1,i.add(M),F.push(M)}P.push((Y,M,_)=>{let C=_(V,75);F.forEach((U,z)=>{if(U.visible=C,!C)return;let G=(Y*.22+z/5)%1;U.position.set(B+Math.sin(G*5+z)*.7+G*2,R+G*6,V),U.scale.setScalar(.5+G*2*(1-G*.55)),U.rotation.y=G*3})})}k("CREATE \u25B6 AUTOMATE \u25B6 GROW",Lt(-106),8.4,-106.5,12,1.2,0,{bg:O.ink,fg:O.y}),p(-7,0,-106.6,.6,9.4,.6,O.ink),p(7,0,-106.6,.6,9.4,.6,O.ink),p(0,9,-106.6,14.6,.4,.6,O.ink),r=Bt.metal;{let R=Lt(-144)+12.6;h(R,0,-144,9,.5,7,O.ink),h(R,.5,-144,8.2,7.4,6.2,"#23242C"),h(R,7.9,-144,8.8,.5,6.8,O.ink),h(R,8.4,-144,3,1.4,3,"#3a3c48"),h(R,9.8,-144,.3,4.6,.3,O.ink),x(R,14.2,-144,.8,.8,.8,O.r),[1.4,2.6].forEach((C,U)=>h(R,10.6+U*1.4,-144,C==1.4?3:2,.2,.2,O.ink));let V=D(210,150,()=>{});I(V,R-.4,4.7,-144+3.2,6.6,4.7,-0,1.15);let F=V.userData.x,Y=6,M=1;P.push((C,U,z)=>{M+=U,!(!z(-144,60)||M<.9)&&(M=0,Y=Y>ca.length+2?6:Y+1,F.fillStyle="#0A0C11",F.fillRect(0,0,210,150),F.fillStyle="#E7E2D5",F.fillRect(0,0,210,16),F.fillStyle=O.ink,F.font="13px 'DotGothic16'",F.textAlign="left",F.fillText("mania_daily.log",8,13),F.font="11px 'DotGothic16'",ca.slice(Math.max(0,Y-7),Y).forEach((G,at)=>{let J=34+at*16;F.fillStyle="#7CCBEE",F.fillText(G[0],6,J),F.fillStyle="#fff",F.fillText(G[1].slice(0,11),44,J),F.fillStyle=G[2]=="\u8981\u78BA\u8A8D"?O.y:O.g,F.fillText(G[2],166,J)}),V.needsUpdate=!0)});for(let C=0;C<3;C++)for(let U=0;U<5;U++)x(R-4.2,1.4+U*1.2,-146+C*2,.14,.5,.9,Ue([O.g,O.sky,O.y,O.p]));k("\u25CF running",R-.4,9.35,-144+3.7,4,1,0,{bg:O.g,fg:"#fff"}),g.push([R,-144,5.6]);let _=Lt(-144)-13;for(let C=0;C<3;C++){h(_+He(-1,1),0,-137-C*3.4,3,3.6+C%2,2.2,"#2C2E38");for(let U=0;U<5;U++)for(let z=0;z<3;z++)x(_-.9+z*.9,.7+U*.65,-137-C*3.4+1.14,.5,.24,.1,Ue([O.g,O.sky,O.y,O.r]))}g.push([_,-144,4.4])}r=Bt.tile;{let R=Lt(-157.5)-13;h(R,0,-157.5,11,.35,8,"#fff"),h(R,.35,-157.5,10.6,.1,7.6,O.b),h(R,.4,-157.5-3.6,10.6,7,.5,"#F6F3EA"),h(R-5.1,.4,-157.5,.5,7,7.6,"#F6F3EA"),h(R,7.4,-157.5,10.8,.9,7.8,O.b),h(R+5,.4,-157.5+3.4,.6,7,.6,O.ink),$("booth-3d.jpg",R+.6,4.1,-157.5-3.2,7.2,4.4,0,O.ink),k("Booth, in 3D.",R,7.86,-157.5+4.05,7,.86,0,{bg:O.b,fg:"#fff",font:"EB Garamond",st:"italic",fr:O.b}),h(R+2,.4,-157.5+1.6,3,1.6,1.2,"#fff"),h(R+2,2,-157.5+1.6,3.2,.2,1.4,O.ink),h(R-2.4,.4,-157.5+1.2,1.2,1,1.2,O.y),[-3,0,3].forEach(V=>x(R+V,7.2,-157.5+3.4,.7,.25,.7,"#fff")),g.push([R,-157.5,6.2])}r=0;let Yt=B=>Ln.find(R=>R.id===B),ue=[],ve={},Fe=["#4B4A72","#3F4B74","#54456F","#46506F"];for(let B=0;B<8;B++)[-1,1].forEach(R=>{let V=-173-B*8.6,F=6,Y=[7,9.5,8,11][(B+(R>0?2:0))%4],M=Math.round(Lt(V)+R*(18.2+F/2)),_=Fe[(B+(R>0?1:0))%4];r=Bt.brick,h(M,0,V,F,Y,7.6,_),r=Bt.metal,h(M,Y,V,F+.4,.5,8,O.ink),r=0;for(let C=0;C<Math.floor((Y-3)/2.2);C++)for(let U=0;U<4;U++)(B*3+C*5+U*7)%4==0&&x(M-R*(F/2+.03),2.6+C*2.2,V-2.6+U*1.75,.1,1,.8,"#8A6430");g.push([M,V,4,1])});let Me=(B,R,V,F,Y,M,_,C=.24)=>{let U=Yt(B),z=Lt(V)+R,G=Math.sin(M),at=Math.cos(M);r=Bt.tile,h(z,0,V,F+1.2,.5,3.2,"#E9E4D6",M),r=Bt.metal,[-.36,.36].forEach(Mt=>h(z+at*F*Mt-G*.75,.5,V-G*F*Mt-at*.75,.4,2.6,.4,O.ink,M)),r=0;let J=2.55+Y/2,K=U.i?$(U.i,z,J,V,F,Y,M,_,1.02,C):I(rn(),z,J,V,F,Y,M,1.02);if(!U.i){K.rotation.x=-C;let Mt=Math.cos(C)*.28;h(z-G*Mt,J-Math.sin(C)*.28-Y/2-.3,V-at*Mt,F+.6,Y+.6,.4,_,M,-C)}let dt=k(U.t+`
`+U.s,z+G*1,1.42,V+at*1,Math.min(F,7.6),1.5,M,{bg:"#fff",fg:O.ink,font:"Noto Sans JP",st:"700",fr:_});return ue.push({id:B,x:z,y:J,z:V,m:K,h:Y,w:F,ry:M}),K},rn=()=>D(240,150,B=>{B.fillStyle="#FFF4C9",B.fillRect(0,0,240,150);let R=[O.y,O.p,O.sky,O.g,O.r,O.b,"#fff",O.y];for(let V=0;V<8;V++)B.fillStyle=O.ink,B.fillRect(17+V%4*53,14+(V/4|0)*54,47,47),B.fillStyle=R[V],B.fillRect(20+V%4*53,17+(V/4|0)*54,41,41);B.fillStyle=O.ink,B.font="17px 'DotGothic16'",B.fillText("AUTO POST \u25CF",18,142)});[["omron","#EDE8DA"],["grani",O.p],["odjaseiki",O.sky],["ecolead",O.g],["jci",O.y],["grani-ig",O.p],["secret","#B9B4A8"]].forEach(([B,R],V)=>Me(B,-10.2,-177-V*9,8.4,4.9,.46,R));let Le=(B,R,V,F,Y)=>{let M=Lt(V)+F;r=Bt.metal,[-3.9,3.9].forEach(_=>h(M+_,0,V-.3,.4,4.6,.4,O.ink)),r=0,k(R,M,5.6,V,8.4,1.9,0,{bg:Y,fg:"#fff",font:"Noto Sans JP",st:"700",fr:"#fff"}),ve[B]={x:M,y:3.4,z:V}},De=(B,R,V,F)=>{let Y=Yt(B),M=R+Lt(V),_=-.34;r=Bt.metal,h(M,0,V,2.4,1.5,2,F,_),h(M,1.5,V,2.4,.25,2.2,O.ink,_),h(M-Math.sin(_)*.45,1.75,V-Math.cos(_)*.45,2.4,2.5,1.1,F,_),r=0;let C=$(Y.i,M+Math.sin(_)*.34,3.05,V+Math.cos(_)*.34,1.95,1.55,_,O.ink,1.15,.12);x(M-Math.sin(_)*.4,4.25,V-Math.cos(_)*.4,2.5,.5,1.2,O.y,_),ue.push({id:B,x:M,y:3.05,z:V,m:C,h:3,small:1})};Le("g-game","\u30B2\u30FC\u30E0 5\u672C",-223.5,10.4,"#1FA9E0"),[["hayate",6.6,-215,O.b],["sanpai",10.2,-215,O.r],["jump",6.6,-220,O.g],["puzzle",10.2,-220,O.p],["race",13.8,-220,"#1FA9E0"]].forEach(B=>De(...B));let Be=(B,R,V,F,Y)=>{let M=Lt(V)+R,_=-.34;r=Bt.tile,h(M,0,V,F+.8,.4,2,"#DCE3EE",_),r=Bt.metal,h(M-Math.sin(_)*.6,.4,V-Math.cos(_)*.6,.35,2,.35,O.ink,_),r=0;let C=$(Yt(B).i,M,1.3+Y/2,V,F,Y,_,"#fff",1.08,.24);ue.push({id:B,x:M,y:1.3+Y/2,z:V,m:C,h:Y,small:1})};Le("g-app","\u30A2\u30D7\u30EA\u30FB\u52D5\u753B",-203.5,10.4,"#6B5BD6"),Be("app",7.6,-198.5,4.8,3.4),Be("movie",13.2,-198.5,4.8,3.4),Le("g-lp","LP\u30B5\u30F3\u30D7\u30EB 6\u672C",-190.5,10.4,"#E23FA0"),[["salon",6.8,-179],["ramen",10.4,-179],["english",14,-179],["recruit",6.8,-185.5],["kicks",10.4,-185.5],["fes",14,-185.5]].forEach(B=>Be(...B,2.8,3.7));for(let B=0;B<6;B++)h(Lt(-169.5)-5+B*2,0,-169.5,1.1,.04,3,"#F6F3EA");{let R=Lt(-168.5);[-7.4,7.4].forEach(V=>{h(R+V,0,-168.5,1.1,11,1.1,O.ink),x(R+V,1,-168.5+.6,.4,9,.1,"#FFD98A")}),h(R,11,-168.5,16.4,3.4,1.2,O.ink),Q("All works.","italic 500 PXpx 'EB Garamond'",40,R,11,-168.5+.7,.081,.3,"#FFF1C4",1),k("\u25C0 \u304A\u5BA2\u3055\u307E\u306E\u5B9F\u7E3E",R-12.4,3.4,-168.5-.4,8,1.7,0,{bg:"#E3A900",fg:O.ink,font:"Noto Sans JP",st:"700",fr:"#fff"}),k("\u30B5\u30F3\u30D7\u30EB \u25B6",R+12.4,3.4,-168.5-.4,8,1.7,0,{bg:"#1FA9E0",fg:"#fff",font:"Noto Sans JP",st:"700",fr:"#fff"}),r=Bt.metal,[-15.8,-9,9,15.8].forEach(V=>h(R+V,0,-168.5-.8,.35,3.2,.35,O.ink)),r=0}for(let B=-173;B>-236;B-=3){let R=Lt(B);x(R-4.4,.02,B,.14,.06,2.2,"#FFC24D"),x(R+4.4,.02,B,.14,.06,2.2,"#4FC3F0")}["\u96A0\u3055\u306A\u3044\u3002","\u5171\u6709\u3059\u308B\u3002","\u4F38\u3070\u3059\u3002"].forEach((B,R)=>{let V=[-243,-250.5,-258][R],F=[-1,1,-1][R],Y=Lt(V)+F*7.6,M=Re(V);r=Bt.stone,h(Y,M-3,V,5.4,3.4,2.2,"#F6F3EA"),h(Y,M+.4,V,5,.3,1.8,O.ink);let _=[O.b,O.y,O.r][R];h(Y,M+.7,V-.1,.4,1,.4,O.ink),k(B,Y,M+3.2,V+.2,5.6,2.6,-F*.3,{bg:"#fff",fg:O.ink,font:"Shippori Mincho",st:"700"}),h(Y,M+4.65,V,5.7,.4,.6,_,-F*.3),g.push([Y,V,2.6])});{let B=1,R=-8,V=[O.b,O.y,O.r,O.g,O.p];for(let F=0;F<70;F++){let Y=-238-F*.42,M=F/70;B=Re(Y)+1.2+Math.pow(M,5)*17+M*2,x(Lt(Y)+11+M*2.5,B,Y,.8,.8+Math.pow(M,4)*4,.5,V[Math.min(4,F/14|0)])}}{let R=Lt(-279),V=Re(-279),F=s.length,Y=u.length;r=Bt.tile;for(let _=0;_<3;_++)h(R,V+_*.4,-279,12-_*2,.4,10-_*2,_&1?"#E7E2D5":"#F6F3EA");r=Bt.metal;let M=V+1.2;[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(_=>h(R+_[0],M,-279+_[1],.5,6,.5,O.r)),h(R,M,-279,4,.4,4,O.r),h(R,M+6,-279,4.4,1.1,4.4,O.r),h(R,M+7.1,-279,3.4,.6,3.4,O.r),h(R,M+7.7,-279,1.2,.5,1.2,O.y),h(R,M+.4,-279-1.6,3,5.6,.15,"#CFE0FF"),[-1.85,1.85].forEach(_=>[1.6,3.2,4.8].forEach(C=>h(R+_,M+C,-279,.2,.2,3.2,O.r))),k("TALK ABOUT AI",R,M+6.55,-279+2.35,3.8,.8,0,{bg:"#fff",fg:O.ink,fr:O.r}),h(R,M+.4,-279-.9,1.1,2.4,.9,O.ink),h(R,M+2.8,-279-.7,1.3,.5,1,O.y),x(R,M+5.7,-279,2.4,.3,2.4,"#FFF1C4"),[-5.4,5.4].forEach(_=>[3.6,-3.6].forEach(C=>{r=Bt.metal,h(R+_,V+.4,-279+C,.8,1,.8,O.ink),x(R+_,V+1.4,-279+C,.6,.8,.6,"#FFD98A")})),g.push([R,-279,3]);{for(let C=F;C<s.length;C++){let U=s[C];U.x=R+(U.x-R)*1.42,U.z=-279+(U.z- -279)*1.42,U.y=V+(U.y-V)*1.42,U.w*=1.42,U.h*=1.42,U.d*=1.42}for(let C=Y;C<u.length;C++){let U=u[C];U.position.set(R+(U.position.x-R)*1.42,V+(U.position.y-V)*1.42,-279+(U.position.z- -279)*1.42),U.scale.setScalar(1.42)}}ut(-12,-273,1.3,["#FF9EC4","#FFB3D2"]),ut(12.5,-276,1.4,["#FF9EC4","#FFB3D2"]),ut(-13,-286,1.5,["#FF9EC4","#FFC4DC"]),ut(13,-287,1.2,["#FF9EC4","#FFB3D2"]),r=0,Q("Stay hungry,","italic 500 PXpx 'EB Garamond'",60,R,V+18.6,-295,.068,.6,O.ink),Q("Stay mania.","italic 500 PXpx 'EB Garamond'",60,R,V+14.9,-295,.068,.6,O.ink)}{let B=document.createElement("canvas");B.width=B.height=64;let R=B.getContext("2d"),V=R.createRadialGradient(32,32,2,32,32,31);V.addColorStop(0,"rgba(255,255,255,.55)"),V.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=V,R.fillRect(0,0,64,64);let F=new Di(B),Y=new js({map:F,transparent:!0,depthWrite:!1,opacity:.55});[-39,-163].forEach(M=>[-1,1].forEach(_=>{for(let C=0;C<13;C++){let U=new Fr(Y),z=Lt(M)+_*(22+He(-.5,2.5)),G=M+He(-3.6,3.6),at=yi()*6,J=He(3.5,8),K=He(-25,-15);P.push(dt=>{let Mt=(dt*.12+at)%1;U.position.set(z+_*Mt*4,K+Mt*5,G),U.scale.setScalar(J*(.6+Mt))}),i.add(U)}}))}{let B=new Qs(.46,.46,.16,8);B.rotateX(Math.PI/2);let R=new Xe({color:O.y,emissive:"#FFB000",emissiveIntensity:.55,flatShading:!0}),V=[],F=(Y,M,_)=>{for(let C=0;C<M;C++){let U=Y-C*2;V.push([_(C)+Lt(U),1.2,U])}};F(-6,3,()=>0),F(-20,5,Y=>Math.sin(Y)*2),F(-82,3,Y=>(Y-1)*4),F(-108,6,Y=>Math.sin(Y*1.2)*3),F(-136,5,()=>0),F(-160,3,()=>0),F(-242,8,()=>0),V.forEach((Y,M)=>{Y[1]+=Re(Y[2])+(M%7==3?1.7:0);let _=new Te(B,R);_.position.set(...Y),_.castShadow=!0,i.add(_),E.push(_)})}let $t={night:{value:0},time:{value:0},cut:{value:new Ht(1e4,0)}},X=Cd($t),We=new Wn;We.onBeforeCompile=B=>{B.uniforms.uN=$t.night,B.uniforms.uT=$t.time,B.uniforms.uC=$t.cut,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);`+ph.replace("hz_=instanceMatrix[3].z","hz_=instanceMatrix[3].z+3.")),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN,uT;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
float fl=vR>.93?step(.35,fract(uT*.7+vR*9.)):1.;diffuseColor.rgb*=mix(.92,1.35+vR*.75,uN)*mix(1.,mix(.25,1.,fl),uN);`)};let oe=new Rl(i,[X,We]);oe.load(s);{let B=document.createElement("canvas");B.width=B.height=32;let R=B.getContext("2d");for(let G=0;G<15;G++){let at=2+G*2,J=10+G*7%19;R.fillStyle=["#86AE55","#9CC168","#769D4A","#B0CF7C"][G%4];for(let K=0;K<J;K++)R.fillRect(at+Math.round(Math.sin(G*2.1)*K*K*.012),31-K,K>J*.6?1:2,1)}let V=new Di(B);V.colorSpace=hn,V.magFilter=be;let F=new gi(1,1).translate(0,.5,0),Y=F.clone().rotateY(Math.PI/2),M=dh([F,Y]),_=M.attributes.normal;for(let G=0;G<_.count;G++)_.setXYZ(G,0,1,0);let C=new Xe({map:V,alphaTest:.5,side:Yn});C.onBeforeCompile=G=>{G.uniforms.uT=$t.time,G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 q_=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(uT*1.7+q_.x*.6+q_.z*.4),cos(uT*1.3+q_.x*.5))*.10*position.y;}`)};let U=new Xn(M,C,st.length);st.forEach((G,at)=>{a.compose(c.set(G[0],G[1],G[2]),o.setFromEuler(l.set(0,at*1.3,0)),f.set(G[3],G[3]*.8,G[3])),U.setMatrixAt(at,a)}),U.frustumCulled=!1,i.add(U);let z=new ae().makeScale(0,0,0);oe.mow=(G,at,J)=>{let K=0;st.forEach((dt,Mt)=>{dt[3]&&Math.abs(dt[0]-G)<.55&&Math.abs(dt[2]-J)<.55&&Math.abs(dt[1]-at)<.9&&(dt[3]=0,U.setMatrixAt(Mt,z),K++)}),K&&(U.instanceMatrix.needsUpdate=!0)}}return{groups:ve,pins:m,solids:g,boards:u,anim:P,coins:E,walls:ce,gacha:Ot,spots:ue,clouds:Xt,shade:$t,yard:oe,count:s.length}}function Il(i){let t=[],e=(x,p,S,m,g,u,P)=>{let E=new Oe(m,g,u);E.translate(x,p+g/2,S);let A=E.attributes.position.count,w=new Float32Array(A*3),d=new Ft(P);for(let b=0;b<A;b++)w[b*3]=d.r,w[b*3+1]=d.g,w[b*3+2]=d.b;E.setAttribute("color",new un(w,3)),E.deleteAttribute("uv"),t.push(E)},n=i.c,s="#1D1D1F",r=i.a||"#FF4B3A",a=.34;e(0,a,0,1.5,.98,1.1,n),e(0,a+.12,0,1.72,.74,1,n),e(0,a+.12,0,1.4,.74,1.26,n),e(0,a+.92,0,1.3,.14,.96,i.cap||s),i.pants&&e(0,a-.02,0,1.52,.3,1.12,i.pants);let o=.64;i.gl?([-.33,.33].forEach(x=>{e(x,a+.42,o,.46,.4,.06,s),e(x,a+.49,o+.03,.3,.26,.06,"#fff"),e(x+.02,a+.55,o+.06,.12,.14,.05,s)}),e(0,a+.58,o,.24,.08,.06,s),e(0,a+.24,o,.34,.09,.05,s)):([-.3,.3].forEach(x=>e(x,a+.44,o,.18,.34,.06,s)),e(0,a+.26,o,.34,.1,.06,s)),i.t==="cat"?[-.5,.5].forEach(x=>{e(x,a+.98,0,.34,.36,.3,s),e(x,a+1,.1,.18,.22,.14,"#FF8DEA")}):i.t==="horn"?[-.45,.45].forEach(x=>e(x,a+.98,0,.18,.44,.18,r)):(e(0,a+1.04,0,.14,.26,.14,s),e(0,a+1.28,0,.34,.24,.34,r));let l=new Te(dh(t),new tr({vertexColors:!0,roughness:.34,metalness:0}));l.castShadow=!0,l.receiveShadow=!0;let c=new an,f=new an;f.add(l),c.add(f);let v=[];[-.38,.38].forEach(x=>{let p=new Te(new Oe(.42,.34,.66),new Xe({color:s}));p.position.set(x,.17,.06),p.castShadow=!0,c.add(p),v.push(p)});let h=[];return[-.98,.98].forEach(x=>{let p=new Te(new Oe(.24,.42,.3),new Xe({color:n}));p.position.set(x,.78,0),p.castShadow=!0,f.add(p),h.push(p)}),c.userData={body:f,ft:v,ar:h},c}function gh(i,t,e){let n=i.userData,s=Math.min(1,e),r=Math.sin(t*13);n.ft[0].position.set(-.38,.17+Math.max(0,r)*.22*s,.06+r*.3*s),n.ft[1].position.set(.38,.17+Math.max(0,-r)*.22*s,.06-r*.3*s),n.body.position.y=Math.abs(r)*.1*s+(1-s)*Math.sin(t*3)*.03,n.ar[0].rotation.x=-r*.9*s,n.ar[1].rotation.x=r*.9*s,n.body.rotation.z=r*.05*s}var Sx="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",xh="float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",bx=`precision highp float;varying vec2 vUv;
uniform sampler2D tC,tD,tG;uniform mat4 iPV,PV;uniform vec3 cam,top,mid,bot,sunDir,sunCol,hero;uniform vec2 res;uniform float nr,fr,fogD,night,sunset,wet,time,codeR,codeOn,ink,th,gain,pale,fk,fr2;uniform vec3 fp;
${xh}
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
    float fr_=.45*mix(.25,.85,pow(1.-max(dot(-rd,n),0.),2.));float pud=mix(.55,1.,step(.45,h2(floor(wp.xz/2.5))));o=mix(o,rc*vec3(.95,.95,1.05),w*fr_*pud);}}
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
 if(fk>.001){float dd_=bg?99.:length((wp-fp)*vec3(1.,.8,1.));o*=mix(1.,mix(.36,1.05,smoothstep(fr2*1.55,fr2*.85,dd_)),fk);}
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
 gl_FragColor=vec4(o,1.);}`,wx="precision highp float;varying vec2 vUv;uniform sampler2D t;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float f=float(i);float g=exp(-f*f/11.);vec3 c=texture2D(t,vUv+dir*f).rgb;if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.9,m);}s+=min(c,vec3(6.))*g;w+=g;}gl_FragColor=vec4(s/w,1.);}",Tx=`precision highp float;varying vec2 vUv;uniform sampler2D tD,tM;uniform mat4 iPV,sM;uniform vec3 cam,sunDir;uniform float amt,time;${xh}
void main(){float d=texture2D(tD,vUv).x;vec4 p=iPV*vec4(vUv*2.-1.,d*2.-1.,1.);vec3 wp=p.xyz/p.w,rd=wp-cam;float L=min(length(rd),62.);rd=normalize(rd);float s=0.,j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
 for(int i=0;i<20;i++){vec3 q=cam+rd*L*(float(i)+j)/20.;vec4 c=sM*vec4(q,1.);c.xyz/=c.w;float v=1.;if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.)v=step(c.z-.002,texture2D(tM,c.xy).r);float w=exp(-max(q.y,0.)*.10)*step(-14.,q.y);s+=v*w;}
 float mu=dot(rd,sunDir);float ph=.35+.65*pow(max(mu*.5+.5,0.),3.);gl_FragColor=vec4(vec3(max(0.,s/20.-.22)*L*.0052*ph*amt),1.);}`,Ax=`precision highp float;varying vec2 vUv;uniform sampler2D tS,tB,tL,tD,tR;uniform vec3 rayC;uniform vec2 res,out_;uniform float nr,fr,focus,time,bloom,dofK,codeOn,flash,soft,css;${xh}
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
 c*=1.-codeOn*.10*step(.5,fract(p.y/css/3.));c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`;function Pd(i,t){let e=new os(-1,1,1,-1,0,1),n=new Te(new gi(2,2)),s=new rs;s.add(n);let r=(b,D)=>new qn({vertexShader:Sx,fragmentShader:b,uniforms:D,depthTest:!1,depthWrite:!1}),a=b=>({value:b}),o=document.createElement("canvas");o.width=256,o.height=16;let l=o.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,256,16),l.fillStyle="#fff",l.font="15px DotGothic16,monospace",l.textAlign="center",[..."01<>/{}=;AImania#"].slice(0,16).forEach((b,D)=>l.fillText(b,D*16+8,13));let c=new Di(o);c.magFilter=c.minFilter=be,c.generateMipmaps=!1;let f,v,h,x,p,S,m=(b,D,I={})=>new Rn(b,D,{type:kn,minFilter:on,magFilter:on,depthBuffer:!1,...I}),g=r(bx,{tC:a(null),tD:a(null),tG:a(c),iPV:a(new ae),PV:a(new ae),cam:a(new Z),top:a(new Ft),mid:a(new Ft),bot:a(new Ft),sunDir:a(new Z(0,1,0)),sunCol:a(new Ft),hero:a(new Z),res:a(new Ht),nr:a(1),fr:a(500),fogD:a(.006),night:a(0),sunset:a(0),wet:a(0),time:a(0),codeR:a(0),codeOn:a(0),ink:a(0),th:a(1),gain:a(1),pale:a(0),fk:a(0),fr2:a(8),fp:a(new Z)}),u=r(wx,{t:a(null),dir:a(new Ht),th:a(0)}),P=r(Ax,{tS:a(null),tB:a(null),tL:a(null),tD:a(null),tR:a(null),rayC:a(new Ft),res:a(new Ht),out_:a(new Ht),nr:a(1),fr:a(500),focus:a(14),time:a(0),bloom:a(.8),dofK:a(1),codeOn:a(0),flash:a(0),soft:a(0),css:a(1)}),E=r(Tx,{tD:a(null),tM:a(null),iPV:a(new ae),sM:a(new ae),cam:a(new Z),sunDir:a(new Z),amt:a(1),time:a(0)}),A,w,d={S:g.uniforms,F:P.uniforms,Y:E.uniforms,sun:null,w:0,h:0,size(b,D,I){let q=Math.max(160,Math.round(b/I)),$=Math.max(160,Math.round(D/I));d.w=q,d.h=$,[f,v,h,x,p,S].forEach(ht=>ht&&ht.dispose()),f=m(q,$,{depthBuffer:!0,minFilter:be,magFilter:be}),f.depthTexture=new ii(q,$,dn),f.depthTexture.minFilter=f.depthTexture.magFilter=be,v=m(q,$);let k=Math.round(b/7),Q=Math.round(D/7);p=m(k,Q),S=m(k,Q),A&&A.dispose(),w&&w.dispose(),A=m(Math.round(b/3),Math.round(D/3)),w=m(Math.round(b/3),Math.round(D/3));let rt=Math.max(1,Math.round(1.15/I));g.uniforms.th.value=rt,g.uniforms.gain.value=Math.max(1,1.7/(rt*I)),P.uniforms.css.value=1/I,g.uniforms.res.value.set(q,$),P.uniforms.res.value.set(q,$)},render(b,D,I){let q=(ot,st)=>{n.material=ot,i.setRenderTarget(st),i.render(s,e)};i.setRenderTarget(f),i.setClearColor(0,0),i.clear(),i.render(b,D);let $=g.uniforms;$.tC.value=f.texture,$.tD.value=f.depthTexture,$.PV.value.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),$.iPV.value.copy($.PV.value).invert(),$.cam.value.copy(D.position),$.nr.value=D.near,$.fr.value=D.far,q(g,v);let k=u.uniforms,Q=(ot,st,et,At,Kt)=>{k.t.value=ot.texture,k.th.value=Kt,k.dir.value.set(At/st.width,0),q(u,st),k.t.value=st.texture,k.th.value=0,k.dir.value.set(0,At/st.height),q(u,et)};Q(v,p,S,1.25,1.15);let rt=E.uniforms,ht=d.sun;ht&&ht.shadow.map&&ht.shadow.map.depthTexture&&(rt.tD.value=f.depthTexture,rt.tM.value=ht.shadow.map.depthTexture,rt.iPV.value.copy($.iPV.value),rt.sM.value.copy(ht.shadow.matrix),rt.cam.value.copy(D.position),rt.sunDir.value.copy($.sunDir.value),q(E,A),Q(A,w,A,.55,0)),P.uniforms.tR.value=A.texture;let ft=P.uniforms;ft.tS.value=v.texture,ft.tB.value=v.texture,ft.tL.value=S.texture,ft.tD.value=f.depthTexture,ft.nr.value=D.near,ft.fr.value=D.far,ft.out_.value.set(I.x,I.y),q(P,null)}};return d}var qe,fn,ua,ha=!1,_h=0,Oi=0,Pl=0,vh,Ex=i=>440*Math.pow(2,(i-69)/12),Cx=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],Rx=[[76,0,72,74,0,69,0,72,74,0,76,0,79,0,76,74],[72,0,69,0,72,74,0,77,76,0,72,0,69,0,0,67],[67,0,72,0,76,0,79,76,0,74,72,0,74,0,0,72],[74,0,71,0,74,76,0,74,71,0,67,0,71,74,0,0]];function Dn(i,t,e,n,s,r=ua){let a=qe.createOscillator(),o=qe.createGain();a.type=n,a.frequency.value=Ex(t),o.gain.setValueAtTime(s,i),o.gain.exponentialRampToValueAtTime(8e-4,i+e),a.connect(o).connect(r),a.start(i),a.stop(i+e+.02)}function Bi(i,t,e,n){let s=qe.createBuffer(1,qe.sampleRate*t,qe.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=(Math.random()*2-1)*(1-c/r.length);let a=qe.createBufferSource(),o=qe.createGain(),l=qe.createBiquadFilter();l.type="highpass",l.frequency.value=n,a.buffer=s,o.gain.value=e,a.connect(l).connect(o).connect(ua),a.start(i)}function Ld(){if(ha){for(;Oi<qe.currentTime+.18;){let i=(_h>>4)%8,t=_h&15,e=Cx[i&3],n=Pl>=7,s=n?.125:.135;t%4==0&&Dn(Oi,e[0]-12+(t==12?7:0),.22,"triangle",.2),t%2==0&&Dn(Oi,e[t>>1&3]+(n?0:12),n?.16:.09,"square",.022);let r=Rx[i&3][t];r&&(i<4||t%3!=1)&&Pl!=8&&Dn(Oi,r+0,.2,n?"sawtooth":"square",n?.026:.034),Pl>=2&&(t%8==0&&Bi(Oi,.06,.1,60),t%8==4&&Bi(Oi,.09,.055,1800),t%2&&Bi(Oi,.025,.018,7e3)),Oi+=s,_h++}vh=setTimeout(Ld,60)}}var Ie={get on(){return ha},start(){qe||(qe=new(window.AudioContext||window.webkitAudioContext),fn=qe.createGain(),fn.gain.value=.55,fn.connect(qe.destination),ua=qe.createGain(),ua.gain.value=.8,ua.connect(fn)),qe.resume(),ha=!0,Oi=qe.currentTime+.05,clearTimeout(vh),Ld()},stop(){ha=!1,clearTimeout(vh),qe&&qe.suspend()},zone(i){Pl=i},fx(i){if(!ha)return;let t=qe.currentTime;if(i=="dig")Bi(t,.12,.5,300),Bi(t+.02,.07,.35,1200),Dn(t,38+Math.random()*6,.09,"triangle",.25,fn);else if(i=="crash")Bi(t,.5,.9,90),Bi(t+.03,.28,.5,900),Bi(t+.16,.3,.22,2200),Dn(t,31,.3,"triangle",.6,fn),Dn(t+.01,43,.14,"square",.1,fn);else if(i=="put")Bi(t,.06,.3,200),Dn(t,50,.08,"triangle",.25,fn);else if(i=="coin")Dn(t,88,.08,"square",.07,fn),Dn(t+.07,95,.22,"square",.07,fn);else if(i=="jump"){let e=qe.createOscillator(),n=qe.createGain();e.type="square",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(720,t+.16),n.gain.setValueAtTime(.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n).connect(fn),e.start(t),e.stop(t+.22)}else if(i=="open")[72,76,79].forEach((e,n)=>Dn(t+n*.05,e,.14,"square",.05,fn));else if(i=="card")[84,88].forEach((e,n)=>Dn(t+n*.05,e,.1,"triangle",.12,fn));else if(i=="gacha")for(let e=0;e<9;e++)Dn(t+e*.09,60+e*2+(e&1)*5,.07,"square",.05,fn);else if(i=="get")[72,76,79,84,79,84,88].forEach((e,n)=>Dn(t+n*.08,e,.2,"square",.055,fn));else if(i=="code")for(let e=0;e<14;e++)Dn(t+e*.035,90-e*3,.05,"sawtooth",.03,fn);else i=="clear"&&[72,72,72,76,79,76,79,84].forEach((e,n)=>Dn(t+n*.12,e,.3,"square",.06,fn))}};function Dd(i){let t="shadowmap_pars_fragment",e=le[t],n="float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;",s=e.lastIndexOf(n),r="shadow = step( shadowCoord.z, depth );",a=e.indexOf(r,s);if(s<0||a<0)return;let o=i?5:8,l=i?8:16,c=e.indexOf("#endif",a)+6;le[t]=e.slice(0,s)+`
 const float SW=92.,SD=189.;float ph=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float bz=0.,bn=0.;
 for(int i=0;i<${o};i++){float r=sqrt((float(i)+.5)/${o}.),t=float(i)*2.399963+ph;float d=textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*(1.1/SW),0.).r;if(d<shadowCoord.z-.0006){bz+=d;bn+=1.;}}
 if(bn<.5)shadow=1.;else{float w=clamp((shadowCoord.z-bz/bn)*SD*.075,.035,1.1);float s=0.;for(int i=0;i<${l};i++){float r=sqrt((float(i)+.5)/${l}.),t=float(i)*2.399963+ph;s+=step(shadowCoord.z-w*.45/SD,textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*w/SW,0.).r);}shadow=s/${l}.;}
`+e.slice(c)}var Nt=i=>document.querySelector(i),da=i=>[...document.querySelectorAll(i)],Ke=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ll=new URLSearchParams(location.search),zi=matchMedia("(hover:none)").matches,yh=matchMedia("(prefers-reduced-motion:reduce)").matches,pn=(i,t,e)=>i+(t-i)*e,Tn=(i,t,e)=>Math.min(e,Math.max(t,i)),Dl=(i,t,e)=>(e=Tn((e-i)/(t-i),0,1),e*e*(3-2*e)),Ix="https://aimania.tech/site/";Px().catch(i=>{console.error(i),document.body.classList.add("nogl"),Nt("#boot").classList.add("err")});async function Px(){let i=Nt("#cv"),t;try{t=new Tl({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(y){throw y}let e={sh:zi?2048:4096,hi:zi?3:5},n=Nt("#ld i"),s=Nt("#ld b"),r=y=>{n.style.width=y+"%",s.textContent=Math.round(y)+"%"};r(8),await Promise.race([Promise.all(["italic 500 40px 'EB Garamond'","16px DotGothic16","700 20px 'Shippori Mincho'","700 20px 'Noto Sans JP'"].map((y,L)=>document.fonts.load(y,["Stay hungry,mania.","\u3042\u25B60","\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002\u3064\u304F\u308B\u307E\u308F\u3059\u305D\u3060\u3066\u308B","\u25C0\u25B6\u304A\u5BA2\u3055\u307E\u306E\u5B9F\u7E3E\u30B5\u30F3\u30D7\u30EB\u30B2\u30FC\u30E0\u30A2\u30D7\u30EA\u30FB\u52D5\u753B\u672C0123456789"+Ln.map(H=>H.t+H.s).join("")][L]))),new Promise(y=>setTimeout(y,4500))]),r(35),await new Promise(y=>setTimeout(y,30)),t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=yc,Dd(zi),t.toneMapping=$n;let a=new rs,o=new yn(40,1,1,620),l=new Hr("#fff","#c9b48a",1.1),c=new qr("#fff",2.4);c.castShadow=!0,c.shadow.mapSize.set(e.sh,e.sh),Object.assign(c.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:190}),c.shadow.bias=-3e-4,c.shadow.normalBias=.06,a.add(l,c,c.target);let f=new as("#FF4FD0",0,26,1.6),v=new as("#38B6FF",0,26,1.6),h=new as("#FFE0A0",0,14,1.5);a.add(f,v,h);let x=Id(a,e);r(75),await new Promise(y=>setTimeout(y,20));let p=Pd(t,e);p.sun=c;let S=Il({c:O.y,gl:1,pants:O.b,a:O.r});S.scale.setScalar(1.7),a.add(S);let m=Il({c:O.y,gl:1,pants:O.b,a:O.r});m.scale.setScalar(17),m.traverse(y=>{y.material&&(y.material=y.material.clone(),y.material.onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.62,.56,.48);`)})}),m.position.set(-50,-6,-70),m.rotation.y=.86,m.traverse(y=>{y.frustumCulled=!1,y.castShadow=!1,y.receiveShadow=!1}),a.add(m);let g=new an;{let y=new Xe({color:"#FFD21F",emissive:"#FFB000",emissiveIntensity:.12});[[0,0,0,1.1,.22,.9]].concat([-.45,0,.45].flatMap(L=>[[L,.28,.36,.2,.36,.18],[L,.28,-.36,.2,.36,.18]])).forEach(L=>{let H=new Te(new Oe(L[3],L[4],L[5]),y);H.position.set(L[0],L[1],L[2]),g.add(H)}),g.position.set(0,1.62,0),g.visible=!1,S.userData.body.add(g)}let u={x:0,z:9,y:0,vy:0,a:0,sp:0,walk:0,auto:null},P=[[O.p,"",4.5,-1,"one more thing\u2026"],[O.sky,"cat",-3.5,-9,"hello, mania."],[O.g,"horn",6,-25,"\u4ECA\u65E5\u306F\u4F55\u3092\u3055\u308F\u308B\uFF1F"],[O.p,"horn",7.6,-88,"\u307E\u308F\u3057\u3066\u307F\u3066"],[O.g,"",-8,-90,"\u4F55\u304C\u51FA\u308B\u304B\u306A"],[O.y,"cat",5.4,-118,"\u307E\u308F\u3059\u3002"],[O.r,"horn",-5,-124,"\u305D\u3060\u3066\u308B\u3002"],[O.b,"",4.6,-112,"\u3064\u304F\u308B\u3002"],[O.sky,"cat",5.6,-142,"\u25CF running"],[O.p,"",-6,-153,"\u3050\u308B\u3063\u3068\u56DE\u3057\u3066\u307F\u3066"],[O.p,"",5.4,-271,"\u307E\u305A\u306F\u8A71\u3057\u3066\u307F\u308B\uFF1F"],[O.sky,"cat",-5.2,-274,"\u304A\u3064\u304B\u308C\u3055\u307E\uFF01"]].map(([y,L,H,nt,yt],vt)=>{let Vt=Il({c:y,t:L,a:L=="horn"?O.y:O.r});Vt.position.set(H+Lt(nt),Re(nt),nt),Vt.scale.setScalar(1.3),a.add(Vt);let te=document.createElement("div");return te.className="say",te.textContent=yt,Nt("#tags").append(te),{r:Vt,u:H,z:nt,el:te,o:vt*1.7,hx:H+Lt(nt)}}),E=new Z,A=[{id:"manifesto",l:"Here\u2019s to the manias.",s:"STAGE 01",x:Lt(-31)+15.2,y:11,z:-32,r:13},{id:"gacha",l:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",s:"STAGE 03",x:Lt(-95)-9,y:17,z:-92,r:11.5},{id:"create",l:"\u3064\u304F\u308B",s:"STAGE 04",x:Lt(-114)-13,y:12,z:-112,r:9.5},{id:"automate",l:"\u307E\u308F\u3059",s:"STAGE 04",x:Lt(-121)+13,y:12,z:-119,r:9.5},{id:"grow",l:"\u305D\u3060\u3066\u308B",s:"STAGE 04",x:Lt(-128)-13,y:12,z:-126,r:9.5},{id:"live",l:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",s:"STAGE 05",x:Lt(-144)+12.6,y:11,z:-141,r:11},{id:"booth",cut:-153.6,l:"3D\u30D6\u30FC\u30B9",s:"STAGE 05.5",x:Lt(-157)-13,y:9.6,z:-153,r:11.5},{id:"contact",l:"\u76F8\u8AC7\u3059\u308B",s:"GOAL",x:Lt(-279)+4.6,y:15.6,z:-277,r:9}];A.push({id:"words",l:"10\u306E\u3053\u3068\u3070",s:"STAGE 02",x:Lt(-52),y:6,z:-50,r:7}),["g-game","g-app","g-lp"].forEach((y,L)=>{let H=x.groups[y];A.push({id:y,l:["\u30B2\u30FC\u30E0","\u30A2\u30D7\u30EA\u30FB\u52D5\u753B","LP\u30B5\u30F3\u30D7\u30EB"][L],s:"SAMPLE",x:H.x,y:8,z:H.z+3,r:9})}),x.spots.forEach(y=>{let L=Ln.find(H=>H.id==y.id);A.push({id:"w-"+y.id,l:L.t.replace(" \u69D8","")+(L.t.includes("\u69D8")?" \u69D8":""),s:L.k+(L.y?" "+L.y:""),x:y.x,y:y.y+(y.small?y.h/2+.6:y.h/2+.7),z:y.z,r:y.small?3.4:9,small:y.small,work:y.id})}),A.forEach(y=>{let L=document.createElement("button");L.type="button",L.className="pin"+(y.small?" sm":""),L.innerHTML=`<small>${Ke(y.s)}</small><span>${Ke(y.l)}</span>`,L.addEventListener("click",H=>{H.stopPropagation(),Et(y)}),L.tabIndex=-1,Nt("#tags").append(L),y.el=L,y.v=new Z(y.x,y.y+Re(y.z)*(y.id=="contact"?0:1),y.z)});let w=[[30,"#2C7FCB","#78B6E2","#D9DCD8","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.5,.34],0,0,0,.0026,19,20,1.2],[-30,"#2C7FCB","#78B6E2","#D9DCD8","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.5,.34],0,0,0,.0026,19,20,1.2],[-60,"#2C7FCB","#7EB9E2","#E0DACE","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.52,.26],0,0,0,.0027,19,20,1],[-100,"#3F8FE8","#A7C8F5","#FFE4B8","#FFD9A0",5,"#C4CEF5","#9A8468",1.3,[-.6,.55,.1],0,.1,0,.0031,21,23,2.5],[-128,"#5A5FC4","#E99BA8","#FFC46B","#FFB765",5,"#F2D3D6","#A2849A",1.8,[-.62,.26,-.62],0,.75,0,.0035,20.5,22,1.5],[-152,"#3A2F8E","#D9548F","#FF9A4E","#FF8F55",3.8,"#E2B4E8","#7C66AC",2,[-.34,.1,-.93],.12,1,.1,.0039,19.5,21,1.5],[-172,"#0C0E33","#3B1F70","#C2418F","#A79BFF",1.4,"#8F90E0","#5A4A84",1.7,[-.35,.55,.3],.9,0,1,.0047,15.2,20,1.8],[-205,"#080A26","#1D1B55","#6A2C8E","#A6A8FF",1.2,"#868EDC","#4E4278",1.6,[-.35,.6,.3],1,0,1,.0048,15.2,20,1.8],[-236,"#0A0D30","#2A2467","#8E3F93","#B4B0FF",1.4,"#969CE0","#544676",1.6,[-.35,.6,-.2],1,0,.9,.0042,15.2,20,1.8],[-253,"#28307E","#B56FB0","#FFA58A","#FFB9A0",2.6,"#D6C6FF","#7E6A9C",1.6,[.1,.1,-.99],.25,.6,0,.0031,16,22,2],[-264,"#2F8FDD","#A9CBE4","#FFCF9A","#FFC98A",5.2,"#D8DCF6","#B79A7C",1.75,[0,.085,-.99],0,0,0,.0014,10.5,25,7.4],[-300,"#2F8FDD","#A9CBE4","#FFCF9A","#FFC98A",5.2,"#D8DCF6","#B79A7C",1.75,[0,.085,-.99],0,0,0,.0014,10.5,25,7.4]].map(y=>y.map(L=>typeof L=="string"?new Ft(L):Array.isArray(L)?new Z(...L).normalize():L)),d={top:new Ft,mid:new Ft,bot:new Ft,sc:new Ft,hc:new Ft,gc:new Ft,sd:new Z,n:[]};function b(y){let L=0;for(;L<w.length-2&&y<w[L+1][0];)L++;let H=w[L],nt=w[L+1],yt=Dl(0,1,Tn((H[0]-y)/(H[0]-nt[0]),0,1));d.top.lerpColors(H[1],nt[1],yt),d.mid.lerpColors(H[2],nt[2],yt),d.bot.lerpColors(H[3],nt[3],yt),d.sc.lerpColors(H[4],nt[4],yt),d.hc.lerpColors(H[6],nt[6],yt),d.gc.lerpColors(H[7],nt[7],yt),d.sd.lerpVectors(H[9],nt[9],yt).normalize(),d.si=pn(H[5],nt[5],yt),d.hi=pn(H[8],nt[8],yt),["night","sunset","wet","fog","ch","cd","cl"].forEach((vt,Vt)=>d[vt]=pn(H[10+Vt],nt[10+Vt],yt))}let D=new Ht,I=!1,q=1,$=1;function k(){let y=innerWidth,L=innerHeight,H=Math.min(devicePixelRatio||1,zi?2.5:2);I=L>y,t.setPixelRatio(H),t.setSize(y,L,!1),D.set(y*H,L*H),q=Math.max(+Ll.get("px")||Math.max(1/H,Math.sqrt(y*L/(zi?13e5:35e5))),.3)*$,p.size(y,L,q),o.aspect=y/L,o.fov=I?52:40,o.updateProjectionMatrix()}addEventListener("resize",k),k();let Q=["\u5165\u53E3","\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8","10\u306E\u3053\u3068\u3070","\u30AC\u30C1\u30E3","\u3067\u304D\u308B\u3053\u3068","\u4ED5\u7D44\u307F","3D\u30D6\u30FC\u30B9","\u5B9F\u7E3E","\u30E2\u30C3\u30C8\u30FC","\u76F8\u8AC7"];Nt("#rail ol").innerHTML=wn.map((y,L)=>`<li><button type="button" data-r="${y.id}" style="--c:${[O.y,O.sky,O.p,O.b,O.r,O.g,O.p,O.y,O.sky,O.r][L]}"><i></i><span>${Q[L]}</span></button></li>`).join(""),Nt("#rail").addEventListener("click",y=>{let L=y.target.closest("[data-r]");L&&Si(L.dataset.r)});let rt=["omron","grani","odjaseiki","ecolead","jci","grani-ig","secret"],ht=["omron","grani","odjaseiki"],j=(y,L,H)=>new Z(y,L,H),ft=y=>ps.find(L=>L.id==y).li.map(L=>L[0]).join("\u30FB"),ot=[{id:"manifesto",z:-25,x:4,c:j(Lt(-31)+16.6,6,-32.6),n:j(-.25,.22,1),w:11,h:7.5,k:"\u306F\u3058\u3081\u306B",t:"Here\u2019s to the manias.",d:"\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002",b:"\u305C\u3093\u3076\u8AAD\u3080"},{id:"words",z:-42,x:5,c:j(0,4,-46),n:j(0,.17,1),w:11,h:8.6,k:"10\u306E\u3053\u3068\u3070",t:"10\u306E\u3053\u3068\u3070",d:"",b:"",a:1},{id:"gacha",z:-84,x:-3,c:j(Lt(-95)-9,7.6,-91),n:j(.22,.22,1),w:13,h:17,k:"\u3042\u305D\u3076",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",d:"AI\u3067\u3067\u304D\u308B\u3053\u3068\u304C\u30011\u3064\u51FA\u3066\u304D\u307E\u3059\u3002",b:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",a:1},{id:"svc",z:-104,x:0,c:j(Lt(-120),4.6,-119),n:j(.16,.72,1),w:38,h:19,cut:-104,k:"\u3067\u304D\u308B\u3053\u3068",t:"\u3064\u304F\u308B\u30FB\u307E\u308F\u3059\u30FB\u305D\u3060\u3066\u308B",d:"\u3064\u304F\u3063\u3066\u7D42\u308F\u308A\u306B\u305B\u305A\u3001\u307E\u308F\u3057\u3066\u3001\u80B2\u3066\u308B\u3068\u3053\u308D\u307E\u3067\u3002",b:"3\u3064\u3092\u898B\u308B",a:1},{id:"create",cut:-112.6,z:-108.5,x:-5.4,c:j(Lt(-114)-13,5.4,-110.4),n:j(.38,.34,1),w:12.5,h:11,k:"\u3067\u304D\u308B\u3053\u3068 1/3",t:"\u3064\u304F\u308B",d:ft("create"),b:"\u304F\u308F\u3057\u304F\u898B\u308B"},{id:"automate",z:-115.5,x:5.4,c:j(Lt(-121)+13,5.4,-117.4),n:j(-.38,.34,1),w:12.5,h:11,k:"\u3067\u304D\u308B\u3053\u3068 2/3",t:"\u307E\u308F\u3059",d:ft("automate"),b:"\u304F\u308F\u3057\u304F\u898B\u308B"},{id:"grow",z:-122.5,x:-5.4,c:j(Lt(-128)-13,5.4,-124.4),n:j(.38,.34,1),w:12.5,h:11,k:"\u3067\u304D\u308B\u3053\u3068 3/3",t:"\u305D\u3060\u3066\u308B",d:ft("grow"),b:"\u304F\u308F\u3057\u304F\u898B\u308B"},{id:"live",z:-138.6,x:5.2,c:j(Lt(-144)+12.4,5.7,-140.6),n:j(-.3,.28,1),w:11,h:10.4,k:"\u6BCE\u65E5\u306E\u3057\u3054\u3068",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",d:"\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002",b:"1\u65E5\u306E\u6D41\u308C\u3092\u898B\u308B"},{id:"booth",cut:-153.6,z:-152.4,x:-5.4,c:j(Lt(-157)-13,4.2,-157),n:j(.3,.26,1),w:12.5,h:9.5,k:"\u5C55\u793A\u4F1A",t:"3D\u30D6\u30FC\u30B9",d:"\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\u3002",b:"3D\u3092\u52D5\u304B\u3059"},...rt.map((y,L)=>{let H=x.spots.find(yt=>yt.id==y),nt=Ln.find(yt=>yt.id==y);return{id:"w-"+y,z:H.z+2.4,x:-3.9,c:j(H.x,H.y-.75,H.z),n:j(Math.sin(H.ry),.27,Math.cos(H.ry)),w:9.6,h:7.4,k:`\u304A\u5BA2\u3055\u307E\u306E\u5B9F\u7E3E ${L+1}/7`,t:nt.t,d:nt.s,b:nt.yt?"\u6620\u50CF\u3092\u898B\u308B":"\u304F\u308F\u3057\u304F\u898B\u308B",a:ht.includes(y)?1:0}}),...[["g-game","\u30B2\u30FC\u30E0 5\u672C","\u3055\u308F\u3063\u3066\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3068\u3001\u30DF\u30CB\u30B2\u30FC\u30E0\u3002",13,9.5,2.9],["g-app","\u30A2\u30D7\u30EA\u30FB\u52D5\u753B","\u4E88\u7D04\u7BA1\u7406\u30A2\u30D7\u30EA\u3068\u3001\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u306E\u52D5\u753B\u3002",13.5,8,3.2],["g-lp","LP\u30B5\u30F3\u30D7\u30EB 6\u672C","\u7F8E\u5BB9\u30FB\u98F2\u98DF\u30FB\u8B1B\u5EA7\u30FB\u63A1\u7528\u30FB\u901A\u8CA9\u30FB\u30A4\u30D9\u30F3\u30C8\u3002",14,10.5,3]].map(([y,L,H,nt,yt,vt])=>{let Vt=x.groups[y];return{id:y,z:Vt.z+(y=="g-app"?7.5:11.5),x:2.4,o:-240-["g-lp","g-app","g-game"].indexOf(y),cut:Vt.z+(y=="g-app"?6:13),c:j(Vt.x,vt+.4,Vt.z+(y=="g-app"?3.4:6.5)),n:j(-.3,.44,1),w:nt,h:yt,k:"\u30B5\u30F3\u30D7\u30EB",t:L,d:H,b:"\u4E2D\u8EAB\u3092\u898B\u308B",a:y=="g-game"?1:0}}),{id:"contact",z:-269.5,x:0,cut:-275,c:j(Lt(-279),Re(-279)+9.3,-277),n:j(0,.12,1),w:15,h:24,k:"\u30B4\u30FC\u30EB",t:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",d:"\u304A\u540D\u524D\u3068\u30E1\u30FC\u30EB\u3060\u3051\u3067\u9001\u308C\u307E\u3059\u3002",b:"\u76F8\u8AC7\u3059\u308B",a:1}].sort((y,L)=>(L.o??L.z)-(y.o??y.z)),st=ot.find(y=>y.id=="words"),et=x.walls,At=0,Kt=0,ut=0,wt=0,Ct=!1,Wt=!1,pt=null,Xt=0,ce=!1,Ot=y=>{let L=Math.tan(o.fov*Math.PI/360),H=I,nt=H?.9:.5,yt=H?.44:.6,vt=Math.max(y.w/(2*L*o.aspect*nt),y.h/(2*L*yt)),Vt=y.n.clone().normalize();y.e=y.c.clone().addScaledVector(Vt,vt),y.l=y.c.clone(),y.l.y-=vt*L*(H?.16:.2)},jt=()=>ce?ot.filter(y=>y.a):ot,he=()=>{let y=jt(),L=pt||u.auto&&u.auto.stop,H=L?y.indexOf(L):-1;if(H>=0)return y[H+1];let nt=u.auto&&u.auto.stop?u.auto.stop.z:u.z;return y.find(yt=>yt.z<nt-.6)},Yt=()=>{let y=jt(),L=pt||u.auto&&u.auto.stop,H=L?y.indexOf(L):-1;if(H>=0)return y[H-1];let nt=u.auto&&u.auto.stop?u.auto.stop.z:u.z;return[...y].reverse().find(yt=>yt.z>nt+.6)},ue=()=>pt==st&&et.next()<et.n;function ve(){let y=et.next(),L=I;if(y<et.n){let H=et.z(y),nt=oa[y-1]||["",`\u3053\u308F\u3059\u3068\u3001
\u3053\u3068\u3070\u304C\u51FA\u3066\u304F\u308B\u3002`,""];et.reveal(y),st.z=H+3.2,st.x=5.1,st.c=j(Lt(H),4,H),st.n=j(0,.17,1),st.w=L?13.4:11,st.h=8.6,st.cut=H+.2,st.k=y?`10\u306E\u3053\u3068\u3070\u3000No.${y}`:"\u4ED5\u4E8B\u3067\u5927\u4E8B\u306B\u3057\u3066\u3044\u308B\u3053\u3068",st.t=y?nt[2]:"10\u306E\u3053\u3068\u3070",st.d=y?nt[1].replace(`
`," "):"\u3053\u308F\u3059\u3068\u3001\u3053\u3068\u3070\u304C1\u3064\u305A\u3064\u51FA\u3066\u304D\u307E\u3059\u3002",st.b="\u81EA\u52D5\u3067\u898B\u308B"}else{let H=et.z(et.n-1);st.z=H-1,st.x=0,st.c=j(Lt(H-3),3.4,H-3),st.n=j(0,.34,1),st.w=L?11:13,st.h=10,st.cut=H+2,st.k="10\u306E\u3053\u3068\u3070",st.t="\u305C\u3093\u3076\u3001\u3053\u308F\u3057\u305F\uFF01",st.d="10\u306E\u3053\u3068\u3070\u306F\u3001\u4ED5\u4E8B\u3067\u5927\u4E8B\u306B\u3057\u3066\u3044\u308B\u3053\u3068\u3067\u3059\u3002",st.b="10\u679A\u307E\u3068\u3081\u3066\u8AAD\u3080"}}function Fe(){if(!(!ue()||u.auto)){if(At>0){wt=1;return}wt=0,Gt=1,u.a=Math.PI-.35,At=Ct?2.7:.75,Kt=.13}}function Me(y,L){if(!et.smash(y,Tn(u.x-1.6,Lt(et.z(y))-5,Lt(et.z(y))+5),L))return;let H=et.ws[y];y&&(V=Math.max(V,y)),R+=200,J(),Ie.fx("crash"),yh||(C=.28),B=Math.max(B,.16),ri(u.x-1.6,2.6,H.z+.6,26,1,H.c),et.next()>=et.n&&!Wt&&(Wt=!0,setTimeout(()=>{g.visible=!0,Ie.fx("get"),ri(u.x,u.y+2,u.z,80,1.2),R+=1e3,J()},500))}function rn(y){if(et.tick(y),At>0&&(At-=y),Kt>0&&(Kt-=y)<=0){Me(et.next(),1),ut=.2;let L=et.next();L<et.n&&(et.reveal(L,.22),V=Math.max(V,L),J(),Ie.fx("card"))}if(ut>0&&(ut-=y)<=0&&(ve(),et.next()>=et.n&&(Ct=!1)),pt!=st)Ct=!1;else if(!u.auto){At<=0&&(wt||Ct)&&!F&&Fe();let L=1-Math.exp(-y*7);u.x=pn(u.x,Lt(st.z)+st.x,L),u.z=pn(u.z,st.z,L)}}let Le=()=>ue()?Fe():De(he());function De(y){if(!y)return;vwEnd();if(Kt=ut=0,y==st&&((et.next()>=et.n||u.z<et.z(0)-1)&&(et.reset(),V=0,J()),ve()),F&&qt(),ne&&wi(!1),u.auto&&u.auto.stop){let H=u.auto.stop;u.x=Lt(H.z)+H.x,u.z=H.z}let fq=pq(),dq=!!fq&&fq!=y&&fq!=st&&y!=st&&/^w-/.test(fq.id)&&/^w-/.test(y.id)&&Math.abs(fq.z-y.z)<34;pt=null,at=0;let L=Math.abs(u.z-y.z);u.auto={stop:y,x:Lt(y.z)+y.x,z:y.z,s:0,v:Tn(L/2,7,38),dir:dq},tt&&re(0)}function Be(){pt=null}let $t="title",X=0,We=0,oe=0,B=0,R=0,V=0,F=null,Y=null,M=0,_=!1,C=0,U=0,z={},G={on:!1,x:0,y:0,sx:0,sy:0,id:null,m:0},VW={on:!1,id:null,x:0,yy:0,m:0,y:0,p:0,a:0,r:0,t:0,c:0,d:9},at=0,J=()=>{Nt("#h-s").textContent=("00000"+R).slice(-5),Nt("#h-w").textContent=V+"/10"};J();let K=(y,L="")=>{let H=document.createElement("p");H.className=L,H.innerHTML=y,Nt("#toast").append(H),setTimeout(()=>H.classList.add("x"),2300),setTimeout(()=>H.remove(),2800)},dt=(y,L,H="")=>`<div class="win ${H}"><div class="tb"><button type="button" class="cl" data-x aria-label="\u3068\u3058\u308B"></button><b>${y}</b></div><div class="bd">${L}</div></div>`,Mt=y=>y=="#contact"?'data-go="contact" href="#contact"':`href="${Ke(y)}" target="_blank" rel="noopener"`,N={manifesto:()=>dt("MANIFESTO.TXT",'<div class="mf"><h2>Here\u2019s to<br>the manias.</h2><p>\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001<br>\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002</p><p>\u3046\u307E\u304F\u3044\u304B\u306A\u304B\u3063\u305F\u591C\u3082\u3001<br>\u300C\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046\u300D\u3068\u30E1\u30E2\u3092\u6B8B\u3059\u4EBA\u305F\u3061\u3002</p><p>\u79C1\u305F\u3061\u306F\u3001\u305D\u3046\u3044\u3046\u30DE\u30CB\u30A2\u3067\u3044\u305F\u3044\u3002<br>\u305D\u3057\u3066\u3001\u3042\u306A\u305F\u306E\u4F1A\u793E\u306B\u3082\u3001<br>\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u3092\u3002</p><p class="en">Stay hungry, Stay mania.</p></div>',"dk"),words:()=>dt("10_words.app",`<h2 class="en">Working with 10 words.</h2><ol class="wd">${oa.map((y,L)=>`<li style="--c:${[O.b,O.y,O.r,O.g,O.p][L%5]}"><small>No.${L+1} ${y[0]}</small><b>${Ke(y[1]).replace(`
`," ")}</b><span>${y[2]}</span></li>`).join("")}</ol>`,"wide"),gacha:()=>dt("mania_gacha.app",'<div class="gc"><p class="px">AI\u3067\u3067\u304D\u308B\u3053\u3068\u3001\u30AC\u30C1\u30E3\u30671\u3064\u3002</p><div id="gr" class="gr"><small>PRESS START</small><b>\u30CF\u30F3\u30C9\u30EB\u3092\u3001\u307E\u308F\u3057\u3066\u307F\u3088\u3046</b><span>\u4F55\u304C\u51FA\u308B\u304B\u306F\u3001\u304A\u697D\u3057\u307F\u3002</span></div><button type="button" class="btn y" data-spin>\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059</button></div>',"side"),live:()=>dt("mania_daily.log",`<h2 class="mc">\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067<br>\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002</h2><p class="px">01 SNS\u306E\u6295\u7A3F\u3065\u304F\u308A \uFF0F 02 \u55B6\u696D\u306E\u4E0B\u66F8\u304D \uFF0F 03 \u6570\u5B57\u306E\u307E\u3068\u3081</p><ul class="lg">${ca.map((y,L)=>`<li style="animation-delay:${L*.09}s"><i>${y[0]}</i><span>${y[1]}</span><b class="${y[2]=="\u8981\u78BA\u8A8D"?"y":""}">${y[2]}</b></li>`).join("")}</ul><p class="nt">\u753B\u9762\u306F\u30A4\u30E1\u30FC\u30B8\u3067\u3059</p>`,"dk"),booth:()=>dt("booth3d.app \u2014 \u5C55\u793A\u4F1A\u30D6\u30FC\u30B9 A\u30FBB\u30FBC\u6848",'<div class="bt3"><button type="button" class="pl" data-booth><img src="/world/img/booth-3d.jpg" alt="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u306E3D\u30E2\u30C7\u30EB"><span>\u25B6 3D\u3092\u52D5\u304B\u3059</span></button></div><p>\u5CF6\u5C0F\u9593\u30FB\u89D2\u5C0F\u9593\u30FB\u4E26\u5217\u5C0F\u9593\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\uFF08\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u306F\u67B6\u7A7A\u306E\u898B\u672C\u3067\u3059\uFF09</p><p><a class="btn" href="https://aimania.tech/booth/" target="_blank" rel="noopener">\u5168\u753B\u9762\u3067\u958B\u304F \u2197</a></p>',"wide"),contact:()=>dt(innerWidth<760?"contact.app":"contact.app \u2014 \u3054\u76F8\u8AC7\u30FB\u304A\u898B\u7A4D\u308A\u306F\u7121\u6599\u3067\u3059",Nt("#t-form").innerHTML,"wide"),map:()=>dt("WORLD MAP",`<nav class="mp">${wn.map((y,L)=>`<button type="button" data-warp="${y.id}" class="${L==U?"on":""}"><i style="--c:${[O.y,O.sky,O.p,O.b,O.r,O.g,O.p,O.y,O.sky,O.r][L]}"></i><small>${y.n}</small><b>${y.t}</b><span>${Ke(y.e)}</span></button>`).join("")}</nav><p class="ft2"><button type="button" data-open="list">\u5B9F\u7E3E\u3092\u4E00\u89A7\u3067\u898B\u308B</button><a href="${Ix}">\u3075\u3064\u3046\u306E\u30B5\u30A4\u30C8\u3067\u898B\u308B</a><a href="mailto:info@aimania.tech">info@aimania.tech</a></p>`,"wide"),list:()=>dt("works.app",`<h2 class="en">All works.</h2><div class="wl">${Ln.map(y=>`<button type="button" data-open="w-${y.id}">${y.i?`<img src="/world/img/${y.i}" alt="" loading="lazy">`:"<em>AUTO POST \u25CF</em>"}<small>${y.k} ${y.y}</small><b>${Ke(y.t)}</b><span>${Ke(y.s)}</span></button>`).join("")}</div>`,"wide"),help:()=>dt("HOW TO PLAY",`<dl class="hp"><dt>\u3064\u304E\u3078</dt><dd>\u62BC\u3059\u3068\u3001\u3064\u304E\u306E\u898B\u3069\u3053\u308D\u307E\u3067\u81EA\u52D5\u3067\u6B69\u304D\u307E\u3059</dd><dt>\u304F\u308F\u3057\u304F\u898B\u308B</dt><dd>${zi?"\u3044\u307E\u898B\u3066\u3044\u308B\u3082\u306E\u306E\u4E2D\u8EAB\u304C\u958B\u304D\u307E\u3059":"\u3044\u307E\u898B\u3066\u3044\u308B\u3082\u306E\u306E\u4E2D\u8EAB\u304C\u958B\u304D\u307E\u3059\uFF08Enter\u3067\u3082\uFF09"}</dd><dt>\u81EA\u7531\u306B\u6B69\u304F</dt><dd>${zi?"\u5DE6\u4E0B\u306E\u4E38\u3092\u6307\u3067\u52D5\u304B\u3059\u3002\u884C\u304D\u305F\u3044\u6240\u3092\u30BF\u30C3\u30D7\u3067\u3082\u3002\u753B\u9762\u3092\u306A\u305E\u308B\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u56DE\u305B\u307E\u3059":"\u77E2\u5370\u30AD\u30FC\u3001\u307E\u305F\u306F\u884C\u304D\u305F\u3044\u6240\u3092\u30AF\u30EA\u30C3\u30AF\u3002\u30C9\u30E9\u30C3\u30B0\u3067\u898B\u56DE\u3059\u3001\u30DB\u30A4\u30FC\u30EB\u3067\u524D\u3078\u3001\u30B9\u30DA\u30FC\u30B9\u3067\u30B8\u30E3\u30F3\u30D7"}</dd><dt>\u5168\u4F53\u56F3</dt><dd>\u53F3\u4E0A\u306E\u30DC\u30BF\u30F3\u3002\u884C\u304D\u305F\u3044\u5834\u6240\u3078\u98DB\u3079\u307E\u3059</dd><dt>\u307B\u308B\u30FB\u7F6E\u304F</dt><dd>${zi?"\u5DE6\u306E\u9053\u5177\u3092\u3048\u3089\u3093\u3067\u3001\u30D6\u30ED\u30C3\u30AF\u3092\u30BF\u30C3\u30D7":"\u5DE6\u306E\u9053\u5177\u3092\u3048\u3089\u3093\u3067\u3001\u30D6\u30ED\u30C3\u30AF\u3092\u30AF\u30EA\u30C3\u30AF"}</dd><dt>CODE</dt><dd>\u30B9\u30A4\u30C3\u30C1\u3092\u5165\u308C\u308B\u3068\u3001\u4E16\u754C\u304C\u30B3\u30FC\u30C9\u306B\u5909\u308F\u308A\u307E\u3059</dd></dl>`),clear:()=>dt("STAGE CLEAR",`<div class="mf c"><h2>Stay hungry,<br>Stay mania.</h2><p class="px">SCORE ${("00000"+R).slice(-5)}\u3000WORDS ${V}/10</p><p>\u6700\u5F8C\u307E\u3067\u6B69\u3044\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002<br>\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002</p><p><button type="button" class="btn y" data-open="contact">\u30D5\u30A9\u30FC\u30E0\u3067\u76F8\u8AC7\u3059\u308B</button> <button type="button" class="btn lt" data-x>\u3082\u3046\u5C11\u3057\u6B69\u304F</button></p></div>`,"dk")},ct=(y,L,H,nt)=>N[y]=()=>dt(L,`<h2 class="mc">${H}</h2><div class="wl g${nt.length}">${nt.map(yt=>Ln.find(vt=>vt.id==yt)).map(yt=>`<button type="button" data-open="w-${yt.id}"><img src="/world/img/${yt.i}" alt=""><b>${Ke(yt.t)}</b><span>${Ke(yt.s)}</span></button>`).join("")}</div>`,"wide");ct("g-game","games","\u30B2\u30FC\u30E0",["hayate","sanpai","jump","puzzle","race"]),ct("g-app","apps","\u30A2\u30D7\u30EA\u30FB\u52D5\u753B",["app","movie"]),ct("g-lp","lp_samples","LP\u30B5\u30F3\u30D7\u30EB",["salon","ramen","english","recruit","kicks","fes"]),N.svc=()=>dt("services",'<h2 class="mc">\u3067\u304D\u308B\u3053\u3068</h2><div class="sv3">'+ps.map(y=>`<button type="button" data-open="${y.id}" style="--c:${y.c}"><b>${y.ja}</b>${y.li.map(L=>`<span>${Ke(L[0])}<em>${Ke(L[1])}</em></span>`).join("")}</button>`).join("")+"</div>","wide"),ps.forEach(y=>N[y.id]=()=>dt(y.en,`<div class="sv" style="--c:${y.c}"><h2 class="mc">${y.ja}</h2><ul>${y.li.map(L=>`<li><b>${L[0]}</b><span>${L[1]}</span></li>`).join("")}</ul><p><button type="button" class="btn" data-open="contact">\u76F8\u8AC7\u3059\u308B \u2192</button></p></div>`,"side")),Ln.forEach((y,L)=>N["w-"+y.id]=()=>{let H=Ln[(L+Ln.length-1)%Ln.length],nt=Ln[(L+1)%Ln.length];return`<div class="wkp"><div class="hd"><button type="button" data-open="w-${H.id}">\u25C0 \u524D\u3078</button><p><small>${y.k} ${y.y}</small></p><button type="button" data-open="w-${nt.id}">\u6B21\u3078 \u25B6</button></div><h2>${Ke(y.t)}</h2><p class="sb">${Ke(y.s)}</p>${y.yt?`<button type="button" class="ph" data-yt="${y.yt}"><img src="/world/img/${y.i}" alt="${Ke(y.t)} ${Ke(y.s)}"><span>\u25B6 \u518D\u751F</span></button>`:y.i?`<div class="ph ${/confid|game|video|app/.test(y.i)?"fit":""}"><img src="/world/img/${y.i}" alt="${Ke(y.t)} ${Ke(y.s)}"></div>`:`<div class="ph au">${Array.from({length:9},(yt,vt)=>`<i style="--c:${[O.y,O.p,O.sky,O.g,O.r,O.b,"#fff",O.y,O.g][vt]};--d:${vt*.12}s"></i>`).join("")}<span>AUTO POST \u25CF</span></div>`}<p class="ac">${y.u[0]=="#"?"":`<a class="btn y" ${Mt(y.u)}>${y.a} \u2197</a>`}<button type="button" class="btn ${y.u[0]=="#"?"y":"lt"}" data-ask="${Ke(y.t+" "+y.s)}">\u3053\u3093\u306A\u3082\u306E\u3092\u76F8\u8AC7\u3059\u308B</button><button type="button" class="btn lt" data-x>\u8857\u306B\u3082\u3069\u308B</button></p></div>`});let mt=null,xt=null;function Et(y){if(xt&&xt.w)return;if(yh||y.id=="gacha"||y.id=="contact"){St(y.id);return}let L=y.work&&x.spots.find(vt=>vt.id==y.work),H=L&&L.m,nt=new Z,yt=new Z;if(H){nt.copy(H.position),yt.set(0,0,1).applyQuaternion(H.quaternion);let vt=H.geometry.parameters,Vt=Math.tan(o.fov*Math.PI/360);yt.multiplyScalar(Math.max(vt.height/(2*Vt),vt.width/(2*Vt*o.aspect))*1.12)}else{let vt=Math.sign(y.x-Lt(y.z));nt.set(y.x,Re(y.z)+5,y.z),yt.set(-vt*3,3.5,I?26:17)}xt={p:y,c:nt,e:yt.add(nt),w:1},Ie.fx("jump"),setTimeout(()=>{xt&&(xt.w=0),St(y.id)},620)}function St(y,L){if(!N[y])return;ne&&wi(!1);let H=Nt("#panel");F||(mt=document.activeElement),F=y,H.innerHTML='<div class="sh" data-x></div>'+N[y](),H.className="on "+(y.startsWith("w-")?"work":"")+(y=="gacha"?" clearbg":""),document.body.classList.add("pn"),Ie.fx("open"),R+=50,J(),A.find(vt=>vt.id==y)&&!L&&(u.auto=null,at=0),y=="contact"&&W();let yt=H.querySelector(".cl,.hd button");yt&&yt.focus({preventScroll:!0});try{history.replaceState(null,"","#"+y)}catch{}}function qt(){if(F){F=null,Nt("#panel").className="",document.body.classList.remove("pn"),setTimeout(()=>{F||(Nt("#panel").innerHTML="")},260);try{history.replaceState(null,"",location.pathname+location.search)}catch{}mt&&mt.focus&&mt.focus({preventScroll:!0})}}Nt("#panel").addEventListener("click",y=>{let L=y.target.closest("[data-ask],[data-x],[data-open],[data-warp],[data-go],[data-spin],[data-booth],[data-yt]");if(!L)return;let H=L.dataset;if("ask"in H){St("contact");let nt=Nt("#panel form").elements.msg;nt.value="\u300C"+H.ask+"\u300D\u306E\u3088\u3046\u306A\u3082\u306E\u3092\u76F8\u8AC7\u3057\u305F\u3044\u3067\u3059\u3002"}else"x"in H?qt():H.open?St(H.open):H.warp?Si(H.warp):H.go?(y.preventDefault(),St("contact")):"spin"in H?kt():"booth"in H?L.outerHTML='<iframe src="https://aimania.tech/booth/" title="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B93D" allow="fullscreen"></iframe>':H.yt&&(L.outerHTML=`<div class="ph"><iframe src="https://www.youtube-nocookie.com/embed/${H.yt}?autoplay=1" title="\u6620\u50CF" allow="autoplay;fullscreen;encrypted-media" allowfullscreen></iframe></div>`)});let _t=0,ee=-1;function kt(){if(_t)return;_t=.001,Ie.fx("gacha");let y=Nt("#gr");y&&(y.className="gr go")}function Rt(y){let L=x.gacha;if(!_t){L.balls.forEach((nt,yt)=>{nt.position.y=nt.userData.p.y});return}_t+=y;let H=_t;if(L.knob.rotation.z=-Dl(0,1.1,H)*Math.PI*2,L.balls.forEach((nt,yt)=>{let vt=Dl(0,.2,H)*(1-Dl(1,1.4,H));nt.position.y=nt.userData.p.y+Math.abs(Math.sin(H*14+yt*2.1))*1.3*vt,nt.rotation.x+=y*6*vt}),H>1.1&&!L.drop.visible){ee=(ee+1+(Math.random()*(la.length-1)|0))%la.length;let nt=L.cg(la[ee][4]);L.drop.geometry.dispose(),L.drop.geometry=nt.geometry,L.drop.visible=!0}if(L.drop.visible){let nt=Tn((H-1.1)/.9,0,1);L.drop.position.set(L.pos.x+1.9,1.9+Math.abs(Math.cos(nt*Math.PI*2.5))*2.4*(1-nt)+.4,L.pos.z+3.6+nt*3.4),L.drop.rotation.x=nt*9,L.drop.scale.setScalar(1+nt*.5)}if(H>2.1){let nt=la[ee];_t=0,L.drop.visible=!1,Ie.fx("get"),B=.5,ri(L.pos.x+1.9,2.4,L.pos.z+7,40);let yt=Nt("#gr");yt&&(yt.className="gr get",yt.style.setProperty("--c",nt[4]),yt.innerHTML=`<em>${nt[0]}</em><small>GET! \uFF0F ${nt[1]}</small><b>${nt[2]}</b><span>${nt[3]}</span><button type="button" class="btn lt" data-open="contact">\u3053\u308C\u306B\u3064\u3044\u3066\u76F8\u8AC7\u3059\u308B \u2192</button>`),R+=500,J()}}let se=220,Ce=new Xn(new Oe(.26,.26,.26),new Xe,se),An=[];{let y=new Ft,L=new ae().makeScale(0,0,0);for(let H=0;H<se;H++)Ce.setColorAt(H,y.set([O.b,O.y,O.r,O.g,O.p][H%5])),Ce.setMatrixAt(H,L),An.push({l:0});Ce.frustumCulled=!1,a.add(Ce)}let Ki=0,dr=new Ft;function ri(y,L,H,nt,yt=1,vt){for(let Vt=0;Vt<nt;Vt++){let te=An[Ki=(Ki+1)%se];Ce.setColorAt(Ki,dr.set(vt||[O.b,O.y,O.r,O.g,O.p][Ki%5])),Ce.instanceColor.needsUpdate=!0,te.x=y,te.y=L,te.z=H;let Ge=Math.random()*6.28,Fn=2+Math.random()*6*yt;te.vx=Math.cos(Ge)*Fn,te.vz=Math.sin(Ge)*Fn,te.vy=4+Math.random()*9*yt,te.l=1.2+Math.random(),te.gy=vt?L-1.4:null}}let fr=new ae,fa=new Je,Mi=new ln,pr=new Z,pa=new Z;function ma(y,L){for(let H=0;H<se;H++){let nt=An[H];if(nt.l<=0&&!nt.z0)continue;nt.l-=y,nt.vy-=18*y,nt.x+=nt.vx*y,nt.y+=nt.vy*y,nt.z+=nt.vz*y;let yt=(nt.gy==null?Re(nt.z):nt.gy)+.14;nt.y<yt&&(nt.y=yt,nt.vy*=-.3,nt.vx*=.6,nt.vz*=.6);let vt=nt.l>0?Math.min(1,nt.l*2):0;nt.z0=vt>0,fr.compose(pa.set(nt.x,nt.y,nt.z),fa.setFromEuler(Mi.set(L*5+H,L*4+H,0)),pr.setScalar(vt)),Ce.setMatrixAt(H,fr)}Ce.instanceMatrix.needsUpdate=!0}function Si(y){ne&&wi(!1);let L=wn.find(nt=>nt.id==y);if(!L)return;qt(),Ie.fx("open");let H=Nt("#wipe");H.className="go",setTimeout(()=>{pt=null,u.auto=null,u.z=L.z,u.x=Lt(L.z),u.y=Re(L.z),u.a=0,u.vy=0,at=0,$t=="title"&&mn(!1,!0),mr(),H.className="back",setTimeout(()=>H.className="",520);let nt={works:"w-omron",services:"create",motto:null,start:null}[L.id],yt=ot.find(vt=>vt.id==(nt===void 0?L.id:nt));yt&&setTimeout(()=>De(yt),350)},420)}let ai=!0,mr=()=>{ai=!0};function mn(y,L,H){$t=="title"&&($t="play",document.body.classList.add("play"),Nt("#boot").classList.add("bye"),y&&(Ie.start(),ga()),M=performance.now(),Jn=L?1:0,ce=!!H,H&&setTimeout(()=>De(ot.find(nt=>nt.a)),1500))}let ga=()=>{Nt("#snd").classList.toggle("on",Ie.on),Nt("#snd").setAttribute("aria-pressed",Ie.on),Nt("#snd span").textContent=Ie.on?"ON":"OFF"},Jn=0;Nt("#go").addEventListener("click",()=>mn(Nt("#se").checked)),Nt("#snd").addEventListener("click",()=>{Ie.on?Ie.stop():Ie.start(),ga()}),Nt("#mapb").addEventListener("click",()=>wi(!ne)),da("[data-ov]").forEach(y=>y.addEventListener("click",()=>{let L=y.dataset.ov;wi(!1),L!="x"&&St(L)})),Nt("#cta").addEventListener("click",()=>{$t=="title"&&mn(!1,!0),St("contact")}),Nt("#logo").addEventListener("click",()=>Si("start")),Nt("#code").addEventListener("click",()=>ms(!X));function ms(y){X=y?1:0,Nt("#code").classList.toggle("on",!!X),Nt("#code").setAttribute("aria-checked",!!X),Nt("#code b").textContent=X?"ON":"OFF",document.body.classList.toggle("codeon",!!X),Ie.fx("code"),We=1,X&&(oe=0)}let gs={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"},Fl=y=>/INPUT|TEXTAREA|SELECT/.test(y.target.tagName);addEventListener("keydown",y=>{if(y.key=="Escape"){ne?wi(!1):qt();return}if(!(Fl(y)||y.metaKey||y.ctrlKey||y.altKey)){if($t=="title"){y.key=="Enter"&&document.activeElement==document.body&&mn(Nt("#se").checked);return}if(F){F.startsWith("w-")&&(y.key=="ArrowLeft"||y.key=="ArrowRight")&&(da("#panel .hd button")[y.key=="ArrowLeft"?0:1].click(),y.preventDefault());return}if(ue()&&(y.code=="Space"||y.key=="ArrowUp"||y.key=="ArrowRight"||y.key=="Enter"||y.code=="KeyW")&&!/BUTTON|A/.test(document.activeElement.tagName)){y.repeat||Fe(),y.preventDefault();return}ce&&(y.key=="ArrowRight"||y.key=="ArrowDown"||y.code=="Space")&&!/BUTTON|A/.test(document.activeElement.tagName)?(De(he()),y.preventDefault()):ce&&(y.key=="ArrowLeft"||y.key=="ArrowUp")?(De(Yt()),y.preventDefault()):gs[y.code]?(z[gs[y.code]]=1,at=0,Be(),y.preventDefault()):y.code=="Space"&&!/BUTTON|A/.test(document.activeElement.tagName)?(xa(),y.preventDefault()):y.key=="Enter"&&(pt||Y)&&!ne&&!/BUTTON|A/.test(document.activeElement.tagName)?(Mh(),y.preventDefault()):y.key=="m"?wi(!ne):y.key=="c"?ms(!X):y.key>="1"&&y.key<="9"&&re(+y.key-1)}}),addEventListener("keyup",y=>{gs[y.code]&&(z[gs[y.code]]=0)}),addEventListener("blur",()=>{it=!1;VW.on=!1;for(let y in z)z[y]=0;G.on=!1});function pq(){let a=u.auto;return pt||a&&a.dir&&a.stop||null}function vwEnd(){VW.r=1}function vwCam(dt){let V=VW;if(u.auto&&u.auto.stop||pt||ne||F||Math.abs(at)>.2&&!G.on)V.r=1;if(V.r&&!V.on){let k=Math.exp(-dt*3);V.y=Math.atan2(Math.sin(V.y),Math.cos(V.y))*k;V.p*=k;if(Math.abs(V.y)+Math.abs(V.p)<.015)V.y=V.p=V.r=0}let w=!V.r&&(V.on&&V.m>7||Math.abs(V.y)+Math.abs(V.p)>.03)?1:0;V.a=pn(V.a,w,1-Math.exp(-dt*2.8));if(!w&&V.a<.003)V.a=0;if(V.t!=w){V.t=w;document.body.classList.toggle("vw",!!w)}V.c=V.a;let zn=ne||F||xt||pq()?0:Tn(Math.min((-160-u.z)/10,(u.z+250)/9),0,1),fv=(I?40:52)+(I?7:12)*zn;if(Math.abs(o.fov-fv)>.02){o.fov+=(fv-o.fov)*(1-Math.exp(-dt*2.2));o.updateProjectionMatrix()}if(!V.c)return;let sn=Math.sin(V.y),cs=Math.cos(V.y),T=I?14:14.5,hy=u.y+11.4-V.p*7;while(T>5&&x.yard.wall(u.x+sn*T,u.z+cs*T,hy-1.2))T-=.5;V.d=pn(V.d,T,1-Math.exp(-dt*2.5));let D=V.d;hy=u.y+4+(hy-u.y-4)*Math.min(1,D/12);hy=Math.max(u.y+1.1,hy);let ly=hy+Math.tan(V.p*.7-.36)*(D+12);tn.lerp(E.set(u.x+sn*D,hy,u.z+cs*D),V.c);gn.lerp(E.set(u.x-sn*12,ly,u.z-cs*12),V.c)}function vwOn(e){VW.on=!0;VW.id=e.pointerId;VW.x=e.clientX;VW.yy=e.clientY;VW.m=0;try{i.setPointerCapture(e.pointerId)}catch{}}function vwMove(e){if(!VW.on||e.pointerId!=VW.id)return;let dx=e.clientX-VW.x,dy=e.clientY-VW.yy;if(VW.m<8){VW.m=Math.max(VW.m,Math.hypot(dx,dy));if(VW.m<8)return;if(ue())return;if(pt){let q=pt;Be();VW.y=Math.atan2(q.e.x-q.l.x,q.e.z-q.l.z)}u.auto&&u.auto.stop&&(u.auto=null);ce&&(ce=!1);at=0;VW.r=0;VW.x=e.clientX;VW.yy=e.clientY;return}if(ue())return;VW.x=e.clientX;VW.yy=e.clientY;let k=zi?.0052:.0032;VW.y+=dx*k;VW.p=Tn(VW.p+dy*k*.8,-.5,.5)}function vwUp(e){if(!VW.on||e.pointerId!=VW.id)return!1;VW.on=!1;return VW.m<8}function xa(){u.y<=(u.g||0)+.08&&(u.vy=9.6,Ie.fx("jump"))}addEventListener("wheel",y=>{if($t=="title"){y.deltaY>20&&mn(Nt("#se").checked);return}if(F||ne||xt)return;if(ce){let H=performance.now();if(H-(window.__wl||0)<1100||Math.abs(y.deltaY)<14)return;window.__wl=H,y.deltaY>0?Le():De(Yt());return}if(ue()&&y.deltaY>0){let H=performance.now();H-(window.__wl||0)>700&&y.deltaY>14&&(window.__wl=H,Fe());return}Be();let L=Tn(y.deltaY*(y.deltaMode?30:1),-240,240);at=Tn(at+L*.028,-26,26)},{passive:!0}),i.addEventListener("pointerdown",y=>{if(!($t!="play"||F||ne||xt)){if(y.pointerType=="mouse"){if(ue()&&!y.button){Fe();return}if(!tt&&!y.button){vwOn(y);return}Dt=y.clientX,bt=y.clientY,it=y.button==2?2:tt?1:!1,It=.32,Ye(Dt,bt,y.button==2,!0);return}let jb=Nt("#joy").getBoundingClientRect(),jx=jb.left+jb.width/2,jy=jb.top+jb.height/2;if(G.on||Math.hypot(y.clientX-jx,y.clientY-jy)>jb.width*.72){VW.on||vwOn(y);return}G.on=!0,G.id=y.pointerId,G.sx=jx,G.sy=jy,G.m0=[y.clientX,y.clientY],G.x=G.y=G.m=0;try{i.setPointerCapture(y.pointerId)}catch{}}}),i.addEventListener("pointermove",y=>{vwMove(y);if(!G.on||y.pointerId!=G.id)return;let L=y.clientX-G.sx,H=y.clientY-G.sy,nt=Math.hypot(L,H);if(G.m=Math.max(G.m,nt),nt<8){G.x=G.y=0;return}if(ue()&&y.clientY<=G.sy+20)return;Be(),ce&&(ce=!1),u.auto=null;let yt=Math.min(1,nt/44);G.x=L/nt*yt,G.y=H/nt*yt,at=0;let vt=Nt("#joy");vt.classList.add("on"),vt.firstElementChild.style.transform=`translate(${G.x*32}px,${G.y*32}px)`}),addEventListener("pointerup",()=>it=!1);let gr=y=>{if(vwUp(y)&&y.type!="pointercancel"){let L=null,H=34;if(y.pointerType!="mouse")A.forEach(nt=>{if(nt.sx==null||!nt.vis)return;let yt=Math.hypot(nt.sx-y.clientX,nt.sy+40-y.clientY);yt<H&&(H=yt,L=nt)});ue()?Fe():L?Et(L):Ye(y.clientX,y.clientY,!1,!0)}if(G.on&&y.pointerId==G.id){if(G.on=!1,Nt("#joy").classList.remove("on"),Nt("#joy i").style.transform="",!1){let L=null,H=34;A.forEach(nt=>{if(nt.sx==null||!nt.vis)return;let yt=Math.hypot(nt.sx-y.clientX,nt.sy+40-y.clientY);yt<H&&(H=yt,L=nt)}),ue()?Fe():L?Et(L):Ye(y.clientX,y.clientY,!1,!0)}G.x=G.y=0}};i.addEventListener("pointerup",gr),i.addEventListener("pointercancel",gr);let T=0;function W(){let y=Nt("#panel form"),L=nt=>y.elements[nt].value.trim(),H=Nt("#panel .msg");y.addEventListener("submit",nt=>{if(nt.preventDefault(),L("_honey"))return;let yt=y.querySelector("[type=submit]");yt.disabled=!0,yt.textContent="\u9001\u4FE1\u4E2D\u2026";let vt="\u304A\u540D\u524D: "+L("name")+`
\u4F1A\u793E\u540D: `+(L("org")||"\uFF08\u672A\u8A18\u5165\uFF09")+`
\u30E1\u30FC\u30EB: `+L("mail")+`
\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9: `+L("kind")+`
\u5E0C\u671B\u6642\u671F: `+L("when")+`

\u3054\u76F8\u8AC7\u5185\u5BB9:
`+(L("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"),Vt=()=>{yt.disabled=!1,yt.textContent="\u9001\u4FE1\u3059\u308B \u2192",H.className="msg ng",H.innerHTML=`\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u304A\u624B\u6570\u3067\u3059\u304C <a href="mailto:info@aimania.tech?subject=${encodeURIComponent("AI mania inc. \u3078\u306E\u3054\u76F8\u8AC7")}&body=${encodeURIComponent(vt)}">info@aimania.tech</a> \u3078\u30E1\u30FC\u30EB\u3067\u304A\u9001\u308A\u304F\u3060\u3055\u3044\u3002`};fetch("https://formsubmit.co/ajax/info@aimania.tech",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"\u3010AI mania inc.\u3011\u3054\u76F8\u8AC7\uFF08"+L("kind")+"\uFF09",_template:"table",_captcha:"false",\u304A\u540D\u524D:L("name"),\u4F1A\u793E\u540D:L("org")||"\uFF08\u672A\u8A18\u5165\uFF09",email:L("mail"),\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9:L("kind"),\u5E0C\u671B\u6642\u671F:L("when"),\u3054\u76F8\u8AC7\u5185\u5BB9:L("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"})}).then(te=>te.json()).then(te=>{te&&String(te.success)=="true"?(y.hidden=!0,H.className="msg ok",H.textContent="\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u3054\u76F8\u8AC7\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30E1\u30FC\u30EB\u3067\u3054\u9023\u7D61\u3057\u307E\u3059\u3002",Ie.fx("clear")):Vt()}).catch(Vt)})}let lt=[[Bt.brick,"#D8573F","\u308C\u3093\u304C"],[Bt.plank,"#C08A50","\u6728\u306E\u677F"],[Bt.stone,"#9A9DA4","\u77F3"],[Bt.grass,"#7DB046","\u8349"],[Bt.glass,"#BFE6F5","\u30AC\u30E9\u30B9"],[Bt.con,O.y,"\u9EC4"],[Bt.con,O.b,"\u9752"]],tt=0,it=!1,Tt=2,Dt=0,bt=0,It=0,Gt=0,Zt=-9,de=(y,L)=>"#"+new Ft(y).multiplyScalar(L).getHexString(),zt=y=>`<svg viewBox="0 0 24 24"><path d="M12 2l9 5-9 5-9-5z" fill="${y}"/><path d="M3 7l9 5v10l-9-5z" fill="${de(y,.62)}"/><path d="M21 7l-9 5v10l9-5z" fill="${de(y,.38)}"/></svg>`;Nt("#tools").innerHTML=`<button type="button" class="on" aria-label="\u3042\u308B\u304F"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-3 7z" fill="#FFD21F" stroke="#1D1D1F"/></svg><span>\u3042\u308B\u304F</span></button><button type="button" aria-label="\u307B\u308B"><svg viewBox="0 0 24 24"><path d="M4 21l-1-1L14 8l2 2z" fill="#B07A45"/><path d="M7 3c6-1 12 4 14 13l-2 1C16 10 12 7 6 6z" fill="#7CCBEE" stroke="#1D1D1F"/></svg><span>\u307B\u308B</span></button><button type="button" class="mo" aria-label="\u30D6\u30ED\u30C3\u30AF\u3092\u7F6E\u304F">${zt(O.y)}<span>\u304A\u304F</span></button>`+lt.map(y=>`<button type="button" aria-label="${y[2]}\u3092\u7F6E\u304F">${zt(y[1])}<span>${y[2]}</span></button>`).join("");let re=y=>{tt=y,y>1&&(Tt=y),da("#tools button:not(.mo)").forEach((L,H)=>L.classList.toggle("on",y==H)),Nt("#tools").classList.toggle("open",y>1)};Nt("#tools").addEventListener("click",y=>{let L=y.target.closest("button");L&&(L.classList.contains("mo")?re(tt>1?0:Tt):re(da("#tools button:not(.mo)").indexOf(L)))});let we=new an;{let y=new Wn({color:new Ft(1.9,1.45,.2)});for(let L=0;L<20;L++){let H=new Te(new Oe(.34,.12,.34),y),nt=L/20*6.2832;H.position.set(Math.cos(nt),0,Math.sin(nt)),we.add(H)}we.visible=!1,a.add(we)}let pe=new an;{let y=new Wn({color:new Ft(1.6,1.6,1.6)});for(let L=0;L<3;L++)for(let H=-1;H<2;H+=2)for(let nt=-1;nt<2;nt+=2){let yt=new Te(new Oe(L==0?1.06:.05,L==1?1.06:.05,L==2?1.06:.05),y);yt.position.setComponent((L+1)%3,H*.515),yt.position.setComponent((L+2)%3,nt*.515),pe.add(yt)}pe.visible=!1,a.add(pe)}{let y=new an,L=yt=>new Xe({color:yt}),H=new Te(new Oe(.12,1.25,.12),L("#8A5A36")),nt=new Te(new Oe(.16,.2,1),L("#7CCBEE"));nt.position.y=.6,y.add(H,nt),y.position.set(0,.25,.42),y.rotation.x=.7,y.traverse(yt=>yt.castShadow=!0),S.userData.ar[1].add(y)}let fe=new Yr,je=new Ht;function Ut(y,L){je.set(y/innerWidth*2-1,1-L/innerHeight*2),fe.setFromCamera(je,o);let H=x.yard.ray(fe.ray.origin,fe.ray.direction,u.z,{z:u.z+2,y:u.y+2.4}),nt=null,yt=H?H.t+.6:1e9;if(x.spots.forEach(Vt=>{if(!Vt.m||!Vt.m.visible||Math.abs(Vt.z-u.z)>50)return;let te=fe.intersectObject(Vt.m)[0];te&&te.distance<yt&&(yt=te.distance,nt=Vt)}),nt)return{spot:nt};if(!H)return null;let vt=x.yard.cell(H);return{h:H,c:vt,ok:vt.c.distanceTo(E.set(u.x,u.y+1,u.z))<13.5}}function Ye(y,L,H,nt){let yt=Ut(y,L);if(yt){if(yt.spot){if(nt){let vt=A.find(Vt=>Vt.work==yt.spot.id);vt&&Et(vt)}return}if(tt==0&&!H){if(nt){Be();let vt=yt.h.t;u.auto={x:fe.ray.origin.x+fe.ray.direction.x*vt,z:fe.ray.origin.z+fe.ray.direction.z*vt,s:0},at=0,ri(u.auto.x,fe.ray.origin.y+fe.ray.direction.y*vt,u.auto.z,5,.25,"#FFD21F")}return}if(!yt.ok){nt&&Se-Zt>3&&(Zt=Se,K("\u3082\u3046\u5C11\u3057\u8FD1\u3065\u304F\u3068\u3001\u3055\u308F\u308C\u307E\u3059"));return}if(Gt=1,u.a=Math.atan2(yt.c.c.x-u.x,yt.c.c.z-u.z),tt==1&&!H){let vt=x.yard.dig(yt.h);x.yard.mow(vt.c.x,vt.c.y+.5,vt.c.z),Ie.fx("dig"),ri(vt.c.x,vt.c.y,vt.c.z,14,.42,vt.m==Bt.grass?"#8C5E3A":vt.col),R+=10,vt.m==Bt.gem&&(R+=300,Ie.fx("get"),ri(vt.c.x,vt.c.y,vt.c.z,26,.8,vt.col),K("\u5149\u308B\u77F3\u3092\u898B\u3064\u3051\u305F\uFF01\u3000+300")),J()}else{let vt=lt[(tt>1?tt:Tt)-2],Vt=yt.c.nr,te=yt.c.c.clone(),Ge=yt.c.sz,Fn=Math.abs(Vt.x)>.7?Ge[0]:Math.abs(Vt.y)>.7?Ge[1]:Ge[2];if(te.addScaledVector(Vt,Fn/2+.5),Math.abs(te.x-u.x)<.95&&Math.abs(te.z-u.z)<.95&&te.y>u.y-.4&&te.y<u.y+2.2)return;x.yard.add({x:te.x,y:te.y,z:te.z,w:1,h:1,d:1,c:vt[1],m:vt[0],g:0}),Ie.fx("put"),R+=10,J()}}}document.addEventListener("click",y=>{let L=y.target.closest("button");L&&y.detail>0&&!L.closest("#panel")&&L.blur()}),i.addEventListener("contextmenu",y=>y.preventDefault()),addEventListener("pointermove",y=>{Dt=y.clientX,bt=y.clientY,y.pointerType=="mouse"&&(pe._m=y.target==i)});let xe=0;function bi(y){if(Gt=Math.max(0,Gt-y*4.5),it&&$t=="play"&&!F&&!ne&&(It-=y,It<=0&&(It=.2,Ye(Dt,bt,it==2,!1))),xe-=y,xe<=0&&(xe=.045,pe.visible=!1,pe._m&&$t=="play"&&!F&&!ne&&!xt)){let L=Ut(Dt,bt);i.style.cursor=L&&L.spot||tt==0?"pointer":L&&L.ok?"crosshair":"",L&&L.ok&&tt&&(pe.visible=!0,pe.position.copy(L.c.c),pe.quaternion.copy(L.c.q),pe.scale.set(...L.c.sz.map(H=>Math.max(H,.12))))}}let Qe=new Z,ji=new Z,tn=new Z,gn=new Z,_e=(y,L)=>ne||Math.abs(y-u.z+8)<L,ze=0,En=0;addEventListener("pointermove",y=>{ze=y.clientX/innerWidth-.5,En=y.clientY/innerHeight-.5});let Se=0,ke=performance.now(),ne=!1,_a=[17,11,8,17,14,15,10,15,8,19],Fd=wn.map((y,L)=>{let H=document.createElement("button");H.type="button",H.className="pin ovp"+(L%2?" dn":""),H.innerHTML=`<small>${y.n}</small><span>${y.t}</span>`,H.style.setProperty("--c",[O.y,O.sky,O.p,O.b,O.r,O.g,O.p,O.y,O.sky,O.r][L]),H.addEventListener("click",()=>{wi(!1),Si(y.id)}),Nt("#tags").append(H);let nt=[-6,-33,-60,-95,-121,-144,-158,-203,-250,-279][L];return{b:H,s:y,z:nt,i:L}});function wi(y){y!=ne&&(y&&(qt(),$t=="title"&&mn(!1,!0)),ne=y,at=0,document.body.classList.toggle("ov",y),Ie.fx("open"),Nt("#mapb").textContent=y?"\u3082\u3069\u308B":"\u5168\u4F53\u56F3",J())}function Nd(){Fd.forEach(y=>{let L=ne;if(L){let H=y.i%2,nt=I;E.set(Lt(y.z)+(nt?H?19:-19:H?20:0),Re(y.z)+(nt?2:H?-6:_a[y.i]+3),y.z).project(o);let yt=(E.x*.5+.5)*innerWidth,vt=(-E.y*.5+.5)*innerHeight,Vt=(y.b.offsetWidth||120)/2+6;y.b.style.transform=`translate(${Tn(yt,Vt,innerWidth-Vt)|0}px,${vt+(H&&!nt?16:-12)|0}px) translate(-50%,${H&&!nt?0:-100}%)`}y.b._v!=L&&(y.b._v=L,y.b.classList.toggle("on",L),y.b.tabIndex=L?0:-1),y.b.classList.toggle("nr",L&&y.i==U)})}function va(y){Se+=y;let L=Se,H=0,nt=0;if($t=="play"&&!F&&!ne&&!xt&&Jn>.35&&(H=(z.r||0)-(z.l||0)+G.x,nt=(z.d||0)-(z.u||0)+G.y-T,!H&&!nt&&Math.abs(at)>.2)){let gt=Math.sign(at);nt=-gt*Tn(Math.abs(at)/3,.4,1.5);let ye=Lt(u.z-gt*2);H=Tn((ye-u.x)*.6,-.8,.8),at-=gt*Math.min(Math.abs(at),Math.abs(nt)*8.6*y)}if((H||nt)&&VW.a&&Math.abs(at)<=.2){let sn=Math.sin(VW.y),cs=Math.cos(VW.y),h0=H;H=h0*cs+nt*sn;nt=nt*cs-h0*sn}if(u.auto&&$t=="play"&&!F&&!ne&&!xt){let gt=u.auto;if(gt.stop){H=nt=0;let ye=gt.z-u.z,$e=Math.min(gt.v,3+Math.abs(ye)*4.2)*y;if(Math.abs(ye)<.12)u.x=pn(u.x,gt.x,1-Math.exp(-y*9)),(Math.abs(u.x-gt.x)<.12||(gt.s+=y)>.5)&&(pt=gt.stop,u.auto=null,u.a=Math.atan2(pt.c.x-u.x,pt.c.z-u.z),Ie.fx("card"));else{let Ve=u.z+Math.sign(ye)*Math.min(Math.abs(ye),$e),Ti=Math.min(1,Math.abs(gt.z-Ve)/8),Ai=pn(gt.x,Lt(Ve),Ti);if(u.x=pn(u.x,Ai,1-Math.exp(-y*8)),gt.stop!=st)for(let ba of et.ws)!ba.b&&(u.z-ba.z)*(Ve-ba.z)<=0&&Me(ba.i,Math.sign(u.z-Ve)||1);u.z=Ve,u.y=pn(u.y,Re(Ve),1-Math.exp(-y*14)),u.a+=Math.atan2(Math.sin((ye<0?Math.PI:0)-u.a),Math.cos((ye<0?Math.PI:0)-u.a))*(1-Math.exp(-y*12)),gt.run=1}}else if(H||nt)u.auto=null;else{let ye=gt.x-u.x,$e=gt.z-u.z,Ve=Math.hypot(ye,$e);Ve<.5?u.auto=null:(H=ye/Ve*1.35,nt=$e/Ve*1.35,gt.s=Math.hypot(u.x-(gt.px??1e9),u.z-(gt.pz??1e9))<y*1.2?gt.s+y:0,gt.px=u.x,gt.pz=u.z,gt.s>.35&&gt.s<.35+y*1.5&&xa(),gt.s>1.3&&(u.auto=null))}}let yt=Math.hypot(H,nt);yt>1&&Math.abs(at)<=.2&&!u.auto&&(H/=yt,nt/=yt);let vt=9;u.vx=pn(u.vx||0,H*vt,1-Math.exp(-y*6)),u.vz=pn(u.vz||0,nt*vt,1-Math.exp(-y*6));let Vt=x.yard,te=Tn(u.x+u.vx*y,-34,34),Ge=Tn(u.z+u.vz*y,-296,23);if(x.solids.forEach(gt=>{if(gt[2]>1.45||gt[3])return;let ye=te-gt[0],$e=Ge-gt[1],Ve=Math.hypot(ye,$e),Ti=gt[2]+.5;Ve<Ti&&Ve>.01&&(te=gt[0]+ye/Ve*Ti,Ge=gt[1]+$e/Ve*Ti)}),$t=="play"&&!Vt.wall(u.x,u.z,u.y)&&(Vt.wall(te,u.z,u.y)&&(te=u.x),Vt.wall(te,Ge,u.y)&&(Ge=u.z)),$t=="play"&&!(u.auto&&u.auto.stop))for(let gt of et.ws)gt.b||(u.z>gt.z&&Ge<gt.z+1.7?(Ge=Math.max(gt.z+1.7,Math.min(u.z,Ge)),pt!=st&&!F&&!ne&&u.vz<-.5&&(ve(),pt=st,u.auto=null,at=0,u.vz=0)):u.z<gt.z&&Ge>gt.z-1.5&&Me(gt.i,-1));u.x=te,u.z=Ge,rn(y);let Fn=pt==st&&Math.abs(u.z-st.z)>.2||u.auto&&u.auto.run?1:Math.hypot(u.vx,u.vz)/vt,Nn=$t=="play"?Vt.floor(u.x,u.z,u.y+1.32):Re(u.z);if(u.vy-=26*y,u.y+=u.vy*y,u.y<Nn&&(u.y=u.y<Nn-.02&&u.vy<=0?pn(u.y,Nn,1-Math.exp(-y*24)):Nn,u.y>Nn-.03&&(u.y=Nn),u.vy=0),u.g=Nn,u.y<Re(u.z)-20){let gt=wn[U];u.z=gt.z,u.x=Lt(u.z),u.y=Re(u.z)+7,u.vy=0,at=0,ai=!0,K("\u304A\u3063\u3068\uFF01\u3000\u5CF6\u304B\u3089\u843D\u3061\u307E\u3057\u305F")}if(Fn>.08){let ye=Math.atan2(u.vx,u.vz)-u.a;ye=Math.atan2(Math.sin(ye),Math.cos(ye)),u.a+=ye*(1-Math.exp(-y*12))}S.position.set(u.x,u.y,u.z),S.rotation.y=u.a,u.walk+=y*Math.max(.4,Fn),gh(S,u.walk,Fn),u.y>Nn+.1?S.userData.ar.forEach((gt,ye)=>gt.rotation.z=(ye?1:-1)*1.2):S.userData.ar.forEach(gt=>gt.rotation.z=0),Gt>0&&(S.userData.ar[1].rotation.x=-2.3*Math.sin(Gt*Math.PI)),bi(y),b(u.z),P.forEach((gt,ye)=>{let $e=ne||Math.abs(gt.z-u.z)<62;if(gt.r.visible=$e,!$e)return;let Ve=L*.5+gt.o,Ti=Math.max(0,Math.sin(Ve*1.3));gt.r.position.x=gt.hx+Math.sin(Ve)*1.1,gt.r.position.z=gt.z+Math.cos(Ve*.7)*.8;let Ai=Math.hypot(u.x-gt.r.position.x,u.z-gt.r.position.z);gt.r.rotation.y=Ai<6?Math.atan2(u.x-gt.r.position.x,u.z-gt.r.position.z):Math.sin(Ve*.6)*1.4,gh(gt.r,L+gt.o,Ai<6?0:.5),gt.d=Ai,Ai<6?gt.r.position.y=Re(gt.z)+Math.abs(Math.sin(L*6+ye))*.22:gt.r.position.y=Re(gt.z)}),x.coins.forEach((gt,ye)=>{gt.visible&&(gt.rotation.y=L*3+ye*.4,Math.abs(gt.position.z-u.z)<1.3&&Math.abs(gt.position.x-u.x)<1.4&&Math.abs(gt.position.y-u.y-.9)<1.7&&$t=="play"&&(gt.visible=!1,R+=100,J(),Ie.fx("coin"),ri(gt.position.x,gt.position.y,gt.position.z,5,.4)))});{let gt=m,ye=Math.atan2(u.x-gt.position.x,u.z-gt.position.z);gt.rotation.y=$t=="title"||ne?.86+Math.sin(L*.35)*.1:pn(gt.rotation.y,ye,1-Math.exp(-y*1.2)),gt.position.y=($t=="title"?-4:-9)+Math.sin(L*.6)*.5,gt.userData.ar[1].rotation.x=-2.6+Math.sin(L*2.2)*.35*($t=="title"||ne?1:0),gt.userData.ar[1].position.y=1,gt.visible=$t=="title"||ne||u.z>-150}x.anim.forEach(gt=>gt(L,y,_e)),Rt(y),ma(y,L),x.clouds.visible=!ne,x.clouds.position.x=Math.sin(L*.02)*7;let xn=I,_r=d.ch*(xn?1.25:1),xs=d.cd*(xn?1.12:1),Ma=Lt(u.z-12);if(tn.set(pn(u.x,Lt(u.z),.55)+0,u.y*.8+Re(u.z-4)*.2+_r-0,u.z+xs),gn.set(pn(u.x,Ma,.55),u.y+d.cl,u.z-9),vwCam(y),Y&&Y.id=="gacha"&&F=="gacha"&&(tn.set(x.gacha.pos.x+(xn?0:4),7.4,x.gacha.pos.z+(xn?33:25)),gn.set(x.gacha.pos.x-(xn?0:5.2),xn?2:7,x.gacha.pos.z)),(pt||pq())&&!ne&&$t=="play"&&F!="gacha"&&(Ot(pq()),tn.copy(pq().e),gn.copy(pq().l)),xt&&(!xt.w&&F!=xt.p.id?xt=null:(tn.copy(xt.e),gn.copy(xt.c))),ne)if(xn)tn.set(48,205,78),gn.set(0,0,-118);else{let gt=Math.max(1,1.72/o.aspect);tn.set(148*gt,186*gt,28),gn.set(-6,-8,-126)}if($t=="title"){let gt=yh?0:L*.1;tn.set(xn?20:33+Math.sin(gt)*4,xn?30:20+Math.sin(gt*.8)*2,xn?44:31+Math.cos(gt)*3),gn.set(xn?-6:-43,xn?8:4,xn?-40:-42)}else Jn<1&&(Jn=Math.min(1,Jn+y/1.9));let _s=ai?1:1-Math.exp(-y*($t=="title"?1.4:Jn<1?2.2:ne?2.6:xt?4.5:pq()?2.4:3.6+VW.c*3));Qe.lerp(tn,_s),ji.lerp(gn,_s),ai=!1,o.position.copy(Qe),C>0&&(C-=y,o.position.x+=Math.sin(L*40)*C*.05),o.lookAt(ji),o.updateMatrixWorld(),c.color.copy(d.sc),c.intensity=d.si;let bh=Math.round(u.x/2)*2,wh=Math.round((u.z-15)/2)*2;c.target.position.set(bh,u.y,wh);let Bl=d.sd.y<.3?E.copy(d.sd).setY(.32).normalize():d.sd;c.position.set(bh+Bl.x*95,u.y+Bl.y*95,wh+Bl.z*95),l.color.copy(d.hc),l.groundColor.copy(d.gc),l.intensity=d.hi,x.shade.night.value=Math.max(d.night,d.sunset*.55),x.shade.time.value=L,Xt=pn(Xt,pq()&&!ne?1:0,1-Math.exp(-y*4)),p.S.fk.value=Xt,pq()&&(p.S.fp.value.lerp(pq().c,1-Math.exp(-y*4)),p.S.fr2.value=Math.max(pq().w,pq().h)*.62);let Sa=ne||xt||$t=="title"||!pq()&&u.z<-168&&u.z>-246||VW.c>.3&&Math.hypot(Qe.x-u.x,Qe.z-u.z)<17?1e4:pq()?pq().cut??pq().c.z-1.2:u.z;x.shade.cut.value.set(Sa,u.y-Xt*2),x.boards.forEach(gt=>gt.visible=gt.position.z<Sa+4.5),x.gacha.balls.forEach(gt=>gt.visible=x.gacha.pos.z<Sa+4),x.gacha.knob.visible=x.gacha.pos.z<Sa+6,x.clouds.userData.mat.emissiveIntensity=.18*(1-d.night)+.02,f.intensity=v.intensity=d.night*95*(1-Xt*.86),h.intensity=d.night*(16-Xt*9),f.position.set(Lt(u.z-10)-5,6,u.z-9),v.position.set(Lt(u.z-3)+5,6,u.z-4),h.position.set(u.x,u.y+3.4,u.z+1.5);let cn=p.S,vs=p.F;cn.top.value.copy(d.top),cn.mid.value.copy(d.mid),cn.bot.value.copy(d.bot),cn.sunDir.value.copy(d.sd),cn.sunCol.value.copy(d.sc),cn.hero.value.set(u.x,u.y+1,u.z),cn.fogD.value=ne?4e-4:d.fog*($t=="title"?.6:1),cn.pale.value=ne?.55:0,($t=="title"||ne)&&(cn.bot.value.set("#DCDCD6"),cn.mid.value.set("#78B6E2"),cn.top.value.set("#2C7FCB")),cn.night.value=d.night,cn.sunset.value=d.sunset,cn.wet.value=d.wet,cn.time.value=L,We&&(oe+=(X?1:-1)*y*(30+Math.abs(oe)*1.8),X&&oe>420&&(oe=420,We=0),!X&&oe<=0&&(oe=0,We=0),!X&&oe>150&&(oe=150)),cn.codeR.value=oe,cn.codeOn.value=oe>0?1:0,vs.codeOn.value=oe>40?1:0,B=Math.max(0,B-y*1.8),vs.flash.value=B*.7,vs.time.value=L;{let gt=1-d.night;p.Y.amt.value=($t=="title"?1.15:.95)*(ne?0:1)*(.25+.75*gt),vs.rayC.value.copy(d.sc).multiplyScalar(1.15),d.night>.5&&vs.rayC.value.set("#5B4FB0")}vs.bloom.value=pn(.18,.34,d.night)+(oe>40?.2:0);let vr=0;if(wn.forEach((gt,ye)=>{u.z<=gt.z+3&&(vr=ye)}),vr!=U&&$t=="play"){U=vr;let gt=wn[vr],ye=Nt("#stg");if(ye.innerHTML=`<small>${gt.n}</small><b>${Ke(gt.e)}</b><span>${gt.t}</span>`,Nt("#h-n").textContent=gt.n,Ie.zone(vr),gt.id=="contact"&&!_){_=!0,Ie.fx("clear");for(let $e=0;$e<9;$e++)setTimeout(()=>{ri(Lt(-279)+($e%3-1)*8,Re(-279)+11+$e%2*4,-281,24,1.3),$e%3==0&&Ie.fx("get")},$e*420)}}{let gt=0;for(;gt<wn.length-1&&u.z<=wn[gt+1].z;)gt++;let ye=wn[gt],$e=wn[gt+1],Ve=Tn((gt+($e?Tn((ye.z-u.z)/(ye.z-$e.z),0,1):0))/(wn.length-1),0,1);Nt("#rail").style.setProperty("--p",Ve.toFixed(4)),Nt("#rail")._c!=U&&(Nt("#rail")._c=U,da("#rail li").forEach((Ti,Ai)=>{Ti.classList.toggle("on",Ai==U),Ti.classList.toggle("done",Ai<U)}))}Bd(),Nd()}let Lx=[];A.forEach(y=>y.z_=y.z);let Ud=[...A].sort((y,L)=>L.z-y.z);function Mh(){pt?St(pt.id):Y&&Et(Y)}function Od(){let y=u.auto&&u.auto.stop,L=pt||y,H=he(),nt=Yt(),yt=[L&&L.id,!!pt,Y&&Y.id,ce,et.next(),st.t,Ct,H&&H.id,nt&&nt.id,U].join("|"),vt=Nt("#bar");if(vt._k==yt)return;vt._k=yt;let Vt=jt(),te=L?Vt.indexOf(L):-1,Ge="",Fn="",Nn="";if(L)Ge=L.k,Fn=L.t,Nn=L.d;else if(Y){let xs=ot.find(_s=>_s.id==Y.id),Ma=Y.work&&Ln.find(_s=>_s.id==Y.work);Ge=Y.s,Fn=Y.l,Nn=xs?xs.d:Ma?Ma.s:""}else{let xs=wn[U];Ge="\u3044\u307E\u3044\u308B\u5834\u6240",Fn=xs.t,Nn=zi?"\u5DE6\u4E0B\u306E\u4E38\u3067\u6B69\u304F\u3002\u753B\u9762\u3092\u306A\u305E\u308B\u3068\u3001\u307E\u308F\u308A\u3092\u898B\u56DE\u305B\u307E\u3059\u3002":"\u77E2\u5370\u30AD\u30FC\u304B\u3001\u884C\u304D\u305F\u3044\u6240\u3092\u30AF\u30EA\u30C3\u30AF\u3067\u6B69\u3051\u307E\u3059\u3002\u30C9\u30E9\u30C3\u30B0\u3067\u898B\u56DE\u305B\u307E\u3059\u3002"}Nt("#b-k").textContent=ce&&te>=0?`\u304A\u3059\u3059\u3081 ${te+1} / ${Vt.length}\u3000${Ge.replace(/ \d+\/\d+$/,"")}`:Ge,Nt("#b-t").textContent=Fn,Nt("#b-d").textContent=Nn;let xn=Nt("#act");xn.hidden=!(pt||!L&&Y),xn.textContent=ue()&&Ct?"\u3068\u3081\u308B":pt?pt.b:"\u304F\u308F\u3057\u304F\u898B\u308B";let _r=Nt("#next");_r.hidden=!H,_r.classList.toggle("hit",ue()),_r.innerHTML=pt==st&&et.next()<et.n?`<small>${et.next()?et.next()+" / 10":"1\u679A\u305A\u3064"}</small>\u3053\u308F\u3059\uFF01`:H?`<small>\u3064\u304E\u3078</small>${Ke(H.id=="contact"?"\u76F8\u8AC7\u3059\u308B":{svc:1,manifesto:1,words:1}[H.id]||H.t.length>13?{words:"10\u306E\u3053\u3068\u3070",manifesto:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",svc:"\u3067\u304D\u308B\u3053\u3068",secret:"\u975E\u516C\u958B\u4E8B\u4F8B","w-secret":"\u975E\u516C\u958B\u306E\u4E8B\u4F8B"}[H.id]||H.t.replace(/ .*| 様$/,""):H.t)} <b>\u25B6</b>`:"",Nt("#prev").disabled=!nt,Nt("#md").textContent=ce?"\u81EA\u7531\u306B\u6B69\u304F":"\u304A\u3059\u3059\u3081\u3092\u9806\u756A\u306B\u898B\u308B",vt.classList.toggle("mv",!!y),document.body.classList.toggle("tour",ce)}function Bd(){let y=innerWidth,L=innerHeight,H=null,nt=1e9;if(!pt&&!(u.auto&&u.auto.stop)&&Ud.forEach(vt=>{let Vt=Math.hypot(vt.x-u.x,vt.z-u.z);if(Vt<vt.r&&vt.z<u.z+4){let te=Vt-(vt.small?1:0);te<nt&&(nt=te,H=vt)}}),H!=Y&&(Y&&Y.el.classList.remove("nr","on"),Y=H),Y){let vt=Y,Vt=$t=="play"&&!F&&!ne&&!xt&&Jn>.5;E.copy(vt.v).project(o),vt.sx=Tn((E.x*.5+.5)*y,90,y-90),vt.sy=Math.max(110,(-E.y*.5+.5)*L-12),Vt=Vt&&E.z<1&&(!VW.a||Math.abs(E.x)<1.05),vt.vis=Vt,vt.el.style.transform=`translate(${vt.sx|0}px,${vt.sy|0}px) translate(-50%,-100%)`,vt.el.classList.toggle("on",Vt),vt.el.classList.add("nr")}let yt=pt||Y;if(we.visible=!!yt&&!ne&&$t=="play",we.visible){let vt=pt?u.x:Y.x,Vt=pt?u.z:Y.z+(Y.small?1.6:4),te=(pt||Y.small?1.5:3)*(1+Math.sin(Se*4)*.05);we.position.set(vt,(pt?u.y:Re(Vt))+.08,Vt),we.scale.set(te,1,te),we.rotation.y=Se*.5}Od(),P.forEach(vt=>{let Vt=vt.r.visible&&vt.d<5&&!pt&&!F&&!ne&&!ce&&$t=="play";Vt&&(E.set(vt.r.position.x,vt.r.position.y+3.1,vt.r.position.z).project(o),Vt=E.z<1,vt.el.style.transform=`translate(${Tn((E.x*.5+.5)*y,64,y-64)|0}px,${(-E.y*.5+.5)*L|0}px) translate(-50%,-100%)`),vt.el._v!=Vt&&(vt.el._v=Vt,vt.el.classList.toggle("on",Vt))})}Nt("#next").addEventListener("click",()=>{Le(),Nt("#next").blur()}),Nt("#prev").addEventListener("click",()=>De(Yt())),Nt("#vr").addEventListener("click",()=>{vwEnd(),Nt("#vr").blur()}),Nt("#md").addEventListener("click",()=>{ce=!ce,ce?De(he()||Yt()):(u.auto=null,Be())}),Nt("#wk").addEventListener("click",()=>{$t=="title"&&mn(!1,!0),St("list")}),Nt("#act").addEventListener("click",()=>{ue()?(Ct=!Ct,Ct&&(At=Math.min(At,.05),Fe()),Nt("#act").blur()):Mh()});let Nl=0,Ul=0,Ol=0,Sh=0,xr=[...x.boards];function ya(){requestAnimationFrame(ya);let y=performance.now(),L=Math.min(.05,(y-ke)/1e3);if(ke=y,!document.hidden){if(va(L),((Sh++&1)==0||ai)&&(t.shadowMap.needsUpdate=!0),xr.length&&Sh%3==0){let H=xr[0].material.map,nt=H.image;nt&&nt.complete!==!1&&nt.width?(t.initTexture(H),xr.shift()):xr.push(xr.shift())}if(p.render(a,o,D),!Ll.has("shot")&&(Nl+=y-(ya.p||y),ya.p=y,Ul++,Ul==45)){let H=Nl/45;Ul=Nl=0,H>24&&Ol<5&&(Ol++,$*=1.28,k(),Ol==3&&(c.shadow.mapSize.set(1024,1024),c.shadow.map&&c.shadow.map.dispose(),c.shadow.map=null))}}}window.__w={P:u,words:()=>[et.next(),At<=0&&ut<=0],wreset(){et.reset(),V=0},step:va,render:()=>{t.shadowMap.needsUpdate=!0,p.render(a,o,D)},vw:VW,cam:o,go(y,L){pt=null,u.auto=null,u.z=y,u.x=Lt(y)+(L||0),u.y=Re(y),ai=!0},start:mn,hit:Ye,aim:Ut,STOPS:ot,goStop:De,camOf:Ot,next:()=>De(he()),get focus(){return pt},set tour(y){ce=y},boards:x.boards,setTool:re,yard:x.yard,open:St,close:qt,setCode:ms,spin:kt,over:wi,code(y){oe=y,We=0,X=y>0?1:0},title(){},info:()=>[t.info.render,x.count,x.yard.n],cam:o,poi:A,skip(){Jn=1}},va(.016),ai=!0,va(.016),t.shadowMap.needsUpdate=!0,p.render(a,o,D),r(100),setTimeout(()=>{Nt("#boot").classList.add("rdy");let y=decodeURIComponent(location.hash.slice(1));if(!Ll.has("shot")&&y&&(N[y]||wn.some(L=>L.id==y))){let L=wn.find(H=>H.id==(y.startsWith("w-")||y=="list"?"works":ps.some(nt=>nt.id==y)?"services":y));L&&(u.z=L.z,u.x=Lt(L.z),u.y=Re(L.z),mr()),mn(!1,!0),N[y]&&setTimeout(()=>St(y),500)}},250),Ll.has("shot")||ya()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
