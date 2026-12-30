(()=>{var Yh=0,hc=1,$h=2;var uc=0,Xr=1,Zh=2,sr=3,Yi=0,Tn=1,Xn=2,ls=0,rr=1,dc=2,fc=3,pc=4,Jh=5;var cs=100,Kh=101,jh=102,Qh=103,tu=104,eu=200,nu=201,iu=202,su=203,mc=204,gc=205,ru=206,au=207,ou=208,lu=209,cu=210,hu=211,uu=212,du=213,fu=214,Ja=0,Ka=1,ja=2,ks=3,Qa=4,to=5,eo=6,no=7,Eo=0,pu=1,mu=2,qn=0,xc=1,_c=2,vc=3,yc=4,Mc=5,Sc=6,bc=7;var wc=300,Ii=301,$i=302,qr=303,Yr=304,Gs=1e3,oi=1001,io=1002,ye=1003,Co=1004;var Tc=1005;var en=1006,gu=1007;var Pi=1008;var gn=1009,Ac=1010,Ec=1011,ar=1012,Ro=1013,ei=1014,ln=1015,On=1016,Io=1017,Po=1018,hs=1020,Cc=35902,Rc=35899,Ic=1021,Pc=1022,Bn=1023,ci=1026,mi=1027,Lo=1028,Do=1029,Zi=1030,Fo=1031;var No=1033,$r=33776,Zr=33777,Jr=33778,Kr=33779,Uo=35840,Oo=35841,Bo=35842,zo=35843,ko=36196,Go=37492,Vo=37496,Ho=37488,Wo=37489,jr=37490,Xo=37491,qo=37808,Yo=37809,$o=37810,Zo=37811,Jo=37812,Ko=37813,jo=37814,Qo=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,cl=36283,hl=36284,Qr=36285,ul=36286;var Ar=2300,so=2301,Ya=2302,ec=2303,nc=2400,ic=2401,sc=2402;var xu=3200;var ta=0,_u=1,Li="",an="srgb",Er="srgb-linear",Cr="linear",Te="srgb";var $a=7680;var vu=519,yu=512,Mu=513,Su=514,Lc=515,bu=516,wu=517,Dc=518,Fc=519,Nc=35044;var Uc="300 es",Gn=2e3,Vs=2001;function Sd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var bd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bd.Float16Array=Float16Array);function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){let i=Hs("canvas");return i.style.display="block",i}var fh={},Ws=null;function Rr(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function Au(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=Au(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Au(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function li(...i){let t=i.join(" ");t in fh||(fh[t]=!0,jt(...i))}function Eu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cu={[Ja]:Ja,[ja]:eo,[Qa]:Qa,[ks]:to,[Ka]:Ka,[eo]:ja,[no]:no,[to]:ks},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,ro=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function Pl(i,t,e){return(1-e)*i+e*t}function dl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ru(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gc=class Gc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gc.prototype.isVector2=!0;var Wt=Gc,nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],v=n[s+3],h=r[a+0],_=r[a+1],d=r[a+2],S=r[a+3];if(v!==S||l!==h||c!==_||f!==d){let g=l*h+c*_+f*d+v*S;g<0&&(h=-h,_=-_,d=-d,S=-S,g=-g);let m=1-o;if(g<.9995){let u=Math.acos(g),I=Math.sin(u);m=Math.sin(m*u)/I,o=Math.sin(o*u)/I,l=l*m+h*o,c=c*m+_*o,f=f*m+d*o,v=v*m+S*o}else{l=l*m+h*o,c=c*m+_*o,f=f*m+d*o,v=v*m+S*o;let u=1/Math.sqrt(l*l+c*c+f*f+v*v);l*=u,c*=u,f*=u,v*=u}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],v=r[a],h=r[a+1],_=r[a+2],d=r[a+3];return t[e]=o*d+f*v+l*_-c*h,t[e+1]=l*d+f*h+c*v-o*_,t[e+2]=c*d+f*_+o*h-l*v,t[e+3]=f*d-o*v-l*h-c*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),v=o(r/2),h=l(n/2),_=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=h*f*v+c*_*d,this._y=c*_*v-h*f*d,this._z=c*f*d+h*_*v,this._w=c*f*v-h*_*d;break;case"YXZ":this._x=h*f*v+c*_*d,this._y=c*_*v-h*f*d,this._z=c*f*d-h*_*v,this._w=c*f*v+h*_*d;break;case"ZXY":this._x=h*f*v-c*_*d,this._y=c*_*v+h*f*d,this._z=c*f*d+h*_*v,this._w=c*f*v-h*_*d;break;case"ZYX":this._x=h*f*v-c*_*d,this._y=c*_*v+h*f*d,this._z=c*f*d-h*_*v,this._w=c*f*v+h*_*d;break;case"YZX":this._x=h*f*v+c*_*d,this._y=c*_*v+h*f*d,this._z=c*f*d-h*_*v,this._w=c*f*v-h*_*d;break;case"XZY":this._x=h*f*v-c*_*d,this._y=c*_*v-h*f*d,this._z=c*f*d+h*_*v,this._w=c*f*v+h*_*d;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],v=e[10],h=n+o+v;if(h>0){let _=.5/Math.sqrt(h+1);this._w=.25/_,this._x=(f-l)*_,this._y=(r-c)*_,this._z=(a-s)*_}else if(n>o&&n>v){let _=2*Math.sqrt(1+n-o-v);this._w=(f-l)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+c)/_}else if(o>v){let _=2*Math.sqrt(1+o-n-v);this._w=(r-c)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(l+f)/_}else{let _=2*Math.sqrt(1+v-n-o);this._w=(a-s)/_,this._x=(r+c)/_,this._y=(l+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vc=class Vc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),v=2*(r*n-a*e);return this.x=e+l*c+a*v-o*f,this.y=n+l*f+o*c-r*v,this.z=s+l*v+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;var Y=Vc,Ll=new Y,ph=new nn,Hc=class Hc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],v=n[7],h=n[2],_=n[5],d=n[8],S=s[0],g=s[3],m=s[6],u=s[1],I=s[4],E=s[7],R=s[2],T=s[5],p=s[8];return r[0]=a*S+o*u+l*R,r[3]=a*g+o*I+l*T,r[6]=a*m+o*E+l*p,r[1]=c*S+f*u+v*R,r[4]=c*g+f*I+v*T,r[7]=c*m+f*E+v*p,r[2]=h*S+_*u+d*R,r[5]=h*g+_*I+d*T,r[8]=h*m+_*E+d*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],v=f*a-o*c,h=o*l-f*r,_=c*r-a*l,d=e*v+n*h+s*_;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/d;return t[0]=v*S,t[1]=(s*c-f*n)*S,t[2]=(o*n-s*a)*S,t[3]=h*S,t[4]=(f*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=_*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hc.prototype.isMatrix3=!0;var ee=Hc,Dl=new ee,mh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var pe=Ad();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=Hs("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ed=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fl(s[a].image)):r.push(Fl(s[a]))}else r=Fl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Cd=0,Nl=new Y,pn=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=en,a=Pi,o=Bn,l=gn,c=i.DEFAULT_ANISOTROPY,f=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=us(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=wc;pn.DEFAULT_ANISOTROPY=1;var Wc=class Wc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],v=l[8],h=l[1],_=l[5],d=l[9],S=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(v-S)<.01&&Math.abs(d-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(v+S)<.1&&Math.abs(d+g)<.1&&Math.abs(c+_+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,E=(_+1)/2,R=(m+1)/2,T=(f+h)/4,p=(v+S)/4,w=(d+g)/4;return I>E&&I>R?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=T/n,r=p/n):E>R?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=T/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=p/r,s=w/r),this.set(n,s,r,e),this}let u=Math.sqrt((g-d)*(g-d)+(v-S)*(v-S)+(h-f)*(h-f));return Math.abs(u)<.001&&(u=1),this.x=(g-d)/u,this.y=(v-S)/u,this.z=(h-f)/u,this.w=Math.acos((c+_+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wc.prototype.isVector4=!0;var Pe=Wc,oo=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ss=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ao=class Ao{constructor(t,e,n,s,r,a,o,l,c,f,v,h,_,d,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,v,h,_,d,S,g)}set(t,e,n,s,r,a,o,l,c,f,v,h,_,d,S,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=v,m[14]=h,m[3]=_,m[7]=d,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let h=a*f,_=a*v,d=o*f,S=o*v;e[0]=l*f,e[4]=-l*v,e[8]=c,e[1]=_+d*c,e[5]=h-S*c,e[9]=-o*l,e[2]=S-h*c,e[6]=d+_*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,_=l*v,d=c*f,S=c*v;e[0]=h+S*o,e[4]=d*o-_,e[8]=a*c,e[1]=a*v,e[5]=a*f,e[9]=-o,e[2]=_*o-d,e[6]=S+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,_=l*v,d=c*f,S=c*v;e[0]=h-S*o,e[4]=-a*v,e[8]=d+_*o,e[1]=_+d*o,e[5]=a*f,e[9]=S-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,_=a*v,d=o*f,S=o*v;e[0]=l*f,e[4]=d*c-_,e[8]=h*c+S,e[1]=l*v,e[5]=S*c+h,e[9]=_*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,_=a*c,d=o*l,S=o*c;e[0]=l*f,e[4]=S-h*v,e[8]=d*v+_,e[1]=v,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=_*v+d,e[10]=h-S*v}else if(t.order==="XZY"){let h=a*l,_=a*c,d=o*l,S=o*c;e[0]=l*f,e[4]=-v,e[8]=c*f,e[1]=h*v+S,e[5]=a*f,e[9]=_*v-d,e[2]=d*v-_,e[6]=o*f,e[10]=S*v+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rd,t,Id)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),zi.crossVectors(n,Dn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),zi.crossVectors(n,Dn)),zi.normalize(),_a.crossVectors(Dn,zi),s[0]=zi.x,s[4]=_a.x,s[8]=Dn.x,s[1]=zi.y,s[5]=_a.y,s[9]=Dn.y,s[2]=zi.z,s[6]=_a.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],v=n[5],h=n[9],_=n[13],d=n[2],S=n[6],g=n[10],m=n[14],u=n[3],I=n[7],E=n[11],R=n[15],T=s[0],p=s[4],w=s[8],B=s[12],L=s[1],$=s[5],Z=s[9],G=s[13],Q=s[2],rt=s[6],ct=s[10],j=s[14],pt=s[3],ot=s[7],it=s[11],Tt=s[15];return r[0]=a*T+o*L+l*Q+c*pt,r[4]=a*p+o*$+l*rt+c*ot,r[8]=a*w+o*Z+l*ct+c*it,r[12]=a*B+o*G+l*j+c*Tt,r[1]=f*T+v*L+h*Q+_*pt,r[5]=f*p+v*$+h*rt+_*ot,r[9]=f*w+v*Z+h*ct+_*it,r[13]=f*B+v*G+h*j+_*Tt,r[2]=d*T+S*L+g*Q+m*pt,r[6]=d*p+S*$+g*rt+m*ot,r[10]=d*w+S*Z+g*ct+m*it,r[14]=d*B+S*G+g*j+m*Tt,r[3]=u*T+I*L+E*Q+R*pt,r[7]=u*p+I*$+E*rt+R*ot,r[11]=u*w+I*Z+E*ct+R*it,r[15]=u*B+I*G+E*j+R*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],v=t[6],h=t[10],_=t[14],d=t[3],S=t[7],g=t[11],m=t[15],u=l*_-c*h,I=o*_-c*v,E=o*h-l*v,R=a*_-c*f,T=a*h-l*f,p=a*v-o*f;return e*(S*u-g*I+m*E)-n*(d*u-g*R+m*T)+s*(d*I-S*R+m*p)-r*(d*E-S*T+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],v=t[9],h=t[10],_=t[11],d=t[12],S=t[13],g=t[14],m=t[15],u=e*o-n*a,I=e*l-s*a,E=e*c-r*a,R=n*l-s*o,T=n*c-r*o,p=s*c-r*l,w=f*S-v*d,B=f*g-h*d,L=f*m-_*d,$=v*g-h*S,Z=v*m-_*S,G=h*m-_*g,Q=u*G-I*Z+E*$+R*L-T*B+p*w;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let rt=1/Q;return t[0]=(o*G-l*Z+c*$)*rt,t[1]=(s*Z-n*G-r*$)*rt,t[2]=(S*p-g*T+m*R)*rt,t[3]=(h*T-v*p-_*R)*rt,t[4]=(l*L-a*G-c*B)*rt,t[5]=(e*G-s*L+r*B)*rt,t[6]=(g*E-d*p-m*I)*rt,t[7]=(f*p-h*E+_*I)*rt,t[8]=(a*Z-o*L+c*w)*rt,t[9]=(n*L-e*Z-r*w)*rt,t[10]=(d*T-S*E+m*u)*rt,t[11]=(v*E-f*T-_*u)*rt,t[12]=(o*B-a*$-l*w)*rt,t[13]=(e*$-n*B+s*w)*rt,t[14]=(S*I-d*R-g*u)*rt,t[15]=(f*R-v*I+h*u)*rt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,v=o+o,h=r*c,_=r*f,d=r*v,S=a*f,g=a*v,m=o*v,u=l*c,I=l*f,E=l*v,R=n.x,T=n.y,p=n.z;return s[0]=(1-(S+m))*R,s[1]=(_+E)*R,s[2]=(d-I)*R,s[3]=0,s[4]=(_-E)*T,s[5]=(1-(h+m))*T,s[6]=(g+u)*T,s[7]=0,s[8]=(d+I)*p,s[9]=(g-u)*p,s[10]=(1-(h+S))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,f=1/o,v=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=f,Zn.elements[5]*=f,Zn.elements[6]*=f,Zn.elements[8]*=v,Zn.elements[9]*=v,Zn.elements[10]*=v,e.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,f=2*r/(e-t),v=2*r/(n-s),h=(e+t)/(e-t),_=(n+s)/(n-s),d,S;if(l)d=r/(a-r),S=a*r/(a-r);else if(o===Gn)d=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Vs)d=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=v,c[9]=_,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,f=2/(e-t),v=2/(n-s),h=-(e+t)/(e-t),_=-(n+s)/(n-s),d,S;if(l)d=1/(a-r),S=a/(a-r);else if(o===Gn)d=-2/(a-r),S=-(a+r)/(a-r);else if(o===Vs)d=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=v,c[9]=0,c[13]=_,c[2]=0,c[6]=0,c[10]=d,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ao.prototype.isMatrix4=!0;var ce=Ao,Ms=new Y,Zn=new ce,Rd=new Y(0,0,0),Id=new Y(1,1,1),zi=new Y,_a=new Y,Dn=new Y,xh=new ce,_h=new nn,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],v=s[2],h=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(h,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,_));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,_),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _h.setFromEuler(this),this.setFromQuaternion(_h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pd=0,vh=new Y,Ss=new nn,Si=new ce,va=new Y,xr=new Y,Ld=new Y,Dd=new nn,yh=new Y(1,0,0),Mh=new Y(0,1,0),Sh=new Y(0,0,1),bh={type:"added"},Fd={type:"removed"},bs={type:"childadded",child:null},Ul={type:"childremoved",child:null},Ol=!0,Bl=!0,wn=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new mn,n=new nn,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new ee}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ol,this.matrixWorldAutoUpdate=Bl,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(yh,t)}rotateY(t){return this.rotateOnAxis(Mh,t)}rotateZ(t){return this.rotateOnAxis(Sh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yh,t)}translateY(t){return this.translateOnAxis(Mh,t)}translateZ(t){return this.translateOnAxis(Sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?va.copy(t):va.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(xr,va,this.up):Si.lookAt(va,xr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(Si),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),bs.child=t,this.dispatchEvent(bs),bs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),Ul.child=t,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let v=l[c];r(t.shapes,v)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),v=a(t.shapes),h=a(t.skeletons),_=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),v.length>0&&(n.shapes=v),h.length>0&&(n.skeletons=h),_.length>0&&(n.animations=_),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl=t}};wn.DEFAULT_UP=new Y(0,1,0);var Je=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),m=this._getHandJoint(c,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],v=c.joints["thumb-tip"],h=f.position.distanceTo(v.position),_=.02,d=.005;c.inputState.pinching&&h>_+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=_-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Td(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=zl(a,r,t+1/3),this.g=zl(a,r,t),this.b=zl(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return pe.workingToColorSpace(dn.copy(this),t),Math.round(me(dn.r*255,0,255))*65536+Math.round(me(dn.g*255,0,255))*256+Math.round(me(dn.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let v=a-o;switch(c=f<=.5?v/(a+o):v/(2-a-o),a){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=an){pe.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Qi),Jn.s===0&&(Jn.h=Qi.h),Qi.s===0&&(Qi.h=Jn.h);let n=Pl(Jn.h,Qi.h,e),s=Pl(Jn.s,Qi.s,e),r=Pl(Jn.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Nt;Nt.NAMES=Pu;var rs=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new Y,bi=new Y,kl=new Y,wi=new Y,ws=new Y,Ts=new Y,wh=new Y,Gl=new Y,Vl=new Y,Hl=new Y,Wl=new Pe,Xl=new Pe,ql=new Pe,$s=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),bi.subVectors(n,e),kl.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(bi),l=Kn.dot(kl),c=bi.dot(bi),f=bi.dot(kl),v=a*c-o*o;if(v===0)return r.set(0,0,0),null;let h=1/v,_=(c*l-o*f)*h,d=(a*f-o*l)*h;return r.set(1-_-d,d,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(t,e),Xl.fromBufferAttribute(t,n),ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),bi.subVectors(t,e),Kn.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Kn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Ts.subVectors(r,n),Gl.subVectors(t,n);let l=ws.dot(Gl),c=Ts.dot(Gl);if(l<=0&&c<=0)return e.copy(n);Vl.subVectors(t,s);let f=ws.dot(Vl),v=Ts.dot(Vl);if(f>=0&&v<=f)return e.copy(s);let h=l*v-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(ws,a);Hl.subVectors(t,r);let _=ws.dot(Hl),d=Ts.dot(Hl);if(d>=0&&_<=d)return e.copy(r);let S=_*c-l*d;if(S<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Ts,o);let g=f*d-_*v;if(g<=0&&v-f>=0&&_-d>=0)return wh.subVectors(r,s),o=(v-f)/(v-f+(_-d)),e.copy(s).addScaledVector(wh,o);let m=1/(g+S+h);return a=S*m,o=h*m,e.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),Ma.subVectors(this.max,_r),As.subVectors(t.a,_r),Es.subVectors(t.b,_r),Cs.subVectors(t.c,_r),!Yl(Ud,As,Es,Cs,Ma)))return!1;ki.subVectors(Es,As),Gi.subVectors(Cs,Es),ts.subVectors(As,Cs);let e=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-ts.z,ts.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,ts.z,0,-ts.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-ts.y,ts.x,0];return Yl(e,As,Es,Cs,Ma)?(Sa.crossVectors(ki,Gi),e=[Sa.x,Sa.y,Sa.z],Yl(e,As,Es,Cs,Ma)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],jn=new Y,ya=new ui,As=new Y,Es=new Y,Cs=new Y,ki=new Y,Gi=new Y,ts=new Y,_r=new Y,Ma=new Y,Sa=new Y,es=new Y,Ud=[1,0,0,0,1,0,0,0,1];function Yl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),f=n.dot(es);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ye=new Y,ba=new Wt,Od=0,on=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var Zs=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bd=new ui,vr=new Y,$l=new Y,di=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add($l)),this.expandByPoint(vr.copy(t.center).sub($l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zd=0,kn=new ce,Zl=new wn,Rs=new Y,Fn=new ui,yr=new ui,ri=new Y,wa=new Y,Ta=new Y,Nn=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sd(t)?Js:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Zl.lookAt(t),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(wa.addVectors(this.boundingBox.min,Fn.min),Ta.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(wa),this.boundingBox.expandByPoint(Ta)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(wa.addVectors(Fn.min,yr.min),Ta.addVectors(Fn.max,yr.max),Fn.expandByPoint(wa),Fn.expandByPoint(Ta)):(Fn.expandByPoint(yr.min),Fn.expandByPoint(yr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ri.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),ri.add(Rs)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)o[B]=new Y,l[B]=new Y;let f=new Y,v=new Y,h=new Y,_=new Wt,d=new Wt,S=new Wt,g=new Y,m=new Y;function u(B,L,$){c[B]=c[L]=c[$]=1,f.fromBufferAttribute(n,B),v.fromBufferAttribute(n,L),h.fromBufferAttribute(n,$),_.fromBufferAttribute(r,B),d.fromBufferAttribute(r,L),S.fromBufferAttribute(r,$),v.sub(f),h.sub(f),d.sub(_),S.sub(_);let Z=1/(d.x*S.y-S.x*d.y);isFinite(Z)&&(g.copy(v).multiplyScalar(S.y).addScaledVector(h,-d.y).multiplyScalar(Z),m.copy(h).multiplyScalar(d.x).addScaledVector(v,-S.x).multiplyScalar(Z),o[B].add(g),o[L].add(g),o[$].add(g),l[B].add(m),l[L].add(m),l[$].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let B=0,L=I.length;B<L;++B){let $=I[B],Z=$.start,G=$.count;for(let Q=Z,rt=Math.min(t.count,Z+G);Q<rt;Q+=3)u(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let E=new Y,R=new Y,T=new Y,p=new Y;function w(B){T.fromBufferAttribute(s,B),p.copy(T);let L=o[B];E.copy(L),E.sub(T.multiplyScalar(T.dot(L))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),R.crossVectors(p,L);let Z=R.dot(l[B])<0?-1:1;a.setXYZW(B,E.x,E.y,E.z,Z)}for(let B=0,L=n.count;B<L;++B)c[B]&&w(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,_=n.count;h<_;h++)n.setXYZ(h,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,f=new Y,v=new Y;if(t)for(let h=0,_=t.count;h<_;h+=3){let d=t.getX(h+0),S=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),f.subVectors(a,r),v.subVectors(s,r),f.cross(v),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,_=e.count;h<_;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),v.subVectors(s,r),f.cross(v),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,v=o.normalized,h=new c.constructor(l.length*f),_=0,d=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?_=l[S]*o.data.stride+o.offset:_=l[S]*f;for(let m=0;m<f;m++)h[d++]=c[_++]}return new on(h,f,v)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,v=c.length;f<v;f++){let h=c[f],_=t(h,n);l.push(_)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let v=0,h=c.length;v<h;v++){let _=c[v];f.push(_.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],v=r[c];for(let h=0,_=v.length;h<_;h++)f.push(v[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let v=a[c];this.addGroup(v.start,v.count,v.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Th(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Th(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Th(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new Y,Ks=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new on(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ru(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.data.array)}},Jl=new Y,kd=new Y,Gd=new ee,Qn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jl.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gd.getNormalMatrix(t),s=this.coplanarPoint(Jl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vd=0,fi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=us(),this.name="",this.type="Material",this.blending=rr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},js=class extends fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Is,Mr=new Y,Ps=new Y,Ls=new Y,Ds=new Wt,Sr=new Wt,Lu=new ce,Aa=new Y,br=new Y,Ea=new Y,Ah=new Wt,Kl=new Wt,Eh=new Wt,Pr=class extends wn{constructor(t=new js){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new Nn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ir(e,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new Ks(n,3,0,!1)),Is.setAttribute("uv",new Ks(n,2,3,!1))}this.geometry=Is,this.material=t,this.center=new Wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),Lu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ca(Aa.set(-.5,-.5,0),Ls,a,Ps,s,r),Ca(br.set(.5,-.5,0),Ls,a,Ps,s,r),Ca(Ea.set(.5,.5,0),Ls,a,Ps,s,r),Ah.set(0,0),Kl.set(1,0),Eh.set(1,1);let o=t.ray.intersectTriangle(Aa,br,Ea,!1,Mr);if(o===null&&(Ca(br.set(-.5,.5,0),Ls,a,Ps,s,r),Kl.set(0,1),o=t.ray.intersectTriangle(Aa,Ea,br,!1,Mr),o===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:$s.getInterpolation(Mr,Aa,br,Ea,Ah,Kl,Eh,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ca(i,t,e,n,s,r){Ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Ds.x-s*Ds.y,Sr.y=s*Ds.x+r*Ds.y):Sr.copy(Ds),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(Lu)}var Ai=new Y,jl=new Y,Ra=new Y,Ia=new Y,Lr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jl.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(jl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=Ia.dot(this.direction),l=-Ia.dot(Ra),c=Ia.lengthSq(),f=Math.abs(1-a*a),v,h,_,d;if(f>0)if(v=a*l-o,h=a*o-l,d=r*f,v>=0)if(h>=-d)if(h<=d){let S=1/f;v*=S,h*=S,_=v*(v+a*h+2*o)+h*(a*v+h+2*l)+c}else h=r,v=Math.max(0,-(a*h+o)),_=-v*v+h*(h+2*l)+c;else h=-r,v=Math.max(0,-(a*h+o)),_=-v*v+h*(h+2*l)+c;else h<=-d?(v=Math.max(0,-(-a*r+o)),h=v>0?-r:Math.min(Math.max(-r,-l),r),_=-v*v+h*(h+2*l)+c):h<=d?(v=0,h=Math.min(Math.max(-r,-l),r),_=h*(h+2*l)+c):(v=Math.max(0,-(a*r+o)),h=v>0?r:Math.min(Math.max(-r,-l),r),_=-v*v+h*(h+2*l)+c);else h=a>0?-r:r,v=Math.max(0,-(a*h+o)),_=-v*v+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(jl).addScaledVector(Ra,h),_}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,v=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(t.min.z-h.z)*v,l=(t.max.z-h.z)*v):(o=(t.max.z-h.z)*v,l=(t.min.z-h.z)*v),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,v=t.x-a.x,h=t.y-a.y,_=t.z-a.z,d=e.x-a.x,S=e.y-a.y,g=e.z-a.z,m=n.x-a.x,u=n.y-a.y,I=n.z-a.z,E=Math.abs(l),R=Math.abs(c),T=Math.abs(f),p,w,B,L,$,Z,G,Q,rt,ct,j,pt;if(E>=R&&E>=T?(B=l,Z=v,rt=d,pt=m,l>=0?(p=c,w=f,L=h,$=_,G=S,Q=g,ct=u,j=I):(p=f,w=c,L=_,$=h,G=g,Q=S,ct=I,j=u)):R>=T?(B=c,Z=h,rt=S,pt=u,c>=0?(p=f,w=l,L=_,$=v,G=g,Q=d,ct=I,j=m):(p=l,w=f,L=v,$=_,G=d,Q=g,ct=m,j=I)):(B=f,Z=_,rt=g,pt=I,f>=0?(p=l,w=c,L=v,$=h,G=d,Q=S,ct=m,j=u):(p=c,w=l,L=h,$=v,G=S,Q=d,ct=u,j=m)),B===0)return null;let ot=p/B,it=w/B,Tt=1/B,yt=L-ot*Z,ne=$-it*Z,ut=G-ot*rt,St=Q-it*rt,Lt=ct-ot*pt,Ot=j-it*pt,bt=Lt*St-Ot*ut,Et=yt*Ot-ne*Lt,de=ut*ne-St*yt;if(s){if(bt<0||Et<0||de<0)return null}else if((bt<0||Et<0||de<0)&&(bt>0||Et>0||de>0))return null;let Bt=bt+Et+de;if(Bt===0)return null;let Qt=Tt*(bt*Z+Et*rt+de*pt);return(Bt>0?Qt<0:Qt>0)?null:this.at(Qt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vn=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ch=new ce,ns=new Lr,Pa=new di,Rh=new Y,La=new Y,Da=new Y,Fa=new Y,Ih=new Y,Ph=new Y,Lh=new Y,Na=new Wt,Ua=new Wt,Oa=new Wt,Ql=new Pe,Ba=new Pe,Dh=new Y,za=new Y,xe=class extends wn{constructor(t=new Nn,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ba.setScalar(0);for(let c=0,f=a.length;c<f;c++){let v=l[c];v!==0&&(Ql.fromBufferAttribute(a[c],e),o?Ba.addScaledVector(Ql,v):Ba.addScaledVector(Ql.sub(n),v))}n.add(Ba)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Pa.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Pa,Rh)===null||ns.origin.distanceToSquared(Rh)>(t.far-t.near)**2))&&(Ch.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,v=r.attributes.normal,h=r.groups,_=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,S=h.length;d<S;d++){let g=h[d],m=a[g.materialIndex],u=Math.max(g.start,_.start),I=Math.min(o.count,Math.min(g.start+g.count,_.start+_.count));for(let E=u,R=I;E<R;E+=3){let T=o.getX(E),p=o.getX(E+1),w=o.getX(E+2);s=ka(this,m,t,n,c,f,v,T,p,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,_.start),S=Math.min(o.count,_.start+_.count);for(let g=d,m=S;g<m;g+=3){let u=o.getX(g),I=o.getX(g+1),E=o.getX(g+2);s=ka(this,a,t,n,c,f,v,u,I,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,S=h.length;d<S;d++){let g=h[d],m=a[g.materialIndex],u=Math.max(g.start,_.start),I=Math.min(l.count,Math.min(g.start+g.count,_.start+_.count));for(let E=u,R=I;E<R;E+=3){let T=E,p=E+1,w=E+2;s=ka(this,m,t,n,c,f,v,T,p,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,_.start),S=Math.min(l.count,_.start+_.count);for(let g=d,m=S;g<m;g+=3){let u=g,I=g+1,E=g+2;s=ka(this,a,t,n,c,f,v,u,I,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Hd(i,t,e,n,s,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;za.copy(o),za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(za);return c<e.near||c>e.far?null:{distance:c,point:za.clone(),object:i}}function ka(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,La),i.getVertexAttribute("position",l,Da),i.getVertexAttribute("position",c,Fa);let f=Hd(i,t,e,n,La,Da,Fa,Dh);if(f){let v=new Y;$s.getBarycoord(Dh,La,Da,Fa,v),s&&(i.getVertexAttribute("uv",o,Na),i.getVertexAttribute("uv",l,Ua),i.getVertexAttribute("uv",c,Oa),f.uv=new Wt().addScaledVector(Na,v.x).addScaledVector(Ua,v.y).addScaledVector(Oa,v.z)),r&&(i.getVertexAttribute("uv1",o,Na),i.getVertexAttribute("uv1",l,Ua),i.getVertexAttribute("uv1",c,Oa),f.uv1=new Wt().addScaledVector(Na,v.x).addScaledVector(Ua,v.y).addScaledVector(Oa,v.z)),a&&(i.getVertexAttribute("normal",o,Ih),i.getVertexAttribute("normal",l,Ph),i.getVertexAttribute("normal",c,Lh),f.normal=new Y().addScaledVector(Ih,v.x).addScaledVector(Ph,v.y).addScaledVector(Lh,v.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new Y,materialIndex:0};$s.getNormal(La,Da,Fa,h.normal),f.face=h,f.barycoord=v}return f}var Dr=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ye,f=ye,v,h){super(null,a,o,l,c,f,s,r,v,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends on{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ce,Fh=new ce,Ga=[],Nh=new ui,Wd=new ce,wr=new xe,Tr=new di,pi=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Nh.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Tr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Fh.multiplyMatrices(n,Fs),wr.matrixWorld=Fh,wr.raycast(t,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=r,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,Lo,ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new di,Xd=new Wt(.5,.5),Va=new Y,Hi=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],v=r[5],h=r[6],_=r[7],d=r[8],S=r[9],g=r[10],m=r[11],u=r[12],I=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,_-f,m-d,R-u).normalize(),s[1].setComponents(c+a,_+f,m+d,R+u).normalize(),s[2].setComponents(c+o,_+v,m+S,R+I).normalize(),s[3].setComponents(c-o,_-v,m-S,R-I).normalize(),n)s[4].setComponents(l,h,g,E).normalize(),s[5].setComponents(c-l,_-h,m-g,R-E).normalize();else if(s[4].setComponents(c-l,_-h,m-g,R-E).normalize(),e===Gn)s[5].setComponents(c+l,_+h,m+g,R+E).normalize();else if(e===Vs)s[5].setComponents(l,h,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Xd.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uh=new ce,co=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(Uh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fr=class extends pn{constructor(t=[],e=Ii,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends pn{constructor(t,e,n=ei,s,r,a,o=ye,l=ye,c,f=ci,v=1){if(f!==ci&&f!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:v};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends ti{constructor(t,e=ei,n=Ii,s,r,a=ye,o=ye,l,c=ci){let f={width:t,height:t,depth:1},v=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ke=class i extends Nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],v=[],h=0,_=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(v,2));function d(S,g,m,u,I,E,R,T,p,w,B){let L=E/p,$=R/w,Z=E/2,G=R/2,Q=T/2,rt=p+1,ct=w+1,j=0,pt=0,ot=new Y;for(let it=0;it<ct;it++){let Tt=it*$-G;for(let yt=0;yt<rt;yt++){let ne=yt*L-Z;ot[S]=ne*u,ot[g]=Tt*I,ot[m]=Q,c.push(ot.x,ot.y,ot.z),ot[S]=0,ot[g]=0,ot[m]=T>0?1:-1,f.push(ot.x,ot.y,ot.z),v.push(yt/p),v.push(1-it/w),j+=1}}for(let it=0;it<w;it++)for(let Tt=0;Tt<p;Tt++){let yt=h+Tt+rt*it,ne=h+Tt+rt*(it+1),ut=h+(Tt+1)+rt*(it+1),St=h+(Tt+1)+rt*it;l.push(yt,ne,St),l.push(ne,ut,St),pt+=6}o.addGroup(_,pt,B),_+=pt,h+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qs=class i extends Nn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],v=[],h=[],_=[],d=0,S=[],g=n/2,m=0;u(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(f),this.setAttribute("position",new Ke(v,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(_,2));function u(){let E=new Y,R=new Y,T=0,p=(e-t)/n;for(let w=0;w<=r;w++){let B=[],L=w/r,$=L*(e-t)+t;for(let Z=0;Z<=s;Z++){let G=Z/s,Q=G*l+o,rt=Math.sin(Q),ct=Math.cos(Q);R.x=$*rt,R.y=-L*n+g,R.z=$*ct,v.push(R.x,R.y,R.z),E.set(rt,p,ct).normalize(),h.push(E.x,E.y,E.z),_.push(G,1-L),B.push(d++)}S.push(B)}for(let w=0;w<s;w++)for(let B=0;B<r;B++){let L=S[B][w],$=S[B+1][w],Z=S[B+1][w+1],G=S[B][w+1];(t>0||B!==0)&&(f.push(L,$,G),T+=3),(e>0||B!==r-1)&&(f.push($,Z,G),T+=3)}c.addGroup(m,T,0),m+=T}function I(E){let R=d,T=new Wt,p=new Y,w=0,B=E===!0?t:e,L=E===!0?1:-1;for(let Z=1;Z<=s;Z++)v.push(0,g*L,0),h.push(0,L,0),_.push(.5,.5),d++;let $=d;for(let Z=0;Z<=s;Z++){let Q=Z/s*l+o,rt=Math.cos(Q),ct=Math.sin(Q);p.x=B*ct,p.y=g*L,p.z=B*rt,v.push(p.x,p.y,p.z),h.push(0,L,0),T.x=rt*.5+.5,T.y=ct*.5*L+.5,_.push(T.x,T.y),d++}for(let Z=0;Z<s;Z++){let G=R+Z,Q=$+Z;E===!0?f.push(Q,Q+1,G):f.push(Q+1,Q,G),w+=3}c.addGroup(m,w,E===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ho=class i extends Nn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(u){let I=new Y,E=new Y,R=new Y;for(let T=0;T<e.length;T+=3)_(e[T+0],I),_(e[T+1],E),_(e[T+2],R),l(I,E,R,u)}function l(u,I,E,R){let T=R+1,p=[];for(let w=0;w<=T;w++){p[w]=[];let B=u.clone().lerp(E,w/T),L=I.clone().lerp(E,w/T),$=T-w;for(let Z=0;Z<=$;Z++)Z===0&&w===T?p[w][Z]=B:p[w][Z]=B.clone().lerp(L,Z/$)}for(let w=0;w<T;w++)for(let B=0;B<2*(T-w)-1;B++){let L=Math.floor(B/2);B%2===0?(h(p[w][L+1]),h(p[w+1][L]),h(p[w][L])):(h(p[w][L+1]),h(p[w+1][L+1]),h(p[w+1][L]))}}function c(u){let I=new Y;for(let E=0;E<r.length;E+=3)I.x=r[E+0],I.y=r[E+1],I.z=r[E+2],I.normalize().multiplyScalar(u),r[E+0]=I.x,r[E+1]=I.y,r[E+2]=I.z}function f(){let u=new Y;for(let I=0;I<r.length;I+=3){u.x=r[I+0],u.y=r[I+1],u.z=r[I+2];let E=g(u)/2/Math.PI+.5,R=m(u)/Math.PI+.5;a.push(E,1-R)}d(),v()}function v(){for(let u=0;u<a.length;u+=6){let I=a[u+0],E=a[u+2],R=a[u+4],T=Math.max(I,E,R),p=Math.min(I,E,R);T>.9&&p<.1&&(I<.2&&(a[u+0]+=1),E<.2&&(a[u+2]+=1),R<.2&&(a[u+4]+=1))}}function h(u){r.push(u.x,u.y,u.z)}function _(u,I){let E=u*3;I.x=t[E+0],I.y=t[E+1],I.z=t[E+2]}function d(){let u=new Y,I=new Y,E=new Y,R=new Y,T=new Wt,p=new Wt,w=new Wt;for(let B=0,L=0;B<r.length;B+=9,L+=6){u.set(r[B+0],r[B+1],r[B+2]),I.set(r[B+3],r[B+4],r[B+5]),E.set(r[B+6],r[B+7],r[B+8]),T.set(a[L+0],a[L+1]),p.set(a[L+2],a[L+3]),w.set(a[L+4],a[L+5]),R.copy(u).add(I).add(E).divideScalar(3);let $=g(R);S(T,L+0,u,$),S(p,L+2,I,$),S(w,L+4,E,$)}}function S(u,I,E,R){R<0&&u.x===1&&(a[I]=u.x-1),E.x===0&&E.z===0&&(a[I]=R/2/Math.PI+.5)}function g(u){return Math.atan2(u.z,-u.x)}function m(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Or=class i extends ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hn=class i extends Nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,v=t/o,h=e/l,_=[],d=[],S=[],g=[];for(let m=0;m<f;m++){let u=m*h-a;for(let I=0;I<c;I++){let E=I*v-r;d.push(E,-u,0),S.push(0,0,1),g.push(I/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let u=0;u<o;u++){let I=u+c*m,E=u+c*(m+1),R=u+1+c*(m+1),T=u+1+c*m;_.push(I,E,T),_.push(E,R,T)}this.setIndex(_),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(S,3)),this.setAttribute("uv",new Ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Oh(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function xn(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Du={clone:ds,merge:xn},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uo=class extends Wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tr=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $e=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Eo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fo=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Wi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=t,o=2*e-n;break;case sc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,l=2*n-e;break;case sc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,v=this._offsetNext,h=this._weightPrev,_=this._weightNext,d=(n-e)/(s-e),S=d*d,g=S*d,m=-h*g+2*h*S-h*d,u=(1+h)*g+(-1.5-2*h)*S+(-.5+h)*d+1,I=(-1-_)*g+(1.5+_)*S+.5*d,E=_*g-_*S;for(let R=0;R!==o;++R)r[R]=m*a[f+R]+u*a[c+R]+I*a[l+R]+E*a[v+R];return r}},go=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),v=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*v+a[l+h]*f;return r}},xo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_o=class extends Wi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,v=this.outTangents;if(!f||!v){let d=(n-e)/(s-e),S=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*S+a[l+g]*d;return r}let h=o*2,_=t-1;for(let d=0;d!==o;++d){let S=a[c+d],g=a[l+d],m=_*h+d*2,u=v[m],I=v[m+1],E=t*h+d*2,R=f[E],T=f[E+1],p=Jd(n,e,u,R,s);r[d]=Fu(p,S,I,T,g)}return r}};function Fu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Fu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Zd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ha(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break;case ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ha(this.settings)&&(Bh(this.settings.inTangents,t),Bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ha(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let v=o*n,h=v-n,_=v+n;for(let d=0;d!==n;++d){let S=e[v+d];if(S!==e[h+d]||S!==e[_+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let v=o*n,h=a*n;for(let _=0;_!==n;++_)e[h+_]=e[v+_]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=so;var Xi=class extends Un{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ar;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="color";var yo=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="number";var Mo=class extends Wi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Br=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Un{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ar;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="vector";var Za={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(kh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!kh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,v){return c.push(f,v),this},this.removeHandler=function(f){let v=c.indexOf(f);return v!==-1&&c.splice(v,2),this},this.getHandler=function(f){for(let v=0,h=c.length;v<h;v+=2){let _=c[v],d=c[v+1];if(_.global&&(_.lastIndex=0),_.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nu=new bo,er=class{constructor(t){this.manager=t!==void 0?t:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,wo=class extends er{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Za.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let v=Us.get(a);v===void 0&&(v=[],Us.set(a,v)),v.push({onLoad:e,onError:s})}return a}let o=Hs("img");function l(){f(),e&&e(this);let v=Us.get(this)||[];for(let h=0;h<v.length;h++){let _=v[h];_.onLoad&&_.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function c(v){f(),s&&s(v),Za.remove(`image:${t}`);let h=Us.get(this)||[];for(let _=0;_<h.length;_++){let d=h[_];d.onError&&d.onError(v)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Za.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var zr=class extends er{constructor(t){super(t)}load(t,e,n,s){let r=new pn,a=new wo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},nr=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},kr=class extends nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tc=new ce,Gh=new Y,Vh=new Y,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(tc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wa=new Y,Xa=new nn,ai=new Y,Vr=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,Xa,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wa,Xa,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vi=new Y,Hh=new Wt,Wh=new Wt,fn=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Wh),e.subVectors(Wh,Hh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var rc=class extends Gr{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ac=class extends Gr{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Os=-90,Bs=1,ir=class extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new fn(Os,Bs,t,e);r.layers=this.layers,this.add(r);let a=new fn(Os,Bs,t,e);a.layers=this.layers,this.add(a);let o=new fn(Os,Bs,t,e);o.layers=this.layers,this.add(o);let l=new fn(Os,Bs,t,e);l.layers=this.layers,this.add(l);let c=new fn(Os,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,v=t.getRenderTarget(),h=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(v,h,_),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},To=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bc="\\[\\]\\.:\\/",Kd=new RegExp("["+Bc+"]","g"),zc="[^"+Bc+"]",jd="[^"+Bc.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",zc),tf=/(WCOD+)?/.source.replace("WCOD",jd),ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),sf=new RegExp("^"+Qd+tf+ef+nf+"$"),rf=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],oc=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(t){let e=sf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(e.objectIndex)||qa.includes(s)||qa.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=oc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mx=new Float32Array(1);var Xh=new ce,Wr=class{constructor(t,e,n=0,s=1/0){this.ray=new Lr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xh),this}intersectObject(t,e=!0,n=[]){return lc(t,this,n,e),n.sort(qh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)lc(t[s],this,n,e);return n.sort(qh),n}};function qh(i,t){return i.distance-t.distance}function lc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lc(r[a],t,e,!0)}}var Xc=class Xc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xc.prototype.isMatrix2=!0;var cc=Xc;function kc(i,t,e,n){let s=af(n);switch(e){case Ic:return i*t;case Lo:return i*t/s.components*s.byteLength;case Do:return i*t/s.components*s.byteLength;case Zi:return i*t*2/s.components*s.byteLength;case Fo:return i*t*2/s.components*s.byteLength;case Pc:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case No:return i*t*4/s.components*s.byteLength;case $r:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case zo:return Math.max(i,16)*Math.max(t,8)/4;case Uo:case Bo:return Math.max(i,8)*Math.max(t,8)/2;case ko:case Go:case Ho:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vo:case jr:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case al:case ol:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qr:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function af(i){switch(i){case gn:case Ac:return{byteLength:1,components:1};case ar:case Ec:case On:return{byteLength:2,components:1};case Io:case Po:return{byteLength:2,components:4};case ei:case Ro:case ln:return{byteLength:4,components:1};case Cc:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function id(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function df(i){let t=new WeakMap;function e(l,c){let f=l.array,v=l.usage,h=f.byteLength,_=i.createBuffer();i.bindBuffer(c,_),i.bufferData(c,f,v),l.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let v=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,v);else{h.sort(s);let _=0;for(let d=1;d<h.length;d++){let S=h[_],g=h[d];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++_,h[_]=g)}h.length=_+1;for(let d=0,S=h.length;d<S;d++){let g=h[d];i.bufferSubData(f,g.start*v.BYTES_PER_ELEMENT,v,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let v=t.get(l);(!v||v.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,Sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Af=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sp=`#ifdef USE_ANISOTROPY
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,hp=`uniform sampler2D dfgLUT;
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
}`,up=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Cm=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,zm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Hm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:xf,alphatest_pars_fragment:_f,aomap_fragment:vf,aomap_pars_fragment:yf,batching_pars_vertex:Mf,batching_vertex:Sf,begin_vertex:bf,beginnormal_vertex:wf,bsdfs:Tf,iridescence_fragment:Af,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:If,clipping_planes_vertex:Pf,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:Ff,color_vertex:Nf,common:Uf,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:zf,emissivemap_fragment:kf,emissivemap_pars_fragment:Gf,colorspace_fragment:Vf,colorspace_pars_fragment:Hf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sp,envmap_vertex:$f,fog_vertex:Zf,fog_pars_vertex:Jf,fog_fragment:Kf,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:tp,lights_lambert_fragment:ep,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:hp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:fp,lightprobes_pars_fragment:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:_p,map_fragment:vp,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Ep,morphtarget_pars_vertex:Cp,morphtarget_vertex:Rp,normal_fragment_begin:Ip,normal_fragment_maps:Pp,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Fp,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Gp,premultiplied_alpha_fragment:Vp,project_vertex:Hp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Kp,skinbase_vertex:jp,skinning_pars_vertex:Qp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:_m,depth_frag:vm,distance_vert:ym,distance_frag:Mm,equirect_vert:Sm,equirect_frag:bm,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Am,meshbasic_frag:Em,meshlambert_vert:Cm,meshlambert_frag:Rm,meshmatcap_vert:Im,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Fm,meshphong_frag:Nm,meshphysical_vert:Um,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:zm,points_vert:km,points_frag:Gm,shadow_vert:Vm,shadow_frag:Hm,sprite_vert:Wm,sprite_frag:Xm},ia=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:ls});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=en),new ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ir(1,10,null),this._boxMesh=new xe(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ii||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xl(i,t,e){return new ia(i,{minFilter:Pi,generateMipmaps:t,type:On,colorSpace:Er,depthBuffer:e})}function lr(i,t,e){return new Wn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:Tn,blending:ls,depthTest:!1,depthWrite:!1})}function Uu(i){return lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ou(i){return lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qm=256,Bu=256,Ym=512,$c=class{constructor(t){this._cubeMapGenerator=new gl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dl(6/r),16),qm),o=Math.min(2*a,Bu),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xl(a,!1,!1),n.texture.minFilter=en);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$m());let h=this._blurMaterial.uniforms;return h.envMap.value=v.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(v.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ii||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dl(s),Bu),Ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $m(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},xi={basic:{uniforms:xn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:xn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:xn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:xn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:xn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:xn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:xn([Pt.points,Pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:xn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:xn([Pt.common,Pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:xn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:xn([Pt.sprite,Pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:xn([Pt.common,Pt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:xn([Pt.lights,Pt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};xi.physical={uniforms:xn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var pl={r:0,b:0,g:0},Zm=new ce,sd=new ee;sd.set(-1,0,0,0,1,0,0,0,1);function Jm(i,t,e,n,s,r){let a=new Nt(0),o=s===!0?0:1,l,c,f=null,v=0,h=null,_=new WeakMap,d=null;function S(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let p=T.mapping;(p===Ii||p===$i||p===qr||p===Yr)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(R):T=t.get(T)}return T}function g(R){let T=R.background,p=_.get(R);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},_.set(R,p));let w=R.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==w){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;d===null&&(d=new $c(i)),p.renderTarget=d.fromTexture(T,w,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=w}return p.renderTarget.texture}function m(R){let T=!1,p=S(R);p===null?I(a,o):p&&p.isColor&&(I(p,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function u(R,T){let p=S(T);p&&p.isCubeTexture?(c===void 0&&(c=new xe(new ke(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:ds(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,B,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sd),c.material.toneMapped=pe.getTransfer(p.colorSpace)!==Te,(f!==p||v!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=p,v=p.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new xe(new Hn(2,2),new Wn({name:"BackgroundMaterial",uniforms:ds(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pe.getTransfer(p.colorSpace)!==Te,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||v!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=p,v=p.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function I(R,T){R.getRGB(pl,Oc(i)),e.buffers.color.setClear(pl.r,pl.g,pl.b,T,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),_=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,I(a,o)},render:m,addToRenderList:u,dispose:E}}function Km(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o($,Z,G,Q,rt){let ct=!1,j=v($,Q,G,Z);r!==j&&(r=j,c(r.object)),ct=_($,Q,G,rt),ct&&d($,Q,G,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(ct||a)&&(a=!1,E($,Z,G,Q),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return i.createVertexArray()}function c($){return i.bindVertexArray($)}function f($){return i.deleteVertexArray($)}function v($,Z,G,Q){let rt=Q.wireframe===!0,ct=n[Z.id];ct===void 0&&(ct={},n[Z.id]=ct);let j=$.isInstancedMesh===!0?$.id:0,pt=ct[j];pt===void 0&&(pt={},ct[j]=pt);let ot=pt[G.id];ot===void 0&&(ot={},pt[G.id]=ot);let it=ot[rt];return it===void 0&&(it=h(l()),ot[rt]=it),it}function h($){let Z=[],G=[],Q=[];for(let rt=0;rt<e;rt++)Z[rt]=0,G[rt]=0,Q[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:G,attributeDivisors:Q,object:$,attributes:{},index:null}}function _($,Z,G,Q){let rt=r.attributes,ct=Z.attributes,j=0,pt=G.getAttributes();for(let ot in pt)if(pt[ot].location>=0){let Tt=rt[ot],yt=ct[ot];if(yt===void 0&&(ot==="instanceMatrix"&&$.instanceMatrix&&(yt=$.instanceMatrix),ot==="instanceColor"&&$.instanceColor&&(yt=$.instanceColor)),Tt===void 0||Tt.attribute!==yt||yt&&Tt.data!==yt.data)return!0;j++}return r.attributesNum!==j||r.index!==Q}function d($,Z,G,Q){let rt={},ct=Z.attributes,j=0,pt=G.getAttributes();for(let ot in pt)if(pt[ot].location>=0){let Tt=ct[ot];Tt===void 0&&(ot==="instanceMatrix"&&$.instanceMatrix&&(Tt=$.instanceMatrix),ot==="instanceColor"&&$.instanceColor&&(Tt=$.instanceColor));let yt={};yt.attribute=Tt,Tt&&Tt.data&&(yt.data=Tt.data),rt[ot]=yt,j++}r.attributes=rt,r.attributesNum=j,r.index=Q}function S(){let $=r.newAttributes;for(let Z=0,G=$.length;Z<G;Z++)$[Z]=0}function g($){m($,0)}function m($,Z){let G=r.newAttributes,Q=r.enabledAttributes,rt=r.attributeDivisors;G[$]=1,Q[$]===0&&(i.enableVertexAttribArray($),Q[$]=1),rt[$]!==Z&&(i.vertexAttribDivisor($,Z),rt[$]=Z)}function u(){let $=r.newAttributes,Z=r.enabledAttributes;for(let G=0,Q=Z.length;G<Q;G++)Z[G]!==$[G]&&(i.disableVertexAttribArray(G),Z[G]=0)}function I($,Z,G,Q,rt,ct,j){j===!0?i.vertexAttribIPointer($,Z,G,rt,ct):i.vertexAttribPointer($,Z,G,Q,rt,ct)}function E($,Z,G,Q){S();let rt=Q.attributes,ct=G.getAttributes(),j=Z.defaultAttributeValues;for(let pt in ct){let ot=ct[pt];if(ot.location>=0){let it=rt[pt];if(it===void 0&&(pt==="instanceMatrix"&&$.instanceMatrix&&(it=$.instanceMatrix),pt==="instanceColor"&&$.instanceColor&&(it=$.instanceColor)),it!==void 0){let Tt=it.normalized,yt=it.itemSize,ne=t.get(it);if(ne===void 0)continue;let ut=ne.buffer,St=ne.type,Lt=ne.bytesPerElement,Ot=St===i.INT||St===i.UNSIGNED_INT||it.gpuType===Ro;if(it.isInterleavedBufferAttribute){let bt=it.data,Et=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,de=it.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Bt=0;Bt<ot.locationSize;Bt++)m(ot.location+Bt,bt.meshPerAttribute);$.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Bt=0;Bt<ot.locationSize;Bt++)g(ot.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Bt=0;Bt<ot.locationSize;Bt++)I(ot.location+Bt,yt/ot.locationSize,St,Tt,Et*Lt,(de+yt/ot.locationSize*Bt)*Lt,Ot)}else{if(it.isInstancedBufferAttribute){for(let bt=0;bt<ot.locationSize;bt++)m(ot.location+bt,it.meshPerAttribute);$.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let bt=0;bt<ot.locationSize;bt++)g(ot.location+bt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let bt=0;bt<ot.locationSize;bt++)I(ot.location+bt,yt/ot.locationSize,St,Tt,yt*Lt,yt/ot.locationSize*bt*Lt,Ot)}}else if(j!==void 0){let Tt=j[pt];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(ot.location,Tt);break;case 3:i.vertexAttrib3fv(ot.location,Tt);break;case 4:i.vertexAttrib4fv(ot.location,Tt);break;default:i.vertexAttrib1fv(ot.location,Tt)}}}}u()}function R(){B();for(let $ in n){let Z=n[$];for(let G in Z){let Q=Z[G];for(let rt in Q){let ct=Q[rt];for(let j in ct)f(ct[j].object),delete ct[j];delete Q[rt]}}delete n[$]}}function T($){if(n[$.id]===void 0)return;let Z=n[$.id];for(let G in Z){let Q=Z[G];for(let rt in Q){let ct=Q[rt];for(let j in ct)f(ct[j].object),delete ct[j];delete Q[rt]}}delete n[$.id]}function p($){for(let Z in n){let G=n[Z];for(let Q in G){let rt=G[Q];if(rt[$.id]===void 0)continue;let ct=rt[$.id];for(let j in ct)f(ct[j].object),delete ct[j];delete rt[$.id]}}}function w($){for(let Z in n){let G=n[Z],Q=$.isInstancedMesh===!0?$.id:0,rt=G[Q];if(rt!==void 0){for(let ct in rt){let j=rt[ct];for(let pt in j)f(j[pt].object),delete j[pt];delete rt[ct]}delete G[Q],Object.keys(G).length===0&&delete n[Z]}}}function B(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:g,disableUnusedAttributes:u}}function jm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let _=0;_<f;_++)h+=c[_];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Bn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let w=p===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==gn&&p!==ln&&!w&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(jt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:v,maxTextures:_,maxVertexTextures:d,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:u,maxVaryings:I,maxFragmentUniforms:E,maxSamples:R,samples:T}}function tg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,h){let _=v.length!==0||h||n!==0||s;return s=h,n=v.length,_},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,h){e=f(v,h,0)},this.setState=function(v,h,_){let d=v.clippingPlanes,S=v.clipIntersection,g=v.clipShadows,m=i.get(v);if(!s||d===null||d.length===0||r&&!g)r?f(null):c();else{let u=r?0:n,I=u*4,E=m.clippingState||null;l.value=E,E=f(d,h,I,_);for(let R=0;R!==I;++R)E[R]=e[R];m.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=u}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(v,h,_,d){let S=v!==null?v.length:0,g=null;if(S!==0){if(g=l.value,d!==!0||g===null){let m=_+S*4,u=h.matrixWorldInverse;o.getNormalMatrix(u),(g===null||g.length<m)&&(g=new Float32Array(m));for(let I=0,E=_;I!==S;++I,E+=4)a.copy(v[I]).applyMatrix4(u,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var zu=256,eg=3,ng=20,rd=256,ad=16,ig=3,sg=new Y,rg=new Nt,_l=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,h=l.autoClearColor,_=l.autoClearDepth,d=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(rg));let g=new ir(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=v,l.autoClearColor=h,l.autoClearDepth=_,l.autoClearStencil=d,t.background=S,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zu,dl(t))}_fromTexture(t,e){t.mapping===Ii||t.mapping===$i?this._setSize(t.image.length===0?zu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xl(t,!1,!1),n=Math.log2(t)-eg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ag(),this._integrationMaterial=og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ig)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ag(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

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
	`)}function og(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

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
	`)}function lg(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ng}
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
	`)}function cg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,_=!1){return h==null?null:_?a(h):r(h)}function r(h){if(h&&h.isTexture){let _=h.mapping;if(_===qr||_===Yr)if(t.has(h)){let d=t.get(h).texture;return o(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let S=new ia(d.height);return S.fromEquirectangularTexture(i,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let _=h.mapping,d=_===qr||_===Yr,S=_===Ii||_===$i;if(d||S){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new _l(i)),g=d?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let u=h.image;return d&&u&&u.height>0||S&&u&&l(u)?(n===null&&(n=new _l(i)),g=d?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,_){return _===qr?h.mapping=Ii:_===Yr&&(h.mapping=$i),h}function l(h){let _=0,d=6;for(let S=0;S<d;S++)h[S]!==void 0&&_++;return _===d}function c(h){let _=h.target;_.removeEventListener("dispose",c);let d=t.get(_);d!==void 0&&(t.delete(_),d.dispose())}function f(h){let _=h.target;_.removeEventListener("dispose",f);let d=e.get(_);d!==void 0&&(e.delete(_),d.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function hg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function ug(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let S=r.get(d);S&&(t.remove(S),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function f(d){let S=d.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function v(d){let S=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let u=S!==null?S.count:g.count-1,I=g.count>=65535?Js:Zs,E=new I(Math.ceil(u/3)*6,1),R=E.array;if(S!==null){let p=S.array;m=S.version;for(let w=0,B=0;w<u;w+=3){let L=p[w+0],$=p[w+1],Z=p[w+2];R[B++]=L,R[B++]=$,R[B++]=$,R[B++]=Z,R[B++]=Z,R[B++]=L}}else{m=g.version;for(let p=0,w=0;p<u;p+=3){let B=p+0,L=p+1,$=p+2;R[w++]=B,R[w++]=L,R[w++]=L,R[w++]=$,R[w++]=$,R[w++]=B}}E.version=m;let T=r.get(d);T&&t.remove(T),r.set(d,E)}function h(d){let S=r.get(d);if(S){let g=d.index;g!==null&&S.version<g.version&&v(d)}else v(d);return r.get(d)}function _(){for(let d in s){let S=s[d].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:h,dispose:_}}function dg(i,t,e){let n;function s(v){n=v}let r,a;function o(v){r=v.type,a=v.bytesPerElement}function l(v,h){i.drawElements(n,h,r,v*a),e.update(h,n,1)}function c(v,h,_){_!==0&&(i.drawElementsInstanced(n,h,r,v*a,_),e.update(h,n,_))}function f(v,h,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,v,0,_);let S=0;for(let g=0;g<_;g++)S+=h[g];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function fg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pg(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==v){let B=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let _=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],I=0;_===!0&&(I=1),d===!0&&(I=2),S===!0&&(I=3);let E=o.attributes.position.count*I,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let T=new Float32Array(E*R*4*v),p=new ss(T,E,R,v);p.type=ln,p.needsUpdate=!0;let w=I*4;for(let L=0;L<v;L++){let $=g[L],Z=m[L],G=u[L],Q=E*R*4*L;for(let rt=0;rt<$.count;rt++){let ct=rt*w;_===!0&&(s.fromBufferAttribute($,rt),T[Q+ct+0]=s.x,T[Q+ct+1]=s.y,T[Q+ct+2]=s.z,T[Q+ct+3]=0),d===!0&&(s.fromBufferAttribute(Z,rt),T[Q+ct+4]=s.x,T[Q+ct+5]=s.y,T[Q+ct+6]=s.z,T[Q+ct+7]=0),S===!0&&(s.fromBufferAttribute(G,rt),T[Q+ct+8]=s.x,T[Q+ct+9]=s.y,T[Q+ct+10]=s.z,T[Q+ct+11]=G.itemSize===4?s.w:1)}}h={count:v,texture:p,size:new Wt(E,R)},n.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let S=0;S<c.length;S++)_+=c[S];let d=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function mg(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,v=c.geometry,h=t.get(c,v);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let _=c.skeleton;r.get(_)!==f&&(_.update(),r.set(_,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var gg={[xc]:"LINEAR_TONE_MAPPING",[_c]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function xg(i,t,e,n,s,r){let a=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Nn;f.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let v=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new xe(f,v),_=new os(-1,1,1,-1,0,1),d=null,S=null,g=!1,m,u=null,I=[],E=!1,R=performance.now();this.setSize=function(T,p){a.setSize(T,p),o!==null&&o.setSize(T,p),l!==null&&l.setSize(T,p);for(let w=0;w<I.length;w++){let B=I[w];B.setSize&&B.setSize(T,p)}},this.setEffects=function(T){I=T,E=I.length>0&&I[0].isRenderPass===!0;let p=a.width,w=a.height;I.length>0&&o===null&&(o=new bn(p,w,{type:On,depthBuffer:!1,stencilBuffer:!1}),l=new bn(p,w,{type:On,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&I.some(L=>L.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new ti(p,w),r===!0&&(c.format=mi,c.type=hs)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let L=0;L<I.length;L++){let $=I[L];$.setSize&&$.setSize(p,w),B&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(c)}},this.begin=function(T,p){if(g||T.toneMapping===qn&&I.length===0)return!1;if(u=p,p!==null){let w=p.width,B=p.height;(a.width!==w||a.height!==B)&&this.setSize(w,B)}return E===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=qn,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=m,g=!0;let p=performance.now(),w=(p-R)/1e3;R=p;let B=a,L=o;for(let $=0;$<I.length;$++){let Z=I[$];Z.enabled!==!1&&(Z.render(T,L,B,w),Z.needsSwap!==!1&&(B=L,L=L===o?l:o))}if(d!==T.outputColorSpace||S!==T.toneMapping){d=T.outputColorSpace,S=T.toneMapping,v.defines={},pe.getTransfer(d)===Te&&(v.defines.SRGB_TRANSFER="");let $=gg[S];$&&(v.defines[$]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(u),T.render(h,_),u=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),v.dispose()}}var od=new pn,ld=new ti(1,1),cd=new Nr(1),hd=new ss,ud=new lo,dd=new Fr,ku=[],Gu=[],Vu=new Float32Array(16),Hu=new Float32Array(9),Wu=new Float32Array(4);function cr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yl(i,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),Qe(e,n)}}function bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),Qe(e,n)}}function wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Vu.set(n),i.uniformMatrix4fv(this.addr,!1,Vu),Qe(e,n)}}function Tg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Ml(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function Dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ml(ld):r=od,e.setTexture2D(t||r,s)}function Fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function Ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ml(cd):r=dd,e.setTextureCube(t||r,s)}function Ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hd,s)}function Og(i){switch(i){case 5126:return _g;case 35664:return vg;case 35665:return yg;case 35666:return Mg;case 35674:return Sg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Tg;case 35667:case 35671:return Ag;case 35668:case 35672:return Eg;case 35669:case 35673:return Cg;case 5125:return Rg;case 36294:return Ig;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Ug}}function Bg(i,t){i.uniform1fv(this.addr,t)}function zg(i,t){let e=cr(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){let e=cr(t,this.size,3);i.uniform3fv(this.addr,e)}function Gg(i,t){let e=cr(t,this.size,4);i.uniform4fv(this.addr,e)}function Vg(i,t){let e=cr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hg(i,t){let e=cr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wg(i,t){let e=cr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xg(i,t){i.uniform1iv(this.addr,t)}function qg(i,t){i.uniform2iv(this.addr,t)}function Yg(i,t){i.uniform3iv(this.addr,t)}function $g(i,t){i.uniform4iv(this.addr,t)}function Zg(i,t){i.uniform1uiv(this.addr,t)}function Jg(i,t){i.uniform2uiv(this.addr,t)}function Kg(i,t){i.uniform3uiv(this.addr,t)}function jg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ml(ld):a=od;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function t0(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ud,r[a])}function e0(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ml(cd):a=dd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function n0(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hd,r[a])}function i0(i){switch(i){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Gg;case 35674:return Vg;case 35675:return Hg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return $g;case 5125:return Zg;case 36294:return Jg;case 36295:return Kg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return n0}}var Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i0(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Xu(i,t){i.seq.push(t),i.map[t.id]=t}function s0(i,t,e){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xu(e,c===void 0?new Zc(o,i,t):new Jc(o,i,t));break}else{let v=e.map[o];v===void 0&&(v=new Kc(o),Xu(e,v)),e=v}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);s0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var r0=37297,a0=0;function o0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yu=new ee;function l0(i){pe._getMatrix(Yu,pe.workingColorSpace,i);let t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $u(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o0(i.getShaderSource(t),o)}else return r}function c0(i,t){let e=l0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h0={[xc]:"Linear",[_c]:"Reinhard",[vc]:"Cineon",[yc]:"ACESFilmic",[Sc]:"AgX",[bc]:"Neutral",[Mc]:"Custom"};function u0(i,t){let e=h0[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new Y;function d0(){pe.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function p0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function na(i){return i!==""}function Zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(g0,x0)}function x0(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jc(e)}var _0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(_0,v0)}function v0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var y0={[Xr]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function M0(i){return y0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S0={[$i]:"ENVMAP_MODE_REFRACTION"};function b0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":S0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w0={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};function T0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w0[i.combine]||"ENVMAP_BLENDING_NONE"}function A0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=M0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=b0(e),v=T0(e),h=f0(e),_=p0(r),d=s.createProgram(),S,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(na).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(na).join(`
`),g.length>0&&(g+=`
`)):(S=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),g=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?oe.tonemapping_pars_fragment:"",e.toneMapping!==qn?u0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,c0("linearToOutputTexel",e.outputColorSpace),d0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(na).join(`
`)),a=jc(a),a=Zu(a,e),a=Ju(a,e),o=jc(o),o=Zu(o,e),o=Ju(o,e),a=Ku(a),o=Ku(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let u=m+S+a,I=m+g+o,E=qu(s,s.VERTEX_SHADER,u),R=qu(s,s.FRAGMENT_SHADER,I);s.attachShader(d,E),s.attachShader(d,R),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(L){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(d)||"",Z=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(R)||"",Q=$.trim(),rt=Z.trim(),ct=G.trim(),j=!0,pt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,E,R);else{let ot=$u(s,E,"vertex"),it=$u(s,R,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Q+`
`+ot+`
`+it)}else Q!==""?jt("WebGLProgram: Program Info Log:",Q):(rt===""||ct==="")&&(pt=!1);pt&&(L.diagnostics={runnable:j,programLog:Q,vertexShader:{log:rt,prefix:S},fragmentShader:{log:ct,prefix:g}})}s.deleteShader(E),s.deleteShader(R),p=new or(s,d),w=m0(s,d)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(d,r0)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=E,this.fragmentShader=R,this}var E0=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new th(t),e.set(t,n)),n}},th=class{constructor(t){this.id=E0++,this.code=t,this.usedTimes=0}};function C0(i){return i===Zi||i===jr||i===Qr}function R0(i,t,e,n,s,r){let a=new qs,o=new Qc,l=new Set,c=[],f=new Map,v=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(p){return l.add(p),p===0?"uv":`uv${p}`}function d(p,w,B,L,$,Z){let G=L.fog,Q=$.geometry,rt=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?L.environment:null,ct=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,j=t.get(p.envMap||rt,ct),pt=h[p.type],ot=n.precision;p.precision!==null&&(ot=n.getMaxPrecision(p.precision),ot!==p.precision&&jt("WebGLProgram.getParameters:",p.precision,"not supported, using",ot,"instead."));let it=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Tt=it!==void 0?it.length:0,yt=0;Q.morphAttributes.position!==void 0&&(yt=1),Q.morphAttributes.normal!==void 0&&(yt=2),Q.morphAttributes.color!==void 0&&(yt=3);let ne,ut,St,Lt;if(pt){let wt=xi[pt];ne=wt.vertexShader,ut=wt.fragmentShader}else{ne=p.vertexShader,ut=p.fragmentShader;let wt=o.getVertexShaderStage(p),ae=o.getFragmentShaderStage(p);o.update(p,wt,ae),St=wt.id,Lt=ae.id}let Ot=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Et=$.isInstancedMesh===!0,de=$.isBatchedMesh===!0,Bt=!!p.map,Qt=!!p.matcap,Me=!!j,Yt=Me&&j.isPMREMTexture===!0,Re=!!p.aoMap,ie=!!p.lightMap,ue=!!p.bumpMap&&p.wireframe===!1,Ee=!!p.normalMap,cn=!!p.displacementMap,Fe=!!p.emissiveMap,Ie=!!p.metalnessMap,Ne=!!p.roughnessMap,Kt=p.anisotropy>0,H=p.clearcoat>0,Ue=p.diffuseRoughness>0,_e=p.dispersion>0,N=p.retroreflectivity>0,C=p.iridescence>0,k=p.sheen>0,O=p.transmission>0,J=Kt&&!!p.anisotropyMap,y=H&&!!p.clearcoatMap,x=H&&!!p.clearcoatNormalMap,A=H&&!!p.clearcoatRoughnessMap,U=Ue&&!!p.diffuseRoughnessMap,z=C&&!!p.iridescenceMap,W=C&&!!p.iridescenceThicknessMap,lt=k&&!!p.sheenColorMap,X=k&&!!p.sheenRoughnessMap,K=!!p.specularMap,dt=!!p.specularColorMap,gt=!!p.specularIntensityMap,D=O&&!!p.transmissionMap,at=O&&!!p.thicknessMap,ht=!!p.gradientMap,vt=!!p.alphaMap,Ct=p.alphaTest>0,Rt=!!p.alphaHash,$t=!!p.extensions,xt=qn;p.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(xt=i.toneMapping);let re=Yt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Gt={shaderID:pt,shaderType:p.type,shaderName:p.name,vertexShader:ne,fragmentShader:ut,defines:p.defines,customVertexShaderID:St,customFragmentShaderID:Lt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:ot,batching:de,batchingColor:de&&$._colorsTexture!==null,instancing:Et,instancingColor:Et&&$.instanceColor!==null,instancingMorph:Et&&$.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Bt,matcap:Qt,envMap:Me,envMapMode:Me&&j.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?re.length-1:null,envMapSize:Yt?re[0].width:null,aoMap:Re,lightMap:ie,bumpMap:ue,normalMap:Ee,displacementMap:cn,emissiveMap:Fe,normalMapObjectSpace:Ee&&p.normalMapType===_u,normalMapTangentSpace:Ee&&p.normalMapType===ta,packedNormalMap:Ee&&p.normalMapType===ta&&C0(p.normalMap.format),metalnessMap:Ie,roughnessMap:Ne,anisotropy:Kt,anisotropyMap:J,clearcoat:H,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:A,diffuseRoughness:Ue,diffuseRoughnessMap:U,dispersion:_e,retroreflection:N,iridescence:C,iridescenceMap:z,iridescenceThicknessMap:W,sheen:k,sheenColorMap:lt,sheenRoughnessMap:X,specularMap:K,specularColorMap:dt,specularIntensityMap:gt,transmission:O,transmissionMap:D,thicknessMap:at,gradientMap:ht,opaque:p.transparent===!1&&p.blending===rr&&p.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ct,alphaHash:Rt,combine:p.combine,mapUv:Bt&&_(p.map.channel),aoMapUv:Re&&_(p.aoMap.channel),lightMapUv:ie&&_(p.lightMap.channel),bumpMapUv:ue&&_(p.bumpMap.channel),normalMapUv:Ee&&_(p.normalMap.channel),displacementMapUv:cn&&_(p.displacementMap.channel),emissiveMapUv:Fe&&_(p.emissiveMap.channel),metalnessMapUv:Ie&&_(p.metalnessMap.channel),roughnessMapUv:Ne&&_(p.roughnessMap.channel),anisotropyMapUv:J&&_(p.anisotropyMap.channel),clearcoatMapUv:y&&_(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&_(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&_(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U&&_(p.diffuseRoughnessMap.channel),iridescenceMapUv:z&&_(p.iridescenceMap.channel),iridescenceThicknessMapUv:W&&_(p.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&_(p.sheenColorMap.channel),sheenRoughnessMapUv:X&&_(p.sheenRoughnessMap.channel),specularMapUv:K&&_(p.specularMap.channel),specularColorMapUv:dt&&_(p.specularColorMap.channel),specularIntensityMapUv:gt&&_(p.specularIntensityMap.channel),transmissionMapUv:D&&_(p.transmissionMap.channel),thicknessMapUv:at&&_(p.thicknessMap.channel),alphaMapUv:vt&&_(p.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ee||Kt),vertexNormals:!!Q.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!Q.attributes.uv&&(Bt||vt),fog:!!G,useFog:p.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||Q.attributes.normal===void 0&&Ee===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:bt,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:yt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Bt&&p.map.isVideoTexture===!0&&pe.getTransfer(p.map.colorSpace)===Te,decodeVideoTextureEmissive:Fe&&p.emissiveMap.isVideoTexture===!0&&pe.getTransfer(p.emissiveMap.colorSpace)===Te,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Xn,flipSided:p.side===Tn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:$t&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&p.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function S(p){let w=[];if(p.shaderID?w.push(p.shaderID):(w.push(p.customVertexShaderID),w.push(p.customFragmentShaderID)),p.defines!==void 0)for(let B in p.defines)w.push(B),w.push(p.defines[B]);return p.isRawShaderMaterial===!1&&(g(w,p),m(w,p)),w.push(p.customProgramCacheKey),w.join()}function g(p,w){p.push(w.precision),p.push(w.outputColorSpace),p.push(w.envMapMode),p.push(w.envMapPMREM),p.push(w.envMapMaxLod),p.push(w.envMapSize),p.push(w.mapUv),p.push(w.alphaMapUv),p.push(w.lightMapUv),p.push(w.aoMapUv),p.push(w.bumpMapUv),p.push(w.normalMapUv),p.push(w.displacementMapUv),p.push(w.emissiveMapUv),p.push(w.metalnessMapUv),p.push(w.roughnessMapUv),p.push(w.anisotropyMapUv),p.push(w.clearcoatMapUv),p.push(w.clearcoatNormalMapUv),p.push(w.clearcoatRoughnessMapUv),p.push(w.diffuseRoughnessMapUv),p.push(w.iridescenceMapUv),p.push(w.iridescenceThicknessMapUv),p.push(w.sheenColorMapUv),p.push(w.sheenRoughnessMapUv),p.push(w.specularMapUv),p.push(w.specularColorMapUv),p.push(w.specularIntensityMapUv),p.push(w.transmissionMapUv),p.push(w.thicknessMapUv),p.push(w.combine),p.push(w.fogExp2),p.push(w.sizeAttenuation),p.push(w.morphTargetsCount),p.push(w.numSunLights),p.push(w.numDirLights),p.push(w.numPointLights),p.push(w.numSpotLights),p.push(w.numSpotLightMaps),p.push(w.numHemiLights),p.push(w.numRectAreaLights),p.push(w.numSunLightShadows),p.push(w.numDirLightShadows),p.push(w.numPointLightShadows),p.push(w.numSpotLightShadows),p.push(w.numSpotLightShadowsWithMaps),p.push(w.numLightProbeGrids),p.push(w.shadowMapType),p.push(w.toneMapping),p.push(w.numClippingPlanes),p.push(w.numClipIntersection),p.push(w.depthPacking)}function m(p,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function u(p){let w=h[p.type],B;if(w){let L=xi[w];B=Du.clone(L.uniforms)}else B=p.uniforms;return B}function I(p,w){let B=f.get(w);return B!==void 0?++B.usedTimes:(B=new A0(i,w,p,s),c.push(B),f.set(w,B)),B}function E(p){if(--p.usedTimes===0){let w=c.indexOf(p);c[w]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function R(p){o.remove(p)}function T(){o.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:u,acquireProgram:I,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:T}}function I0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function P0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let _=0;return h.isInstancedMesh&&(_+=2),h.isSkinnedMesh&&(_+=1),_}function o(h,_,d,S,g,m){let u=i[t];return u===void 0?(u={id:h.id,object:h,geometry:_,material:d,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:g,group:m},i[t]=u):(u.id=h.id,u.object=h,u.geometry=_,u.material=d,u.materialVariant=a(h),u.groupOrder=S,u.renderOrder=h.renderOrder,u.z=g,u.group=m),t++,u}function l(h,_,d,S,g,m,u){u.reversedDepth===!0&&(g=-g);let I=o(h,_,d,S,g,m);d.transmission>0?n.push(I):d.transparent===!0?s.push(I):e.push(I)}function c(h,_,d,S,g,m){let u=o(h,_,d,S,g,m);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function f(h,_){e.length>1&&e.sort(h||P0),n.length>1&&n.sort(_||Qu),s.length>1&&s.sort(_||Qu)}function v(){for(let h=t,_=i.length;h<_;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:v,sort:f}}function L0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new td,i.set(n,[a])):s>=r.length?(a=new td,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function D0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Nt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function F0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var N0=0;function U0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O0(i){let t=new D0,e=F0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ce,a=new ce;function o(c){let f=0,v=0,h=0,_=0,d=0,S=0,g=0,m=0,u=0,I=0,E=0,R=0,T=0,p=0,w=0,B=0;c.sort(U0);for(let $=0,Z=c.length;$<Z;$++){let G=c[$],Q=G.color,rt=G.intensity,ct=G.distance,j=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Zi?j=G.shadow.map.texture:j=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)f+=Q.r*rt,v+=Q.g*rt,h+=Q.b*rt;else if(G.isSunLight){let pt=t.get(G);if(pt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let ot=G.shadow,it=e.get(G);it.shadowIntensity=ot.intensity,it.shadowBias=ot.bias,it.shadowNormalBias=ot.normalBias,it.shadowRadius=ot.radius,it.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[d]=it,n.sunShadowMap[d]=j;let Tt=ot.getViewportCount();for(let yt=0;yt<Tt;yt++)n.sunShadowMatrix[S+yt]=ot.getMatrix(yt),n.sunShadowCascade[S+yt]=ot._cascadeData[yt];S+=Tt,d++}n.sun[_]=pt,_++}else if(G.isDirectionalLight){let pt=t.get(G);if(pt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let ot=G.shadow,it=e.get(G);it.shadowIntensity=ot.intensity,it.shadowBias=ot.bias,it.shadowNormalBias=ot.normalBias,it.shadowRadius=ot.radius,it.shadowMapSize=ot.mapSize,n.directionalShadow[g]=it,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=G.shadow.matrix,R++}n.directional[g]=pt,g++}else if(G.isSpotLight){let pt=t.get(G);pt.position.setFromMatrixPosition(G.matrixWorld),pt.color.copy(Q).multiplyScalar(rt),pt.distance=ct,pt.coneCos=Math.cos(G.angle),pt.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),pt.decay=G.decay,n.spot[u]=pt;let ot=G.shadow;if(G.map&&(n.spotLightMap[w]=G.map,w++,ot.updateMatrices(G),G.castShadow&&B++),n.spotLightMatrix[u]=ot.matrix,G.castShadow){let it=e.get(G);it.shadowIntensity=ot.intensity,it.shadowBias=ot.bias,it.shadowNormalBias=ot.normalBias,it.shadowRadius=ot.radius,it.shadowMapSize=ot.mapSize,n.spotShadow[u]=it,n.spotShadowMap[u]=j,p++}u++}else if(G.isRectAreaLight){let pt=t.get(G);pt.color.copy(Q).multiplyScalar(rt),pt.halfWidth.set(G.width*.5,0,0),pt.halfHeight.set(0,G.height*.5,0),n.rectArea[I]=pt,I++}else if(G.isPointLight){let pt=t.get(G);if(pt.color.copy(G.color).multiplyScalar(G.intensity),pt.distance=G.distance,pt.decay=G.decay,G.castShadow){let ot=G.shadow,it=e.get(G);it.shadowIntensity=ot.intensity,it.shadowBias=ot.bias,it.shadowNormalBias=ot.normalBias,it.shadowRadius=ot.radius,it.shadowMapSize=ot.mapSize,it.shadowCameraNear=ot.camera.near,it.shadowCameraFar=ot.camera.far,n.pointShadow[m]=it,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=G.shadow.matrix,T++}n.point[m]=pt,m++}else if(G.isHemisphereLight){let pt=t.get(G);pt.skyColor.copy(G.color).multiplyScalar(rt),pt.groundColor.copy(G.groundColor).multiplyScalar(rt),n.hemi[E]=pt,E++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=v,n.ambient[2]=h;let L=n.hash;(L.sunLength!==_||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==u||L.rectAreaLength!==I||L.hemiLength!==E||L.numSunShadows!==d||L.numDirectionalShadows!==R||L.numPointShadows!==T||L.numSpotShadows!==p||L.numSpotMaps!==w)&&(n.sun.length=_,n.directional.length=g,n.spot.length=u,n.rectArea.length=I,n.point.length=m,n.hemi.length=E,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+w-B,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=B,L.sunLength=_,L.directionalLength=g,L.pointLength=m,L.spotLength=u,L.rectAreaLength=I,L.hemiLength=E,L.numSunShadows=d,L.numDirectionalShadows=R,L.numPointShadows=T,L.numSpotShadows=p,L.numSpotMaps=w,n.version=N0++)}function l(c,f){let v=0,h=0,_=0,d=0,S=0,g=0,m=f.matrixWorldInverse;for(let u=0,I=c.length;u<I;u++){let E=c[u];if(E.isSunLight){let R=n.sun[v];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(m),v++}else if(E.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),h++}else if(E.isSpotLight){let R=n.spot[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(E.isRectAreaLight){let R=n.rectArea[S];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let R=n.point[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(m),_++}else if(E.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ed(i){let t=new O0(i),e=[],n=[],s=[];function r(v){f.camera=v,e.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):e.push(v)}function o(v){n.push(v)}function l(){t.setup(e),s.sort((v,h)=>v.priority-h.priority||v.id-h.id)}function c(v){t.setupView(e,v)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ed(i),t.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k0=`uniform sampler2D shadow_pass;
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
}`,G0=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],V0=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],nd=new ce,ea=new Y,Yc=new Y;function H0(i,t,e){let n=new Hi,s=new Wt,r=new Wt,a=new Pe,o=new fo,l=new po,c={},f=e.maxTextureSize,v={[Yi]:Tn,[Tn]:Yi,[Xn]:Xn},h=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:z0,fragmentShader:k0}),_=h.clone();_.defines.HORIZONTAL_PASS=1;let d=new Nn;d.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new xe(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let m=this.type;this.render=function(T,p,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Zh&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let B=i.getRenderTarget(),L=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(ls),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let G=m!==this.type;G&&p.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(rt=>rt.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,rt=T.length;Q<rt;Q++){let ct=T[Q],j=ct.shadow;if(j===void 0){jt("WebGLShadowMap:",ct,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let pt=j.getFrameExtents();s.multiply(pt),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/pt.x),s.x=r.x*pt.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/pt.y),s.y=r.y*pt.y,j.mapSize.y=r.y));let ot=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ot,j.map===null||G===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===sr){if(ct.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new bn(s.x,s.y,{format:Zi,type:On,minFilter:en,magFilter:en,generateMipmaps:!1}),j.map.texture.name=ct.name+".shadowMap",j.map.depthTexture=new ti(s.x,s.y,ln),j.map.depthTexture.name=ct.name+".shadowMapDepth",j.map.depthTexture.format=ci,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=ye,j.map.depthTexture.magFilter=ye}else ct.isPointLight?(j.map=new ia(s.x),j.map.depthTexture=new Nr(s.x,ei)):(j.map=new bn(s.x,s.y),j.map.depthTexture=new ti(s.x,s.y,ei)),j.map.depthTexture.name=ct.name+".shadowMap",j.map.depthTexture.format=ci,this.type===Xr?(j.map.depthTexture.compareFunction=ot?Dc:Lc,j.map.depthTexture.minFilter=en,j.map.depthTexture.magFilter=en):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=ye,j.map.depthTexture.magFilter=ye);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let it=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();ct.isPointLight!==!0&&j.updateMatrices(ct,w);let Tt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:w.layers;for(let yt=0;yt<it;yt++){let ne=j.getCamera(yt);if(ct.isPointLight){let ut=j.camera,St=j.matrix,Lt=ct.distance||ut.far;Lt!==ut.far&&(ut.far=Lt,ut.updateProjectionMatrix()),ea.setFromMatrixPosition(ct.matrixWorld),ut.position.copy(ea),Yc.copy(ut.position),Yc.add(G0[yt]),ut.up.copy(V0[yt]),ut.lookAt(Yc),ut.updateMatrixWorld(),St.makeTranslation(-ea.x,-ea.y,-ea.z),nd.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),j._frustum.setFromProjectionMatrix(nd,ut.coordinateSystem,ut.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(j.map),i.clear());let ut=j.getViewport(yt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),Z.viewport(a)}n=j.getFrustum(yt),E(p,w,ne,ct,Tt,this.type)}j.isPointLightShadow!==!0&&this.type===sr&&u(j,w),j.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(B,L,$)};function u(T,p){let w=t.update(S);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,_.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0),T.mapPass===null?T.mapPass=new bn(s.x,s.y,{format:Zi,type:On}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,w,h,S,null),_.uniforms.shadow_pass.value=T.mapPass.texture,_.uniforms.resolution.value.set(T.map.width,T.map.height),_.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,w,_,S,null)}function I(T,p,w,B){let L=null,$=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if($!==void 0)L=$;else if(L=w.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let Z=L.uuid,G=p.uuid,Q=c[Z];Q===void 0&&(Q={},c[Z]=Q);let rt=Q[G];rt===void 0&&(rt=L.clone(),Q[G]=rt,p.addEventListener("dispose",R)),L=rt}if(L.visible=p.visible,L.wireframe=p.wireframe,B===sr?L.side=p.shadowSide!==null?p.shadowSide:p.side:L.side=p.shadowSide!==null?p.shadowSide:v[p.side],L.alphaMap=p.alphaMap,L.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,L.map=p.map,L.clipShadows=p.clipShadows,L.clippingPlanes=p.clippingPlanes,L.clipIntersection=p.clipIntersection,L.displacementMap=p.displacementMap,L.displacementScale=p.displacementScale,L.displacementBias=p.displacementBias,L.wireframeLinewidth=p.wireframeLinewidth,L.linewidth=p.linewidth,w.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let Z=i.properties.get(L);Z.light=w}return L}function E(T,p,w,B,L,$){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&$===sr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let Q=t.update(T),rt=T.material;if(Array.isArray(rt)){let ct=Q.groups;for(let j=0,pt=ct.length;j<pt;j++){let ot=ct[j],it=rt[ot.materialIndex];if(it&&it.visible){let Tt=I(T,it,B,$);T.onBeforeShadow(i,T,p,w,Q,Tt,ot),i.renderBufferDirect(w,null,Q,Tt,T,ot),T.onAfterShadow(i,T,p,w,Q,Tt,ot)}}}else if(rt.visible){let ct=I(T,rt,B,$);T.onBeforeShadow(i,T,p,w,Q,ct,null),i.renderBufferDirect(w,null,Q,ct,T,null),T.onAfterShadow(i,T,p,w,Q,ct,null)}}let G=T.children;for(let Q=0,rt=G.length;Q<rt;Q++)E(G[Q],p,w,B,L,$)}function R(T){T.target.removeEventListener("dispose",R);for(let w in c){let B=c[w],L=T.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function W0(i,t){function e(){let D=!1,at=new Pe,ht=null,vt=new Pe(0,0,0,0);return{setMask:function(Ct){ht!==Ct&&!D&&(i.colorMask(Ct,Ct,Ct,Ct),ht=Ct)},setLocked:function(Ct){D=Ct},setClear:function(Ct,Rt,$t,xt,re){re===!0&&(Ct*=xt,Rt*=xt,$t*=xt),at.set(Ct,Rt,$t,xt),vt.equals(at)===!1&&(i.clearColor(Ct,Rt,$t,xt),vt.copy(at))},reset:function(){D=!1,ht=null,vt.set(-1,0,0,0)}}}function n(){let D=!1,at=!1,ht=null,vt=null,Ct=null;return{setReversed:function(Rt){if(at!==Rt){let $t=t.get("EXT_clip_control");Rt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),at=Rt;let xt=Ct;Ct=null,this.setClear(xt)}},getReversed:function(){return at},setTest:function(Rt){Rt?bt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(Rt){ht!==Rt&&!D&&(i.depthMask(Rt),ht=Rt)},setFunc:function(Rt){if(at&&(Rt=Cu[Rt]),vt!==Rt){switch(Rt){case Ja:i.depthFunc(i.NEVER);break;case Ka:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case eo:i.depthFunc(i.GREATER);break;case no:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Rt}},setLocked:function(Rt){D=Rt},setClear:function(Rt){Ct!==Rt&&(Ct=Rt,at&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){D=!1,ht=null,vt=null,Ct=null,at=!1}}}function s(){let D=!1,at=null,ht=null,vt=null,Ct=null,Rt=null,$t=null,xt=null,re=null;return{setTest:function(Gt){D||(Gt?bt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(Gt){at!==Gt&&!D&&(i.stencilMask(Gt),at=Gt)},setFunc:function(Gt,wt,ae){(ht!==Gt||vt!==wt||Ct!==ae)&&(i.stencilFunc(Gt,wt,ae),ht=Gt,vt=wt,Ct=ae)},setOp:function(Gt,wt,ae){(Rt!==Gt||$t!==wt||xt!==ae)&&(i.stencilOp(Gt,wt,ae),Rt=Gt,$t=wt,xt=ae)},setLocked:function(Gt){D=Gt},setClear:function(Gt){re!==Gt&&(i.clearStencil(Gt),re=Gt)},reset:function(){D=!1,at=null,ht=null,vt=null,Ct=null,Rt=null,$t=null,xt=null,re=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},v={},h={},_=new WeakMap,d=[],S=null,g=!1,m=null,u=null,I=null,E=null,R=null,T=null,p=null,w=new Nt(0,0,0),B=0,L=!1,$=null,Z=null,G=null,Q=null,rt=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,pt=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),j=pt>=1):ot.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),j=pt>=2);let it=null,Tt={},yt=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ut=new Pe().fromArray(yt),St=new Pe().fromArray(ne);function Lt(D,at,ht,vt){let Ct=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(D,Rt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<ht;$t++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(at+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Rt}let Ot={};Ot[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(ks),Ee(!1),cn(hc),bt(i.CULL_FACE),ie(ls);function bt(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Et(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function de(D,at){return D===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===at&&h[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),h[i.DRAW_FRAMEBUFFER]=at,h[i.READ_FRAMEBUFFER]=at,!0):h[D]===at?!1:(i.bindFramebuffer(D,at),h[D]=at,!0)}function Bt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),h[D]||null}function Qt(D,at){let ht=d,vt=!1;if(D){ht=_.get(at),ht===void 0&&(ht=[],_.set(at,ht));let Ct=D.textures;if(ht.length!==Ct.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,$t=Ct.length;Rt<$t;Rt++)ht[Rt]=i.COLOR_ATTACHMENT0+Rt;ht.length=Ct.length,vt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ht)}function Me(D){return S!==D?(i.useProgram(D),S=D,!0):!1}let Yt={[cs]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[jh]:i.FUNC_REVERSE_SUBTRACT};Yt[Qh]=i.MIN,Yt[tu]=i.MAX;let Re={[eu]:i.ZERO,[nu]:i.ONE,[iu]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[cu]:i.SRC_ALPHA_SATURATE,[ou]:i.DST_COLOR,[ru]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[gc]:i.ONE_MINUS_SRC_ALPHA,[lu]:i.ONE_MINUS_DST_COLOR,[au]:i.ONE_MINUS_DST_ALPHA,[hu]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[du]:i.CONSTANT_ALPHA,[fu]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(D,at,ht,vt,Ct,Rt,$t,xt,re,Gt){if(D===ls){g===!0&&(Et(i.BLEND),g=!1);return}if(g===!1&&(bt(i.BLEND),g=!0),D!==Jh){if(D!==m||Gt!==L){if((u!==cs||R!==cs)&&(i.blendEquation(i.FUNC_ADD),u=cs,R=cs),Gt)switch(D){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fc:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}I=null,E=null,T=null,p=null,w.set(0,0,0),B=0,m=D,L=Gt}return}Ct=Ct||at,Rt=Rt||ht,$t=$t||vt,(at!==u||Ct!==R)&&(i.blendEquationSeparate(Yt[at],Yt[Ct]),u=at,R=Ct),(ht!==I||vt!==E||Rt!==T||$t!==p)&&(i.blendFuncSeparate(Re[ht],Re[vt],Re[Rt],Re[$t]),I=ht,E=vt,T=Rt,p=$t),(xt.equals(w)===!1||re!==B)&&(i.blendColor(xt.r,xt.g,xt.b,re),w.copy(xt),B=re),m=D,L=!1}function ue(D,at){D.side===Xn?Et(i.CULL_FACE):bt(i.CULL_FACE);let ht=D.side===Tn;at&&(ht=!ht),Ee(ht),D.blending===rr&&D.transparent===!1?ie(ls):ie(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let vt=D.stencilWrite;o.setTest(vt),vt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(D){$!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),$=D)}function cn(D){D!==Yh?(bt(i.CULL_FACE),D!==Z&&(D===hc?i.cullFace(i.BACK):D===$h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),Z=D}function Fe(D){D!==G&&(j&&i.lineWidth(D),G=D)}function Ie(D,at,ht){D?(bt(i.POLYGON_OFFSET_FILL),(Q!==at||rt!==ht)&&(Q=at,rt=ht,a.getReversed()&&(at=-at,ht=-ht),i.polygonOffset(at,ht))):Et(i.POLYGON_OFFSET_FILL)}function Ne(D){D?bt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function Kt(D){D===void 0&&(D=i.TEXTURE0+ct-1),it!==D&&(i.activeTexture(D),it=D)}function H(D,at,ht){ht===void 0&&(it===null?ht=i.TEXTURE0+ct-1:ht=it);let vt=Tt[ht];vt===void 0&&(vt={type:void 0,texture:void 0},Tt[ht]=vt),(vt.type!==D||vt.texture!==at)&&(it!==ht&&(i.activeTexture(ht),it=ht),i.bindTexture(D,at||Ot[D]),vt.type=D,vt.texture=at)}function Ue(){let D=Tt[it];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function C(){try{i.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function k(){try{i.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function O(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function J(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function y(){try{i.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function x(){try{i.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function A(){try{i.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function U(){try{i.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function z(D){return v[D]!==void 0?v[D]:i.getParameter(D)}function W(D,at){v[D]!==at&&(i.pixelStorei(D,at),v[D]=at)}function lt(D){ut.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ut.copy(D))}function X(D){St.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),St.copy(D))}function K(D,at){let ht=c.get(at);ht===void 0&&(ht=new WeakMap,c.set(at,ht));let vt=ht.get(D);vt===void 0&&(vt=i.getUniformBlockIndex(at,D.name),i.uniformBlockBinding(at,vt,vt),ht.set(D,vt))}function dt(D,at,ht){let Ct=c.get(at).get(D);l[Ct]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ht),l[Ct]=ht)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},v={},it=null,Tt={},h={},l={},_=new WeakMap,d=[],S=null,g=!1,m=null,u=null,I=null,E=null,R=null,T=null,p=null,w=new Nt(0,0,0),B=0,L=!1,$=null,Z=null,G=null,Q=null,rt=null,ut.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Et,bindFramebuffer:de,getBoundFramebuffer:Bt,drawBuffers:Qt,useProgram:Me,setBlending:ie,setMaterial:ue,setFlipSided:Ee,setCullFace:cn,setLineWidth:Fe,setPolygonOffset:Ie,setScissorTest:Ne,activeTexture:Kt,bindTexture:H,unbindTexture:Ue,compressedTexImage2D:_e,compressedTexImage3D:N,texImage2D:A,texImage3D:U,pixelStorei:W,getParameter:z,updateUBOMapping:K,uniformBlockBinding:dt,texStorage2D:y,texStorage3D:x,texSubImage2D:C,texSubImage3D:k,compressedTexSubImage2D:O,compressedTexSubImage3D:J,scissor:lt,viewport:X,reset:gt}}function X0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,f=new WeakMap,v=new Set,h,_=new WeakMap,d=new Set,S=new FinalizationRegistry(y=>d.delete(y)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,x){return g?new OffscreenCanvas(y,x):Hs("canvas")}function u(y,x,A){let U=1,z=J(y);if((z.width>A||z.height>A)&&(U=A/Math.max(z.width,z.height)),U<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let W=Math.floor(U*z.width),lt=Math.floor(U*z.height);h===void 0&&(h=m(W,lt));let X=x?m(W,lt):h;return X.width=W,X.height=lt,X.getContext("2d").drawImage(y,0,0,W,lt),jt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+W+"x"+lt+")."),X}else return"data"in y&&jt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),y;return y}function I(y){return y.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function E(y){i.generateMipmap(y)}function R(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,x,A,U,z,W=!1){if(y!==null){if(i[y]!==void 0)return i[y];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let lt;U&&(lt=t.get("EXT_texture_norm16"),lt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===i.RED&&(A===i.FLOAT&&(X=i.R32F),A===i.HALF_FLOAT&&(X=i.R16F),A===i.UNSIGNED_BYTE&&(X=i.R8),A===i.UNSIGNED_SHORT&&lt&&(X=lt.R16_EXT),A===i.SHORT&&lt&&(X=lt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(A===i.UNSIGNED_BYTE&&(X=i.R8UI),A===i.UNSIGNED_SHORT&&(X=i.R16UI),A===i.UNSIGNED_INT&&(X=i.R32UI),A===i.BYTE&&(X=i.R8I),A===i.SHORT&&(X=i.R16I),A===i.INT&&(X=i.R32I)),x===i.RG&&(A===i.FLOAT&&(X=i.RG32F),A===i.HALF_FLOAT&&(X=i.RG16F),A===i.UNSIGNED_BYTE&&(X=i.RG8),A===i.UNSIGNED_SHORT&&lt&&(X=lt.RG16_EXT),A===i.SHORT&&lt&&(X=lt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(A===i.UNSIGNED_BYTE&&(X=i.RG8UI),A===i.UNSIGNED_SHORT&&(X=i.RG16UI),A===i.UNSIGNED_INT&&(X=i.RG32UI),A===i.BYTE&&(X=i.RG8I),A===i.SHORT&&(X=i.RG16I),A===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(A===i.UNSIGNED_BYTE&&(X=i.RGB8UI),A===i.UNSIGNED_SHORT&&(X=i.RGB16UI),A===i.UNSIGNED_INT&&(X=i.RGB32UI),A===i.BYTE&&(X=i.RGB8I),A===i.SHORT&&(X=i.RGB16I),A===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(A===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),A===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),A===i.UNSIGNED_INT&&(X=i.RGBA32UI),A===i.BYTE&&(X=i.RGBA8I),A===i.SHORT&&(X=i.RGBA16I),A===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(A===i.UNSIGNED_SHORT&&lt&&(X=lt.RGB16_EXT),A===i.SHORT&&lt&&(X=lt.RGB16_SNORM_EXT),A===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),A===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let K=W?Cr:pe.getTransfer(z);A===i.FLOAT&&(X=i.RGBA32F),A===i.HALF_FLOAT&&(X=i.RGBA16F),A===i.UNSIGNED_BYTE&&(X=K===Te?i.SRGB8_ALPHA8:i.RGBA8),A===i.UNSIGNED_SHORT&&lt&&(X=lt.RGBA16_EXT),A===i.SHORT&&lt&&(X=lt.RGBA16_SNORM_EXT),A===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),A===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function p(y,x){let A;return y?x===null||x===ei||x===hs?A=i.DEPTH24_STENCIL8:x===ln?A=i.DEPTH32F_STENCIL8:x===ar&&(A=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ei||x===hs?A=i.DEPTH_COMPONENT24:x===ln?A=i.DEPTH_COMPONENT32F:x===ar&&(A=i.DEPTH_COMPONENT16),A}function w(y,x){return I(y)===!0||y.isFramebufferTexture&&y.minFilter!==ye&&y.minFilter!==en?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function B(y){let x=new WeakRef(y);n.get(y).__ref=x,d.add(x),S.register(y,x,x)}function L(y){let x=n.get(y).__ref;x!==void 0&&(d.delete(x),S.unregister(x))}function $(y){G(y.target)}function Z(y){Q(y.target)}function G(y){y.removeEventListener("dispose",$),L(y),ct(y),y.isVideoTexture&&f.delete(y),y.isHTMLTexture&&v.delete(y)}function Q(y){y.removeEventListener("dispose",Z),L(y),pt(y)}function rt(){for(let y of d){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?Q(x):G(x))}d.clear(),v.clear()}function ct(y){let x=n.get(y);if(x.__webglInit===void 0)return;let A=y.source,U=_.get(A);if(U){let z=U[x.__cacheKey];z.usedTimes--,z.usedTimes===0&&j(y),Object.keys(U).length===0&&_.delete(A)}n.remove(y)}function j(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let A=y.source,U=_.get(A);delete U[x.__cacheKey],a.memory.textures--}function pt(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let A=y.depthTexture;if(A&&A.renderTarget===y&&G(A),y.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(x.__webglFramebuffer[z]))for(let W=0;W<x.__webglFramebuffer[z].length;W++)i.deleteFramebuffer(x.__webglFramebuffer[z][W]);else i.deleteFramebuffer(x.__webglFramebuffer[z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[z])}else{if(Array.isArray(x.__webglFramebuffer))for(let z=0;z<x.__webglFramebuffer.length;z++)i.deleteFramebuffer(x.__webglFramebuffer[z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let z=0;z<x.__webglColorRenderbuffer.length;z++)x.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let U=y.textures;for(let z=0,W=U.length;z<W;z++){let lt=n.get(U[z]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(U[z])}n.remove(y)}let ot=0;function it(){ot=0}function Tt(){return ot}function yt(y){ot=y}function ne(){let y=ot;return y>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),ot+=1,y}function ut(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function St(y,x){let A=n.get(y);if(y.isVideoTexture&&k(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&A.__version!==y.version){let U=y.image;if(U===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(A,y,x);return}}else y.isExternalTexture&&(A.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,A.__webglTexture,i.TEXTURE0+x)}function Lt(y,x){let A=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&A.__version!==y.version){ie(A,y,x);return}else y.isExternalTexture&&(A.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,A.__webglTexture,i.TEXTURE0+x)}function Ot(y,x){let A=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&A.__version!==y.version){ie(A,y,x);return}e.bindTexture(i.TEXTURE_3D,A.__webglTexture,i.TEXTURE0+x)}function bt(y,x){let A=n.get(y);if(y.version>0&&A.__version!==y.version){ue(A,y,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+x)}let Et={[Gs]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},de={[ye]:i.NEAREST,[Co]:i.NEAREST_MIPMAP_NEAREST,[Tc]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[gu]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},Bt={[yu]:i.NEVER,[Fc]:i.ALWAYS,[Mu]:i.LESS,[Lc]:i.LEQUAL,[Su]:i.EQUAL,[Dc]:i.GEQUAL,[bu]:i.GREATER,[wu]:i.NOTEQUAL};function Qt(y,x){let A=x.magFilter,U=x.minFilter;if(x.type===ln&&x.format!==ci&&x.format!==mi&&t.has("OES_texture_float_linear")===!1&&((A!==ye||U!==ye&&U!==Co)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),A=ye,U=U!==ye&&U!==en&&x.mipmaps.length>0?Co:ye),i.texParameteri(y,i.TEXTURE_WRAP_S,Et[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Et[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Et[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,de[A]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,de[U]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ye||x.minFilter!==Tc&&x.minFilter!==Pi||x.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Me(y,x){let A=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",$),B(x));let U=x.source,z=_.get(U);z===void 0&&(z={},_.set(U,z));let W=ut(x);if(W!==y.__cacheKey){z[W]===void 0&&(z[W]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,A=!0),z[W].usedTimes++;let lt=z[y.__cacheKey];lt!==void 0&&(z[y.__cacheKey].usedTimes--,lt.usedTimes===0&&j(x)),y.__cacheKey=W,y.__webglTexture=z[W].texture}return A}function Yt(y,x,A){return Math.floor(Math.floor(y/A)/x)}function Re(y,x,A,U){let W=y.updateRanges;if(W.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,A,U,x.data);else{W.sort((gt,D)=>gt.start-D.start);let lt=0;for(let gt=1;gt<W.length;gt++){let D=W[lt],at=W[gt],ht=D.start+D.count,vt=Yt(at.start,x.width,4),Ct=Yt(D.start,x.width,4);at.start<=ht+1&&vt===Ct&&Yt(at.start+at.count-1,x.width,4)===vt?D.count=Math.max(D.count,at.start+at.count-D.start):(++lt,W[lt]=at)}W.length=lt+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let gt=0,D=W.length;gt<D;gt++){let at=W[gt],ht=Math.floor(at.start/4),vt=Math.ceil(at.count/4),Ct=ht%x.width,Rt=Math.floor(ht/x.width),$t=vt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Rt,$t,xt,A,U,x.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ie(y,x,A){let U=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(U=i.TEXTURE_3D);let z=Me(y,x),W=x.source;e.bindTexture(U,y.__webglTexture,i.TEXTURE0+A);let lt=n.get(W);if(W.version!==lt.__version||z===!0){if(e.activeTexture(i.TEXTURE0+A),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let xt=pe.getPrimaries(pe.workingColorSpace),re=x.colorSpace===Li?null:pe.getPrimaries(x.colorSpace),Gt=x.colorSpace===Li||xt===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=u(x.image,!1,s.maxTextureSize);K=O(x,K);let dt=r.convert(x.format,x.colorSpace),gt=r.convert(x.type),D=T(x.internalFormat,dt,gt,x.normalized,x.colorSpace,x.isVideoTexture);Qt(U,x);let at,ht=x.mipmaps,vt=x.isVideoTexture!==!0,Ct=lt.__version===void 0||z===!0,Rt=W.dataReady,$t=w(x,K);if(x.isDepthTexture)D=p(x.format===mi,x.type),Ct&&(vt?e.texStorage2D(i.TEXTURE_2D,1,D,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,dt,gt,null));else if(x.isDataTexture)if(ht.length>0){vt&&Ct&&e.texStorage2D(i.TEXTURE_2D,$t,D,ht[0].width,ht[0].height);for(let xt=0,re=ht.length;xt<re;xt++)at=ht[xt],vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,at.width,at.height,dt,gt,at.data):e.texImage2D(i.TEXTURE_2D,xt,D,at.width,at.height,0,dt,gt,at.data);x.generateMipmaps=!1}else vt?(Ct&&e.texStorage2D(i.TEXTURE_2D,$t,D,K.width,K.height),Rt&&Re(x,K,dt,gt)):e.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,dt,gt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){vt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,D,ht[0].width,ht[0].height,K.depth);for(let xt=0,re=ht.length;xt<re;xt++)if(at=ht[xt],x.format!==Bn)if(dt!==null)if(vt){if(Rt)if(x.layerUpdates.size>0){let Gt=kc(at.width,at.height,x.format,x.type);for(let wt of x.layerUpdates){let ae=at.data.subarray(wt*Gt/at.data.BYTES_PER_ELEMENT,(wt+1)*Gt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,wt,at.width,at.height,1,dt,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,at.width,at.height,K.depth,dt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,D,at.width,at.height,K.depth,0,at.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,at.width,at.height,K.depth,dt,gt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,D,at.width,at.height,K.depth,0,dt,gt,at.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{vt&&Ct&&e.texStorage2D(i.TEXTURE_2D,$t,D,ht[0].width,ht[0].height);for(let xt=0,re=ht.length;xt<re;xt++)at=ht[xt],x.format!==Bn?dt!==null?vt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,at.width,at.height,dt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,D,at.width,at.height,0,at.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,at.width,at.height,dt,gt,at.data):e.texImage2D(i.TEXTURE_2D,xt,D,at.width,at.height,0,dt,gt,at.data)}else if(x.isDataArrayTexture)if(vt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,D,K.width,K.height,K.depth),Rt)if(x.layerUpdates.size>0){let xt=kc(K.width,K.height,x.format,x.type);for(let re of x.layerUpdates){let Gt=K.data.subarray(re*xt/K.data.BYTES_PER_ELEMENT,(re+1)*xt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,K.width,K.height,1,dt,gt,Gt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,dt,gt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,dt,gt,K.data);else if(x.isData3DTexture)vt?(Ct&&e.texStorage3D(i.TEXTURE_3D,$t,D,K.width,K.height,K.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,dt,gt,K.data)):e.texImage3D(i.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,dt,gt,K.data);else if(x.isFramebufferTexture){if(Ct)if(vt)e.texStorage2D(i.TEXTURE_2D,$t,D,K.width,K.height);else{let xt=K.width,re=K.height;for(let Gt=0;Gt<$t;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,D,xt,re,0,dt,gt,null),xt>>=1,re>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==xt){xt.appendChild(K),v.add(x),xt.onpaint=ae=>{let Se=ae.changedElements;for(let Rn of v)Se.includes(Rn.image)&&(Rn.needsUpdate=!0)},xt.requestPaint();return}let re;try{re=xt.getElementImageDefaultSize(K)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;xt.requestPaint();return}let Gt=Math.ceil(re.width),wt=Math.ceil(re.height);if(Gt===0||wt===0)return;(Ct||y.__width!==Gt||y.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Gt,y.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Gt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(vt&&Ct){let xt=J(ht[0]);e.texStorage2D(i.TEXTURE_2D,$t,D,xt.width,xt.height)}for(let xt=0,re=ht.length;xt<re;xt++)at=ht[xt],vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,dt,gt,at):e.texImage2D(i.TEXTURE_2D,xt,D,dt,gt,at);x.generateMipmaps=!1}else if(vt){if(Ct){let xt=J(K);e.texStorage2D(i.TEXTURE_2D,$t,D,xt.width,xt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,gt,K)}else e.texImage2D(i.TEXTURE_2D,0,D,dt,gt,K);I(x)&&x.mipmapsAutoUpdate===!0&&E(U),lt.__version=W.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function ue(y,x,A){if(x.image.length!==6)return;let U=Me(y,x),z=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+A);let W=n.get(z);if(z.version!==W.__version||U===!0){e.activeTexture(i.TEXTURE0+A);let lt=pe.getPrimaries(pe.workingColorSpace),X=x.colorSpace===Li?null:pe.getPrimaries(x.colorSpace),K=x.colorSpace===Li||lt===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let dt=x.isCompressedTexture||x.image[0].isCompressedTexture,gt=x.image[0]&&x.image[0].isDataTexture,D=[];for(let wt=0;wt<6;wt++)!dt&&!gt?D[wt]=u(x.image[wt],!0,s.maxCubemapSize):D[wt]=gt?x.image[wt].image:x.image[wt],D[wt]=O(x,D[wt]);let at=D[0],ht=r.convert(x.format,x.colorSpace),vt=r.convert(x.type),Ct=T(x.internalFormat,ht,vt,x.normalized,x.colorSpace),Rt=x.isVideoTexture!==!0,$t=W.__version===void 0||U===!0,xt=z.dataReady,re=w(x,at);Qt(i.TEXTURE_CUBE_MAP,x);let Gt;if(x.isDepthTexture){if(Ct=p(x.format===mi,x.type),$t)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,at.width,at.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ct,at.width,at.height,0,ht,vt,null)}else if(dt){Rt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Ct,at.width,at.height);for(let wt=0;wt<6;wt++){Gt=D[wt].mipmaps;for(let ae=0;ae<Gt.length;ae++){let Se=Gt[ae];x.format!==Bn?ht!==null?Rt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,0,0,Se.width,Se.height,ht,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,Ct,Se.width,Se.height,0,Se.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,0,0,Se.width,Se.height,ht,vt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae,Ct,Se.width,Se.height,0,ht,vt,Se.data)}}}else{if(Gt=x.mipmaps,Rt&&$t){Gt.length>0&&re++;let wt=J(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Ct,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(gt){Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,D[wt].width,D[wt].height,ht,vt,D[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ct,D[wt].width,D[wt].height,0,ht,vt,D[wt].data);for(let ae=0;ae<Gt.length;ae++){let Rn=Gt[ae].image[wt].image;Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,0,0,Rn.width,Rn.height,ht,vt,Rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,Ct,Rn.width,Rn.height,0,ht,vt,Rn.data)}}else{Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ht,vt,D[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Ct,ht,vt,D[wt]);for(let ae=0;ae<Gt.length;ae++){let Se=Gt[ae];Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,0,0,ht,vt,Se.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ae+1,Ct,ht,vt,Se.image[wt])}}}I(x)&&x.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),W.__version=z.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Ee(y,x,A,U,z,W){let lt=r.convert(A.format,A.colorSpace),X=r.convert(A.type),K=T(A.internalFormat,lt,X,A.normalized,A.colorSpace),dt=n.get(x),gt=n.get(A);if(gt.__renderTarget=x,!dt.__hasExternalTextures){let D=Math.max(1,x.width>>W),at=Math.max(1,x.height>>W);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,W,K,D,at,x.depth,0,lt,X,null):e.texImage2D(z,W,K,D,at,0,lt,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),C(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,z,gt.__webglTexture,0,N(x)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,z,gt.__webglTexture,W),e.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(y,x,A){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let U=x.depthTexture,z=U&&U.isDepthTexture?U.type:null,W=p(x.stencilBuffer,z),lt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;C(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(x),W,x.width,x.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(x),W,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,W,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,y)}else{let U=x.textures;for(let z=0;z<U.length;z++){let W=U[z],lt=r.convert(W.format,W.colorSpace),X=r.convert(W.type),K=T(W.internalFormat,lt,X,W.normalized,W.colorSpace);C(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N(x),K,x.width,x.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,N(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(y,x,A){let U=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(x.depthTexture);z.__renderTarget=x;let W=U?x.depthTexture.image[0]:x.depthTexture.image;(!z.__webglTexture||W.width!==x.width||W.height!==x.height)&&(W.width=x.width,W.height=x.height,x.depthTexture.needsUpdate=!0),U?bt(x.depthTexture,0):St(x.depthTexture,0);let lt=z.__webglTexture,X=N(x),K=U?i.TEXTURE_CUBE_MAP_POSITIVE_X+A:i.TEXTURE_2D,dt=x.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ci)C(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,lt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,lt,0);else if(x.depthTexture.format===mi)C(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,K,lt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,dt,K,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(y){let x=n.get(y),A=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let U=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),U){let z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,U.removeEventListener("dispose",z)};U.addEventListener("dispose",z),x.__depthDisposeCallback=z}x.__boundDepthTexture=U}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(A)for(let U=0;U<6;U++)Fe(x.__webglFramebuffer[U],y,U);else y.texture.mipmaps.length>0?Fe(x.__webglFramebuffer[0],y,0):Fe(x.__webglFramebuffer,y,0);else if(A){x.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[U]),x.__webglDepthbuffer[U]===void 0)x.__webglDepthbuffer[U]=i.createRenderbuffer(),cn(x.__webglDepthbuffer[U],y,!1);else{let z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,W)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),cn(x.__webglDepthbuffer,y,!1);else{let z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,W)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(y,x,A){let U=n.get(y);x!==void 0&&Ee(U.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),A!==void 0&&Ie(y)}function Kt(y){let x=y.texture,A=n.get(y),U=n.get(x);y.addEventListener("dispose",Z),B(y);let z=y.textures,W=y.isWebGLCubeRenderTarget===!0,lt=z.length>1;if(lt||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=x.version,a.memory.textures++),W){A.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){A.__webglFramebuffer[X]=[];for(let K=0;K<x.mipmaps.length;K++)A.__webglFramebuffer[X][K]=i.createFramebuffer()}else A.__webglFramebuffer[X]=i.createFramebuffer()}else{if(x.mipmaps.length>0){A.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)A.__webglFramebuffer[X]=i.createFramebuffer()}else A.__webglFramebuffer=i.createFramebuffer();if(lt)for(let X=0,K=z.length;X<K;X++){let dt=n.get(z[X]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&C(y)===!1){A.__webglMultisampledFramebuffer=i.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let X=0;X<z.length;X++){let K=z[X];A.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,A.__webglColorRenderbuffer[X]);let dt=r.convert(K.format,K.colorSpace),gt=r.convert(K.type),D=T(K.internalFormat,dt,gt,K.normalized,K.colorSpace,y.isXRRenderTarget===!0),at=N(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,D,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,A.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(A.__webglDepthRenderbuffer=i.createRenderbuffer(),cn(A.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(W){e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Ee(A.__webglFramebuffer[X][K],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else Ee(A.__webglFramebuffer[X],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);I(x)?E(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let X=0,K=z.length;X<K;X++){let dt=z[X],gt=n.get(dt),D=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(D=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,gt.__webglTexture),Qt(D,dt),Ee(A.__webglFramebuffer,y,dt,i.COLOR_ATTACHMENT0+X,D,0),I(dt)&&E(D)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(X=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,U.__webglTexture),Qt(X,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Ee(A.__webglFramebuffer[K],y,x,i.COLOR_ATTACHMENT0,X,K);else Ee(A.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,X,0);I(x)?E(X):x.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&Ie(y)}function H(y){let x=y.textures;for(let A=0,U=x.length;A<U;A++){let z=x[A];if(I(z)&&z.mipmapsAutoUpdate===!0){let W=R(y),lt=n.get(z).__webglTexture;e.bindTexture(W,lt),E(W),e.unbindTexture()}}}let Ue=[];function _e(y){if(y.samples>0){if(C(y)===!1){let x=y.textures,A=y.width,U=y.height,z=i.COLOR_BUFFER_BIT,W=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(y),X=x.length>1;if(X)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[dt]);let gt=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,A,U,0,0,A,U,z,i.NEAREST),l===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+dt),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Ue.push(W),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[dt]);let gt=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function N(y){return Math.min(s.maxSamples,y.samples)}function C(y){let x=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function k(y){let x=a.render.frame;f.get(y)!==x&&(f.set(y,x),y.update())}function O(y,x){let A=y.colorSpace,U=y.format,z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||A!==Er&&A!==Li&&(pe.getTransfer(A)===Te?(U!==Bn||z!==gn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",A)),x}function J(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=it,this.getTextureUnits=Tt,this.setTextureUnits=yt,this.setTexture2D=St,this.setTexture2DArray=Lt,this.setTexture3D=Ot,this.setTextureCube=bt,this.rebindTextures=Ne,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=C,this.dispose=rt}function q0(i,t){function e(n,s=Li){let r,a=pe.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Po)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===Ec)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===Ro)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Pc)return i.RGB;if(n===Bn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===$r||n===Zr||n===Jr||n===Kr)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===Oo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===Go||n===Vo||n===Ho||n===Wo||n===jr||n===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===Go)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ho)return r.COMPRESSED_R11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$o)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===Qr||n===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$0=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Wn({vertexShader:Y0,fragmentShader:$0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,v=null,h=null,_=null,d=null,S=typeof XRWebGLBinding<"u",g=new eh,m={},u=e.getContextAttributes(),I=null,E=null,R=[],T=[],p=new Wt,w=null,B=null,L=new fn;L.viewport=new Pe;let $=new fn;$.viewport=new Pe;let Z=[L,$],G=new To,Q=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let St=R[ut];return St===void 0&&(St=new Ys,R[ut]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ut){let St=R[ut];return St===void 0&&(St=new Ys,R[ut]=St),St.getGripSpace()},this.getHand=function(ut){let St=R[ut];return St===void 0&&(St=new Ys,R[ut]=St),St.getHandSpace()};function ct(ut){let St=T.indexOf(ut.inputSource);if(St===-1)return;let Lt=R[St];Lt!==void 0&&(Lt.update(ut.inputSource,ut.frame,c||a),Lt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function j(){s.removeEventListener("select",ct),s.removeEventListener("selectstart",ct),s.removeEventListener("selectend",ct),s.removeEventListener("squeeze",ct),s.removeEventListener("squeezestart",ct),s.removeEventListener("squeezeend",ct),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",pt);for(let ut=0;ut<R.length;ut++){let St=T[ut];St!==null&&(T[ut]=null,R[ut].disconnect(St))}Q=null,rt=null,g.reset();for(let ut in m)delete m[ut];if(t.setRenderTarget(I),_=null,h=null,v=null,s=null,E=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(p.width,p.height,!1),B!==null){let ut=B.camera;ut.fov=B.fov,ut.zoom=B.zoom,ut.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return h!==null?h:_},this.getBinding=function(){return v===null&&S&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",ct),s.addEventListener("selectstart",ct),s.addEventListener("selectend",ct),s.addEventListener("squeeze",ct),s.addEventListener("squeezestart",ct),s.addEventListener("squeezeend",ct),s.addEventListener("end",j),s.addEventListener("inputsourceschange",pt),u.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Ot=null,bt=null;u.depth&&(bt=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=u.stencil?mi:ci,Ot=u.stencil?hs:ei);let Et={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};v=this.getBinding(),h=v.createProjectionLayer(Et),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new bn(h.textureWidth,h.textureHeight,{format:Bn,type:gn,depthTexture:new ti(h.textureWidth,h.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Lt={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new bn(_.framebufferWidth,_.framebufferHeight,{format:Bn,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pt(ut){for(let St=0;St<ut.removed.length;St++){let Lt=ut.removed[St],Ot=T.indexOf(Lt);Ot>=0&&(T[Ot]=null,R[Ot].disconnect(Lt))}for(let St=0;St<ut.added.length;St++){let Lt=ut.added[St],Ot=T.indexOf(Lt);if(Ot===-1){for(let Et=0;Et<R.length;Et++)if(Et>=T.length){T.push(Lt),Ot=Et;break}else if(T[Et]===null){T[Et]=Lt,Ot=Et;break}if(Ot===-1)break}let bt=R[Ot];bt&&bt.connect(Lt)}}function ot(ut,St){St===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(St.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let St=ut.near,Lt=ut.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Lt=g.depthFar)),G.near=$.near=L.near=St,G.far=$.far=L.far=Lt,(Q!==G.near||rt!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Q=G.near,rt=G.far),G.layers.mask=ut.layers.mask|6,L.layers.mask=G.layers.mask&-5,$.layers.mask=G.layers.mask&-3;let Ot=ut.parent,bt=G.cameras;ot(G,Ot);for(let Et=0;Et<bt.length;Et++)ot(bt[Et],Ot);G.projectionMatrix.copy(L.projectionMatrix),G.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&ut.isPerspectiveCamera&&(B={camera:ut,fov:ut.fov,zoom:ut.zoom}),it(ut,G,Ot)};function it(ut,St,Lt){Lt===null?ut.matrix.copy(St.matrixWorld):(ut.matrix.copy(Lt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(St.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(St.projectionMatrix),ut.projectionMatrixInverse.copy(St.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=ro*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&_===null))return l},this.setFoveation=function(ut){l=ut,h!==null&&(h.fixedFoveation=ut),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=ut)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(ut){return m[ut]};let Tt=null;function yt(ut,St){if(f=St.getViewerPose(c||a),d=St,f!==null){let Lt=f.views;_!==null&&(t.setRenderTargetFramebuffer(E,_.framebuffer),t.setRenderTarget(E));let Ot=!1;Lt.length!==G.cameras.length&&(G.cameras.length=0,Ot=!0);for(let Bt=0;Bt<Lt.length;Bt++){let Qt=Lt[Bt],Me=null;if(_!==null)Me=_.getViewport(Qt);else{let Re=v.getViewSubImage(h,Qt);Me=Re.viewport,Bt===0&&(t.setRenderTargetTextures(E,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(E))}let Yt=Z[Bt];Yt===void 0&&(Yt=new fn,Yt.layers.enable(Bt),Yt.viewport=new Pe,Z[Bt]=Yt),Yt.matrix.fromArray(Qt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Qt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(Me.x,Me.y,Me.width,Me.height),Bt===0&&(G.matrix.copy(Yt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ot===!0&&G.cameras.push(Yt)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){v=n.getBinding();let Bt=v.getDepthInformation(Lt[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(bt&&bt.includes("camera-access")&&S){t.state.unbindTexture(),v=n.getBinding();for(let Bt=0;Bt<Lt.length;Bt++){let Qt=Lt[Bt].camera;if(Qt){let Me=m[Qt];Me||(Me=new Ur,m[Qt]=Me);let Yt=v.getCameraImage(Qt);Me.sourceTexture=Yt}}}}for(let Lt=0;Lt<R.length;Lt++){let Ot=T[Lt],bt=R[Lt];Ot!==null&&bt!==void 0&&bt.update(Ot,St,c||a)}Tt&&Tt(ut,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),d=null}let ne=new id;ne.setAnimationLoop(yt),this.setAnimationLoop=function(ut){Tt=ut},this.dispose=function(){}}},Z0=new ce,fd=new ee;fd.set(-1,0,0,0,1,0,0,0,1);function J0(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Oc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,u,I,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),v(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&_(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,u,I):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let u=t.get(m),I=u.envMap,E=u.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(fd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,u,I){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*u,g.scale.value=I*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function v(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function _(g,m,u){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=u.texture,g.transmissionSamplerSize.value.set(u.width,u.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let u=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(u.matrixWorld),g.nearDistance.value=u.shadow.camera.near,g.farDistance.value=u.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K0(i,t,e,n){let s={},r={};function a(u,I){let E=I.program;n.uniformBlockBinding(u,E,s[u.id])}function o(u,I){let E=s[u.id];E===void 0&&(d(u),E=l(u),s[u.id]=E,u.addEventListener("dispose",g));let R=I.program;n.updateUBOMapping(u,R);let T=t.render.frame;r[u.id]!==T&&(c(u),r[u.id]=T)}function l(u){let I=i.createBuffer(),E=u.__size,R=u.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(u){let I=s[u.id],E=u.uniforms,R=u.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,p=E.length;T<p;T++){let w=E[T];if(Array.isArray(w))for(let B=0,L=w.length;B<L;B++)f(w[B],T,B,R);else f(w,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(u,I,E,R){if(h(u,I,E,R)===!0){let T=u.__offset,p=u.value;if(Array.isArray(p)){let w=0;for(let B=0;B<p.length;B++){let L=p[B],$=S(L,!0);v(L,u.__data,w),w+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else v(p,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,u.__data)}}function v(u,I,E){typeof u=="number"||typeof u=="boolean"?I[E]=u:u.isMatrix3?(I[E]=u.elements[0],I[E+1]=u.elements[1],I[E+2]=u.elements[2],I[E+3]=0,I[E+4]=u.elements[3],I[E+5]=u.elements[4],I[E+6]=u.elements[5],I[E+7]=0,I[E+8]=u.elements[6],I[E+9]=u.elements[7],I[E+10]=u.elements[8],I[E+11]=0):ArrayBuffer.isView(u)?I.set(u.subarray(0,I.length-E),E):u.toArray(I,E)}function h(u,I,E,R){let T=u.value,p=I+"_"+E;if(Array.isArray(T)){R[p]===void 0&&(R[p]=[]);let w=R[p],B=!1;for(let L=0;L<T.length;L++)_(T[L],w,L)===!0&&(B=!0);return B}return _(T,R,p)}function _(u,I,E){if(I[E]===void 0)return typeof u=="number"||typeof u=="boolean"?I[E]=u:ArrayBuffer.isView(u)?I[E]=u.slice():I[E]=u.clone(),!0;{let R=I[E];if(typeof u=="number"||typeof u=="boolean"){if(R!==u)return I[E]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(R.equals(u)===!1)return R.copy(u),!0}}return!1}function d(u){let I=u.uniforms,E=0,R=16;for(let p=0,w=I.length;p<w;p++){let B=Array.isArray(I[p])?I[p]:[I[p]];for(let L=0,$=B.length;L<$;L++){let Z=B[L],G=Array.isArray(Z.value)?Z.value:[Z.value],Q=Array.isArray(I[p])||Array.isArray(Z.value),rt=E;for(let j=0,pt=G.length;j<pt;j++){let ot=G[j],it=S(ot,Q),Tt=E%R,yt=Tt%it.boundary,ne=Tt+yt;E+=yt,ne!==0&&R-ne<it.storage&&(E+=R-ne),j===0&&(rt=E),E+=it.storage}let ct=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ct((E-rt)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=rt}}let T=E%R;return T>0&&(E+=R-T),u.__size=E,u.__cache={},this}function S(u,I){let E={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(E.boundary=4,E.storage=4):u.isVector2?(E.boundary=8,E.storage=8):u.isVector3||u.isColor?(E.boundary=16,E.storage=12):u.isVector4?(E.boundary=16,E.storage=16):u.isMatrix3?(E.boundary=16,E.storage=48):u.isMatrix4?(E.boundary=16,E.storage=64):u.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(E.boundary=16,E.storage=u.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",u),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(u){let I=u.target;I.removeEventListener("dispose",g),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}return{bind:a,update:o,dispose:m}}var j0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Q0(){return gi===null&&(gi=new Dr(j0,16,16,Zi,On),gi.name="DFG_LUT",gi.minFilter=en,gi.magFilter=en,gi.wrapS=oi,gi.wrapT=oi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var vl=class{constructor(t={}){let{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:h=!1,outputBufferType:_=gn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let S=_,g=new Set([No,Fo,Do]),m=new Set([gn,ei,ar,hs,Io,Po]),u=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,p=[],w=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,$=!1,Z=null,G=null,Q=null,rt=null;this._outputColorSpace=an;let ct=0,j=0,pt=null,ot=-1,it=null,Tt=new Pe,yt=new Pe,ne=null,ut=new Nt(0),St=0,Lt=e.width,Ot=e.height,bt=1,Et=null,de=null,Bt=new Pe(0,0,Lt,Ot),Qt=new Pe(0,0,Lt,Ot),Me=!1,Yt=new Hi,Re=new co,ie=!1,ue=!1,Ee=new ce,cn=new Y,Fe=new Pe,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Kt(){return pt===null?bt:1}let H=n;function Ue(b,V){return e.getContext(b,V)}let _e,N,C,k,O,J,y,x,A,U,z,W,lt,X,K,dt,gt,D,at,ht,vt,Ct,Rt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),H===null){let V="webgl2";if(H=Ue(V,b),H===null)throw Ue(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(b){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Jt("WebGLRenderer: "+b.message),b}function $t(){_e=new hg(H),_e.init(),vt=new q0(H,_e),N=new Qm(H,_e,t,vt),C=new W0(H,_e),N.reversedDepthBuffer&&h&&C.buffers.depth.setReversed(!0),G=H.createFramebuffer(),Q=H.createFramebuffer(),rt=H.createFramebuffer(),k=new fg(H),O=new I0,J=new X0(H,_e,C,O,N,vt,k),y=new cg(L),x=new df(H),Ct=new Km(H,x),A=new ug(H,x,k,Ct),U=new mg(H,A,x,Ct,k),D=new pg(H,N,J),K=new tg(O),z=new R0(L,y,_e,N,Ct,K),W=new J0(L,O),lt=new L0,X=new B0(_e),gt=new Jm(L,y,C,U,d,l),dt=new H0(L,U,N),Rt=new K0(H,k,N,C),at=new jm(H,_e,k),ht=new dg(H,_e,k),k.programs=z.programs,L.capabilities=N,L.extensions=_e,L.properties=O,L.renderLists=lt,L.shadowMap=dt,L.state=C,L.info=k}S!==gn&&(B=new xg(S,e.width,e.height,o,s,r));let xt=new nh(L,H);this.xr=xt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=_e.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=_e.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(b){b===void 0||b===bt||(bt=b,this.setSize(Lt,Ot,!1))},this.getSize=function(b){return b.set(Lt,Ot)},this.setSize=function(b,V,st=!0){if(xt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=b,Ot=V,e.width=Math.floor(b*bt),e.height=Math.floor(V*bt),st===!0&&(e.style.width=b+"px",e.style.height=V+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Lt*bt,Ot*bt).floor()},this.setDrawingBufferSize=function(b,V,st){Lt=b,Ot=V,bt=st,e.width=Math.floor(b*st),e.height=Math.floor(V*st),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(S===gn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Tt)},this.getViewport=function(b){return b.copy(Bt)},this.setViewport=function(b,V,st,tt){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,V,st,tt),C.viewport(Tt.copy(Bt).multiplyScalar(Kt()).round())},this.getScissor=function(b){return b.copy(Qt)},this.setScissor=function(b,V,st,tt){b.isVector4?Qt.set(b.x,b.y,b.z,b.w):Qt.set(b,V,st,tt),C.scissor(yt.copy(Qt).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(b){C.setScissorTest(Me=b)},this.setOpaqueSort=function(b){Et=b},this.setTransparentSort=function(b){de=b},this.getClearColor=function(b){return b.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,st=!0){let tt=0;if(b){let et=!1;if(pt!==null){let Mt=pt.texture.format;et=g.has(Mt)}if(et){let Mt=pt.texture.type,Ft=m.has(Mt),At=gt.getClearColor(),It=gt.getClearAlpha(),qt=At.r,Xt=At.g,se=At.b;Ft?(u[0]=qt,u[1]=Xt,u[2]=se,u[3]=It,H.clearBufferuiv(H.COLOR,0,u)):(I[0]=qt,I[1]=Xt,I[2]=se,I[3]=It,H.clearBufferiv(H.COLOR,0,I))}else tt|=H.COLOR_BUFFER_BIT}V&&(tt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(tt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&H.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Z=b},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),B!==null&&B.dispose(),gt.dispose(),lt.dispose(),X.dispose(),J.dispose(),O.dispose(),y.dispose(),U.dispose(),A.dispose(),Ct.dispose(),Rt.dispose(),z.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",ha),xt.removeEventListener("sessionend",ur),ni.stop()};function re(b){b.preventDefault(),Rr("WebGLRenderer: Context Lost."),$=!0}function Gt(){Rr("WebGLRenderer: Context Restored."),$=!1;let b=k.autoReset,V=dt.enabled,st=dt.autoUpdate,tt=dt.needsUpdate,et=dt.type;$t(),k.autoReset=b,dt.enabled=V,dt.autoUpdate=st,dt.needsUpdate=tt,dt.type=et}function wt(b){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ae(b){let V=b.target;V.removeEventListener("dispose",ae),Se(V)}function Se(b){Rn(b),O.remove(b)}function Rn(b){let V=O.get(b).programs;V!==void 0&&(V.forEach(function(st){z.releaseProgram(st)}),(b.isShaderMaterial||b.isNodeMaterial)&&z.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,st,tt,et,Mt){V===null&&(V=Ie);let Ft=et.isMesh&&et.matrixWorld.determinantAffine()<0,At=da(b,V,st,tt,et);C.setMaterial(tt,Ft);let It=st.index,qt=1;if(tt.wireframe===!0){if(It=A.getWireframeAttribute(st),It===void 0)return;qt=2}let Xt=st.drawRange,se=st.attributes.position,Vt=Xt.start*qt,le=(Xt.start+Xt.count)*qt;Mt!==null&&(Vt=Math.max(Vt,Mt.start*qt),le=Math.min(le,(Mt.start+Mt.count)*qt)),It!==null?(Vt=Math.max(Vt,0),le=Math.min(le,It.count)):se!=null&&(Vt=Math.max(Vt,0),le=Math.min(le,se.count));let Le=le-Vt;if(Le<0||Le===1/0)return;Ct.setup(et,tt,At,st,It);let ve,we=at;if(It!==null&&(ve=x.get(It),we=ht,we.setIndex(ve)),et.isMesh)tt.wireframe===!0?(C.setLineWidth(tt.wireframeLinewidth*Kt()),we.setMode(H.LINES)):we.setMode(H.TRIANGLES);else if(et.isLine){let Zt=tt.linewidth;Zt===void 0&&(Zt=1),C.setLineWidth(Zt*Kt()),et.isLineSegments?we.setMode(H.LINES):et.isLineLoop?we.setMode(H.LINE_LOOP):we.setMode(H.LINE_STRIP)}else et.isPoints?we.setMode(H.POINTS):et.isSprite&&we.setMode(H.TRIANGLES);if(et.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))we.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Zt=et._multiDrawStarts,zt=et._multiDrawCounts,sn=et._multiDrawCount,he=It?x.get(It).bytesPerElement:1,vi=O.get(tt).currentProgram.getUniforms();for(let Ve=0;Ve<sn;Ve++)vi.setValue(H,"_gl_DrawID",Ve),we.render(Zt[Ve]/he,zt[Ve])}else if(et.isInstancedMesh)we.renderInstances(Vt,Le,et.count);else if(st.isInstancedBufferGeometry){let Zt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,zt=Math.min(st.instanceCount,Zt);we.renderInstances(Vt,Le,zt)}else we.render(Vt,Le)};function Yn(b,V,st,tt){Z!==null&&b.isNodeMaterial&&Z.setObject(tt,b),ie===!0&&K.setState(b,st,!1),b.transparent===!0&&b.side===Xn&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,$n(b,V,tt),b.side=Yi,b.needsUpdate=!0,$n(b,V,tt),b.side=Xn):$n(b,V,tt)}this.compile=function(b,V,st=null){st===null&&(st=b),Z!==null&&Z.renderStart(b,V,st),T=X.get(st),T.init(V),w.push(T),st.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),b!==st&&b.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),T.setupLights(),Z!==null&&Z.updateLights(T.state.lightsArray),ue=this.localClippingEnabled,ie=K.init(this.clippingPlanes,ue),ie===!0&&K.setGlobalState(this.clippingPlanes,V),Z!==null&&dt.render(T.state.shadowsArray,st,V);let tt=new Set;return b.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Mt=et.material;if(Mt)if(Array.isArray(Mt))for(let Ft=0;Ft<Mt.length;Ft++){let At=Mt[Ft];Yn(At,st,V,et),tt.add(At)}else Yn(Mt,st,V,et),tt.add(Mt)}),T=w.pop(),Z!==null&&Z.renderEnd(),tt},this.compileAsync=function(b,V,st=null){let tt=this.compile(b,V,st);return new Promise(et=>{function Mt(){if(tt.forEach(function(Ft){let It=O.get(Ft).currentProgram;(It===void 0||It.isReady())&&tt.delete(Ft)}),tt.size===0){et(b);return}setTimeout(Mt,10)}_e.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ji=null;function ms(b){Ji&&Ji(b)}function ha(){ni.stop()}function ur(){ni.start()}let ni=new id;ni.setAnimationLoop(ms),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(b){Ji=b,xt.setAnimationLoop(b),b===null?ni.stop():ni.start()},xt.addEventListener("sessionstart",ha),xt.addEventListener("sessionend",ur),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;Z!==null&&Z.renderStart(b,V);let st=xt.enabled===!0&&xt.isPresenting===!0,tt=B!==null&&(pt===null||st)&&B.begin(L,pt);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(V),V=xt.getCamera()),b.isScene===!0&&b.onBeforeRender(L,b,V,pt),T=X.get(b,w.length),T.init(V),T.state.textureUnits=J.getTextureUnits(),w.push(T),Ee.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Re.setFromArrayCamera(V):Yt.setFromProjectionMatrix(Ee,Gn,V.reversedDepth),ue=this.localClippingEnabled,ie=K.init(this.clippingPlanes,ue),R=lt.get(b,p.length),R.init(),p.push(R),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Ft=L.xr.getDepthSensingMesh();Ft!==null&&dr(Ft,V,-1/0,L.sortObjects)}dr(b,V,0,L.sortObjects),R.finish(),Z!==null&&Z.updateLights(T.state.lightsArray),L.sortObjects===!0&&R.sort(Et,de),Ne=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Ne&&gt.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),ie===!0&&K.beginShadows();let et=T.state.shadowsArray;if(dt.render(et,b,V),ie===!0&&K.endShadows(),(tt&&B.hasRenderPass())===!1){let Ft=R.opaque,At=R.transmissive;if(T.setupLights(),V.isArrayCamera){let It=V.cameras;if(At.length>0)for(let qt=0,Xt=It.length;qt<Xt;qt++){let se=It[qt];fr(Ft,At,b,se)}Ne&&gt.render(b);for(let qt=0,Xt=It.length;qt<Xt;qt++){let se=It[qt];ua(R,b,se,se.viewport)}}else At.length>0&&fr(Ft,At,b,V),Ne&&gt.render(b),ua(R,b,V)}pt!==null&&j===0&&(J.updateMultisampleRenderTarget(pt),J.updateRenderTargetMipmap(pt)),tt&&B.end(L),b.isScene===!0&&b.onAfterRender(L,b,V),Ct.resetDefaultState(),ot=-1,it=null,w.pop(),w.length>0?(T=w[w.length-1],J.setTextureUnits(T.state.textureUnits),ie===!0&&K.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?R=p[p.length-1]:R=null,Z!==null&&Z.renderEnd()};function dr(b,V,st,tt){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)st=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Ft=V.isArrayCamera?Re:Yt;if(!b.frustumCulled||b.intersectsFrustum(Ft)){tt&&Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);let At=U.update(b),It=b.material;It.visible&&R.push(b,At,It,st,Fe.z,null,V)}}else if(b.isMesh||b.isLine||b.isPoints){let Ft=V.isArrayCamera?Re:Yt;if(!b.frustumCulled||b.intersectsFrustum(Ft)){let At=U.update(b),It=b.material;if(tt&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fe.copy(b.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Fe.copy(At.boundingSphere.center)),Fe.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(It)){let qt=At.groups;for(let Xt=0,se=qt.length;Xt<se;Xt++){let Vt=qt[Xt],le=It[Vt.materialIndex];le&&le.visible&&R.push(b,At,le,st,Fe.z,Vt,V)}}else It.visible&&R.push(b,At,It,st,Fe.z,null,V)}}}let Mt=b.children;for(let Ft=0,At=Mt.length;Ft<At;Ft++)dr(Mt[Ft],V,st,tt)}function ua(b,V,st,tt){let{opaque:et,transmissive:Mt,transparent:Ft}=b;T.setupLightsView(st),ie===!0&&K.setGlobalState(L.clippingPlanes,st),tt&&C.viewport(Tt.copy(tt)),et.length>0&&yn(et,V,st),Mt.length>0&&yn(Mt,V,st),Ft.length>0&&yn(Ft,V,st),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function fr(b,V,st,tt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[tt.id]===void 0){let Vt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[tt.id]=new bn(1,1,{generateMipmaps:!0,type:Vt?On:gn,minFilter:Pi,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Mt=T.state.transmissionRenderTarget[tt.id],Ft=tt.viewport||Tt;Mt.setSize(Ft.z*L.transmissionResolutionScale,Ft.w*L.transmissionResolutionScale);let At=L.getRenderTarget(),It=L.getActiveCubeFace(),qt=L.getActiveMipmapLevel();L.setRenderTarget(Mt),L.getClearColor(ut),St=L.getClearAlpha(),St<1&&L.setClearColor(16777215,.5),L.clear(),Ne&&gt.render(st);let Xt=L.toneMapping;L.toneMapping=qn;let se=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),T.setupLightsView(tt),ie===!0&&K.setGlobalState(L.clippingPlanes,tt),yn(b,st,tt),J.updateMultisampleRenderTarget(Mt),J.updateRenderTargetMipmap(Mt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let le=0,Le=V.length;le<Le;le++){let ve=V[le],{object:we,geometry:Zt,material:zt,group:sn}=ve;if(zt.side===Xn&&we.layers.test(tt.layers)){let he=zt.side;zt.side=Tn,zt.needsUpdate=!0,Ni(we,st,tt,Zt,zt,sn),zt.side=he,zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(J.updateMultisampleRenderTarget(Mt),J.updateRenderTargetMipmap(Mt))}L.setRenderTarget(At,It,qt),L.setClearColor(ut,St),se!==void 0&&(tt.viewport=se),L.toneMapping=Xt}function yn(b,V,st){let tt=V.isScene===!0?V.overrideMaterial:null;for(let et=0,Mt=b.length;et<Mt;et++){let Ft=b[et],{object:At,geometry:It,group:qt}=Ft,Xt=Ft.material;Xt.allowOverride===!0&&tt!==null&&(Xt=tt),At.layers.test(st.layers)&&Ni(At,V,st,It,Xt,qt)}}function Ni(b,V,st,tt,et,Mt){Z!==null&&et.isNodeMaterial&&Z.setObject(b,et),b.onBeforeRender(L,V,st,tt,et,Mt),b.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),et.onBeforeRender(L,V,st,tt,b,Mt),et.transparent===!0&&et.side===Xn&&et.forceSinglePass===!1?(et.side=Tn,et.needsUpdate=!0,L.renderBufferDirect(st,V,tt,et,b,Mt),et.side=Yi,et.needsUpdate=!0,L.renderBufferDirect(st,V,tt,et,b,Mt),et.side=Xn):L.renderBufferDirect(st,V,tt,et,b,Mt),b.onAfterRender(L,V,st,tt,et,Mt)}function gs(b){let V=0;for(let st of b)st.texture!==null&&V++;return V}function $n(b,V,st){V.isScene!==!0&&(V=Ie);let tt=O.get(b),et=T.state.lights,Mt=T.state.shadowsArray,Ft=et.state.version,At=z.getParameters(b,et.state,Mt,V,st,T.state.lightProbeGridArray),It=z.getProgramCacheKey(At),qt=tt.programs;tt.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,tt.fog=V.fog;let Xt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;tt.envMap=y.get(b.envMap||tt.environment,Xt),tt.envMapRotation=tt.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,qt===void 0&&(b.addEventListener("dispose",ae),qt=new Map,tt.programs=qt,tt.programVariants=new Map);let se=qt.get(It);if(se!==void 0){if(tt.currentProgram===se&&tt.lightsStateVersion===Ft)return Ui(b,At),se}else At.uniforms=z.getUniforms(b),Z!==null&&b.isNodeMaterial&&Z.build(b,st,At),b.onBeforeCompile(At,L),se=z.acquireProgram(At,It),qt.set(It,se),tt.uniforms=At.uniforms;let Vt=tt.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Vt.clippingPlanes=K.uniform),Ui(b,At),tt.needsLights=pa(b),tt.lightsStateVersion=Ft,tt.needsLights&&(Vt.ambientLightColor.value=et.state.ambient,Vt.sunLights.value=et.state.sun,Vt.sunLightShadows.value=et.state.sunShadow,Vt.directionalLights.value=et.state.directional,Vt.directionalLightShadows.value=et.state.directionalShadow,Vt.spotLights.value=et.state.spot,Vt.spotLightShadows.value=et.state.spotShadow,Vt.rectAreaLights.value=et.state.rectArea,Vt.ltc_1.value=et.state.rectAreaLTC1,Vt.ltc_2.value=et.state.rectAreaLTC2,Vt.pointLights.value=et.state.point,Vt.pointLightShadows.value=et.state.pointShadow,Vt.hemisphereLights.value=et.state.hemi,Vt.sunShadowMatrix.value=et.state.sunShadowMatrix,Vt.sunShadowCascade.value=et.state.sunShadowCascade,Vt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Vt.spotLightMatrix.value=et.state.spotLightMatrix,Vt.spotLightMap.value=et.state.spotLightMap,Vt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=gs(T.state.lightProbeGridArray),tt.currentProgram=se,tt.uniformsList=null,se}function Ki(b,V,st,tt,et){let Mt=O.get(b),Ft=Mt.currentProgram.id+","+tt+","+et,At=Mt.programVariants.get(Ft);return At===void 0?(At=$n(b,V,st),Mt.programVariants.set(Ft,At)):(Mt.currentProgram=At,Mt.uniformsList=null,Mt.outputColorSpace=tt,Mt.toneMapping=et),At}function ji(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=or.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function Ui(b,V){let st=O.get(b);st.outputColorSpace=V.outputColorSpace,st.batching=V.batching,st.batchingColor=V.batchingColor,st.instancing=V.instancing,st.instancingColor=V.instancingColor,st.instancingMorph=V.instancingMorph,st.skinning=V.skinning,st.morphTargets=V.morphTargets,st.morphNormals=V.morphNormals,st.morphColors=V.morphColors,st.morphTargetsCount=V.morphTargetsCount,st.numClippingPlanes=V.numClippingPlanes,st.numIntersection=V.numClipIntersection,st.vertexAlphas=V.vertexAlphas,st.vertexTangents=V.vertexTangents,st.toneMapping=V.toneMapping}function da(b,V,st,tt,et){V.isScene!==!0&&(V=Ie),J.resetTextureUnits();let Mt=V.fog,Ft=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?V.environment:null,At=pt===null?L.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:pe.workingColorSpace,It=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,qt=y.get(tt.envMap||Ft,It),Xt=tt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,se=!!st.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Vt=!!st.morphAttributes.position,le=!!st.morphAttributes.normal,Le=!!st.morphAttributes.color,ve=qn;tt.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(ve=L.toneMapping);let we=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Zt=we!==void 0?we.length:0,zt=O.get(tt),sn=T.state.lights;if(ie===!0&&(ue===!0||b!==it)){let Ae=b===it&&tt.id===ot;K.setState(tt,b,Ae)}let he=!1,vi=!1;tt.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==sn.state.version||et.isBatchedMesh&&zt.batching===!1||!et.isBatchedMesh&&zt.batching===!0||et.isBatchedMesh&&zt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&zt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&zt.instancing===!1||!et.isInstancedMesh&&zt.instancing===!0||et.isSkinnedMesh&&zt.skinning===!1||!et.isSkinnedMesh&&zt.skinning===!0||et.isInstancedMesh&&zt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&zt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&zt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&zt.instancingMorph===!1&&et.morphTexture!==null||zt.envMap!==qt||tt.fog===!0&&zt.fog!==Mt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==K.numPlanes||zt.numIntersection!==K.numIntersection)||zt.vertexAlphas!==Xt||zt.vertexTangents!==se||zt.morphTargets!==Vt||zt.morphNormals!==le||zt.morphColors!==Le||zt.morphTargetsCount!==Zt||zt.numLightProbeGrids!==gs(T.state.lightProbeGridArray)?he=!0:(zt.outputColorSpace!==At||zt.toneMapping!==ve)&&(vi=!0):(he=!0,zt.__version=tt.version);let Ve=zt.currentProgram;(he===!0||vi===!0)&&(Ve=vi===!0?Ki(tt,V,et,At,ve):$n(tt,V,et),Z&&tt.isNodeMaterial&&Z.onUpdateProgram(tt,Ve,zt));let pr=!1,ii=!1,si=!1,ge=Ve.getUniforms(),We=zt.uniforms;if(C.useProgram(Ve.program)&&(pr=!0,ii=!0,si=!0),tt.id!==ot&&(ot=tt.id,ii=!0),pr||it!==b){C.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ge.setValue(H,"projectionMatrix",b.projectionMatrix),ge.setValue(H,"viewMatrix",b.matrixWorldInverse);let ze=ge.map.cameraPosition;ze!==void 0&&ze.setValue(H,cn.setFromMatrixPosition(b.matrixWorld)),N.logarithmicDepthBuffer&&ge.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ge.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),it!==b&&(it=b,ii=!0,si=!0)}if(zt.needsLights&&(sn.state.sunShadowMap.length>0&&ge.setValue(H,"sunShadowMap",sn.state.sunShadowMap,J),sn.state.directionalShadowMap.length>0&&ge.setValue(H,"directionalShadowMap",sn.state.directionalShadowMap,J),sn.state.spotShadowMap.length>0&&ge.setValue(H,"spotShadowMap",sn.state.spotShadowMap,J),sn.state.pointShadowMap.length>0&&ge.setValue(H,"pointShadowMap",sn.state.pointShadowMap,J)),et.isSkinnedMesh){ge.setOptional(H,et,"bindMatrix"),ge.setOptional(H,et,"bindMatrixInverse");let Ae=et.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ge.setValue(H,"boneTexture",Ae.boneTexture,J))}et.isBatchedMesh&&(ge.setOptional(H,et,"batchingTexture"),ge.setValue(H,"batchingTexture",et._matricesTexture,J),ge.setOptional(H,et,"batchingIdTexture"),ge.setValue(H,"batchingIdTexture",et._indirectTexture,J),ge.setOptional(H,et,"batchingColorTexture"),et._colorsTexture!==null&&ge.setValue(H,"batchingColorTexture",et._colorsTexture,J));let Mn=st.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&D.update(et,st,Ve),(ii||zt.receiveShadow!==et.receiveShadow)&&(zt.receiveShadow=et.receiveShadow,ge.setValue(H,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&V.environment!==null&&(We.envMapIntensity.value=V.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=Q0()),ii){if(ge.setValue(H,"toneMappingExposure",L.toneMappingExposure),zt.needsLights&&fa(We,si),Mt&&tt.fog===!0&&W.refreshFogUniforms(We,Mt),W.refreshMaterialUniforms(We,tt,bt,Ot,T.state.transmissionRenderTarget[b.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ae=E,ze=0;for(let In of T.state.lightProbeGridArray)In.texture!==null&&(Ae.textures[ze]=In.texture,Ae.min[ze]=In.boundingBox.min,Ae.max[ze]=In.boundingBox.max,Ae.resolution[ze]=In.resolution,Ae.intensity[ze]=In.intensity,ze++);for(let In in Ae)Ae[In].length=ze;We.probesSH.value=Ae.textures,We.probesMin.value=Ae.min,We.probesMax.value=Ae.max,We.probesResolution.value=Ae.resolution,We.probesIntensity.value=Ae.intensity}or.upload(H,ji(zt),We,J)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(or.upload(H,ji(zt),We,J),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ge.setValue(H,"center",et.center),ge.setValue(H,"modelViewMatrix",et.modelViewMatrix),ge.setValue(H,"normalMatrix",et.normalMatrix),ge.setValue(H,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Ae=tt.uniformsGroups;for(let ze=0,In=Ae.length;ze<In;ze++){let Bi=Ae[ze];Rt.update(Bi,Ve),Rt.bind(Bi,Ve)}}return Ve}function fa(b,V){b.ambientLightColor.needsUpdate=V,b.sunLights.needsUpdate=V,b.sunLightShadows.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function pa(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ct},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(b,V,st){let tt=O.get(b);tt.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),O.get(b.texture).__webglTexture=V,O.get(b.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:st,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){let st=O.get(b);st.__webglFramebuffer=V,st.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,st=0){pt=b,ct=V,j=st;let tt=null,et=!1,Mt=!1;if(b){let At=O.get(b);if(At.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(H.FRAMEBUFFER,At.__webglFramebuffer),Tt.copy(b.viewport),yt.copy(b.scissor),ne=b.scissorTest,C.viewport(Tt),C.scissor(yt),C.setScissorTest(ne),ot=-1;return}else if(At.__webglFramebuffer===void 0)J.setupRenderTarget(b);else if(At.__hasExternalTextures)J.rebindTextures(b,O.get(b.texture).__webglTexture,O.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xt=b.depthTexture;if(At.__boundDepthTexture!==Xt){if(Xt!==null&&O.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(b)}}let It=b.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);let qt=O.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?tt=qt[V][st]:tt=qt[V],et=!0):b.samples>0&&J.useMultisampledRTT(b)===!1?tt=O.get(b).__webglMultisampledFramebuffer:Array.isArray(qt)?tt=qt[st]:tt=qt,Tt.copy(b.viewport),yt.copy(b.scissor),ne=b.scissorTest}else Tt.copy(Bt).multiplyScalar(bt).round(),yt.copy(Qt).multiplyScalar(bt).round(),ne=Me;if(st!==0&&(tt=G),C.bindFramebuffer(H.FRAMEBUFFER,tt)&&C.drawBuffers(b,tt),C.viewport(Tt),C.scissor(yt),C.setScissorTest(ne),et){let At=O.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,st)}else if(Mt){let At=V;for(let It=0;It<b.textures.length;It++){let qt=O.get(b.textures[It]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+It,qt.__webglTexture,st,At)}}else if(b!==null&&st!==0){let At=O.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,At.__webglTexture,st)}ot=-1};function Oi(b){let V=O.get(b);return(V.__readFormat!==b.format||V.__readType!==b.type)&&(V.__readFormat=b.format,V.__readType=b.type,V.__formatReadable=N.textureFormatReadable(b.format),V.__typeReadable=N.textureTypeReadable(b.type)),V}this.readRenderTargetPixels=function(b,V,st,tt,et,Mt,Ft,At=0){if(!(b&&b.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=O.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It){let qt=C.getBoundFramebuffer(H.READ_FRAMEBUFFER);C.bindFramebuffer(H.READ_FRAMEBUFFER,It);try{let Xt=b.textures[At],se=Xt.format,Vt=Xt.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+At);let le=Oi(Xt);if(le.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-tt&&st>=0&&st<=b.height-et&&H.readPixels(V,st,tt,et,vt.convert(se),vt.convert(Vt),Mt)}finally{C.bindFramebuffer(H.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(b,V,st,tt,et,Mt,Ft,At=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=O.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It)if(V>=0&&V<=b.width-tt&&st>=0&&st<=b.height-et){let qt=C.getBoundFramebuffer(H.READ_FRAMEBUFFER);C.bindFramebuffer(H.READ_FRAMEBUFFER,It);let Xt=b.textures[At],se=Xt.format,Vt=Xt.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+At);let le=Oi(Xt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Le),H.bufferData(H.PIXEL_PACK_BUFFER,Mt.byteLength,H.STREAM_READ),H.readPixels(V,st,tt,et,vt.convert(se),vt.convert(Vt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),C.bindFramebuffer(H.READ_FRAMEBUFFER,qt);let ve=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Eu(H,ve,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Le),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Mt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Le),H.deleteSync(ve),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,st=0){let tt=Math.pow(2,-st),et=Math.floor(b.image.width*tt),Mt=Math.floor(b.image.height*tt),Ft=V!==null?V.x:0,At=V!==null?V.y:0;J.setTexture2D(b,0),C.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,st,0,0,Ft,At,et,Mt),C.unbindTexture()},this.copyTextureToTexture=function(b,V,st=null,tt=null,et=0,Mt=0){let Ft,At,It,qt,Xt,se,Vt,le,Le,ve=b.isCompressedTexture?b.mipmaps[Mt]:b.image;if(st!==null)Ft=st.max.x-st.min.x,At=st.max.y-st.min.y,It=st.isBox3?st.max.z-st.min.z:1,qt=st.min.x,Xt=st.min.y,se=st.isBox3?st.min.z:0;else{let ge=Math.pow(2,-et);Ft=Math.floor(b.width*ge),At=Math.floor(b.height*ge),b.isDataArrayTexture?It=ve.depth:b.isData3DTexture?It=Math.floor(ve.depth*ge):It=1,qt=0,Xt=0,se=0}tt!==null?(Vt=tt.x,le=tt.y,Le=tt.z):(Vt=0,le=0,Le=0);let we=vt.convert(V.format),Zt=vt.convert(V.type),zt;V.isData3DTexture?(J.setTexture3D(V,0),zt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(J.setTexture2DArray(V,0),zt=H.TEXTURE_2D_ARRAY):(J.setTexture2D(V,0),zt=H.TEXTURE_2D),C.activeTexture(H.TEXTURE0),C.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),C.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),C.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let sn=C.getParameter(H.UNPACK_ROW_LENGTH),he=C.getParameter(H.UNPACK_IMAGE_HEIGHT),vi=C.getParameter(H.UNPACK_SKIP_PIXELS),Ve=C.getParameter(H.UNPACK_SKIP_ROWS),pr=C.getParameter(H.UNPACK_SKIP_IMAGES);C.pixelStorei(H.UNPACK_ROW_LENGTH,ve.width),C.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ve.height),C.pixelStorei(H.UNPACK_SKIP_PIXELS,qt),C.pixelStorei(H.UNPACK_SKIP_ROWS,Xt),C.pixelStorei(H.UNPACK_SKIP_IMAGES,se);let ii=b.isDataArrayTexture||b.isData3DTexture,si=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let ge=O.get(b),We=O.get(V),Mn=O.get(ge.__renderTarget),Ae=O.get(We.__renderTarget);C.bindFramebuffer(H.READ_FRAMEBUFFER,Mn.__webglFramebuffer),C.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ze=0;ze<It;ze++)ii&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,O.get(b).__webglTexture,et,se+ze),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,O.get(V).__webglTexture,Mt,Le+ze)),H.blitFramebuffer(qt,Xt,qt+Ft,Xt+At,Vt,le,Vt+Ft,le+At,H.DEPTH_BUFFER_BIT,H.NEAREST);C.bindFramebuffer(H.READ_FRAMEBUFFER,null),C.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(et!==0||b.isRenderTargetTexture||O.has(b)){let ge=O.get(b),We=O.get(V);C.bindFramebuffer(H.READ_FRAMEBUFFER,Q),C.bindFramebuffer(H.DRAW_FRAMEBUFFER,rt);for(let Mn=0;Mn<It;Mn++)ii?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ge.__webglTexture,et,se+Mn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ge.__webglTexture,et),si?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,We.__webglTexture,Mt,Le+Mn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,We.__webglTexture,Mt),et!==0?H.blitFramebuffer(qt,Xt,qt+Ft,Xt+At,Vt,le,Vt+Ft,le+At,H.COLOR_BUFFER_BIT,H.NEAREST):si?H.copyTexSubImage3D(zt,Mt,Vt,le,Le+Mn,qt,Xt,Ft,At):H.copyTexSubImage2D(zt,Mt,Vt,le,qt,Xt,Ft,At);C.bindFramebuffer(H.READ_FRAMEBUFFER,null),C.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else si?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(zt,Mt,Vt,le,Le,Ft,At,It,we,Zt,ve.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(zt,Mt,Vt,le,Le,ve.width,ve.height,It,we,ve.data):H.texSubImage3D(zt,Mt,Vt,le,Le,Ft,At,It,we,Zt,ve):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Mt,Vt,le,Ft,At,we,Zt,ve.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Mt,Vt,le,ve.width,ve.height,we,ve.data):H.texSubImage2D(H.TEXTURE_2D,Mt,Vt,le,Ft,At,we,Zt,ve);C.pixelStorei(H.UNPACK_ROW_LENGTH,sn),C.pixelStorei(H.UNPACK_IMAGE_HEIGHT,he),C.pixelStorei(H.UNPACK_SKIP_PIXELS,vi),C.pixelStorei(H.UNPACK_SKIP_ROWS,Ve),C.pixelStorei(H.UNPACK_SKIP_IMAGES,pr),Mt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(zt),C.unbindTexture()},this.initRenderTarget=function(b){O.get(b).__webglFramebuffer===void 0&&J.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?J.setTextureCube(b,0):b.isData3DTexture?J.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?J.setTexture2DArray(b,0):J.setTexture2D(b,0),C.unbindTexture()},this.resetState=function(){ct=0,j=0,pt=null,C.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function ih(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Nn;l.morphTargetsRelative=o;let c=0;for(let f=0;f<i.length;++f){let v=i[f],h=0,_=0;if(e!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in v.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(v.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in v.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(v.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(v.morphAttributes[d]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=v.index.count;else if(v.attributes.position!==void 0)d=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0,v=[];for(let h=0;h<i.length;++h){let _=i[h].index;for(let d=0;d<_.count;++d)v.push(_.getX(d)+f);f+=i[h].attributes.position.count}l.setIndex(v)}for(let f in r){let v=pd(r[f]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,v)}for(let f in a){let v=a[f][0].length;if(v!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<v;++h){let _=[];for(let S=0;S<a[f].length;++S)_.push(a[f][S][h]);let d=pd(_);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(d)}}}return l}function pd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let v=f.isInterleavedBufferAttribute?ln:f.gpuType;if(s===-1&&(s=v),s!==v)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new on(a,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let v=l/e;for(let h=0,_=f.count;h<_;h++)for(let d=0;d<e;d++){let S=f.getComponent(h,d);o.setComponent(h+v,d,S)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var tx=new Float64Array(1),Fy=new Int32Array(tx.buffer);var F={ink:"#1D1D1F",paper:"#F6F3EA",plat:"#E7E2D5",b:"#2F5BEA",y:"#FFD21F",r:"#FF4B3A",g:"#19C25F",p:"#FF8DEA",sky:"#7CCBEE"},Sl=[["MORNING",`Prompt first,
coffee second.`,"\u671D\u3044\u3061\u3070\u3093\u306B\u3001\u65B0\u3057\u3044AI\u3092\u3055\u308F\u308B\u3002"],["BUILD",`Tool not found?
Make it.`,"\u898B\u3064\u304B\u3089\u306A\u3044\u9053\u5177\u306F\u3001\u3064\u304F\u3063\u3066\u3057\u307E\u3046\u3002"],["CRAFT",`Human
in the loop.`,"AI\u306E\u51FA\u529B\u306F\u3001\u6700\u5F8C\u306B\u4EBA\u306E\u76EE\u3067\u4ED5\u4E0A\u3052\u308B\u3002"],["OPEN",`Show
the recipe.`,"\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u306F\u3001\u305C\u3093\u3076\u898B\u305B\u308B\u3002"],["AUTOMATE",`Boring first,
to the AI.`,"\u9000\u5C48\u306A\u4F5C\u696D\u304B\u3089\u3001\u5148\u306BAI\u3078\u307E\u304B\u305B\u308B\u3002"],["SPEED",`First draft
in a week.`,"\u521D\u56DE\u30A2\u30C3\u30D7\u306F\u30011\u9031\u9593\u4EE5\u5185\u306B\u3002"],["UPDATE",`Yesterday\u2019s
best is old.`,"\u6628\u65E5\u306E\u6B63\u89E3\u3082\u3001\u4ECA\u65E5\u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3059\u308B\u3002"],["PLAY",`Play is
a feature.`,"\u904A\u3073\u5FC3\u306F\u3001\u4ED5\u69D8\u306E\u3072\u3068\u3064\u3002"],["TOGETHER",`Mania is
contagious.`,"\u5922\u4E2D\u306F\u3001\u3068\u306A\u308A\u306E\u4EBA\u306B\u3046\u3064\u308B\u3002"],["POLICY",`Stay hungry,
Stay mania.`,"\u305A\u3063\u3068\u3001\u5922\u4E2D\u3067\u3002"]],ra=[["SR","\u307E\u308F\u3059","SNS\u306E\u81EA\u52D5\u904B\u7528","\u6295\u7A3F\u306E\u753B\u50CF\u3065\u304F\u308A\u304B\u3089\u4E88\u7D04\u6295\u7A3F\u307E\u3067\u3001\u6BCE\u65E5\u307E\u308F\u308B\u4ED5\u7D44\u307F\u306B\u3002","#FFD21F"],["SR","\u307E\u308F\u3059","\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304F\u308A\u8FD4\u3057\u306E\u4F5C\u696D\u3092\u6D17\u3044\u51FA\u3057\u3066\u3001AI\u306B\u307E\u304B\u305B\u3089\u308C\u308B\u5F62\u3078\u3002","#19C25F"],["R","\u307E\u308F\u3059","\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u3042\u3061\u3053\u3061\u306E\u6570\u5B57\u3092\u96C6\u3081\u3066\u3001\u3072\u3068\u76EE\u3067\u898B\u3089\u308C\u308B\u3088\u3046\u306B\u3002","#7CCBEE"],["SSR","\u3064\u304F\u308B","\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\u4F01\u753B\u304B\u3089LP\u30FB\u52D5\u753B\u30FB\u30DF\u30CB\u30B2\u30FC\u30E0\u307E\u3067\u3001\u7A93\u53E3\u3072\u3068\u3064\u3067\u3002","#FF4B3A"],["R","\u3064\u304F\u308B","LP\u30C7\u30B6\u30A4\u30F3","\u69CB\u6210\u30FB\u30B3\u30D4\u30FC\u304B\u3089\u30D3\u30B8\u30E5\u30A2\u30EB\u3001\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u307E\u3067\u3002","#2F5BEA"],["R","\u3064\u304F\u308B","\u52D5\u753B\u4F5C\u6210","AI\u306E\u6620\u50CF\u7D20\u6750\u3068\u7DE8\u96C6\u6280\u8853\u3067\u3001\u4E00\u672C\u306E\u52D5\u753B\u306B\u3002","#FF8DEA"],["SR","\u3064\u304F\u308B","\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\u30EA\u30F3\u30AF\u3092\u958B\u304F\u3060\u3051\u3067\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3002","#19C25F"],["SR","\u3064\u304F\u308B","\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9","3D\u306E\u30D6\u30FC\u30B9\u6848\u304B\u3089\u3001\u6620\u50CF\u30FB\u30B2\u30FC\u30E0\u30FB\u51FA\u5C55LP\u307E\u3067\u3002","#FFD21F"],["SSR","\u305D\u3060\u3066\u308B","AI\u6D3B\u7528\u306E\u4F34\u8D70","\u793E\u5185\u306B\u300C\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u300D\u304C\u751F\u307E\u308C\u308B\u307E\u3067\u3001\u3068\u306A\u308A\u3067\u3002","#FF4B3A"],["R","\u305D\u3060\u3066\u308B","\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u30921\u679A\u306B\u3002\u6B21\u306E\u4F01\u753B\u306B\u3082\u6D3B\u304B\u305B\u307E\u3059\u3002","#7CCBEE"]],ps=[{id:"create",ja:"\u3064\u304F\u308B",en:"Create.",c:F.b,li:[["\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\xA5200,000\u301C"],["LP\u30C7\u30B6\u30A4\u30F3","\xA550,000\u301C"],["\u52D5\u753B\u4F5C\u6210","\xA580,000\u301C"],["\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\xA580,000\u301C"],["\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u30FB\u30A2\u30D7\u30EA","\u304A\u898B\u7A4D\u308A"]]},{id:"automate",ja:"\u307E\u308F\u3059",en:"Automate.",c:F.y,li:[["SNS\u306E\u81EA\u52D5\u904B\u7528","\u304A\u898B\u7A4D\u308A"],["\u30B3\u30F3\u30C6\u30F3\u30C4\u751F\u6210\u306E\u4ED5\u7D44\u307F\u5316","\u304A\u898B\u7A4D\u308A"],["\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304A\u898B\u7A4D\u308A"],["\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u304A\u898B\u7A4D\u308A"]]},{id:"grow",ja:"\u305D\u3060\u3066\u308B",en:"Grow.",c:F.r,li:[["AI\u6D3B\u7528\u306E\u4F34\u8D70","\u304A\u898B\u7A4D\u308A"],["\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u7D0D\u54C1\u6642"],["\u3046\u307E\u304F\u3044\u3063\u305F\u578B\u306E\u898B\u3048\u308B\u5316","\u304A\u898B\u7A4D\u308A"]]}],aa=[["07:00","\u65B0\u3057\u3044AI\u306E\u30CB\u30E5\u30FC\u30B9\u3092\u78BA\u8A8D","ok"],["07:10","SNS\u7528\u306E\u753B\u50CF\u3092\u4F5C\u6210","3 files"],["07:12","\u6295\u7A3F\u3092\u4E88\u7D04","done"],["09:00","\u65B0\u7740\u6848\u4EF6\u3092\u30C1\u30A7\u30C3\u30AF","ok"],["09:05","\u63D0\u6848\u6587\u306E\u4E0B\u66F8\u304D\u3092\u4F5C\u6210","\u8981\u78BA\u8A8D"],["12:00","\u5E83\u544A\u306E\u6570\u5B57\u3092\u96C6\u8A08","ok"],["12:02","\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u66F4\u65B0","done"],["18:00","\u4ECA\u65E5\u306E\u307E\u3068\u3081\u3092\u4F5C\u6210","sent"],["18:01","\u660E\u65E5\u306E\u6E96\u5099","ready"]],fs="https://aimania.tech",An=[{id:"omron",k:"WORK",y:"2026",t:"\u30AA\u30E0\u30ED\u30F3 \u30D5\u30A3\u30FC\u30EB\u30C9\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0 \u69D8",s:"\u5C55\u793A\u4F1ALP",i:"omron-dx2026.jpg",u:"https://socialsolution.omron.com/field-engineering/industrydx2026/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"grani",k:"WORK",y:"2026",t:"GRANI \u69D8",s:"\u516C\u5F0F\u30B5\u30A4\u30C8\u30FBEC",i:"grani-web.jpg",u:"https://grani-beauty.com/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"odjaseiki",k:"WORK",y:"2026",t:"\u30AA\u30C2\u30E4\u30BB\u30A4\u30AD \u69D8",s:"\u30D7\u30ED\u30E2\u30FC\u30B7\u30E7\u30F3\u6620\u50CF",i:"yt_guB39evxSbs.jpg",yt:"guB39evxSbs",u:"https://www.youtube.com/watch?v=guB39evxSbs",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"grani-ig",k:"AUTO",y:"2026",t:"GRANI \u69D8",s:"Instagram\u81EA\u52D5\u904B\u7528",i:null,u:"#contact",a:"\u3053\u306E\u4ED5\u7D44\u307F\u306B\u3064\u3044\u3066\u805E\u304F"},{id:"ecolead",k:"WORK",y:"2026",t:"\u30A8\u30B3\u30EA\u30FC\u30C9 \u69D8",s:"\u96C6\u5BA2\u30B5\u30A4\u30C8",i:"ecolead.jpg",u:"https://ecolead.jp/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"jci",k:"WORK",y:"2024",t:"JCI\u6771\u4EAC \u69D8",s:"75\u5468\u5E74\u8A18\u5FF5\u6620\u50CF",i:"yt_vPu_x7cImTY.jpg",yt:"vPu_x7cImTY",u:"https://www.youtube.com/watch?v=vPu_x7cImTY",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"secret",k:"SECRET",y:"\xD74",t:"\u5927\u624B\u4F01\u696D\u3055\u307E\u306E\u975E\u516C\u958B\u4E8B\u4F8B",s:"\u304A\u4F1A\u3044\u3057\u305F\u3068\u304D\u306B\u304A\u898B\u305B\u3057\u307E\u3059",i:"confidential-web.jpg",u:"#contact",a:"\u898B\u305B\u3066\u3082\u3089\u3046"},{id:"hayate",k:"PLAY",y:"",t:"\u75BE\u98A8\u5FCD\u4F1D",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"game3.jpg",u:fs+"/hayate/",a:"\u904A\u3076"},{id:"sanpai",k:"PLAY",y:"",t:"\u53C2\u62DD\u30AF\u30A8\u30B9\u30C8",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"sanpai.jpg",u:"https://claudecreative.github.io/sanpai-quest/",a:"\u904A\u3076"},{id:"salon",k:"LP",y:"SAMPLE",t:"\u7F8E\u5BB9\u30B5\u30ED\u30F3LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-salon.jpg",u:fs+"/samples/salon/",a:"\u898B\u308B"},{id:"ramen",k:"LP",y:"SAMPLE",t:"\u98F2\u98DF\u5E97LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-ramen.jpg",u:fs+"/samples/ramen/",a:"\u898B\u308B"},{id:"english",k:"LP",y:"SAMPLE",t:"\u30AA\u30F3\u30E9\u30A4\u30F3\u8B1B\u5EA7LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-english.jpg",u:fs+"/samples/english/",a:"\u898B\u308B"},{id:"recruit",k:"LP",y:"SAMPLE",t:"\u63A1\u7528LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-recruit.jpg",u:fs+"/samples/recruit/",a:"\u898B\u308B"},{id:"kicks",k:"LP",y:"SAMPLE",t:"EC\u5546\u54C1LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-kicks.jpg",u:fs+"/samples/kicks/",a:"\u898B\u308B"},{id:"fes",k:"LP",y:"SAMPLE",t:"\u30A4\u30D9\u30F3\u30C8\u544A\u77E5LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-fes.jpg",u:fs+"/samples/fes/",a:"\u898B\u308B"},{id:"jump",k:"GAME",y:"",t:"\u30B8\u30E3\u30F3\u30D7\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game4.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"puzzle",k:"GAME",y:"",t:"\u30D1\u30BA\u30EB\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game1.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"race",k:"GAME",y:"",t:"\u30EC\u30FC\u30B9\u30B2\u30FC\u30E0",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game2.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"movie",k:"MOVIE",y:"",t:"\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u52D5\u753B",s:"\u52D5\u753B",i:"video.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"app",k:"APP",y:"",t:"\u4E88\u7D04\u7BA1\u7406Web\u30A2\u30D7\u30EA",s:"\u30A2\u30D7\u30EA",i:"app.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"}],_n=[{id:"start",n:"START",t:"\u306F\u3058\u307E\u308A\u306E\u5E83\u5834",e:"Stay hungry, Stay mania.",z:4},{id:"manifesto",n:"STAGE 01",t:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",e:"Here\u2019s to the manias.",z:-26},{id:"words",n:"STAGE 02",t:"10\u306E\u3053\u3068\u3070",e:"Working with 10 words.",z:-45},{id:"gacha",n:"STAGE 03",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",e:"Turn the knob.",z:-85},{id:"services",n:"STAGE 04",t:"\u3067\u304D\u308B\u3053\u3068",e:"What we do.",z:-109},{id:"live",n:"STAGE 05",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",e:"We eat our own dogfood.",z:-137},{id:"booth",n:"STAGE 05.5",t:"3D\u30D6\u30FC\u30B9",e:"Booth, in 3D.",z:-156},{id:"works",n:"STAGE 06",t:"\u5B9F\u7E3E\u30FB\u30B5\u30F3\u30D7\u30EB",e:"All works.",z:-172},{id:"motto",n:"STAGE 07",t:"\u30E2\u30C3\u30C8\u30FC",e:"\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002",z:-237},{id:"contact",n:"GOAL",t:"\u76F8\u8AC7\u3059\u308B",e:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",z:-269}];var kt={con:0,grass:1,dirt:2,stone:3,plank:4,log:5,leaf:6,sand:7,brick:8,road:9,metal:10,water:11,gem:12,glass:13,tile:14},be=32,sh=16;function ex(){let i=11,t=()=>(i=i*16807%2147483647,i/2147483647),e=d=>{let S=Array.from({length:d*d},t);return(g,m)=>{let u=g/be*d,I=m/be*d,E=u|0,R=I|0,T=u-E,p=I-R,w=($,Z)=>S[(Z%d+d)%d*d+($%d+d)%d],B=T*T*(3-2*T),L=p*p*(3-2*p);return(w(E,R)*(1-B)+w(E+1,R)*B)*(1-L)+(w(E,R+1)*(1-B)+w(E+1,R+1)*B)*L}},n=e(4),s=e(8),r=e(5),a=Array.from({length:be*be},t),o=(d,S)=>a[(S+be)%be*be+(d+be)%be],l=(d,S)=>{let g=Array.from({length:d*d},(m,u)=>[(u%d+.15+t()*.7)*be/d,((u/d|0)+.15+t()*.7)*be/d,t()]);return(m,u)=>{let I=1e9,E=1e9,R=0;return g.forEach(T=>{let p=Math.abs(m-T[0]),w=Math.abs(u-T[1]);p=Math.min(p,be-p),w=Math.min(w,be-w);let B=Math.hypot(p,w*S);B<I?(E=I,I=B,R=T[2]):B<E&&(E=B)}),[E-I,R]}},c=l(3,1.25),f=l(5,1),v=[(d,S)=>{let g=Math.min(d,S,be-1-d,be-1-S),m=.95+.05*o(d,S)+.05*(s(d,S)-.5);return[m,m,m,g<1?.25:.8+.06*o(d,S)]},(d,S)=>{let g=.62+.34*o(d,S)+.3*(s(d,S)-.5)+.22*(n(d,S)-.5);return[g*(.96+.1*o(S,d)),g*1.04,g*.8,g]},(d,S)=>{let g=.7+.26*o(d,S)+.35*(s(d,S)-.5);return o(d*3+1,S*7)>.955?[1.35,1.38,1.42,1]:[g,g,g*.98,g]},(d,S)=>{let g=.8+.14*o(d,S)+.35*(r(d,S)-.5)+.12*(s(d,S)-.5),[m]=c(d,S),u=m<1.1?.72:1;return[g*u,g*u,g*u*1.02,g*u]},(d,S)=>{let g=S/8|0,m=S%8,u=(d+g*13)%be,I=.86+.12*Math.sin((d+g*9)*.45+s(d,S)*5+m*.9)*.5+.1*o(d>>2,S),E=m==0||u==0,R=m==4&&(u==2||u==30),T=E?.52:R?.6:1;return[I*T,I*T,I*T*.97,E?0:I]},(d,S)=>{let g=d+Math.sin(S*.5+n(d,S)*4)*1.2,m=.66+.34*Math.abs(Math.sin(g*.82))+.14*(o(d,S>>2)-.5);return[m,m,m*.96,m]},(d,S)=>{let[g,m]=f(d,S),u=.5+.62*m*Math.min(1,g/2.4+.35)+.14*o(d,S),I=g<.55&&o(d>>1,S>>1)>.35;return[u*.94,u*1.05,u*.78,I?0:.3+u*.6]},(d,S)=>{let[g,m]=f(d,S),u=.8+.1*o(d,S)+.18*(m-.5),I=g<.8?.8:1;return[u*I,u*I*.99,u*I*.96,Math.min(1,g/3)*.6+.3]},(d,S)=>{let g=S>>3,m=S&7,u=d+(g&1)*8&15,I=m==0||u==0,R=(.8+.26*o((d+(g&1)*8>>4)*5+3,g*3+1))*(.92+.16*o(d,S));return I?[.95,.93,.9,.1].map((T,p)=>p<3?T*.78:T):[R,R*.98,R*.96,.75+.1*o(d,S)]},(d,S)=>{let g=S>>4,m=d+(g?8:0)&15,u=S&15,I=m==0||u==0,R=(.84+.2*o((d+(g?8:0)>>4)*7,g*5+2))*(.9+.18*o(d,S));return I?[.55,.55,.58,.1]:[R,R,R*1.02,.7+.1*o(d,S)]},(d,S)=>{let g=Math.min(d,S,be-1-d,be-1-S),m=(d%26==3||d%26==2)&&(S%26==3||S%26==2),u=.86+.05*o(0,S)+.04*o(d,S);return m?[1.15,1.15,1.18,1]:g<1?[.6,.6,.62,0]:[u,u,u*1.02,.6]},(d,S)=>{let g=.9+.25*(s(d,S)-.5);return[g,g,g,g]},(d,S)=>{let g=.44+.12*o(d,S)+.25*(r(d,S)-.5),[m,u]=f(d,S);return u>.62&&m>1.3?[2.2+m*.25,2.2+m*.25,2.2+m*.25,1]:[g*.62,g*.62,g*.66,g]},(d,S)=>{let g=Math.min(d,S,be-1-d,be-1-S),m=(d-S+be)%be,u=m>8&&m<12||m>14&&m<16;return g<2?[1.1,1.1,1.1,1]:u?[1.15,1.18,1.2,.5]:[.82,.88,.95,.5]},(d,S)=>{let g=(d&15)==0||(S&15)==0,m=.94+.05*o(d,S)+.08*o((d>>4)*3,(S>>4)*5);return g?[.72,.72,.74,.1]:[m,m,m,.7]},(d,S)=>{let g=Math.max(Math.abs(d-15.5),Math.abs(S-15.5))+(s(d,S)-.5)*2,m=g>13.5?.55:.98+.16*Math.sin(g*1.9)+.06*o(d,S);return[m*1.15,m*1.08,m*.92,m*.7]}],h=new Uint8Array(be*be*4*sh);for(let d=0;d<sh;d++)for(let S=0;S<be;S++)for(let g=0;g<be;g++){let m=v[d](g,S),u=(d*be*be+S*be+g)*4;for(let I=0;I<3;I++)h[u+I]=Math.max(0,Math.min(255,m[I]*100));h[u+3]=Math.max(0,Math.min(255,m[3]*255))}let _=new ss(h,be,be,sh);return _.format=Bn,_.type=gn,_.wrapS=_.wrapT=Gs,_.magFilter=ye,_.minFilter=Pi,_.generateMipmaps=!0,_.anisotropy=8,_.needsUpdate=!0,_}var nx="uniform vec2 uC;attribute float aM;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;",ix="precision highp sampler2DArray;uniform sampler2DArray uA;uniform float uT;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;float gH;vec2 gG;float gR=.8,gF=.04;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}";function md(i){let t=new $e;return t.onBeforeCompile=e=>{e.uniforms.uC=i.cut,e.uniforms.uT=i.time,e.uniforms.uA={value:ex()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+nx).replace("#include <begin_vertex>",`#include <begin_vertex>
 {vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=(position+.5)*sz;vF=normal;vM=aM;vO=instanceMatrix[3].xyz-sz*.5;
 vec3 tl=abs(normal.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),bl=abs(normal.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);mat3 R3=mat3(instanceMatrix[0].xyz/sz.x,instanceMatrix[1].xyz/sz.y,instanceMatrix[2].xyz/sz.z);vTv=normalMatrix*(R3*tl);vBv=normalMatrix*(R3*bl);}
 `+rh),e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`
 varying vec3 vViewPosition;
 struct LambertMaterial{vec3 diffuseColor;float specularStrength;};
 void RE_Direct_Lambert(const in IncidentLight L,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cc,const in LambertMaterial m,inout ReflectedLight o){float nl=saturate(dot(N,L.direction));o.directDiffuse+=nl*L.color*BRDF_Lambert(m.diffuseColor);
  vec3 h=normalize(L.direction+V);float a=gR*gR,nh=saturate(dot(N,h)),nv=saturate(dot(N,V))+.05,d=nh*nh*(a*a-1.)+1.;float D_=a*a/(3.1416*d*d+1e-4),G_=1./(4.*mix(nl,1.,gR*.5)*mix(nv,1.,gR*.5)+.2);float Fr=gF+(1.-gF)*pow(1.-saturate(dot(h,V)),5.);o.directDiffuse+=min(D_*G_*Fr,3.)*nl*L.color*.55;
  if(int(vM+.5)==6){float tr=pow(saturate(dot(V,-L.direction)),2.)*.55,wr=saturate((dot(N,L.direction)+.45)/1.45);o.directDiffuse+=m.diffuseColor*(m.diffuseColor.g>m.diffuseColor.r?vec3(1.05,1.12,.45):vec3(1.1,.95,1.))*L.color*(tr*.30+wr*.10);}}
 void RE_IndirectDiffuse_Lambert(const in vec3 ir,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cc,const in LambertMaterial m,inout ReflectedLight o){o.indirectDiffuse+=ir*BRDF_Lambert(m.diffuseColor);}
 #define RE_Direct RE_Direct_Lambert
 #define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
 `).replace("#include <common>",`#include <common>
`+ix).replace("#include <color_fragment>",`#include <color_fragment>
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
if(int(vM+.5)==11){gl_FragColor.a=.5;}else if(int(vM+.5)==12){float b=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));gl_FragColor.rgb+=diffuseColor.rgb*smoothstep(.5,.9,b)*.9;}`)},t}var rh="{float hz_=instanceMatrix[3].z;float cap_=mix(80.,2.4,smoothstep(uC.x+1.5,uC.x+4.6,hz_))+uC.y;float hh_=length(instanceMatrix[1].xyz)*.5;float lo_=instanceMatrix[3].y-hh_;if(lo_>cap_)transformed*=0.;else if(instanceMatrix[3].y+hh_>cap_)transformed.y=min(transformed.y,(cap_-lo_)/(2.*hh_)-.5);}",bl=36,sx=new ke(1,1,1),wl=class{constructor(t,e){this.s=t,this.mats=e,this.c={},this.hash=new Map,this.q=new nn,this.e=new mn(0,0,0,"YXZ"),this.m=new ce,this.v=new Y,this.k=new Y,this.co=new Nt,this.n=0}key(t){return(t.g?"g":"b")+Math.floor(t.z/-bl)}mesh(t,e){let n=sx.clone();n.setAttribute("aM",new Ci(new Float32Array(e),1));let s=t[0]=="g",r=new pi(n,this.mats[s?1:0],e);return r.instanceColor=new Ci(new Float32Array(e*3),3),r.castShadow=r.receiveShadow=!s,r.count=0,r.boundingSphere=new di(new Y(0,0,-(+t.slice(1)+.5)*bl),75),r}write(t,e,n){this.q.setFromEuler(this.e.set(n.rx||0,n.ry||0,n.rz||0)),this.m.compose(this.v.set(n.x,n.y,n.z),this.q,this.k.set(n.w,n.h,n.d)),t.im.setMatrixAt(e,this.m),t.im.setColorAt(e,this.co.set(n.c)),t.im.geometry.attributes.aM.setX(e,n.m||0)}load(t){let e={};t.forEach(n=>(e[this.key(n)]||(e[this.key(n)]=[])).push(n));for(let n in e){let s=e[n],r={im:this.mesh(n,s.length+400),b:[]};this.c[n]=r,s.forEach((a,o)=>{this.write(r,o,a),a.ch=r,a.i=o,r.b.push(a),this.reg(a,1)}),r.im.count=s.length,this.s.add(r.im),this.n+=s.length}}cells(t){let e=t.ry||t.rx?Math.hypot(t.w,t.d)/2:0,n=e||t.w/2,s=e||t.d/2,r=[];for(let a=Math.floor((t.x-n)/4);a<=Math.floor((t.x+n)/4);a++)for(let o=Math.floor((t.z-s)/4);o<=Math.floor((t.z+s)/4);o++)r.push(a+","+o);return r}reg(t,e){this.cells(t).forEach(n=>{let s=this.hash.get(n);s||this.hash.set(n,s=new Set),e?s.add(t):s.delete(t)})}add(t){let e=this.key(t),n=this.c[e];if(n||(n=this.c[e]={im:this.mesh(e,400),b:[]},this.s.add(n.im)),n.b.length>=n.im.instanceMatrix.count){let s=this.mesh(e,n.b.length+1200);this.s.remove(n.im),n.im.geometry.dispose(),n.im.dispose(),n.im=s,n.b.forEach((r,a)=>this.write(n,a,r)),this.s.add(s)}return t.ch=n,t.i=n.b.length,n.b.push(t),this.write(n,t.i,t),n.im.count=n.b.length,this.dirty(n),this.reg(t,1),this.n++,t}dirty(t){t.im.instanceMatrix.needsUpdate=t.im.instanceColor.needsUpdate=t.im.geometry.attributes.aM.needsUpdate=!0}del(t){let e=t.ch;if(!e)return;let n=e.b.pop();n!==t&&(e.b[t.i]=n,n.i=t.i,this.write(e,n.i,n)),e.im.count=e.b.length,this.dirty(e),this.reg(t,0),t.ch=null,this.n--}near(t,e){return this.hash.get(Math.floor(t/4)+","+Math.floor(e/4))||[]}inside(t,e,n,s){let r=e-t.x,a=n-t.z;if(t.ry){let o=Math.cos(t.ry),l=Math.sin(t.ry),c=r*o-a*l;a=r*l+a*o,r=c}return Math.abs(r)<t.w/2+s&&Math.abs(a)<t.d/2+s}floor(t,e,n){let s=-99;for(let r of this.near(t,e)){if(r.m==11||r.rx)continue;let a=r.y+r.h/2;a<=n&&a>s&&this.inside(r,t,e,.22)&&(s=a)}return s}wall(t,e,n){for(let s=-1;s<2;s+=2)for(let r=-1;r<2;r+=2)for(let a of this.near(t+s*.7,e+r*.7))if(!(a.m==11||a.rx)&&a.y+a.h/2>n+1.32&&a.y-a.h/2<n+1.9&&this.inside(a,t,e,.62))return a;return null}ray(t,e,n,s){let r=null,a=1e9,o=new Y,l=new Y,c=new nn;for(let f in this.c){let v=-(+f.slice(1)+.5)*bl;if(!(Math.abs(v-n)>bl*1.6))for(let h of this.c[f].b){if(Math.abs(h.z-n)>34||h.z>s.z&&h.y+h.h/2>s.y)continue;o.set(t.x-h.x,t.y-h.y,t.z-h.z),l.copy(e),(h.ry||h.rx||h.rz)&&(c.setFromEuler(this.e.set(h.rx||0,h.ry||0,h.rz||0)).invert(),o.applyQuaternion(c),l.applyQuaternion(c));let _=0,d=a,S=0,g=!0;for(let m=0;m<3;m++){let u=[h.w,h.h,h.d][m]/2,I=o.getComponent(m),E=l.getComponent(m);if(Math.abs(E)<1e-7){if(Math.abs(I)>u){g=!1;break}continue}let R=(-u-I)/E,T=(u-I)/E;if(R>T&&([R,T]=[T,R]),R>_&&(_=R,S=m),T<d&&(d=T),_>d){g=!1;break}}g&&_>.01&&_<a&&h.m!=11&&(a=_,r={b:h,t:_,ax:S,s:-Math.sign(l.getComponent(S)),p:o.clone().addScaledVector(l,_)})}}return r}cell(t){let e=t.b,n=[e.w,e.h,e.d],s=n.map(v=>Math.max(1,Math.round(v))),r=n.map((v,h)=>v/s[h]),a=[t.p.x,t.p.y,t.p.z];a[t.ax]-=t.s*.02;let o=a.map((v,h)=>Math.min(s[h]-1,Math.max(0,Math.floor((v+n[h]/2)/r[h])))),l=new Y(...o.map((v,h)=>(v+.5)*r[h]-n[h]/2)),c=new nn().setFromEuler(this.e.set(e.rx||0,e.ry||0,e.rz||0)),f=new Y().setComponent(t.ax,t.s).applyQuaternion(c);return{n:s,sz:r,ix:o,lc:l,q:c,nr:f,c:l.clone().applyQuaternion(c).add(this.v.set(e.x,e.y,e.z)).clone()}}dig(t){let e=t.b,n=this.cell(t);this.del(e);let s={c:n.c,col:e.c,m:e.m,sz:n.sz,g:e.g};if(n.n[0]*n.n[1]*n.n[2]==1){if(Math.max(e.w,e.h,e.d)<.7){let o=[];for(let l of this.near(e.x,e.z))Math.max(l.h,l.d)<.7&&Math.abs(l.x-e.x)<.8&&Math.abs(l.y-e.y)<.7&&Math.abs(l.z-e.z)<.8&&o.push(l);o.forEach(l=>this.del(l))}return s}let r=Math.min(...n.n)>=4&&e.m!=kt.dirt&&e.m!=kt.stone,a=new Y;for(let o=0;o<n.n[0];o++)for(let l=0;l<n.n[1];l++)for(let c=0;c<n.n[2];c++){if(o==n.ix[0]&&l==n.ix[1]&&c==n.ix[2]||r&&o>0&&l>0&&c>0&&o<n.n[0]-1&&l<n.n[1]-1&&c<n.n[2]-1)continue;a.set((o+.5)*n.sz[0]-e.w/2,(l+.5)*n.sz[1]-e.h/2,(c+.5)*n.sz[2]-e.d/2).applyQuaternion(n.q);let f={x:e.x+a.x,y:e.y+a.y,z:e.z+a.z,w:n.sz[0],h:n.sz[1],d:n.sz[2],c:e.c,ry:e.ry,rx:e.rx,rz:e.rz,m:e.m,g:e.g};e.m==kt.stone&&Math.random()<.13&&(f.m=kt.gem,f.c=["#2F5BEA","#FFD21F","#FF4B3A","#19C25F","#FF8DEA","#7CCBEE"][Math.random()*6|0]),this.add(f)}return s}};var ah=7,_i=()=>(ah=ah*16807%2147483647,ah/2147483647),Ge=(i,t)=>i+(t-i)*_i(),Be=i=>i[_i()*i.length|0],Dt=i=>Math.sin(i*.026)*6*Math.min(1,Math.max(0,(-i-4)/30))*Math.min(1,Math.max(0,(i+262)/30)),Ce=i=>i>-240?0:i<-263?9:Math.floor((-240-i)/1.15+1)*.45;var gd=new ke(1,1,1);function xd(i,t){let s=[],r=0,a=new ce,o=new nn,l=new mn(0,0,0,"YXZ"),c=new Y,f=new Y,v=(N,C,k,O,J,y,x,A,U=0,z=0,W=0)=>{s.push({x:C,y:k+y/2,z:O,w:J,h:y,d:x,c:A,ry:U,rx:z,rz:W,m:N?0:r,g:N})},h=(N,C,k,O,J,y,x,A,U,z)=>v(0,N,C,k,O,J,y,x,A,U,z),_=(N,C,k,O,J,y,x,A,U,z)=>v(1,N,C,k,O,J,y,x,A,U,z),d=(N,C,k,...O)=>h(N+Dt(k),C+Ce(k),k,...O),S=(N,C,k,...O)=>_(N+Dt(k),C+Ce(k),k,...O),g=[],m=[],u=[],I=[],E=[],R=[],T=new zr,p=N=>{let C=T.load("img/"+N);return C.colorSpace=an,C.anisotropy=8,C},w=t.hi||4,B=(N,C,k)=>{let O=Math.min(w,2048/Math.max(N,C)),J=document.createElement("canvas");J.width=Math.round(N*O),J.height=Math.round(C*O);let y=J.getContext("2d");y.scale(J.width/N,J.height/C),k(y,N,C);let x=new Ri(J);return x.colorSpace=an,x.anisotropy=8,x.userData={x:y,fn:k},x},L=(N,C,k,O,J,y,x=0,A=1,U=i)=>{let z=new xe(new Hn(J,y),new Vn({map:N,color:new Nt(A,A,A)}));return z.position.set(C,k,O),z.rotation.order="YXZ",z.rotation.y=x,U.add(z),u.push(z),z},$=(N,C,k)=>{let O=N.material.map,J=()=>{let y=O.image;if(!y||!y.width)return;let x=y.width/y.height;if(Math.abs(x-4/3)<.02&&/yt_/.test(y.src||O.userData.src||"")){O.repeat.set(C/(16/9),.75),O.offset.set((1-C/(16/9))/2,.125);return}x>C?(O.repeat.set(C/x,1),O.offset.set((1-C/x)/2,0)):(O.repeat.set(1,x/C),O.offset.set(0,k?1-x/C:(1-x/C)/2))};if(O.image&&O.image.width)J();else{let y=setInterval(()=>{O.image&&O.image.width&&(J(),clearInterval(y))},200)}},Z=(N,C,k,O,J,y,x,A=F.ink,U=1.02,z=0)=>{let W=Math.cos(z)*.28;h(C-Math.sin(x)*W,k-Math.sin(z)*.28-y/2-.3,O-Math.cos(x)*W,J+.6,y+.6,.4,A,x,-z);let lt=L(p(N),C,k,O,J,y,x,U);return lt.rotation.x=-z,$(lt,J/y,!0),lt},G=(N,C,k,O,J,y,x,A={})=>{let U=Math.round(J*24),z=Math.round(y*24);return h(C-Math.sin(x)*.2,k-y/2-.15,O-Math.cos(x)*.2,J+.3,y+.3,.3,A.fr||F.ink,x),L(B(U,z,W=>{W.fillStyle=A.bg||F.ink,W.fillRect(0,0,U,z),W.fillStyle=A.fg||"#fff",W.textAlign="center",W.textBaseline="middle";let lt=A.v?[...N]:N.split(`
`),X=A.font||"DotGothic16",K=A.px||Math.min(z/(lt.length*1.25),A.v?U*.8:999);if(W.font=`${A.st||""} ${K}px '${X}'`,!A.v)for(;K>8&&Math.max(...lt.map(dt=>W.measureText(dt).width))>U*.9;)K--,W.font=`${A.st||""} ${K}px '${X}'`;lt.forEach((dt,gt)=>W.fillText(dt,U/2,z/2+(gt-(lt.length-1)/2)*K*1.16+1))}),C,k,O,J,y,x,A.k||1)},Q=(N,C,k,O,J,y,x,A,U,z)=>{let W=document.createElement("canvas"),lt=W.getContext("2d",{willReadFrequently:!0});lt.font=C.replace("PX",k);let X=Math.ceil(lt.measureText(N).width)+8;W.width=X,W.height=k*1.6|0,lt.font=C.replace("PX",k),lt.textBaseline="alphabetic",lt.fillText(N,4,k*1.15);let K=lt.getImageData(0,0,X,W.height).data,dt=0;for(let gt=0;gt<W.height;gt++)for(let D=0;D<X;)if(K[(gt*X+D)*4+3]>110){let at=D;for(;at<X&&K[(gt*X+at)*4+3]>110;)at++;let ht=at-D;(z?_:h)(O+(D+ht/2-X/2)*x,J+(k*1.15-gt)*x,y,ht*x,x,A,typeof U=="function"?U((D+ht/2)/X):U),D=at,dt++}else D++;return X*x},rt=["#789A48","#6F9142","#82A352"],ct=["#96714C","#8D6844","#9E7A55"],j=["#8B8E95","#81848C","#969aa1"],pt=(N,C)=>{let k=(A,U)=>{let z=Math.sin(A*127.1+U*311.7)*43758.5;return z-Math.floor(z)},O=Math.floor(N),J=Math.floor(C),y=N-O,x=C-J;return(k(O,J)*(1-y)+k(O+1,J)*y)*(1-x)+(k(O,J+1)*(1-y)+k(O+1,J+1)*y)*x},ot=(N,C)=>{let k=Math.abs(N);return C<-77||k<9.5||C<-22&&C>-44||N<0&&C<0&&C>-15||k<13&&C>-8&&C<2?0:Math.floor(pt(N*.13+9,C*.11+40)*2.9)},it=[];for(let N=24;N>-298;N-=2){let C=N>-168?20+Math.sin(N*.13)*2.5+_i()*2:N>-238?25:N>-264?13+_i()*2:17+Math.sin(N*.3)*2+_i()*2,k=Dt(N-1),O=Ce(N-1),J=N>10?(24-N)*1.2+8:N<-284?(N+298)*1.2+4:99,y=Math.min(C,J),x=N<=-36&&N>-42||N<=-160&&N>-166;for(let A=-26;A<26;A+=2){let U=Math.abs(A+1);if(U>y)continue;let z=U<(N<-43&&N>-79?5:N>-168?3.2:N>-238?6.2:4),W,lt=x?0:ot(A+1,N-1),X=0;N>-78?z?(W=Be(["#D9C9A3","#D2C199","#DFD0AD"]),r=kt.sand):(W=Be(rt),r=kt.grass,X=1):N>-104?(W=N/2+A/2&1?"#3E68EE":"#2F5BEA",r=kt.tile):N>-134?(W=Be(z?["#CDBF9F","#C6B796"]:["#B9AE98","#B0A58F"]),r=z?kt.road:kt.sand):N>-152?(W=z?"#BDB4A2":Be(["#8F969F","#878E98"]),r=kt.road):N>-168?(W=z?"#CFC4AE":Be(["#A997C6","#A08DBE"]),r=kt.tile):N>-238?(W=U<4.2?Be(["#3A3C46","#35373F","#40424D"]):A<0?Be(["#7A6A58","#74644F"]):Be(["#566A86","#4F6380"]),r=U<4.2?kt.road:kt.tile):N>-264?(W=z?N/2&1?"#EFEBDF":"#DDD7C8":Be(["#4C6B8F","#55769B"]),r=kt.tile):z?(W=Be(["#D8C59A","#D1BD90"]),r=kt.sand):(W=Be(rt),r=kt.grass,X=1);let K=A+1+k,dt=N-1,gt=O+lt;if(x){if(X=0,r=kt.water,h(K,O-1.2,dt,2,1,2,"#2F86B8"),U>y-2){let ht=Math.sign(A+1);h(K+ht*1.2,O-24,dt,.5,23.8,1.9,"#4FA3CF")}gt=O-1.2,r=kt.sand,W="#C9B78C"}h(K,gt-1,dt,2,1,2,W),r=kt.dirt,h(K,gt-3,dt,2,2,2,Be(ct)),r=kt.stone;let D=y-U,at=Math.max(1,Math.min(9,Math.round(D*.55+Ge(0,3))));if(h(K,gt-3-at,dt,2,at,2,Be(j)),_i()<.35&&h(K,gt-5-at,dt,1,2,1,Be(j)),X){for(let ht=0;ht<3;ht++)_i()<.62&&it.push([K+Ge(-.85,.85),gt,dt+Ge(-.85,.85),Ge(.55,1.05)]);U>8&&_i()<.075&&Tt(K,gt,dt)}}x&&(r=kt.plank,h(k,O,N-1,8.4,.25,1.9,"#B07A45"),[-4.2,4.2].forEach(A=>{h(A+k,O,N-1,.3,1.3,.3,"#7C5232"),h(A+k,O+1.1,N-1,.25,.25,2,"#7C5232")}))}function Tt(N,C,k){r=0;for(let O=0;O<3;O++){let J=N+Ge(-.8,.8),y=k+Ge(-.8,.8);h(J,C,y,.07,.5,.07,"#4F8A34"),h(J,C+.46,y,.26,.2,.26,Be(["#D8402F","#F0C21A","#EE86C8","#F4F2EA"]))}}let yt=[["#56813B","#628E45","#4C7534"],["#426B39","#4D7843","#3B6133"]],ne=["#F0A3C4","#F6B7D2","#E890B6"],ut=(N,C,k=1,O)=>{let J=Math.round(N+Dt(C))+.5,y=Ce(C)+ot(N,C);C=Math.round(C)+.5;let x=O?ne:Be([yt[0],yt[1],yt[0],ne]),A=Math.round(3+k*1.6);r=kt.log,h(J,y,C,1,A,1,"#7A5234"),r=kt.leaf;let U=k>1.25?3:2;for(let z=0;z<U+2;z++){let W=z==0||z<U?U:U+1-z;for(let lt=-W;lt<=W;lt++)for(let X=-W;X<=W;X++)!lt&&!X&&z<2||Math.abs(lt)==W&&Math.abs(X)==W&&(W<2||_i()<.75)||U==3&&Math.hypot(lt,X)>3.3||W>1&&Math.abs(lt)<W&&Math.abs(X)<W&&z>0&&z<U-1||h(J+lt,y+A-1+z-(U>2?1:0),C+X,1,1,1,Be(x))}},St=(N,C,k=1)=>{let O=Math.round(N+Dt(C))+.5,J=Ce(C)+ot(N,C);C=Math.round(C)+.5;let y=["#3F6B49","#375F40","#487552"];r=kt.log,h(O,J,C,1,3,1,"#5E4029"),r=kt.leaf;let x=Math.round(6*k);for(let A=0;A<x;A++){let U=A==x-1?0:Math.max(0,Math.round((x-A)*.42)-(A&1));for(let z=-U;z<=U;z++)for(let W=-U;W<=U;W++)Math.abs(z)+Math.abs(W)<=U+(U>1?1:0)&&(A>2||z||W)&&h(O+z,J+2+A,C+W,1,1,1,Be(y))}};[[-12,14],[13,12],[-16,6],[16,2],[-15,-2],[14.5,-8],[-16,-13],[14,-20],[-13,-31],[-14,-47],[14,-51],[-15,-60],[15,-64],[-13,-72],[13,-74],[-17,20],[8,19]].forEach(([N,C],k)=>k%3==2?St(N,C,1.25):ut(N,C,Ge(1,1.4))),[[-14,-52],[14,-57],[-14,-66],[18,-57],[-19,-56]].forEach(([N,C])=>St(N,C,1));let Lt=(N,C,k="#FFE9A8")=>{r=kt.metal,d(N,0,C,.8,.4,.8,F.ink),d(N,.4,C,.26,3.5,.26,F.ink),d(N,3.8,C,.9,.18,.9,F.ink),S(N,3.95,C,.62,.7,.62,k),d(N,4.65,C,.9,.18,.9,F.ink),r=0};for(let N=14;N>-162;N-=13)N<-34&&N>-106||(Lt(-6.3,N),Lt(6.3,N-6));let Ot=(N,C,k)=>{r=kt.plank;for(let O=C;O>k;O-=1.6)d(N,0,O,.3,1.1,.3,"#fff"),d(N,.65,O-.8,.18,.22,1.6,"#fff")};Ot(-9.6,-46,-76),Ot(9.6,-46,-76),r=0;let bt=(N,C,k)=>{r=kt.metal,d(N,0,C,1,1.1,1,k),d(N,.35,C,1.06,.2,1.06,F.ink)};[[-44,-6,-20,5],[46,-9,-62,6],[-48,2,-104,6],[50,-2,-140,5],[-46,4,-262,6],[44,8,-282,5]].forEach(([N,C,k,O])=>{for(let J=-O;J<=O;J+=2)for(let y=-O;y<=O;y+=2){let x=Math.hypot(J,y);if(x>O)continue;r=kt.grass,h(N+J,C,k+y,2,1,2,Be(rt));let A=(O-x)*1.1+1;r=x>O*.5?kt.dirt:kt.stone,h(N+J,C-A,k+y,2,A,2,Be(r==kt.dirt?ct:j))}r=kt.log,h(N,C+1,k,1,3,1,"#7A5234"),r=kt.leaf,h(N,C+3,k,4,2,4,"#4F8A34"),h(N,C+5,k,2,1,2,"#5A9A3C")}),r=0;let Et=new Je;i.add(Et);{let N=new ke(1,1,1),C=new $e({color:"#fff",emissive:"#fff",emissiveIntensity:.18}),k=new pi(N,C,260),O=0;for(let J=0;J<44&&O<255;J++){let y=J%3?Ge(13,32):Ge(-24,-14),x=Ge(30,-320),A=Be([-1,1])*Ge(26,95);y>0&&A>0&&(A=-A-10);let U=Ge(1,2.4);[[0,0,0,7,1.6,4],[1,1.2,0,4.4,1.6,3],[-1.6,.8,.5,2.6,1.4,2.6],[3,.3,-.6,3,1.2,2.4]].forEach(z=>{a.compose(c.set(A+z[0]*U,y+z[1]*U,x+z[2]*U),o.identity(),f.set(z[3]*U,z[4]*U,z[5]*U)),k.setMatrixAt(O++,a)})}k.count=O,k.frustumCulled=!1,Et.add(k),Et.userData.mat=C}Q("AI mania","italic 500 PXpx 'EB Garamond'",56,Dt(-18),8.9,-18,.066,.6,F.ink),[-9.4,9.4].forEach(N=>{r=kt.brick,d(N,0,-18,1.5,9.2,1.5,"#F2EEE2"),r=0,d(N,9.2,-18,2,.5,2,F.ink),d(N,0,-18,2,.6,2,F.ink),[F.b,F.y,F.r,F.g,F.p].forEach((C,k)=>d(N,1.6+k*1.4,-18,1.56,.45,1.56,C))}),d(0,8.7,-18,19.4,.55,1,"#F6F3EA"),[F.b,F.y,F.r,F.g,F.p].forEach((N,C)=>d(-7.76+C*3.88,8.35,-18,3.88,.4,1.05,N));{let k=-9.6+Dt(-7),O=.5,J=(lt,X,K)=>[k+lt*Math.cos(O)+K*Math.sin(O),X,-7-lt*Math.sin(O)+K*Math.cos(O)],y=(lt,X,K,dt,gt,D,at)=>{let ht=J(lt,X,K);h(ht[0],ht[1],ht[2],dt,gt,D,at,O)};y(0,0,0,6.6,.7,5.2,"#CFC8B8"),y(0,.7,0,6.2,7.2,5,"#E7E2D5"),y(0,7.9,-.2,5.6,.35,4.4,"#DAD3C3"),y(0,3,2.45,5.2,4.2,.25,"#CFC8B8"),y(0,3.25,2.5,4.7,3.7,.25,F.ink),y(1.3,1.55,2.5,2.4,.28,.2,F.ink),[F.b,F.y,F.r,F.g,F.p].forEach((lt,X)=>y(-2.3+X*.22,1.4,2.52,.22,.5,.15,lt));let x=B(120,92,()=>{}),A=J(0,5.1,2.66),U=L(x,A[0],A[1],A[2],4.4,3.4,O,1.05),z=x.userData.x,W=0;I.push((lt,X,K)=>{K(-7,60)&&(W+=X,!(W<.25)&&(W=0,z.fillStyle="#fff",z.fillRect(0,0,120,92),z.fillStyle=F.ink,z.font="14px 'DotGothic16'",z.textAlign="center",z.strokeStyle=F.ink,z.lineWidth=.5,[["hello, mania.",30],["\u4ECA\u65E5\u306EAI\u306F",52],["\u4F55\u3092\u3059\u308B\uFF1F",68]].forEach(dt=>{z.fillText(dt[0],60,dt[1]),z.strokeText(dt[0],60,dt[1])}),lt%1<.5&&z.fillRect(56,75,8,9),x.needsUpdate=!0))}),m.push([k,-7,4])}G("MANIA WORLD",Dt(-2)+9.8,3.2,-3,5.4,1.5,-.45,{bg:F.y,fg:F.ink}),d(8.1,0,-3.35,.3,2.6,.3,F.ink),d(11,0,-4.3,.3,2.6,.3,F.ink),bt(7,8,F.r),bt(8.2,8.6,F.y),bt(-7,9,F.b),r=0;{h(Dt(-31)+12.4,0,-31-3.1,.8,9.6,.8,F.ink),h(Dt(-31)-0+20.9,0,-31-3.4,.8,9.6,.8,F.ink);let C=B(320,200,(O,J,y)=>{O.fillStyle="#1D1D1F",O.fillRect(0,0,J,y),O.strokeStyle="#2c2c30";for(let A=0;A<J;A+=16)O.beginPath(),O.moveTo(A,0),O.lineTo(A,y),O.stroke();for(let A=0;A<y;A+=16)O.beginPath(),O.moveTo(0,A),O.lineTo(J,A),O.stroke();O.fillStyle="#fff",O.font="italic 50px 'EB Garamond'",O.fillText("Here\u2019s to",18,58),O.fillText("the manias.",18,104);let x=[F.b,F.y,F.r,F.g,F.p];for(let A=0;A<64;A++)O.fillStyle="#8a8a8a",A%2==0&&O.fillRect(A*5,150-A*.12,3,3),O.fillStyle=x[Math.min(4,A/13|0)],O.fillRect(A*5,Math.max(8,182-Math.pow(A/10,2.55)*1.35),5,4)}),k=Dt(-31)+16.6;h(k-.08,2.9,-31-1.95,10.9,7,.5,F.ink,-.2),L(C,k,6.4,-31-1.6,10.3,6.4,-.2,1.05);for(let O=0;O<3;O++)for(let J=0;J<4;J++)d(10+J*1.8,0,-22-O*2,1.2,.6,.7,Be([F.r,F.b,F.y]));m.push([k,-32,6])}let de=[];Sl.forEach((N,C)=>{let k=-45.2-C*3.5,O=C%2?1:-1,J=Dt(k)+O*6.9,y=-O*.46,x=new Je;x.position.set(J,2.55,k),x.rotation.order="YXZ",x.rotation.y=y,x.rotation.x=-.24;let A=lt=>B(180,200,(X,K,dt)=>{X.fillStyle=lt?"#14151B":"#F8F4EA",X.fillRect(0,0,K,dt);let gt=[F.b,F.y,F.r,F.g,F.p][C%5];if(X.fillStyle=gt,X.fillRect(0,0,K,16),X.fillStyle=lt?"#7CCBEE":F.ink,X.font="20px 'DotGothic16'",X.fillText("No."+(C+1),12,46),X.fillStyle=lt?gt:"#5A5A5A",X.fillText(N[0],K-12-X.measureText(N[0]).width,46),lt){X.fillStyle="#C3E88D",X.font="16px 'DotGothic16'";let D=N[2],at=102;for(let ht=0;ht<D.length;ht+=8)X.fillText(D.slice(ht,ht+8),11,at),at+=22;X.fillStyle="#19C25F",X.fillText("\u25CF running",11,186)}else{X.fillStyle=F.ink;let D=44,at=N[1].split(`
`);for(X.font=`italic 500 ${D}px 'EB Garamond'`;Math.max(...at.map(ht=>X.measureText(ht).width))>K-22;)D--,X.font=`italic 500 ${D}px 'EB Garamond'`;X.strokeStyle=F.ink,X.lineWidth=.7,at.forEach((ht,vt)=>{X.fillText(ht,11,118+vt*42),X.strokeText(ht,11,118+vt*42)})}}),U=new xe(new ke(3.8,4.2,.3),new $e({color:F.ink}));U.castShadow=!0,x.add(U);let z=new xe(new Hn(3.6,4),new Vn({map:A(0)}));z.position.z=.16;let W=new xe(new Hn(3.6,4),new Vn({map:A(1)}));W.position.z=-.16,W.rotation.y=Math.PI,x.add(z,W),i.add(x),h(J,0,k,1.4,.45,1.4,F.ink),de.push({g:x,z:k,ry:y,on:!1,t:0,x:J}),m.push([J,k,1.5])});let Bt={};{let C=Dt(-95)-9;r=kt.metal;let k=new Je;k.position.set(C-0,0,-95),i.add(k),h(C,0,-95,11,.6,9,F.ink),h(C,.6,-95,10,.4,8,"#fff"),h(C,1,-95,7.4,6,6,F.r),h(C,7,-95,8,.5,6.6,F.ink),[-3.7,3.7].forEach(A=>[-3,3].forEach(U=>h(C+A,7.5,-95+U,.35,6,.35,F.ink))),h(C,13.5,-95,8,.5,6.6,F.ink),h(C,14,-95,6.4,1,5.2,F.r),h(C,15,-95,2.2,1.2,2.2,F.y),h(C,7.5,-98,7.2,6,.15,"#CFE0FF"),h(C+1.9,1.7,-95+3.05,2.6,2.3,.3,F.ink),h(C+1.9,1.4,-95+3.6,3,.3,1.4,F.ink),G("AI MANIA \xA50",C-1.6,6.05,-95+3.2,3.3,.8,0,{bg:F.y,fg:F.ink}),G("\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",C,10.6+4,-95+3.6,6,1.1,0,{bg:F.ink,fg:F.y});let O=new Je;O.position.set(C-1.6,3.7,-95+3.25);let J=new xe(new Qs(1.35,1.35,.4,8),new $e({color:"#fff"}));J.rotation.x=Math.PI/2;let y=new xe(new ke(.55,2.3,.5),new $e({color:F.ink}));y.position.z=.4,O.add(J,y),i.add(O),Bt.knob=O;let x=A=>{let U=new Or(.85,1),z=U.attributes.position.count,W=new Float32Array(z*3),lt=new Nt(A),X=new Nt("#fff");for(let K=0;K<z;K+=3){let gt=(U.attributes.position.getY(K)+U.attributes.position.getY(K+1)+U.attributes.position.getY(K+2))/3>0?lt:X;for(let D=0;D<3;D++)W[(K+D)*3]=gt.r,W[(K+D)*3+1]=gt.g,W[(K+D)*3+2]=gt.b}return U.setAttribute("color",new on(W,3)),new xe(U,new tr({vertexColors:!0,flatShading:!0,roughness:.22}))};Bt.balls=[];for(let A=0;A<34;A++){let U=x([F.b,F.y,F.r,F.g,F.p,F.sky][A%6]);U.position.set(C+Ge(-2.8,2.8),8.4+Math.floor(A/9)*1.25+Ge(0,.3),-95+Ge(-2,2.2)),U.rotation.set(Ge(0,6),Ge(0,6),0),U.userData.p=U.position.clone(),U.castShadow=!0,i.add(U),Bt.balls.push(U)}Bt.drop=x(F.y),Bt.drop.visible=!1,i.add(Bt.drop),Bt.pos=new Y(C,0,-95),Bt.cg=x,m.push([C,-95,5.6]),[[15,-82],[16.5,-90],[15.5,-98],[-17,-81]].forEach(([A,U],z)=>{let W=A+Dt(U);h(W,0,U,3.4,.5,3.4,F.ink),h(W,.5,U,2.8,3,2.8,[F.y,F.p,F.g,F.sky][z]),h(W,3.5,U,3.2,.3,3.2,F.ink),h(W,3.8,U,2.6,2.4,2.6,"#CFE0FF"),h(W,6.2,U,3.2,.4,3.2,F.ink),G("\u30AC\u30C1\u30E3",W,1.9,U+1.6,2.2,.9,0,{bg:F.ink,fg:"#fff"})});for(let A=0;A<10;A++)S(-10.6,.02,-79-A*2.5,.5,.1,.5,F.y),S(10.6,.02,-79-A*2.5,.5,.1,.5,F.y)}let Qt=(N,C,k,O,J,y=0,x="#FFE3A0")=>_(N,C,k,O,J,.12,x,y);ps.forEach((N,C)=>{r=kt.metal;let k=[-114,-121,-128][C],O=[-1,1,-1][C],J=O*13,y=J+Dt(k),x=O*-0,A={0:"#2448BD",1:"#E0B400",2:"#D63A2B"}[C];h(y,0,k,10.4,.5,7.4,F.ink),r=kt.brick,h(y,.5,k,9.6,6,6.6,"#F2EEE2"),r=kt.metal,h(y,.5,k,9.7,.6,6.7,N.c);for(let z=0;z<4;z++)h(y-3.6+z*2.4,6.5,k,2.4,1,6.6,A),h(y-3+z*2.4,7.5,k,1.2,.8,6.6,N.c);[-3.2,-1.1].forEach(z=>Qt(y+z*1+(O<0?-.4:.4),2.6,k+3.36,1.5,1.7)),[-1.8,.6].forEach(z=>Qt(y-O*4.86,2.6,k+z,1.5,1.7,Math.PI/2)),h(y+O*3.2,6.5,k-1.6,1.5,6.4,1.5,N.c),h(y+O*3.2,11.4,k-1.6,1.6,.7,1.6,"#fff"),h(y+O*3.2,12.9,k-1.6,1.8,.4,1.8,F.ink),G(N.ja,y-O*1,5.35,k+3.6,4.6,1.9,0,{bg:N.c,fg:C==1?F.ink:"#fff",font:"Shippori Mincho",st:"700"}),G(N.en,y-O*1,9.6,k+.4,5.2,1.5,0,{bg:F.ink,fg:"#fff",font:"EB Garamond",st:"italic"}),h(y-O*1,7.6,k+.2,.3,1.4,.3,F.ink);let U=y-O*7.2;h(U,0,k,1.8,.8,6.4,F.ink),h(U,.8,k,1.5,.12,6.4,"#5a5a62");for(let z=0;z<3;z++){let W=new xe(gd,new $e({color:[N.c,"#fff",F.ink][z]}));W.scale.setScalar(0),W.castShadow=!0,i.add(W),I.push((lt,X,K)=>{if(!K(k,60))return;let dt=(lt*.9+z*2.1)%6.3;W.position.set(U,1.4,k-3.1+dt),W.scale.setScalar(dt<.4?dt/.4*.9:dt>5.9?(6.3-dt)/.4*.9:.9)})}Me(y+O*3.2,13.4,k-1.6),m.push([y,k,6])});function Me(N,C,k){let O=[];for(let J=0;J<5;J++){let y=new xe(gd,new $e({color:"#fff",emissive:"#fff",emissiveIntensity:.15}));y.visible=!1,i.add(y),O.push(y)}I.push((J,y,x)=>{let A=x(k,75);O.forEach((U,z)=>{if(U.visible=A,!A)return;let W=(J*.22+z/5)%1;U.position.set(N+Math.sin(W*5+z)*.7+W*2,C+W*6,k),U.scale.setScalar(.5+W*2*(1-W*.55)),U.rotation.y=W*3})})}G("CREATE \u25B6 AUTOMATE \u25B6 GROW",Dt(-106),8.4,-106.5,12,1.2,0,{bg:F.ink,fg:F.y}),d(-7,0,-106.6,.6,9.4,.6,F.ink),d(7,0,-106.6,.6,9.4,.6,F.ink),d(0,9,-106.6,14.6,.4,.6,F.ink),r=kt.metal;{let C=Dt(-144)+12.6;h(C,0,-144,9,.5,7,F.ink),h(C,.5,-144,8.2,7.4,6.2,"#23242C"),h(C,7.9,-144,8.8,.5,6.8,F.ink),h(C,8.4,-144,3,1.4,3,"#3a3c48"),h(C,9.8,-144,.3,4.6,.3,F.ink),_(C,14.2,-144,.8,.8,.8,F.r),[1.4,2.6].forEach((A,U)=>h(C,10.6+U*1.4,-144,A==1.4?3:2,.2,.2,F.ink));let k=B(210,150,()=>{});L(k,C-.4,4.7,-144+3.2,6.6,4.7,-0,1.15);let O=k.userData.x,J=6,y=1;I.push((A,U,z)=>{y+=U,!(!z(-144,60)||y<.9)&&(y=0,J=J>aa.length+2?6:J+1,O.fillStyle="#0A0C11",O.fillRect(0,0,210,150),O.fillStyle="#E7E2D5",O.fillRect(0,0,210,16),O.fillStyle=F.ink,O.font="13px 'DotGothic16'",O.textAlign="left",O.fillText("mania_daily.log",8,13),O.font="11px 'DotGothic16'",aa.slice(Math.max(0,J-7),J).forEach((W,lt)=>{let X=34+lt*16;O.fillStyle="#7CCBEE",O.fillText(W[0],6,X),O.fillStyle="#fff",O.fillText(W[1].slice(0,11),44,X),O.fillStyle=W[2]=="\u8981\u78BA\u8A8D"?F.y:F.g,O.fillText(W[2],166,X)}),k.needsUpdate=!0)});for(let A=0;A<3;A++)for(let U=0;U<5;U++)_(C-4.2,1.4+U*1.2,-146+A*2,.14,.5,.9,Be([F.g,F.sky,F.y,F.p]));G("\u25CF running",C-.4,9.35,-144+3.7,4,1,0,{bg:F.g,fg:"#fff"}),m.push([C,-144,5.6]);let x=Dt(-144)-13;for(let A=0;A<3;A++){h(x+Ge(-1,1),0,-137-A*3.4,3,3.6+A%2,2.2,"#2C2E38");for(let U=0;U<5;U++)for(let z=0;z<3;z++)_(x-.9+z*.9,.7+U*.65,-137-A*3.4+1.14,.5,.24,.1,Be([F.g,F.sky,F.y,F.r]))}m.push([x,-144,4.4])}r=kt.tile;{let C=Dt(-157.5)-13;h(C,0,-157.5,11,.35,8,"#fff"),h(C,.35,-157.5,10.6,.1,7.6,F.b),h(C,.4,-157.5-3.6,10.6,7,.5,"#F6F3EA"),h(C-5.1,.4,-157.5,.5,7,7.6,"#F6F3EA"),h(C,7.4,-157.5,10.8,.9,7.8,F.b),h(C+5,.4,-157.5+3.4,.6,7,.6,F.ink),Z("booth-3d.jpg",C+.6,4.1,-157.5-3.2,7.2,4.4,0,F.ink),G("Booth, in 3D.",C,7.86,-157.5+4.05,7,.86,0,{bg:F.b,fg:"#fff",font:"EB Garamond",st:"italic",fr:F.b}),h(C+2,.4,-157.5+1.6,3,1.6,1.2,"#fff"),h(C+2,2,-157.5+1.6,3.2,.2,1.4,F.ink),h(C-2.4,.4,-157.5+1.2,1.2,1,1.2,F.y),[-3,0,3].forEach(k=>_(C+k,7.2,-157.5+3.4,.7,.25,.7,"#fff")),m.push([C,-157.5,6.2])}r=0;let Yt=N=>An.find(C=>C.id===N),Re=[],ie={},ue=["#4B4A72","#3F4B74","#54456F","#46506F"];for(let N=0;N<8;N++)[-1,1].forEach(C=>{let k=-173-N*8.6,O=6,J=[7,9.5,8,11][(N+(C>0?2:0))%4],y=Math.round(Dt(k)+C*(18.2+O/2)),x=ue[(N+(C>0?1:0))%4];r=kt.brick,h(y,0,k,O,J,7.6,x),r=kt.metal,h(y,J,k,O+.4,.5,8,F.ink),r=0;for(let A=0;A<Math.floor((J-3)/2.2);A++)for(let U=0;U<4;U++)(N*3+A*5+U*7)%4==0&&_(y-C*(O/2+.03),2.6+A*2.2,k-2.6+U*1.75,.1,1,.8,"#8A6430");m.push([y,k,4,1])});let Ee=(N,C,k,O,J,y,x,A=.24)=>{let U=Yt(N),z=Dt(k)+C,W=Math.sin(y),lt=Math.cos(y);r=kt.tile,h(z,0,k,O+1.2,.5,3.2,"#E9E4D6",y),r=kt.metal,[-.36,.36].forEach(gt=>h(z+lt*O*gt-W*.75,.5,k-W*O*gt-lt*.75,.4,2.6,.4,F.ink,y)),r=0;let X=2.55+J/2,K=U.i?Z(U.i,z,X,k,O,J,y,x,1.02,A):L(cn(),z,X,k,O,J,y,1.02);if(!U.i){K.rotation.x=-A;let gt=Math.cos(A)*.28;h(z-W*gt,X-Math.sin(A)*.28-J/2-.3,k-lt*gt,O+.6,J+.6,.4,x,y,-A)}let dt=G(U.t+`
`+U.s,z+W*1,1.42,k+lt*1,Math.min(O,7.6),1.5,y,{bg:"#fff",fg:F.ink,font:"Noto Sans JP",st:"700",fr:x});return Re.push({id:N,x:z,y:X,z:k,m:K,h:J,w:O,ry:y}),K},cn=()=>B(240,150,N=>{N.fillStyle="#FFF4C9",N.fillRect(0,0,240,150);let C=[F.y,F.p,F.sky,F.g,F.r,F.b,"#fff",F.y];for(let k=0;k<8;k++)N.fillStyle=F.ink,N.fillRect(17+k%4*53,14+(k/4|0)*54,47,47),N.fillStyle=C[k],N.fillRect(20+k%4*53,17+(k/4|0)*54,41,41);N.fillStyle=F.ink,N.font="17px 'DotGothic16'",N.fillText("AUTO POST \u25CF",18,142)});[["omron","#EDE8DA"],["grani",F.p],["odjaseiki",F.sky],["ecolead",F.g],["jci",F.y],["grani-ig",F.p],["secret","#B9B4A8"]].forEach(([N,C],k)=>Ee(N,-10.2,-177-k*9,8.4,4.9,.46,C));let Fe=(N,C,k,O,J)=>{let y=Dt(k)+O;r=kt.metal,[-3.9,3.9].forEach(x=>h(y+x,0,k-.3,.4,4.6,.4,F.ink)),r=0,G(C,y,5.6,k,8.4,1.9,0,{bg:J,fg:"#fff",font:"Noto Sans JP",st:"700",fr:"#fff"}),ie[N]={x:y,y:3.4,z:k}},Ie=(N,C,k,O)=>{let J=Yt(N),y=C+Dt(k),x=-.34;r=kt.metal,h(y,0,k,2.4,1.5,2,O,x),h(y,1.5,k,2.4,.25,2.2,F.ink,x),h(y-Math.sin(x)*.45,1.75,k-Math.cos(x)*.45,2.4,2.5,1.1,O,x),r=0;let A=Z(J.i,y+Math.sin(x)*.34,3.05,k+Math.cos(x)*.34,1.95,1.55,x,F.ink,1.15,.12);_(y-Math.sin(x)*.4,4.25,k-Math.cos(x)*.4,2.5,.5,1.2,F.y,x),Re.push({id:N,x:y,y:3.05,z:k,m:A,h:3,small:1})};Fe("g-game","\u30B2\u30FC\u30E0 5\u672C",-223.5,10.4,"#1FA9E0"),[["hayate",6.6,-215,F.b],["sanpai",10.2,-215,F.r],["jump",6.6,-220,F.g],["puzzle",10.2,-220,F.p],["race",13.8,-220,"#1FA9E0"]].forEach(N=>Ie(...N));let Ne=(N,C,k,O,J)=>{let y=Dt(k)+C,x=-.34;r=kt.tile,h(y,0,k,O+.8,.4,2,"#DCE3EE",x),r=kt.metal,h(y-Math.sin(x)*.6,.4,k-Math.cos(x)*.6,.35,2,.35,F.ink,x),r=0;let A=Z(Yt(N).i,y,1.3+J/2,k,O,J,x,"#fff",1.08,.24);Re.push({id:N,x:y,y:1.3+J/2,z:k,m:A,h:J,small:1})};Fe("g-app","\u30A2\u30D7\u30EA\u30FB\u52D5\u753B",-203.5,10.4,"#6B5BD6"),Ne("app",7.6,-198.5,4.8,3.4),Ne("movie",13.2,-198.5,4.8,3.4),Fe("g-lp","LP\u30B5\u30F3\u30D7\u30EB 6\u672C",-190.5,10.4,"#E23FA0"),[["salon",6.8,-179],["ramen",10.4,-179],["english",14,-179],["recruit",6.8,-185.5],["kicks",10.4,-185.5],["fes",14,-185.5]].forEach(N=>Ne(...N,2.8,3.7));for(let N=0;N<6;N++)h(Dt(-169.5)-5+N*2,0,-169.5,1.1,.04,3,"#F6F3EA");{let C=Dt(-168.5);[-7.4,7.4].forEach(k=>{h(C+k,0,-168.5,1.1,11,1.1,F.ink),_(C+k,1,-168.5+.6,.4,9,.1,"#FFD98A")}),h(C,11,-168.5,16.4,3.4,1.2,F.ink),Q("All works.","italic 500 PXpx 'EB Garamond'",40,C,11,-168.5+.7,.081,.3,"#FFF1C4",1),G("\u25C0 \u304A\u5BA2\u3055\u307E\u306E\u5B9F\u7E3E",C-12.4,3.4,-168.5-.4,8,1.7,0,{bg:"#E3A900",fg:F.ink,font:"Noto Sans JP",st:"700",fr:"#fff"}),G("\u30B5\u30F3\u30D7\u30EB \u25B6",C+12.4,3.4,-168.5-.4,8,1.7,0,{bg:"#1FA9E0",fg:"#fff",font:"Noto Sans JP",st:"700",fr:"#fff"}),r=kt.metal,[-15.8,-9,9,15.8].forEach(k=>h(C+k,0,-168.5-.8,.35,3.2,.35,F.ink)),r=0}for(let N=-173;N>-236;N-=3){let C=Dt(N);_(C-4.4,.02,N,.14,.06,2.2,"#FFC24D"),_(C+4.4,.02,N,.14,.06,2.2,"#4FC3F0")}["\u96A0\u3055\u306A\u3044\u3002","\u5171\u6709\u3059\u308B\u3002","\u4F38\u3070\u3059\u3002"].forEach((N,C)=>{let k=[-243,-250.5,-258][C],O=[-1,1,-1][C],J=Dt(k)+O*7.6,y=Ce(k);r=kt.stone,h(J,y-3,k,5.4,3.4,2.2,"#F6F3EA"),h(J,y+.4,k,5,.3,1.8,F.ink);let x=[F.b,F.y,F.r][C];h(J,y+.7,k-.1,.4,1,.4,F.ink),G(N,J,y+3.2,k+.2,5.6,2.6,-O*.3,{bg:"#fff",fg:F.ink,font:"Shippori Mincho",st:"700"}),h(J,y+4.65,k,5.7,.4,.6,x,-O*.3),m.push([J,k,2.6])});{let N=1,C=-8,k=[F.b,F.y,F.r,F.g,F.p];for(let O=0;O<70;O++){let J=-238-O*.42,y=O/70;N=Ce(J)+1.2+Math.pow(y,5)*17+y*2,_(Dt(J)+11+y*2.5,N,J,.8,.8+Math.pow(y,4)*4,.5,k[Math.min(4,O/14|0)])}}{let C=Dt(-279),k=Ce(-279),O=s.length,J=u.length;r=kt.tile;for(let x=0;x<3;x++)h(C,k+x*.4,-279,12-x*2,.4,10-x*2,x&1?"#E7E2D5":"#F6F3EA");r=kt.metal;let y=k+1.2;[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(x=>h(C+x[0],y,-279+x[1],.5,6,.5,F.r)),h(C,y,-279,4,.4,4,F.r),h(C,y+6,-279,4.4,1.1,4.4,F.r),h(C,y+7.1,-279,3.4,.6,3.4,F.r),h(C,y+7.7,-279,1.2,.5,1.2,F.y),h(C,y+.4,-279-1.6,3,5.6,.15,"#CFE0FF"),[-1.85,1.85].forEach(x=>[1.6,3.2,4.8].forEach(A=>h(C+x,y+A,-279,.2,.2,3.2,F.r))),G("TALK ABOUT AI",C,y+6.55,-279+2.35,3.8,.8,0,{bg:"#fff",fg:F.ink,fr:F.r}),h(C,y+.4,-279-.9,1.1,2.4,.9,F.ink),h(C,y+2.8,-279-.7,1.3,.5,1,F.y),_(C,y+5.7,-279,2.4,.3,2.4,"#FFF1C4"),[-5.4,5.4].forEach(x=>[3.6,-3.6].forEach(A=>{r=kt.metal,h(C+x,k+.4,-279+A,.8,1,.8,F.ink),_(C+x,k+1.4,-279+A,.6,.8,.6,"#FFD98A")})),m.push([C,-279,3]);{for(let A=O;A<s.length;A++){let U=s[A];U.x=C+(U.x-C)*1.42,U.z=-279+(U.z- -279)*1.42,U.y=k+(U.y-k)*1.42,U.w*=1.42,U.h*=1.42,U.d*=1.42}for(let A=J;A<u.length;A++){let U=u[A];U.position.set(C+(U.position.x-C)*1.42,k+(U.position.y-k)*1.42,-279+(U.position.z- -279)*1.42),U.scale.setScalar(1.42)}}ut(-12,-273,1.3,["#FF9EC4","#FFB3D2"]),ut(12.5,-276,1.4,["#FF9EC4","#FFB3D2"]),ut(-13,-286,1.5,["#FF9EC4","#FFC4DC"]),ut(13,-287,1.2,["#FF9EC4","#FFB3D2"]),r=0,Q("Stay hungry,","italic 500 PXpx 'EB Garamond'",60,C,k+18.6,-295,.068,.6,F.ink),Q("Stay mania.","italic 500 PXpx 'EB Garamond'",60,C,k+14.9,-295,.068,.6,F.ink)}{let N=document.createElement("canvas");N.width=N.height=64;let C=N.getContext("2d"),k=C.createRadialGradient(32,32,2,32,32,31);k.addColorStop(0,"rgba(255,255,255,.55)"),k.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=k,C.fillRect(0,0,64,64);let O=new Ri(N),J=new js({map:O,transparent:!0,depthWrite:!1,opacity:.55});[-39,-163].forEach(y=>[-1,1].forEach(x=>{for(let A=0;A<13;A++){let U=new Pr(J),z=Dt(y)+x*(22+Ge(-.5,2.5)),W=y+Ge(-3.6,3.6),lt=_i()*6,X=Ge(3.5,8),K=Ge(-25,-15);I.push(dt=>{let gt=(dt*.12+lt)%1;U.position.set(z+x*gt*4,K+gt*5,W),U.scale.setScalar(X*(.6+gt))}),i.add(U)}}))}{let N=new Qs(.46,.46,.16,8);N.rotateX(Math.PI/2);let C=new $e({color:F.y,emissive:"#FFB000",emissiveIntensity:.55,flatShading:!0}),k=[],O=(J,y,x)=>{for(let A=0;A<y;A++){let U=J-A*2;k.push([x(A)+Dt(U),1.2,U])}};O(-6,3,()=>0),O(-20,5,J=>Math.sin(J)*2),O(-37,4,()=>0),O(-50,6,J=>(J&1?1:-1)*1.6),O(-66,4,()=>0),O(-82,3,J=>(J-1)*4),O(-108,6,J=>Math.sin(J*1.2)*3),O(-136,5,()=>0),O(-160,3,()=>0),O(-242,8,()=>0),k.forEach((J,y)=>{J[1]+=Ce(J[2])+(y%7==3?1.7:0);let x=new xe(N,C);x.position.set(...J),x.castShadow=!0,i.add(x),E.push(x)})}let Kt={night:{value:0},time:{value:0},cut:{value:new Wt(1e4,0)}},H=md(Kt),Ue=new Vn;Ue.onBeforeCompile=N=>{N.uniforms.uN=Kt.night,N.uniforms.uT=Kt.time,N.uniforms.uC=Kt.cut,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);`+rh.replace("hz_=instanceMatrix[3].z","hz_=instanceMatrix[3].z+3.")),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN,uT;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
float fl=vR>.93?step(.35,fract(uT*.7+vR*9.)):1.;diffuseColor.rgb*=mix(.92,1.35+vR*.75,uN)*mix(1.,mix(.25,1.,fl),uN);`)};let _e=new wl(i,[H,Ue]);_e.load(s);{let N=document.createElement("canvas");N.width=N.height=32;let C=N.getContext("2d");for(let W=0;W<15;W++){let lt=2+W*2,X=10+W*7%19;C.fillStyle=["#86AE55","#9CC168","#769D4A","#B0CF7C"][W%4];for(let K=0;K<X;K++)C.fillRect(lt+Math.round(Math.sin(W*2.1)*K*K*.012),31-K,K>X*.6?1:2,1)}let k=new Ri(N);k.colorSpace=an,k.magFilter=ye;let O=new Hn(1,1).translate(0,.5,0),J=O.clone().rotateY(Math.PI/2),y=ih([O,J]),x=y.attributes.normal;for(let W=0;W<x.count;W++)x.setXYZ(W,0,1,0);let A=new $e({map:k,alphaTest:.5,side:Xn});A.onBeforeCompile=W=>{W.uniforms.uT=Kt.time,W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 q_=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(uT*1.7+q_.x*.6+q_.z*.4),cos(uT*1.3+q_.x*.5))*.10*position.y;}`)};let U=new pi(y,A,it.length);it.forEach((W,lt)=>{a.compose(c.set(W[0],W[1],W[2]),o.setFromEuler(l.set(0,lt*1.3,0)),f.set(W[3],W[3]*.8,W[3])),U.setMatrixAt(lt,a)}),U.frustumCulled=!1,i.add(U);let z=new ce().makeScale(0,0,0);_e.mow=(W,lt,X)=>{let K=0;it.forEach((dt,gt)=>{dt[3]&&Math.abs(dt[0]-W)<.55&&Math.abs(dt[2]-X)<.55&&Math.abs(dt[1]-lt)<.9&&(dt[3]=0,U.setMatrixAt(gt,z),K++)}),K&&(U.instanceMatrix.needsUpdate=!0)}}return{groups:ie,pins:g,solids:m,boards:u,anim:I,coins:E,cards:de,gacha:Bt,spots:Re,clouds:Et,shade:Kt,yard:_e,count:s.length}}function Tl(i){let t=[],e=(_,d,S,g,m,u,I)=>{let E=new ke(g,m,u);E.translate(_,d+m/2,S);let R=E.attributes.position.count,T=new Float32Array(R*3),p=new Nt(I);for(let w=0;w<R;w++)T[w*3]=p.r,T[w*3+1]=p.g,T[w*3+2]=p.b;E.setAttribute("color",new on(T,3)),E.deleteAttribute("uv"),t.push(E)},n=i.c,s="#1D1D1F",r=i.a||"#FF4B3A",a=.34;e(0,a,0,1.5,.98,1.1,n),e(0,a+.12,0,1.72,.74,1,n),e(0,a+.12,0,1.4,.74,1.26,n),e(0,a+.92,0,1.3,.14,.96,i.cap||s),i.pants&&e(0,a-.02,0,1.52,.3,1.12,i.pants);let o=.64;i.gl?([-.33,.33].forEach(_=>{e(_,a+.42,o,.46,.4,.06,s),e(_,a+.49,o+.03,.3,.26,.06,"#fff"),e(_+.02,a+.55,o+.06,.12,.14,.05,s)}),e(0,a+.58,o,.24,.08,.06,s),e(0,a+.24,o,.34,.09,.05,s)):([-.3,.3].forEach(_=>e(_,a+.44,o,.18,.34,.06,s)),e(0,a+.26,o,.34,.1,.06,s)),i.t==="cat"?[-.5,.5].forEach(_=>{e(_,a+.98,0,.34,.36,.3,s),e(_,a+1,.1,.18,.22,.14,"#FF8DEA")}):i.t==="horn"?[-.45,.45].forEach(_=>e(_,a+.98,0,.18,.44,.18,r)):(e(0,a+1.04,0,.14,.26,.14,s),e(0,a+1.28,0,.34,.24,.34,r));let l=new xe(ih(t),new tr({vertexColors:!0,roughness:.34,metalness:0}));l.castShadow=!0,l.receiveShadow=!0;let c=new Je,f=new Je;f.add(l),c.add(f);let v=[];[-.38,.38].forEach(_=>{let d=new xe(new ke(.42,.34,.66),new $e({color:s}));d.position.set(_,.17,.06),d.castShadow=!0,c.add(d),v.push(d)});let h=[];return[-.98,.98].forEach(_=>{let d=new xe(new ke(.24,.42,.3),new $e({color:n}));d.position.set(_,.78,0),d.castShadow=!0,f.add(d),h.push(d)}),c.userData={body:f,ft:v,ar:h},c}function oh(i,t,e){let n=i.userData,s=Math.min(1,e),r=Math.sin(t*13);n.ft[0].position.set(-.38,.17+Math.max(0,r)*.22*s,.06+r*.3*s),n.ft[1].position.set(.38,.17+Math.max(0,-r)*.22*s,.06-r*.3*s),n.body.position.y=Math.abs(r)*.1*s+(1-s)*Math.sin(t*3)*.03,n.ar[0].rotation.x=-r*.9*s,n.ar[1].rotation.x=r*.9*s,n.body.rotation.z=r*.05*s}var rx="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",lh="float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",ax=`precision highp float;varying vec2 vUv;
uniform sampler2D tC,tD,tG;uniform mat4 iPV,PV;uniform vec3 cam,top,mid,bot,sunDir,sunCol,hero;uniform vec2 res;uniform float nr,fr,fogD,night,sunset,wet,time,codeR,codeOn,ink,th,gain,pale,fk,fr2;uniform vec3 fp;
${lh}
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
 gl_FragColor=vec4(o,1.);}`,ox="precision highp float;varying vec2 vUv;uniform sampler2D t;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float f=float(i);float g=exp(-f*f/11.);vec3 c=texture2D(t,vUv+dir*f).rgb;if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.9,m);}s+=min(c,vec3(6.))*g;w+=g;}gl_FragColor=vec4(s/w,1.);}",lx=`precision highp float;varying vec2 vUv;uniform sampler2D tD,tM;uniform mat4 iPV,sM;uniform vec3 cam,sunDir;uniform float amt,time;${lh}
void main(){float d=texture2D(tD,vUv).x;vec4 p=iPV*vec4(vUv*2.-1.,d*2.-1.,1.);vec3 wp=p.xyz/p.w,rd=wp-cam;float L=min(length(rd),62.);rd=normalize(rd);float s=0.,j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
 for(int i=0;i<20;i++){vec3 q=cam+rd*L*(float(i)+j)/20.;vec4 c=sM*vec4(q,1.);c.xyz/=c.w;float v=1.;if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.)v=step(c.z-.002,texture2D(tM,c.xy).r);float w=exp(-max(q.y,0.)*.10)*step(-14.,q.y);s+=v*w;}
 float mu=dot(rd,sunDir);float ph=.35+.65*pow(max(mu*.5+.5,0.),3.);gl_FragColor=vec4(vec3(max(0.,s/20.-.22)*L*.0052*ph*amt),1.);}`,cx=`precision highp float;varying vec2 vUv;uniform sampler2D tS,tB,tL,tD,tR;uniform vec3 rayC;uniform vec2 res,out_;uniform float nr,fr,focus,time,bloom,dofK,codeOn,flash,soft,css;${lh}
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
 c*=1.-codeOn*.10*step(.5,fract(p.y/css/3.));c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`;function _d(i,t){let e=new os(-1,1,1,-1,0,1),n=new xe(new Hn(2,2)),s=new rs;s.add(n);let r=(w,B)=>new Wn({vertexShader:rx,fragmentShader:w,uniforms:B,depthTest:!1,depthWrite:!1}),a=w=>({value:w}),o=document.createElement("canvas");o.width=256,o.height=16;let l=o.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,256,16),l.fillStyle="#fff",l.font="15px DotGothic16,monospace",l.textAlign="center",[..."01<>/{}=;AImania#"].slice(0,16).forEach((w,B)=>l.fillText(w,B*16+8,13));let c=new Ri(o);c.magFilter=c.minFilter=ye,c.generateMipmaps=!1;let f,v,h,_,d,S,g=(w,B,L={})=>new bn(w,B,{type:On,minFilter:en,magFilter:en,depthBuffer:!1,...L}),m=r(ax,{tC:a(null),tD:a(null),tG:a(c),iPV:a(new ce),PV:a(new ce),cam:a(new Y),top:a(new Nt),mid:a(new Nt),bot:a(new Nt),sunDir:a(new Y(0,1,0)),sunCol:a(new Nt),hero:a(new Y),res:a(new Wt),nr:a(1),fr:a(500),fogD:a(.006),night:a(0),sunset:a(0),wet:a(0),time:a(0),codeR:a(0),codeOn:a(0),ink:a(0),th:a(1),gain:a(1),pale:a(0),fk:a(0),fr2:a(8),fp:a(new Y)}),u=r(ox,{t:a(null),dir:a(new Wt),th:a(0)}),I=r(cx,{tS:a(null),tB:a(null),tL:a(null),tD:a(null),tR:a(null),rayC:a(new Nt),res:a(new Wt),out_:a(new Wt),nr:a(1),fr:a(500),focus:a(14),time:a(0),bloom:a(.8),dofK:a(1),codeOn:a(0),flash:a(0),soft:a(0),css:a(1)}),E=r(lx,{tD:a(null),tM:a(null),iPV:a(new ce),sM:a(new ce),cam:a(new Y),sunDir:a(new Y),amt:a(1),time:a(0)}),R,T,p={S:m.uniforms,F:I.uniforms,Y:E.uniforms,sun:null,w:0,h:0,size(w,B,L){let $=Math.max(160,Math.round(w/L)),Z=Math.max(160,Math.round(B/L));p.w=$,p.h=Z,[f,v,h,_,d,S].forEach(ct=>ct&&ct.dispose()),f=g($,Z,{depthBuffer:!0,minFilter:ye,magFilter:ye}),f.depthTexture=new ti($,Z,ln),f.depthTexture.minFilter=f.depthTexture.magFilter=ye,v=g($,Z);let G=Math.round(w/7),Q=Math.round(B/7);d=g(G,Q),S=g(G,Q),R&&R.dispose(),T&&T.dispose(),R=g(Math.round(w/3),Math.round(B/3)),T=g(Math.round(w/3),Math.round(B/3));let rt=Math.max(1,Math.round(1.15/L));m.uniforms.th.value=rt,m.uniforms.gain.value=Math.max(1,1.7/(rt*L)),I.uniforms.css.value=1/L,m.uniforms.res.value.set($,Z),I.uniforms.res.value.set($,Z)},render(w,B,L){let $=(ot,it)=>{n.material=ot,i.setRenderTarget(it),i.render(s,e)};i.setRenderTarget(f),i.setClearColor(0,0),i.clear(),i.render(w,B);let Z=m.uniforms;Z.tC.value=f.texture,Z.tD.value=f.depthTexture,Z.PV.value.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.iPV.value.copy(Z.PV.value).invert(),Z.cam.value.copy(B.position),Z.nr.value=B.near,Z.fr.value=B.far,$(m,v);let G=u.uniforms,Q=(ot,it,Tt,yt,ne)=>{G.t.value=ot.texture,G.th.value=ne,G.dir.value.set(yt/it.width,0),$(u,it),G.t.value=it.texture,G.th.value=0,G.dir.value.set(0,yt/it.height),$(u,Tt)};Q(v,d,S,1.25,1.15);let rt=E.uniforms,ct=p.sun;ct&&ct.shadow.map&&ct.shadow.map.depthTexture&&(rt.tD.value=f.depthTexture,rt.tM.value=ct.shadow.map.depthTexture,rt.iPV.value.copy(Z.iPV.value),rt.sM.value.copy(ct.shadow.matrix),rt.cam.value.copy(B.position),rt.sunDir.value.copy(Z.sunDir.value),$(E,R),Q(R,T,R,.55,0)),I.uniforms.tR.value=R.texture;let pt=I.uniforms;pt.tS.value=v.texture,pt.tB.value=v.texture,pt.tL.value=S.texture,pt.tD.value=f.depthTexture,pt.nr.value=B.near,pt.fr.value=B.far,pt.out_.value.set(L.x,L.y),$(I,null)}};return p}var He,En,la,oa=!1,ch=0,Di=0,Al=0,hh,hx=i=>440*Math.pow(2,(i-69)/12),ux=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],dx=[[76,0,72,74,0,69,0,72,74,0,76,0,79,0,76,74],[72,0,69,0,72,74,0,77,76,0,72,0,69,0,0,67],[67,0,72,0,76,0,79,76,0,74,72,0,74,0,0,72],[74,0,71,0,74,76,0,74,71,0,67,0,71,74,0,0]];function zn(i,t,e,n,s,r=la){let a=He.createOscillator(),o=He.createGain();a.type=n,a.frequency.value=hx(t),o.gain.setValueAtTime(s,i),o.gain.exponentialRampToValueAtTime(8e-4,i+e),a.connect(o).connect(r),a.start(i),a.stop(i+e+.02)}function hr(i,t,e,n){let s=He.createBuffer(1,He.sampleRate*t,He.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=(Math.random()*2-1)*(1-c/r.length);let a=He.createBufferSource(),o=He.createGain(),l=He.createBiquadFilter();l.type="highpass",l.frequency.value=n,a.buffer=s,o.gain.value=e,a.connect(l).connect(o).connect(la),a.start(i)}function vd(){if(oa){for(;Di<He.currentTime+.18;){let i=(ch>>4)%8,t=ch&15,e=ux[i&3],n=Al>=7,s=n?.125:.135;t%4==0&&zn(Di,e[0]-12+(t==12?7:0),.22,"triangle",.2),t%2==0&&zn(Di,e[t>>1&3]+(n?0:12),n?.16:.09,"square",.022);let r=dx[i&3][t];r&&(i<4||t%3!=1)&&Al!=8&&zn(Di,r+0,.2,n?"sawtooth":"square",n?.026:.034),Al>=2&&(t%8==0&&hr(Di,.06,.1,60),t%8==4&&hr(Di,.09,.055,1800),t%2&&hr(Di,.025,.018,7e3)),Di+=s,ch++}hh=setTimeout(vd,60)}}var De={get on(){return oa},start(){He||(He=new(window.AudioContext||window.webkitAudioContext),En=He.createGain(),En.gain.value=.55,En.connect(He.destination),la=He.createGain(),la.gain.value=.8,la.connect(En)),He.resume(),oa=!0,Di=He.currentTime+.05,clearTimeout(hh),vd()},stop(){oa=!1,clearTimeout(hh),He&&He.suspend()},zone(i){Al=i},fx(i){if(!oa)return;let t=He.currentTime;if(i=="dig")hr(t,.12,.5,300),hr(t+.02,.07,.35,1200),zn(t,38+Math.random()*6,.09,"triangle",.25,En);else if(i=="put")hr(t,.06,.3,200),zn(t,50,.08,"triangle",.25,En);else if(i=="coin")zn(t,88,.08,"square",.07,En),zn(t+.07,95,.22,"square",.07,En);else if(i=="jump"){let e=He.createOscillator(),n=He.createGain();e.type="square",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(720,t+.16),n.gain.setValueAtTime(.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n).connect(En),e.start(t),e.stop(t+.22)}else if(i=="open")[72,76,79].forEach((e,n)=>zn(t+n*.05,e,.14,"square",.05,En));else if(i=="card")[84,88].forEach((e,n)=>zn(t+n*.05,e,.1,"triangle",.12,En));else if(i=="gacha")for(let e=0;e<9;e++)zn(t+e*.09,60+e*2+(e&1)*5,.07,"square",.05,En);else if(i=="get")[72,76,79,84,79,84,88].forEach((e,n)=>zn(t+n*.08,e,.2,"square",.055,En));else if(i=="code")for(let e=0;e<14;e++)zn(t+e*.035,90-e*3,.05,"sawtooth",.03,En);else i=="clear"&&[72,72,72,76,79,76,79,84].forEach((e,n)=>zn(t+n*.12,e,.3,"square",.06,En))}};function yd(i){let t="shadowmap_pars_fragment",e=oe[t],n="float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;",s=e.lastIndexOf(n),r="shadow = step( shadowCoord.z, depth );",a=e.indexOf(r,s);if(s<0||a<0)return;let o=i?5:8,l=i?8:16,c=e.indexOf("#endif",a)+6;oe[t]=e.slice(0,s)+`
 const float SW=92.,SD=189.;float ph=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float bz=0.,bn=0.;
 for(int i=0;i<${o};i++){float r=sqrt((float(i)+.5)/${o}.),t=float(i)*2.399963+ph;float d=textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*(1.1/SW),0.).r;if(d<shadowCoord.z-.0006){bz+=d;bn+=1.;}}
 if(bn<.5)shadow=1.;else{float w=clamp((shadowCoord.z-bz/bn)*SD*.075,.035,1.1);float s=0.;for(int i=0;i<${l};i++){float r=sqrt((float(i)+.5)/${l}.),t=float(i)*2.399963+ph;s+=step(shadowCoord.z-w*.45/SD,textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*w/SW,0.).r);}shadow=s/${l}.;}
`+e.slice(c)}var Ut=i=>document.querySelector(i),ca=i=>[...document.querySelectorAll(i)],Ze=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),El=new URLSearchParams(location.search),Fi=matchMedia("(hover:none)").matches,Md=matchMedia("(prefers-reduced-motion:reduce)").matches,vn=(i,t,e)=>i+(t-i)*e,Cn=(i,t,e)=>Math.min(e,Math.max(t,i)),Cl=(i,t,e)=>(e=Cn((e-i)/(t-i),0,1),e*e*(3-2*e)),fx="https://aimania.tech/";px().catch(i=>{console.error(i),document.body.classList.add("nogl"),Ut("#boot").classList.add("err")});async function px(){let i=Ut("#cv"),t;try{t=new vl({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(M){throw M}let e={sh:Fi?2048:4096,hi:Fi?3:5},n=Ut("#ld i"),s=Ut("#ld b"),r=M=>{n.style.width=M+"%",s.textContent=Math.round(M)+"%"};r(8),await Promise.race([Promise.all(["italic 500 40px 'EB Garamond'","16px DotGothic16","700 20px 'Shippori Mincho'","700 20px 'Noto Sans JP'"].map((M,P)=>document.fonts.load(M,["Stay hungry,mania.","\u3042\u25B60","\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002\u3064\u304F\u308B\u307E\u308F\u3059\u305D\u3060\u3066\u308B","\u25C0\u25B6\u304A\u5BA2\u3055\u307E\u306E\u5B9F\u7E3E\u30B5\u30F3\u30D7\u30EB\u30B2\u30FC\u30E0\u30A2\u30D7\u30EA\u30FB\u52D5\u753B\u672C0123456789"+An.map(q=>q.t+q.s).join("")][P]))),new Promise(M=>setTimeout(M,4500))]),r(35),await new Promise(M=>setTimeout(M,30)),t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=uc,yd(Fi),t.toneMapping=qn;let a=new rs,o=new fn(40,1,1,620),l=new kr("#fff","#c9b48a",1.1),c=new Hr("#fff",2.4);c.castShadow=!0,c.shadow.mapSize.set(e.sh,e.sh),Object.assign(c.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:190}),c.shadow.bias=-3e-4,c.shadow.normalBias=.06,a.add(l,c,c.target);let f=new as("#FF4FD0",0,26,1.6),v=new as("#38B6FF",0,26,1.6),h=new as("#FFE0A0",0,14,1.5);a.add(f,v,h);let _=xd(a,e);r(75),await new Promise(M=>setTimeout(M,20));let d=_d(t,e);d.sun=c;let S=Tl({c:F.y,gl:1,pants:F.b,a:F.r});S.scale.setScalar(1.7),a.add(S);let g=Tl({c:F.y,gl:1,pants:F.b,a:F.r});g.scale.setScalar(17),g.traverse(M=>{M.material&&(M.material=M.material.clone(),M.material.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.62,.56,.48);`)})}),g.position.set(-50,-6,-70),g.rotation.y=.86,g.traverse(M=>{M.frustumCulled=!1,M.castShadow=!1,M.receiveShadow=!1}),a.add(g);let m=new Je;{let M=new $e({color:"#FFD21F",emissive:"#FFB000",emissiveIntensity:.12});[[0,0,0,1.1,.22,.9]].concat([-.45,0,.45].flatMap(P=>[[P,.28,.36,.2,.36,.18],[P,.28,-.36,.2,.36,.18]])).forEach(P=>{let q=new xe(new ke(P[3],P[4],P[5]),M);q.position.set(P[0],P[1],P[2]),m.add(q)}),m.position.set(0,1.62,0),m.visible=!1,S.userData.body.add(m)}let u={x:0,z:9,y:0,vy:0,a:0,sp:0,walk:0,auto:null},I=[[F.p,"",4.5,-1,"one more thing\u2026"],[F.sky,"cat",-3.5,-9,"hello, mania."],[F.g,"horn",6,-25,"\u4ECA\u65E5\u306F\u4F55\u3092\u3055\u308F\u308B\uFF1F"],[F.y,"cat",-6,-62,"\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046"],[F.p,"horn",7.6,-88,"\u307E\u308F\u3057\u3066\u307F\u3066"],[F.g,"",-8,-90,"\u4F55\u304C\u51FA\u308B\u304B\u306A"],[F.y,"cat",5.4,-118,"\u307E\u308F\u3059\u3002"],[F.r,"horn",-5,-124,"\u305D\u3060\u3066\u308B\u3002"],[F.b,"",4.6,-112,"\u3064\u304F\u308B\u3002"],[F.sky,"cat",5.6,-142,"\u25CF running"],[F.p,"",-6,-153,"\u3050\u308B\u3063\u3068\u56DE\u3057\u3066\u307F\u3066"],[F.p,"",5.4,-271,"\u307E\u305A\u306F\u8A71\u3057\u3066\u307F\u308B\uFF1F"],[F.sky,"cat",-5.2,-274,"\u304A\u3064\u304B\u308C\u3055\u307E\uFF01"]].map(([M,P,q,nt,_t],mt)=>{let Ht=Tl({c:M,t:P,a:P=="horn"?F.y:F.r});Ht.position.set(q+Dt(nt),Ce(nt),nt),Ht.scale.setScalar(1.3),a.add(Ht);let te=document.createElement("div");return te.className="say",te.textContent=_t,Ut("#tags").append(te),{r:Ht,u:q,z:nt,el:te,o:mt*1.7,hx:q+Dt(nt)}}),E=new Y,R=[{id:"manifesto",l:"Here\u2019s to the manias.",s:"STAGE 01",x:Dt(-31)+15.2,y:11,z:-32,r:13},{id:"gacha",l:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",s:"STAGE 03",x:Dt(-95)-9,y:17,z:-92,r:11.5},{id:"create",l:"\u3064\u304F\u308B",s:"STAGE 04",x:Dt(-114)-13,y:12,z:-112,r:9.5},{id:"automate",l:"\u307E\u308F\u3059",s:"STAGE 04",x:Dt(-121)+13,y:12,z:-119,r:9.5},{id:"grow",l:"\u305D\u3060\u3066\u308B",s:"STAGE 04",x:Dt(-128)-13,y:12,z:-126,r:9.5},{id:"live",l:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",s:"STAGE 05",x:Dt(-144)+12.6,y:11,z:-141,r:11},{id:"booth",cut:-153.6,l:"3D\u30D6\u30FC\u30B9",s:"STAGE 05.5",x:Dt(-157)-13,y:9.6,z:-153,r:11.5},{id:"contact",l:"\u76F8\u8AC7\u3059\u308B",s:"GOAL",x:Dt(-279)+4.6,y:15.6,z:-277,r:9}];R.push({id:"words",l:"10\u306E\u3053\u3068\u3070",s:"STAGE 02",x:Dt(-52),y:6,z:-50,r:7}),["g-game","g-app","g-lp"].forEach((M,P)=>{let q=_.groups[M];R.push({id:M,l:["\u30B2\u30FC\u30E0","\u30A2\u30D7\u30EA\u30FB\u52D5\u753B","LP\u30B5\u30F3\u30D7\u30EB"][P],s:"SAMPLE",x:q.x,y:8,z:q.z+3,r:9})}),_.spots.forEach(M=>{let P=An.find(q=>q.id==M.id);R.push({id:"w-"+M.id,l:P.t.replace(" \u69D8","")+(P.t.includes("\u69D8")?" \u69D8":""),s:P.k+(P.y?" "+P.y:""),x:M.x,y:M.y+(M.small?M.h/2+.6:M.h/2+.7),z:M.z,r:M.small?3.4:9,small:M.small,work:M.id})}),R.forEach(M=>{let P=document.createElement("button");P.type="button",P.className="pin"+(M.small?" sm":""),P.innerHTML=`<small>${Ze(M.s)}</small><span>${Ze(M.l)}</span>`,P.addEventListener("click",q=>{q.stopPropagation(),x(M)}),P.tabIndex=-1,Ut("#tags").append(P),M.el=P,M.v=new Y(M.x,M.y+Ce(M.z)*(M.id=="contact"?0:1),M.z)});let T=[[30,"#2C7FCB","#78B6E2","#D9DCD8","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.5,.34],0,0,0,.0026,19,20,1.2],[-30,"#2C7FCB","#78B6E2","#D9DCD8","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.5,.34],0,0,0,.0026,19,20,1.2],[-60,"#2C7FCB","#7EB9E2","#E0DACE","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.52,.26],0,0,0,.0027,19,20,1],[-100,"#3F8FE8","#A7C8F5","#FFE4B8","#FFD9A0",5,"#C4CEF5","#9A8468",1.3,[-.6,.55,.1],0,.1,0,.0031,21,23,2.5],[-128,"#5A5FC4","#E99BA8","#FFC46B","#FFB765",5,"#F2D3D6","#A2849A",1.8,[-.62,.26,-.62],0,.75,0,.0035,20.5,22,1.5],[-152,"#3A2F8E","#D9548F","#FF9A4E","#FF8F55",3.8,"#E2B4E8","#7C66AC",2,[-.34,.1,-.93],.12,1,.1,.0039,19.5,21,1.5],[-172,"#0C0E33","#3B1F70","#C2418F","#A79BFF",1.4,"#8F90E0","#5A4A84",1.7,[-.35,.55,.3],.9,0,1,.0047,17.5,20,1.8],[-205,"#080A26","#1D1B55","#6A2C8E","#A6A8FF",1.2,"#868EDC","#4E4278",1.6,[-.35,.6,.3],1,0,1,.0048,17.5,20,1.8],[-236,"#0A0D30","#2A2467","#8E3F93","#B4B0FF",1.4,"#969CE0","#544676",1.6,[-.35,.6,-.2],1,0,.9,.0042,18,21,1.5],[-253,"#28307E","#B56FB0","#FFA58A","#FFB9A0",2.6,"#D6C6FF","#7E6A9C",1.6,[.1,.1,-.99],.25,.6,0,.0031,16,22,2],[-264,"#2F8FDD","#A9CBE4","#FFCF9A","#FFC98A",5.2,"#D8DCF6","#B79A7C",1.75,[0,.085,-.99],0,0,0,.0014,10.5,25,7.4],[-300,"#2F8FDD","#A9CBE4","#FFCF9A","#FFC98A",5.2,"#D8DCF6","#B79A7C",1.75,[0,.085,-.99],0,0,0,.0014,10.5,25,7.4]].map(M=>M.map(P=>typeof P=="string"?new Nt(P):Array.isArray(P)?new Y(...P).normalize():P)),p={top:new Nt,mid:new Nt,bot:new Nt,sc:new Nt,hc:new Nt,gc:new Nt,sd:new Y,n:[]};function w(M){let P=0;for(;P<T.length-2&&M<T[P+1][0];)P++;let q=T[P],nt=T[P+1],_t=Cl(0,1,Cn((q[0]-M)/(q[0]-nt[0]),0,1));p.top.lerpColors(q[1],nt[1],_t),p.mid.lerpColors(q[2],nt[2],_t),p.bot.lerpColors(q[3],nt[3],_t),p.sc.lerpColors(q[4],nt[4],_t),p.hc.lerpColors(q[6],nt[6],_t),p.gc.lerpColors(q[7],nt[7],_t),p.sd.lerpVectors(q[9],nt[9],_t).normalize(),p.si=vn(q[5],nt[5],_t),p.hi=vn(q[8],nt[8],_t),["night","sunset","wet","fog","ch","cd","cl"].forEach((mt,Ht)=>p[mt]=vn(q[10+Ht],nt[10+Ht],_t))}let B=new Wt,L=!1,$=1,Z=1;function G(){let M=innerWidth,P=innerHeight,q=Math.min(devicePixelRatio||1,Fi?2.5:2);L=P>M,t.setPixelRatio(q),t.setSize(M,P,!1),B.set(M*q,P*q),$=Math.max(+El.get("px")||Math.max(1/q,Math.sqrt(M*P/(Fi?13e5:35e5))),.3)*Z,d.size(M,P,$),o.aspect=M/P,o.fov=L?52:40,o.updateProjectionMatrix()}addEventListener("resize",G),G();let Q=["\u5165\u53E3","\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8","10\u306E\u3053\u3068\u3070","\u30AC\u30C1\u30E3","\u3067\u304D\u308B\u3053\u3068","\u4ED5\u7D44\u307F","3D\u30D6\u30FC\u30B9","\u5B9F\u7E3E","\u30E2\u30C3\u30C8\u30FC","\u76F8\u8AC7"];Ut("#rail ol").innerHTML=_n.map((M,P)=>`<li><button type="button" data-r="${M.id}" style="--c:${[F.y,F.sky,F.p,F.b,F.r,F.g,F.p,F.y,F.sky,F.r][P]}"><i></i><span>${Q[P]}</span></button></li>`).join(""),Ut("#rail").addEventListener("click",M=>{let P=M.target.closest("[data-r]");P&&Gt(P.dataset.r)});let rt=["omron","grani","odjaseiki","ecolead","jci","grani-ig","secret"],ct=["omron","grani","odjaseiki"],j=(M,P,q)=>new Y(M,P,q),pt=M=>ps.find(P=>P.id==M).li.map(P=>P[0]).join("\u30FB"),ot=[{id:"manifesto",z:-25,x:4,c:j(Dt(-31)+16.6,6,-32.6),n:j(-.25,.22,1),w:11,h:7.5,k:"\u306F\u3058\u3081\u306B",t:"Here\u2019s to the manias.",d:"\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002",b:"\u305C\u3093\u3076\u8AAD\u3080"},{id:"words",cut:-40,z:-45,x:0,c:j(Dt(-56),1.6,-56),n:j(0,.62,1),w:19,h:15,k:"\u306F\u3058\u3081\u306B",t:"10\u306E\u3053\u3068\u3070",d:"\u4ED5\u4E8B\u3067\u5927\u4E8B\u306B\u3057\u3066\u3044\u308B\u3053\u3068\u3002\u9053\u306E\u4E21\u304C\u308F\u306B\u300110\u679A\u3042\u308A\u307E\u3059\u3002",b:"10\u679A\u307E\u3068\u3081\u3066\u8AAD\u3080"},{id:"gacha",z:-84,x:-3,c:j(Dt(-95)-9,7.6,-91),n:j(.22,.22,1),w:13,h:17,k:"\u3042\u305D\u3076",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",d:"AI\u3067\u3067\u304D\u308B\u3053\u3068\u304C\u30011\u3064\u51FA\u3066\u304D\u307E\u3059\u3002",b:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",a:1},{id:"svc",z:-104,x:0,c:j(Dt(-120),4.6,-119),n:j(.16,.72,1),w:38,h:19,cut:-104,k:"\u3067\u304D\u308B\u3053\u3068",t:"\u3064\u304F\u308B\u30FB\u307E\u308F\u3059\u30FB\u305D\u3060\u3066\u308B",d:"\u3064\u304F\u3063\u3066\u7D42\u308F\u308A\u306B\u305B\u305A\u3001\u307E\u308F\u3057\u3066\u3001\u80B2\u3066\u308B\u3068\u3053\u308D\u307E\u3067\u3002",b:"3\u3064\u3092\u898B\u308B",a:1},{id:"create",cut:-112.6,z:-108.5,x:-5.4,c:j(Dt(-114)-13,5.4,-110.4),n:j(.38,.34,1),w:12.5,h:11,k:"\u3067\u304D\u308B\u3053\u3068 1/3",t:"\u3064\u304F\u308B",d:pt("create"),b:"\u304F\u308F\u3057\u304F\u898B\u308B"},{id:"automate",z:-115.5,x:5.4,c:j(Dt(-121)+13,5.4,-117.4),n:j(-.38,.34,1),w:12.5,h:11,k:"\u3067\u304D\u308B\u3053\u3068 2/3",t:"\u307E\u308F\u3059",d:pt("automate"),b:"\u304F\u308F\u3057\u304F\u898B\u308B"},{id:"grow",z:-122.5,x:-5.4,c:j(Dt(-128)-13,5.4,-124.4),n:j(.38,.34,1),w:12.5,h:11,k:"\u3067\u304D\u308B\u3053\u3068 3/3",t:"\u305D\u3060\u3066\u308B",d:pt("grow"),b:"\u304F\u308F\u3057\u304F\u898B\u308B"},{id:"live",z:-138.6,x:5.2,c:j(Dt(-144)+12.4,5.7,-140.6),n:j(-.3,.28,1),w:11,h:10.4,k:"\u6BCE\u65E5\u306E\u3057\u3054\u3068",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",d:"\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002",b:"1\u65E5\u306E\u6D41\u308C\u3092\u898B\u308B"},{id:"booth",cut:-153.6,z:-152.4,x:-5.4,c:j(Dt(-157)-13,4.2,-157),n:j(.3,.26,1),w:12.5,h:9.5,k:"\u5C55\u793A\u4F1A",t:"3D\u30D6\u30FC\u30B9",d:"\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\u3002",b:"3D\u3092\u52D5\u304B\u3059"},...rt.map((M,P)=>{let q=_.spots.find(_t=>_t.id==M),nt=An.find(_t=>_t.id==M);return{id:"w-"+M,z:q.z+2.4,x:-3.9,c:j(q.x,q.y-.75,q.z),n:j(Math.sin(q.ry),.27,Math.cos(q.ry)),w:9.6,h:7.4,k:`\u304A\u5BA2\u3055\u307E\u306E\u5B9F\u7E3E ${P+1}/7`,t:nt.t,d:nt.s,b:nt.yt?"\u6620\u50CF\u3092\u898B\u308B":"\u304F\u308F\u3057\u304F\u898B\u308B",a:ct.includes(M)?1:0}}),...[["g-game","\u30B2\u30FC\u30E0 5\u672C","\u3055\u308F\u3063\u3066\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3068\u3001\u30DF\u30CB\u30B2\u30FC\u30E0\u3002",13,9.5,2.9],["g-app","\u30A2\u30D7\u30EA\u30FB\u52D5\u753B","\u4E88\u7D04\u7BA1\u7406\u30A2\u30D7\u30EA\u3068\u3001\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u306E\u52D5\u753B\u3002",13.5,8,3.2],["g-lp","LP\u30B5\u30F3\u30D7\u30EB 6\u672C","\u7F8E\u5BB9\u30FB\u98F2\u98DF\u30FB\u8B1B\u5EA7\u30FB\u63A1\u7528\u30FB\u901A\u8CA9\u30FB\u30A4\u30D9\u30F3\u30C8\u3002",14,10.5,3]].map(([M,P,q,nt,_t,mt])=>{let Ht=_.groups[M];return{id:M,z:Ht.z+(M=="g-app"?7.5:11.5),x:2.4,o:-240-["g-lp","g-app","g-game"].indexOf(M),cut:Ht.z+(M=="g-app"?6:13),c:j(Ht.x,mt+.4,Ht.z+(M=="g-app"?3.4:6.5)),n:j(-.3,.44,1),w:nt,h:_t,k:"\u30B5\u30F3\u30D7\u30EB",t:P,d:q,b:"\u4E2D\u8EAB\u3092\u898B\u308B",a:M=="g-game"?1:0}}),{id:"contact",z:-269.5,x:0,cut:-275,c:j(Dt(-279),Ce(-279)+9.3,-277),n:j(0,.12,1),w:15,h:24,k:"\u30B4\u30FC\u30EB",t:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",d:"\u304A\u540D\u524D\u3068\u30E1\u30FC\u30EB\u3060\u3051\u3067\u9001\u308C\u307E\u3059\u3002",b:"\u76F8\u8AC7\u3059\u308B",a:1}].sort((M,P)=>(P.o??P.z)-(M.o??M.z)),it=null,Tt=0,yt=!1,ne=M=>{let P=Math.tan(o.fov*Math.PI/360),q=L,nt=q?.9:.5,_t=q?.44:.6,mt=Math.max(M.w/(2*P*o.aspect*nt),M.h/(2*P*_t)),Ht=M.n.clone().normalize();M.e=M.c.clone().addScaledVector(Ht,mt),M.l=M.c.clone(),M.l.y-=mt*P*(q?.16:.2)},ut=()=>yt?ot.filter(M=>M.a):ot,St=()=>{let M=ut(),P=it||u.auto&&u.auto.stop,q=P?M.indexOf(P):-1;if(q>=0)return M[q+1];let nt=u.auto&&u.auto.stop?u.auto.stop.z:u.z;return M.find(_t=>_t.z<nt-.6)},Lt=()=>{let M=ut(),P=it||u.auto&&u.auto.stop,q=P?M.indexOf(P):-1;if(q>=0)return M[q-1];let nt=u.auto&&u.auto.stop?u.auto.stop.z:u.z;return[...M].reverse().find(_t=>_t.z>nt+.6)};function Ot(M){if(!M)return;if(ie&&U(),Zt&&he(!1),u.auto&&u.auto.stop){let q=u.auto.stop;u.x=Dt(q.z)+q.x,u.z=q.z}it=null,H=0;let P=Math.abs(u.z-M.z);u.auto={stop:M,x:Dt(M.z)+M.x,z:M.z,s:0,v:Cn(P/1.25,9,60)},yn&&Oi(0)}function bt(){it=null}let Et="title",de=0,Bt=0,Qt=0,Me=0,Yt=0,Re=0,ie=null,ue=null,Ee=0,cn=!1,Fe=0,Ie=0,Ne={},Kt={on:!1,x:0,y:0,sx:0,sy:0,id:null,m:0},H=0,Ue=()=>{Ut("#h-s").textContent=("00000"+Yt).slice(-5),Ut("#h-w").textContent=Re+"/10"};Ue();let _e=(M,P="")=>{let q=document.createElement("p");q.className=P,q.innerHTML=M,Ut("#toast").append(q),setTimeout(()=>q.classList.add("x"),2300),setTimeout(()=>q.remove(),2800)},N=(M,P,q="")=>`<div class="win ${q}"><div class="tb"><button type="button" class="cl" data-x aria-label="\u3068\u3058\u308B"></button><b>${M}</b></div><div class="bd">${P}</div></div>`,C=M=>M=="#contact"?'data-go="contact" href="#contact"':`href="${Ze(M)}" target="_blank" rel="noopener"`,k={manifesto:()=>N("MANIFESTO.TXT",'<div class="mf"><h2>Here\u2019s to<br>the manias.</h2><p>\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001<br>\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002</p><p>\u3046\u307E\u304F\u3044\u304B\u306A\u304B\u3063\u305F\u591C\u3082\u3001<br>\u300C\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046\u300D\u3068\u30E1\u30E2\u3092\u6B8B\u3059\u4EBA\u305F\u3061\u3002</p><p>\u79C1\u305F\u3061\u306F\u3001\u305D\u3046\u3044\u3046\u30DE\u30CB\u30A2\u3067\u3044\u305F\u3044\u3002<br>\u305D\u3057\u3066\u3001\u3042\u306A\u305F\u306E\u4F1A\u793E\u306B\u3082\u3001<br>\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u3092\u3002</p><p class="en">Stay hungry, Stay mania.</p></div>',"dk"),words:()=>N("10_words.app",`<h2 class="en">Working with 10 words.</h2><ol class="wd">${Sl.map((M,P)=>`<li style="--c:${[F.b,F.y,F.r,F.g,F.p][P%5]}"><small>No.${P+1} ${M[0]}</small><b>${Ze(M[1]).replace(`
`," ")}</b><span>${M[2]}</span></li>`).join("")}</ol>`,"wide"),gacha:()=>N("mania_gacha.app",'<div class="gc"><p class="px">AI\u3067\u3067\u304D\u308B\u3053\u3068\u3001\u30AC\u30C1\u30E3\u30671\u3064\u3002</p><div id="gr" class="gr"><small>PRESS START</small><b>\u30CF\u30F3\u30C9\u30EB\u3092\u3001\u307E\u308F\u3057\u3066\u307F\u3088\u3046</b><span>\u4F55\u304C\u51FA\u308B\u304B\u306F\u3001\u304A\u697D\u3057\u307F\u3002</span></div><button type="button" class="btn y" data-spin>\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059</button></div>',"side"),live:()=>N("mania_daily.log",`<h2 class="mc">\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067<br>\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002</h2><p class="px">01 SNS\u306E\u6295\u7A3F\u3065\u304F\u308A \uFF0F 02 \u55B6\u696D\u306E\u4E0B\u66F8\u304D \uFF0F 03 \u6570\u5B57\u306E\u307E\u3068\u3081</p><ul class="lg">${aa.map((M,P)=>`<li style="animation-delay:${P*.09}s"><i>${M[0]}</i><span>${M[1]}</span><b class="${M[2]=="\u8981\u78BA\u8A8D"?"y":""}">${M[2]}</b></li>`).join("")}</ul><p class="nt">\u753B\u9762\u306F\u30A4\u30E1\u30FC\u30B8\u3067\u3059</p>`,"dk"),booth:()=>N("booth3d.app \u2014 \u5C55\u793A\u4F1A\u30D6\u30FC\u30B9 A\u30FBB\u30FBC\u6848",'<div class="bt3"><button type="button" class="pl" data-booth><img src="img/booth-3d.jpg" alt="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u306E3D\u30E2\u30C7\u30EB"><span>\u25B6 3D\u3092\u52D5\u304B\u3059</span></button></div><p>\u5CF6\u5C0F\u9593\u30FB\u89D2\u5C0F\u9593\u30FB\u4E26\u5217\u5C0F\u9593\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\uFF08\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u306F\u67B6\u7A7A\u306E\u898B\u672C\u3067\u3059\uFF09</p><p><a class="btn" href="https://aimania.tech/booth/" target="_blank" rel="noopener">\u5168\u753B\u9762\u3067\u958B\u304F \u2197</a></p>',"wide"),contact:()=>N(innerWidth<760?"contact.app":"contact.app \u2014 \u3054\u76F8\u8AC7\u30FB\u304A\u898B\u7A4D\u308A\u306F\u7121\u6599\u3067\u3059",Ut("#t-form").innerHTML,"wide"),map:()=>N("WORLD MAP",`<nav class="mp">${_n.map((M,P)=>`<button type="button" data-warp="${M.id}" class="${P==Ie?"on":""}"><i style="--c:${[F.y,F.sky,F.p,F.b,F.r,F.g,F.p,F.y,F.sky,F.r][P]}"></i><small>${M.n}</small><b>${M.t}</b><span>${Ze(M.e)}</span></button>`).join("")}</nav><p class="ft2"><button type="button" data-open="list">\u5B9F\u7E3E\u3092\u4E00\u89A7\u3067\u898B\u308B</button><a href="${fx}">\u3075\u3064\u3046\u306E\u30B5\u30A4\u30C8\u3067\u898B\u308B</a><a href="mailto:info@aimania.tech">info@aimania.tech</a></p>`,"wide"),list:()=>N("works.app",`<h2 class="en">All works.</h2><div class="wl">${An.map(M=>`<button type="button" data-open="w-${M.id}">${M.i?`<img src="img/${M.i}" alt="" loading="lazy">`:"<em>AUTO POST \u25CF</em>"}<small>${M.k} ${M.y}</small><b>${Ze(M.t)}</b><span>${Ze(M.s)}</span></button>`).join("")}</div>`,"wide"),help:()=>N("HOW TO PLAY",`<dl class="hp"><dt>\u3064\u304E\u3078</dt><dd>\u62BC\u3059\u3068\u3001\u3064\u304E\u306E\u898B\u3069\u3053\u308D\u307E\u3067\u81EA\u52D5\u3067\u6B69\u304D\u307E\u3059</dd><dt>\u304F\u308F\u3057\u304F\u898B\u308B</dt><dd>${Fi?"\u3044\u307E\u898B\u3066\u3044\u308B\u3082\u306E\u306E\u4E2D\u8EAB\u304C\u958B\u304D\u307E\u3059":"\u3044\u307E\u898B\u3066\u3044\u308B\u3082\u306E\u306E\u4E2D\u8EAB\u304C\u958B\u304D\u307E\u3059\uFF08Enter\u3067\u3082\uFF09"}</dd><dt>\u81EA\u7531\u306B\u6B69\u304F</dt><dd>${Fi?"\u753B\u9762\u3092\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3002\u884C\u304D\u305F\u3044\u6240\u3092\u30BF\u30C3\u30D7\u3067\u3082":"\u77E2\u5370\u30AD\u30FC\u3001\u307E\u305F\u306F\u884C\u304D\u305F\u3044\u6240\u3092\u30AF\u30EA\u30C3\u30AF\u3002\u30DB\u30A4\u30FC\u30EB\u3067\u524D\u3078\u3001\u30B9\u30DA\u30FC\u30B9\u3067\u30B8\u30E3\u30F3\u30D7"}</dd><dt>\u5168\u4F53\u56F3</dt><dd>\u53F3\u4E0A\u306E\u30DC\u30BF\u30F3\u3002\u884C\u304D\u305F\u3044\u5834\u6240\u3078\u98DB\u3079\u307E\u3059</dd><dt>\u307B\u308B\u30FB\u7F6E\u304F</dt><dd>${Fi?"\u5DE6\u306E\u9053\u5177\u3092\u3048\u3089\u3093\u3067\u3001\u30D6\u30ED\u30C3\u30AF\u3092\u30BF\u30C3\u30D7":"\u5DE6\u306E\u9053\u5177\u3092\u3048\u3089\u3093\u3067\u3001\u30D6\u30ED\u30C3\u30AF\u3092\u30AF\u30EA\u30C3\u30AF"}</dd><dt>CODE</dt><dd>\u30B9\u30A4\u30C3\u30C1\u3092\u5165\u308C\u308B\u3068\u3001\u4E16\u754C\u304C\u30B3\u30FC\u30C9\u306B\u5909\u308F\u308A\u307E\u3059</dd></dl>`),clear:()=>N("STAGE CLEAR",`<div class="mf c"><h2>Stay hungry,<br>Stay mania.</h2><p class="px">SCORE ${("00000"+Yt).slice(-5)}\u3000WORDS ${Re}/10</p><p>\u6700\u5F8C\u307E\u3067\u6B69\u3044\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002<br>\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002</p><p><button type="button" class="btn y" data-open="contact">\u30D5\u30A9\u30FC\u30E0\u3067\u76F8\u8AC7\u3059\u308B</button> <button type="button" class="btn lt" data-x>\u3082\u3046\u5C11\u3057\u6B69\u304F</button></p></div>`,"dk")},O=(M,P,q,nt)=>k[M]=()=>N(P,`<h2 class="mc">${q}</h2><div class="wl g${nt.length}">${nt.map(_t=>An.find(mt=>mt.id==_t)).map(_t=>`<button type="button" data-open="w-${_t.id}"><img src="img/${_t.i}" alt=""><b>${Ze(_t.t)}</b><span>${Ze(_t.s)}</span></button>`).join("")}</div>`,"wide");O("g-game","games","\u30B2\u30FC\u30E0",["hayate","sanpai","jump","puzzle","race"]),O("g-app","apps","\u30A2\u30D7\u30EA\u30FB\u52D5\u753B",["app","movie"]),O("g-lp","lp_samples","LP\u30B5\u30F3\u30D7\u30EB",["salon","ramen","english","recruit","kicks","fes"]),k.svc=()=>N("services",'<h2 class="mc">\u3067\u304D\u308B\u3053\u3068</h2><div class="sv3">'+ps.map(M=>`<button type="button" data-open="${M.id}" style="--c:${M.c}"><b>${M.ja}</b>${M.li.map(P=>`<span>${Ze(P[0])}<em>${Ze(P[1])}</em></span>`).join("")}</button>`).join("")+"</div>","wide"),ps.forEach(M=>k[M.id]=()=>N(M.en,`<div class="sv" style="--c:${M.c}"><h2 class="mc">${M.ja}</h2><ul>${M.li.map(P=>`<li><b>${P[0]}</b><span>${P[1]}</span></li>`).join("")}</ul><p><button type="button" class="btn" data-open="contact">\u76F8\u8AC7\u3059\u308B \u2192</button></p></div>`,"side")),An.forEach((M,P)=>k["w-"+M.id]=()=>{let q=An[(P+An.length-1)%An.length],nt=An[(P+1)%An.length];return`<div class="wkp"><div class="hd"><button type="button" data-open="w-${q.id}">\u25C0 \u524D\u3078</button><p><small>${M.k} ${M.y}</small></p><button type="button" data-open="w-${nt.id}">\u6B21\u3078 \u25B6</button></div><h2>${Ze(M.t)}</h2><p class="sb">${Ze(M.s)}</p>${M.yt?`<button type="button" class="ph" data-yt="${M.yt}"><img src="img/${M.i}" alt="${Ze(M.t)} ${Ze(M.s)}"><span>\u25B6 \u518D\u751F</span></button>`:M.i?`<div class="ph ${/confid|game|video|app/.test(M.i)?"fit":""}"><img src="img/${M.i}" alt="${Ze(M.t)} ${Ze(M.s)}"></div>`:`<div class="ph au">${Array.from({length:9},(_t,mt)=>`<i style="--c:${[F.y,F.p,F.sky,F.g,F.r,F.b,"#fff",F.y,F.g][mt]};--d:${mt*.12}s"></i>`).join("")}<span>AUTO POST \u25CF</span></div>`}<p class="ac">${M.u[0]=="#"?"":`<a class="btn y" ${C(M.u)}>${M.a} \u2197</a>`}<button type="button" class="btn ${M.u[0]=="#"?"y":"lt"}" data-ask="${Ze(M.t+" "+M.s)}">\u3053\u3093\u306A\u3082\u306E\u3092\u76F8\u8AC7\u3059\u308B</button><button type="button" class="btn lt" data-x>\u8857\u306B\u3082\u3069\u308B</button></p></div>`});let J=null,y=null;function x(M){if(y&&y.w)return;if(Md||M.id=="gacha"||M.id=="contact"){A(M.id);return}let P=M.work&&_.spots.find(mt=>mt.id==M.work),q=P&&P.m,nt=new Y,_t=new Y;if(q){nt.copy(q.position),_t.set(0,0,1).applyQuaternion(q.quaternion);let mt=q.geometry.parameters,Ht=Math.tan(o.fov*Math.PI/360);_t.multiplyScalar(Math.max(mt.height/(2*Ht),mt.width/(2*Ht*o.aspect))*1.12)}else{let mt=Math.sign(M.x-Dt(M.z));nt.set(M.x,Ce(M.z)+5,M.z),_t.set(-mt*3,3.5,L?26:17)}y={p:M,c:nt,e:_t.add(nt),w:1},De.fx("jump"),setTimeout(()=>{y&&(y.w=0),A(M.id)},620)}function A(M,P){if(!k[M])return;Zt&&he(!1);let q=Ut("#panel");ie||(J=document.activeElement),ie=M,q.innerHTML='<div class="sh" data-x></div>'+k[M](),q.className="on "+(M.startsWith("w-")?"work":"")+(M=="gacha"?" clearbg":""),document.body.classList.add("pn"),De.fx("open"),Yt+=50,Ue(),R.find(mt=>mt.id==M)&&!P&&(u.auto=null,H=0),M=="contact"&&ua();let _t=q.querySelector(".cl,.hd button");_t&&_t.focus({preventScroll:!0});try{history.replaceState(null,"","#"+M)}catch{}}function U(){if(ie){ie=null,Ut("#panel").className="",document.body.classList.remove("pn"),setTimeout(()=>{ie||(Ut("#panel").innerHTML="")},260);try{history.replaceState(null,"",location.pathname+location.search)}catch{}J&&J.focus&&J.focus({preventScroll:!0})}}Ut("#panel").addEventListener("click",M=>{let P=M.target.closest("[data-ask],[data-x],[data-open],[data-warp],[data-go],[data-spin],[data-booth],[data-yt]");if(!P)return;let q=P.dataset;if("ask"in q){A("contact");let nt=Ut("#panel form").elements.msg;nt.value="\u300C"+q.ask+"\u300D\u306E\u3088\u3046\u306A\u3082\u306E\u3092\u76F8\u8AC7\u3057\u305F\u3044\u3067\u3059\u3002"}else"x"in q?U():q.open?A(q.open):q.warp?Gt(q.warp):q.go?(M.preventDefault(),A("contact")):"spin"in q?lt():"booth"in q?P.outerHTML='<iframe src="https://aimania.tech/booth/" title="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B93D" allow="fullscreen"></iframe>':q.yt&&(P.outerHTML=`<div class="ph"><iframe src="https://www.youtube-nocookie.com/embed/${q.yt}?autoplay=1" title="\u6620\u50CF" allow="autoplay;fullscreen;encrypted-media" allowfullscreen></iframe></div>`)});let z=0,W=-1;function lt(){if(z)return;z=.001,De.fx("gacha");let M=Ut("#gr");M&&(M.className="gr go")}function X(M){let P=_.gacha;if(!z){P.balls.forEach((nt,_t)=>{nt.position.y=nt.userData.p.y});return}z+=M;let q=z;if(P.knob.rotation.z=-Cl(0,1.1,q)*Math.PI*2,P.balls.forEach((nt,_t)=>{let mt=Cl(0,.2,q)*(1-Cl(1,1.4,q));nt.position.y=nt.userData.p.y+Math.abs(Math.sin(q*14+_t*2.1))*1.3*mt,nt.rotation.x+=M*6*mt}),q>1.1&&!P.drop.visible){W=(W+1+(Math.random()*(ra.length-1)|0))%ra.length;let nt=P.cg(ra[W][4]);P.drop.geometry.dispose(),P.drop.geometry=nt.geometry,P.drop.visible=!0}if(P.drop.visible){let nt=Cn((q-1.1)/.9,0,1);P.drop.position.set(P.pos.x+1.9,1.9+Math.abs(Math.cos(nt*Math.PI*2.5))*2.4*(1-nt)+.4,P.pos.z+3.6+nt*3.4),P.drop.rotation.x=nt*9,P.drop.scale.setScalar(1+nt*.5)}if(q>2.1){let nt=ra[W];z=0,P.drop.visible=!1,De.fx("get"),Me=.5,ht(P.pos.x+1.9,2.4,P.pos.z+7,40);let _t=Ut("#gr");_t&&(_t.className="gr get",_t.style.setProperty("--c",nt[4]),_t.innerHTML=`<em>${nt[0]}</em><small>GET! \uFF0F ${nt[1]}</small><b>${nt[2]}</b><span>${nt[3]}</span><button type="button" class="btn lt" data-open="contact">\u3053\u308C\u306B\u3064\u3044\u3066\u76F8\u8AC7\u3059\u308B \u2192</button>`),Yt+=500,Ue()}}let K=220,dt=new pi(new ke(.26,.26,.26),new $e,K),gt=[];{let M=new Nt,P=new ce().makeScale(0,0,0);for(let q=0;q<K;q++)dt.setColorAt(q,M.set([F.b,F.y,F.r,F.g,F.p][q%5])),dt.setMatrixAt(q,P),gt.push({l:0});dt.frustumCulled=!1,a.add(dt)}let D=0,at=new Nt;function ht(M,P,q,nt,_t=1,mt){for(let Ht=0;Ht<nt;Ht++){let te=gt[D=(D+1)%K];dt.setColorAt(D,at.set(mt||[F.b,F.y,F.r,F.g,F.p][D%5])),dt.instanceColor.needsUpdate=!0,te.x=M,te.y=P,te.z=q;let tn=Math.random()*6.28,Pn=2+Math.random()*6*_t;te.vx=Math.cos(tn)*Pn,te.vz=Math.sin(tn)*Pn,te.vy=4+Math.random()*9*_t,te.l=1.2+Math.random(),te.gy=mt?P-1.4:null}}let vt=new ce,Ct=new nn,Rt=new mn,$t=new Y,xt=new Y;function re(M,P){for(let q=0;q<K;q++){let nt=gt[q];if(nt.l<=0&&!nt.z0)continue;nt.l-=M,nt.vy-=18*M,nt.x+=nt.vx*M,nt.y+=nt.vy*M,nt.z+=nt.vz*M;let _t=(nt.gy==null?Ce(nt.z):nt.gy)+.14;nt.y<_t&&(nt.y=_t,nt.vy*=-.3,nt.vx*=.6,nt.vz*=.6);let mt=nt.l>0?Math.min(1,nt.l*2):0;nt.z0=mt>0,vt.compose(xt.set(nt.x,nt.y,nt.z),Ct.setFromEuler(Rt.set(P*5+q,P*4+q,0)),$t.setScalar(mt)),dt.setMatrixAt(q,vt)}dt.instanceMatrix.needsUpdate=!0}function Gt(M){Zt&&he(!1);let P=_n.find(nt=>nt.id==M);if(!P)return;U(),De.fx("open");let q=Ut("#wipe");q.className="go",setTimeout(()=>{it=null,u.auto=null,u.z=P.z,u.x=Dt(P.z),u.y=Ce(P.z),u.a=0,u.vy=0,H=0,Et=="title"&&Se(!1,!0),ae(),q.className="back",setTimeout(()=>q.className="",520);let nt={works:"w-omron",services:"create",motto:null,start:null}[P.id],_t=ot.find(mt=>mt.id==(nt===void 0?P.id:nt));_t&&setTimeout(()=>Ot(_t),350)},420)}let wt=!0,ae=()=>{wt=!0};function Se(M,P,q){Et=="title"&&(Et="play",document.body.classList.add("play"),Ut("#boot").classList.add("bye"),M&&(De.start(),Rn()),Ee=performance.now(),Yn=P?1:0,yt=!!q,q&&setTimeout(()=>Ot(ot.find(nt=>nt.a)),1500))}let Rn=()=>{Ut("#snd").classList.toggle("on",De.on),Ut("#snd").setAttribute("aria-pressed",De.on),Ut("#snd span").textContent=De.on?"ON":"OFF"},Yn=0;Ut("#go").addEventListener("click",()=>Se(Ut("#se").checked,!1,!0)),Ut("#go2").addEventListener("click",()=>Se(Ut("#se").checked)),Ut("#snd").addEventListener("click",()=>{De.on?De.stop():De.start(),Rn()}),Ut("#mapb").addEventListener("click",()=>he(!Zt)),ca("[data-ov]").forEach(M=>M.addEventListener("click",()=>{let P=M.dataset.ov;he(!1),P!="x"&&A(P)})),Ut("#cta").addEventListener("click",()=>{Et=="title"&&Se(!1,!0),A("contact")}),Ut("#logo").addEventListener("click",()=>Gt("start")),Ut("#code").addEventListener("click",()=>Ji(!de));function Ji(M){de=M?1:0,Ut("#code").classList.toggle("on",!!de),Ut("#code").setAttribute("aria-checked",!!de),Ut("#code b").textContent=de?"ON":"OFF",document.body.classList.toggle("codeon",!!de),De.fx("code"),Bt=1,de&&(Qt=0)}let ms={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"},ha=M=>/INPUT|TEXTAREA|SELECT/.test(M.target.tagName);addEventListener("keydown",M=>{if(M.key=="Escape"){Zt?he(!1):U();return}if(!(ha(M)||M.metaKey||M.ctrlKey||M.altKey)){if(Et=="title"){M.key=="Enter"&&document.activeElement==document.body&&Se(Ut("#se").checked,!1,!0);return}if(ie){ie.startsWith("w-")&&(M.key=="ArrowLeft"||M.key=="ArrowRight")&&(ca("#panel .hd button")[M.key=="ArrowLeft"?0:1].click(),M.preventDefault());return}yt&&(M.key=="ArrowRight"||M.key=="ArrowDown"||M.code=="Space")&&!/BUTTON|A/.test(document.activeElement.tagName)?(Ot(St()),M.preventDefault()):yt&&(M.key=="ArrowLeft"||M.key=="ArrowUp")?(Ot(Lt()),M.preventDefault()):ms[M.code]?(Ne[ms[M.code]]=1,H=0,bt(),M.preventDefault()):M.code=="Space"&&!/BUTTON|A/.test(document.activeElement.tagName)?(ur(),M.preventDefault()):M.key=="Enter"&&(it||ue)&&!Zt&&!/BUTTON|A/.test(document.activeElement.tagName)?(si(),M.preventDefault()):M.key=="m"?he(!Zt):M.key=="c"?Ji(!de):M.key>="1"&&M.key<="9"&&Oi(+M.key-1)}}),addEventListener("keyup",M=>{ms[M.code]&&(Ne[ms[M.code]]=0)}),addEventListener("blur",()=>{Ni=!1;for(let M in Ne)Ne[M]=0;Kt.on=!1});function ur(){u.y<=(u.g||0)+.08&&(u.vy=9.6,De.fx("jump"))}addEventListener("wheel",M=>{if(Et=="title"){M.deltaY>20&&Se(Ut("#se").checked,!1,!0);return}if(ie||Zt||y)return;if(yt){let q=performance.now();if(q-(window.__wl||0)<1100||Math.abs(M.deltaY)<14)return;window.__wl=q,Ot(M.deltaY>0?St():Lt());return}bt();let P=Cn(M.deltaY*(M.deltaMode?30:1),-240,240);H=Cn(H+P*.028,-26,26)},{passive:!0}),i.addEventListener("pointerdown",M=>{if(!(Et!="play"||ie||Zt||y)){if(M.pointerType=="mouse"){$n=M.clientX,Ki=M.clientY,Ni=M.button==2?2:yn?1:!1,ji=.32,Mt($n,Ki,M.button==2,!0);return}Kt.on=!0,Kt.id=M.pointerId,Kt.sx=M.clientX,Kt.sy=M.clientY,Kt.x=Kt.y=Kt.m=0;try{i.setPointerCapture(M.pointerId)}catch{}}}),i.addEventListener("pointermove",M=>{if(!Kt.on||M.pointerId!=Kt.id)return;let P=M.clientX-Kt.sx,q=M.clientY-Kt.sy,nt=Math.hypot(P,q);if(Kt.m=Math.max(Kt.m,nt),nt<8){Kt.x=Kt.y=0;return}bt(),u.auto=null;let _t=Math.min(1,nt/60);Kt.x=P/nt*_t,Kt.y=q/nt*_t,H=0;let mt=Ut("#joy");mt.style.transform=`translate(${Kt.sx-55}px,${Kt.sy-55}px)`,mt.classList.add("on"),mt.firstElementChild.style.transform=`translate(${Kt.x*34}px,${Kt.y*34}px)`}),addEventListener("pointerup",()=>Ni=!1);let ni=M=>{if(Kt.on){if(Kt.on=!1,Ut("#joy").classList.remove("on"),Kt.m<8){let P=null,q=34;R.forEach(nt=>{if(nt.sx==null||!nt.vis)return;let _t=Math.hypot(nt.sx-M.clientX,nt.sy+40-M.clientY);_t<q&&(q=_t,P=nt)}),P?x(P):Mt(M.clientX,M.clientY,!1,!0)}Kt.x=Kt.y=0}};i.addEventListener("pointerup",ni),i.addEventListener("pointercancel",ni);let dr=0;function ua(){let M=Ut("#panel form"),P=nt=>M.elements[nt].value.trim(),q=Ut("#panel .msg");M.addEventListener("submit",nt=>{if(nt.preventDefault(),P("_honey"))return;let _t=M.querySelector("[type=submit]");_t.disabled=!0,_t.textContent="\u9001\u4FE1\u4E2D\u2026";let mt="\u304A\u540D\u524D: "+P("name")+`
\u4F1A\u793E\u540D: `+(P("org")||"\uFF08\u672A\u8A18\u5165\uFF09")+`
\u30E1\u30FC\u30EB: `+P("mail")+`
\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9: `+P("kind")+`
\u5E0C\u671B\u6642\u671F: `+P("when")+`

\u3054\u76F8\u8AC7\u5185\u5BB9:
`+(P("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"),Ht=()=>{_t.disabled=!1,_t.textContent="\u9001\u4FE1\u3059\u308B \u2192",q.className="msg ng",q.innerHTML=`\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u304A\u624B\u6570\u3067\u3059\u304C <a href="mailto:info@aimania.tech?subject=${encodeURIComponent("AI mania inc. \u3078\u306E\u3054\u76F8\u8AC7")}&body=${encodeURIComponent(mt)}">info@aimania.tech</a> \u3078\u30E1\u30FC\u30EB\u3067\u304A\u9001\u308A\u304F\u3060\u3055\u3044\u3002`};fetch("https://formsubmit.co/ajax/info@aimania.tech",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"\u3010AI mania inc.\u3011\u3054\u76F8\u8AC7\uFF08"+P("kind")+"\uFF09",_template:"table",_captcha:"false",\u304A\u540D\u524D:P("name"),\u4F1A\u793E\u540D:P("org")||"\uFF08\u672A\u8A18\u5165\uFF09",email:P("mail"),\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9:P("kind"),\u5E0C\u671B\u6642\u671F:P("when"),\u3054\u76F8\u8AC7\u5185\u5BB9:P("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"})}).then(te=>te.json()).then(te=>{te&&String(te.success)=="true"?(M.hidden=!0,q.className="msg ok",q.textContent="\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u3054\u76F8\u8AC7\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30E1\u30FC\u30EB\u3067\u3054\u9023\u7D61\u3057\u307E\u3059\u3002",De.fx("clear")):Ht()}).catch(Ht)})}let fr=[[kt.brick,"#D8573F","\u308C\u3093\u304C"],[kt.plank,"#C08A50","\u6728\u306E\u677F"],[kt.stone,"#9A9DA4","\u77F3"],[kt.grass,"#7DB046","\u8349"],[kt.glass,"#BFE6F5","\u30AC\u30E9\u30B9"],[kt.con,F.y,"\u9EC4"],[kt.con,F.b,"\u9752"]],yn=0,Ni=!1,gs=2,$n=0,Ki=0,ji=0,Ui=0,da=-9,fa=(M,P)=>"#"+new Nt(M).multiplyScalar(P).getHexString(),pa=M=>`<svg viewBox="0 0 24 24"><path d="M12 2l9 5-9 5-9-5z" fill="${M}"/><path d="M3 7l9 5v10l-9-5z" fill="${fa(M,.62)}"/><path d="M21 7l-9 5v10l9-5z" fill="${fa(M,.38)}"/></svg>`;Ut("#tools").innerHTML=`<button type="button" class="on" aria-label="\u3042\u308B\u304F"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-3 7z" fill="#FFD21F" stroke="#1D1D1F"/></svg><span>\u3042\u308B\u304F</span></button><button type="button" aria-label="\u307B\u308B"><svg viewBox="0 0 24 24"><path d="M4 21l-1-1L14 8l2 2z" fill="#B07A45"/><path d="M7 3c6-1 12 4 14 13l-2 1C16 10 12 7 6 6z" fill="#7CCBEE" stroke="#1D1D1F"/></svg><span>\u307B\u308B</span></button><button type="button" class="mo" aria-label="\u30D6\u30ED\u30C3\u30AF\u3092\u7F6E\u304F">${pa(F.y)}<span>\u304A\u304F</span></button>`+fr.map(M=>`<button type="button" aria-label="${M[2]}\u3092\u7F6E\u304F">${pa(M[1])}<span>${M[2]}</span></button>`).join("");let Oi=M=>{yn=M,M>1&&(gs=M),ca("#tools button:not(.mo)").forEach((P,q)=>P.classList.toggle("on",M==q)),Ut("#tools").classList.toggle("open",M>1)};Ut("#tools").addEventListener("click",M=>{let P=M.target.closest("button");P&&(P.classList.contains("mo")?Oi(yn>1?0:gs):Oi(ca("#tools button:not(.mo)").indexOf(P)))});let b=new Je;{let M=new Vn({color:new Nt(1.9,1.45,.2)});for(let P=0;P<20;P++){let q=new xe(new ke(.34,.12,.34),M),nt=P/20*6.2832;q.position.set(Math.cos(nt),0,Math.sin(nt)),b.add(q)}b.visible=!1,a.add(b)}let V=new Je;{let M=new Vn({color:new Nt(1.6,1.6,1.6)});for(let P=0;P<3;P++)for(let q=-1;q<2;q+=2)for(let nt=-1;nt<2;nt+=2){let _t=new xe(new ke(P==0?1.06:.05,P==1?1.06:.05,P==2?1.06:.05),M);_t.position.setComponent((P+1)%3,q*.515),_t.position.setComponent((P+2)%3,nt*.515),V.add(_t)}V.visible=!1,a.add(V)}{let M=new Je,P=_t=>new $e({color:_t}),q=new xe(new ke(.12,1.25,.12),P("#8A5A36")),nt=new xe(new ke(.16,.2,1),P("#7CCBEE"));nt.position.y=.6,M.add(q,nt),M.position.set(0,.25,.42),M.rotation.x=.7,M.traverse(_t=>_t.castShadow=!0),S.userData.ar[1].add(M)}let st=new Wr,tt=new Wt;function et(M,P){tt.set(M/innerWidth*2-1,1-P/innerHeight*2),st.setFromCamera(tt,o);let q=_.yard.ray(st.ray.origin,st.ray.direction,u.z,{z:u.z+2,y:u.y+2.4}),nt=null,_t=q?q.t+.6:1e9;if(_.spots.forEach(Ht=>{if(!Ht.m||!Ht.m.visible||Math.abs(Ht.z-u.z)>50)return;let te=st.intersectObject(Ht.m)[0];te&&te.distance<_t&&(_t=te.distance,nt=Ht)}),nt)return{spot:nt};if(!q)return null;let mt=_.yard.cell(q);return{h:q,c:mt,ok:mt.c.distanceTo(E.set(u.x,u.y+1,u.z))<13.5}}function Mt(M,P,q,nt){let _t=et(M,P);if(_t){if(_t.spot){if(nt){let mt=R.find(Ht=>Ht.work==_t.spot.id);mt&&x(mt)}return}if(yn==0&&!q){if(nt){bt();let mt=_t.h.t;u.auto={x:st.ray.origin.x+st.ray.direction.x*mt,z:st.ray.origin.z+st.ray.direction.z*mt,s:0},H=0,ht(u.auto.x,st.ray.origin.y+st.ray.direction.y*mt,u.auto.z,5,.25,"#FFD21F")}return}if(!_t.ok){nt&&ve-da>3&&(da=ve,_e("\u3082\u3046\u5C11\u3057\u8FD1\u3065\u304F\u3068\u3001\u3055\u308F\u308C\u307E\u3059"));return}if(Ui=1,u.a=Math.atan2(_t.c.c.x-u.x,_t.c.c.z-u.z),yn==1&&!q){let mt=_.yard.dig(_t.h);_.yard.mow(mt.c.x,mt.c.y+.5,mt.c.z),De.fx("dig"),ht(mt.c.x,mt.c.y,mt.c.z,14,.42,mt.m==kt.grass?"#8C5E3A":mt.col),Yt+=10,mt.m==kt.gem&&(Yt+=300,De.fx("get"),ht(mt.c.x,mt.c.y,mt.c.z,26,.8,mt.col),_e("\u5149\u308B\u77F3\u3092\u898B\u3064\u3051\u305F\uFF01\u3000+300")),Ue()}else{let mt=fr[(yn>1?yn:gs)-2],Ht=_t.c.nr,te=_t.c.c.clone(),tn=_t.c.sz,Pn=Math.abs(Ht.x)>.7?tn[0]:Math.abs(Ht.y)>.7?tn[1]:tn[2];if(te.addScaledVector(Ht,Pn/2+.5),Math.abs(te.x-u.x)<.95&&Math.abs(te.z-u.z)<.95&&te.y>u.y-.4&&te.y<u.y+2.2)return;_.yard.add({x:te.x,y:te.y,z:te.z,w:1,h:1,d:1,c:mt[1],m:mt[0],g:0}),De.fx("put"),Yt+=10,Ue()}}}document.addEventListener("click",M=>{let P=M.target.closest("button");P&&M.detail>0&&!P.closest("#panel")&&P.blur()}),i.addEventListener("contextmenu",M=>M.preventDefault()),addEventListener("pointermove",M=>{$n=M.clientX,Ki=M.clientY,M.pointerType=="mouse"&&(V._m=M.target==i)});let Ft=0;function At(M){if(Ui=Math.max(0,Ui-M*4.5),Ni&&Et=="play"&&!ie&&!Zt&&(ji-=M,ji<=0&&(ji=.2,Mt($n,Ki,Ni==2,!1))),Ft-=M,Ft<=0&&(Ft=.045,V.visible=!1,V._m&&Et=="play"&&!ie&&!Zt&&!y)){let P=et($n,Ki);i.style.cursor=P&&P.spot||yn==0?"pointer":P&&P.ok?"crosshair":"",P&&P.ok&&yn&&(V.visible=!0,V.position.copy(P.c.c),V.quaternion.copy(P.c.q),V.scale.set(...P.c.sz.map(q=>Math.max(q,.12))))}}let It=new Y,qt=new Y,Xt=new Y,se=new Y,Vt=(M,P)=>Zt||Math.abs(M-u.z+8)<P,le=0,Le=0;addEventListener("pointermove",M=>{le=M.clientX/innerWidth-.5,Le=M.clientY/innerHeight-.5});let ve=0,we=performance.now(),Zt=!1,zt=[17,11,8,17,14,15,10,15,8,19],sn=_n.map((M,P)=>{let q=document.createElement("button");q.type="button",q.className="pin ovp"+(P%2?" dn":""),q.innerHTML=`<small>${M.n}</small><span>${M.t}</span>`,q.style.setProperty("--c",[F.y,F.sky,F.p,F.b,F.r,F.g,F.p,F.y,F.sky,F.r][P]),q.addEventListener("click",()=>{he(!1),Gt(M.id)}),Ut("#tags").append(q);let nt=[-6,-33,-60,-95,-121,-144,-158,-203,-250,-279][P];return{b:q,s:M,z:nt,i:P}});function he(M){M!=Zt&&(M&&(U(),Et=="title"&&Se(!1,!0)),Zt=M,H=0,document.body.classList.toggle("ov",M),De.fx("open"),Ut("#mapb").textContent=M?"\u3082\u3069\u308B":"\u5168\u4F53\u56F3",Ue())}function vi(){sn.forEach(M=>{let P=Zt;if(P){let q=M.i%2,nt=L;E.set(Dt(M.z)+(nt?q?19:-19:q?20:0),Ce(M.z)+(nt?2:q?-6:zt[M.i]+3),M.z).project(o);let _t=(E.x*.5+.5)*innerWidth,mt=(-E.y*.5+.5)*innerHeight,Ht=(M.b.offsetWidth||120)/2+6;M.b.style.transform=`translate(${Cn(_t,Ht,innerWidth-Ht)|0}px,${mt+(q&&!nt?16:-12)|0}px) translate(-50%,${q&&!nt?0:-100}%)`}M.b._v!=P&&(M.b._v=P,M.b.classList.toggle("on",P),M.b.tabIndex=P?0:-1),M.b.classList.toggle("nr",P&&M.i==Ie)})}function Ve(M){ve+=M;let P=ve,q=0,nt=0;if(Et=="play"&&!ie&&!Zt&&!y&&Yn>.35&&(q=(Ne.r||0)-(Ne.l||0)+Kt.x,nt=(Ne.d||0)-(Ne.u||0)+Kt.y-dr,!q&&!nt&&Math.abs(H)>.2)){let ft=Math.sign(H);nt=-ft*Cn(Math.abs(H)/3,.4,1.5);let fe=Dt(u.z-ft*2);q=Cn((fe-u.x)*.6,-.8,.8),H-=ft*Math.min(Math.abs(H),Math.abs(nt)*8.6*M)}if(u.auto&&Et=="play"&&!ie&&!Zt&&!y){let ft=u.auto;if(ft.stop){q=nt=0;let fe=ft.z-u.z,Xe=Math.min(ft.v,3+Math.abs(fe)*4.2)*M;if(Math.abs(fe)<.12)u.x=vn(u.x,ft.x,1-Math.exp(-M*9)),(Math.abs(u.x-ft.x)<.12||(ft.s+=M)>.5)&&(it=ft.stop,u.auto=null,u.a=Math.atan2(it.c.x-u.x,it.c.z-u.z),De.fx("card"));else{let qe=u.z+Math.sign(fe)*Math.min(Math.abs(fe),Xe),yi=Math.min(1,Math.abs(ft.z-qe)/8),Mi=vn(ft.x,Dt(qe),yi);u.x=vn(u.x,Mi,1-Math.exp(-M*8)),u.z=qe,u.y=vn(u.y,Ce(qe),1-Math.exp(-M*14)),u.a+=Math.atan2(Math.sin((fe<0?Math.PI:0)-u.a),Math.cos((fe<0?Math.PI:0)-u.a))*(1-Math.exp(-M*12)),ft.run=1}}else if(q||nt)u.auto=null;else{let fe=ft.x-u.x,Xe=ft.z-u.z,qe=Math.hypot(fe,Xe);qe<.5?u.auto=null:(q=fe/qe*1.35,nt=Xe/qe*1.35,ft.s=Math.hypot(u.x-(ft.px??1e9),u.z-(ft.pz??1e9))<M*1.2?ft.s+M:0,ft.px=u.x,ft.pz=u.z,ft.s>.35&&ft.s<.35+M*1.5&&ur(),ft.s>1.3&&(u.auto=null))}}let _t=Math.hypot(q,nt);_t>1&&Math.abs(H)<=.2&&!u.auto&&(q/=_t,nt/=_t);let mt=10.5;u.vx=vn(u.vx||0,q*mt,1-Math.exp(-M*10)),u.vz=vn(u.vz||0,nt*mt,1-Math.exp(-M*10));let Ht=_.yard,te=Cn(u.x+u.vx*M,-34,34),tn=Cn(u.z+u.vz*M,-296,23);_.solids.forEach(ft=>{if(ft[2]>1.45||ft[3])return;let fe=te-ft[0],Xe=tn-ft[1],qe=Math.hypot(fe,Xe),yi=ft[2]+.5;qe<yi&&qe>.01&&(te=ft[0]+fe/qe*yi,tn=ft[1]+Xe/qe*yi)}),Et=="play"&&!Ht.wall(u.x,u.z,u.y)&&(Ht.wall(te,u.z,u.y)&&(te=u.x),Ht.wall(te,tn,u.y)&&(tn=u.z)),u.x=te,u.z=tn;let Pn=u.auto&&u.auto.run?1:Math.hypot(u.vx,u.vz)/mt,Ln=Et=="play"?Ht.floor(u.x,u.z,u.y+1.32):Ce(u.z);if(u.vy-=26*M,u.y+=u.vy*M,u.y<Ln&&(u.y=u.y<Ln-.02&&u.vy<=0?vn(u.y,Ln,1-Math.exp(-M*24)):Ln,u.y>Ln-.03&&(u.y=Ln),u.vy=0),u.g=Ln,u.y<Ce(u.z)-20){let ft=_n[Ie];u.z=ft.z,u.x=Dt(u.z),u.y=Ce(u.z)+7,u.vy=0,H=0,wt=!0,_e("\u304A\u3063\u3068\uFF01\u3000\u5CF6\u304B\u3089\u843D\u3061\u307E\u3057\u305F")}if(Pn>.08){let fe=Math.atan2(u.vx,u.vz)-u.a;fe=Math.atan2(Math.sin(fe),Math.cos(fe)),u.a+=fe*(1-Math.exp(-M*12))}S.position.set(u.x,u.y,u.z),S.rotation.y=u.a,u.walk+=M*Math.max(.4,Pn),oh(S,u.walk,Pn),u.y>Ln+.1?S.userData.ar.forEach((ft,fe)=>ft.rotation.z=(fe?1:-1)*1.2):S.userData.ar.forEach(ft=>ft.rotation.z=0),Ui>0&&(S.userData.ar[1].rotation.x=-2.3*Math.sin(Ui*Math.PI)),At(M),w(u.z),I.forEach((ft,fe)=>{let Xe=Zt||Math.abs(ft.z-u.z)<62;if(ft.r.visible=Xe,!Xe)return;let qe=P*.5+ft.o,yi=Math.max(0,Math.sin(qe*1.3));ft.r.position.x=ft.hx+Math.sin(qe)*1.1,ft.r.position.z=ft.z+Math.cos(qe*.7)*.8;let Mi=Math.hypot(u.x-ft.r.position.x,u.z-ft.r.position.z);ft.r.rotation.y=Mi<6?Math.atan2(u.x-ft.r.position.x,u.z-ft.r.position.z):Math.sin(qe*.6)*1.4,oh(ft.r,P+ft.o,Mi<6?0:.5),ft.d=Mi,Mi<6?ft.r.position.y=Ce(ft.z)+Math.abs(Math.sin(P*6+fe))*.22:ft.r.position.y=Ce(ft.z)}),_.coins.forEach((ft,fe)=>{ft.visible&&(ft.rotation.y=P*3+fe*.4,Math.abs(ft.position.z-u.z)<1.3&&Math.abs(ft.position.x-u.x)<1.4&&Math.abs(ft.position.y-u.y-.9)<1.7&&Et=="play"&&(ft.visible=!1,Yt+=100,Ue(),De.fx("coin"),ht(ft.position.x,ft.position.y,ft.position.z,5,.4)))}),_.cards.forEach((ft,fe)=>{!ft.on&&!it&&!(u.auto&&u.auto.run)&&u.z<ft.z+1.6&&Et=="play"&&u.z>ft.z-14&&(ft.on=!0,Re++,Yt+=200,Ue(),Re==10&&setTimeout(()=>{m.visible=!0,_e("10\u306E\u3053\u3068\u3070\u3001\u305C\u3093\u3076\u96C6\u3081\u305F\uFF01\u3000\u738B\u51A0\u3092\u3069\u3046\u305E","big"),De.fx("get"),ht(u.x,u.y+2,u.z,80,1.2),Yt+=1e3,Ue()},900)),ft.t=vn(ft.t,ft.on?1:0,1-Math.exp(-M*5)),ft.g.rotation.y=ft.ry+ft.t*Math.PI*2*(ft.on,1)-(ft.t<.99&&ft.on,0),ft.g.position.y=2.55+Math.sin(P*1.6+fe)*.1+Math.sin(ft.t*Math.PI)*.8});{let ft=g,fe=Math.atan2(u.x-ft.position.x,u.z-ft.position.z);ft.rotation.y=Et=="title"||Zt?.86+Math.sin(P*.35)*.1:vn(ft.rotation.y,fe,1-Math.exp(-M*1.2)),ft.position.y=(Et=="title"?-4:-9)+Math.sin(P*.6)*.5,ft.userData.ar[1].rotation.x=-2.6+Math.sin(P*2.2)*.35*(Et=="title"||Zt?1:0),ft.userData.ar[1].position.y=1,ft.visible=Et=="title"||Zt||u.z>-150}_.anim.forEach(ft=>ft(P,M,Vt)),X(M),re(M,P),_.clouds.visible=!Zt,_.clouds.position.x=Math.sin(P*.02)*7;let hn=L,ga=p.ch*(hn?1.25:1),xs=p.cd*(hn?1.12:1),xa=Dt(u.z-12);if(Xt.set(vn(u.x,Dt(u.z),.55)+le*2.4,u.y*.8+Ce(u.z-4)*.2+ga-Le*1.4,u.z+xs),se.set(vn(u.x,xa,.55),u.y+p.cl,u.z-9),ue&&ue.id=="gacha"&&ie=="gacha"&&(Xt.set(_.gacha.pos.x+(hn?0:4),7.4,_.gacha.pos.z+(hn?33:25)),se.set(_.gacha.pos.x-(hn?0:5.2),hn?2:7,_.gacha.pos.z)),it&&!Zt&&Et=="play"&&ie!="gacha"&&(ne(it),Xt.copy(it.e),Xt.x+=le*1.2,Xt.y-=Le*.7,se.copy(it.l)),y&&(!y.w&&ie!=y.p.id?y=null:(Xt.copy(y.e),se.copy(y.c))),Zt)if(hn)Xt.set(48,205,78),se.set(0,0,-118);else{let ft=Math.max(1,1.72/o.aspect);Xt.set(148*ft,186*ft,28),se.set(-6,-8,-126)}if(Et=="title"){let ft=Md?0:P*.1;Xt.set(hn?20:33+Math.sin(ft)*4,hn?30:20+Math.sin(ft*.8)*2,hn?44:31+Math.cos(ft)*3),se.set(hn?-6:-43,hn?8:4,hn?-40:-42)}else Yn<1&&(Yn=Math.min(1,Yn+M/1.9));let _s=wt?1:1-Math.exp(-M*(Et=="title"?1.4:Yn<1?2.2:Zt?3.4:y?6.5:it?3.8:5.2));It.lerp(Xt,_s),qt.lerp(se,_s),wt=!1,o.position.copy(It),Fe>0&&(Fe-=M,o.position.x+=Math.sin(P*70)*Fe*.3),o.lookAt(qt),o.updateMatrixWorld(),c.color.copy(p.sc),c.intensity=p.si;let uh=Math.round(u.x/2)*2,dh=Math.round((u.z-15)/2)*2;c.target.position.set(uh,u.y,dh);let Rl=p.sd.y<.3?E.copy(p.sd).setY(.32).normalize():p.sd;c.position.set(uh+Rl.x*95,u.y+Rl.y*95,dh+Rl.z*95),l.color.copy(p.hc),l.groundColor.copy(p.gc),l.intensity=p.hi,_.shade.night.value=Math.max(p.night,p.sunset*.55),_.shade.time.value=P,Tt=vn(Tt,it&&!Zt?1:0,1-Math.exp(-M*4)),d.S.fk.value=Tt,it&&(d.S.fp.value.copy(it.c),d.S.fr2.value=Math.max(it.w,it.h)*.62);let mr=Zt||y||Et=="title"?1e4:it?it.cut??it.c.z-1.2:u.z;_.shade.cut.value.set(mr,u.y-Tt*2),_.boards.forEach(ft=>ft.visible=ft.position.z<mr+4.5),_.cards.forEach(ft=>ft.g.visible=ft.z<mr+7),_.gacha.balls.forEach(ft=>ft.visible=_.gacha.pos.z<mr+4),_.gacha.knob.visible=_.gacha.pos.z<mr+6,_.clouds.userData.mat.emissiveIntensity=.18*(1-p.night)+.02,f.intensity=v.intensity=p.night*95*(1-Tt*.86),h.intensity=p.night*(16-Tt*9),f.position.set(Dt(u.z-10)-5,6,u.z-9),v.position.set(Dt(u.z-3)+5,6,u.z-4),h.position.set(u.x,u.y+3.4,u.z+1.5);let rn=d.S,vs=d.F;rn.top.value.copy(p.top),rn.mid.value.copy(p.mid),rn.bot.value.copy(p.bot),rn.sunDir.value.copy(p.sd),rn.sunCol.value.copy(p.sc),rn.hero.value.set(u.x,u.y+1,u.z),rn.fogD.value=Zt?4e-4:p.fog*(Et=="title"?.6:1),rn.pale.value=Zt?.55:0,(Et=="title"||Zt)&&(rn.bot.value.set("#DCDCD6"),rn.mid.value.set("#78B6E2"),rn.top.value.set("#2C7FCB")),rn.night.value=p.night,rn.sunset.value=p.sunset,rn.wet.value=p.wet,rn.time.value=P,Bt&&(Qt+=(de?1:-1)*M*(30+Math.abs(Qt)*1.8),de&&Qt>420&&(Qt=420,Bt=0),!de&&Qt<=0&&(Qt=0,Bt=0),!de&&Qt>150&&(Qt=150)),rn.codeR.value=Qt,rn.codeOn.value=Qt>0?1:0,vs.codeOn.value=Qt>40?1:0,Me=Math.max(0,Me-M*1.8),vs.flash.value=Me*.7,vs.time.value=P;{let ft=1-p.night;d.Y.amt.value=(Et=="title"?1.15:.95)*(Zt?0:1)*(.25+.75*ft),vs.rayC.value.copy(p.sc).multiplyScalar(1.15),p.night>.5&&vs.rayC.value.set("#5B4FB0")}vs.bloom.value=vn(.18,.34,p.night)+(Qt>40?.2:0);let gr=0;if(_n.forEach((ft,fe)=>{u.z<=ft.z+3&&(gr=fe)}),gr!=Ie&&Et=="play"){Ie=gr;let ft=_n[gr],fe=Ut("#stg");if(fe.innerHTML=`<small>${ft.n}</small><b>${Ze(ft.e)}</b><span>${ft.t}</span>`,Ut("#h-n").textContent=ft.n,De.zone(gr),ft.id=="contact"&&!cn){cn=!0,De.fx("clear");for(let Xe=0;Xe<9;Xe++)setTimeout(()=>{ht(Dt(-279)+(Xe%3-1)*8,Ce(-279)+11+Xe%2*4,-281,24,1.3),Xe%3==0&&De.fx("get")},Xe*420)}}{let ft=0;for(;ft<_n.length-1&&u.z<=_n[ft+1].z;)ft++;let fe=_n[ft],Xe=_n[ft+1],qe=Cn((ft+(Xe?Cn((fe.z-u.z)/(fe.z-Xe.z),0,1):0))/(_n.length-1),0,1);Ut("#rail").style.setProperty("--p",qe.toFixed(4)),Ut("#rail")._c!=Ie&&(Ut("#rail")._c=Ie,ca("#rail li").forEach((yi,Mi)=>{yi.classList.toggle("on",Mi==Ie),yi.classList.toggle("done",Mi<Ie)}))}We(),vi()}let pr=[];R.forEach(M=>M.z_=M.z);let ii=[...R].sort((M,P)=>P.z-M.z);function si(){it?A(it.id):ue&&x(ue)}function ge(){let M=u.auto&&u.auto.stop,P=it||M,q=St(),nt=Lt(),_t=[P&&P.id,!!it,ue&&ue.id,yt,q&&q.id,nt&&nt.id,Ie].join("|"),mt=Ut("#bar");if(mt._k==_t)return;mt._k=_t;let Ht=ut(),te=P?Ht.indexOf(P):-1,tn="",Pn="",Ln="";if(P)tn=P.k,Pn=P.t,Ln=P.d;else if(ue){let xs=ot.find(_s=>_s.id==ue.id),xa=ue.work&&An.find(_s=>_s.id==ue.work);tn=ue.s,Pn=ue.l,Ln=xs?xs.d:xa?xa.s:""}else{let xs=_n[Ie];tn="\u3044\u307E\u3044\u308B\u5834\u6240",Pn=xs.t,Ln=Fi?"\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3059\u308B\u3068\u6B69\u3051\u307E\u3059\u3002\u884C\u304D\u305F\u3044\u6240\u3092\u30BF\u30C3\u30D7\u3057\u3066\u3082\u3002":"\u77E2\u5370\u30AD\u30FC\u304B\u3001\u884C\u304D\u305F\u3044\u6240\u3092\u30AF\u30EA\u30C3\u30AF\u3067\u6B69\u3051\u307E\u3059\u3002"}Ut("#b-k").textContent=yt&&te>=0?`\u304A\u3059\u3059\u3081 ${te+1} / ${Ht.length}\u3000${tn.replace(/ \d+\/\d+$/,"")}`:tn,Ut("#b-t").textContent=Pn,Ut("#b-d").textContent=Ln;let hn=Ut("#act");hn.hidden=!(it||!P&&ue),hn.textContent=it?it.b:"\u304F\u308F\u3057\u304F\u898B\u308B";let ga=Ut("#next");ga.hidden=!q,ga.innerHTML=q?`<small>\u3064\u304E\u3078</small>${Ze(q.id=="contact"?"\u76F8\u8AC7\u3059\u308B":{svc:1,manifesto:1}[q.id]||q.t.length>13?{manifesto:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",svc:"\u3067\u304D\u308B\u3053\u3068",secret:"\u975E\u516C\u958B\u4E8B\u4F8B","w-secret":"\u975E\u516C\u958B\u306E\u4E8B\u4F8B"}[q.id]||q.t.replace(/ .*| 様$/,""):q.t)} <b>\u25B6</b>`:"",Ut("#prev").disabled=!nt,Ut("#md").textContent=yt?"\u81EA\u7531\u306B\u6B69\u304F":"\u304A\u3059\u3059\u3081\u3092\u9806\u756A\u306B\u898B\u308B",mt.classList.toggle("mv",!!M),document.body.classList.toggle("tour",yt)}function We(){let M=innerWidth,P=innerHeight,q=null,nt=1e9;if(!it&&!(u.auto&&u.auto.stop)&&ii.forEach(mt=>{let Ht=Math.hypot(mt.x-u.x,mt.z-u.z);if(Ht<mt.r&&mt.z<u.z+4){let te=Ht-(mt.small?1:0);te<nt&&(nt=te,q=mt)}}),q!=ue&&(ue&&ue.el.classList.remove("nr","on"),ue=q),ue){let mt=ue,Ht=Et=="play"&&!ie&&!Zt&&!y&&Yn>.5;E.copy(mt.v).project(o),mt.sx=Cn((E.x*.5+.5)*M,90,M-90),mt.sy=Math.max(110,(-E.y*.5+.5)*P-12),mt.vis=Ht,mt.el.style.transform=`translate(${mt.sx|0}px,${mt.sy|0}px) translate(-50%,-100%)`,mt.el.classList.toggle("on",Ht),mt.el.classList.add("nr")}let _t=it||ue;if(b.visible=!!_t&&!Zt&&Et=="play",b.visible){let mt=it?u.x:ue.x,Ht=it?u.z:ue.z+(ue.small?1.6:4),te=(it||ue.small?1.5:3)*(1+Math.sin(ve*4)*.05);b.position.set(mt,(it?u.y:Ce(Ht))+.08,Ht),b.scale.set(te,1,te),b.rotation.y=ve*.5}ge(),I.forEach(mt=>{let Ht=mt.r.visible&&mt.d<5&&!it&&!ie&&!Zt&&!yt&&Et=="play";Ht&&(E.set(mt.r.position.x,mt.r.position.y+3.1,mt.r.position.z).project(o),mt.el.style.transform=`translate(${Cn((E.x*.5+.5)*M,64,M-64)|0}px,${(-E.y*.5+.5)*P|0}px) translate(-50%,-100%)`),mt.el._v!=Ht&&(mt.el._v=Ht,mt.el.classList.toggle("on",Ht))})}Ut("#next").addEventListener("click",()=>Ot(St())),Ut("#prev").addEventListener("click",()=>Ot(Lt())),Ut("#md").addEventListener("click",()=>{yt=!yt,yt?Ot(St()||Lt()):(u.auto=null,bt())}),Ut("#wk").addEventListener("click",()=>{Et=="title"&&Se(!1,!0),A("list")}),Ut("#act").addEventListener("click",si);let Mn=0,Ae=0,ze=0,In=0,Bi=[..._.boards];function ma(){requestAnimationFrame(ma);let M=performance.now(),P=Math.min(.05,(M-we)/1e3);if(we=M,!document.hidden){if(Ve(P),((In++&1)==0||wt)&&(t.shadowMap.needsUpdate=!0),Bi.length&&In%3==0){let q=Bi[0].material.map,nt=q.image;nt&&nt.complete!==!1&&nt.width?(t.initTexture(q),Bi.shift()):Bi.push(Bi.shift())}if(d.render(a,o,B),!El.has("shot")&&(Mn+=M-(ma.p||M),ma.p=M,Ae++,Ae==45)){let q=Mn/45;Ae=Mn=0,q>24&&ze<5&&(ze++,Z*=1.28,G(),ze==3&&(c.shadow.mapSize.set(1024,1024),c.shadow.map&&c.shadow.map.dispose(),c.shadow.map=null))}}}window.__w={P:u,step:Ve,render:()=>{t.shadowMap.needsUpdate=!0,d.render(a,o,B)},go(M,P){it=null,u.auto=null,u.z=M,u.x=Dt(M)+(P||0),u.y=Ce(M),wt=!0},start:Se,hit:Mt,aim:et,STOPS:ot,goStop:Ot,camOf:ne,next:()=>Ot(St()),get focus(){return it},set tour(M){yt=M},boards:_.boards,setTool:Oi,yard:_.yard,open:A,close:U,setCode:Ji,spin:lt,over:he,code(M){Qt=M,Bt=0,de=M>0?1:0},title(){},info:()=>[t.info.render,_.count,_.yard.n],cam:o,poi:R,skip(){Yn=1}},Ve(.016),wt=!0,Ve(.016),t.shadowMap.needsUpdate=!0,d.render(a,o,B),r(100),setTimeout(()=>{Ut("#boot").classList.add("rdy");let M=decodeURIComponent(location.hash.slice(1));if(!El.has("shot")&&M&&(k[M]||_n.some(P=>P.id==M))){let P=_n.find(q=>q.id==(M.startsWith("w-")||M=="list"?"works":ps.some(nt=>nt.id==M)?"services":M));P&&(u.z=P.z,u.x=Dt(P.z),u.y=Ce(P.z),ae()),Se(!1,!0),k[M]&&setTimeout(()=>A(M),500)}},250),El.has("shot")||ma()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
