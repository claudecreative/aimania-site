(()=>{var Ph=0,$l=1,Lh=2;var Zl=0,Dr=1,Dh=2,Hs=3,Ni=0,vn=1,Gn=2,Ki=0,Ws=1,Jl=2,Kl=3,jl=4,Fh=5;var ji=100,Nh=101,Uh=102,Oh=103,Bh=104,zh=200,kh=201,Gh=202,Vh=203,Ql=204,tc=205,Hh=206,Wh=207,Xh=208,qh=209,Yh=210,$h=211,Zh=212,Jh=213,Kh=214,Fa=0,Na=1,Ua=2,ws=3,Oa=4,Ba=5,za=6,ka=7,ho=0,jh=1,Qh=2,Vn=0,ec=1,nc=2,ic=3,sc=4,rc=5,ac=6,oc=7;var lc=300,Si=301,Ui=302,Fr=303,Nr=304,As=1e3,ei=1001,Ga=1002,Me=1003,uo=1004;var cc=1005;var Ke=1006,tu=1007;var bi=1008;var dn=1009,hc=1010,uc=1011,Xs=1012,fo=1013,Zn=1014,sn=1015,Dn=1016,po=1017,mo=1018,Qi=1020,dc=35902,fc=35899,pc=1021,mc=1022,Fn=1023,ii=1026,ci=1027,go=1028,xo=1029,Oi=1030,_o=1031;var vo=1033,Ur=33776,Or=33777,Br=33778,zr=33779,yo=35840,Mo=35841,So=35842,bo=35843,To=36196,wo=37492,Ao=37496,Eo=37488,Co=37489,kr=37490,Ro=37491,Io=37808,Po=37809,Lo=37810,Do=37811,Fo=37812,No=37813,Uo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Go=37819,Vo=37820,Ho=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,Gr=36285,Zo=36286;var pr=2300,Va=2301,Pa=2302,zl=2303,kl=2400,Gl=2401,Vl=2402;var eu=3200;var Vr=0,nu=1,Ti="",en="srgb",mr="srgb-linear",gr="linear",we="srgb";var La=7680;var iu=519,su=512,ru=513,au=514,gc=515,ou=516,lu=517,xc=518,_c=519,vc=35044;var yc="300 es",Bn=2e3,Es=2001;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(od.Float16Array=Float16Array);function ld(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=Cs("canvas");return i.style.display="block",i}var Kc={},Rs=null;function xr(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function hu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=hu(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=hu(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in Kc||(Kc[t]=!0,Qt(...i))}function uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var du={[Fa]:Fa,[Ua]:za,[Oa]:Oa,[ws]:Ba,[Na]:Na,[za]:Ua,[ka]:ka,[Ba]:ws},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,Ha=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function cd(i,t){return(i%t+t)%t}function ml(i,t,e){return(1-e)*i+e*t}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wc=class wc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var Vt=wc,je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],v=n[s+3],h=r[a+0],x=r[a+1],u=r[a+2],S=r[a+3];if(v!==S||l!==h||c!==x||d!==u){let g=l*h+c*x+d*u+v*S;g<0&&(h=-h,x=-x,u=-u,S=-S,g=-g);let m=1-o;if(g<.9995){let p=Math.acos(g),R=Math.sin(p);m=Math.sin(m*p)/R,o=Math.sin(o*p)/R,l=l*m+h*o,c=c*m+x*o,d=d*m+u*o,v=v*m+S*o}else{l=l*m+h*o,c=c*m+x*o,d=d*m+u*o,v=v*m+S*o;let p=1/Math.sqrt(l*l+c*c+d*d+v*v);l*=p,c*=p,d*=p,v*=p}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],v=r[a],h=r[a+1],x=r[a+2],u=r[a+3];return t[e]=o*u+d*v+l*x-c*h,t[e+1]=l*u+d*h+c*v-o*x,t[e+2]=c*u+d*x+o*h-l*v,t[e+3]=d*u-o*v-l*h-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),v=o(r/2),h=l(n/2),x=l(s/2),u=l(r/2);switch(a){case"XYZ":this._x=h*d*v+c*x*u,this._y=c*x*v-h*d*u,this._z=c*d*u+h*x*v,this._w=c*d*v-h*x*u;break;case"YXZ":this._x=h*d*v+c*x*u,this._y=c*x*v-h*d*u,this._z=c*d*u-h*x*v,this._w=c*d*v+h*x*u;break;case"ZXY":this._x=h*d*v-c*x*u,this._y=c*x*v+h*d*u,this._z=c*d*u+h*x*v,this._w=c*d*v-h*x*u;break;case"ZYX":this._x=h*d*v-c*x*u,this._y=c*x*v+h*d*u,this._z=c*d*u-h*x*v,this._w=c*d*v+h*x*u;break;case"YZX":this._x=h*d*v+c*x*u,this._y=c*x*v+h*d*u,this._z=c*d*u-h*x*v,this._w=c*d*v-h*x*u;break;case"XZY":this._x=h*d*v-c*x*u,this._y=c*x*v-h*d*u,this._z=c*d*u+h*x*v,this._w=c*d*v+h*x*u;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],v=e[10],h=n+o+v;if(h>0){let x=.5/Math.sqrt(h+1);this._w=.25/x,this._x=(d-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>v){let x=2*Math.sqrt(1+n-o-v);this._w=(d-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>v){let x=2*Math.sqrt(1+o-n-v);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+d)/x}else{let x=2*Math.sqrt(1+v-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ac=class Ac{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),v=2*(r*n-a*e);return this.x=e+l*c+a*v-o*d,this.y=n+l*d+o*c-r*v,this.z=s+l*v+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gl.copy(this).projectOnVector(t),this.sub(gl)}reflect(t){return this.sub(gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ac.prototype.isVector3=!0;var X=Ac,gl=new X,jc=new je,Ec=class Ec{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],v=n[7],h=n[2],x=n[5],u=n[8],S=s[0],g=s[3],m=s[6],p=s[1],R=s[4],E=s[7],I=s[2],A=s[5],f=s[8];return r[0]=a*S+o*p+l*I,r[3]=a*g+o*R+l*A,r[6]=a*m+o*E+l*f,r[1]=c*S+d*p+v*I,r[4]=c*g+d*R+v*A,r[7]=c*m+d*E+v*f,r[2]=h*S+x*p+u*I,r[5]=h*g+x*R+u*A,r[8]=h*m+x*E+u*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],v=d*a-o*c,h=o*l-d*r,x=c*r-a*l,u=e*v+n*h+s*x;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/u;return t[0]=v*S,t[1]=(s*c-d*n)*S,t[2]=(o*n-s*a)*S,t[3]=h*S,t[4]=(d*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=x*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xl.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xl.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ec.prototype.isMatrix3=!0;var te=Ec,xl=new te,Qc=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:Qc,fromXYZ:th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Qc,fromXYZ:th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var fe=hd();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rs===void 0&&(rs=Cs("canvas")),rs.width=t.width,rs.height=t.height;let s=rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var dd=0,vl=new X,hn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,s=ei,r=Ke,a=bi,o=Fn,l=dn,c=i.DEFAULT_ANISOTROPY,d=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ts(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=lc;hn.DEFAULT_ANISOTROPY=1;var Cc=class Cc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],v=l[8],h=l[1],x=l[5],u=l[9],S=l[2],g=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(v-S)<.01&&Math.abs(u-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(v+S)<.1&&Math.abs(u+g)<.1&&Math.abs(c+x+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,E=(x+1)/2,I=(m+1)/2,A=(d+h)/4,f=(v+S)/4,w=(u+g)/4;return R>E&&R>I?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=A/n,r=f/n):E>I?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=w/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=f/r,s=w/r),this.set(n,s,r,e),this}let p=Math.sqrt((g-u)*(g-u)+(v-S)*(v-S)+(h-d)*(h-d));return Math.abs(p)<.001&&(p=1),this.x=(g-u)/p,this.y=(v-S)/p,this.z=(h-d)/p,this.w=Math.acos((c+x+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cc.prototype.isVector4=!0;var Le=Cc,Xa=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yi=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Me,this.minFilter=Me,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var co=class co{constructor(t,e,n,s,r,a,o,l,c,d,v,h,x,u,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,v,h,x,u,S,g)}set(t,e,n,s,r,a,o,l,c,d,v,h,x,u,S,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=v,m[14]=h,m[3]=x,m[7]=u,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let h=a*d,x=a*v,u=o*d,S=o*v;e[0]=l*d,e[4]=-l*v,e[8]=c,e[1]=x+u*c,e[5]=h-S*c,e[9]=-o*l,e[2]=S-h*c,e[6]=u+x*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*d,x=l*v,u=c*d,S=c*v;e[0]=h+S*o,e[4]=u*o-x,e[8]=a*c,e[1]=a*v,e[5]=a*d,e[9]=-o,e[2]=x*o-u,e[6]=S+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*d,x=l*v,u=c*d,S=c*v;e[0]=h-S*o,e[4]=-a*v,e[8]=u+x*o,e[1]=x+u*o,e[5]=a*d,e[9]=S-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*d,x=a*v,u=o*d,S=o*v;e[0]=l*d,e[4]=u*c-x,e[8]=h*c+S,e[1]=l*v,e[5]=S*c+h,e[9]=x*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,x=a*c,u=o*l,S=o*c;e[0]=l*d,e[4]=S-h*v,e[8]=u*v+x,e[1]=v,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=x*v+u,e[10]=h-S*v}else if(t.order==="XZY"){let h=a*l,x=a*c,u=o*l,S=o*c;e[0]=l*d,e[4]=-v,e[8]=c*d,e[1]=h*v+S,e[5]=a*d,e[9]=x*v-u,e[2]=u*v-x,e[6]=o*d,e[10]=S*v+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,pd)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ei.crossVectors(n,Cn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ei.crossVectors(n,Cn)),Ei.normalize(),na.crossVectors(Cn,Ei),s[0]=Ei.x,s[4]=na.x,s[8]=Cn.x,s[1]=Ei.y,s[5]=na.y,s[9]=Cn.y,s[2]=Ei.z,s[6]=na.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],v=n[5],h=n[9],x=n[13],u=n[2],S=n[6],g=n[10],m=n[14],p=n[3],R=n[7],E=n[11],I=n[15],A=s[0],f=s[4],w=s[8],U=s[12],D=s[1],W=s[5],Y=s[9],k=s[13],K=s[2],Z=s[6],ot=s[10],rt=s[14],ut=s[3],lt=s[7],dt=s[11],Ct=s[15];return r[0]=a*A+o*D+l*K+c*ut,r[4]=a*f+o*W+l*Z+c*lt,r[8]=a*w+o*Y+l*ot+c*dt,r[12]=a*U+o*k+l*rt+c*Ct,r[1]=d*A+v*D+h*K+x*ut,r[5]=d*f+v*W+h*Z+x*lt,r[9]=d*w+v*Y+h*ot+x*dt,r[13]=d*U+v*k+h*rt+x*Ct,r[2]=u*A+S*D+g*K+m*ut,r[6]=u*f+S*W+g*Z+m*lt,r[10]=u*w+S*Y+g*ot+m*dt,r[14]=u*U+S*k+g*rt+m*Ct,r[3]=p*A+R*D+E*K+I*ut,r[7]=p*f+R*W+E*Z+I*lt,r[11]=p*w+R*Y+E*ot+I*dt,r[15]=p*U+R*k+E*rt+I*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],v=t[6],h=t[10],x=t[14],u=t[3],S=t[7],g=t[11],m=t[15],p=l*x-c*h,R=o*x-c*v,E=o*h-l*v,I=a*x-c*d,A=a*h-l*d,f=a*v-o*d;return e*(S*p-g*R+m*E)-n*(u*p-g*I+m*A)+s*(u*R-S*I+m*f)-r*(u*E-S*A+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],v=t[9],h=t[10],x=t[11],u=t[12],S=t[13],g=t[14],m=t[15],p=e*o-n*a,R=e*l-s*a,E=e*c-r*a,I=n*l-s*o,A=n*c-r*o,f=s*c-r*l,w=d*S-v*u,U=d*g-h*u,D=d*m-x*u,W=v*g-h*S,Y=v*m-x*S,k=h*m-x*g,K=p*k-R*Y+E*W+I*D-A*U+f*w;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/K;return t[0]=(o*k-l*Y+c*W)*Z,t[1]=(s*Y-n*k-r*W)*Z,t[2]=(S*f-g*A+m*I)*Z,t[3]=(h*A-v*f-x*I)*Z,t[4]=(l*D-a*k-c*U)*Z,t[5]=(e*k-s*D+r*U)*Z,t[6]=(g*E-u*f-m*R)*Z,t[7]=(d*f-h*E+x*R)*Z,t[8]=(a*Y-o*D+c*w)*Z,t[9]=(n*D-e*Y-r*w)*Z,t[10]=(u*A-S*E+m*p)*Z,t[11]=(v*E-d*A-x*p)*Z,t[12]=(o*U-a*W-l*w)*Z,t[13]=(e*W-n*U+s*w)*Z,t[14]=(S*R-u*I-g*p)*Z,t[15]=(d*I-v*R+h*p)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,v=o+o,h=r*c,x=r*d,u=r*v,S=a*d,g=a*v,m=o*v,p=l*c,R=l*d,E=l*v,I=n.x,A=n.y,f=n.z;return s[0]=(1-(S+m))*I,s[1]=(x+E)*I,s[2]=(u-R)*I,s[3]=0,s[4]=(x-E)*A,s[5]=(1-(h+m))*A,s[6]=(g+p)*A,s[7]=0,s[8]=(u+R)*f,s[9]=(g-p)*f,s[10]=(1-(h+S))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=as.set(s[0],s[1],s[2]).length(),o=as.set(s[4],s[5],s[6]).length(),l=as.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,d=1/o,v=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=d,Hn.elements[5]*=d,Hn.elements[6]*=d,Hn.elements[8]*=v,Hn.elements[9]*=v,Hn.elements[10]*=v,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,d=2*r/(e-t),v=2*r/(n-s),h=(e+t)/(e-t),x=(n+s)/(n-s),u,S;if(l)u=r/(a-r),S=a*r/(a-r);else if(o===Bn)u=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Es)u=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=v,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,d=2/(e-t),v=2/(n-s),h=-(e+t)/(e-t),x=-(n+s)/(n-s),u,S;if(l)u=1/(a-r),S=a/(a-r);else if(o===Bn)u=-2/(a-r),S=-(a+r)/(a-r);else if(o===Es)u=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=v,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=u,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};co.prototype.isMatrix4=!0;var ae=co,as=new X,Hn=new ae,fd=new X(0,0,0),pd=new X(1,1,1),Ei=new X,na=new X,Cn=new X,eh=new ae,nh=new je,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],v=s[2],h=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(h,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,x),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},md=0,ih=new X,os=new je,pi=new ae,ia=new X,rr=new X,gd=new X,xd=new je,sh=new X(1,0,0),rh=new X(0,1,0),ah=new X(0,0,1),oh={type:"added"},_d={type:"removed"},ls={type:"childadded",child:null},yl={type:"childremoved",child:null},Ml=!0,Sl=!0,_n=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new un,n=new je,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new te}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Ml,this.matrixWorldAutoUpdate=Sl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(sh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return ih.copy(t).applyQuaternion(this.quaternion),this.position.add(ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(rr,ia,this.up):pi.lookAt(ia,rr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),os.setFromRotationMatrix(pi),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oh),ls.child=t,this.dispatchEvent(ls),ls.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_d),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oh),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let v=l[c];r(t.shapes,v)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),v=a(t.shapes),h=a(t.skeletons),x=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),v.length>0&&(n.shapes=v),h.length>0&&(n.skeletons=h),x.length>0&&(n.animations=x),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sl=t}};_n.DEFAULT_UP=new X(0,1,0);var qe=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},vd={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),m=this._getHandJoint(c,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=c.joints["index-finger-tip"],v=c.joints["thumb-tip"],h=d.position.distanceTo(v.position),x=.02,u=.005;c.inputState.pinching&&h>x+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=x-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=cd(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return fe.workingToColorSpace(ln.copy(this),t),Math.round(pe(ln.r*255,0,255))*65536+Math.round(pe(ln.g*255,0,255))*256+Math.round(pe(ln.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let v=a-o;switch(c=d<=.5?v/(a+o):v/(2-a-o),a){case n:l=(s-r)/v+(s<r?6:0);break;case s:l=(r-n)/v+2;break;case r:l=(n-s)/v+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=en){fe.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Vi),Wn.s===0&&(Wn.h=Vi.h),Vi.s===0&&(Vi.h=Wn.h);let n=ml(Wn.h,Vi.h,e),s=ml(Wn.s,Vi.s,e),r=ml(Wn.l,Vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Bt;Bt.NAMES=mu;var $i=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new X,mi=new X,Tl=new X,gi=new X,cs=new X,hs=new X,lh=new X,wl=new X,Al=new X,El=new X,Cl=new Le,Rl=new Le,Il=new Le,Ds=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xn.subVectors(s,e),mi.subVectors(n,e),Tl.subVectors(t,e);let a=Xn.dot(Xn),o=Xn.dot(mi),l=Xn.dot(Tl),c=mi.dot(mi),d=mi.dot(Tl),v=a*c-o*o;if(v===0)return r.set(0,0,0),null;let h=1/v,x=(c*l-o*d)*h,u=(a*d-o*l)*h;return r.set(1-x-u,u,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cl.setScalar(0),Rl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Rl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Rl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),mi.subVectors(t,e),Xn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,n),hs.subVectors(r,n),wl.subVectors(t,n);let l=cs.dot(wl),c=hs.dot(wl);if(l<=0&&c<=0)return e.copy(n);Al.subVectors(t,s);let d=cs.dot(Al),v=hs.dot(Al);if(d>=0&&v<=d)return e.copy(s);let h=l*v-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(cs,a);El.subVectors(t,r);let x=cs.dot(El),u=hs.dot(El);if(u>=0&&x<=u)return e.copy(r);let S=x*c-l*u;if(S<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(hs,o);let g=d*u-x*v;if(g<=0&&v-d>=0&&x-u>=0)return lh.subVectors(r,s),o=(v-d)/(v-d+(x-u)),e.copy(s).addScaledVector(lh,o);let m=1/(g+S+h);return a=S*m,o=h*m,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qn):qn.fromBufferAttribute(r,a),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ar),ra.subVectors(this.max,ar),us.subVectors(t.a,ar),ds.subVectors(t.b,ar),fs.subVectors(t.c,ar),!Pl(yd,us,ds,fs,ra)))return!1;Ci.subVectors(ds,us),Ri.subVectors(fs,ds),Hi.subVectors(us,fs);let e=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Hi.z,Hi.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Hi.z,0,-Hi.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Hi.y,Hi.x,0];return Pl(e,us,ds,fs,ra)?(aa.crossVectors(Ci,Ri),e=[aa.x,aa.y,aa.z],Pl(e,us,ds,fs,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new X,new X,new X,new X,new X,new X,new X,new X],qn=new X,sa=new ri,us=new X,ds=new X,fs=new X,Ci=new X,Ri=new X,Hi=new X,ar=new X,ra=new X,aa=new X,Wi=new X,yd=[1,0,0,0,1,0,0,0,1];function Pl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),d=n.dot(Wi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var We=new X,oa=new Vt,Md=0,nn=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Md++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?Ko(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.array)}};var Fs=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ns=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ye=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sd=new ri,or=new X,Ll=new X,ai=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Ll)),this.expandByPoint(or.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bd=0,On=new ae,Dl=new _n,ps=new X,Rn=new ri,lr=new ri,Qn=new X,la=new X,ca=new X,In=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Ns:Fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Rn.min),ca.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(la.addVectors(Rn.min,lr.min),ca.addVectors(Rn.max,lr.max),Rn.expandByPoint(la),Rn.expandByPoint(ca)):(Rn.expandByPoint(lr.min),Rn.expandByPoint(lr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Qn.fromBufferAttribute(o,c),l&&(ps.fromBufferAttribute(t,c),Qn.add(ps)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new X,l[U]=new X;let d=new X,v=new X,h=new X,x=new Vt,u=new Vt,S=new Vt,g=new X,m=new X;function p(U,D,W){c[U]=c[D]=c[W]=1,d.fromBufferAttribute(n,U),v.fromBufferAttribute(n,D),h.fromBufferAttribute(n,W),x.fromBufferAttribute(r,U),u.fromBufferAttribute(r,D),S.fromBufferAttribute(r,W),v.sub(d),h.sub(d),u.sub(x),S.sub(x);let Y=1/(u.x*S.y-S.x*u.y);isFinite(Y)&&(g.copy(v).multiplyScalar(S.y).addScaledVector(h,-u.y).multiplyScalar(Y),m.copy(h).multiplyScalar(u.x).addScaledVector(v,-S.x).multiplyScalar(Y),o[U].add(g),o[D].add(g),o[W].add(g),l[U].add(m),l[D].add(m),l[W].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let U=0,D=R.length;U<D;++U){let W=R[U],Y=W.start,k=W.count;for(let K=Y,Z=Math.min(t.count,Y+k);K<Z;K+=3)p(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let E=new X,I=new X,A=new X,f=new X;function w(U){A.fromBufferAttribute(s,U),f.copy(A);let D=o[U];E.copy(D),E.sub(A.multiplyScalar(A.dot(D))).normalize(),E.lengthSq()===0&&(Math.abs(f.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(f,E).normalize()),I.crossVectors(f,D);let Y=I.dot(l[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,Y)}for(let U=0,D=n.count;U<D;++U)c[U]&&w(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,x=n.count;h<x;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,d=new X,v=new X;if(t)for(let h=0,x=t.count;h<x;h+=3){let u=t.getX(h+0),S=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),d.subVectors(a,r),v.subVectors(s,r),d.cross(v),o.fromBufferAttribute(n,u),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,x=e.count;h<x;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),v.subVectors(s,r),d.cross(v),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,v=o.normalized,h=new c.constructor(l.length*d),x=0,u=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?x=l[S]*o.data.stride+o.offset:x=l[S]*d;for(let m=0;m<d;m++)h[u++]=c[x++]}return new nn(h,d,v)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,v=c.length;d<v;d++){let h=c[d],x=t(h,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let v=0,h=c.length;v<h;v++){let x=c[v];d.push(x.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],v=r[c];for(let h=0,x=v.length;h<x;h++)d.push(v[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let v=a[c];this.addGroup(v.start,v.count,v.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_r=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ch(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ch(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ch(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new X,Us=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ko(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.data.array)}},Fl=new X,Td=new X,wd=new te,Yn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fl.subVectors(n,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ad=0,oi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Ws,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=tc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Os=class extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ms,cr=new X,gs=new X,xs=new X,_s=new Vt,hr=new Vt,gu=new ae,ha=new X,ur=new X,ua=new X,hh=new Vt,Nl=new Vt,uh=new Vt,vr=class extends _n{constructor(t=new Os){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new In;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _r(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new Us(n,3,0,!1)),ms.setAttribute("uv",new Us(n,2,3,!1))}this.geometry=ms,this.material=t,this.center=new Vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),gu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;da(ha.set(-.5,-.5,0),xs,a,gs,s,r),da(ur.set(.5,-.5,0),xs,a,gs,s,r),da(ua.set(.5,.5,0),xs,a,gs,s,r),hh.set(0,0),Nl.set(1,0),uh.set(1,1);let o=t.ray.intersectTriangle(ha,ur,ua,!1,cr);if(o===null&&(da(ur.set(-.5,.5,0),xs,a,gs,s,r),Nl.set(0,1),o=t.ray.intersectTriangle(ha,ua,ur,!1,cr),o===null))return;let l=t.ray.origin.distanceTo(cr);l<t.near||l>t.far||e.push({distance:l,point:cr.clone(),uv:Ds.getInterpolation(cr,ha,ur,ua,hh,Nl,uh,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function da(i,t,e,n,s,r){_s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(hr.x=r*_s.x-s*_s.y,hr.y=s*_s.x+r*_s.y):hr.copy(_s),i.copy(t),i.x+=hr.x,i.y+=hr.y,i.applyMatrix4(gu)}var _i=new X,Ul=new X,fa=new X,pa=new X,yr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ul.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),pa.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=pa.dot(this.direction),l=-pa.dot(fa),c=pa.lengthSq(),d=Math.abs(1-a*a),v,h,x,u;if(d>0)if(v=a*l-o,h=a*o-l,u=r*d,v>=0)if(h>=-u)if(h<=u){let S=1/d;v*=S,h*=S,x=v*(v+a*h+2*o)+h*(a*v+h+2*l)+c}else h=r,v=Math.max(0,-(a*h+o)),x=-v*v+h*(h+2*l)+c;else h=-r,v=Math.max(0,-(a*h+o)),x=-v*v+h*(h+2*l)+c;else h<=-u?(v=Math.max(0,-(-a*r+o)),h=v>0?-r:Math.min(Math.max(-r,-l),r),x=-v*v+h*(h+2*l)+c):h<=u?(v=0,h=Math.min(Math.max(-r,-l),r),x=h*(h+2*l)+c):(v=Math.max(0,-(a*r+o)),h=v>0?r:Math.min(Math.max(-r,-l),r),x=-v*v+h*(h+2*l)+c);else h=a>0?-r:r,v=Math.max(0,-(a*h+o)),x=-v*v+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(Ul).addScaledVector(fa,h),x}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,v=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(o=(t.min.z-h.z)*v,l=(t.max.z-h.z)*v):(o=(t.max.z-h.z)*v,l=(t.min.z-h.z)*v),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,v=t.x-a.x,h=t.y-a.y,x=t.z-a.z,u=e.x-a.x,S=e.y-a.y,g=e.z-a.z,m=n.x-a.x,p=n.y-a.y,R=n.z-a.z,E=Math.abs(l),I=Math.abs(c),A=Math.abs(d),f,w,U,D,W,Y,k,K,Z,ot,rt,ut;if(E>=I&&E>=A?(U=l,Y=v,Z=u,ut=m,l>=0?(f=c,w=d,D=h,W=x,k=S,K=g,ot=p,rt=R):(f=d,w=c,D=x,W=h,k=g,K=S,ot=R,rt=p)):I>=A?(U=c,Y=h,Z=S,ut=p,c>=0?(f=d,w=l,D=x,W=v,k=g,K=u,ot=R,rt=m):(f=l,w=d,D=v,W=x,k=u,K=g,ot=m,rt=R)):(U=d,Y=x,Z=g,ut=R,d>=0?(f=l,w=c,D=v,W=h,k=u,K=S,ot=m,rt=p):(f=c,w=l,D=h,W=v,k=S,K=u,ot=p,rt=m)),U===0)return null;let lt=f/U,dt=w/U,Ct=1/U,Mt=D-lt*Y,Gt=W-dt*Y,ft=k-lt*Z,Rt=K-dt*Z,Ft=ot-lt*ut,Ot=rt-dt*ut,bt=Ft*Rt-Ot*ft,Pt=Mt*Ot-Gt*Ft,oe=ft*Gt-Rt*Mt;if(s){if(bt<0||Pt<0||oe<0)return null}else if((bt<0||Pt<0||oe<0)&&(bt>0||Pt>0||oe>0))return null;let Nt=bt+Pt+oe;if(Nt===0)return null;let le=Ct*(bt*Y+Pt*Z+oe*ut);return(Nt>0?le<0:le>0)?null:this.at(le/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pn=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dh=new ae,Xi=new yr,ma=new ai,fh=new X,ga=new X,xa=new X,_a=new X,ph=new X,mh=new X,gh=new X,va=new Vt,ya=new Vt,Ma=new Vt,Ol=new Le,Sa=new Le,xh=new X,ba=new X,me=class extends _n{constructor(t=new In,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Sa.setScalar(0);for(let c=0,d=a.length;c<d;c++){let v=l[c];v!==0&&(Ol.fromBufferAttribute(a[c],e),o?Sa.addScaledVector(Ol,v):Sa.addScaledVector(Ol.sub(n),v))}n.add(Sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(ma.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(ma,fh)===null||Xi.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(dh.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,v=r.attributes.normal,h=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,S=h.length;u<S;u++){let g=h[u],m=a[g.materialIndex],p=Math.max(g.start,x.start),R=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let E=p,I=R;E<I;E+=3){let A=o.getX(E),f=o.getX(E+1),w=o.getX(E+2);s=Ta(this,m,t,n,c,d,v,A,f,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let g=u,m=S;g<m;g+=3){let p=o.getX(g),R=o.getX(g+1),E=o.getX(g+2);s=Ta(this,a,t,n,c,d,v,p,R,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,S=h.length;u<S;u++){let g=h[u],m=a[g.materialIndex],p=Math.max(g.start,x.start),R=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let E=p,I=R;E<I;E+=3){let A=E,f=E+1,w=E+2;s=Ta(this,m,t,n,c,d,v,A,f,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,x.start),S=Math.min(l.count,x.start+x.count);for(let g=u,m=S;g<m;g+=3){let p=g,R=g+1,E=g+2;s=Ta(this,a,t,n,c,d,v,p,R,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Ed(i,t,e,n,s,r,a,o){let l;if(t.side===vn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ni,o),l===null)return null;ba.copy(o),ba.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ba);return c<e.near||c>e.far?null:{distance:c,point:ba.clone(),object:i}}function Ta(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ga),i.getVertexAttribute("position",l,xa),i.getVertexAttribute("position",c,_a);let d=Ed(i,t,e,n,ga,xa,_a,xh);if(d){let v=new X;Ds.getBarycoord(xh,ga,xa,_a,v),s&&(i.getVertexAttribute("uv",o,va),i.getVertexAttribute("uv",l,ya),i.getVertexAttribute("uv",c,Ma),d.uv=new Vt().addScaledVector(va,v.x).addScaledVector(ya,v.y).addScaledVector(Ma,v.z)),r&&(i.getVertexAttribute("uv1",o,va),i.getVertexAttribute("uv1",l,ya),i.getVertexAttribute("uv1",c,Ma),d.uv1=new Vt().addScaledVector(va,v.x).addScaledVector(ya,v.y).addScaledVector(Ma,v.z)),a&&(i.getVertexAttribute("normal",o,ph),i.getVertexAttribute("normal",l,mh),i.getVertexAttribute("normal",c,gh),d.normal=new X().addScaledVector(ph,v.x).addScaledVector(mh,v.y).addScaledVector(gh,v.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new X,materialIndex:0};Ds.getNormal(ga,xa,_a,h.normal),d.face=h,d.barycoord=v}return d}var Mr=class extends hn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Me,d=Me,v,h){super(null,a,o,l,c,d,s,r,v,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new ae,_h=new ae,wa=[],vh=new ri,Cd=new ae,dr=new me,fr=new ai,li=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),vh.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),fr.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),_h.multiplyMatrices(n,vs),dr.matrixWorld=_h,dr.raycast(t,wa);for(let a=0,o=wa.length;a<o;a++){let l=wa[a];l.instanceId=r,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,go,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new ai,Rd=new Vt(.5,.5),Aa=new X,Pi=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],v=r[5],h=r[6],x=r[7],u=r[8],S=r[9],g=r[10],m=r[11],p=r[12],R=r[13],E=r[14],I=r[15];if(s[0].setComponents(c-a,x-d,m-u,I-p).normalize(),s[1].setComponents(c+a,x+d,m+u,I+p).normalize(),s[2].setComponents(c+o,x+v,m+S,I+R).normalize(),s[3].setComponents(c-o,x-v,m-S,I-R).normalize(),n)s[4].setComponents(l,h,g,E).normalize(),s[5].setComponents(c-l,x-h,m-g,I-E).normalize();else if(s[4].setComponents(c-l,x-h,m-g,I-E).normalize(),e===Bn)s[5].setComponents(c+l,x+h,m+g,I+E).normalize();else if(e===Es)s[5].setComponents(l,h,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=Rd.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Aa.x=s.normal.x>0?t.max.x:t.min.x,Aa.y=s.normal.y>0?t.max.y:t.min.y,Aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yh=new ae,Ya=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(yh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Sr=class extends hn{constructor(t=[],e=Si,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mi=class extends hn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends hn{constructor(t,e,n=Zn,s,r,a,o=Me,l=Me,c,d=ii,v=1){if(d!==ii&&d!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:v};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},br=class extends $n{constructor(t,e=Zn,n=Si,s,r,a=Me,o=Me,l,c=ii){let d={width:t,height:t,depth:1},v=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Be=class i extends In{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],v=[],h=0,x=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(v,2));function u(S,g,m,p,R,E,I,A,f,w,U){let D=E/f,W=I/w,Y=E/2,k=I/2,K=A/2,Z=f+1,ot=w+1,rt=0,ut=0,lt=new X;for(let dt=0;dt<ot;dt++){let Ct=dt*W-k;for(let Mt=0;Mt<Z;Mt++){let Gt=Mt*D-Y;lt[S]=Gt*p,lt[g]=Ct*R,lt[m]=K,c.push(lt.x,lt.y,lt.z),lt[S]=0,lt[g]=0,lt[m]=A>0?1:-1,d.push(lt.x,lt.y,lt.z),v.push(Mt/f),v.push(1-dt/w),rt+=1}}for(let dt=0;dt<w;dt++)for(let Ct=0;Ct<f;Ct++){let Mt=h+Ct+Z*dt,Gt=h+Ct+Z*(dt+1),ft=h+(Ct+1)+Z*(dt+1),Rt=h+(Ct+1)+Z*dt;l.push(Mt,Gt,Rt),l.push(Gt,ft,Rt),ut+=6}o.addGroup(x,ut,U),x+=ut,h+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bs=class i extends In{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],v=[],h=[],x=[],u=0,S=[],g=n/2,m=0;p(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(d),this.setAttribute("position",new Ye(v,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(x,2));function p(){let E=new X,I=new X,A=0,f=(e-t)/n;for(let w=0;w<=r;w++){let U=[],D=w/r,W=D*(e-t)+t;for(let Y=0;Y<=s;Y++){let k=Y/s,K=k*l+o,Z=Math.sin(K),ot=Math.cos(K);I.x=W*Z,I.y=-D*n+g,I.z=W*ot,v.push(I.x,I.y,I.z),E.set(Z,f,ot).normalize(),h.push(E.x,E.y,E.z),x.push(k,1-D),U.push(u++)}S.push(U)}for(let w=0;w<s;w++)for(let U=0;U<r;U++){let D=S[U][w],W=S[U+1][w],Y=S[U+1][w+1],k=S[U][w+1];(t>0||U!==0)&&(d.push(D,W,k),A+=3),(e>0||U!==r-1)&&(d.push(W,Y,k),A+=3)}c.addGroup(m,A,0),m+=A}function R(E){let I=u,A=new Vt,f=new X,w=0,U=E===!0?t:e,D=E===!0?1:-1;for(let Y=1;Y<=s;Y++)v.push(0,g*D,0),h.push(0,D,0),x.push(.5,.5),u++;let W=u;for(let Y=0;Y<=s;Y++){let K=Y/s*l+o,Z=Math.cos(K),ot=Math.sin(K);f.x=U*ot,f.y=g*D,f.z=U*Z,v.push(f.x,f.y,f.z),h.push(0,D,0),A.x=Z*.5+.5,A.y=ot*.5*D+.5,x.push(A.x,A.y),u++}for(let Y=0;Y<s;Y++){let k=I+Y,K=W+Y;E===!0?d.push(K,K+1,k):d.push(K+1,K,k),w+=3}c.addGroup(m,w,E===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $a=class i extends In{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(p){let R=new X,E=new X,I=new X;for(let A=0;A<e.length;A+=3)x(e[A+0],R),x(e[A+1],E),x(e[A+2],I),l(R,E,I,p)}function l(p,R,E,I){let A=I+1,f=[];for(let w=0;w<=A;w++){f[w]=[];let U=p.clone().lerp(E,w/A),D=R.clone().lerp(E,w/A),W=A-w;for(let Y=0;Y<=W;Y++)Y===0&&w===A?f[w][Y]=U:f[w][Y]=U.clone().lerp(D,Y/W)}for(let w=0;w<A;w++)for(let U=0;U<2*(A-w)-1;U++){let D=Math.floor(U/2);U%2===0?(h(f[w][D+1]),h(f[w+1][D]),h(f[w][D])):(h(f[w][D+1]),h(f[w+1][D+1]),h(f[w+1][D]))}}function c(p){let R=new X;for(let E=0;E<r.length;E+=3)R.x=r[E+0],R.y=r[E+1],R.z=r[E+2],R.normalize().multiplyScalar(p),r[E+0]=R.x,r[E+1]=R.y,r[E+2]=R.z}function d(){let p=new X;for(let R=0;R<r.length;R+=3){p.x=r[R+0],p.y=r[R+1],p.z=r[R+2];let E=g(p)/2/Math.PI+.5,I=m(p)/Math.PI+.5;a.push(E,1-I)}u(),v()}function v(){for(let p=0;p<a.length;p+=6){let R=a[p+0],E=a[p+2],I=a[p+4],A=Math.max(R,E,I),f=Math.min(R,E,I);A>.9&&f<.1&&(R<.2&&(a[p+0]+=1),E<.2&&(a[p+2]+=1),I<.2&&(a[p+4]+=1))}}function h(p){r.push(p.x,p.y,p.z)}function x(p,R){let E=p*3;R.x=t[E+0],R.y=t[E+1],R.z=t[E+2]}function u(){let p=new X,R=new X,E=new X,I=new X,A=new Vt,f=new Vt,w=new Vt;for(let U=0,D=0;U<r.length;U+=9,D+=6){p.set(r[U+0],r[U+1],r[U+2]),R.set(r[U+3],r[U+4],r[U+5]),E.set(r[U+6],r[U+7],r[U+8]),A.set(a[D+0],a[D+1]),f.set(a[D+2],a[D+3]),w.set(a[D+4],a[D+5]),I.copy(p).add(R).add(E).divideScalar(3);let W=g(I);S(A,D+0,p,W),S(f,D+2,R,W),S(w,D+4,E,W)}}function S(p,R,E,I){I<0&&p.x===1&&(a[R]=p.x-1),E.x===0&&E.z===0&&(a[R]=I/2/Math.PI+.5)}function g(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wr=class i extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zn=class i extends In{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,v=t/o,h=e/l,x=[],u=[],S=[],g=[];for(let m=0;m<d;m++){let p=m*h-a;for(let R=0;R<c;R++){let E=R*v-r;u.push(E,-p,0),S.push(0,0,1),g.push(R/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let p=0;p<o;p++){let R=p+c*m,E=p+c*(m+1),I=p+1+c*(m+1),A=p+1+c*m;x.push(R,E,A),x.push(E,I,A)}this.setIndex(x),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(S,3)),this.setAttribute("uv",new Ye(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function Mh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Id(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var xu={clone:es,merge:fn},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zs=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ge=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vr,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ja=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gl:r=t,o=2*e-n;break;case Vl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gl:a=t,l=2*n-e;break;case Vl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,v=this._offsetNext,h=this._weightPrev,x=this._weightNext,u=(n-e)/(s-e),S=u*u,g=S*u,m=-h*g+2*h*S-h*u,p=(1+h)*g+(-1.5-2*h)*S+(-.5+h)*u+1,R=(-1-x)*g+(1.5+x)*S+.5*u,E=x*g-x*S;for(let I=0;I!==o;++I)r[I]=m*a[d+I]+p*a[c+I]+R*a[l+I]+E*a[v+I];return r}},Qa=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),v=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*v+a[l+h]*d;return r}},to=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},eo=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,v=this.outTangents;if(!d||!v){let u=(n-e)/(s-e),S=1-u;for(let g=0;g!==o;++g)r[g]=a[c+g]*S+a[l+g]*u;return r}let h=o*2,x=t-1;for(let u=0;u!==o;++u){let S=a[c+u],g=a[l+u],m=x*h+u*2,p=v[m],R=v[m+1],E=t*h+u*2,I=d[E],A=d[E+1],f=Fd(n,e,p,I,s);r[u]=_u(f,S,R,A,g)}return r}};function _u(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Dd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=_u(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ea(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ea(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ea(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){$t("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ld(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let v=o*n,h=v-n,x=v+n;for(let u=0;u!==n;++u){let S=e[v+u];if(S!==e[h+u]||S!==e[x+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let v=o*n,h=a*n;for(let x=0;x!==n;++x)e[h+x]=e[v+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Va;var Di=class extends Ln{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=pr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="color";var io=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};io.prototype.ValueTypeName="number";var so=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ar=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=pr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Ln{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="vector";var Da={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Th(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Th(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Th(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ao=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,v){return c.push(d,v),this},this.removeHandler=function(d){let v=c.indexOf(d);return v!==-1&&c.splice(v,2),this},this.getHandler=function(d){for(let v=0,h=c.length;v<h;v+=2){let x=c[v],u=c[v+1];if(x.global&&(x.lastIndex=0),x.test(d))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vu=new ao,ks=class{constructor(t){this.manager=t!==void 0?t:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=new WeakMap,oo=class extends ks{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Da.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let v=Ms.get(a);v===void 0&&(v=[],Ms.set(a,v)),v.push({onLoad:e,onError:s})}return a}let o=Cs("img");function l(){d(),e&&e(this);let v=Ms.get(this)||[];for(let h=0;h<v.length;h++){let x=v[h];x.onLoad&&x.onLoad(this)}Ms.delete(this),r.manager.itemEnd(t)}function c(v){d(),s&&s(v),Da.remove(`image:${t}`);let h=Ms.get(this)||[];for(let x=0;x<h.length;x++){let u=h[x];u.onError&&u.onError(v)}Ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Da.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Er=class extends ks{constructor(t){super(t)}load(t,e,n,s){let r=new hn,a=new oo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Gs=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Cr=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bl=new ae,wh=new X,Ah=new X,Rr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(wh),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ca=new X,Ra=new je,ti=new X,Ir=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ca,Ra,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ca,Ra,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Ra,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new X,Eh=new Vt,Ch=new Vt,cn=class extends Ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Ch),e.subVectors(Ch,Eh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hl=class extends Rr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Zi=class extends Gs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ji=class extends Ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wl=class extends Rr{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ss=-90,bs=1,Vs=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ss,bs,t,e);s.layers=this.layers,this.add(s);let r=new cn(Ss,bs,t,e);r.layers=this.layers,this.add(r);let a=new cn(Ss,bs,t,e);a.layers=this.layers,this.add(a);let o=new cn(Ss,bs,t,e);o.layers=this.layers,this.add(o);let l=new cn(Ss,bs,t,e);l.layers=this.layers,this.add(l);let c=new cn(Ss,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,v=t.getRenderTarget(),h=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(v,h,x),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},lo=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sc="\\[\\]\\.:\\/",Nd=new RegExp("["+Sc+"]","g"),bc="[^"+Sc+"]",Ud="[^"+Sc.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",bc),Bd=/(WCOD+)?/.source.replace("WCOD",Ud),zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Gd=new RegExp("^"+Od+Bd+zd+kd+"$"),Vd=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],Xl=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nd,"")}static parseTrackName(t){let e=Gd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(e.objectIndex)||Ia.includes(s)||Ia.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Xl;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q0=new Float32Array(1);var Rh=new ae,Lr=class{constructor(t,e,n=0,s=1/0){this.ray=new yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(t,e=!0,n=[]){return ql(t,this,n,e),n.sort(Ih),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ql(t[s],this,n,e);return n.sort(Ih),n}};function Ih(i,t){return i.distance-t.distance}function ql(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ql(r[a],t,e,!0)}}var Rc=class Rc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Rc.prototype.isMatrix2=!0;var Yl=Rc;function Tc(i,t,e,n){let s=Hd(n);switch(e){case pc:return i*t;case go:return i*t/s.components*s.byteLength;case xo:return i*t/s.components*s.byteLength;case Oi:return i*t*2/s.components*s.byteLength;case _o:return i*t*2/s.components*s.byteLength;case mc:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case vo:return i*t*4/s.components*s.byteLength;case Ur:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:case bo:return Math.max(i,16)*Math.max(t,8)/4;case yo:case So:return Math.max(i,8)*Math.max(t,8)/2;case To:case wo:case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case kr:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gr:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hd(i){switch(i){case dn:case hc:return{byteLength:1,components:1};case Xs:case uc:case Dn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Zn:case fo:case sn:return{byteLength:4,components:1};case dc:case fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zd(i){let t=new WeakMap;function e(l,c){let d=l.array,v=l.usage,h=d.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,d,v),l.onUploadCallback();let u;if(d instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)u=i.HALF_FLOAT;else if(d instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)u=i.SHORT;else if(d instanceof Uint32Array)u=i.UNSIGNED_INT;else if(d instanceof Int32Array)u=i.INT;else if(d instanceof Int8Array)u=i.BYTE;else if(d instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:u,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){let v=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,v);else{h.sort(s);let x=0;for(let u=1;u<h.length;u++){let S=h[x],g=h[u];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++x,h[x]=g)}h.length=x+1;for(let u=0,S=h.length;u<S;u++){let g=h[u];i.bufferSubData(d,g.start*v.BYTES_PER_ELEMENT,v,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let v=t.get(l);(!v||v.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nf=`#ifdef USE_AOMAP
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
#endif`,sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rf=`#ifdef USE_BATCHING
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
#endif`,af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hf=`#ifdef USE_IRIDESCENCE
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
#endif`,uf=`#ifdef USE_BUMPMAP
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yf=`#define PI 3.141592653589793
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
} // validated`,Mf=`vec3 transformedNormal = objectNormal;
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
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,Bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vf=`#ifdef USE_ANISOTROPY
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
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
#endif`,$f=`uniform sampler2D dfgLUT;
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
}`,Zf=`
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ap=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hp=`#if defined( USE_MORPHCOLORS )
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
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`#ifdef USE_MORPHTARGETS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vp=`#ifdef USE_NORMALMAP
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
#endif`,yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Np=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform float backgroundBlurriness;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,sm=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`uniform float scale;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#define LAMBERT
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
}`,fm=`#define LAMBERT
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
}`,pm=`#define MATCAP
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
}`,mm=`#define MATCAP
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
}`,gm=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,ym=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
}`,Sm=`#define TOON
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
}`,bm=`#define TOON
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
}`,Tm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Jd,alphahash_pars_fragment:Kd,alphamap_fragment:jd,alphamap_pars_fragment:Qd,alphatest_fragment:tf,alphatest_pars_fragment:ef,aomap_fragment:nf,aomap_pars_fragment:sf,batching_pars_vertex:rf,batching_vertex:af,begin_vertex:of,beginnormal_vertex:lf,bsdfs:cf,iridescence_fragment:hf,bumpmap_pars_fragment:uf,clipping_planes_fragment:df,clipping_planes_pars_fragment:ff,clipping_planes_pars_vertex:pf,clipping_planes_vertex:mf,color_fragment:gf,color_pars_fragment:xf,color_pars_vertex:_f,color_vertex:vf,common:yf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:Sf,displacementmap_vertex:bf,emissivemap_fragment:Tf,emissivemap_pars_fragment:wf,colorspace_fragment:Af,colorspace_pars_fragment:Ef,envmap_fragment:Cf,envmap_common_pars_fragment:Rf,envmap_pars_fragment:If,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Vf,envmap_vertex:Lf,fog_vertex:Df,fog_pars_vertex:Ff,fog_fragment:Nf,fog_pars_fragment:Uf,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Bf,lights_lambert_fragment:zf,lights_lambert_pars_fragment:kf,lights_pars_begin:Gf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:qf,lights_physical_fragment:Yf,lights_physical_pars_fragment:$f,lights_fragment_begin:Zf,lights_fragment_maps:Jf,lights_fragment_end:Kf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:Qf,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:np,map_fragment:ip,map_pars_fragment:sp,map_particle_fragment:rp,map_particle_pars_fragment:ap,metalnessmap_fragment:op,metalnessmap_pars_fragment:lp,morphinstance_vertex:cp,morphcolor_vertex:hp,morphnormal_vertex:up,morphtarget_pars_vertex:dp,morphtarget_vertex:fp,normal_fragment_begin:pp,normal_fragment_maps:mp,normal_pars_fragment:gp,normal_pars_vertex:xp,normal_vertex:_p,normalmap_pars_fragment:vp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:Sp,iridescence_pars_fragment:bp,opaque_fragment:Tp,packing:wp,premultiplied_alpha_fragment:Ap,project_vertex:Ep,dithering_fragment:Cp,dithering_pars_fragment:Rp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Pp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Dp,shadowmap_vertex:Fp,shadowmask_pars_fragment:Np,skinbase_vertex:Up,skinning_pars_vertex:Op,skinning_vertex:Bp,skinnormal_vertex:zp,specularmap_fragment:kp,specularmap_pars_fragment:Gp,tonemapping_fragment:Vp,tonemapping_pars_fragment:Hp,transmission_fragment:Wp,transmission_pars_fragment:Xp,uv_pars_fragment:qp,uv_pars_vertex:Yp,uv_vertex:$p,worldpos_vertex:Zp,background_vert:Jp,background_frag:Kp,backgroundCube_vert:jp,backgroundCube_frag:Qp,cube_vert:tm,cube_frag:em,depth_vert:nm,depth_frag:im,distance_vert:sm,distance_frag:rm,equirect_vert:am,equirect_frag:om,linedashed_vert:lm,linedashed_frag:cm,meshbasic_vert:hm,meshbasic_frag:um,meshlambert_vert:dm,meshlambert_frag:fm,meshmatcap_vert:pm,meshmatcap_frag:mm,meshnormal_vert:gm,meshnormal_frag:xm,meshphong_vert:_m,meshphong_frag:vm,meshphysical_vert:ym,meshphysical_frag:Mm,meshtoon_vert:Sm,meshtoon_frag:bm,points_vert:Tm,points_frag:wm,shadow_vert:Am,shadow_frag:Em,sprite_vert:Cm,sprite_frag:Rm},Xr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Ki});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=Ke),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new me(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function el(i,t,e){return new Xr(i,{minFilter:bi,generateMipmaps:t,type:Dn,colorSpace:mr,depthBuffer:e})}function Ys(i,t,e){return new kn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:vn,blending:Ki,depthTest:!1,depthWrite:!1})}function yu(i){return Ys(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(i){return Ys(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Im=256,Su=256,Pm=512,Lc=class{constructor(t){this._cubeMapGenerator=new tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),Im),o=Math.min(2*a,Su),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=el(a,!1,!1),n.texture.minFilter=Ke);let v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Lm());let h=this._blurMaterial.uniforms;return h.envMap.value=v.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(v.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===Ui?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(s),Su),Pm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Lm(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ui={basic:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:fn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:fn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:fn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:fn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:fn([Dt.points,Dt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:fn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:fn([Dt.common,Dt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:fn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:fn([Dt.sprite,Dt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:fn([Dt.common,Dt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:fn([Dt.lights,Dt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ui.physical={uniforms:fn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var jo={r:0,b:0,g:0},Dm=new ae,Vu=new te;Vu.set(-1,0,0,0,1,0,0,0,1);function Fm(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,d=null,v=0,h=null,x=new WeakMap,u=null;function S(I){let A=I.isScene===!0?I.background:null;if(A&&A.isTexture){let f=A.mapping;(f===Si||f===Ui||f===Fr||f===Nr)&&I.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(I):A=t.get(A)}return A}function g(I){let A=I.background,f=x.get(I);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(I,f));let w=I.backgroundBlurriness;if(f.texture!==A||f.version!==A.pmremVersion||f.blurriness!==w){let U=A.image;if(!(U&&(A.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;u===null&&(u=new Lc(i)),f.renderTarget=u.fromTexture(A,w,f.renderTarget),f.texture!==A&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),A.addEventListener("dispose",f.onTextureDispose),f.texture=A),f.version=A.pmremVersion,f.blurriness=w}return f.renderTarget.texture}function m(I){let A=!1,f=S(I);f===null?R(a,o):f&&f.isColor&&(R(f,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(I,A){let f=S(A);f&&f.isCubeTexture?(c===void 0&&(c=new me(new Be(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:es(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,U,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(A.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vu),c.material.toneMapped=fe.getTransfer(f.colorSpace)!==we,(d!==f||v!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,v=f.version,h=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new me(new zn(2,2),new kn({name:"BackgroundMaterial",uniforms:es(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=fe.getTransfer(f.colorSpace)!==we,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||v!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,v=f.version,h=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function R(I,A){I.getRGB(jo,Mc(i)),e.buffers.color.setClear(jo.r,jo.g,jo.b,A,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(I,A=1){a.set(I),o=A,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,R(a,o)},render:m,addToRenderList:p,dispose:E}}function Nm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(W,Y,k,K,Z){let ot=!1,rt=v(W,K,k,Y);r!==rt&&(r=rt,c(r.object)),ot=x(W,K,k,Z),ot&&u(W,K,k,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,E(W,Y,k,K),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function d(W){return i.deleteVertexArray(W)}function v(W,Y,k,K){let Z=K.wireframe===!0,ot=n[Y.id];ot===void 0&&(ot={},n[Y.id]=ot);let rt=W.isInstancedMesh===!0?W.id:0,ut=ot[rt];ut===void 0&&(ut={},ot[rt]=ut);let lt=ut[k.id];lt===void 0&&(lt={},ut[k.id]=lt);let dt=lt[Z];return dt===void 0&&(dt=h(l()),lt[Z]=dt),dt}function h(W){let Y=[],k=[],K=[];for(let Z=0;Z<e;Z++)Y[Z]=0,k[Z]=0,K[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:k,attributeDivisors:K,object:W,attributes:{},index:null}}function x(W,Y,k,K){let Z=r.attributes,ot=Y.attributes,rt=0,ut=k.getAttributes();for(let lt in ut)if(ut[lt].location>=0){let Ct=Z[lt],Mt=ot[lt];if(Mt===void 0&&(lt==="instanceMatrix"&&W.instanceMatrix&&(Mt=W.instanceMatrix),lt==="instanceColor"&&W.instanceColor&&(Mt=W.instanceColor)),Ct===void 0||Ct.attribute!==Mt||Mt&&Ct.data!==Mt.data)return!0;rt++}return r.attributesNum!==rt||r.index!==K}function u(W,Y,k,K){let Z={},ot=Y.attributes,rt=0,ut=k.getAttributes();for(let lt in ut)if(ut[lt].location>=0){let Ct=ot[lt];Ct===void 0&&(lt==="instanceMatrix"&&W.instanceMatrix&&(Ct=W.instanceMatrix),lt==="instanceColor"&&W.instanceColor&&(Ct=W.instanceColor));let Mt={};Mt.attribute=Ct,Ct&&Ct.data&&(Mt.data=Ct.data),Z[lt]=Mt,rt++}r.attributes=Z,r.attributesNum=rt,r.index=K}function S(){let W=r.newAttributes;for(let Y=0,k=W.length;Y<k;Y++)W[Y]=0}function g(W){m(W,0)}function m(W,Y){let k=r.newAttributes,K=r.enabledAttributes,Z=r.attributeDivisors;k[W]=1,K[W]===0&&(i.enableVertexAttribArray(W),K[W]=1),Z[W]!==Y&&(i.vertexAttribDivisor(W,Y),Z[W]=Y)}function p(){let W=r.newAttributes,Y=r.enabledAttributes;for(let k=0,K=Y.length;k<K;k++)Y[k]!==W[k]&&(i.disableVertexAttribArray(k),Y[k]=0)}function R(W,Y,k,K,Z,ot,rt){rt===!0?i.vertexAttribIPointer(W,Y,k,Z,ot):i.vertexAttribPointer(W,Y,k,K,Z,ot)}function E(W,Y,k,K){S();let Z=K.attributes,ot=k.getAttributes(),rt=Y.defaultAttributeValues;for(let ut in ot){let lt=ot[ut];if(lt.location>=0){let dt=Z[ut];if(dt===void 0&&(ut==="instanceMatrix"&&W.instanceMatrix&&(dt=W.instanceMatrix),ut==="instanceColor"&&W.instanceColor&&(dt=W.instanceColor)),dt!==void 0){let Ct=dt.normalized,Mt=dt.itemSize,Gt=t.get(dt);if(Gt===void 0)continue;let ft=Gt.buffer,Rt=Gt.type,Ft=Gt.bytesPerElement,Ot=Rt===i.INT||Rt===i.UNSIGNED_INT||dt.gpuType===fo;if(dt.isInterleavedBufferAttribute){let bt=dt.data,Pt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,oe=dt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Nt=0;Nt<lt.locationSize;Nt++)m(lt.location+Nt,bt.meshPerAttribute);W.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Nt=0;Nt<lt.locationSize;Nt++)g(lt.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Nt=0;Nt<lt.locationSize;Nt++)R(lt.location+Nt,Mt/lt.locationSize,Rt,Ct,Pt*Ft,(oe+Mt/lt.locationSize*Nt)*Ft,Ot)}else{if(dt.isInstancedBufferAttribute){for(let bt=0;bt<lt.locationSize;bt++)m(lt.location+bt,dt.meshPerAttribute);W.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let bt=0;bt<lt.locationSize;bt++)g(lt.location+bt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let bt=0;bt<lt.locationSize;bt++)R(lt.location+bt,Mt/lt.locationSize,Rt,Ct,Mt*Ft,Mt/lt.locationSize*bt*Ft,Ot)}}else if(rt!==void 0){let Ct=rt[ut];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(lt.location,Ct);break;case 3:i.vertexAttrib3fv(lt.location,Ct);break;case 4:i.vertexAttrib4fv(lt.location,Ct);break;default:i.vertexAttrib1fv(lt.location,Ct)}}}}p()}function I(){U();for(let W in n){let Y=n[W];for(let k in Y){let K=Y[k];for(let Z in K){let ot=K[Z];for(let rt in ot)d(ot[rt].object),delete ot[rt];delete K[Z]}}delete n[W]}}function A(W){if(n[W.id]===void 0)return;let Y=n[W.id];for(let k in Y){let K=Y[k];for(let Z in K){let ot=K[Z];for(let rt in ot)d(ot[rt].object),delete ot[rt];delete K[Z]}}delete n[W.id]}function f(W){for(let Y in n){let k=n[Y];for(let K in k){let Z=k[K];if(Z[W.id]===void 0)continue;let ot=Z[W.id];for(let rt in ot)d(ot[rt].object),delete ot[rt];delete Z[W.id]}}}function w(W){for(let Y in n){let k=n[Y],K=W.isInstancedMesh===!0?W.id:0,Z=k[K];if(Z!==void 0){for(let ot in Z){let rt=Z[ot];for(let ut in rt)d(rt[ut].object),delete rt[ut];delete Z[ot]}delete k[K],Object.keys(k).length===0&&delete n[Y]}}}function U(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:g,disableUnusedAttributes:p}}function Um(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let x=0;x<d;x++)h+=c[x];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Fn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let w=f===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==dn&&f!==sn&&!w&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Qt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:v,maxTextures:x,maxVertexTextures:u,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:p,maxVaryings:R,maxFragmentUniforms:E,maxSamples:I,samples:A}}function Bm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(v,h){let x=v.length!==0||h||n!==0||s;return s=h,n=v.length,x},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,h){e=d(v,h,0)},this.setState=function(v,h,x){let u=v.clippingPlanes,S=v.clipIntersection,g=v.clipShadows,m=i.get(v);if(!s||u===null||u.length===0||r&&!g)r?d(null):c();else{let p=r?0:n,R=p*4,E=m.clippingState||null;l.value=E,E=d(u,h,R,x);for(let I=0;I!==R;++I)E[I]=e[I];m.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(v,h,x,u){let S=v!==null?v.length:0,g=null;if(S!==0){if(g=l.value,u!==!0||g===null){let m=x+S*4,p=h.matrixWorldInverse;o.getNormalMatrix(p),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,E=x;R!==S;++R,E+=4)a.copy(v[R]).applyMatrix4(p,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var bu=256,zm=3,km=20,Hu=256,Wu=16,Gm=3,Vm=new X,Hm=new Bt,nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let v=l.autoClear,h=l.autoClearColor,x=l.autoClearDepth,u=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Hm));let g=new Vs(n,s,d);return g.position.copy(o),g.update(l,t),l.autoClear=v,l.autoClearColor=h,l.autoClearDepth=x,l.autoClearStencil=u,t.background=S,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bu,Jo(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===Ui?this._setSize(t.image.length===0?bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=el(t,!1,!1),n=Math.log2(t)-zm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=el(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wm(),this._integrationMaterial=Xm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Gm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Wm(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hu}u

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
	`)}function Xm(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function qm(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${km}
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
	`)}function Ym(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,x=!1){return h==null?null:x?a(h):r(h)}function r(h){if(h&&h.isTexture){let x=h.mapping;if(x===Fr||x===Nr)if(t.has(h)){let u=t.get(h).texture;return o(u,h.mapping)}else{let u=h.image;if(u&&u.height>0){let S=new Xr(u.height);return S.fromEquirectangularTexture(i,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let x=h.mapping,u=x===Fr||x===Nr,S=x===Si||x===Ui;if(u||S){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new nl(i)),g=u?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let p=h.image;return u&&p&&p.height>0||S&&p&&l(p)?(n===null&&(n=new nl(i)),g=u?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,x){return x===Fr?h.mapping=Si:x===Nr&&(h.mapping=Ui),h}function l(h){let x=0,u=6;for(let S=0;S<u;S++)h[S]!==void 0&&x++;return x===u}function c(h){let x=h.target;x.removeEventListener("dispose",c);let u=t.get(x);u!==void 0&&(t.delete(x),u.dispose())}function d(h){let x=h.target;x.removeEventListener("dispose",d);let u=e.get(x);u!==void 0&&(e.delete(x),u.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function $m(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id],a.unregister(u);let S=r.get(u);S&&(t.remove(S),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function d(u){let S=u.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function v(u){let S=u.index,g=u.attributes.position,m=0;if(g===void 0)return;let p=S!==null?S.count:g.count-1,R=g.count>=65535?Ns:Fs,E=new R(Math.ceil(p/3)*6,1),I=E.array;if(S!==null){let f=S.array;m=S.version;for(let w=0,U=0;w<p;w+=3){let D=f[w+0],W=f[w+1],Y=f[w+2];I[U++]=D,I[U++]=W,I[U++]=W,I[U++]=Y,I[U++]=Y,I[U++]=D}}else{m=g.version;for(let f=0,w=0;f<p;f+=3){let U=f+0,D=f+1,W=f+2;I[w++]=U,I[w++]=D,I[w++]=D,I[w++]=W,I[w++]=W,I[w++]=U}}E.version=m;let A=r.get(u);A&&t.remove(A),r.set(u,E)}function h(u){let S=r.get(u);if(S){let g=u.index;g!==null&&S.version<g.version&&v(u)}else v(u);return r.get(u)}function x(){for(let u in s){let S=s[u].deref();S!==void 0&&l(S)}}return{get:c,update:d,getWireframeAttribute:h,dispose:x}}function Jm(i,t,e){let n;function s(v){n=v}let r,a;function o(v){r=v.type,a=v.bytesPerElement}function l(v,h){i.drawElements(n,h,r,v*a),e.update(h,n,1)}function c(v,h,x){x!==0&&(i.drawElementsInstanced(n,h,r,v*a,x),e.update(h,n,x))}function d(v,h,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,v,0,x);let S=0;for(let g=0;g<x;g++)S+=h[g];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jm(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,v=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==v){let U=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let x=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],p=o.morphAttributes.color||[],R=0;x===!0&&(R=1),u===!0&&(R=2),S===!0&&(R=3);let E=o.attributes.position.count*R,I=1;E>t.maxTextureSize&&(I=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let A=new Float32Array(E*I*4*v),f=new Yi(A,E,I,v);f.type=sn,f.needsUpdate=!0;let w=R*4;for(let D=0;D<v;D++){let W=g[D],Y=m[D],k=p[D],K=E*I*4*D;for(let Z=0;Z<W.count;Z++){let ot=Z*w;x===!0&&(s.fromBufferAttribute(W,Z),A[K+ot+0]=s.x,A[K+ot+1]=s.y,A[K+ot+2]=s.z,A[K+ot+3]=0),u===!0&&(s.fromBufferAttribute(Y,Z),A[K+ot+4]=s.x,A[K+ot+5]=s.y,A[K+ot+6]=s.z,A[K+ot+7]=0),S===!0&&(s.fromBufferAttribute(k,Z),A[K+ot+8]=s.x,A[K+ot+9]=s.y,A[K+ot+10]=s.z,A[K+ot+11]=k.itemSize===4?s.w:1)}}h={count:v,texture:f,size:new Vt(E,I)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let S=0;S<c.length;S++)x+=c[S];let u=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Qm(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,v=c.geometry,h=t.get(c,v);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var tg={[ec]:"LINEAR_TONE_MAPPING",[nc]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[sc]:"ACES_FILMIC_TONE_MAPPING",[ac]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function eg(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new In;d.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let v=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new me(d,v),x=new Ji(-1,1,1,-1,0,1),u=null,S=null,g=!1,m,p=null,R=[],E=!1,I=performance.now();this.setSize=function(A,f){a.setSize(A,f),o!==null&&o.setSize(A,f),l!==null&&l.setSize(A,f);for(let w=0;w<R.length;w++){let U=R[w];U.setSize&&U.setSize(A,f)}},this.setEffects=function(A){R=A,E=R.length>0&&R[0].isRenderPass===!0;let f=a.width,w=a.height;R.length>0&&o===null&&(o=new xn(f,w,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(f,w,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&R.some(D=>D.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new $n(f,w),r===!0&&(c.format=ci,c.type=Qi)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let D=0;D<R.length;D++){let W=R[D];W.setSize&&W.setSize(f,w),U&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(A,f){if(g||A.toneMapping===Vn&&R.length===0)return!1;if(p=f,f!==null){let w=f.width,U=f.height;(a.width!==w||a.height!==U)&&this.setSize(w,U)}return E===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Vn,!0},this.hasRenderPass=function(){return E},this.end=function(A){A.toneMapping=m,g=!0;let f=performance.now(),w=(f-I)/1e3;I=f;let U=a,D=o;for(let W=0;W<R.length;W++){let Y=R[W];Y.enabled!==!1&&(Y.render(A,D,U,w),Y.needsSwap!==!1&&(U=D,D=D===o?l:o))}if(u!==A.outputColorSpace||S!==A.toneMapping){u=A.outputColorSpace,S=A.toneMapping,v.defines={},fe.getTransfer(u)===we&&(v.defines.SRGB_TRANSFER="");let W=tg[S];W&&(v.defines[W]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=U.texture,A.setRenderTarget(p),A.render(h,x),p=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),v.dispose()}}var Xu=new hn,qu=new $n(1,1),Yu=new br(1),$u=new Yi,Zu=new qa,Ju=new Sr,Tu=[],wu=[],Au=new Float32Array(16),Eu=new Float32Array(9),Cu=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=wu[t];e===void 0&&(e=new Int32Array(t),wu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Cu.set(n),i.uniformMatrix2fv(this.addr,!1,Cu),Ze(e,n)}}function og(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),Ze(e,n)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),Ze(e,n)}}function cg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function rl(i){return i.version===0&&(i.compareFunction=_c,i.needsUpdate=!0),i}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rl(qu):r=Xu,e.setTexture2D(t||r,s)}function _g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rl(Yu):r=Ju,e.setTextureCube(t||r,s)}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$u,s)}function Mg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}function Sg(i,t){i.uniform1fv(this.addr,t)}function bg(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function Tg(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function wg(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function Ag(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Eg(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cg(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rg(i,t){i.uniform1iv(this.addr,t)}function Ig(i,t){i.uniform2iv(this.addr,t)}function Pg(i,t){i.uniform3iv(this.addr,t)}function Lg(i,t){i.uniform4iv(this.addr,t)}function Dg(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function Ng(i,t){i.uniform3uiv(this.addr,t)}function Ug(i,t){i.uniform4uiv(this.addr,t)}function Og(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rl(qu):a=Xu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bg(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function zg(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rl(Yu):a=Ju;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kg(i,t,e){let n=this.cache,s=t.length,r=sl(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$u,r[a])}function Gg(i){switch(i){case 5126:return Sg;case 35664:return bg;case 35665:return Tg;case 35666:return wg;case 35674:return Ag;case 35675:return Eg;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Fg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}var Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mg(e.type)}},Fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function Vg(i,t,e){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),a=Ic.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ru(e,c===void 0?new Dc(o,i,t):new Fc(o,i,t));break}else{let v=e.map[o];v===void 0&&(v=new Nc(o),Ru(e,v)),e=v}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Iu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hg=37297,Wg=0;function Xg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pu=new te;function qg(i){fe._getMatrix(Pu,fe.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case gr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xg(i.getShaderSource(t),o)}else return r}function Yg(i,t){let e=qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $g={[ec]:"Linear",[nc]:"Reinhard",[ic]:"Cineon",[sc]:"ACESFilmic",[ac]:"AgX",[oc]:"Neutral",[rc]:"Custom"};function Zg(i,t){let e=$g[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new X;function Jg(){fe.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function jg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wr(i){return i!==""}function Du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(t0,e0)}function e0(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uc(e)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(n0,i0)}function i0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var s0={[Dr]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function r0(i){return s0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a0={[Ui]:"ENVMAP_MODE_REFRACTION"};function o0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l0={[ho]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function c0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":l0[i.combine]||"ENVMAP_BLENDING_NONE"}function h0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=r0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=o0(e),v=c0(e),h=Kg(e),x=jg(r),u=s.createProgram(),S,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Wr).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Wr).join(`
`),g.length>0&&(g+=`
`)):(S=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),g=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?se.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),a=Uc(a),a=Du(a,e),a=Fu(a,e),o=Uc(o),o=Du(o,e),o=Fu(o,e),a=Nu(a),o=Nu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let p=m+S+a,R=m+g+o,E=Iu(s,s.VERTEX_SHADER,p),I=Iu(s,s.FRAGMENT_SHADER,R);s.attachShader(u,E),s.attachShader(u,I),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function A(D){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(u)||"",Y=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(I)||"",K=W.trim(),Z=Y.trim(),ot=k.trim(),rt=!0,ut=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,E,I);else{let lt=Lu(s,E,"vertex"),dt=Lu(s,I,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+lt+`
`+dt)}else K!==""?Qt("WebGLProgram: Program Info Log:",K):(Z===""||ot==="")&&(ut=!1);ut&&(D.diagnostics={runnable:rt,programLog:K,vertexShader:{log:Z,prefix:S},fragmentShader:{log:ot,prefix:g}})}s.deleteShader(E),s.deleteShader(I),f=new qs(s,u),w=Qg(s,u)}let f;this.getUniforms=function(){return f===void 0&&A(this),f};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(u,Hg)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wg++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=E,this.fragmentShader=I,this}var u0=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bc(t),e.set(t,n)),n}},Bc=class{constructor(t){this.id=u0++,this.code=t,this.usedTimes=0}};function d0(i){return i===Oi||i===kr||i===Gr}function f0(i,t,e,n,s,r){let a=new Ps,o=new Oc,l=new Set,c=[],d=new Map,v=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return l.add(f),f===0?"uv":`uv${f}`}function u(f,w,U,D,W,Y){let k=D.fog,K=W.geometry,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,ot=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,rt=t.get(f.envMap||Z,ot),ut=h[f.type],lt=n.precision;f.precision!==null&&(lt=n.getMaxPrecision(f.precision),lt!==f.precision&&Qt("WebGLProgram.getParameters:",f.precision,"not supported, using",lt,"instead."));let dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ct=dt!==void 0?dt.length:0,Mt=0;K.morphAttributes.position!==void 0&&(Mt=1),K.morphAttributes.normal!==void 0&&(Mt=2),K.morphAttributes.color!==void 0&&(Mt=3);let Gt,ft,Rt,Ft;if(ut){let Et=ui[ut];Gt=Et.vertexShader,ft=Et.fragmentShader}else{Gt=f.vertexShader,ft=f.fragmentShader;let Et=o.getVertexShaderStage(f),ne=o.getFragmentShaderStage(f);o.update(f,Et,ne),Rt=Et.id,Ft=ne.id}let Ot=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Pt=W.isInstancedMesh===!0,oe=W.isBatchedMesh===!0,Nt=!!f.map,le=!!f.matcap,ue=!!rt,ie=ue&&rt.isPMREMTexture===!0,Pe=!!f.aoMap,Se=!!f.lightMap,de=!!f.bumpMap&&f.wireframe===!1,ce=!!f.normalMap,Ee=!!f.displacementMap,Te=!!f.emissiveMap,ke=!!f.metalnessMap,He=!!f.roughnessMap,Xe=f.anisotropy>0,M=f.clearcoat>0,F=f.diffuseRoughness>0,N=f.dispersion>0,z=f.retroreflectivity>0,B=f.iridescence>0,q=f.sheen>0,$=f.transmission>0,G=Xe&&!!f.anisotropyMap,y=M&&!!f.clearcoatMap,_=M&&!!f.clearcoatNormalMap,P=M&&!!f.clearcoatRoughnessMap,j=F&&!!f.diffuseRoughnessMap,H=B&&!!f.iridescenceMap,at=B&&!!f.iridescenceThicknessMap,ct=q&&!!f.sheenColorMap,it=q&&!!f.sheenRoughnessMap,nt=!!f.specularMap,gt=!!f.specularColorMap,vt=!!f.specularIntensityMap,O=$&&!!f.transmissionMap,ht=$&&!!f.thicknessMap,xt=!!f.gradientMap,yt=!!f.alphaMap,At=f.alphaTest>0,It=!!f.alphaHash,Yt=!!f.extensions,_t=Vn;f.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(_t=i.toneMapping);let ee=ie?rt.isCompressedCubeTexture?rt.image[0].mipmaps:rt.mipmaps:null,Ut={shaderID:ut,shaderType:f.type,shaderName:f.name,vertexShader:Gt,fragmentShader:ft,defines:f.defines,customVertexShaderID:Rt,customFragmentShaderID:Ft,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:lt,batching:oe,batchingColor:oe&&W._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&W.instanceColor!==null,instancingMorph:Pt&&W.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Nt,matcap:le,envMap:ue,envMapMode:ue&&rt.mapping,envMapPMREM:ie,envMapMaxLod:ie?ee.length-1:null,envMapSize:ie?ee[0].width:null,aoMap:Pe,lightMap:Se,bumpMap:de,normalMap:ce,displacementMap:Ee,emissiveMap:Te,normalMapObjectSpace:ce&&f.normalMapType===nu,normalMapTangentSpace:ce&&f.normalMapType===Vr,packedNormalMap:ce&&f.normalMapType===Vr&&d0(f.normalMap.format),metalnessMap:ke,roughnessMap:He,anisotropy:Xe,anisotropyMap:G,clearcoat:M,clearcoatMap:y,clearcoatNormalMap:_,clearcoatRoughnessMap:P,diffuseRoughness:F,diffuseRoughnessMap:j,dispersion:N,retroreflection:z,iridescence:B,iridescenceMap:H,iridescenceThicknessMap:at,sheen:q,sheenColorMap:ct,sheenRoughnessMap:it,specularMap:nt,specularColorMap:gt,specularIntensityMap:vt,transmission:$,transmissionMap:O,thicknessMap:ht,gradientMap:xt,opaque:f.transparent===!1&&f.blending===Ws&&f.alphaToCoverage===!1,alphaMap:yt,alphaTest:At,alphaHash:It,combine:f.combine,mapUv:Nt&&x(f.map.channel),aoMapUv:Pe&&x(f.aoMap.channel),lightMapUv:Se&&x(f.lightMap.channel),bumpMapUv:de&&x(f.bumpMap.channel),normalMapUv:ce&&x(f.normalMap.channel),displacementMapUv:Ee&&x(f.displacementMap.channel),emissiveMapUv:Te&&x(f.emissiveMap.channel),metalnessMapUv:ke&&x(f.metalnessMap.channel),roughnessMapUv:He&&x(f.roughnessMap.channel),anisotropyMapUv:G&&x(f.anisotropyMap.channel),clearcoatMapUv:y&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:_&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:H&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:it&&x(f.sheenRoughnessMap.channel),specularMapUv:nt&&x(f.specularMap.channel),specularColorMapUv:gt&&x(f.specularColorMap.channel),specularIntensityMapUv:vt&&x(f.specularIntensityMap.channel),transmissionMapUv:O&&x(f.transmissionMap.channel),thicknessMapUv:ht&&x(f.thicknessMap.channel),alphaMapUv:yt&&x(f.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ce||Xe),vertexNormals:!!K.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(Nt||yt),fog:!!k,useFog:f.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||K.attributes.normal===void 0&&ce===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:bt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Nt&&f.map.isVideoTexture===!0&&fe.getTransfer(f.map.colorSpace)===we,decodeVideoTextureEmissive:Te&&f.emissiveMap.isVideoTexture===!0&&fe.getTransfer(f.emissiveMap.colorSpace)===we,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gn,flipSided:f.side===vn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Yt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&f.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function S(f){let w=[];if(f.shaderID?w.push(f.shaderID):(w.push(f.customVertexShaderID),w.push(f.customFragmentShaderID)),f.defines!==void 0)for(let U in f.defines)w.push(U),w.push(f.defines[U]);return f.isRawShaderMaterial===!1&&(g(w,f),m(w,f)),w.push(f.customProgramCacheKey),w.join()}function g(f,w){f.push(w.precision),f.push(w.outputColorSpace),f.push(w.envMapMode),f.push(w.envMapPMREM),f.push(w.envMapMaxLod),f.push(w.envMapSize),f.push(w.mapUv),f.push(w.alphaMapUv),f.push(w.lightMapUv),f.push(w.aoMapUv),f.push(w.bumpMapUv),f.push(w.normalMapUv),f.push(w.displacementMapUv),f.push(w.emissiveMapUv),f.push(w.metalnessMapUv),f.push(w.roughnessMapUv),f.push(w.anisotropyMapUv),f.push(w.clearcoatMapUv),f.push(w.clearcoatNormalMapUv),f.push(w.clearcoatRoughnessMapUv),f.push(w.diffuseRoughnessMapUv),f.push(w.iridescenceMapUv),f.push(w.iridescenceThicknessMapUv),f.push(w.sheenColorMapUv),f.push(w.sheenRoughnessMapUv),f.push(w.specularMapUv),f.push(w.specularColorMapUv),f.push(w.specularIntensityMapUv),f.push(w.transmissionMapUv),f.push(w.thicknessMapUv),f.push(w.combine),f.push(w.fogExp2),f.push(w.sizeAttenuation),f.push(w.morphTargetsCount),f.push(w.numSunLights),f.push(w.numDirLights),f.push(w.numPointLights),f.push(w.numSpotLights),f.push(w.numSpotLightMaps),f.push(w.numHemiLights),f.push(w.numRectAreaLights),f.push(w.numSunLightShadows),f.push(w.numDirLightShadows),f.push(w.numPointLightShadows),f.push(w.numSpotLightShadows),f.push(w.numSpotLightShadowsWithMaps),f.push(w.numLightProbeGrids),f.push(w.shadowMapType),f.push(w.toneMapping),f.push(w.numClippingPlanes),f.push(w.numClipIntersection),f.push(w.depthPacking)}function m(f,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function p(f){let w=h[f.type],U;if(w){let D=ui[w];U=xu.clone(D.uniforms)}else U=f.uniforms;return U}function R(f,w){let U=d.get(w);return U!==void 0?++U.usedTimes:(U=new h0(i,w,f,s),c.push(U),d.set(w,U)),U}function E(f){if(--f.usedTimes===0){let w=c.indexOf(f);c[w]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function I(f){o.remove(f)}function A(){o.dispose()}return{getParameters:u,getProgramCacheKey:S,getUniforms:p,acquireProgram:R,releaseProgram:E,releaseShaderCache:I,programs:c,dispose:A}}function p0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function m0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let x=0;return h.isInstancedMesh&&(x+=2),h.isSkinnedMesh&&(x+=1),x}function o(h,x,u,S,g,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:x,material:u,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:g,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=x,p.material=u,p.materialVariant=a(h),p.groupOrder=S,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function l(h,x,u,S,g,m,p){p.reversedDepth===!0&&(g=-g);let R=o(h,x,u,S,g,m);u.transmission>0?n.push(R):u.transparent===!0?s.push(R):e.push(R)}function c(h,x,u,S,g,m){let p=o(h,x,u,S,g,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function d(h,x){e.length>1&&e.sort(h||m0),n.length>1&&n.sort(x||Ou),s.length>1&&s.sort(x||Ou)}function v(){for(let h=t,x=i.length;h<x;h++){let u=i[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:v,sort:d}}function g0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bu,i.set(n,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Bt};break;case"SpotLight":e={position:new X,direction:new X,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function _0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v0=0;function y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M0(i){let t=new x0,e=_0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new ae,a=new ae;function o(c){let d=0,v=0,h=0,x=0,u=0,S=0,g=0,m=0,p=0,R=0,E=0,I=0,A=0,f=0,w=0,U=0;c.sort(y0);for(let W=0,Y=c.length;W<Y;W++){let k=c[W],K=k.color,Z=k.intensity,ot=k.distance,rt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Oi?rt=k.shadow.map.texture:rt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)d+=K.r*Z,v+=K.g*Z,h+=K.b*Z;else if(k.isSunLight){let ut=t.get(k);if(ut.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let lt=k.shadow,dt=e.get(k);dt.shadowIntensity=lt.intensity,dt.shadowBias=lt.bias,dt.shadowNormalBias=lt.normalBias,dt.shadowRadius=lt.radius,dt.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),n.sunShadow[u]=dt,n.sunShadowMap[u]=rt;let Ct=lt.getViewportCount();for(let Mt=0;Mt<Ct;Mt++)n.sunShadowMatrix[S+Mt]=lt.getMatrix(Mt),n.sunShadowCascade[S+Mt]=lt._cascadeData[Mt];S+=Ct,u++}n.sun[x]=ut,x++}else if(k.isDirectionalLight){let ut=t.get(k);if(ut.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let lt=k.shadow,dt=e.get(k);dt.shadowIntensity=lt.intensity,dt.shadowBias=lt.bias,dt.shadowNormalBias=lt.normalBias,dt.shadowRadius=lt.radius,dt.shadowMapSize=lt.mapSize,n.directionalShadow[g]=dt,n.directionalShadowMap[g]=rt,n.directionalShadowMatrix[g]=k.shadow.matrix,I++}n.directional[g]=ut,g++}else if(k.isSpotLight){let ut=t.get(k);ut.position.setFromMatrixPosition(k.matrixWorld),ut.color.copy(K).multiplyScalar(Z),ut.distance=ot,ut.coneCos=Math.cos(k.angle),ut.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ut.decay=k.decay,n.spot[p]=ut;let lt=k.shadow;if(k.map&&(n.spotLightMap[w]=k.map,w++,lt.updateMatrices(k),k.castShadow&&U++),n.spotLightMatrix[p]=lt.matrix,k.castShadow){let dt=e.get(k);dt.shadowIntensity=lt.intensity,dt.shadowBias=lt.bias,dt.shadowNormalBias=lt.normalBias,dt.shadowRadius=lt.radius,dt.shadowMapSize=lt.mapSize,n.spotShadow[p]=dt,n.spotShadowMap[p]=rt,f++}p++}else if(k.isRectAreaLight){let ut=t.get(k);ut.color.copy(K).multiplyScalar(Z),ut.halfWidth.set(k.width*.5,0,0),ut.halfHeight.set(0,k.height*.5,0),n.rectArea[R]=ut,R++}else if(k.isPointLight){let ut=t.get(k);if(ut.color.copy(k.color).multiplyScalar(k.intensity),ut.distance=k.distance,ut.decay=k.decay,k.castShadow){let lt=k.shadow,dt=e.get(k);dt.shadowIntensity=lt.intensity,dt.shadowBias=lt.bias,dt.shadowNormalBias=lt.normalBias,dt.shadowRadius=lt.radius,dt.shadowMapSize=lt.mapSize,dt.shadowCameraNear=lt.camera.near,dt.shadowCameraFar=lt.camera.far,n.pointShadow[m]=dt,n.pointShadowMap[m]=rt,n.pointShadowMatrix[m]=k.shadow.matrix,A++}n.point[m]=ut,m++}else if(k.isHemisphereLight){let ut=t.get(k);ut.skyColor.copy(k.color).multiplyScalar(Z),ut.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[E]=ut,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=v,n.ambient[2]=h;let D=n.hash;(D.sunLength!==x||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==p||D.rectAreaLength!==R||D.hemiLength!==E||D.numSunShadows!==u||D.numDirectionalShadows!==I||D.numPointShadows!==A||D.numSpotShadows!==f||D.numSpotMaps!==w)&&(n.sun.length=x,n.directional.length=g,n.spot.length=p,n.rectArea.length=R,n.point.length=m,n.hemi.length=E,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+w-U,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=U,D.sunLength=x,D.directionalLength=g,D.pointLength=m,D.spotLength=p,D.rectAreaLength=R,D.hemiLength=E,D.numSunShadows=u,D.numDirectionalShadows=I,D.numPointShadows=A,D.numSpotShadows=f,D.numSpotMaps=w,n.version=v0++)}function l(c,d){let v=0,h=0,x=0,u=0,S=0,g=0,m=d.matrixWorldInverse;for(let p=0,R=c.length;p<R;p++){let E=c[p];if(E.isSunLight){let I=n.sun[v];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(m),v++}else if(E.isDirectionalLight){let I=n.directional[h];I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),h++}else if(E.isSpotLight){let I=n.spot[u];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),u++}else if(E.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){let I=n.point[x];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(m),x++}else if(E.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function zu(i){let t=new M0(i),e=[],n=[],s=[];function r(v){d.camera=v,e.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):e.push(v)}function o(v){n.push(v)}function l(){t.setup(e),s.sort((v,h)=>v.priority-h.priority||v.id-h.id)}function c(v){t.setupView(e,v)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zu(i),t.set(s,[o])):r>=a.length?(o=new zu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`,w0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],A0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],ku=new ae,Hr=new X,Pc=new X;function E0(i,t,e){let n=new Pi,s=new Vt,r=new Vt,a=new Le,o=new Ja,l=new Ka,c={},d=e.maxTextureSize,v={[Ni]:vn,[vn]:Ni,[Gn]:Gn},h=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:b0,fragmentShader:T0}),x=h.clone();x.defines.HORIZONTAL_PASS=1;let u=new In;u.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new me(u,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let m=this.type;this.render=function(A,f,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Dh&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let U=i.getRenderTarget(),D=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ki),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let k=m!==this.type;k&&f.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Z=>Z.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Z=A.length;K<Z;K++){let ot=A[K],rt=ot.shadow;if(rt===void 0){Qt("WebGLShadowMap:",ot,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let ut=rt.getFrameExtents();s.multiply(ut),r.copy(rt.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ut.x),s.x=r.x*ut.x,rt.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ut.y),s.y=r.y*ut.y,rt.mapSize.y=r.y));let lt=i.state.buffers.depth.getReversed();if(rt.camera._reversedDepth=lt,rt.map===null||k===!0){if(rt.map!==null&&(rt.map.depthTexture!==null&&(rt.map.depthTexture.dispose(),rt.map.depthTexture=null),rt.map.dispose()),this.type===Hs){if(ot.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}rt.map=new xn(s.x,s.y,{format:Oi,type:Dn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),rt.map.texture.name=ot.name+".shadowMap",rt.map.depthTexture=new $n(s.x,s.y,sn),rt.map.depthTexture.name=ot.name+".shadowMapDepth",rt.map.depthTexture.format=ii,rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=Me,rt.map.depthTexture.magFilter=Me}else ot.isPointLight?(rt.map=new Xr(s.x),rt.map.depthTexture=new br(s.x,Zn)):(rt.map=new xn(s.x,s.y),rt.map.depthTexture=new $n(s.x,s.y,Zn)),rt.map.depthTexture.name=ot.name+".shadowMap",rt.map.depthTexture.format=ii,this.type===Dr?(rt.map.depthTexture.compareFunction=lt?xc:gc,rt.map.depthTexture.minFilter=Ke,rt.map.depthTexture.magFilter=Ke):(rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=Me,rt.map.depthTexture.magFilter=Me);rt.camera.updateProjectionMatrix()}rt.map.isWebGLCubeRenderTarget!==!0&&(rt.map.width!==s.x||rt.map.height!==s.y)&&rt.map.setSize(s.x,s.y);let dt=rt.map.isWebGLCubeRenderTarget?6:rt.getViewportCount();ot.isPointLight!==!0&&rt.updateMatrices(ot,w);let Ct=(rt.camera.layers.mask&4294967294)!==0?rt.camera.layers:w.layers;for(let Mt=0;Mt<dt;Mt++){let Gt=rt.getCamera(Mt);if(ot.isPointLight){let ft=rt.camera,Rt=rt.matrix,Ft=ot.distance||ft.far;Ft!==ft.far&&(ft.far=Ft,ft.updateProjectionMatrix()),Hr.setFromMatrixPosition(ot.matrixWorld),ft.position.copy(Hr),Pc.copy(ft.position),Pc.add(w0[Mt]),ft.up.copy(A0[Mt]),ft.lookAt(Pc),ft.updateMatrixWorld(),Rt.makeTranslation(-Hr.x,-Hr.y,-Hr.z),ku.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),rt._frustum.setFromProjectionMatrix(ku,ft.coordinateSystem,ft.reversedDepth)}if(rt.map.isWebGLCubeRenderTarget)i.setRenderTarget(rt.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(rt.map),i.clear());let ft=rt.getViewport(Mt);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),Y.viewport(a)}n=rt.getFrustum(Mt),E(f,w,Gt,ot,Ct,this.type)}rt.isPointLightShadow!==!0&&this.type===Hs&&p(rt,w),rt.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(U,D,W)};function p(A,f){let w=t.update(S);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null?A.mapPass=new xn(s.x,s.y,{format:Oi,type:Dn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(f,null,w,h,S,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(f,null,w,x,S,null)}function R(A,f,w,U){let D=null,W=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)D=W;else if(D=w.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let Y=D.uuid,k=f.uuid,K=c[Y];K===void 0&&(K={},c[Y]=K);let Z=K[k];Z===void 0&&(Z=D.clone(),K[k]=Z,f.addEventListener("dispose",I)),D=Z}if(D.visible=f.visible,D.wireframe=f.wireframe,U===Hs?D.side=f.shadowSide!==null?f.shadowSide:f.side:D.side=f.shadowSide!==null?f.shadowSide:v[f.side],D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,w.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Y=i.properties.get(D);Y.light=w}return D}function E(A,f,w,U,D,W){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&W===Hs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let K=t.update(A),Z=A.material;if(Array.isArray(Z)){let ot=K.groups;for(let rt=0,ut=ot.length;rt<ut;rt++){let lt=ot[rt],dt=Z[lt.materialIndex];if(dt&&dt.visible){let Ct=R(A,dt,U,W);A.onBeforeShadow(i,A,f,w,K,Ct,lt),i.renderBufferDirect(w,null,K,Ct,A,lt),A.onAfterShadow(i,A,f,w,K,Ct,lt)}}}else if(Z.visible){let ot=R(A,Z,U,W);A.onBeforeShadow(i,A,f,w,K,ot,null),i.renderBufferDirect(w,null,K,ot,A,null),A.onAfterShadow(i,A,f,w,K,ot,null)}}let k=A.children;for(let K=0,Z=k.length;K<Z;K++)E(k[K],f,w,U,D,W)}function I(A){A.target.removeEventListener("dispose",I);for(let w in c){let U=c[w],D=A.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function C0(i,t){function e(){let O=!1,ht=new Le,xt=null,yt=new Le(0,0,0,0);return{setMask:function(At){xt!==At&&!O&&(i.colorMask(At,At,At,At),xt=At)},setLocked:function(At){O=At},setClear:function(At,It,Yt,_t,ee){ee===!0&&(At*=_t,It*=_t,Yt*=_t),ht.set(At,It,Yt,_t),yt.equals(ht)===!1&&(i.clearColor(At,It,Yt,_t),yt.copy(ht))},reset:function(){O=!1,xt=null,yt.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,xt=null,yt=null,At=null;return{setReversed:function(It){if(ht!==It){let Yt=t.get("EXT_clip_control");It?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),ht=It;let _t=At;At=null,this.setClear(_t)}},getReversed:function(){return ht},setTest:function(It){It?bt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(It){xt!==It&&!O&&(i.depthMask(It),xt=It)},setFunc:function(It){if(ht&&(It=du[It]),yt!==It){switch(It){case Fa:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=It}},setLocked:function(It){O=It},setClear:function(It){At!==It&&(At=It,ht&&(It=1-It),i.clearDepth(It))},reset:function(){O=!1,xt=null,yt=null,At=null,ht=!1}}}function s(){let O=!1,ht=null,xt=null,yt=null,At=null,It=null,Yt=null,_t=null,ee=null;return{setTest:function(Ut){O||(Ut?bt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(Ut){ht!==Ut&&!O&&(i.stencilMask(Ut),ht=Ut)},setFunc:function(Ut,Et,ne){(xt!==Ut||yt!==Et||At!==ne)&&(i.stencilFunc(Ut,Et,ne),xt=Ut,yt=Et,At=ne)},setOp:function(Ut,Et,ne){(It!==Ut||Yt!==Et||_t!==ne)&&(i.stencilOp(Ut,Et,ne),It=Ut,Yt=Et,_t=ne)},setLocked:function(Ut){O=Ut},setClear:function(Ut){ee!==Ut&&(i.clearStencil(Ut),ee=Ut)},reset:function(){O=!1,ht=null,xt=null,yt=null,At=null,It=null,Yt=null,_t=null,ee=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},v={},h={},x=new WeakMap,u=[],S=null,g=!1,m=null,p=null,R=null,E=null,I=null,A=null,f=null,w=new Bt(0,0,0),U=0,D=!1,W=null,Y=null,k=null,K=null,Z=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,ut=0,lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(lt)[1]),rt=ut>=1):lt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),rt=ut>=2);let dt=null,Ct={},Mt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),ft=new Le().fromArray(Mt),Rt=new Le().fromArray(Gt);function Ft(O,ht,xt,yt){let At=new Uint8Array(4),It=i.createTexture();i.bindTexture(O,It),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<xt;Yt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ht+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return It}let Ot={};Ot[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(ws),ce(!1),Ee($l),bt(i.CULL_FACE),Se(Ki);function bt(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function Pt(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function oe(O,ht){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ht&&h[i.READ_FRAMEBUFFER]===ht?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ht),h[i.DRAW_FRAMEBUFFER]=ht,h[i.READ_FRAMEBUFFER]=ht,!0):h[O]===ht?!1:(i.bindFramebuffer(O,ht),h[O]=ht,!0)}function Nt(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function le(O,ht){let xt=u,yt=!1;if(O){xt=x.get(ht),xt===void 0&&(xt=[],x.set(ht,xt));let At=O.textures;if(xt.length!==At.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Yt=At.length;It<Yt;It++)xt[It]=i.COLOR_ATTACHMENT0+It;xt.length=At.length,yt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(xt)}function ue(O){return S!==O?(i.useProgram(O),S=O,!0):!1}let ie={[ji]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};ie[Oh]=i.MIN,ie[Bh]=i.MAX;let Pe={[zh]:i.ZERO,[kh]:i.ONE,[Gh]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[Xh]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[qh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Jh]:i.CONSTANT_ALPHA,[Kh]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(O,ht,xt,yt,At,It,Yt,_t,ee,Ut){if(O===Ki){g===!0&&(Pt(i.BLEND),g=!1);return}if(g===!1&&(bt(i.BLEND),g=!0),O!==Fh){if(O!==m||Ut!==D){if((p!==ji||I!==ji)&&(i.blendEquation(i.FUNC_ADD),p=ji,I=ji),Ut)switch(O){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",O);break}else switch(O){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",O);break}R=null,E=null,A=null,f=null,w.set(0,0,0),U=0,m=O,D=Ut}return}At=At||ht,It=It||xt,Yt=Yt||yt,(ht!==p||At!==I)&&(i.blendEquationSeparate(ie[ht],ie[At]),p=ht,I=At),(xt!==R||yt!==E||It!==A||Yt!==f)&&(i.blendFuncSeparate(Pe[xt],Pe[yt],Pe[It],Pe[Yt]),R=xt,E=yt,A=It,f=Yt),(_t.equals(w)===!1||ee!==U)&&(i.blendColor(_t.r,_t.g,_t.b,ee),w.copy(_t),U=ee),m=O,D=!1}function de(O,ht){O.side===Gn?Pt(i.CULL_FACE):bt(i.CULL_FACE);let xt=O.side===vn;ht&&(xt=!xt),ce(xt),O.blending===Ws&&O.transparent===!1?Se(Ki):Se(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let yt=O.stencilWrite;o.setTest(yt),yt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ke(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(O){W!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),W=O)}function Ee(O){O!==Ph?(bt(i.CULL_FACE),O!==Y&&(O===$l?i.cullFace(i.BACK):O===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),Y=O}function Te(O){O!==k&&(rt&&i.lineWidth(O),k=O)}function ke(O,ht,xt){O?(bt(i.POLYGON_OFFSET_FILL),(K!==ht||Z!==xt)&&(K=ht,Z=xt,a.getReversed()&&(ht=-ht,xt=-xt),i.polygonOffset(ht,xt))):Pt(i.POLYGON_OFFSET_FILL)}function He(O){O?bt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function Xe(O){O===void 0&&(O=i.TEXTURE0+ot-1),dt!==O&&(i.activeTexture(O),dt=O)}function M(O,ht,xt){xt===void 0&&(dt===null?xt=i.TEXTURE0+ot-1:xt=dt);let yt=Ct[xt];yt===void 0&&(yt={type:void 0,texture:void 0},Ct[xt]=yt),(yt.type!==O||yt.texture!==ht)&&(dt!==xt&&(i.activeTexture(xt),dt=xt),i.bindTexture(O,ht||Ot[O]),yt.type=O,yt.texture=ht)}function F(){let O=Ct[dt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function N(){try{i.compressedTexImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function B(){try{i.texSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function q(){try{i.texSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function G(){try{i.compressedTexSubImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function y(){try{i.texStorage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function _(){try{i.texStorage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function P(){try{i.texImage2D(...arguments)}catch(O){$t("WebGLState:",O)}}function j(){try{i.texImage3D(...arguments)}catch(O){$t("WebGLState:",O)}}function H(O){return v[O]!==void 0?v[O]:i.getParameter(O)}function at(O,ht){v[O]!==ht&&(i.pixelStorei(O,ht),v[O]=ht)}function ct(O){ft.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function it(O){Rt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Rt.copy(O))}function nt(O,ht){let xt=c.get(ht);xt===void 0&&(xt=new WeakMap,c.set(ht,xt));let yt=xt.get(O);yt===void 0&&(yt=i.getUniformBlockIndex(ht,O.name),i.uniformBlockBinding(ht,yt,yt),xt.set(O,yt))}function gt(O,ht,xt){let At=c.get(ht).get(O);l[At]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,xt),l[At]=xt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},v={},dt=null,Ct={},h={},l={},x=new WeakMap,u=[],S=null,g=!1,m=null,p=null,R=null,E=null,I=null,A=null,f=null,w=new Bt(0,0,0),U=0,D=!1,W=null,Y=null,k=null,K=null,Z=null,ft.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Pt,bindFramebuffer:oe,getBoundFramebuffer:Nt,drawBuffers:le,useProgram:ue,setBlending:Se,setMaterial:de,setFlipSided:ce,setCullFace:Ee,setLineWidth:Te,setPolygonOffset:ke,setScissorTest:He,activeTexture:Xe,bindTexture:M,unbindTexture:F,compressedTexImage2D:N,compressedTexImage3D:z,texImage2D:P,texImage3D:j,pixelStorei:at,getParameter:H,updateUBOMapping:nt,uniformBlockBinding:gt,texStorage2D:y,texStorage3D:_,texSubImage2D:B,texSubImage3D:q,compressedTexSubImage2D:$,compressedTexSubImage3D:G,scissor:ct,viewport:it,reset:vt}}function R0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,d=new WeakMap,v=new Set,h,x=new WeakMap,u=new Set,S=new FinalizationRegistry(y=>u.delete(y)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,_){return g?new OffscreenCanvas(y,_):Cs("canvas")}function p(y,_,P){let j=1,H=G(y);if((H.width>P||H.height>P)&&(j=P/Math.max(H.width,H.height)),j<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let at=Math.floor(j*H.width),ct=Math.floor(j*H.height);h===void 0&&(h=m(at,ct));let it=_?m(at,ct):h;return it.width=at,it.height=ct,it.getContext("2d").drawImage(y,0,0,at,ct),Qt("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+at+"x"+ct+")."),it}else return"data"in y&&Qt("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),y;return y}function R(y){return y.type===sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function E(y){i.generateMipmap(y)}function I(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(y,_,P,j,H,at=!1){if(y!==null){if(i[y]!==void 0)return i[y];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ct;j&&(ct=t.get("EXT_texture_norm16"),ct||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=_;if(_===i.RED&&(P===i.FLOAT&&(it=i.R32F),P===i.HALF_FLOAT&&(it=i.R16F),P===i.UNSIGNED_BYTE&&(it=i.R8),P===i.UNSIGNED_SHORT&&ct&&(it=ct.R16_EXT),P===i.SHORT&&ct&&(it=ct.R16_SNORM_EXT)),_===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(it=i.R8UI),P===i.UNSIGNED_SHORT&&(it=i.R16UI),P===i.UNSIGNED_INT&&(it=i.R32UI),P===i.BYTE&&(it=i.R8I),P===i.SHORT&&(it=i.R16I),P===i.INT&&(it=i.R32I)),_===i.RG&&(P===i.FLOAT&&(it=i.RG32F),P===i.HALF_FLOAT&&(it=i.RG16F),P===i.UNSIGNED_BYTE&&(it=i.RG8),P===i.UNSIGNED_SHORT&&ct&&(it=ct.RG16_EXT),P===i.SHORT&&ct&&(it=ct.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(it=i.RG8UI),P===i.UNSIGNED_SHORT&&(it=i.RG16UI),P===i.UNSIGNED_INT&&(it=i.RG32UI),P===i.BYTE&&(it=i.RG8I),P===i.SHORT&&(it=i.RG16I),P===i.INT&&(it=i.RG32I)),_===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(it=i.RGB8UI),P===i.UNSIGNED_SHORT&&(it=i.RGB16UI),P===i.UNSIGNED_INT&&(it=i.RGB32UI),P===i.BYTE&&(it=i.RGB8I),P===i.SHORT&&(it=i.RGB16I),P===i.INT&&(it=i.RGB32I)),_===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),P===i.UNSIGNED_INT&&(it=i.RGBA32UI),P===i.BYTE&&(it=i.RGBA8I),P===i.SHORT&&(it=i.RGBA16I),P===i.INT&&(it=i.RGBA32I)),_===i.RGB&&(P===i.UNSIGNED_SHORT&&ct&&(it=ct.RGB16_EXT),P===i.SHORT&&ct&&(it=ct.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),_===i.RGBA){let nt=at?gr:fe.getTransfer(H);P===i.FLOAT&&(it=i.RGBA32F),P===i.HALF_FLOAT&&(it=i.RGBA16F),P===i.UNSIGNED_BYTE&&(it=nt===we?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&ct&&(it=ct.RGBA16_EXT),P===i.SHORT&&ct&&(it=ct.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function f(y,_){let P;return y?_===null||_===Zn||_===Qi?P=i.DEPTH24_STENCIL8:_===sn?P=i.DEPTH32F_STENCIL8:_===Xs&&(P=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Zn||_===Qi?P=i.DEPTH_COMPONENT24:_===sn?P=i.DEPTH_COMPONENT32F:_===Xs&&(P=i.DEPTH_COMPONENT16),P}function w(y,_){return R(y)===!0||y.isFramebufferTexture&&y.minFilter!==Me&&y.minFilter!==Ke?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function U(y){let _=new WeakRef(y);n.get(y).__ref=_,u.add(_),S.register(y,_,_)}function D(y){let _=n.get(y).__ref;_!==void 0&&(u.delete(_),S.unregister(_))}function W(y){k(y.target)}function Y(y){K(y.target)}function k(y){y.removeEventListener("dispose",W),D(y),ot(y),y.isVideoTexture&&d.delete(y),y.isHTMLTexture&&v.delete(y)}function K(y){y.removeEventListener("dispose",Y),D(y),ut(y)}function Z(){for(let y of u){let _=y.deref();_!==void 0&&(_.isRenderTarget===!0?K(_):k(_))}u.clear(),v.clear()}function ot(y){let _=n.get(y);if(_.__webglInit===void 0)return;let P=y.source,j=x.get(P);if(j){let H=j[_.__cacheKey];H.usedTimes--,H.usedTimes===0&&rt(y),Object.keys(j).length===0&&x.delete(P)}n.remove(y)}function rt(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let P=y.source,j=x.get(P);delete j[_.__cacheKey],a.memory.textures--}function ut(y){let _=n.get(y);_.__depthDisposeCallback&&_.__depthDisposeCallback();let P=y.depthTexture;if(P&&P.renderTarget===y&&k(P),y.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(_.__webglFramebuffer[H]))for(let at=0;at<_.__webglFramebuffer[H].length;at++)i.deleteFramebuffer(_.__webglFramebuffer[H][at]);else i.deleteFramebuffer(_.__webglFramebuffer[H]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[H])}else{if(Array.isArray(_.__webglFramebuffer))for(let H=0;H<_.__webglFramebuffer.length;H++)i.deleteFramebuffer(_.__webglFramebuffer[H]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let H=0;H<_.__webglColorRenderbuffer.length;H++)_.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[H]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let j=y.textures;for(let H=0,at=j.length;H<at;H++){let ct=n.get(j[H]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(j[H])}n.remove(y)}let lt=0;function dt(){lt=0}function Ct(){return lt}function Mt(y){lt=y}function Gt(){let y=lt;return y>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),lt+=1,y}function ft(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.mipmapsAutoUpdate),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function Rt(y,_){let P=n.get(y);if(y.isVideoTexture&&q(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&P.__version!==y.version){let j=y.image;if(j===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(P,y,_);return}}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+_)}function Ft(y,_){let P=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){Se(P,y,_);return}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+_)}function Ot(y,_){let P=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){Se(P,y,_);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+_)}function bt(y,_){let P=n.get(y);if(y.version>0&&P.__version!==y.version){de(P,y,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+_)}let Pt={[As]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},oe={[Me]:i.NEAREST,[uo]:i.NEAREST_MIPMAP_NEAREST,[cc]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[tu]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Nt={[su]:i.NEVER,[_c]:i.ALWAYS,[ru]:i.LESS,[gc]:i.LEQUAL,[au]:i.EQUAL,[xc]:i.GEQUAL,[ou]:i.GREATER,[lu]:i.NOTEQUAL};function le(y,_){let P=_.magFilter,j=_.minFilter;if(_.type===sn&&_.format!==ii&&_.format!==ci&&t.has("OES_texture_float_linear")===!1&&((P!==Me||j!==Me&&j!==uo)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Me,j=j!==Me&&j!==Ke&&_.mipmaps.length>0?uo:Me),i.texParameteri(y,i.TEXTURE_WRAP_S,Pt[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Pt[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Pt[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,oe[P]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,oe[j]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Nt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Me||_.minFilter!==cc&&_.minFilter!==bi||_.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ue(y,_){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",W),U(_));let j=_.source,H=x.get(j);H===void 0&&(H={},x.set(j,H));let at=ft(_);if(at!==y.__cacheKey){H[at]===void 0&&(H[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),H[at].usedTimes++;let ct=H[y.__cacheKey];ct!==void 0&&(H[y.__cacheKey].usedTimes--,ct.usedTimes===0&&rt(_)),y.__cacheKey=at,y.__webglTexture=H[at].texture}return P}function ie(y,_,P){return Math.floor(Math.floor(y/P)/_)}function Pe(y,_,P,j){let at=y.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,P,j,_.data);else{at.sort((vt,O)=>vt.start-O.start);let ct=0;for(let vt=1;vt<at.length;vt++){let O=at[ct],ht=at[vt],xt=O.start+O.count,yt=ie(ht.start,_.width,4),At=ie(O.start,_.width,4);ht.start<=xt+1&&yt===At&&ie(ht.start+ht.count-1,_.width,4)===yt?O.count=Math.max(O.count,ht.start+ht.count-O.start):(++ct,at[ct]=ht)}at.length=ct+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let vt=0,O=at.length;vt<O;vt++){let ht=at[vt],xt=Math.floor(ht.start/4),yt=Math.ceil(ht.count/4),At=xt%_.width,It=Math.floor(xt/_.width),Yt=yt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,At,It,Yt,_t,P,j,_.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Se(y,_,P){let j=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(j=i.TEXTURE_3D);let H=ue(y,_),at=_.source;e.bindTexture(j,y.__webglTexture,i.TEXTURE0+P);let ct=n.get(at);if(at.version!==ct.__version||H===!0){if(e.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let _t=fe.getPrimaries(fe.workingColorSpace),ee=_.colorSpace===Ti?null:fe.getPrimaries(_.colorSpace),Ut=_.colorSpace===Ti||_t===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let nt=p(_.image,!1,s.maxTextureSize);nt=$(_,nt);let gt=r.convert(_.format,_.colorSpace),vt=r.convert(_.type),O=A(_.internalFormat,gt,vt,_.normalized,_.colorSpace,_.isVideoTexture);le(j,_);let ht,xt=_.mipmaps,yt=_.isVideoTexture!==!0,At=ct.__version===void 0||H===!0,It=at.dataReady,Yt=w(_,nt);if(_.isDepthTexture)O=f(_.format===ci,_.type),At&&(yt?e.texStorage2D(i.TEXTURE_2D,1,O,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,O,nt.width,nt.height,0,gt,vt,null));else if(_.isDataTexture)if(xt.length>0){yt&&At&&e.texStorage2D(i.TEXTURE_2D,Yt,O,xt[0].width,xt[0].height);for(let _t=0,ee=xt.length;_t<ee;_t++)ht=xt[_t],yt?It&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ht.width,ht.height,gt,vt,ht.data):e.texImage2D(i.TEXTURE_2D,_t,O,ht.width,ht.height,0,gt,vt,ht.data);_.generateMipmaps=!1}else yt?(At&&e.texStorage2D(i.TEXTURE_2D,Yt,O,nt.width,nt.height),It&&Pe(_,nt,gt,vt)):e.texImage2D(i.TEXTURE_2D,0,O,nt.width,nt.height,0,gt,vt,nt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){yt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,O,xt[0].width,xt[0].height,nt.depth);for(let _t=0,ee=xt.length;_t<ee;_t++)if(ht=xt[_t],_.format!==Fn)if(gt!==null)if(yt){if(It)if(_.layerUpdates.size>0){let Ut=Tc(ht.width,ht.height,_.format,_.type);for(let Et of _.layerUpdates){let ne=ht.data.subarray(Et*Ut/ht.data.BYTES_PER_ELEMENT,(Et+1)*Ut/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Et,ht.width,ht.height,1,gt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ht.width,ht.height,nt.depth,gt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,O,ht.width,ht.height,nt.depth,0,ht.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ht.width,ht.height,nt.depth,gt,vt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,O,ht.width,ht.height,nt.depth,0,gt,vt,ht.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{yt&&At&&e.texStorage2D(i.TEXTURE_2D,Yt,O,xt[0].width,xt[0].height);for(let _t=0,ee=xt.length;_t<ee;_t++)ht=xt[_t],_.format!==Fn?gt!==null?yt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,ht.width,ht.height,gt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,O,ht.width,ht.height,0,ht.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?It&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ht.width,ht.height,gt,vt,ht.data):e.texImage2D(i.TEXTURE_2D,_t,O,ht.width,ht.height,0,gt,vt,ht.data)}else if(_.isDataArrayTexture)if(yt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,O,nt.width,nt.height,nt.depth),It)if(_.layerUpdates.size>0){let _t=Tc(nt.width,nt.height,_.format,_.type);for(let ee of _.layerUpdates){let Ut=nt.data.subarray(ee*_t/nt.data.BYTES_PER_ELEMENT,(ee+1)*_t/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,nt.width,nt.height,1,gt,vt,Ut)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,vt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,nt.width,nt.height,nt.depth,0,gt,vt,nt.data);else if(_.isData3DTexture)yt?(At&&e.texStorage3D(i.TEXTURE_3D,Yt,O,nt.width,nt.height,nt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,vt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,O,nt.width,nt.height,nt.depth,0,gt,vt,nt.data);else if(_.isFramebufferTexture){if(At)if(yt)e.texStorage2D(i.TEXTURE_2D,Yt,O,nt.width,nt.height);else{let _t=nt.width,ee=nt.height;for(let Ut=0;Ut<Yt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,O,_t,ee,0,gt,vt,null),_t>>=1,ee>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==_t){_t.appendChild(nt),v.add(_),_t.onpaint=ne=>{let Fe=ne.changedElements;for(let Qe of v)Fe.includes(Qe.image)&&(Qe.needsUpdate=!0)},_t.requestPaint();return}let ee;try{ee=_t.getElementImageDefaultSize(nt)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;_t.requestPaint();return}let Ut=Math.ceil(ee.width),Et=Math.ceil(ee.height);if(Ut===0||Et===0)return;(At||y.__width!==Ut||y.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Ut,y.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Ut,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(yt&&At){let _t=G(xt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,O,_t.width,_t.height)}for(let _t=0,ee=xt.length;_t<ee;_t++)ht=xt[_t],yt?It&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,gt,vt,ht):e.texImage2D(i.TEXTURE_2D,_t,O,gt,vt,ht);_.generateMipmaps=!1}else if(yt){if(At){let _t=G(nt);e.texStorage2D(i.TEXTURE_2D,Yt,O,_t.width,_t.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,vt,nt)}else e.texImage2D(i.TEXTURE_2D,0,O,gt,vt,nt);R(_)&&_.mipmapsAutoUpdate===!0&&E(j),ct.__version=at.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function de(y,_,P){if(_.image.length!==6)return;let j=ue(y,_),H=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+P);let at=n.get(H);if(H.version!==at.__version||j===!0){e.activeTexture(i.TEXTURE0+P);let ct=fe.getPrimaries(fe.workingColorSpace),it=_.colorSpace===Ti?null:fe.getPrimaries(_.colorSpace),nt=_.colorSpace===Ti||ct===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let gt=_.isCompressedTexture||_.image[0].isCompressedTexture,vt=_.image[0]&&_.image[0].isDataTexture,O=[];for(let Et=0;Et<6;Et++)!gt&&!vt?O[Et]=p(_.image[Et],!0,s.maxCubemapSize):O[Et]=vt?_.image[Et].image:_.image[Et],O[Et]=$(_,O[Et]);let ht=O[0],xt=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),At=A(_.internalFormat,xt,yt,_.normalized,_.colorSpace),It=_.isVideoTexture!==!0,Yt=at.__version===void 0||j===!0,_t=H.dataReady,ee=w(_,ht);le(i.TEXTURE_CUBE_MAP,_);let Ut;if(_.isDepthTexture){if(At=f(_.format===ci,_.type),Yt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,ht.width,ht.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,ht.width,ht.height,0,xt,yt,null)}else if(gt){It&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,At,ht.width,ht.height);for(let Et=0;Et<6;Et++){Ut=O[Et].mipmaps;for(let ne=0;ne<Ut.length;ne++){let Fe=Ut[ne];_.format!==Fn?xt!==null?It?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne,0,0,Fe.width,Fe.height,xt,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne,At,Fe.width,Fe.height,0,Fe.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne,0,0,Fe.width,Fe.height,xt,yt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne,At,Fe.width,Fe.height,0,xt,yt,Fe.data)}}}else{if(Ut=_.mipmaps,It&&Yt){Ut.length>0&&ee++;let Et=G(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,At,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(vt){It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,O[Et].width,O[Et].height,xt,yt,O[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,O[Et].width,O[Et].height,0,xt,yt,O[Et].data);for(let ne=0;ne<Ut.length;ne++){let Qe=Ut[ne].image[Et].image;It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne+1,0,0,Qe.width,Qe.height,xt,yt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne+1,At,Qe.width,Qe.height,0,xt,yt,Qe.data)}}else{It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,xt,yt,O[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,At,xt,yt,O[Et]);for(let ne=0;ne<Ut.length;ne++){let Fe=Ut[ne];It?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne+1,0,0,xt,yt,Fe.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ne+1,At,xt,yt,Fe.image[Et])}}}R(_)&&_.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),at.__version=H.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function ce(y,_,P,j,H,at){let ct=r.convert(P.format,P.colorSpace),it=r.convert(P.type),nt=A(P.internalFormat,ct,it,P.normalized,P.colorSpace),gt=n.get(_),vt=n.get(P);if(vt.__renderTarget=_,!gt.__hasExternalTextures){let O=Math.max(1,_.width>>at),ht=Math.max(1,_.height>>at);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?e.texImage3D(H,at,nt,O,ht,_.depth,0,ct,it,null):e.texImage2D(H,at,nt,O,ht,0,ct,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),B(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,H,vt.__webglTexture,0,z(_)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,H,vt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(y,_,P){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){let j=_.depthTexture,H=j&&j.isDepthTexture?j.type:null,at=f(_.stencilBuffer,H),ct=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;B(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z(_),at,_.width,_.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,z(_),at,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,at,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,y)}else{let j=_.textures;for(let H=0;H<j.length;H++){let at=j[H],ct=r.convert(at.format,at.colorSpace),it=r.convert(at.type),nt=A(at.internalFormat,ct,it,at.normalized,at.colorSpace);B(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z(_),nt,_.width,_.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,z(_),nt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,nt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(y,_,P){let j=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(_.depthTexture);H.__renderTarget=_;let at=j?_.depthTexture.image[0]:_.depthTexture.image;(!H.__webglTexture||at.width!==_.width||at.height!==_.height)&&(at.width=_.width,at.height=_.height,_.depthTexture.needsUpdate=!0),j?bt(_.depthTexture,0):Rt(_.depthTexture,0);let ct=H.__webglTexture,it=z(_),nt=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,gt=_.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ii)B(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,nt,ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,nt,ct,0);else if(_.depthTexture.format===ci)B(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,nt,ct,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,nt,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(y){let _=n.get(y),P=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let j=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),j){let H=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,j.removeEventListener("dispose",H)};j.addEventListener("dispose",H),_.__depthDisposeCallback=H}_.__boundDepthTexture=j}if(y.depthTexture&&!_.__autoAllocateDepthBuffer)if(P)for(let j=0;j<6;j++)Te(_.__webglFramebuffer[j],y,j);else y.texture.mipmaps.length>0?Te(_.__webglFramebuffer[0],y,0):Te(_.__webglFramebuffer,y,0);else if(P){_.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[j]),_.__webglDepthbuffer[j]===void 0)_.__webglDepthbuffer[j]=i.createRenderbuffer(),Ee(_.__webglDepthbuffer[j],y,!1);else{let H=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=_.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,at)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ee(_.__webglDepthbuffer,y,!1);else{let H=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(y,_,P){let j=n.get(y);_!==void 0&&ce(j.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&ke(y)}function Xe(y){let _=y.texture,P=n.get(y),j=n.get(_);y.addEventListener("dispose",Y),U(y);let H=y.textures,at=y.isWebGLCubeRenderTarget===!0,ct=H.length>1;if(ct||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=_.version,a.memory.textures++),at){P.__webglFramebuffer=[];for(let it=0;it<6;it++)if(_.mipmaps.length>0){P.__webglFramebuffer[it]=[];for(let nt=0;nt<_.mipmaps.length;nt++)P.__webglFramebuffer[it][nt]=i.createFramebuffer()}else P.__webglFramebuffer[it]=i.createFramebuffer()}else{if(_.mipmaps.length>0){P.__webglFramebuffer=[];for(let it=0;it<_.mipmaps.length;it++)P.__webglFramebuffer[it]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(ct)for(let it=0,nt=H.length;it<nt;it++){let gt=n.get(H[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&B(y)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let it=0;it<H.length;it++){let nt=H[it];P.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[it]);let gt=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),O=A(nt.internalFormat,gt,vt,nt.normalized,nt.colorSpace,y.isXRRenderTarget===!0),ht=z(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,O,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,P.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(P.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),le(i.TEXTURE_CUBE_MAP,_);for(let it=0;it<6;it++)if(_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)ce(P.__webglFramebuffer[it][nt],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else ce(P.__webglFramebuffer[it],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);R(_)?E(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let it=0,nt=H.length;it<nt;it++){let gt=H[it],vt=n.get(gt),O=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(O=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,vt.__webglTexture),le(O,gt),ce(P.__webglFramebuffer,y,gt,i.COLOR_ATTACHMENT0+it,O,0),R(gt)&&E(O)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(it=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,j.__webglTexture),le(it,_),_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)ce(P.__webglFramebuffer[nt],y,_,i.COLOR_ATTACHMENT0,it,nt);else ce(P.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,it,0);R(_)?E(it):_.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&ke(y)}function M(y){let _=y.textures;for(let P=0,j=_.length;P<j;P++){let H=_[P];if(R(H)&&H.mipmapsAutoUpdate===!0){let at=I(y),ct=n.get(H).__webglTexture;e.bindTexture(at,ct),E(at),e.unbindTexture()}}}let F=[];function N(y){if(y.samples>0){if(B(y)===!1){let _=y.textures,P=y.width,j=y.height,H=i.COLOR_BUFFER_BIT,at=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(y),it=_.length>1;if(it)for(let gt=0;gt<_.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let gt=0;gt<_.length;gt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[gt]);let vt=n.get(_[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,P,j,0,0,P,j,H,i.NEAREST),l===!0&&(F.length=0,F.push(i.COLOR_ATTACHMENT0+gt),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&F.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<_.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[gt]);let vt=n.get(_[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function z(y){return Math.min(s.maxSamples,y.samples)}function B(y){let _=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function q(y){let _=a.render.frame;d.get(y)!==_&&(d.set(y,_),y.update())}function $(y,_){let P=y.colorSpace,j=y.format,H=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==mr&&P!==Ti&&(fe.getTransfer(P)===we?(j!==Fn||H!==dn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",P)),_}function G(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=dt,this.getTextureUnits=Ct,this.setTextureUnits=Mt,this.setTexture2D=Rt,this.setTexture2DArray=Ft,this.setTexture3D=Ot,this.setTextureCube=bt,this.rebindTextures=He,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=M,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=B,this.dispose=Z}function I0(i,t){function e(n,s=Ti){let r,a=fe.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hc)return i.BYTE;if(n===uc)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===pc)return i.ALPHA;if(n===mc)return i.RGB;if(n===Fn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===go)return i.RED;if(n===xo)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===_o)return i.RG_INTEGER;if(n===vo)return i.RGBA_INTEGER;if(n===Ur||n===Or||n===Br||n===zr)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===wo||n===Ao||n===Eo||n===Co||n===kr||n===Ro)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===wo)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Po||n===Lo||n===Do||n===Fo||n===No||n===Uo||n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Vo||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===$o||n===Gr||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var P0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:P0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,v=null,h=null,x=null,u=null,S=typeof XRWebGLBinding<"u",g=new zc,m={},p=e.getContextAttributes(),R=null,E=null,I=[],A=[],f=new Vt,w=null,U=null,D=new cn;D.viewport=new Le;let W=new cn;W.viewport=new Le;let Y=[D,W],k=new lo,K=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let Rt=I[ft];return Rt===void 0&&(Rt=new Ls,I[ft]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(ft){let Rt=I[ft];return Rt===void 0&&(Rt=new Ls,I[ft]=Rt),Rt.getGripSpace()},this.getHand=function(ft){let Rt=I[ft];return Rt===void 0&&(Rt=new Ls,I[ft]=Rt),Rt.getHandSpace()};function ot(ft){let Rt=A.indexOf(ft.inputSource);if(Rt===-1)return;let Ft=I[Rt];Ft!==void 0&&(Ft.update(ft.inputSource,ft.frame,c||a),Ft.dispatchEvent({type:ft.type,data:ft.inputSource}))}function rt(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",ut);for(let ft=0;ft<I.length;ft++){let Rt=A[ft];Rt!==null&&(A[ft]=null,I[ft].disconnect(Rt))}K=null,Z=null,g.reset();for(let ft in m)delete m[ft];if(t.setRenderTarget(R),x=null,h=null,v=null,s=null,E=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(f.width,f.height,!1),U!==null){let ft=U.camera;ft.fov=U.fov,ft.zoom=U.zoom,ft.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){o=ft,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ft){c=ft},this.getBaseLayer=function(){return h!==null?h:x},this.getBinding=function(){return v===null&&S&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",ut),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(f),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,Ot=null,bt=null;p.depth&&(bt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=p.stencil?ci:ii,Ot=p.stencil?Qi:Zn);let Pt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};v=this.getBinding(),h=v.createProjectionLayer(Pt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new xn(h.textureWidth,h.textureHeight,{format:Fn,type:dn,depthTexture:new $n(h.textureWidth,h.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ft={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new xn(x.framebufferWidth,x.framebufferHeight,{format:Fn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ut(ft){for(let Rt=0;Rt<ft.removed.length;Rt++){let Ft=ft.removed[Rt],Ot=A.indexOf(Ft);Ot>=0&&(A[Ot]=null,I[Ot].disconnect(Ft))}for(let Rt=0;Rt<ft.added.length;Rt++){let Ft=ft.added[Rt],Ot=A.indexOf(Ft);if(Ot===-1){for(let Pt=0;Pt<I.length;Pt++)if(Pt>=A.length){A.push(Ft),Ot=Pt;break}else if(A[Pt]===null){A[Pt]=Ft,Ot=Pt;break}if(Ot===-1)break}let bt=I[Ot];bt&&bt.connect(Ft)}}function lt(ft,Rt){Rt===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(Rt.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let Rt=ft.near,Ft=ft.far;g.texture!==null&&(g.depthNear>0&&(Rt=g.depthNear),g.depthFar>0&&(Ft=g.depthFar)),k.near=W.near=D.near=Rt,k.far=W.far=D.far=Ft,(K!==k.near||Z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),K=k.near,Z=k.far),k.layers.mask=ft.layers.mask|6,D.layers.mask=k.layers.mask&-5,W.layers.mask=k.layers.mask&-3;let Ot=ft.parent,bt=k.cameras;lt(k,Ot);for(let Pt=0;Pt<bt.length;Pt++)lt(bt[Pt],Ot);k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&ft.isPerspectiveCamera&&(U={camera:ft,fov:ft.fov,zoom:ft.zoom}),dt(ft,k,Ot)};function dt(ft,Rt,Ft){Ft===null?ft.matrix.copy(Rt.matrixWorld):(ft.matrix.copy(Ft.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(Rt.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(Rt.projectionMatrix),ft.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=Ha*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&x===null))return l},this.setFoveation=function(ft){l=ft,h!==null&&(h.fixedFoveation=ft),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ft)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(ft){return m[ft]};let Ct=null;function Mt(ft,Rt){if(d=Rt.getViewerPose(c||a),u=Rt,d!==null){let Ft=d.views;x!==null&&(t.setRenderTargetFramebuffer(E,x.framebuffer),t.setRenderTarget(E));let Ot=!1;Ft.length!==k.cameras.length&&(k.cameras.length=0,Ot=!0);for(let Nt=0;Nt<Ft.length;Nt++){let le=Ft[Nt],ue=null;if(x!==null)ue=x.getViewport(le);else{let Pe=v.getViewSubImage(h,le);ue=Pe.viewport,Nt===0&&(t.setRenderTargetTextures(E,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(E))}let ie=Y[Nt];ie===void 0&&(ie=new cn,ie.layers.enable(Nt),ie.viewport=new Le,Y[Nt]=ie),ie.matrix.fromArray(le.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(le.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ue.x,ue.y,ue.width,ue.height),Nt===0&&(k.matrix.copy(ie.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ot===!0&&k.cameras.push(ie)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){v=n.getBinding();let Nt=v.getDepthInformation(Ft[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,s.renderState)}if(bt&&bt.includes("camera-access")&&S){t.state.unbindTexture(),v=n.getBinding();for(let Nt=0;Nt<Ft.length;Nt++){let le=Ft[Nt].camera;if(le){let ue=m[le];ue||(ue=new Tr,m[le]=ue);let ie=v.getCameraImage(le);ue.sourceTexture=ie}}}}for(let Ft=0;Ft<I.length;Ft++){let Ot=A[Ft],bt=I[Ft];Ot!==null&&bt!==void 0&&bt.update(Ot,Rt,c||a)}Ct&&Ct(ft,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),u=null}let Gt=new Gu;Gt.setAnimationLoop(Mt),this.setAnimationLoop=function(ft){Ct=ft},this.dispose=function(){}}},D0=new ae,Ku=new te;Ku.set(-1,0,0,0,1,0,0,0,1);function F0(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Mc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,p,R,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),v(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&x(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,p,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===vn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===vn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let p=t.get(m),R=p.envMap,E=p.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ku),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,p,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*p,g.scale.value=R*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function v(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function x(g,m,p){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=p.texture,g.transmissionSamplerSize.value.set(p.width,p.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let p=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(p.matrixWorld),g.nearDistance.value=p.shadow.camera.near,g.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N0(i,t,e,n){let s={},r={};function a(p,R){let E=R.program;n.uniformBlockBinding(p,E,s[p.id])}function o(p,R){let E=s[p.id];E===void 0&&(u(p),E=l(p),s[p.id]=E,p.addEventListener("dispose",g));let I=R.program;n.updateUBOMapping(p,I);let A=t.render.frame;r[p.id]!==A&&(c(p),r[p.id]=A)}function l(p){let R=i.createBuffer(),E=p.__size,I=p.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,I),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(p){let R=s[p.id],E=p.uniforms,I=p.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let A=0,f=E.length;A<f;A++){let w=E[A];if(Array.isArray(w))for(let U=0,D=w.length;U<D;U++)d(w[U],A,U,I);else d(w,A,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(p,R,E,I){if(h(p,R,E,I)===!0){let A=p.__offset,f=p.value;if(Array.isArray(f)){let w=0;for(let U=0;U<f.length;U++){let D=f[U],W=S(D,!0);v(D,p.__data,w),w+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else v(f,p.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,p.__data)}}function v(p,R,E){typeof p=="number"||typeof p=="boolean"?R[E]=p:p.isMatrix3?(R[E]=p.elements[0],R[E+1]=p.elements[1],R[E+2]=p.elements[2],R[E+3]=0,R[E+4]=p.elements[3],R[E+5]=p.elements[4],R[E+6]=p.elements[5],R[E+7]=0,R[E+8]=p.elements[6],R[E+9]=p.elements[7],R[E+10]=p.elements[8],R[E+11]=0):ArrayBuffer.isView(p)?R.set(p.subarray(0,R.length-E),E):p.toArray(R,E)}function h(p,R,E,I){let A=p.value,f=R+"_"+E;if(Array.isArray(A)){I[f]===void 0&&(I[f]=[]);let w=I[f],U=!1;for(let D=0;D<A.length;D++)x(A[D],w,D)===!0&&(U=!0);return U}return x(A,I,f)}function x(p,R,E){if(R[E]===void 0)return typeof p=="number"||typeof p=="boolean"?R[E]=p:ArrayBuffer.isView(p)?R[E]=p.slice():R[E]=p.clone(),!0;{let I=R[E];if(typeof p=="number"||typeof p=="boolean"){if(I!==p)return R[E]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(I.equals(p)===!1)return I.copy(p),!0}}return!1}function u(p){let R=p.uniforms,E=0,I=16;for(let f=0,w=R.length;f<w;f++){let U=Array.isArray(R[f])?R[f]:[R[f]];for(let D=0,W=U.length;D<W;D++){let Y=U[D],k=Array.isArray(Y.value)?Y.value:[Y.value],K=Array.isArray(R[f])||Array.isArray(Y.value),Z=E;for(let rt=0,ut=k.length;rt<ut;rt++){let lt=k[rt],dt=S(lt,K),Ct=E%I,Mt=Ct%dt.boundary,Gt=Ct+Mt;E+=Mt,Gt!==0&&I-Gt<dt.storage&&(E+=I-Gt),rt===0&&(Z=E),E+=dt.storage}let ot=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ot((E-Z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Z}}let A=E%I;return A>0&&(E+=I-A),p.__size=E,p.__cache={},this}function S(p,R){let E={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(E.boundary=4,E.storage=4):p.isVector2?(E.boundary=8,E.storage=8):p.isVector3||p.isColor?(E.boundary=16,E.storage=12):p.isVector4?(E.boundary=16,E.storage=16):p.isMatrix3?(E.boundary=16,E.storage=48):p.isMatrix4?(E.boundary=16,E.storage=64):p.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(E.boundary=16,E.storage=p.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",p),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(p){let R=p.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let p in s)i.deleteBuffer(s[p]);s={},r={}}return{bind:a,update:o,dispose:m}}var U0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function O0(){return hi===null&&(hi=new Mr(U0,16,16,Oi,Dn),hi.name="DFG_LUT",hi.minFilter=Ke,hi.magFilter=Ke,hi.wrapS=ei,hi.wrapT=ei,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var il=class{constructor(t={}){let{canvas:e=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:h=!1,outputBufferType:x=dn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let S=x,g=new Set([vo,_o,xo]),m=new Set([dn,Zn,Xs,Qi,po,mo]),p=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,A=null,f=[],w=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,W=!1,Y=null,k=null,K=null,Z=null;this._outputColorSpace=en;let ot=0,rt=0,ut=null,lt=-1,dt=null,Ct=new Le,Mt=new Le,Gt=null,ft=new Bt(0),Rt=0,Ft=e.width,Ot=e.height,bt=1,Pt=null,oe=null,Nt=new Le(0,0,Ft,Ot),le=new Le(0,0,Ft,Ot),ue=!1,ie=new Pi,Pe=new Ya,Se=!1,de=!1,ce=new ae,Ee=new X,Te=new Le,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Xe(){return ut===null?bt:1}let M=n;function F(T,V){return e.getContext(T,V)}let N,z,B,q,$,G,y,_,P,j,H,at,ct,it,nt,gt,vt,O,ht,xt,yt,At,It;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Et,!1),M===null){let V="webgl2";if(M=F(V,T),M===null)throw F(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(T){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),$t("WebGLRenderer: "+T.message),T}function Yt(){N=new $m(M),N.init(),yt=new I0(M,N),z=new Om(M,N,t,yt),B=new C0(M,N),z.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),k=M.createFramebuffer(),K=M.createFramebuffer(),Z=M.createFramebuffer(),q=new Km(M),$=new p0,G=new R0(M,N,B,$,z,yt,q),y=new Ym(D),_=new Zd(M),At=new Nm(M,_),P=new Zm(M,_,q,At),j=new Qm(M,P,_,At,q),O=new jm(M,z,G),nt=new Bm($),H=new f0(D,y,N,z,At,nt),at=new F0(D,$),ct=new g0,it=new S0(N),vt=new Fm(D,y,B,j,u,l),gt=new E0(D,j,z),It=new N0(M,q,z,B),ht=new Um(M,N,q),xt=new Jm(M,N,q),q.programs=H.programs,D.capabilities=z,D.extensions=N,D.properties=$,D.renderLists=ct,D.shadowMap=gt,D.state=B,D.info=q}S!==dn&&(U=new eg(S,e.width,e.height,o,s,r));let _t=new kc(D,M);this.xr=_t,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let T=N.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=N.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(T){T===void 0||T===bt||(bt=T,this.setSize(Ft,Ot,!1))},this.getSize=function(T){return T.set(Ft,Ot)},this.setSize=function(T,V,J=!0){if(_t.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ft=T,Ot=V,e.width=Math.floor(T*bt),e.height=Math.floor(V*bt),J===!0&&(e.style.width=T+"px",e.style.height=V+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(Ft*bt,Ot*bt).floor()},this.setDrawingBufferSize=function(T,V,J){Ft=T,Ot=V,bt=J,e.width=Math.floor(T*J),e.height=Math.floor(V*J),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(S===dn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Ct)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,V,J,Q){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,V,J,Q),B.viewport(Ct.copy(Nt).multiplyScalar(Xe()).round())},this.getScissor=function(T){return T.copy(le)},this.setScissor=function(T,V,J,Q){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,V,J,Q),B.scissor(Mt.copy(le).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){B.setScissorTest(ue=T)},this.setOpaqueSort=function(T){Pt=T},this.setTransparentSort=function(T){oe=T},this.getClearColor=function(T){return T.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,J=!0){let Q=0;if(T){let st=!1;if(ut!==null){let St=ut.texture.format;st=g.has(St)}if(st){let St=ut.texture.type,zt=m.has(St),Tt=vt.getClearColor(),Lt=vt.getClearAlpha(),qt=Tt.r,Zt=Tt.g,he=Tt.b;zt?(p[0]=qt,p[1]=Zt,p[2]=he,p[3]=Lt,M.clearBufferuiv(M.COLOR,0,p)):(R[0]=qt,R[1]=Zt,R[2]=he,R[3]=Lt,M.clearBufferiv(M.COLOR,0,R))}else Q|=M.COLOR_BUFFER_BIT}V&&(Q|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Q|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&M.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),Y=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),U!==null&&U.dispose(),vt.dispose(),ct.dispose(),it.dispose(),G.dispose(),$.dispose(),y.dispose(),j.dispose(),P.dispose(),At.dispose(),It.dispose(),H.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ks),_t.removeEventListener("sessionend",js),Un.stop()};function ee(T){T.preventDefault(),xr("WebGLRenderer: Context Lost."),W=!0}function Ut(){xr("WebGLRenderer: Context Restored."),W=!1;let T=q.autoReset,V=gt.enabled,J=gt.autoUpdate,Q=gt.needsUpdate,st=gt.type;Yt(),q.autoReset=T,gt.enabled=V,gt.autoUpdate=J,gt.needsUpdate=Q,gt.type=st}function Et(T){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let V=T.target;V.removeEventListener("dispose",ne),Fe(V)}function Fe(T){Qe(T),$.remove(T)}function Qe(T){let V=$.get(T).programs;V!==void 0&&(V.forEach(function(J){H.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&H.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,J,Q,st,St){V===null&&(V=ke);let zt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Tt=fi(T,V,J,Q,st);B.setMaterial(Q,zt);let Lt=J.index,qt=1;if(Q.wireframe===!0){if(Lt=P.getWireframeAttribute(J),Lt===void 0)return;qt=2}let Zt=J.drawRange,he=J.attributes.position,kt=Zt.start*qt,re=(Zt.start+Zt.count)*qt;St!==null&&(kt=Math.max(kt,St.start*qt),re=Math.min(re,(St.start+St.count)*qt)),Lt!==null?(kt=Math.max(kt,0),re=Math.min(re,Lt.count)):he!=null&&(kt=Math.max(kt,0),re=Math.min(re,he.count));let Ue=re-kt;if(Ue<0||Ue===1/0)return;At.setup(st,Q,Tt,J,Lt);let xe,_e=ht;if(Lt!==null&&(xe=_.get(Lt),_e=xt,_e.setIndex(xe)),st.isMesh)Q.wireframe===!0?(B.setLineWidth(Q.wireframeLinewidth*Xe()),_e.setMode(M.LINES)):_e.setMode(M.TRIANGLES);else if(st.isLine){let b=Q.linewidth;b===void 0&&(b=1),B.setLineWidth(b*Xe()),st.isLineSegments?_e.setMode(M.LINES):st.isLineLoop?_e.setMode(M.LINE_LOOP):_e.setMode(M.LINE_STRIP)}else st.isPoints?_e.setMode(M.POINTS):st.isSprite&&_e.setMode(M.TRIANGLES);if(st.isBatchedMesh)if(N.get("WEBGL_multi_draw"))_e.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let b=st._multiDrawStarts,C=st._multiDrawCounts,tt=st._multiDrawCount,et=Lt?_.get(Lt).bytesPerElement:1,wt=$.get(Q).currentProgram.getUniforms();for(let mt=0;mt<tt;mt++)wt.setValue(M,"_gl_DrawID",mt),_e.render(b[mt]/et,C[mt])}else if(st.isInstancedMesh)_e.renderInstances(kt,Ue,st.count);else if(J.isInstancedBufferGeometry){let b=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,C=Math.min(J.instanceCount,b);_e.renderInstances(kt,Ue,C)}else _e.render(kt,Ue)};function Bi(T,V,J,Q){Y!==null&&T.isNodeMaterial&&Y.setObject(Q,T),Se===!0&&nt.setState(T,J,!1),T.transparent===!0&&T.side===Gn&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,ki(T,V,Q),T.side=Ni,T.needsUpdate=!0,ki(T,V,Q),T.side=Gn):ki(T,V,Q)}this.compile=function(T,V,J=null){J===null&&(J=T),Y!==null&&Y.renderStart(T,V,J),A=it.get(J),A.init(V),w.push(A),J.traverseVisible(function(st){st.isLight&&st.layers.test(V.layers)&&(A.pushLight(st),st.castShadow&&A.pushShadow(st))}),T!==J&&T.traverseVisible(function(st){st.isLight&&st.layers.test(V.layers)&&(A.pushLight(st),st.castShadow&&A.pushShadow(st))}),A.setupLights(),Y!==null&&Y.updateLights(A.state.lightsArray),de=this.localClippingEnabled,Se=nt.init(this.clippingPlanes,de),Se===!0&&nt.setGlobalState(this.clippingPlanes,V),Y!==null&&gt.render(A.state.shadowsArray,J,V);let Q=new Set;return T.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let St=st.material;if(St)if(Array.isArray(St))for(let zt=0;zt<St.length;zt++){let Tt=St[zt];Bi(Tt,J,V,st),Q.add(Tt)}else Bi(St,J,V,st),Q.add(St)}),A=w.pop(),Y!==null&&Y.renderEnd(),Q},this.compileAsync=function(T,V,J=null){let Q=this.compile(T,V,J);return new Promise(st=>{function St(){if(Q.forEach(function(zt){let Lt=$.get(zt).currentProgram;(Lt===void 0||Lt.isReady())&&Q.delete(zt)}),Q.size===0){st(T);return}setTimeout(St,10)}N.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let di=null;function Qr(T){di&&di(T)}function Ks(){Un.stop()}function js(){Un.start()}let Un=new Gu;Un.setAnimationLoop(Qr),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(T){di=T,_t.setAnimationLoop(T),T===null?Un.stop():Un.start()},_t.addEventListener("sessionstart",Ks),_t.addEventListener("sessionend",js),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Y!==null&&Y.renderStart(T,V);let J=_t.enabled===!0&&_t.isPresenting===!0,Q=U!==null&&(ut===null||J)&&U.begin(D,ut);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(V),V=_t.getCamera()),T.isScene===!0&&T.onBeforeRender(D,T,V,ut),A=it.get(T,w.length),A.init(V),A.state.textureUnits=G.getTextureUnits(),w.push(A),ce.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Pe.setFromArrayCamera(V):ie.setFromProjectionMatrix(ce,Bn,V.reversedDepth),de=this.localClippingEnabled,Se=nt.init(this.clippingPlanes,de),I=ct.get(T,f.length),I.init(),f.push(I),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let zt=D.xr.getDepthSensingMesh();zt!==null&&bn(zt,V,-1/0,D.sortObjects)}bn(T,V,0,D.sortObjects),I.finish(),Y!==null&&Y.updateLights(A.state.lightsArray),D.sortObjects===!0&&I.sort(Pt,oe),He=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,He&&vt.addToRenderList(I,T),this.info.autoReset===!0&&this.info.reset(),Se===!0&&nt.beginShadows();let st=A.state.shadowsArray;if(gt.render(st,T,V),Se===!0&&nt.endShadows(),(Q&&U.hasRenderPass())===!1){let zt=I.opaque,Tt=I.transmissive;if(A.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(Tt.length>0)for(let qt=0,Zt=Lt.length;qt<Zt;qt++){let he=Lt[qt];Qs(zt,Tt,T,he)}He&&vt.render(T);for(let qt=0,Zt=Lt.length;qt<Zt;qt++){let he=Lt[qt];An(I,T,he,he.viewport)}}else Tt.length>0&&Qs(zt,Tt,T,V),He&&vt.render(T),An(I,T,V)}ut!==null&&rt===0&&(G.updateMultisampleRenderTarget(ut),G.updateRenderTargetMipmap(ut)),Q&&U.end(D),T.isScene===!0&&T.onAfterRender(D,T,V),At.resetDefaultState(),lt=-1,dt=null,w.pop(),w.length>0?(A=w[w.length-1],G.setTextureUnits(A.state.textureUnits),Se===!0&&nt.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,f.pop(),f.length>0?I=f[f.length-1]:I=null,Y!==null&&Y.renderEnd()};function bn(T,V,J,Q){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let zt=V.isArrayCamera?Pe:ie;if(!T.frustumCulled||T.intersectsFrustum(zt)){Q&&Te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ce);let Tt=j.update(T),Lt=T.material;Lt.visible&&I.push(T,Tt,Lt,J,Te.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let zt=V.isArrayCamera?Pe:ie;if(!T.frustumCulled||T.intersectsFrustum(zt)){let Tt=j.update(T),Lt=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Te.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Te.copy(Tt.boundingSphere.center)),Te.applyMatrix4(T.matrixWorld).applyMatrix4(ce)),Array.isArray(Lt)){let qt=Tt.groups;for(let Zt=0,he=qt.length;Zt<he;Zt++){let kt=qt[Zt],re=Lt[kt.materialIndex];re&&re.visible&&I.push(T,Tt,re,J,Te.z,kt,V)}}else Lt.visible&&I.push(T,Tt,Lt,J,Te.z,null,V)}}}let St=T.children;for(let zt=0,Tt=St.length;zt<Tt;zt++)bn(St[zt],V,J,Q)}function An(T,V,J,Q){let{opaque:st,transmissive:St,transparent:zt}=T;A.setupLightsView(J),Se===!0&&nt.setGlobalState(D.clippingPlanes,J),Q&&B.viewport(Ct.copy(Q)),st.length>0&&Ai(st,V,J),St.length>0&&Ai(St,V,J),zt.length>0&&Ai(zt,V,J),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Qs(T,V,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Q.id]===void 0){let kt=N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Q.id]=new xn(1,1,{generateMipmaps:!0,type:kt?Dn:dn,minFilter:bi,samples:Math.max(4,z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let St=A.state.transmissionRenderTarget[Q.id],zt=Q.viewport||Ct;St.setSize(zt.z*D.transmissionResolutionScale,zt.w*D.transmissionResolutionScale);let Tt=D.getRenderTarget(),Lt=D.getActiveCubeFace(),qt=D.getActiveMipmapLevel();D.setRenderTarget(St),D.getClearColor(ft),Rt=D.getClearAlpha(),Rt<1&&D.setClearColor(16777215,.5),D.clear(),He&&vt.render(J);let Zt=D.toneMapping;D.toneMapping=Vn;let he=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),A.setupLightsView(Q),Se===!0&&nt.setGlobalState(D.clippingPlanes,Q),Ai(T,J,Q),G.updateMultisampleRenderTarget(St),G.updateRenderTargetMipmap(St),N.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let re=0,Ue=V.length;re<Ue;re++){let xe=V[re],{object:_e,geometry:b,material:C,group:tt}=xe;if(C.side===Gn&&_e.layers.test(Q.layers)){let et=C.side;C.side=vn,C.needsUpdate=!0,zi(_e,J,Q,b,C,tt),C.side=et,C.needsUpdate=!0,kt=!0}}kt===!0&&(G.updateMultisampleRenderTarget(St),G.updateRenderTargetMipmap(St))}D.setRenderTarget(Tt,Lt,qt),D.setClearColor(ft,Rt),he!==void 0&&(Q.viewport=he),D.toneMapping=Zt}function Ai(T,V,J){let Q=V.isScene===!0?V.overrideMaterial:null;for(let st=0,St=T.length;st<St;st++){let zt=T[st],{object:Tt,geometry:Lt,group:qt}=zt,Zt=zt.material;Zt.allowOverride===!0&&Q!==null&&(Zt=Q),Tt.layers.test(J.layers)&&zi(Tt,V,J,Lt,Zt,qt)}}function zi(T,V,J,Q,st,St){Y!==null&&st.isNodeMaterial&&Y.setObject(T,st),T.onBeforeRender(D,V,J,Q,st,St),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),st.onBeforeRender(D,V,J,Q,T,St),st.transparent===!0&&st.side===Gn&&st.forceSinglePass===!1?(st.side=vn,st.needsUpdate=!0,D.renderBufferDirect(J,V,Q,st,T,St),st.side=Ni,st.needsUpdate=!0,D.renderBufferDirect(J,V,Q,st,T,St),st.side=Gn):D.renderBufferDirect(J,V,Q,st,T,St),T.onAfterRender(D,V,J,Q,st,St)}function is(T){let V=0;for(let J of T)J.texture!==null&&V++;return V}function ki(T,V,J){V.isScene!==!0&&(V=ke);let Q=$.get(T),st=A.state.lights,St=A.state.shadowsArray,zt=st.state.version,Tt=H.getParameters(T,st.state,St,V,J,A.state.lightProbeGridArray),Lt=H.getProgramCacheKey(Tt),qt=Q.programs;Q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let Zt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Q.envMap=y.get(T.envMap||Q.environment,Zt),Q.envMapRotation=Q.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,qt===void 0&&(T.addEventListener("dispose",ne),qt=new Map,Q.programs=qt,Q.programVariants=new Map);let he=qt.get(Lt);if(he!==void 0){if(Q.currentProgram===he&&Q.lightsStateVersion===zt)return jn(T,Tt),he}else Tt.uniforms=H.getUniforms(T),Y!==null&&T.isNodeMaterial&&Y.build(T,J,Tt),T.onBeforeCompile(Tt,D),he=H.acquireProgram(Tt,Lt),qt.set(Lt,he),Q.uniforms=Tt.uniforms;let kt=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=nt.uniform),jn(T,Tt),Q.needsLights=ea(T),Q.lightsStateVersion=zt,Q.needsLights&&(kt.ambientLightColor.value=st.state.ambient,kt.sunLights.value=st.state.sun,kt.sunLightShadows.value=st.state.sunShadow,kt.directionalLights.value=st.state.directional,kt.directionalLightShadows.value=st.state.directionalShadow,kt.spotLights.value=st.state.spot,kt.spotLightShadows.value=st.state.spotShadow,kt.rectAreaLights.value=st.state.rectArea,kt.ltc_1.value=st.state.rectAreaLTC1,kt.ltc_2.value=st.state.rectAreaLTC2,kt.pointLights.value=st.state.point,kt.pointLightShadows.value=st.state.pointShadow,kt.hemisphereLights.value=st.state.hemi,kt.sunShadowMatrix.value=st.state.sunShadowMatrix,kt.sunShadowCascade.value=st.state.sunShadowCascade,kt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,kt.spotLightMatrix.value=st.state.spotLightMatrix,kt.spotLightMap.value=st.state.spotLightMap,kt.pointShadowMatrix.value=st.state.pointShadowMatrix),Q.numLightProbeGrids=is(A.state.lightProbeGridArray),Q.currentProgram=he,Q.uniformsList=null,he}function ta(T,V,J,Q,st){let St=$.get(T),zt=St.currentProgram.id+","+Q+","+st,Tt=St.programVariants.get(zt);return Tt===void 0?(Tt=ki(T,V,J),St.programVariants.set(zt,Tt)):(St.currentProgram=Tt,St.uniformsList=null,St.outputColorSpace=Q,St.toneMapping=st),Tt}function tr(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=qs.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function jn(T,V){let J=$.get(T);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function fi(T,V,J,Q,st){V.isScene!==!0&&(V=ke),G.resetTextureUnits();let St=V.fog,zt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Tt=ut===null?D.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:fe.workingColorSpace,Lt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,qt=y.get(Q.envMap||zt,Lt),Zt=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,he=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!J.morphAttributes.position,re=!!J.morphAttributes.normal,Ue=!!J.morphAttributes.color,xe=Vn;Q.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(xe=D.toneMapping);let _e=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,b=_e!==void 0?_e.length:0,C=$.get(Q),tt=A.state.lights;if(Se===!0&&(de===!0||T!==dt)){let ye=T===dt&&Q.id===lt;nt.setState(Q,T,ye)}let et=!1,wt=!1;Q.version===C.__version?C.needsLights&&C.lightsStateVersion!==tt.state.version||st.isBatchedMesh&&C.batching===!1||!st.isBatchedMesh&&C.batching===!0||st.isBatchedMesh&&C.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&C.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&C.instancing===!1||!st.isInstancedMesh&&C.instancing===!0||st.isSkinnedMesh&&C.skinning===!1||!st.isSkinnedMesh&&C.skinning===!0||st.isInstancedMesh&&C.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&C.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&C.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&C.instancingMorph===!1&&st.morphTexture!==null||C.envMap!==qt||Q.fog===!0&&C.fog!==St||C.numClippingPlanes!==void 0&&(C.numClippingPlanes!==nt.numPlanes||C.numIntersection!==nt.numIntersection)||C.vertexAlphas!==Zt||C.vertexTangents!==he||C.morphTargets!==kt||C.morphNormals!==re||C.morphColors!==Ue||C.morphTargetsCount!==b||C.numLightProbeGrids!==is(A.state.lightProbeGridArray)?et=!0:(C.outputColorSpace!==Tt||C.toneMapping!==xe)&&(wt=!0):(et=!0,C.__version=Q.version);let mt=C.currentProgram;(et===!0||wt===!0)&&(mt=wt===!0?ta(Q,V,st,Tt,xe):ki(Q,V,st),Y&&Q.isNodeMaterial&&Y.onUpdateProgram(Q,mt,C));let Jt=!1,Kt=!1,Re=!1,jt=mt.getUniforms(),ve=C.uniforms;if(B.useProgram(mt.program)&&(Jt=!0,Kt=!0,Re=!0),Q.id!==lt&&(lt=Q.id,Kt=!0),Jt||dt!==T){B.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),jt.setValue(M,"projectionMatrix",T.projectionMatrix),jt.setValue(M,"viewMatrix",T.matrixWorldInverse);let Ie=jt.map.cameraPosition;Ie!==void 0&&Ie.setValue(M,Ee.setFromMatrixPosition(T.matrixWorld)),z.logarithmicDepthBuffer&&jt.setValue(M,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&jt.setValue(M,"isOrthographic",T.isOrthographicCamera===!0),dt!==T&&(dt=T,Kt=!0,Re=!0)}if(C.needsLights&&(tt.state.sunShadowMap.length>0&&jt.setValue(M,"sunShadowMap",tt.state.sunShadowMap,G),tt.state.directionalShadowMap.length>0&&jt.setValue(M,"directionalShadowMap",tt.state.directionalShadowMap,G),tt.state.spotShadowMap.length>0&&jt.setValue(M,"spotShadowMap",tt.state.spotShadowMap,G),tt.state.pointShadowMap.length>0&&jt.setValue(M,"pointShadowMap",tt.state.pointShadowMap,G)),st.isSkinnedMesh){jt.setOptional(M,st,"bindMatrix"),jt.setOptional(M,st,"bindMatrixInverse");let ye=st.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),jt.setValue(M,"boneTexture",ye.boneTexture,G))}st.isBatchedMesh&&(jt.setOptional(M,st,"batchingTexture"),jt.setValue(M,"batchingTexture",st._matricesTexture,G),jt.setOptional(M,st,"batchingIdTexture"),jt.setValue(M,"batchingIdTexture",st._indirectTexture,G),jt.setOptional(M,st,"batchingColorTexture"),st._colorsTexture!==null&&jt.setValue(M,"batchingColorTexture",st._colorsTexture,G));let Ce=J.morphAttributes;if((Ce.position!==void 0||Ce.normal!==void 0||Ce.color!==void 0)&&O.update(st,J,mt),(Kt||C.receiveShadow!==st.receiveShadow)&&(C.receiveShadow=st.receiveShadow,jt.setValue(M,"receiveShadow",st.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(ve.envMapIntensity.value=V.environmentIntensity),ve.dfgLUT!==void 0&&(ve.dfgLUT.value=O0()),Kt){if(jt.setValue(M,"toneMappingExposure",D.toneMappingExposure),C.needsLights&&dl(ve,Re),St&&Q.fog===!0&&at.refreshFogUniforms(ve,St),at.refreshMaterialUniforms(ve,Q,bt,Ot,A.state.transmissionRenderTarget[T.id]),C.needsLights&&C.numLightProbeGrids>0){let ye=E,Ie=0;for(let Je of A.state.lightProbeGridArray)Je.texture!==null&&(ye.textures[Ie]=Je.texture,ye.min[Ie]=Je.boundingBox.min,ye.max[Ie]=Je.boundingBox.max,ye.resolution[Ie]=Je.resolution,ye.intensity[Ie]=Je.intensity,Ie++);for(let Je in ye)ye[Je].length=Ie;ve.probesSH.value=ye.textures,ve.probesMin.value=ye.min,ve.probesMax.value=ye.max,ve.probesResolution.value=ye.resolution,ve.probesIntensity.value=ye.intensity}qs.upload(M,tr(C),ve,G)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(qs.upload(M,tr(C),ve,G),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&jt.setValue(M,"center",st.center),jt.setValue(M,"modelViewMatrix",st.modelViewMatrix),jt.setValue(M,"normalMatrix",st.normalMatrix),jt.setValue(M,"modelMatrix",st.matrixWorld),Q.uniformsGroups!==void 0){let ye=Q.uniformsGroups;for(let Ie=0,Je=ye.length;Ie<Je;Ie++){let nr=ye[Ie];It.update(nr,mt),It.bind(nr,mt)}}return mt}function dl(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function ea(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return rt},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(T,V,J){let Q=$.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),$.get(T.texture).__webglTexture=V,$.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let J=$.get(T);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,J=0){ut=T,ot=V,rt=J;let Q=null,st=!1,St=!1;if(T){let Tt=$.get(T);if(Tt.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(M.FRAMEBUFFER,Tt.__webglFramebuffer),Ct.copy(T.viewport),Mt.copy(T.scissor),Gt=T.scissorTest,B.viewport(Ct),B.scissor(Mt),B.setScissorTest(Gt),lt=-1;return}else if(Tt.__webglFramebuffer===void 0)G.setupRenderTarget(T);else if(Tt.__hasExternalTextures)G.rebindTextures(T,$.get(T.texture).__webglTexture,$.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(Tt.__boundDepthTexture!==Zt){if(Zt!==null&&$.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(T)}}let Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(St=!0);let qt=$.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?Q=qt[V][J]:Q=qt[V],st=!0):T.samples>0&&G.useMultisampledRTT(T)===!1?Q=$.get(T).__webglMultisampledFramebuffer:Array.isArray(qt)?Q=qt[J]:Q=qt,Ct.copy(T.viewport),Mt.copy(T.scissor),Gt=T.scissorTest}else Ct.copy(Nt).multiplyScalar(bt).round(),Mt.copy(le).multiplyScalar(bt).round(),Gt=ue;if(J!==0&&(Q=k),B.bindFramebuffer(M.FRAMEBUFFER,Q)&&B.drawBuffers(T,Q),B.viewport(Ct),B.scissor(Mt),B.setScissorTest(Gt),st){let Tt=$.get(T.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+V,Tt.__webglTexture,J)}else if(St){let Tt=V;for(let Lt=0;Lt<T.textures.length;Lt++){let qt=$.get(T.textures[Lt]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Lt,qt.__webglTexture,J,Tt)}}else if(T!==null&&J!==0){let Tt=$.get(T.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Tt.__webglTexture,J)}lt=-1};function er(T){let V=$.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=z.textureFormatReadable(T.format),V.__typeReadable=z.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,J,Q,st,St,zt,Tt=0){if(!(T&&T.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let qt=B.getBoundFramebuffer(M.READ_FRAMEBUFFER);B.bindFramebuffer(M.READ_FRAMEBUFFER,Lt);try{let Zt=T.textures[Tt],he=Zt.format,kt=Zt.type;T.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Tt);let re=er(Zt);if(re.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-Q&&J>=0&&J<=T.height-st&&M.readPixels(V,J,Q,st,yt.convert(he),yt.convert(kt),St)}finally{B.bindFramebuffer(M.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(T,V,J,Q,st,St,zt,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(V>=0&&V<=T.width-Q&&J>=0&&J<=T.height-st){let qt=B.getBoundFramebuffer(M.READ_FRAMEBUFFER);B.bindFramebuffer(M.READ_FRAMEBUFFER,Lt);let Zt=T.textures[Tt],he=Zt.format,kt=Zt.type;T.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Tt);let re=er(Zt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Ue),M.bufferData(M.PIXEL_PACK_BUFFER,St.byteLength,M.STREAM_READ),M.readPixels(V,J,Q,st,yt.convert(he),yt.convert(kt),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(M.READ_FRAMEBUFFER,qt);let xe=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await uu(M,xe,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Ue),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,St),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(Ue),M.deleteSync(xe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,J=0){let Q=Math.pow(2,-J),st=Math.floor(T.image.width*Q),St=Math.floor(T.image.height*Q),zt=V!==null?V.x:0,Tt=V!==null?V.y:0;G.setTexture2D(T,0),B.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,J,0,0,zt,Tt,st,St),B.unbindTexture()},this.copyTextureToTexture=function(T,V,J=null,Q=null,st=0,St=0){let zt,Tt,Lt,qt,Zt,he,kt,re,Ue,xe=T.isCompressedTexture?T.mipmaps[St]:T.image;if(J!==null)zt=J.max.x-J.min.x,Tt=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,qt=J.min.x,Zt=J.min.y,he=J.isBox3?J.min.z:0;else{let jt=Math.pow(2,-st);zt=Math.floor(T.width*jt),Tt=Math.floor(T.height*jt),T.isDataArrayTexture?Lt=xe.depth:T.isData3DTexture?Lt=Math.floor(xe.depth*jt):Lt=1,qt=0,Zt=0,he=0}Q!==null?(kt=Q.x,re=Q.y,Ue=Q.z):(kt=0,re=0,Ue=0);let _e=yt.convert(V.format),b=yt.convert(V.type),C;V.isData3DTexture?(G.setTexture3D(V,0),C=M.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(G.setTexture2DArray(V,0),C=M.TEXTURE_2D_ARRAY):(G.setTexture2D(V,0),C=M.TEXTURE_2D),B.activeTexture(M.TEXTURE0),B.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,V.flipY),B.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),B.pixelStorei(M.UNPACK_ALIGNMENT,V.unpackAlignment);let tt=B.getParameter(M.UNPACK_ROW_LENGTH),et=B.getParameter(M.UNPACK_IMAGE_HEIGHT),wt=B.getParameter(M.UNPACK_SKIP_PIXELS),mt=B.getParameter(M.UNPACK_SKIP_ROWS),Jt=B.getParameter(M.UNPACK_SKIP_IMAGES);B.pixelStorei(M.UNPACK_ROW_LENGTH,xe.width),B.pixelStorei(M.UNPACK_IMAGE_HEIGHT,xe.height),B.pixelStorei(M.UNPACK_SKIP_PIXELS,qt),B.pixelStorei(M.UNPACK_SKIP_ROWS,Zt),B.pixelStorei(M.UNPACK_SKIP_IMAGES,he);let Kt=T.isDataArrayTexture||T.isData3DTexture,Re=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let jt=$.get(T),ve=$.get(V),Ce=$.get(jt.__renderTarget),ye=$.get(ve.__renderTarget);B.bindFramebuffer(M.READ_FRAMEBUFFER,Ce.__webglFramebuffer),B.bindFramebuffer(M.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ie=0;Ie<Lt;Ie++)Kt&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,$.get(T).__webglTexture,st,he+Ie),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,$.get(V).__webglTexture,St,Ue+Ie)),M.blitFramebuffer(qt,Zt,qt+zt,Zt+Tt,kt,re,kt+zt,re+Tt,M.DEPTH_BUFFER_BIT,M.NEAREST);B.bindFramebuffer(M.READ_FRAMEBUFFER,null),B.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(st!==0||T.isRenderTargetTexture||$.has(T)){let jt=$.get(T),ve=$.get(V);B.bindFramebuffer(M.READ_FRAMEBUFFER,K),B.bindFramebuffer(M.DRAW_FRAMEBUFFER,Z);for(let Ce=0;Ce<Lt;Ce++)Kt?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,jt.__webglTexture,st,he+Ce):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,jt.__webglTexture,st),Re?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ve.__webglTexture,St,Ue+Ce):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ve.__webglTexture,St),st!==0?M.blitFramebuffer(qt,Zt,qt+zt,Zt+Tt,kt,re,kt+zt,re+Tt,M.COLOR_BUFFER_BIT,M.NEAREST):Re?M.copyTexSubImage3D(C,St,kt,re,Ue+Ce,qt,Zt,zt,Tt):M.copyTexSubImage2D(C,St,kt,re,qt,Zt,zt,Tt);B.bindFramebuffer(M.READ_FRAMEBUFFER,null),B.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else Re?T.isDataTexture||T.isData3DTexture?M.texSubImage3D(C,St,kt,re,Ue,zt,Tt,Lt,_e,b,xe.data):V.isCompressedArrayTexture?M.compressedTexSubImage3D(C,St,kt,re,Ue,xe.width,xe.height,Lt,_e,xe.data):M.texSubImage3D(C,St,kt,re,Ue,zt,Tt,Lt,_e,b,xe):T.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,St,kt,re,zt,Tt,_e,b,xe.data):T.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,St,kt,re,xe.width,xe.height,_e,xe.data):M.texSubImage2D(M.TEXTURE_2D,St,kt,re,zt,Tt,_e,b,xe);B.pixelStorei(M.UNPACK_ROW_LENGTH,tt),B.pixelStorei(M.UNPACK_IMAGE_HEIGHT,et),B.pixelStorei(M.UNPACK_SKIP_PIXELS,wt),B.pixelStorei(M.UNPACK_SKIP_ROWS,mt),B.pixelStorei(M.UNPACK_SKIP_IMAGES,Jt),St===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&M.generateMipmap(C),B.unbindTexture()},this.initRenderTarget=function(T){$.get(T).__webglFramebuffer===void 0&&G.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?G.setTextureCube(T,0):T.isData3DTexture?G.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?G.setTexture2DArray(T,0):G.setTexture2D(T,0),B.unbindTexture()},this.resetState=function(){ot=0,rt=0,ut=null,B.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function Gc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new In;l.morphTargetsRelative=o;let c=0;for(let d=0;d<i.length;++d){let v=i[d],h=0,x=0;if(e!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in v.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(v.attributes[u]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in v.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(v.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(v.morphAttributes[u]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=v.index.count;else if(v.attributes.position!==void 0)u=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,d),c+=u}}if(e){let d=0,v=[];for(let h=0;h<i.length;++h){let x=i[h].index;for(let u=0;u<x.count;++u)v.push(x.getX(u)+d);d+=i[h].attributes.position.count}l.setIndex(v)}for(let d in r){let v=ju(r[d]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,v)}for(let d in a){let v=a[d][0].length;if(v!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<v;++h){let x=[];for(let S=0;S<a[d].length;++S)x.push(a[d][S][h]);let u=ju(x);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(u)}}}return l}function ju(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let v=d.isInterleavedBufferAttribute?sn:d.gpuType;if(s===-1&&(s=v),s!==v)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let a=new t(r),o=new nn(a,e,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let v=l/e;for(let h=0,x=d.count;h<x;h++)for(let u=0;u<e;u++){let S=d.getComponent(h,u);o.setComponent(h+v,u,S)}}else a.set(d.array,l);l+=d.count*e}return s!==void 0&&(o.gpuType=s),o}var B0=new Float64Array(1),_y=new Int32Array(B0.buffer);var L={ink:"#1D1D1F",paper:"#F6F3EA",plat:"#E7E2D5",b:"#2F5BEA",y:"#FFD21F",r:"#FF4B3A",g:"#19C25F",p:"#FF8DEA",sky:"#7CCBEE"},Zs=[["MORNING",`Prompt first,
coffee second.`,"\u671D\u3044\u3061\u3070\u3093\u306B\u3001\u65B0\u3057\u3044AI\u3092\u3055\u308F\u308B\u3002"],["BUILD",`Tool not found?
Make it.`,"\u898B\u3064\u304B\u3089\u306A\u3044\u9053\u5177\u306F\u3001\u3064\u304F\u3063\u3066\u3057\u307E\u3046\u3002"],["CRAFT",`Human
in the loop.`,"AI\u306E\u51FA\u529B\u306F\u3001\u6700\u5F8C\u306B\u4EBA\u306E\u76EE\u3067\u4ED5\u4E0A\u3052\u308B\u3002"],["OPEN",`Show
the recipe.`,"\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u306F\u3001\u305C\u3093\u3076\u898B\u305B\u308B\u3002"],["AUTOMATE",`Boring first,
to the AI.`,"\u9000\u5C48\u306A\u4F5C\u696D\u304B\u3089\u3001\u5148\u306BAI\u3078\u307E\u304B\u305B\u308B\u3002"],["SPEED",`First draft
in a week.`,"\u521D\u56DE\u30A2\u30C3\u30D7\u306F\u30011\u9031\u9593\u4EE5\u5185\u306B\u3002"],["UPDATE",`Yesterday\u2019s
best is old.`,"\u6628\u65E5\u306E\u6B63\u89E3\u3082\u3001\u4ECA\u65E5\u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3059\u308B\u3002"],["PLAY",`Play is
a feature.`,"\u904A\u3073\u5FC3\u306F\u3001\u4ED5\u69D8\u306E\u3072\u3068\u3064\u3002"],["TOGETHER",`Mania is
contagious.`,"\u5922\u4E2D\u306F\u3001\u3068\u306A\u308A\u306E\u4EBA\u306B\u3046\u3064\u308B\u3002"],["POLICY",`Stay hungry,
Stay mania.`,"\u305A\u3063\u3068\u3001\u5922\u4E2D\u3067\u3002"]],Yr=[["SR","\u307E\u308F\u3059","SNS\u306E\u81EA\u52D5\u904B\u7528","\u6295\u7A3F\u306E\u753B\u50CF\u3065\u304F\u308A\u304B\u3089\u4E88\u7D04\u6295\u7A3F\u307E\u3067\u3001\u6BCE\u65E5\u307E\u308F\u308B\u4ED5\u7D44\u307F\u306B\u3002","#FFD21F"],["SR","\u307E\u308F\u3059","\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304F\u308A\u8FD4\u3057\u306E\u4F5C\u696D\u3092\u6D17\u3044\u51FA\u3057\u3066\u3001AI\u306B\u307E\u304B\u305B\u3089\u308C\u308B\u5F62\u3078\u3002","#19C25F"],["R","\u307E\u308F\u3059","\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u3042\u3061\u3053\u3061\u306E\u6570\u5B57\u3092\u96C6\u3081\u3066\u3001\u3072\u3068\u76EE\u3067\u898B\u3089\u308C\u308B\u3088\u3046\u306B\u3002","#7CCBEE"],["SSR","\u3064\u304F\u308B","\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\u4F01\u753B\u304B\u3089LP\u30FB\u52D5\u753B\u30FB\u30DF\u30CB\u30B2\u30FC\u30E0\u307E\u3067\u3001\u7A93\u53E3\u3072\u3068\u3064\u3067\u3002","#FF4B3A"],["R","\u3064\u304F\u308B","LP\u30C7\u30B6\u30A4\u30F3","\u69CB\u6210\u30FB\u30B3\u30D4\u30FC\u304B\u3089\u30D3\u30B8\u30E5\u30A2\u30EB\u3001\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u307E\u3067\u3002","#2F5BEA"],["R","\u3064\u304F\u308B","\u52D5\u753B\u4F5C\u6210","AI\u306E\u6620\u50CF\u7D20\u6750\u3068\u7DE8\u96C6\u6280\u8853\u3067\u3001\u4E00\u672C\u306E\u52D5\u753B\u306B\u3002","#FF8DEA"],["SR","\u3064\u304F\u308B","\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\u30EA\u30F3\u30AF\u3092\u958B\u304F\u3060\u3051\u3067\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3002","#19C25F"],["SR","\u3064\u304F\u308B","\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9","3D\u306E\u30D6\u30FC\u30B9\u6848\u304B\u3089\u3001\u6620\u50CF\u30FB\u30B2\u30FC\u30E0\u30FB\u51FA\u5C55LP\u307E\u3067\u3002","#FFD21F"],["SSR","\u305D\u3060\u3066\u308B","AI\u6D3B\u7528\u306E\u4F34\u8D70","\u793E\u5185\u306B\u300C\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u300D\u304C\u751F\u307E\u308C\u308B\u307E\u3067\u3001\u3068\u306A\u308A\u3067\u3002","#FF4B3A"],["R","\u305D\u3060\u3066\u308B","\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u30921\u679A\u306B\u3002\u6B21\u306E\u4F01\u753B\u306B\u3082\u6D3B\u304B\u305B\u307E\u3059\u3002","#7CCBEE"]],$r=[{id:"create",ja:"\u3064\u304F\u308B",en:"Create.",c:L.b,li:[["\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\xA5200,000\u301C"],["LP\u30C7\u30B6\u30A4\u30F3","\xA550,000\u301C"],["\u52D5\u753B\u4F5C\u6210","\xA580,000\u301C"],["\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\xA580,000\u301C"],["\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u30FB\u30A2\u30D7\u30EA","\u304A\u898B\u7A4D\u308A"]]},{id:"automate",ja:"\u307E\u308F\u3059",en:"Automate.",c:L.y,li:[["SNS\u306E\u81EA\u52D5\u904B\u7528","\u304A\u898B\u7A4D\u308A"],["\u30B3\u30F3\u30C6\u30F3\u30C4\u751F\u6210\u306E\u4ED5\u7D44\u307F\u5316","\u304A\u898B\u7A4D\u308A"],["\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304A\u898B\u7A4D\u308A"],["\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u304A\u898B\u7A4D\u308A"]]},{id:"grow",ja:"\u305D\u3060\u3066\u308B",en:"Grow.",c:L.r,li:[["AI\u6D3B\u7528\u306E\u4F34\u8D70","\u304A\u898B\u7A4D\u308A"],["\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u7D0D\u54C1\u6642"],["\u3046\u307E\u304F\u3044\u3063\u305F\u578B\u306E\u898B\u3048\u308B\u5316","\u304A\u898B\u7A4D\u308A"]]}],Zr=[["07:00","\u65B0\u3057\u3044AI\u306E\u30CB\u30E5\u30FC\u30B9\u3092\u78BA\u8A8D","ok"],["07:10","SNS\u7528\u306E\u753B\u50CF\u3092\u4F5C\u6210","3 files"],["07:12","\u6295\u7A3F\u3092\u4E88\u7D04","done"],["09:00","\u65B0\u7740\u6848\u4EF6\u3092\u30C1\u30A7\u30C3\u30AF","ok"],["09:05","\u63D0\u6848\u6587\u306E\u4E0B\u66F8\u304D\u3092\u4F5C\u6210","\u8981\u78BA\u8A8D"],["12:00","\u5E83\u544A\u306E\u6570\u5B57\u3092\u96C6\u8A08","ok"],["12:02","\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u66F4\u65B0","done"],["18:00","\u4ECA\u65E5\u306E\u307E\u3068\u3081\u3092\u4F5C\u6210","sent"],["18:01","\u660E\u65E5\u306E\u6E96\u5099","ready"]],ns="https://aimania.tech",Jn=[{id:"omron",k:"WORK",y:"2026",t:"\u30AA\u30E0\u30ED\u30F3 \u30D5\u30A3\u30FC\u30EB\u30C9\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0 \u69D8",s:"\u5C55\u793A\u4F1ALP",i:"omron-dx2026.jpg",u:"https://socialsolution.omron.com/field-engineering/industrydx2026/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"grani",k:"WORK",y:"2026",t:"GRANI \u69D8",s:"\u516C\u5F0F\u30B5\u30A4\u30C8\u30FBEC",i:"grani-web.jpg",u:"https://grani-beauty.com/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"odjaseiki",k:"WORK",y:"2026",t:"\u30AA\u30C2\u30E4\u30BB\u30A4\u30AD \u69D8",s:"\u30D7\u30ED\u30E2\u30FC\u30B7\u30E7\u30F3\u6620\u50CF",i:"yt_guB39evxSbs.jpg",yt:"guB39evxSbs",u:"https://www.youtube.com/watch?v=guB39evxSbs",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"grani-ig",k:"AUTO",y:"2026",t:"GRANI \u69D8",s:"Instagram\u81EA\u52D5\u904B\u7528",i:null,u:"#contact",a:"\u3053\u306E\u4ED5\u7D44\u307F\u306B\u3064\u3044\u3066\u805E\u304F"},{id:"ecolead",k:"WORK",y:"2026",t:"\u30A8\u30B3\u30EA\u30FC\u30C9 \u69D8",s:"\u96C6\u5BA2\u30B5\u30A4\u30C8",i:"ecolead.jpg",u:"https://ecolead.jp/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"jci",k:"WORK",y:"2024",t:"JCI\u6771\u4EAC \u69D8",s:"75\u5468\u5E74\u8A18\u5FF5\u6620\u50CF",i:"yt_vPu_x7cImTY.jpg",yt:"vPu_x7cImTY",u:"https://www.youtube.com/watch?v=vPu_x7cImTY",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"secret",k:"SECRET",y:"\xD74",t:"\u5927\u624B\u4F01\u696D\u3055\u307E\u306E\u975E\u516C\u958B\u4E8B\u4F8B",s:"\u304A\u4F1A\u3044\u3057\u305F\u3068\u304D\u306B\u304A\u898B\u305B\u3057\u307E\u3059",i:"confidential-web.jpg",u:"#contact",a:"\u898B\u305B\u3066\u3082\u3089\u3046"},{id:"hayate",k:"PLAY",y:"",t:"\u75BE\u98A8\u5FCD\u4F1D",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"game3.jpg",u:ns+"/hayate/",a:"\u904A\u3076"},{id:"sanpai",k:"PLAY",y:"",t:"\u53C2\u62DD\u30AF\u30A8\u30B9\u30C8",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"sanpai.jpg",u:"https://claudecreative.github.io/sanpai-quest/",a:"\u904A\u3076"},{id:"salon",k:"LP",y:"SAMPLE",t:"\u7F8E\u5BB9\u30B5\u30ED\u30F3LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-salon.jpg",u:ns+"/samples/salon/",a:"\u898B\u308B"},{id:"ramen",k:"LP",y:"SAMPLE",t:"\u98F2\u98DF\u5E97LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-ramen.jpg",u:ns+"/samples/ramen/",a:"\u898B\u308B"},{id:"english",k:"LP",y:"SAMPLE",t:"\u30AA\u30F3\u30E9\u30A4\u30F3\u8B1B\u5EA7LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-english.jpg",u:ns+"/samples/english/",a:"\u898B\u308B"},{id:"recruit",k:"LP",y:"SAMPLE",t:"\u63A1\u7528LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-recruit.jpg",u:ns+"/samples/recruit/",a:"\u898B\u308B"},{id:"kicks",k:"LP",y:"SAMPLE",t:"EC\u5546\u54C1LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-kicks.jpg",u:ns+"/samples/kicks/",a:"\u898B\u308B"},{id:"fes",k:"LP",y:"SAMPLE",t:"\u30A4\u30D9\u30F3\u30C8\u544A\u77E5LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-fes.jpg",u:ns+"/samples/fes/",a:"\u898B\u308B"},{id:"jump",k:"GAME",y:"",t:"\u30B8\u30E3\u30F3\u30D7\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game4.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"puzzle",k:"GAME",y:"",t:"\u30D1\u30BA\u30EB\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game1.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"race",k:"GAME",y:"",t:"\u30EC\u30FC\u30B9\u30B2\u30FC\u30E0",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game2.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"movie",k:"MOVIE",y:"",t:"\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u52D5\u753B",s:"\u52D5\u753B",i:"video.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"app",k:"APP",y:"",t:"\u4E88\u7D04\u7BA1\u7406Web\u30A2\u30D7\u30EA",s:"\u30A2\u30D7\u30EA",i:"app.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"}],rn=[{id:"start",n:"START",t:"\u306F\u3058\u307E\u308A\u306E\u5E83\u5834",e:"Stay hungry, Stay mania.",z:4},{id:"manifesto",n:"STAGE 01",t:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",e:"Here\u2019s to the manias.",z:-26},{id:"words",n:"STAGE 02",t:"10\u306E\u3053\u3068\u3070",e:"Working with 10 words.",z:-45},{id:"gacha",n:"STAGE 03",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",e:"Turn the knob.",z:-85},{id:"services",n:"STAGE 04",t:"\u3067\u304D\u308B\u3053\u3068",e:"What we do.",z:-109},{id:"live",n:"STAGE 05",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",e:"We eat our own dogfood.",z:-137},{id:"booth",n:"STAGE 05.5",t:"3D\u30D6\u30FC\u30B9",e:"Booth, in 3D.",z:-156},{id:"works",n:"STAGE 06",t:"\u5B9F\u7E3E\u30FB\u30B5\u30F3\u30D7\u30EB",e:"All works.",z:-172},{id:"motto",n:"STAGE 07",t:"\u30E2\u30C3\u30C8\u30FC",e:"\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002",z:-237},{id:"contact",n:"GOAL",t:"\u76F8\u8AC7\u3059\u308B",e:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",z:-269}];var Xt={con:0,grass:1,dirt:2,stone:3,plank:4,log:5,leaf:6,sand:7,brick:8,road:9,metal:10,water:11,gem:12,glass:13,tile:14},be=32,Vc=16;function z0(){let i=11,t=()=>(i=i*16807%2147483647,i/2147483647),e=u=>{let S=Array.from({length:u*u},t);return(g,m)=>{let p=g/be*u,R=m/be*u,E=p|0,I=R|0,A=p-E,f=R-I,w=(W,Y)=>S[(Y%u+u)%u*u+(W%u+u)%u],U=A*A*(3-2*A),D=f*f*(3-2*f);return(w(E,I)*(1-U)+w(E+1,I)*U)*(1-D)+(w(E,I+1)*(1-U)+w(E+1,I+1)*U)*D}},n=e(4),s=e(8),r=e(5),a=Array.from({length:be*be},t),o=(u,S)=>a[(S+be)%be*be+(u+be)%be],l=(u,S)=>{let g=Array.from({length:u*u},(m,p)=>[(p%u+.15+t()*.7)*be/u,((p/u|0)+.15+t()*.7)*be/u,t()]);return(m,p)=>{let R=1e9,E=1e9,I=0;return g.forEach(A=>{let f=Math.abs(m-A[0]),w=Math.abs(p-A[1]);f=Math.min(f,be-f),w=Math.min(w,be-w);let U=Math.hypot(f,w*S);U<R?(E=R,R=U,I=A[2]):U<E&&(E=U)}),[E-R,I]}},c=l(3,1.25),d=l(5,1),v=[(u,S)=>{let g=Math.min(u,S,be-1-u,be-1-S),m=.95+.05*o(u,S)+.05*(s(u,S)-.5);return[m,m,m,g<1?.25:.8+.06*o(u,S)]},(u,S)=>{let g=.62+.34*o(u,S)+.3*(s(u,S)-.5)+.22*(n(u,S)-.5);return[g*(.96+.1*o(S,u)),g*1.04,g*.8,g]},(u,S)=>{let g=.7+.26*o(u,S)+.35*(s(u,S)-.5);return o(u*3+1,S*7)>.955?[1.35,1.38,1.42,1]:[g,g,g*.98,g]},(u,S)=>{let g=.8+.14*o(u,S)+.35*(r(u,S)-.5)+.12*(s(u,S)-.5),[m]=c(u,S),p=m<1.1?.72:1;return[g*p,g*p,g*p*1.02,g*p]},(u,S)=>{let g=S/8|0,m=S%8,p=(u+g*13)%be,R=.86+.12*Math.sin((u+g*9)*.45+s(u,S)*5+m*.9)*.5+.1*o(u>>2,S),E=m==0||p==0,I=m==4&&(p==2||p==30),A=E?.52:I?.6:1;return[R*A,R*A,R*A*.97,E?0:R]},(u,S)=>{let g=u+Math.sin(S*.5+n(u,S)*4)*1.2,m=.66+.34*Math.abs(Math.sin(g*.82))+.14*(o(u,S>>2)-.5);return[m,m,m*.96,m]},(u,S)=>{let[g,m]=d(u,S),p=.5+.62*m*Math.min(1,g/2.4+.35)+.14*o(u,S),R=g<.55&&o(u>>1,S>>1)>.35;return[p*.94,p*1.05,p*.78,R?0:.3+p*.6]},(u,S)=>{let[g,m]=d(u,S),p=.8+.1*o(u,S)+.18*(m-.5),R=g<.8?.8:1;return[p*R,p*R*.99,p*R*.96,Math.min(1,g/3)*.6+.3]},(u,S)=>{let g=S>>3,m=S&7,p=u+(g&1)*8&15,R=m==0||p==0,I=(.8+.26*o((u+(g&1)*8>>4)*5+3,g*3+1))*(.92+.16*o(u,S));return R?[.95,.93,.9,.1].map((A,f)=>f<3?A*.78:A):[I,I*.98,I*.96,.75+.1*o(u,S)]},(u,S)=>{let g=S>>4,m=u+(g?8:0)&15,p=S&15,R=m==0||p==0,I=(.84+.2*o((u+(g?8:0)>>4)*7,g*5+2))*(.9+.18*o(u,S));return R?[.55,.55,.58,.1]:[I,I,I*1.02,.7+.1*o(u,S)]},(u,S)=>{let g=Math.min(u,S,be-1-u,be-1-S),m=(u%26==3||u%26==2)&&(S%26==3||S%26==2),p=.86+.05*o(0,S)+.04*o(u,S);return m?[1.15,1.15,1.18,1]:g<1?[.6,.6,.62,0]:[p,p,p*1.02,.6]},(u,S)=>{let g=.9+.25*(s(u,S)-.5);return[g,g,g,g]},(u,S)=>{let g=.44+.12*o(u,S)+.25*(r(u,S)-.5),[m,p]=d(u,S);return p>.62&&m>1.3?[2.2+m*.25,2.2+m*.25,2.2+m*.25,1]:[g*.62,g*.62,g*.66,g]},(u,S)=>{let g=Math.min(u,S,be-1-u,be-1-S),m=(u-S+be)%be,p=m>8&&m<12||m>14&&m<16;return g<2?[1.1,1.1,1.1,1]:p?[1.15,1.18,1.2,.5]:[.82,.88,.95,.5]},(u,S)=>{let g=(u&15)==0||(S&15)==0,m=.94+.05*o(u,S)+.08*o((u>>4)*3,(S>>4)*5);return g?[.72,.72,.74,.1]:[m,m,m,.7]},(u,S)=>{let g=Math.max(Math.abs(u-15.5),Math.abs(S-15.5))+(s(u,S)-.5)*2,m=g>13.5?.55:.98+.16*Math.sin(g*1.9)+.06*o(u,S);return[m*1.15,m*1.08,m*.92,m*.7]}],h=new Uint8Array(be*be*4*Vc);for(let u=0;u<Vc;u++)for(let S=0;S<be;S++)for(let g=0;g<be;g++){let m=v[u](g,S),p=(u*be*be+S*be+g)*4;for(let R=0;R<3;R++)h[p+R]=Math.max(0,Math.min(255,m[R]*100));h[p+3]=Math.max(0,Math.min(255,m[3]*255))}let x=new Yi(h,be,be,Vc);return x.format=Fn,x.type=dn,x.wrapS=x.wrapT=As,x.magFilter=Me,x.minFilter=bi,x.generateMipmaps=!0,x.anisotropy=8,x.needsUpdate=!0,x}var k0="uniform vec2 uC;attribute float aM;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;",G0="precision highp sampler2DArray;uniform sampler2DArray uA;uniform float uT;varying vec3 vL,vF,vTv,vBv,vO;varying float vM;float gH;vec2 gG;float gR=.8,gF=.04;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}";function Qu(i){let t=new Ge;return t.onBeforeCompile=e=>{e.uniforms.uC=i.cut,e.uniforms.uT=i.time,e.uniforms.uA={value:z0()},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+k0).replace("#include <begin_vertex>",`#include <begin_vertex>
 {vec3 sz=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vL=(position+.5)*sz;vF=normal;vM=aM;vO=instanceMatrix[3].xyz-sz*.5;
 vec3 tl=abs(normal.x)>.5?vec3(0.,0.,1.):vec3(1.,0.,0.),bl=abs(normal.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);mat3 R3=mat3(instanceMatrix[0].xyz/sz.x,instanceMatrix[1].xyz/sz.y,instanceMatrix[2].xyz/sz.z);vTv=normalMatrix*(R3*tl);vBv=normalMatrix*(R3*bl);}
 `+Hc),e.fragmentShader=e.fragmentShader.replace("#include <lights_lambert_pars_fragment>",`
 varying vec3 vViewPosition;
 struct LambertMaterial{vec3 diffuseColor;float specularStrength;};
 void RE_Direct_Lambert(const in IncidentLight L,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cc,const in LambertMaterial m,inout ReflectedLight o){float nl=saturate(dot(N,L.direction));o.directDiffuse+=nl*L.color*BRDF_Lambert(m.diffuseColor);
  vec3 h=normalize(L.direction+V);float a=gR*gR,nh=saturate(dot(N,h)),nv=saturate(dot(N,V))+.05,d=nh*nh*(a*a-1.)+1.;float D_=a*a/(3.1416*d*d+1e-4),G_=1./(4.*mix(nl,1.,gR*.5)*mix(nv,1.,gR*.5)+.2);float Fr=gF+(1.-gF)*pow(1.-saturate(dot(h,V)),5.);o.directDiffuse+=min(D_*G_*Fr,3.)*nl*L.color*.55;
  if(int(vM+.5)==6){float tr=pow(saturate(dot(V,-L.direction)),2.)*.55,wr=saturate((dot(N,L.direction)+.45)/1.45);o.directDiffuse+=m.diffuseColor*(m.diffuseColor.g>m.diffuseColor.r?vec3(1.05,1.12,.45):vec3(1.1,.95,1.))*L.color*(tr*.30+wr*.10);}}
 void RE_IndirectDiffuse_Lambert(const in vec3 ir,const in vec3 gp,const in vec3 N,const in vec3 V,const in vec3 cc,const in LambertMaterial m,inout ReflectedLight o){o.indirectDiffuse+=ir*BRDF_Lambert(m.diffuseColor);}
 #define RE_Direct RE_Direct_Lambert
 #define RE_IndirectDiffuse RE_IndirectDiffuse_Lambert
 `).replace("#include <common>",`#include <common>
`+G0).replace("#include <color_fragment>",`#include <color_fragment>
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
if(int(vM+.5)==11){gl_FragColor.a=.5;}else if(int(vM+.5)==12){float b=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));gl_FragColor.rgb+=diffuseColor.rgb*smoothstep(.5,.9,b)*.9;}`)},t}var Hc="{float hz_=instanceMatrix[3].z;float cap_=mix(80.,2.4,smoothstep(uC.x+1.5,uC.x+6.,hz_))+uC.y;float hh_=length(instanceMatrix[1].xyz)*.5;float lo_=instanceMatrix[3].y-hh_;if(lo_>cap_)transformed*=0.;else if(instanceMatrix[3].y+hh_>cap_)transformed.y=min(transformed.y,(cap_-lo_)/(2.*hh_)-.5);}",al=36,V0=new Be(1,1,1),ol=class{constructor(t,e){this.s=t,this.mats=e,this.c={},this.hash=new Map,this.q=new je,this.e=new un(0,0,0,"YXZ"),this.m=new ae,this.v=new X,this.k=new X,this.co=new Bt,this.n=0}key(t){return(t.g?"g":"b")+Math.floor(t.z/-al)}mesh(t,e){let n=V0.clone();n.setAttribute("aM",new yi(new Float32Array(e),1));let s=t[0]=="g",r=new li(n,this.mats[s?1:0],e);return r.instanceColor=new yi(new Float32Array(e*3),3),r.castShadow=r.receiveShadow=!s,r.count=0,r.boundingSphere=new ai(new X(0,0,-(+t.slice(1)+.5)*al),75),r}write(t,e,n){this.q.setFromEuler(this.e.set(n.rx||0,n.ry||0,n.rz||0)),this.m.compose(this.v.set(n.x,n.y,n.z),this.q,this.k.set(n.w,n.h,n.d)),t.im.setMatrixAt(e,this.m),t.im.setColorAt(e,this.co.set(n.c)),t.im.geometry.attributes.aM.setX(e,n.m||0)}load(t){let e={};t.forEach(n=>(e[this.key(n)]||(e[this.key(n)]=[])).push(n));for(let n in e){let s=e[n],r={im:this.mesh(n,s.length+400),b:[]};this.c[n]=r,s.forEach((a,o)=>{this.write(r,o,a),a.ch=r,a.i=o,r.b.push(a),this.reg(a,1)}),r.im.count=s.length,this.s.add(r.im),this.n+=s.length}}cells(t){let e=t.ry||t.rx?Math.hypot(t.w,t.d)/2:0,n=e||t.w/2,s=e||t.d/2,r=[];for(let a=Math.floor((t.x-n)/4);a<=Math.floor((t.x+n)/4);a++)for(let o=Math.floor((t.z-s)/4);o<=Math.floor((t.z+s)/4);o++)r.push(a+","+o);return r}reg(t,e){this.cells(t).forEach(n=>{let s=this.hash.get(n);s||this.hash.set(n,s=new Set),e?s.add(t):s.delete(t)})}add(t){let e=this.key(t),n=this.c[e];if(n||(n=this.c[e]={im:this.mesh(e,400),b:[]},this.s.add(n.im)),n.b.length>=n.im.instanceMatrix.count){let s=this.mesh(e,n.b.length+1200);this.s.remove(n.im),n.im.geometry.dispose(),n.im.dispose(),n.im=s,n.b.forEach((r,a)=>this.write(n,a,r)),this.s.add(s)}return t.ch=n,t.i=n.b.length,n.b.push(t),this.write(n,t.i,t),n.im.count=n.b.length,this.dirty(n),this.reg(t,1),this.n++,t}dirty(t){t.im.instanceMatrix.needsUpdate=t.im.instanceColor.needsUpdate=t.im.geometry.attributes.aM.needsUpdate=!0}del(t){let e=t.ch;if(!e)return;let n=e.b.pop();n!==t&&(e.b[t.i]=n,n.i=t.i,this.write(e,n.i,n)),e.im.count=e.b.length,this.dirty(e),this.reg(t,0),t.ch=null,this.n--}near(t,e){return this.hash.get(Math.floor(t/4)+","+Math.floor(e/4))||[]}inside(t,e,n,s){let r=e-t.x,a=n-t.z;if(t.ry){let o=Math.cos(t.ry),l=Math.sin(t.ry),c=r*o-a*l;a=r*l+a*o,r=c}return Math.abs(r)<t.w/2+s&&Math.abs(a)<t.d/2+s}floor(t,e,n){let s=-99;for(let r of this.near(t,e)){if(r.m==11||r.rx)continue;let a=r.y+r.h/2;a<=n&&a>s&&this.inside(r,t,e,.22)&&(s=a)}return s}wall(t,e,n){for(let s=-1;s<2;s+=2)for(let r=-1;r<2;r+=2)for(let a of this.near(t+s*.7,e+r*.7))if(!(a.m==11||a.rx)&&a.y+a.h/2>n+1.32&&a.y-a.h/2<n+1.9&&this.inside(a,t,e,.62))return a;return null}ray(t,e,n,s){let r=null,a=1e9,o=new X,l=new X,c=new je;for(let d in this.c){let v=-(+d.slice(1)+.5)*al;if(!(Math.abs(v-n)>al*1.6))for(let h of this.c[d].b){if(Math.abs(h.z-n)>34||h.z>s.z&&h.y+h.h/2>s.y)continue;o.set(t.x-h.x,t.y-h.y,t.z-h.z),l.copy(e),(h.ry||h.rx||h.rz)&&(c.setFromEuler(this.e.set(h.rx||0,h.ry||0,h.rz||0)).invert(),o.applyQuaternion(c),l.applyQuaternion(c));let x=0,u=a,S=0,g=!0;for(let m=0;m<3;m++){let p=[h.w,h.h,h.d][m]/2,R=o.getComponent(m),E=l.getComponent(m);if(Math.abs(E)<1e-7){if(Math.abs(R)>p){g=!1;break}continue}let I=(-p-R)/E,A=(p-R)/E;if(I>A&&([I,A]=[A,I]),I>x&&(x=I,S=m),A<u&&(u=A),x>u){g=!1;break}}g&&x>.01&&x<a&&h.m!=11&&(a=x,r={b:h,t:x,ax:S,s:-Math.sign(l.getComponent(S)),p:o.clone().addScaledVector(l,x)})}}return r}cell(t){let e=t.b,n=[e.w,e.h,e.d],s=n.map(v=>Math.max(1,Math.round(v))),r=n.map((v,h)=>v/s[h]),a=[t.p.x,t.p.y,t.p.z];a[t.ax]-=t.s*.02;let o=a.map((v,h)=>Math.min(s[h]-1,Math.max(0,Math.floor((v+n[h]/2)/r[h])))),l=new X(...o.map((v,h)=>(v+.5)*r[h]-n[h]/2)),c=new je().setFromEuler(this.e.set(e.rx||0,e.ry||0,e.rz||0)),d=new X().setComponent(t.ax,t.s).applyQuaternion(c);return{n:s,sz:r,ix:o,lc:l,q:c,nr:d,c:l.clone().applyQuaternion(c).add(this.v.set(e.x,e.y,e.z)).clone()}}dig(t){let e=t.b,n=this.cell(t);this.del(e);let s={c:n.c,col:e.c,m:e.m,sz:n.sz,g:e.g};if(n.n[0]*n.n[1]*n.n[2]==1){if(Math.max(e.w,e.h,e.d)<.7){let o=[];for(let l of this.near(e.x,e.z))Math.max(l.h,l.d)<.7&&Math.abs(l.x-e.x)<.8&&Math.abs(l.y-e.y)<.7&&Math.abs(l.z-e.z)<.8&&o.push(l);o.forEach(l=>this.del(l))}return s}let r=Math.min(...n.n)>=4&&e.m!=Xt.dirt&&e.m!=Xt.stone,a=new X;for(let o=0;o<n.n[0];o++)for(let l=0;l<n.n[1];l++)for(let c=0;c<n.n[2];c++){if(o==n.ix[0]&&l==n.ix[1]&&c==n.ix[2]||r&&o>0&&l>0&&c>0&&o<n.n[0]-1&&l<n.n[1]-1&&c<n.n[2]-1)continue;a.set((o+.5)*n.sz[0]-e.w/2,(l+.5)*n.sz[1]-e.h/2,(c+.5)*n.sz[2]-e.d/2).applyQuaternion(n.q);let d={x:e.x+a.x,y:e.y+a.y,z:e.z+a.z,w:n.sz[0],h:n.sz[1],d:n.sz[2],c:e.c,ry:e.ry,rx:e.rx,rz:e.rz,m:e.m,g:e.g};e.m==Xt.stone&&Math.random()<.13&&(d.m=Xt.gem,d.c=["#2F5BEA","#FFD21F","#FF4B3A","#19C25F","#FF8DEA","#7CCBEE"][Math.random()*6|0]),this.add(d)}return s}};var Wc=7,yn=()=>(Wc=Wc*16807%2147483647,Wc/2147483647),Ae=(i,t)=>i+(t-i)*yn(),De=i=>i[yn()*i.length|0],Wt=i=>Math.sin(i*.026)*6*Math.min(1,Math.max(0,(-i-4)/30))*Math.min(1,Math.max(0,(i+262)/30)),ze=i=>i>-240?0:i<-263?9:Math.floor((-240-i)/1.15+1)*.45;var td=new Be(1,1,1);function ed(i,t){let s=[],r=0,a=new ae,o=new je,l=new un(0,0,0,"YXZ"),c=new X,d=new X,v=(M,F,N,z,B,q,$,G,y=0,_=0,P=0)=>{s.push({x:F,y:N+q/2,z,w:B,h:q,d:$,c:G,ry:y,rx:_,rz:P,m:M?0:r,g:M})},h=(M,F,N,z,B,q,$,G,y,_)=>v(0,M,F,N,z,B,q,$,G,y,_),x=(M,F,N,z,B,q,$,G,y,_)=>v(1,M,F,N,z,B,q,$,G,y,_),u=(M,F,N,...z)=>h(M+Wt(N),F+ze(N),N,...z),S=(M,F,N,...z)=>x(M+Wt(N),F+ze(N),N,...z),g=[],m=[],p=[],R=[],E=[],I=[],A=new Er,f=M=>{let F=A.load("img/"+M);return F.colorSpace=en,F.anisotropy=8,F},w=t.hi||4,U=(M,F,N)=>{let z=Math.min(w,2048/Math.max(M,F)),B=document.createElement("canvas");B.width=Math.round(M*z),B.height=Math.round(F*z);let q=B.getContext("2d");q.scale(B.width/M,B.height/F),N(q,M,F);let $=new Mi(B);return $.colorSpace=en,$.anisotropy=8,$.userData={x:q,fn:N},$},D=(M,F,N,z,B,q,$=0,G=1,y=i)=>{let _=new me(new zn(B,q),new Pn({map:M,color:new Bt(G,G,G)}));return _.position.set(F,N,z),_.rotation.order="YXZ",_.rotation.y=$,y.add(_),p.push(_),_},W=(M,F,N)=>{let z=M.material.map,B=()=>{let q=z.image;if(!q||!q.width)return;let $=q.width/q.height;$>F?(z.repeat.set(F/$,1),z.offset.set((1-F/$)/2,0)):(z.repeat.set(1,$/F),z.offset.set(0,N?1-$/F:(1-$/F)/2))};if(z.image&&z.image.width)B();else{let q=setInterval(()=>{z.image&&z.image.width&&(B(),clearInterval(q))},200)}},Y=(M,F,N,z,B,q,$,G=L.ink,y=1.02,_=0)=>{let P=Math.cos(_)*.28;h(F-Math.sin($)*P,N-Math.sin(_)*.28-q/2-.3,z-Math.cos($)*P,B+.6,q+.6,.4,G,$,-_);let j=D(f(M),F,N,z,B,q,$,y);return j.rotation.x=-_,W(j,B/q,!0),j},k=(M,F,N,z,B,q,$,G={})=>{let y=Math.round(B*24),_=Math.round(q*24);return h(F-Math.sin($)*.2,N-q/2-.15,z-Math.cos($)*.2,B+.3,q+.3,.3,G.fr||L.ink,$),D(U(y,_,P=>{P.fillStyle=G.bg||L.ink,P.fillRect(0,0,y,_),P.fillStyle=G.fg||"#fff",P.textAlign="center",P.textBaseline="middle";let j=G.v?[...M]:M.split(`
`),H=G.font||"DotGothic16",at=G.px||Math.min(_/(j.length*1.25),G.v?y*.8:999);if(P.font=`${G.st||""} ${at}px '${H}'`,!G.v)for(;at>8&&Math.max(...j.map(ct=>P.measureText(ct).width))>y*.9;)at--,P.font=`${G.st||""} ${at}px '${H}'`;j.forEach((ct,it)=>P.fillText(ct,y/2,_/2+(it-(j.length-1)/2)*at*1.16+1))}),F,N,z,B,q,$,G.k||1)},K=(M,F,N,z,B,q,$,G,y,_)=>{let P=document.createElement("canvas"),j=P.getContext("2d",{willReadFrequently:!0});j.font=F.replace("PX",N);let H=Math.ceil(j.measureText(M).width)+8;P.width=H,P.height=N*1.6|0,j.font=F.replace("PX",N),j.textBaseline="alphabetic",j.fillText(M,4,N*1.15);let at=j.getImageData(0,0,H,P.height).data,ct=0;for(let it=0;it<P.height;it++)for(let nt=0;nt<H;)if(at[(it*H+nt)*4+3]>110){let gt=nt;for(;gt<H&&at[(it*H+gt)*4+3]>110;)gt++;let vt=gt-nt;(_?x:h)(z+(nt+vt/2-H/2)*$,B+(N*1.15-it)*$,q,vt*$,$,G,typeof y=="function"?y((nt+vt/2)/H):y),nt=gt,ct++}else nt++;return H*$},Z=["#789A48","#6F9142","#82A352"],ot=["#96714C","#8D6844","#9E7A55"],rt=["#8B8E95","#81848C","#969aa1"],ut=(M,F)=>{let N=(G,y)=>{let _=Math.sin(G*127.1+y*311.7)*43758.5;return _-Math.floor(_)},z=Math.floor(M),B=Math.floor(F),q=M-z,$=F-B;return(N(z,B)*(1-q)+N(z+1,B)*q)*(1-$)+(N(z,B+1)*(1-q)+N(z+1,B+1)*q)*$},lt=(M,F)=>{let N=Math.abs(M);return F<-77||N<9.5||F<-22&&F>-44||M<0&&F<0&&F>-15||N<13&&F>-8&&F<2?0:Math.floor(ut(M*.13+9,F*.11+40)*2.9)},dt=[];for(let M=24;M>-298;M-=2){let F=M>-168?20+Math.sin(M*.13)*2.5+yn()*2:M>-238?23:M>-264?13+yn()*2:17+Math.sin(M*.3)*2+yn()*2,N=Wt(M-1),z=ze(M-1),B=M>10?(24-M)*1.2+8:M<-284?(M+298)*1.2+4:99,q=Math.min(F,B),$=M<=-36&&M>-42||M<=-160&&M>-166;for(let G=-24;G<24;G+=2){let y=Math.abs(G+1);if(y>q)continue;let _=y<(M<-43&&M>-79?5:M>-168?3.2:M>-238?6.2:4),P,j=$?0:lt(G+1,M-1),H=0;M>-78?_?(P=De(["#D9C9A3","#D2C199","#DFD0AD"]),r=Xt.sand):(P=De(Z),r=Xt.grass,H=1):M>-104?(P=M/2+G/2&1?"#3E68EE":"#2F5BEA",r=Xt.tile):M>-134?(P=De(_?["#CDBF9F","#C6B796"]:["#B9AE98","#B0A58F"]),r=_?Xt.road:Xt.sand):M>-152?(P=_?"#BDB4A2":De(["#8F969F","#878E98"]),r=Xt.road):M>-168?(P=_?"#CFC4AE":De(["#A997C6","#A08DBE"]),r=Xt.tile):M>-238?(P=y<6.2?De(["#3A3C46","#35373F","#40424D"]):De(["#565966","#50535F"]),r=Xt.road):M>-264?(P=_?M/2&1?"#EFEBDF":"#DDD7C8":De(["#4C6B8F","#55769B"]),r=Xt.tile):_?(P=De(["#D8C59A","#D1BD90"]),r=Xt.sand):(P=De(Z),r=Xt.grass,H=1);let at=G+1+N,ct=M-1,it=z+j;if($){if(H=0,r=Xt.water,h(at,z-1.2,ct,2,1,2,"#2F86B8"),y>q-2){let vt=Math.sign(G+1);h(at+vt*1.2,z-24,ct,.5,23.8,1.9,"#4FA3CF")}it=z-1.2,r=Xt.sand,P="#C9B78C"}h(at,it-1,ct,2,1,2,P),r=Xt.dirt,h(at,it-3,ct,2,2,2,De(ot)),r=Xt.stone;let nt=q-y,gt=Math.max(1,Math.min(9,Math.round(nt*.55+Ae(0,3))));if(h(at,it-3-gt,ct,2,gt,2,De(rt)),yn()<.35&&h(at,it-5-gt,ct,1,2,1,De(rt)),H){for(let vt=0;vt<3;vt++)yn()<.62&&dt.push([at+Ae(-.85,.85),it,ct+Ae(-.85,.85),Ae(.55,1.05)]);y>8&&yn()<.075&&Ct(at,it,ct)}}$&&(r=Xt.plank,h(N,z,M-1,8.4,.25,1.9,"#B07A45"),[-4.2,4.2].forEach(G=>{h(G+N,z,M-1,.3,1.3,.3,"#7C5232"),h(G+N,z+1.1,M-1,.25,.25,2,"#7C5232")}))}function Ct(M,F,N){r=0;for(let z=0;z<3;z++){let B=M+Ae(-.8,.8),q=N+Ae(-.8,.8);h(B,F,q,.07,.5,.07,"#4F8A34"),h(B,F+.46,q,.26,.2,.26,De(["#D8402F","#F0C21A","#EE86C8","#F4F2EA"]))}}let Mt=[["#56813B","#628E45","#4C7534"],["#426B39","#4D7843","#3B6133"]],Gt=["#F0A3C4","#F6B7D2","#E890B6"],ft=(M,F,N=1,z)=>{let B=Math.round(M+Wt(F))+.5,q=ze(F)+lt(M,F);F=Math.round(F)+.5;let $=z?Gt:De([Mt[0],Mt[1],Mt[0],Gt]),G=Math.round(3+N*1.6);r=Xt.log,h(B,q,F,1,G,1,"#7A5234"),r=Xt.leaf;let y=N>1.25?3:2;for(let _=0;_<y+2;_++){let P=_==0||_<y?y:y+1-_;for(let j=-P;j<=P;j++)for(let H=-P;H<=P;H++)!j&&!H&&_<2||Math.abs(j)==P&&Math.abs(H)==P&&(P<2||yn()<.75)||y==3&&Math.hypot(j,H)>3.3||P>1&&Math.abs(j)<P&&Math.abs(H)<P&&_>0&&_<y-1||h(B+j,q+G-1+_-(y>2?1:0),F+H,1,1,1,De($))}},Rt=(M,F,N=1)=>{let z=Math.round(M+Wt(F))+.5,B=ze(F)+lt(M,F);F=Math.round(F)+.5;let q=["#3F6B49","#375F40","#487552"];r=Xt.log,h(z,B,F,1,3,1,"#5E4029"),r=Xt.leaf;let $=Math.round(6*N);for(let G=0;G<$;G++){let y=G==$-1?0:Math.max(0,Math.round(($-G)*.42)-(G&1));for(let _=-y;_<=y;_++)for(let P=-y;P<=y;P++)Math.abs(_)+Math.abs(P)<=y+(y>1?1:0)&&(G>2||_||P)&&h(z+_,B+2+G,F+P,1,1,1,De(q))}};[[-12,14],[13,12],[-16,6],[16,2],[-15,-2],[14.5,-8],[-16,-13],[14,-20],[-13,-31],[-14,-47],[14,-51],[-15,-60],[15,-64],[-13,-72],[13,-74],[-17,20],[8,19]].forEach(([M,F],N)=>N%3==2?Rt(M,F,1.25):ft(M,F,Ae(1,1.4))),[[-14,-52],[14,-57],[-14,-66],[18,-57],[-19,-56]].forEach(([M,F])=>Rt(M,F,1));let Ft=(M,F,N="#FFE9A8")=>{r=Xt.metal,u(M,0,F,.8,.4,.8,L.ink),u(M,.4,F,.26,3.5,.26,L.ink),u(M,3.8,F,.9,.18,.9,L.ink),S(M,3.95,F,.62,.7,.62,N),u(M,4.65,F,.9,.18,.9,L.ink),r=0};for(let M=14;M>-162;M-=13)M<-34&&M>-106||(Ft(-6.3,M),Ft(6.3,M-6));let Ot=(M,F,N)=>{r=Xt.plank;for(let z=F;z>N;z-=1.6)u(M,0,z,.3,1.1,.3,"#fff"),u(M,.65,z-.8,.18,.22,1.6,"#fff")};Ot(-9.6,-46,-76),Ot(9.6,-46,-76),r=0;let bt=(M,F,N)=>{r=Xt.metal,u(M,0,F,1,1.1,1,N),u(M,.35,F,1.06,.2,1.06,L.ink)};[[-44,-6,-20,5],[46,-9,-62,6],[-48,2,-104,6],[50,-2,-140,5],[-46,4,-262,6],[44,8,-282,5]].forEach(([M,F,N,z])=>{for(let B=-z;B<=z;B+=2)for(let q=-z;q<=z;q+=2){let $=Math.hypot(B,q);if($>z)continue;r=Xt.grass,h(M+B,F,N+q,2,1,2,De(Z));let G=(z-$)*1.1+1;r=$>z*.5?Xt.dirt:Xt.stone,h(M+B,F-G,N+q,2,G,2,De(r==Xt.dirt?ot:rt))}r=Xt.log,h(M,F+1,N,1,3,1,"#7A5234"),r=Xt.leaf,h(M,F+3,N,4,2,4,"#4F8A34"),h(M,F+5,N,2,1,2,"#5A9A3C")}),r=0;let Pt=new qe;i.add(Pt);{let M=new Be(1,1,1),F=new Ge({color:"#fff",emissive:"#fff",emissiveIntensity:.18}),N=new li(M,F,260),z=0;for(let B=0;B<44&&z<255;B++){let q=B%3?Ae(13,32):Ae(-24,-14),$=Ae(30,-320),G=De([-1,1])*Ae(26,95);q>0&&G>0&&(G=-G-10);let y=Ae(1,2.4);[[0,0,0,7,1.6,4],[1,1.2,0,4.4,1.6,3],[-1.6,.8,.5,2.6,1.4,2.6],[3,.3,-.6,3,1.2,2.4]].forEach(_=>{a.compose(c.set(G+_[0]*y,q+_[1]*y,$+_[2]*y),o.identity(),d.set(_[3]*y,_[4]*y,_[5]*y)),N.setMatrixAt(z++,a)})}N.count=z,N.frustumCulled=!1,Pt.add(N),Pt.userData.mat=F}K("AI mania","italic 500 PXpx 'EB Garamond'",56,Wt(-18),8.9,-18,.066,.6,L.ink),[-9.4,9.4].forEach(M=>{r=Xt.brick,u(M,0,-18,1.5,9.2,1.5,"#F2EEE2"),r=0,u(M,9.2,-18,2,.5,2,L.ink),u(M,0,-18,2,.6,2,L.ink),[L.b,L.y,L.r,L.g,L.p].forEach((F,N)=>u(M,1.6+N*1.4,-18,1.56,.45,1.56,F))}),u(0,8.7,-18,19.4,.55,1,"#F6F3EA"),[L.b,L.y,L.r,L.g,L.p].forEach((M,F)=>u(-7.76+F*3.88,8.35,-18,3.88,.4,1.05,M));{let N=-9.6+Wt(-7),z=.5,B=(j,H,at)=>[N+j*Math.cos(z)+at*Math.sin(z),H,-7-j*Math.sin(z)+at*Math.cos(z)],q=(j,H,at,ct,it,nt,gt)=>{let vt=B(j,H,at);h(vt[0],vt[1],vt[2],ct,it,nt,gt,z)};q(0,0,0,6.6,.7,5.2,"#CFC8B8"),q(0,.7,0,6.2,7.2,5,"#E7E2D5"),q(0,7.9,-.2,5.6,.35,4.4,"#DAD3C3"),q(0,3,2.45,5.2,4.2,.25,"#CFC8B8"),q(0,3.25,2.5,4.7,3.7,.25,L.ink),q(1.3,1.55,2.5,2.4,.28,.2,L.ink),[L.b,L.y,L.r,L.g,L.p].forEach((j,H)=>q(-2.3+H*.22,1.4,2.52,.22,.5,.15,j));let $=U(120,92,()=>{}),G=B(0,5.1,2.66),y=D($,G[0],G[1],G[2],4.4,3.4,z,1.05),_=$.userData.x,P=0;R.push((j,H,at)=>{at(-7,60)&&(P+=H,!(P<.25)&&(P=0,_.fillStyle="#fff",_.fillRect(0,0,120,92),_.fillStyle=L.ink,_.font="14px 'DotGothic16'",_.textAlign="center",_.strokeStyle=L.ink,_.lineWidth=.5,[["hello, mania.",30],["\u4ECA\u65E5\u306EAI\u306F",52],["\u4F55\u3092\u3059\u308B\uFF1F",68]].forEach(ct=>{_.fillText(ct[0],60,ct[1]),_.strokeText(ct[0],60,ct[1])}),j%1<.5&&_.fillRect(56,75,8,9),$.needsUpdate=!0))}),m.push([N,-7,4])}k("MANIA WORLD",Wt(-2)+9.8,3.2,-3,5.4,1.5,-.45,{bg:L.y,fg:L.ink}),u(8.3,0,-2.6,.3,2.6,.3,L.ink),u(11.2,0,-3.6,.3,2.6,.3,L.ink),bt(7,8,L.r),bt(8.2,8.6,L.y),bt(-7,9,L.b),r=0;{h(Wt(-31)+12.6,0,-32,.8,9.6,.8,L.ink),h(Wt(-31)-0+20.6,0,-31-2.6,.8,9.6,.8,L.ink);let F=U(320,200,(z,B,q)=>{z.fillStyle="#1D1D1F",z.fillRect(0,0,B,q),z.strokeStyle="#2c2c30";for(let G=0;G<B;G+=16)z.beginPath(),z.moveTo(G,0),z.lineTo(G,q),z.stroke();for(let G=0;G<q;G+=16)z.beginPath(),z.moveTo(0,G),z.lineTo(B,G),z.stroke();z.fillStyle="#fff",z.font="italic 50px 'EB Garamond'",z.fillText("Here\u2019s to",18,58),z.fillText("the manias.",18,104);let $=[L.b,L.y,L.r,L.g,L.p];for(let G=0;G<64;G++)z.fillStyle="#8a8a8a",G%2==0&&z.fillRect(G*5,150-G*.12,3,3),z.fillStyle=$[Math.min(4,G/13|0)],z.fillRect(G*5,Math.max(8,182-Math.pow(G/10,2.55)*1.35),5,4)}),N=Wt(-31)+16.6;h(N-.08,2.9,-31-1.95,10.9,7,.5,L.ink,-.2),D(F,N,6.4,-31-1.6,10.3,6.4,-.2,1.05);for(let z=0;z<3;z++)for(let B=0;B<4;B++)u(10+B*1.8,0,-22-z*2,1.2,.6,.7,De([L.r,L.b,L.y]));m.push([N,-32,6])}let oe=[];Zs.forEach((M,F)=>{let N=-45.2-F*3.5,z=F%2?1:-1,B=Wt(N)+z*6.9,q=-z*.46,$=new qe;$.position.set(B,2.55,N),$.rotation.order="YXZ",$.rotation.y=q,$.rotation.x=-.24;let G=j=>U(180,200,(H,at,ct)=>{H.fillStyle=j?"#14151B":"#F8F4EA",H.fillRect(0,0,at,ct);let it=[L.b,L.y,L.r,L.g,L.p][F%5];if(H.fillStyle=it,H.fillRect(0,0,at,16),H.fillStyle=j?"#7CCBEE":L.ink,H.font="20px 'DotGothic16'",H.fillText("No."+(F+1),12,46),H.fillStyle=j?it:"#5A5A5A",H.fillText(M[0],at-12-H.measureText(M[0]).width,46),j){H.fillStyle="#C3E88D",H.font="16px 'DotGothic16'";let nt=M[2],gt=102;for(let vt=0;vt<nt.length;vt+=8)H.fillText(nt.slice(vt,vt+8),11,gt),gt+=22;H.fillStyle="#19C25F",H.fillText("\u25CF running",11,186)}else{H.fillStyle=L.ink;let nt=44,gt=M[1].split(`
`);for(H.font=`italic 500 ${nt}px 'EB Garamond'`;Math.max(...gt.map(vt=>H.measureText(vt).width))>at-22;)nt--,H.font=`italic 500 ${nt}px 'EB Garamond'`;H.strokeStyle=L.ink,H.lineWidth=.7,gt.forEach((vt,O)=>{H.fillText(vt,11,118+O*42),H.strokeText(vt,11,118+O*42)})}}),y=new me(new Be(3.8,4.2,.3),new Ge({color:L.ink}));y.castShadow=!0,$.add(y);let _=new me(new zn(3.6,4),new Pn({map:G(0)}));_.position.z=.16;let P=new me(new zn(3.6,4),new Pn({map:G(1)}));P.position.z=-.16,P.rotation.y=Math.PI,$.add(_,P),i.add($),h(B,0,N,1.4,.45,1.4,L.ink),oe.push({g:$,z:N,ry:q,on:!1,t:0,x:B}),m.push([B,N,1.5])});let Nt={};{let F=Wt(-95)-9;r=Xt.metal;let N=new qe;N.position.set(F-0,0,-95),i.add(N),h(F,0,-95,11,.6,9,L.ink),h(F,.6,-95,10,.4,8,"#fff"),h(F,1,-95,7.4,6,6,L.r),h(F,7,-95,8,.5,6.6,L.ink),[-3.7,3.7].forEach(G=>[-3,3].forEach(y=>h(F+G,7.5,-95+y,.35,6,.35,L.ink))),h(F,13.5,-95,8,.5,6.6,L.ink),h(F,14,-95,6.4,1,5.2,L.r),h(F,15,-95,2.2,1.2,2.2,L.y),h(F,7.5,-98,7.2,6,.15,"#CFE0FF"),h(F+1.9,1.7,-95+3.05,2.6,2.3,.3,L.ink),h(F+1.9,1.4,-95+3.6,3,.3,1.4,L.ink),k("AI MANIA \xA50",F-1.6,6.05,-95+3.2,3.3,.8,0,{bg:L.y,fg:L.ink}),k("\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",F,10.6+4,-95+3.6,6,1.1,0,{bg:L.ink,fg:L.y});let z=new qe;z.position.set(F-1.6,3.7,-95+3.25);let B=new me(new Bs(1.35,1.35,.4,8),new Ge({color:"#fff"}));B.rotation.x=Math.PI/2;let q=new me(new Be(.55,2.3,.5),new Ge({color:L.ink}));q.position.z=.4,z.add(B,q),i.add(z),Nt.knob=z;let $=G=>{let y=new wr(.85,1),_=y.attributes.position.count,P=new Float32Array(_*3),j=new Bt(G),H=new Bt("#fff");for(let at=0;at<_;at+=3){let it=(y.attributes.position.getY(at)+y.attributes.position.getY(at+1)+y.attributes.position.getY(at+2))/3>0?j:H;for(let nt=0;nt<3;nt++)P[(at+nt)*3]=it.r,P[(at+nt)*3+1]=it.g,P[(at+nt)*3+2]=it.b}return y.setAttribute("color",new nn(P,3)),new me(y,new zs({vertexColors:!0,flatShading:!0,roughness:.22}))};Nt.balls=[];for(let G=0;G<34;G++){let y=$([L.b,L.y,L.r,L.g,L.p,L.sky][G%6]);y.position.set(F+Ae(-2.8,2.8),8.4+Math.floor(G/9)*1.25+Ae(0,.3),-95+Ae(-2,2.2)),y.rotation.set(Ae(0,6),Ae(0,6),0),y.userData.p=y.position.clone(),y.castShadow=!0,i.add(y),Nt.balls.push(y)}Nt.drop=$(L.y),Nt.drop.visible=!1,i.add(Nt.drop),Nt.pos=new X(F,0,-95),Nt.cg=$,m.push([F,-95,5.6]),[[15,-82],[16.5,-90],[15.5,-98],[-17,-81]].forEach(([G,y],_)=>{let P=G+Wt(y);h(P,0,y,3.4,.5,3.4,L.ink),h(P,.5,y,2.8,3,2.8,[L.y,L.p,L.g,L.sky][_]),h(P,3.5,y,3.2,.3,3.2,L.ink),h(P,3.8,y,2.6,2.4,2.6,"#CFE0FF"),h(P,6.2,y,3.2,.4,3.2,L.ink),k("\u30AC\u30C1\u30E3",P,1.9,y+1.6,2.2,.9,0,{bg:L.ink,fg:"#fff"})});for(let G=0;G<10;G++)S(-10.6,.02,-79-G*2.5,.5,.1,.5,L.y),S(10.6,.02,-79-G*2.5,.5,.1,.5,L.y)}let le=(M,F,N,z,B,q=0,$="#FFE3A0")=>x(M,F,N,z,B,.12,$,q);$r.forEach((M,F)=>{r=Xt.metal;let N=[-114,-121,-128][F],z=[-1,1,-1][F],B=z*13,q=B+Wt(N),$=z*-0,G={0:"#2448BD",1:"#E0B400",2:"#D63A2B"}[F];h(q,0,N,10.4,.5,7.4,L.ink),r=Xt.brick,h(q,.5,N,9.6,6,6.6,"#F2EEE2"),r=Xt.metal,h(q,.5,N,9.7,.6,6.7,M.c);for(let _=0;_<4;_++)h(q-3.6+_*2.4,6.5,N,2.4,1,6.6,G),h(q-3+_*2.4,7.5,N,1.2,.8,6.6,M.c);[-3.2,-1.1].forEach(_=>le(q+_*1+(z<0?-.4:.4),2.6,N+3.36,1.5,1.7)),[-1.8,.6].forEach(_=>le(q-z*4.86,2.6,N+_,1.5,1.7,Math.PI/2)),h(q+z*3.2,6.5,N-1.6,1.5,6.4,1.5,M.c),h(q+z*3.2,11.4,N-1.6,1.6,.7,1.6,"#fff"),h(q+z*3.2,12.9,N-1.6,1.8,.4,1.8,L.ink),k(M.ja,q-z*1,5.35,N+3.6,4.6,1.9,0,{bg:M.c,fg:F==1?L.ink:"#fff",font:"Shippori Mincho",st:"700"}),k(M.en,q-z*1,9.6,N+.4,5.2,1.5,0,{bg:L.ink,fg:"#fff",font:"EB Garamond",st:"italic"}),h(q-z*1,7.6,N+.2,.3,1.4,.3,L.ink);let y=q-z*7.2;h(y,0,N,1.8,.8,6.4,L.ink),h(y,.8,N,1.5,.12,6.4,"#5a5a62");for(let _=0;_<3;_++){let P=new me(td,new Ge({color:[M.c,"#fff",L.ink][_]}));P.scale.setScalar(0),P.castShadow=!0,i.add(P),R.push((j,H,at)=>{if(!at(N,60))return;let ct=(j*.9+_*2.1)%6.3;P.position.set(y,1.4,N-3.1+ct),P.scale.setScalar(ct<.4?ct/.4*.9:ct>5.9?(6.3-ct)/.4*.9:.9)})}ue(q+z*3.2,13.4,N-1.6),m.push([q,N,6])});function ue(M,F,N){let z=[];for(let B=0;B<5;B++){let q=new me(td,new Ge({color:"#fff",emissive:"#fff",emissiveIntensity:.15}));q.visible=!1,i.add(q),z.push(q)}R.push((B,q,$)=>{let G=$(N,75);z.forEach((y,_)=>{if(y.visible=G,!G)return;let P=(B*.22+_/5)%1;y.position.set(M+Math.sin(P*5+_)*.7+P*2,F+P*6,N),y.scale.setScalar(.5+P*2*(1-P*.55)),y.rotation.y=P*3})})}k("CREATE \u25B6 AUTOMATE \u25B6 GROW",Wt(-106),8.4,-106.5,12,1.2,0,{bg:L.ink,fg:L.y}),u(-7,0,-106.6,.6,9.4,.6,L.ink),u(7,0,-106.6,.6,9.4,.6,L.ink),u(0,9,-106.6,14.6,.4,.6,L.ink),r=Xt.metal;{let F=Wt(-144)+12.6;h(F,0,-144,9,.5,7,L.ink),h(F,.5,-144,8.2,7.4,6.2,"#23242C"),h(F,7.9,-144,8.8,.5,6.8,L.ink),h(F,8.4,-144,3,1.4,3,"#3a3c48"),h(F,9.8,-144,.3,4.6,.3,L.ink),x(F,14.2,-144,.8,.8,.8,L.r),[1.4,2.6].forEach((G,y)=>h(F,10.6+y*1.4,-144,G==1.4?3:2,.2,.2,L.ink));let N=U(210,150,()=>{});D(N,F-.4,4.7,-144+3.2,6.6,4.7,-0,1.15);let z=N.userData.x,B=0,q=1;R.push((G,y,_)=>{q+=y,!(!_(-144,60)||q<.9)&&(q=0,B=(B+1)%(Zr.length+3),z.fillStyle="#0A0C11",z.fillRect(0,0,210,150),z.fillStyle="#E7E2D5",z.fillRect(0,0,210,16),z.fillStyle=L.ink,z.font="13px 'DotGothic16'",z.textAlign="left",z.fillText("mania_daily.log",8,13),Zr.slice(Math.max(0,B-7),B).forEach((P,j)=>{let H=34+j*16;z.fillStyle="#7CCBEE",z.fillText(P[0],6,H),z.fillStyle="#fff",z.fillText(P[1].slice(0,11),44,H),z.fillStyle=P[2]=="\u8981\u78BA\u8A8D"?L.y:L.g,z.fillText(P[2],166,H)}),N.needsUpdate=!0)});for(let G=0;G<3;G++)for(let y=0;y<5;y++)x(F-4.2,1.4+y*1.2,-146+G*2,.14,.5,.9,De([L.g,L.sky,L.y,L.p]));k("\u25CF running",F-.4,8.6,-141,4,1,0,{bg:L.g,fg:"#fff"}),m.push([F,-144,5.6]);let $=Wt(-144)-13;for(let G=0;G<4;G++){h($+Ae(-1,1),0,-139-G*3.4,3,3.6+G%2,2.2,"#2C2E38");for(let y=0;y<5;y++)for(let _=0;_<3;_++)x($-.9+_*.9,.7+y*.65,-139-G*3.4+1.14,.5,.24,.1,De([L.g,L.sky,L.y,L.r]))}m.push([$,-144,4.4])}r=Xt.tile;{let F=Wt(-157.5)-13;h(F,0,-157.5,11,.35,8,"#fff"),h(F,.35,-157.5,10.6,.1,7.6,L.b),h(F,.4,-157.5-3.6,10.6,7,.5,"#F6F3EA"),h(F-5.1,.4,-157.5,.5,7,7.6,"#F6F3EA"),h(F,7.4,-157.5,10.8,.9,7.8,L.b),h(F+5,.4,-157.5+3.4,.6,7,.6,L.ink),Y("booth-3d.jpg",F+.6,4.1,-157.5-3.2,7.2,4.4,0,L.ink),k("Booth, in 3D.",F,7.86,-157.5+4.05,7,.86,0,{bg:L.b,fg:"#fff",font:"EB Garamond",st:"italic",fr:L.b}),h(F+2,.4,-157.5+1.6,3,1.6,1.2,"#fff"),h(F+2,2,-157.5+1.6,3.2,.2,1.4,L.ink),h(F-2.4,.4,-157.5+1.2,1.2,1,1.2,L.y),[-3,0,3].forEach(N=>x(F+N,7.2,-157.5+3.4,.7,.25,.7,"#fff")),m.push([F,-157.5,6.2])}r=0;let ie=["#4B4A72","#3F4B74","#54456F","#46506F","#5A4668","#40546C","#4E4C7C"],Pe=(M,F,N,z,B,q,$)=>{r=yn()<.6?Xt.brick:Xt.metal,h(M,0,F,N,z,B,q),r=0,h(M,0,F,N+.4,.6,B+.4,L.ink),h(M,z,F,N+.3,.5,B+.3,L.ink);let y=Math.floor((N-1)/1.5),_=Math.floor((B-1)/1.5),P=Math.floor((z-4)/2),j=["#FFDDA0","#FFD27A","#FFE3B4","#FFDDA0","#9FDDF5"];for(let at=0;at<P;at++){for(let ct=0;ct<y;ct++)yn()<.24&&x(M-(y-1)*.75+ct*1.5,4+at*2,F+B/2+.03,.85,1,.1,De(j));for(let ct=0;ct<_;ct++)yn()<.24&&x(M-$*(N/2+.03),4+at*2,F-(_-1)*.75+ct*1.5,.1,1,.85,De(j))}let H=yn();H<.35?(h(M+1,z+.5,F,2,1.4,2,"#6B5A3A"),h(M+1,z+1.9,F,2.3,.3,2.3,L.ink)):H<.7?(h(M-1,z+.5,F,.25,4,.25,L.ink),x(M-1,z+4.4,F,.4,.4,.4,L.r)):h(M,z+.5,F-1,2.4,1,1.6,"#5b5f70"),m.push([M,F,Math.max(N,B)/2+.3,1])};for(let M=0;M<8;M++)[-1,1].forEach(F=>{let N=-173-M*8.4-(F>0?3:0),z=Ae(7,8.6),B=Ae(8,12.5),q=Wt(N)+F*(8.2+z/2);Pe(q,N,z,B,7.4,ie[(M*2+(F>0?1:0))%ie.length],F),Pe(Wt(N)+F*(20+Ae(0,3)),N-3,Ae(6,9),Ae(13,24),7,ie[(M*3+2)%ie.length],F)});let Se=M=>Jn.find(F=>F.id===M),de=[],ce=(M,F,N,z,B,q,$,G=.42)=>{let y=Se(M),_=Wt(N)+F*(6.9+B/2*.55),P=y.i?Y(y.i,_,z,N,B,q,-F*G,$,1.02,.38):null;return h(_+F*B*.42,z-q/2-.2,N-.9,.5,q*.5,.5,L.ink),de.push({id:M,x:_,y:z,z:N,m:P,h:q}),_};ce("omron",-1,-171,8.2,8.6,5.2,"#fff"),ce("grani",1,-175.5,8.8,8.6,5.2,L.p),ce("odjaseiki",-1,-184,9.8,8,6,L.sky),ce("ecolead",1,-189,8,7.6,5,L.g),ce("jci",-1,-196.5,8.4,7.6,5.6,L.y);{let F=ce("grani-ig",1,-202.5,8.6,7,7,L.p),N=U(180,180,q=>{q.fillStyle="#FFF4C9",q.fillRect(0,0,180,180);let $=[L.y,L.p,L.sky,L.g,L.r,L.b,"#fff",L.y,L.g];for(let G=0;G<9;G++)q.fillStyle=L.ink,q.fillRect(17+G%3*50,14+(G/3|0)*50,46,46),q.fillStyle=$[G],q.fillRect(20+G%3*50,17+(G/3|0)*50,40,40);q.fillStyle=L.ink,q.font="17px 'DotGothic16'",q.fillText("AUTO POST \u25CF",38,173)});h(F-0+Math.sin(.42)*.28,8.6-3.8,-202.5-.28,7.6,7.6,.4,L.p,-.42,-.38);let z=D(N,F,8.6,-202.5,7,7,-.42,1.02);z.rotation.x=-.38;let B=de.find(q=>q.id==="grani-ig");B.y=8.6,B.m=z}ce("secret",-1,-209,8.6,7,5,"#888"),ce("hayate",1,-215.5,9.4,8,5.4,L.b),ce("sanpai",-1,-221.5,8.4,7.4,5.4,L.r);let Ee=(M,F,N,z)=>{let B=Se(M),q=F+Wt(N),$=Math.sign(F),G=-$*.5;h(q,0,N,2,1.5,1.9,z,G),h(q,1.5,N,2,.25,2.1,L.ink,G),h(q-Math.sin(G)*.4,1.75,N-Math.cos(G)*.4,2,2.4,1.1,z,G);let y=Y(B.i,q+Math.sin(G)*.2,3,N+Math.cos(G)*.2,1.6,1.3,G,L.ink,1.25);x(q-Math.sin(G)*.3,4.1,N-Math.cos(G)*.3,2.1,.6,1.3,L.y,G),de.push({id:M,x:q,y:2.6,z:N,m:y,h:3,small:1}),m.push([q,N,1.4])};Ee("jump",-5.2,-178.5,L.r),Ee("puzzle",5.2,-182,L.b),Ee("race",-5.2,-190.5,L.g),Ee("app",5.2,-195.5,L.p),Ee("movie",-5.2,-203,L.y),["salon","ramen","english","recruit","kicks","fes"].forEach((M,F)=>{let N=-207-F*5,z=F%2?-1:1,B=Wt(N)+z*5.4,q=-z*.7;h(B,0,N,.3,1.2,.3,L.ink,q);let $=Y(Se(M).i,B,2.8,N,2.9,3.6,q,"#fff",1.1,.42);de.push({id:M,x:B,y:2.8,z:N,m:$,h:3.4,small:1}),m.push([B,N,1.3])}),[["\u3064\u304F\u308B",-1,-179.5,15,"#1FA9E0"],["\u30B2\u30FC\u30E0",-1,-190.5,16,"#E23FA0"],["\u307E\u308F\u3059",1,-195.5,16,"#E3A900"],["LP",-1,-215.5,13,"#1FA9E0"],["AI",-1,-228,14,"#E3A900"]].forEach(([M,F,N,z,B])=>{let q=[...M].length,$=q*1.25+.5;k(M,Wt(N)+F*7.9,z*.78-$/2,N,1.35,$,0,{v:1,bg:B,fg:"#fff",k:1.7,fr:"#fff"})});for(let M=-171;M>-236;M-=8){let F=Wt(M);if([-1,1].forEach(N=>x(F+N*6.35,.02,M,.16,.08,6,N>0?L.p:L.sky)),Math.round(M+171)%24==0)for(let N=0;N<=16;N++){let z=N/16;x(F-7+z*14,10.8-Math.sin(z*Math.PI)*1.7,M-4,.32,.4,.32,["#FFD9A0","#FFD9A0","#FFE9C8"][N%3])}for(let N=0;N<2;N++)h(F,0,M-2-N*3,.3,.03,1.6,"#F6F3EA")}for(let M=0;M<6;M++)h(Wt(-169.5)-5+M*2,0,-169.5,1.1,.04,3,"#F6F3EA");{let F=Wt(-168.5);[-7.4,7.4].forEach(N=>{h(F+N,0,-168.5,1.1,11,1.1,L.ink),x(F+N,1,-168.5+.6,.4,9,.1,L.p)}),h(F,11,-168.5,16.4,3.4,1.2,L.ink),K("All works.","italic 500 PXpx 'EB Garamond'",40,F,11,-168.5+.7,.081,.3,"#FFF1C4",1);for(let N=0;N<20;N++)x(F-7.8+N*.82,14.15,-168.5+.6,.3,.3,.2,N&1?L.y:L.r),x(F-7.8+N*.82,11.05,-168.5+.6,.3,.3,.2,N&1?L.r:L.y)}for(let M=0;M<12;M++){let F=De([L.y,L.p,L.sky,L.r]),N=new qe,z=new me(new Be(1.1,.6,2.6),new Ge({color:F,emissive:F,emissiveIntensity:.35})),B=new me(new Be(.9,.2,.2),new Pn({color:new Bt(3,.5,.4)}));B.position.z=1.35;let q=new me(new Be(.9,.2,.2),new Pn({color:new Bt(2.4,2.3,1.8)}));q.position.z=-1.35,N.add(z,B,q),i.add(N);let $=yn()*70,G=Ae(5,11),y=M&1?1:-1,_=Ae(25,33),P=Ae(-5,5)+(M%3-1)*9;R.push(j=>{let H=(j*G+$)%72,at=y>0?-162-H:-234+H;N.position.set(Wt(at)+P,_+Math.sin(j+M)*.4,at),N.rotation.y=y>0?0:Math.PI})}["\u96A0\u3055\u306A\u3044\u3002","\u5171\u6709\u3059\u308B\u3002","\u4F38\u3070\u3059\u3002"].forEach((M,F)=>{let N=[-243,-250.5,-258][F],z=[-1,1,-1][F],B=Wt(N)+z*7.6,q=ze(N);r=Xt.stone,h(B,q-3,N,5.4,3.4,2.2,"#F6F3EA"),h(B,q+.4,N,5,.3,1.8,L.ink);let $=[L.b,L.y,L.r][F];h(B,q+.7,N-.1,.4,1,.4,L.ink),k(M,B,q+3.2,N+.2,5.6,2.6,-z*.3,{bg:"#fff",fg:L.ink,font:"Shippori Mincho",st:"700"}),h(B,q+4.65,N,5.7,.4,.6,$,-z*.3),m.push([B,N,2.6])});{let M=1,F=-8,N=[L.b,L.y,L.r,L.g,L.p];for(let z=0;z<70;z++){let B=-238-z*.42,q=z/70;M=ze(B)+1.2+Math.pow(q,5)*17+q*2,x(Wt(B)+11+q*2.5,M,B,.8,.8+Math.pow(q,4)*4,.5,N[Math.min(4,z/14|0)])}}{let F=Wt(-279),N=ze(-279),z=s.length,B=p.length;r=Xt.tile;for(let $=0;$<3;$++)h(F,N+$*.4,-279,12-$*2,.4,10-$*2,$&1?"#E7E2D5":"#F6F3EA");r=Xt.metal;let q=N+1.2;[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach($=>h(F+$[0],q,-279+$[1],.5,6,.5,L.r)),h(F,q,-279,4,.4,4,L.r),h(F,q+6,-279,4.4,1.1,4.4,L.r),h(F,q+7.1,-279,3.4,.6,3.4,L.r),h(F,q+7.7,-279,1.2,.5,1.2,L.y),h(F,q+.4,-279-1.6,3,5.6,.15,"#CFE0FF"),[-1.85,1.85].forEach($=>[1.6,3.2,4.8].forEach(G=>h(F+$,q+G,-279,.2,.2,3.2,L.r))),k("TALK ABOUT AI",F,q+6.55,-279+2.35,3.8,.8,0,{bg:"#fff",fg:L.ink,fr:L.r}),h(F,q+.4,-279-.9,1.1,2.4,.9,L.ink),h(F,q+2.8,-279-.7,1.3,.5,1,L.y),x(F,q+5.7,-279,2.4,.3,2.4,"#FFF1C4"),[-5.4,5.4].forEach($=>[3.6,-3.6].forEach(G=>{r=Xt.metal,h(F+$,N+.4,-279+G,.8,1,.8,L.ink),x(F+$,N+1.4,-279+G,.6,.8,.6,"#FFD98A")})),m.push([F,-279,3]);{for(let G=z;G<s.length;G++){let y=s[G];y.x=F+(y.x-F)*1.42,y.z=-279+(y.z- -279)*1.42,y.y=N+(y.y-N)*1.42,y.w*=1.42,y.h*=1.42,y.d*=1.42}for(let G=B;G<p.length;G++){let y=p[G];y.position.set(F+(y.position.x-F)*1.42,N+(y.position.y-N)*1.42,-279+(y.position.z- -279)*1.42),y.scale.setScalar(1.42)}}ft(-12,-273,1.3,["#FF9EC4","#FFB3D2"]),ft(12.5,-276,1.4,["#FF9EC4","#FFB3D2"]),ft(-13,-286,1.5,["#FF9EC4","#FFC4DC"]),ft(13,-287,1.2,["#FF9EC4","#FFB3D2"]),r=0,K("Stay hungry,","italic 500 PXpx 'EB Garamond'",60,F,N+18.6,-295,.068,.6,L.ink),K("Stay mania.","italic 500 PXpx 'EB Garamond'",60,F,N+14.9,-295,.068,.6,L.ink)}{let M=document.createElement("canvas");M.width=M.height=64;let F=M.getContext("2d"),N=F.createRadialGradient(32,32,2,32,32,31);N.addColorStop(0,"rgba(255,255,255,.55)"),N.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=N,F.fillRect(0,0,64,64);let z=new Mi(M),B=new Os({map:z,transparent:!0,depthWrite:!1,opacity:.55});[-39,-163].forEach(q=>[-1,1].forEach($=>{for(let G=0;G<13;G++){let y=new vr(B),_=Wt(q)+$*(22+Ae(-.5,2.5)),P=q+Ae(-3.6,3.6),j=yn()*6,H=Ae(3.5,8),at=Ae(-25,-15);R.push(ct=>{let it=(ct*.12+j)%1;y.position.set(_+$*it*4,at+it*5,P),y.scale.setScalar(H*(.6+it))}),i.add(y)}}))}{let M=new Bs(.46,.46,.16,8);M.rotateX(Math.PI/2);let F=new Ge({color:L.y,emissive:"#FFB000",emissiveIntensity:.55,flatShading:!0}),N=[],z=(B,q,$)=>{for(let G=0;G<q;G++){let y=B-G*2;N.push([$(G)+Wt(y),1.2,y])}};z(-6,3,()=>0),z(-20,5,B=>Math.sin(B)*2),z(-37,4,()=>0),z(-50,6,B=>(B&1?1:-1)*1.6),z(-66,4,()=>0),z(-82,3,B=>(B-1)*4),z(-108,6,B=>Math.sin(B*1.2)*3),z(-136,5,()=>0),z(-160,3,()=>0),z(-174,4,B=>Math.sin(B)*2.4),z(-196,3,()=>0),z(-216,4,B=>Math.sin(B*.9)*2.6),z(-242,8,()=>0),N.forEach((B,q)=>{B[1]+=ze(B[2])+(q%7==3?1.7:0);let $=new me(M,F);$.position.set(...B),$.castShadow=!0,i.add($),E.push($)})}let Te={night:{value:0},time:{value:0},cut:{value:new Vt(1e4,0)}},ke=Qu(Te),He=new Pn;He.onBeforeCompile=M=>{M.uniforms.uN=Te.night,M.uniforms.uT=Te.time,M.uniforms.uC=Te.cut,M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
uniform vec2 uC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);`+Hc.replace("hz_=instanceMatrix[3].z","hz_=instanceMatrix[3].z+3.")),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN,uT;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
float fl=vR>.93?step(.35,fract(uT*.7+vR*9.)):1.;diffuseColor.rgb*=mix(.92,1.35+vR*.75,uN)*mix(1.,mix(.25,1.,fl),uN);`)};let Xe=new ol(i,[ke,He]);Xe.load(s);{let M=document.createElement("canvas");M.width=M.height=32;let F=M.getContext("2d");for(let P=0;P<15;P++){let j=2+P*2,H=10+P*7%19;F.fillStyle=["#86AE55","#9CC168","#769D4A","#B0CF7C"][P%4];for(let at=0;at<H;at++)F.fillRect(j+Math.round(Math.sin(P*2.1)*at*at*.012),31-at,at>H*.6?1:2,1)}let N=new Mi(M);N.colorSpace=en,N.magFilter=Me;let z=new zn(1,1).translate(0,.5,0),B=z.clone().rotateY(Math.PI/2),q=Gc([z,B]),$=q.attributes.normal;for(let P=0;P<$.count;P++)$.setXYZ(P,0,1,0);let G=new Ge({map:N,alphaTest:.5,side:Gn});G.onBeforeCompile=P=>{P.uniforms.uT=Te.time,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 q_=instanceMatrix[3].xyz;transformed.xz+=vec2(sin(uT*1.7+q_.x*.6+q_.z*.4),cos(uT*1.3+q_.x*.5))*.10*position.y;}`)};let y=new li(q,G,dt.length);dt.forEach((P,j)=>{a.compose(c.set(P[0],P[1],P[2]),o.setFromEuler(l.set(0,j*1.3,0)),d.set(P[3],P[3]*.8,P[3])),y.setMatrixAt(j,a)}),y.frustumCulled=!1,i.add(y);let _=new ae().makeScale(0,0,0);Xe.mow=(P,j,H)=>{let at=0;dt.forEach((ct,it)=>{ct[3]&&Math.abs(ct[0]-P)<.55&&Math.abs(ct[2]-H)<.55&&Math.abs(ct[1]-j)<.9&&(ct[3]=0,y.setMatrixAt(it,_),at++)}),at&&(y.instanceMatrix.needsUpdate=!0)}}return{pins:g,solids:m,boards:p,anim:R,coins:E,cards:oe,gacha:Nt,spots:de,clouds:Pt,shade:Te,yard:Xe,count:s.length}}function ll(i){let t=[],e=(x,u,S,g,m,p,R)=>{let E=new Be(g,m,p);E.translate(x,u+m/2,S);let I=E.attributes.position.count,A=new Float32Array(I*3),f=new Bt(R);for(let w=0;w<I;w++)A[w*3]=f.r,A[w*3+1]=f.g,A[w*3+2]=f.b;E.setAttribute("color",new nn(A,3)),E.deleteAttribute("uv"),t.push(E)},n=i.c,s="#1D1D1F",r=i.a||"#FF4B3A",a=.34;e(0,a,0,1.5,.98,1.1,n),e(0,a+.12,0,1.72,.74,1,n),e(0,a+.12,0,1.4,.74,1.26,n),e(0,a+.92,0,1.3,.14,.96,i.cap||s),i.pants&&e(0,a-.02,0,1.52,.3,1.12,i.pants);let o=.64;i.gl?([-.33,.33].forEach(x=>{e(x,a+.42,o,.46,.4,.06,s),e(x,a+.49,o+.03,.3,.26,.06,"#fff"),e(x+.02,a+.55,o+.06,.12,.14,.05,s)}),e(0,a+.58,o,.24,.08,.06,s),e(0,a+.24,o,.34,.09,.05,s)):([-.3,.3].forEach(x=>e(x,a+.44,o,.18,.34,.06,s)),e(0,a+.26,o,.34,.1,.06,s)),i.t==="cat"?[-.5,.5].forEach(x=>{e(x,a+.98,0,.34,.36,.3,s),e(x,a+1,.1,.18,.22,.14,"#FF8DEA")}):i.t==="horn"?[-.45,.45].forEach(x=>e(x,a+.98,0,.18,.44,.18,r)):(e(0,a+1.04,0,.14,.26,.14,s),e(0,a+1.28,0,.34,.24,.34,r));let l=new me(Gc(t),new zs({vertexColors:!0,roughness:.34,metalness:0}));l.castShadow=!0,l.receiveShadow=!0;let c=new qe,d=new qe;d.add(l),c.add(d);let v=[];[-.38,.38].forEach(x=>{let u=new me(new Be(.42,.34,.66),new Ge({color:s}));u.position.set(x,.17,.06),u.castShadow=!0,c.add(u),v.push(u)});let h=[];return[-.98,.98].forEach(x=>{let u=new me(new Be(.24,.42,.3),new Ge({color:n}));u.position.set(x,.78,0),u.castShadow=!0,d.add(u),h.push(u)}),c.userData={body:d,ft:v,ar:h},c}function Xc(i,t,e){let n=i.userData,s=Math.min(1,e),r=Math.sin(t*13);n.ft[0].position.set(-.38,.17+Math.max(0,r)*.22*s,.06+r*.3*s),n.ft[1].position.set(.38,.17+Math.max(0,-r)*.22*s,.06-r*.3*s),n.body.position.y=Math.abs(r)*.1*s+(1-s)*Math.sin(t*3)*.03,n.ar[0].rotation.x=-r*.9*s,n.ar[1].rotation.x=r*.9*s,n.body.rotation.z=r*.05*s}var H0="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",qc="float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",W0=`precision highp float;varying vec2 vUv;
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
 gl_FragColor=vec4(o,1.);}`,X0="precision highp float;varying vec2 vUv;uniform sampler2D t;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float f=float(i);float g=exp(-f*f/11.);vec3 c=texture2D(t,vUv+dir*f).rgb;if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.9,m);}s+=min(c,vec3(6.))*g;w+=g;}gl_FragColor=vec4(s/w,1.);}",q0=`precision highp float;varying vec2 vUv;uniform sampler2D tD,tM;uniform mat4 iPV,sM;uniform vec3 cam,sunDir;uniform float amt,time;${qc}
void main(){float d=texture2D(tD,vUv).x;vec4 p=iPV*vec4(vUv*2.-1.,d*2.-1.,1.);vec3 wp=p.xyz/p.w,rd=wp-cam;float L=min(length(rd),62.);rd=normalize(rd);float s=0.,j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))));
 for(int i=0;i<20;i++){vec3 q=cam+rd*L*(float(i)+j)/20.;vec4 c=sM*vec4(q,1.);c.xyz/=c.w;float v=1.;if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.)v=step(c.z-.002,texture2D(tM,c.xy).r);float w=exp(-max(q.y,0.)*.10)*step(-14.,q.y);s+=v*w;}
 float mu=dot(rd,sunDir);float ph=.35+.65*pow(max(mu*.5+.5,0.),3.);gl_FragColor=vec4(vec3(max(0.,s/20.-.22)*L*.0052*ph*amt),1.);}`,Y0=`precision highp float;varying vec2 vUv;uniform sampler2D tS,tB,tL,tD,tR;uniform vec3 rayC;uniform vec2 res,out_;uniform float nr,fr,focus,time,bloom,dofK,codeOn,flash,soft,css;${qc}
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
 c*=1.-codeOn*.10*step(.5,fract(p.y/css/3.));c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`;function nd(i,t){let e=new Ji(-1,1,1,-1,0,1),n=new me(new zn(2,2)),s=new $i;s.add(n);let r=(w,U)=>new kn({vertexShader:H0,fragmentShader:w,uniforms:U,depthTest:!1,depthWrite:!1}),a=w=>({value:w}),o=document.createElement("canvas");o.width=256,o.height=16;let l=o.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,256,16),l.fillStyle="#fff",l.font="15px DotGothic16,monospace",l.textAlign="center",[..."01<>/{}=;AImania#"].slice(0,16).forEach((w,U)=>l.fillText(w,U*16+8,13));let c=new Mi(o);c.magFilter=c.minFilter=Me,c.generateMipmaps=!1;let d,v,h,x,u,S,g=(w,U,D={})=>new xn(w,U,{type:Dn,minFilter:Ke,magFilter:Ke,depthBuffer:!1,...D}),m=r(W0,{tC:a(null),tD:a(null),tG:a(c),iPV:a(new ae),PV:a(new ae),cam:a(new X),top:a(new Bt),mid:a(new Bt),bot:a(new Bt),sunDir:a(new X(0,1,0)),sunCol:a(new Bt),hero:a(new X),res:a(new Vt),nr:a(1),fr:a(500),fogD:a(.006),night:a(0),sunset:a(0),wet:a(0),time:a(0),codeR:a(0),codeOn:a(0),ink:a(0),th:a(1),gain:a(1),pale:a(0)}),p=r(X0,{t:a(null),dir:a(new Vt),th:a(0)}),R=r(Y0,{tS:a(null),tB:a(null),tL:a(null),tD:a(null),tR:a(null),rayC:a(new Bt),res:a(new Vt),out_:a(new Vt),nr:a(1),fr:a(500),focus:a(14),time:a(0),bloom:a(.8),dofK:a(1),codeOn:a(0),flash:a(0),soft:a(0),css:a(1)}),E=r(q0,{tD:a(null),tM:a(null),iPV:a(new ae),sM:a(new ae),cam:a(new X),sunDir:a(new X),amt:a(1),time:a(0)}),I,A,f={S:m.uniforms,F:R.uniforms,Y:E.uniforms,sun:null,w:0,h:0,size(w,U,D){let W=Math.max(160,Math.round(w/D)),Y=Math.max(160,Math.round(U/D));f.w=W,f.h=Y,[d,v,h,x,u,S].forEach(ot=>ot&&ot.dispose()),d=g(W,Y,{depthBuffer:!0,minFilter:Me,magFilter:Me}),d.depthTexture=new $n(W,Y,sn),d.depthTexture.minFilter=d.depthTexture.magFilter=Me,v=g(W,Y);let k=Math.round(w/7),K=Math.round(U/7);u=g(k,K),S=g(k,K),I&&I.dispose(),A&&A.dispose(),I=g(Math.round(w/3),Math.round(U/3)),A=g(Math.round(w/3),Math.round(U/3));let Z=Math.max(1,Math.round(1.15/D));m.uniforms.th.value=Z,m.uniforms.gain.value=Math.max(1,1.7/(Z*D)),R.uniforms.css.value=1/D,m.uniforms.res.value.set(W,Y),R.uniforms.res.value.set(W,Y)},render(w,U,D){let W=(lt,dt)=>{n.material=lt,i.setRenderTarget(dt),i.render(s,e)};i.setRenderTarget(d),i.setClearColor(0,0),i.clear(),i.render(w,U);let Y=m.uniforms;Y.tC.value=d.texture,Y.tD.value=d.depthTexture,Y.PV.value.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.iPV.value.copy(Y.PV.value).invert(),Y.cam.value.copy(U.position),Y.nr.value=U.near,Y.fr.value=U.far,W(m,v);let k=p.uniforms,K=(lt,dt,Ct,Mt,Gt)=>{k.t.value=lt.texture,k.th.value=Gt,k.dir.value.set(Mt/dt.width,0),W(p,dt),k.t.value=dt.texture,k.th.value=0,k.dir.value.set(0,Mt/dt.height),W(p,Ct)};K(v,u,S,1.25,1.15);let Z=E.uniforms,ot=f.sun;ot&&ot.shadow.map&&ot.shadow.map.depthTexture&&(Z.tD.value=d.depthTexture,Z.tM.value=ot.shadow.map.depthTexture,Z.iPV.value.copy(Y.iPV.value),Z.sM.value.copy(ot.shadow.matrix),Z.cam.value.copy(U.position),Z.sunDir.value.copy(Y.sunDir.value),W(E,I),K(I,A,I,.55,0)),R.uniforms.tR.value=I.texture;let ut=R.uniforms;ut.tS.value=v.texture,ut.tB.value=v.texture,ut.tL.value=S.texture,ut.tD.value=d.depthTexture,ut.nr.value=U.near,ut.fr.value=U.far,ut.out_.value.set(D.x,D.y),W(R,null)}};return f}var Ve,Mn,Kr,Jr=!1,Yc=0,wi=0,cl=0,$c,$0=i=>440*Math.pow(2,(i-69)/12),Z0=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],J0=[[76,0,72,74,0,69,0,72,74,0,76,0,79,0,76,74],[72,0,69,0,72,74,0,77,76,0,72,0,69,0,0,67],[67,0,72,0,76,0,79,76,0,74,72,0,74,0,0,72],[74,0,71,0,74,76,0,74,71,0,67,0,71,74,0,0]];function Nn(i,t,e,n,s,r=Kr){let a=Ve.createOscillator(),o=Ve.createGain();a.type=n,a.frequency.value=$0(t),o.gain.setValueAtTime(s,i),o.gain.exponentialRampToValueAtTime(8e-4,i+e),a.connect(o).connect(r),a.start(i),a.stop(i+e+.02)}function Js(i,t,e,n){let s=Ve.createBuffer(1,Ve.sampleRate*t,Ve.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=(Math.random()*2-1)*(1-c/r.length);let a=Ve.createBufferSource(),o=Ve.createGain(),l=Ve.createBiquadFilter();l.type="highpass",l.frequency.value=n,a.buffer=s,o.gain.value=e,a.connect(l).connect(o).connect(Kr),a.start(i)}function id(){if(Jr){for(;wi<Ve.currentTime+.18;){let i=(Yc>>4)%8,t=Yc&15,e=Z0[i&3],n=cl>=7,s=n?.125:.135;t%4==0&&Nn(wi,e[0]-12+(t==12?7:0),.22,"triangle",.2),t%2==0&&Nn(wi,e[t>>1&3]+(n?0:12),n?.16:.09,"square",.022);let r=J0[i&3][t];r&&(i<4||t%3!=1)&&cl!=8&&Nn(wi,r+0,.2,n?"sawtooth":"square",n?.026:.034),cl>=2&&(t%8==0&&Js(wi,.06,.1,60),t%8==4&&Js(wi,.09,.055,1800),t%2&&Js(wi,.025,.018,7e3)),wi+=s,Yc++}$c=setTimeout(id,60)}}var Ne={get on(){return Jr},start(){Ve||(Ve=new(window.AudioContext||window.webkitAudioContext),Mn=Ve.createGain(),Mn.gain.value=.55,Mn.connect(Ve.destination),Kr=Ve.createGain(),Kr.gain.value=.8,Kr.connect(Mn)),Ve.resume(),Jr=!0,wi=Ve.currentTime+.05,clearTimeout($c),id()},stop(){Jr=!1,clearTimeout($c),Ve&&Ve.suspend()},zone(i){cl=i},fx(i){if(!Jr)return;let t=Ve.currentTime;if(i=="dig")Js(t,.12,.5,300),Js(t+.02,.07,.35,1200),Nn(t,38+Math.random()*6,.09,"triangle",.25,Mn);else if(i=="put")Js(t,.06,.3,200),Nn(t,50,.08,"triangle",.25,Mn);else if(i=="coin")Nn(t,88,.08,"square",.07,Mn),Nn(t+.07,95,.22,"square",.07,Mn);else if(i=="jump"){let e=Ve.createOscillator(),n=Ve.createGain();e.type="square",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(720,t+.16),n.gain.setValueAtTime(.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n).connect(Mn),e.start(t),e.stop(t+.22)}else if(i=="open")[72,76,79].forEach((e,n)=>Nn(t+n*.05,e,.14,"square",.05,Mn));else if(i=="card")[84,88].forEach((e,n)=>Nn(t+n*.05,e,.1,"triangle",.12,Mn));else if(i=="gacha")for(let e=0;e<9;e++)Nn(t+e*.09,60+e*2+(e&1)*5,.07,"square",.05,Mn);else if(i=="get")[72,76,79,84,79,84,88].forEach((e,n)=>Nn(t+n*.08,e,.2,"square",.055,Mn));else if(i=="code")for(let e=0;e<14;e++)Nn(t+e*.035,90-e*3,.05,"sawtooth",.03,Mn);else i=="clear"&&[72,72,72,76,79,76,79,84].forEach((e,n)=>Nn(t+n*.12,e,.3,"square",.06,Mn))}};function sd(i){let t="shadowmap_pars_fragment",e=se[t],n="float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;",s=e.lastIndexOf(n),r="shadow = step( shadowCoord.z, depth );",a=e.indexOf(r,s);if(s<0||a<0)return;let o=i?5:8,l=i?8:16,c=e.indexOf("#endif",a)+6;se[t]=e.slice(0,s)+`
 const float SW=92.,SD=189.;float ph=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float bz=0.,bn=0.;
 for(int i=0;i<${o};i++){float r=sqrt((float(i)+.5)/${o}.),t=float(i)*2.399963+ph;float d=textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*(1.1/SW),0.).r;if(d<shadowCoord.z-.0006){bz+=d;bn+=1.;}}
 if(bn<.5)shadow=1.;else{float w=clamp((shadowCoord.z-bz/bn)*SD*.075,.035,1.1);float s=0.;for(int i=0;i<${l};i++){float r=sqrt((float(i)+.5)/${l}.),t=float(i)*2.399963+ph;s+=step(shadowCoord.z-w*.45/SD,textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*w/SW,0.).r);}shadow=s/${l}.;}
`+e.slice(c)}var Ht=i=>document.querySelector(i),jr=i=>[...document.querySelectorAll(i)],pn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),hl=new URLSearchParams(location.search),wn=matchMedia("(hover:none)").matches,rd=matchMedia("(prefers-reduced-motion:reduce)").matches,Kn=(i,t,e)=>i+(t-i)*e,Sn=(i,t,e)=>Math.min(e,Math.max(t,i)),ul=(i,t,e)=>(e=Sn((e-i)/(t-i),0,1),e*e*(3-2*e)),K0="https://aimania.tech/";j0().catch(i=>{console.error(i),document.body.classList.add("nogl"),Ht("#boot").classList.add("err")});async function j0(){let i=Ht("#cv"),t;try{t=new il({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(b){throw b}let e={sh:wn?2048:4096,hi:wn?3:5},n=Ht("#ld i"),s=Ht("#ld b"),r=b=>{n.style.width=b+"%",s.textContent=Math.round(b)+"%"};r(8),await Promise.race([Promise.all(["italic 500 40px 'EB Garamond'","16px DotGothic16","700 20px 'Shippori Mincho'"].map((b,C)=>document.fonts.load(b,["Stay hungry,mania.","\u3042\u25B60","\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002\u3064\u304F\u308B\u307E\u308F\u3059\u305D\u3060\u3066\u308B"][C]))),new Promise(b=>setTimeout(b,4500))]),r(35),await new Promise(b=>setTimeout(b,30)),t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=Zl,sd(wn),t.toneMapping=Vn;let a=new $i,o=new cn(40,1,1,620),l=new Cr("#fff","#c9b48a",1.1),c=new Pr("#fff",2.4);c.castShadow=!0,c.shadow.mapSize.set(e.sh,e.sh),Object.assign(c.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:190}),c.shadow.bias=-3e-4,c.shadow.normalBias=.06,a.add(l,c,c.target);let d=new Zi("#FF4FD0",0,26,1.6),v=new Zi("#38B6FF",0,26,1.6),h=new Zi("#FFE0A0",0,14,1.5);a.add(d,v,h);let x=ed(a,e);r(75),await new Promise(b=>setTimeout(b,20));let u=nd(t,e);u.sun=c;let S=ll({c:L.y,gl:1,pants:L.b,a:L.r});S.scale.setScalar(1.7),a.add(S);let g=ll({c:L.y,gl:1,pants:L.b,a:L.r});g.scale.setScalar(17),g.traverse(b=>{b.material&&(b.material=b.material.clone(),b.material.onBeforeCompile=C=>{C.fragmentShader=C.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.62,.56,.48);`)})}),g.position.set(-50,-6,-70),g.rotation.y=.86,g.traverse(b=>{b.frustumCulled=!1,b.castShadow=!1,b.receiveShadow=!1}),a.add(g);let m=new qe;{let b=new Ge({color:"#FFD21F",emissive:"#FFB000",emissiveIntensity:.5});[[0,0,0,1.1,.22,.9]].concat([-.45,0,.45].flatMap(C=>[[C,.28,.36,.2,.36,.18],[C,.28,-.36,.2,.36,.18]])).forEach(C=>{let tt=new me(new Be(C[3],C[4],C[5]),b);tt.position.set(C[0],C[1],C[2]),m.add(tt)}),m.position.set(0,1.62,0),m.visible=!1,S.userData.body.add(m)}let p={x:0,z:9,y:0,vy:0,a:0,sp:0,walk:0,auto:null},R=[[L.p,"",4.5,-1,"one more thing\u2026"],[L.sky,"cat",-3.5,-9,"hello, mania."],[L.g,"horn",6,-25,"\u4ECA\u65E5\u306F\u4F55\u3092\u3055\u308F\u308B\uFF1F"],[L.y,"cat",-6,-62,"\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046"],[L.p,"horn",7.6,-88,"\u307E\u308F\u3057\u3066\u307F\u3066"],[L.g,"",-8,-90,"\u4F55\u304C\u51FA\u308B\u304B\u306A"],[L.y,"cat",5.4,-118,"\u307E\u308F\u3059\u3002"],[L.r,"horn",-5,-124,"\u305D\u3060\u3066\u308B\u3002"],[L.b,"",4.6,-112,"\u3064\u304F\u308B\u3002"],[L.sky,"cat",5.6,-142,"\u25CF running"],[L.p,"",-6,-153,"\u3050\u308B\u3063\u3068\u56DE\u3057\u3066\u307F\u3066"],[L.sky,"horn",3.6,-181,"All works."],[L.p,"cat",-3.4,-194,"\u3055\u308F\u3063\u3066\u3001\u306E\u305E\u3044\u3066"],[L.g,"",3.8,-206,"\u904A\u3093\u3067\u3044\u3063\u3066"],[L.y,"horn",-3.6,-219,"\u5922\u4E2D\u306F\u3001\u3046\u3064\u308B\u3002"],[L.p,"",5.4,-271,"\u307E\u305A\u306F\u8A71\u3057\u3066\u307F\u308B\uFF1F"],[L.sky,"cat",-5.2,-274,"\u304A\u3064\u304B\u308C\u3055\u307E\uFF01"]].map(([b,C,tt,et,wt],mt)=>{let Jt=ll({c:b,t:C,a:C=="horn"?L.y:L.r});Jt.position.set(tt+Wt(et),ze(et),et),Jt.scale.setScalar(1.3),a.add(Jt);let Kt=document.createElement("div");return Kt.className="say",Kt.textContent=wt,Ht("#tags").append(Kt),{r:Jt,u:tt,z:et,el:Kt,o:mt*1.7,hx:tt+Wt(et)}}),E=new X,I=[{id:"manifesto",l:"Here\u2019s to the manias.",s:"STAGE 01",x:Wt(-31)+15.2,y:11,z:-32,r:13},{id:"gacha",l:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",s:"STAGE 03",x:Wt(-95)-9,y:17,z:-92,r:11.5},{id:"create",l:"\u3064\u304F\u308B",s:"STAGE 04",x:Wt(-114)-13,y:12,z:-112,r:9.5},{id:"automate",l:"\u307E\u308F\u3059",s:"STAGE 04",x:Wt(-121)+13,y:12,z:-119,r:9.5},{id:"grow",l:"\u305D\u3060\u3066\u308B",s:"STAGE 04",x:Wt(-128)-13,y:12,z:-126,r:9.5},{id:"live",l:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",s:"STAGE 05",x:Wt(-144)+12.6,y:11,z:-141,r:11},{id:"booth",l:"3D\u30D6\u30FC\u30B9",s:"STAGE 05.5",x:Wt(-157)-13,y:9.6,z:-153,r:11.5},{id:"contact",l:"\u76F8\u8AC7\u3059\u308B",s:"GOAL",x:Wt(-279)+4.6,y:15.6,z:-277,r:9}];x.spots.forEach(b=>{let C=Jn.find(tt=>tt.id==b.id);I.push({id:"w-"+b.id,l:C.t.replace(" \u69D8","")+(C.t.includes("\u69D8")?" \u69D8":""),s:C.k+(C.y?" "+C.y:""),x:b.x,y:b.y+(b.small?b.h/2+.6:b.h/2+.7),z:b.z,r:b.small?4.6:9.5,small:b.small,work:b.id})}),I.forEach(b=>{let C=document.createElement("button");C.type="button",C.className="pin"+(b.small?" sm":""),C.innerHTML=`<small>${pn(b.s)}</small><span>${pn(b.l)}</span>`,C.addEventListener("click",tt=>{tt.stopPropagation(),ce(b)}),C.tabIndex=-1,Ht("#tags").append(C),b.el=C,b.v=new X(b.x,b.y+ze(b.z)*(b.id=="contact"?0:1),b.z)});let A=[[30,"#2C7FCB","#78B6E2","#D9DCD8","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.5,.34],0,0,0,.0026,19,20,1.2],[-30,"#2C7FCB","#78B6E2","#D9DCD8","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.5,.34],0,0,0,.0026,19,20,1.2],[-60,"#2C7FCB","#7EB9E2","#E0DACE","#FFDDA6",5,"#B9D4FA","#94866A",1.25,[-.68,.52,.26],0,0,0,.0027,19,20,1],[-100,"#3F8FE8","#A7C8F5","#FFE4B8","#FFD9A0",5,"#C4CEF5","#9A8468",1.3,[-.6,.55,.1],0,.1,0,.0031,21,23,2.5],[-128,"#5A5FC4","#E99BA8","#FFC46B","#FFB765",5,"#F2D3D6","#A2849A",1.8,[-.62,.26,-.62],0,.75,0,.0035,20.5,22,1.5],[-152,"#3A2F8E","#D9548F","#FF9A4E","#FF8F55",3.8,"#E2B4E8","#7C66AC",2,[-.34,.1,-.93],.12,1,.1,.0039,19.5,21,1.5],[-172,"#0C0E33","#3B1F70","#C2418F","#A79BFF",1.4,"#8F90E0","#5A4A84",1.7,[-.35,.55,.3],.9,0,1,.0047,17.5,20,1.8],[-205,"#080A26","#1D1B55","#6A2C8E","#A6A8FF",1.2,"#868EDC","#4E4278",1.6,[-.35,.6,.3],1,0,1,.0048,17.5,20,1.8],[-236,"#0A0D30","#2A2467","#8E3F93","#B4B0FF",1.4,"#969CE0","#544676",1.6,[-.35,.6,-.2],1,0,.9,.0042,18,21,1.5],[-253,"#28307E","#B56FB0","#FFA58A","#FFB9A0",2.6,"#D6C6FF","#7E6A9C",1.6,[.1,.1,-.99],.25,.6,0,.0031,16,22,2],[-264,"#2F8FDD","#A9CBE4","#FFCF9A","#FFC98A",5.2,"#D8DCF6","#B79A7C",1.75,[0,.085,-.99],0,0,0,.0014,10.5,25,7.4],[-300,"#2F8FDD","#A9CBE4","#FFCF9A","#FFC98A",5.2,"#D8DCF6","#B79A7C",1.75,[0,.085,-.99],0,0,0,.0014,10.5,25,7.4]].map(b=>b.map(C=>typeof C=="string"?new Bt(C):Array.isArray(C)?new X(...C).normalize():C)),f={top:new Bt,mid:new Bt,bot:new Bt,sc:new Bt,hc:new Bt,gc:new Bt,sd:new X,n:[]};function w(b){let C=0;for(;C<A.length-2&&b<A[C+1][0];)C++;let tt=A[C],et=A[C+1],wt=ul(0,1,Sn((tt[0]-b)/(tt[0]-et[0]),0,1));f.top.lerpColors(tt[1],et[1],wt),f.mid.lerpColors(tt[2],et[2],wt),f.bot.lerpColors(tt[3],et[3],wt),f.sc.lerpColors(tt[4],et[4],wt),f.hc.lerpColors(tt[6],et[6],wt),f.gc.lerpColors(tt[7],et[7],wt),f.sd.lerpVectors(tt[9],et[9],wt).normalize(),f.si=Kn(tt[5],et[5],wt),f.hi=Kn(tt[8],et[8],wt),["night","sunset","wet","fog","ch","cd","cl"].forEach((mt,Jt)=>f[mt]=Kn(tt[10+Jt],et[10+Jt],wt))}let U=new Vt,D=!1,W=1,Y=1;function k(){let b=innerWidth,C=innerHeight,tt=Math.min(devicePixelRatio||1,wn?2.5:2);D=C>b,t.setPixelRatio(tt),t.setSize(b,C,!1),U.set(b*tt,C*tt),W=Math.max(+hl.get("px")||Math.max(1/tt,Math.sqrt(b*C/(wn?13e5:35e5))),.3)*Y,u.size(b,C,W),o.aspect=b/C,o.fov=D?52:40,o.updateProjectionMatrix()}addEventListener("resize",k),k();let K=["\u5165\u53E3","\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8","10\u306E\u3053\u3068\u3070","\u30AC\u30C1\u30E3","\u3067\u304D\u308B\u3053\u3068","\u4ED5\u7D44\u307F","3D\u30D6\u30FC\u30B9","\u5B9F\u7E3E","\u30E2\u30C3\u30C8\u30FC","\u76F8\u8AC7"];Ht("#rail ol").innerHTML=rn.map((b,C)=>`<li><button type="button" data-r="${b.id}" style="--c:${[L.y,L.sky,L.p,L.b,L.r,L.g,L.p,L.y,L.sky,L.r][C]}"><i></i><span>${K[C]}</span></button></li>`).join(""),Ht("#rail").addEventListener("click",b=>{let C=b.target.closest("[data-r]");C&&at(C.dataset.r)});let Z="title",ot=0,rt=0,ut=0,lt=0,dt=0,Ct=0,Mt=null,Gt=null,ft=0,Rt=!1,Ft=0,Ot=0,bt={},Pt={on:!1,x:0,y:0,sx:0,sy:0,id:null,m:0},oe=0,Nt=()=>{Ht("#h-s").textContent=("00000"+dt).slice(-5),Ht("#h-w").textContent=Ct+"/10"};Nt();let le=(b,C="")=>{let tt=document.createElement("p");tt.className=C,tt.innerHTML=b,Ht("#toast").append(tt),setTimeout(()=>tt.classList.add("x"),2300),setTimeout(()=>tt.remove(),2800)},ue=(b,C,tt="")=>`<div class="win ${tt}"><div class="tb"><button type="button" class="cl" data-x aria-label="\u3068\u3058\u308B"></button><b>${b}</b></div><div class="bd">${C}</div></div>`,ie=b=>b=="#contact"?'data-go="contact" href="#contact"':`href="${pn(b)}" target="_blank" rel="noopener"`,Pe={manifesto:()=>ue("MANIFESTO.TXT",'<div class="mf"><h2>Here\u2019s to<br>the manias.</h2><p>\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001<br>\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002</p><p>\u3046\u307E\u304F\u3044\u304B\u306A\u304B\u3063\u305F\u591C\u3082\u3001<br>\u300C\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046\u300D\u3068\u30E1\u30E2\u3092\u6B8B\u3059\u4EBA\u305F\u3061\u3002</p><p>\u79C1\u305F\u3061\u306F\u3001\u305D\u3046\u3044\u3046\u30DE\u30CB\u30A2\u3067\u3044\u305F\u3044\u3002<br>\u305D\u3057\u3066\u3001\u3042\u306A\u305F\u306E\u4F1A\u793E\u306B\u3082\u3001<br>\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u3092\u3002</p><p class="en">Stay hungry, Stay mania.</p></div>',"dk"),words:()=>ue("10_words.app",`<h2 class="en">Working with 10 words.</h2><ol class="wd">${Zs.map((b,C)=>`<li style="--c:${[L.b,L.y,L.r,L.g,L.p][C%5]}"><small>No.${C+1} ${b[0]}</small><b>${pn(b[1]).replace(`
`," ")}</b><span>${b[2]}</span></li>`).join("")}</ol>`,"wide"),gacha:()=>ue("mania_gacha.app",'<div class="gc"><p class="px">AI\u3067\u3067\u304D\u308B\u3053\u3068\u3001\u30AC\u30C1\u30E3\u30671\u3064\u3002</p><div id="gr" class="gr"><small>PRESS START</small><b>\u30CF\u30F3\u30C9\u30EB\u3092\u3001\u307E\u308F\u3057\u3066\u307F\u3088\u3046</b><span>\u4F55\u304C\u51FA\u308B\u304B\u306F\u3001\u304A\u697D\u3057\u307F\u3002</span></div><button type="button" class="btn y" data-spin>\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059</button></div>',"side"),live:()=>ue("mania_daily.log",`<h2 class="mc">\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067<br>\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002</h2><p class="px">01 SNS\u306E\u6295\u7A3F\u3065\u304F\u308A \uFF0F 02 \u55B6\u696D\u306E\u4E0B\u66F8\u304D \uFF0F 03 \u6570\u5B57\u306E\u307E\u3068\u3081</p><ul class="lg">${Zr.map((b,C)=>`<li style="animation-delay:${C*.09}s"><i>${b[0]}</i><span>${b[1]}</span><b class="${b[2]=="\u8981\u78BA\u8A8D"?"y":""}">${b[2]}</b></li>`).join("")}</ul><p class="nt">\u753B\u9762\u306F\u30A4\u30E1\u30FC\u30B8\u3067\u3059</p>`,"dk"),booth:()=>ue("booth3d.app \u2014 \u5C55\u793A\u4F1A\u30D6\u30FC\u30B9 A\u30FBB\u30FBC\u6848",'<div class="bt3"><button type="button" class="pl" data-booth><img src="img/booth-3d.jpg" alt="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u306E3D\u30E2\u30C7\u30EB"><span>\u25B6 3D\u3092\u52D5\u304B\u3059</span></button></div><p>\u5CF6\u5C0F\u9593\u30FB\u89D2\u5C0F\u9593\u30FB\u4E26\u5217\u5C0F\u9593\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\uFF08\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u306F\u67B6\u7A7A\u306E\u898B\u672C\u3067\u3059\uFF09</p><p><a class="btn" href="https://aimania.tech/booth/" target="_blank" rel="noopener">\u5168\u753B\u9762\u3067\u958B\u304F \u2197</a></p>',"wide"),contact:()=>ue(innerWidth<760?"contact.app":"contact.app \u2014 \u3054\u76F8\u8AC7\u30FB\u304A\u898B\u7A4D\u308A\u306F\u7121\u6599\u3067\u3059",Ht("#t-form").innerHTML,"wide"),map:()=>ue("WORLD MAP",`<nav class="mp">${rn.map((b,C)=>`<button type="button" data-warp="${b.id}" class="${C==Ot?"on":""}"><i style="--c:${[L.y,L.sky,L.p,L.b,L.r,L.g,L.p,L.y,L.sky,L.r][C]}"></i><small>${b.n}</small><b>${b.t}</b><span>${pn(b.e)}</span></button>`).join("")}</nav><p class="ft2"><button type="button" data-open="list">\u5B9F\u7E3E\u3092\u4E00\u89A7\u3067\u898B\u308B</button><a href="${K0}">\u3075\u3064\u3046\u306E\u30B5\u30A4\u30C8\u3067\u898B\u308B</a><a href="mailto:info@aimania.tech">info@aimania.tech</a></p>`,"wide"),list:()=>ue("works.app",`<h2 class="en">All works.</h2><div class="wl">${Jn.map(b=>`<button type="button" data-open="w-${b.id}">${b.i?`<img src="img/${b.i}" alt="" loading="lazy">`:"<em>AUTO POST \u25CF</em>"}<small>${b.k} ${b.y}</small><b>${pn(b.t)}</b><span>${pn(b.s)}</span></button>`).join("")}</div>`,"wide"),help:()=>ue("HOW TO PLAY",`<dl class="hp"><dt>\u3042\u308B\u304F</dt><dd>${wn?"\u753B\u9762\u3092\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3002\u884C\u304D\u305F\u3044\u6240\u3092\u30BF\u30C3\u30D7\u3067\u3082":"\u77E2\u5370\u30AD\u30FC \u307E\u305F\u306F W A S D\u3002\u884C\u304D\u305F\u3044\u6240\u3092\u30AF\u30EA\u30C3\u30AF\u3067\u3082"}</dd><dt>\u3059\u3059\u3080</dt><dd>${wn?"\u53F3\u4E0B\u306E\u300C\u3059\u3059\u3080\u300D\u3092\u9577\u62BC\u3057":"\u30DE\u30A6\u30B9\u306E\u30DB\u30A4\u30FC\u30EB\uFF08\u30B9\u30AF\u30ED\u30FC\u30EB\uFF09"}</dd><dt>\u306F\u3044\u308B</dt><dd>${wn?"\u51FA\u3066\u304D\u305F\u672D\u3092\u30BF\u30C3\u30D7":"\u672D\u3092\u30AF\u30EA\u30C3\u30AF \u307E\u305F\u306F Enter"}</dd><dt>\u30B8\u30E3\u30F3\u30D7</dt><dd>${wn?"\u300C\u30B8\u30E3\u30F3\u30D7\u300D\u30DC\u30BF\u30F3":"\u30B9\u30DA\u30FC\u30B9\u30AD\u30FC"}</dd><dt>\u3064\u304E\u3078</dt><dd>\u300C\u3064\u304E\u3078\u300D\u3092\u62BC\u3059\u3068\u3001\u6B21\u306E\u5834\u6240\u307E\u3067\u81EA\u52D5\u3067\u6B69\u304D\u307E\u3059</dd><dt>\u307B\u308B</dt><dd>${wn?"\u5DE6\u306E\u300C\u307B\u308B\u300D\u3092\u3048\u3089\u3093\u3067\u3001\u30D6\u30ED\u30C3\u30AF\u3092\u30BF\u30C3\u30D7":"\u5DE6\u306E\u300C\u307B\u308B\u300D\u3092\u3048\u3089\u3093\u3067\u3001\u30D6\u30ED\u30C3\u30AF\u3092\u30AF\u30EA\u30C3\u30AF\uFF08\u62BC\u3057\u3064\u3065\u3051\u308B\u3068\u9023\u7D9A\uFF09"}</dd><dt>\u7F6E\u304F</dt><dd>${wn?"\u5DE6\u306E\u9053\u5177\u304B\u3089\u7D20\u6750\u3092\u3048\u3089\u3093\u3067\u3001\u30BF\u30C3\u30D7":"\u5DE6\u306E\u9053\u5177\u304B\u3089\u7D20\u6750\u3092\u3048\u3089\u3093\u3067\u30AF\u30EA\u30C3\u30AF\u3002\u53F3\u30AF\u30EA\u30C3\u30AF\u3067\u3082\u7F6E\u3051\u307E\u3059"}</dd><dt>CODE</dt><dd>\u53F3\u4E0B\u306E\u30B9\u30A4\u30C3\u30C1\u3067\u3001\u4E16\u754C\u306F\u305C\u3093\u3076\u30B3\u30FC\u30C9\u306B\u3002</dd></dl>`),clear:()=>ue("STAGE CLEAR",`<div class="mf c"><h2>Stay hungry,<br>Stay mania.</h2><p class="px">SCORE ${("00000"+dt).slice(-5)}\u3000WORDS ${Ct}/10</p><p>\u6700\u5F8C\u307E\u3067\u6B69\u3044\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002<br>\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002</p><p><button type="button" class="btn y" data-open="contact">\u30D5\u30A9\u30FC\u30E0\u3067\u76F8\u8AC7\u3059\u308B</button> <button type="button" class="btn lt" data-x>\u3082\u3046\u5C11\u3057\u6B69\u304F</button></p></div>`,"dk")};$r.forEach(b=>Pe[b.id]=()=>ue(b.en,`<div class="sv" style="--c:${b.c}"><h2 class="mc">${b.ja}</h2><ul>${b.li.map(C=>`<li><b>${C[0]}</b><span>${C[1]}</span></li>`).join("")}</ul><p><button type="button" class="btn" data-open="contact">\u76F8\u8AC7\u3059\u308B \u2192</button></p></div>`,"side")),Jn.forEach((b,C)=>Pe["w-"+b.id]=()=>{let tt=Jn[(C+Jn.length-1)%Jn.length],et=Jn[(C+1)%Jn.length];return`<div class="wkp"><div class="hd"><button type="button" data-open="w-${tt.id}">\u25C0 \u524D\u3078</button><p><small>${b.k} ${b.y}</small></p><button type="button" data-open="w-${et.id}">\u6B21\u3078 \u25B6</button></div><h2>${pn(b.t)}</h2><p class="sb">${pn(b.s)}</p>${b.yt?`<button type="button" class="ph" data-yt="${b.yt}"><img src="img/${b.i}" alt="${pn(b.t)} ${pn(b.s)}"><span>\u25B6 \u518D\u751F</span></button>`:b.i?`<div class="ph ${/confid|game|video|app/.test(b.i)?"fit":""}"><img src="img/${b.i}" alt="${pn(b.t)} ${pn(b.s)}"></div>`:`<div class="ph au">${Array.from({length:9},(wt,mt)=>`<i style="--c:${[L.y,L.p,L.sky,L.g,L.r,L.b,"#fff",L.y,L.g][mt]};--d:${mt*.12}s"></i>`).join("")}<span>AUTO POST \u25CF</span></div>`}<p class="ac"><a class="btn y" ${ie(b.u)}>${b.a} ${b.u[0]=="#"?"\u2192":"\u2197"}</a><button type="button" class="btn lt" data-open="list">\u5B9F\u7E3E\u306E\u4E00\u89A7</button><button type="button" class="btn lt" data-x>\u8857\u306B\u3082\u3069\u308B</button></p></div>`});let Se=null,de=null;function ce(b){if(de&&de.w)return;if(rd||b.id=="gacha"||b.id=="contact"){Ee(b.id);return}let C=b.work&&x.spots.find(mt=>mt.id==b.work),tt=C&&C.m,et=new X,wt=new X;if(tt){et.copy(tt.position),wt.set(0,0,1).applyQuaternion(tt.quaternion);let mt=tt.geometry.parameters,Jt=Math.tan(o.fov*Math.PI/360);wt.multiplyScalar(Math.max(mt.height/(2*Jt),mt.width/(2*Jt*o.aspect))*1.12)}else{let mt=Math.sign(b.x-Wt(b.z));et.set(b.x,ze(b.z)+5,b.z),wt.set(-mt*3,3.5,D?26:17)}de={p:b,c:et,e:wt.add(et),w:1},Ne.fx("jump"),setTimeout(()=>{de&&(de.w=0),Ee(b.id)},620)}function Ee(b,C){if(!Pe[b])return;J&&St(!1);let tt=Ht("#panel");Mt||(Se=document.activeElement),Mt=b,tt.innerHTML='<div class="sh" data-x></div>'+Pe[b](),tt.className="on "+(b.startsWith("w-")?"work":"")+(b=="gacha"?" clearbg":""),document.body.classList.add("pn"),Ne.fx("open"),dt+=50,Nt(),I.find(mt=>mt.id==b)&&!C&&(p.auto=null,oe=0),b=="contact"&&_t();let wt=tt.querySelector(".cl,.hd button");wt&&wt.focus({preventScroll:!0});try{history.replaceState(null,"","#"+b)}catch{}}function Te(){if(Mt){Mt=null,Ht("#panel").className="",document.body.classList.remove("pn"),setTimeout(()=>{Mt||(Ht("#panel").innerHTML="")},260);try{history.replaceState(null,"",location.pathname+location.search)}catch{}Se&&Se.focus&&Se.focus({preventScroll:!0})}}Ht("#panel").addEventListener("click",b=>{let C=b.target.closest("[data-x],[data-open],[data-warp],[data-go],[data-spin],[data-booth],[data-yt]");if(!C)return;let tt=C.dataset;"x"in tt?Te():tt.open?Ee(tt.open):tt.warp?at(tt.warp):tt.go?(b.preventDefault(),Ee("contact")):"spin"in tt?Xe():"booth"in tt?C.outerHTML='<iframe src="https://aimania.tech/booth/" title="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B93D" allow="fullscreen"></iframe>':tt.yt&&(C.outerHTML=`<div class="ph"><iframe src="https://www.youtube-nocookie.com/embed/${tt.yt}?autoplay=1" title="\u6620\u50CF" allow="autoplay;fullscreen;encrypted-media" allowfullscreen></iframe></div>`)});let ke=0,He=-1;function Xe(){if(ke)return;ke=.001,Ne.fx("gacha");let b=Ht("#gr");b&&(b.className="gr go")}function M(b){let C=x.gacha;if(!ke){C.balls.forEach((et,wt)=>{et.position.y=et.userData.p.y});return}ke+=b;let tt=ke;if(C.knob.rotation.z=-ul(0,1.1,tt)*Math.PI*2,C.balls.forEach((et,wt)=>{let mt=ul(0,.2,tt)*(1-ul(1,1.4,tt));et.position.y=et.userData.p.y+Math.abs(Math.sin(tt*14+wt*2.1))*1.3*mt,et.rotation.x+=b*6*mt}),tt>1.1&&!C.drop.visible){He=(He+1+(Math.random()*(Yr.length-1)|0))%Yr.length;let et=C.cg(Yr[He][4]);C.drop.geometry.dispose(),C.drop.geometry=et.geometry,C.drop.visible=!0}if(C.drop.visible){let et=Sn((tt-1.1)/.9,0,1);C.drop.position.set(C.pos.x+1.9,1.9+Math.abs(Math.cos(et*Math.PI*2.5))*2.4*(1-et)+.4,C.pos.z+3.6+et*3.4),C.drop.rotation.x=et*9,C.drop.scale.setScalar(1+et*.5)}if(tt>2.1){let et=Yr[He];ke=0,C.drop.visible=!1,Ne.fx("get"),lt=.5,$(C.pos.x+1.9,2.4,C.pos.z+7,40);let wt=Ht("#gr");wt&&(wt.className="gr get",wt.style.setProperty("--c",et[4]),wt.innerHTML=`<em>${et[0]}</em><small>GET! \uFF0F ${et[1]}</small><b>${et[2]}</b><span>${et[3]}</span><button type="button" class="btn lt" data-open="contact">\u3053\u308C\u306B\u3064\u3044\u3066\u76F8\u8AC7\u3059\u308B \u2192</button>`),dt+=500,Nt()}}let F=220,N=new li(new Be(.26,.26,.26),new Ge,F),z=[];{let b=new Bt,C=new ae().makeScale(0,0,0);for(let tt=0;tt<F;tt++)N.setColorAt(tt,b.set([L.b,L.y,L.r,L.g,L.p][tt%5])),N.setMatrixAt(tt,C),z.push({l:0});N.frustumCulled=!1,a.add(N)}let B=0,q=new Bt;function $(b,C,tt,et,wt=1,mt){for(let Jt=0;Jt<et;Jt++){let Kt=z[B=(B+1)%F];N.setColorAt(B,q.set(mt||[L.b,L.y,L.r,L.g,L.p][B%5])),N.instanceColor.needsUpdate=!0,Kt.x=b,Kt.y=C,Kt.z=tt;let Re=Math.random()*6.28,jt=2+Math.random()*6*wt;Kt.vx=Math.cos(Re)*jt,Kt.vz=Math.sin(Re)*jt,Kt.vy=4+Math.random()*9*wt,Kt.l=1.2+Math.random(),Kt.gy=mt?C-1.4:null}}let G=new ae,y=new je,_=new un,P=new X,j=new X;function H(b,C){for(let tt=0;tt<F;tt++){let et=z[tt];if(et.l<=0&&!et.z0)continue;et.l-=b,et.vy-=18*b,et.x+=et.vx*b,et.y+=et.vy*b,et.z+=et.vz*b;let wt=(et.gy==null?ze(et.z):et.gy)+.14;et.y<wt&&(et.y=wt,et.vy*=-.3,et.vx*=.6,et.vz*=.6);let mt=et.l>0?Math.min(1,et.l*2):0;et.z0=mt>0,G.compose(j.set(et.x,et.y,et.z),y.setFromEuler(_.set(C*5+tt,C*4+tt,0)),P.setScalar(mt)),N.setMatrixAt(tt,G)}N.instanceMatrix.needsUpdate=!0}function at(b){J&&St(!1);let C=rn.find(et=>et.id==b);if(!C)return;Te(),Ne.fx("open");let tt=Ht("#wipe");tt.className="go",setTimeout(()=>{p.z=C.z,p.x=Wt(C.z),p.y=ze(C.z),p.a=0,p.vy=0,oe=0,Z=="title"&&nt(!1,!0),it(),tt.className="back",setTimeout(()=>tt.className="",520)},420)}let ct=!0,it=()=>{ct=!0};function nt(b,C){Z=="title"&&(Z="play",document.body.classList.add("play"),Ht("#boot").classList.add("bye"),b&&(Ne.start(),gt()),ft=performance.now(),vt=C?1:0,C||(setTimeout(()=>le(wn?"\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u6B69\u3051\u307E\u3059":"\u77E2\u5370\u30AD\u30FC\u30FB\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u3001\u5965\u3078","hp"),1700),setTimeout(()=>le(wn?"\u884C\u304D\u305F\u3044\u6240\u3092\u30BF\u30C3\u30D7\u3002\u5DE6\u306E\u9053\u5177\u3067\u3001\u307B\u308B\u30FB\u7F6E\u304F\u3082":"\u884C\u304D\u305F\u3044\u6240\u3092\u30AF\u30EA\u30C3\u30AF\u3002\u5DE6\u306E\u9053\u5177\u3067\u3001\u307B\u308B\u30FB\u7F6E\u304F\u3082","hp"),4600)))}let gt=()=>{Ht("#snd").classList.toggle("on",Ne.on),Ht("#snd").setAttribute("aria-pressed",Ne.on),Ht("#snd span").textContent=Ne.on?"ON":"OFF"},vt=0;Ht("#go").addEventListener("click",()=>nt(Ht("#se").checked)),Ht("#snd").addEventListener("click",()=>{Ne.on?Ne.stop():Ne.start(),gt()}),Ht("#mapb").addEventListener("click",()=>St(!J)),jr("[data-ov]").forEach(b=>b.addEventListener("click",()=>{let C=b.dataset.ov;St(!1),C!="x"&&Ee(C)})),Ht("#helpb").addEventListener("click",()=>Ee("help")),Ht("#cta").addEventListener("click",()=>{Z=="title"&&nt(!1,!0),Ee("contact")}),Ht("#logo").addEventListener("click",()=>at("start")),Ht("#code").addEventListener("click",()=>O(!ot));function O(b){ot=b?1:0,Ht("#code").classList.toggle("on",!!ot),Ht("#code").setAttribute("aria-checked",!!ot),Ht("#code b").textContent=ot?"ON":"OFF",document.body.classList.toggle("codeon",!!ot),Ne.fx("code"),rt=1,ot&&(ut=0)}let ht={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"},xt=b=>/INPUT|TEXTAREA|SELECT/.test(b.target.tagName);addEventListener("keydown",b=>{if(b.key=="Escape"){J?St(!1):Te();return}if(!(xt(b)||b.metaKey||b.ctrlKey||b.altKey)){if(Z=="title"){b.key=="Enter"&&document.activeElement==document.body&&nt(Ht("#se").checked);return}if(Mt){Mt.startsWith("w-")&&(b.key=="ArrowLeft"||b.key=="ArrowRight")&&(jr("#panel .hd button")[b.key=="ArrowLeft"?0:1].click(),b.preventDefault());return}ht[b.code]?(bt[ht[b.code]]=1,oe=0,b.preventDefault()):b.code=="Space"&&!/BUTTON|A/.test(document.activeElement.tagName)?(yt(),b.preventDefault()):b.key=="Enter"&&Gt&&!J&&!/BUTTON|A/.test(document.activeElement.tagName)?(ce(Gt),b.preventDefault()):b.key=="m"?St(!J):b.key=="c"?O(!ot):b.key>="1"&&b.key<="9"&&Un(+b.key-1)}}),addEventListener("keyup",b=>{ht[b.code]&&(bt[ht[b.code]]=0)}),addEventListener("blur",()=>{Et=!1;for(let b in bt)bt[b]=0;Pt.on=!1});function yt(){p.y<=(p.g||0)+.08&&(p.vy=9.6,Ne.fx("jump"))}addEventListener("wheel",b=>{if(Z=="title"){b.deltaY>20&&nt(Ht("#se").checked);return}if(Mt||J)return;let C=Sn(b.deltaY*(b.deltaMode?30:1),-240,240);oe=Sn(oe+C*.028,-26,26)},{passive:!0}),i.addEventListener("pointerdown",b=>{if(!(Z!="play"||Mt||J||de)){if(b.pointerType=="mouse"){Fe=b.clientX,Qe=b.clientY,Et=b.button==2?2:Ut?1:!1,Bi=.32,zi(Fe,Qe,b.button==2,!0);return}Pt.on=!0,Pt.id=b.pointerId,Pt.sx=b.clientX,Pt.sy=b.clientY,Pt.x=Pt.y=Pt.m=0;try{i.setPointerCapture(b.pointerId)}catch{}}}),i.addEventListener("pointermove",b=>{if(!Pt.on||b.pointerId!=Pt.id)return;let C=b.clientX-Pt.sx,tt=b.clientY-Pt.sy,et=Math.hypot(C,tt);if(Pt.m=Math.max(Pt.m,et),et<8){Pt.x=Pt.y=0;return}let wt=Math.min(1,et/60);Pt.x=C/et*wt,Pt.y=tt/et*wt,oe=0;let mt=Ht("#joy");mt.style.transform=`translate(${Pt.sx-55}px,${Pt.sy-55}px)`,mt.classList.add("on"),mt.firstElementChild.style.transform=`translate(${Pt.x*34}px,${Pt.y*34}px)`}),addEventListener("pointerup",()=>Et=!1);let At=b=>{if(Pt.on){if(Pt.on=!1,Ht("#joy").classList.remove("on"),Pt.m<8){let C=null,tt=34;I.forEach(et=>{if(et.sx==null||!et.vis)return;let wt=Math.hypot(et.sx-b.clientX,et.sy+40-b.clientY);wt<tt&&(tt=wt,C=et)}),C?ce(C):zi(b.clientX,b.clientY,!1,!0)}Pt.x=Pt.y=0}};i.addEventListener("pointerup",At),i.addEventListener("pointercancel",At);let It=0,Yt=Ht("#fwd");["pointerdown"].forEach(b=>Yt.addEventListener(b,C=>{It=1,C.preventDefault()})),["pointerup","pointercancel","pointerleave"].forEach(b=>Yt.addEventListener(b,()=>It=0)),Ht("#jmp").addEventListener("pointerdown",b=>{b.preventDefault(),yt()});function _t(){let b=Ht("#panel form"),C=et=>b.elements[et].value.trim(),tt=Ht("#panel .msg");b.addEventListener("submit",et=>{if(et.preventDefault(),C("_honey"))return;let wt=b.querySelector("[type=submit]");wt.disabled=!0,wt.textContent="\u9001\u4FE1\u4E2D\u2026";let mt="\u304A\u540D\u524D: "+C("name")+`
\u4F1A\u793E\u540D: `+(C("org")||"\uFF08\u672A\u8A18\u5165\uFF09")+`
\u30E1\u30FC\u30EB: `+C("mail")+`
\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9: `+C("kind")+`
\u5E0C\u671B\u6642\u671F: `+C("when")+`

\u3054\u76F8\u8AC7\u5185\u5BB9:
`+(C("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"),Jt=()=>{wt.disabled=!1,wt.textContent="\u9001\u4FE1\u3059\u308B \u2192",tt.className="msg ng",tt.innerHTML=`\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u304A\u624B\u6570\u3067\u3059\u304C <a href="mailto:info@aimania.tech?subject=${encodeURIComponent("AI mania inc. \u3078\u306E\u3054\u76F8\u8AC7")}&body=${encodeURIComponent(mt)}">info@aimania.tech</a> \u3078\u30E1\u30FC\u30EB\u3067\u304A\u9001\u308A\u304F\u3060\u3055\u3044\u3002`};fetch("https://formsubmit.co/ajax/info@aimania.tech",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"\u3010AI mania inc.\u3011\u3054\u76F8\u8AC7\uFF08"+C("kind")+"\uFF09",_template:"table",_captcha:"false",\u304A\u540D\u524D:C("name"),\u4F1A\u793E\u540D:C("org")||"\uFF08\u672A\u8A18\u5165\uFF09",email:C("mail"),\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9:C("kind"),\u5E0C\u671B\u6642\u671F:C("when"),\u3054\u76F8\u8AC7\u5185\u5BB9:C("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"})}).then(Kt=>Kt.json()).then(Kt=>{Kt&&String(Kt.success)=="true"?(b.hidden=!0,tt.className="msg ok",tt.textContent="\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u3054\u76F8\u8AC7\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30E1\u30FC\u30EB\u3067\u3054\u9023\u7D61\u3057\u307E\u3059\u3002",Ne.fx("clear")):Jt()}).catch(Jt)})}let ee=[[Xt.brick,"#D8573F","\u308C\u3093\u304C"],[Xt.plank,"#C08A50","\u6728\u306E\u677F"],[Xt.stone,"#9A9DA4","\u77F3"],[Xt.grass,"#7DB046","\u8349"],[Xt.glass,"#BFE6F5","\u30AC\u30E9\u30B9"],[Xt.con,L.y,"\u9EC4"],[Xt.con,L.b,"\u9752"]],Ut=0,Et=!1,ne=2,Fe=0,Qe=0,Bi=0,di=0,Qr=-9,Ks=(b,C)=>"#"+new Bt(b).multiplyScalar(C).getHexString(),js=b=>`<svg viewBox="0 0 24 24"><path d="M12 2l9 5-9 5-9-5z" fill="${b}"/><path d="M3 7l9 5v10l-9-5z" fill="${Ks(b,.62)}"/><path d="M21 7l-9 5v10l9-5z" fill="${Ks(b,.38)}"/></svg>`;Ht("#tools").innerHTML=`<button type="button" class="on" aria-label="\u3042\u308B\u304F"><svg viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-3 7z" fill="#FFD21F" stroke="#1D1D1F"/></svg><span>\u3042\u308B\u304F</span></button><button type="button" aria-label="\u307B\u308B"><svg viewBox="0 0 24 24"><path d="M4 21l-1-1L14 8l2 2z" fill="#B07A45"/><path d="M7 3c6-1 12 4 14 13l-2 1C16 10 12 7 6 6z" fill="#7CCBEE" stroke="#1D1D1F"/></svg><span>\u307B\u308B</span></button><button type="button" class="mo" aria-label="\u30D6\u30ED\u30C3\u30AF\u3092\u7F6E\u304F">${js(L.y)}<span>\u304A\u304F</span></button>`+ee.map(b=>`<button type="button" aria-label="${b[2]}\u3092\u7F6E\u304F">${js(b[1])}<span>${b[2]}</span></button>`).join("");let Un=b=>{Ut=b,b>1&&(ne=b),jr("#tools button:not(.mo)").forEach((C,tt)=>C.classList.toggle("on",b==tt)),Ht("#tools").classList.toggle("open",b>1)};Ht("#tools").addEventListener("click",b=>{let C=b.target.closest("button");C&&(C.classList.contains("mo")?Un(Ut>1?0:ne):Un(jr("#tools button:not(.mo)").indexOf(C)))});let bn=new qe;{let b=new Pn({color:new Bt(1.6,1.6,1.6)});for(let C=0;C<3;C++)for(let tt=-1;tt<2;tt+=2)for(let et=-1;et<2;et+=2){let wt=new me(new Be(C==0?1.06:.05,C==1?1.06:.05,C==2?1.06:.05),b);wt.position.setComponent((C+1)%3,tt*.515),wt.position.setComponent((C+2)%3,et*.515),bn.add(wt)}bn.visible=!1,a.add(bn)}{let b=new qe,C=wt=>new Ge({color:wt}),tt=new me(new Be(.12,1.25,.12),C("#8A5A36")),et=new me(new Be(.16,.2,1),C("#7CCBEE"));et.position.y=.6,b.add(tt,et),b.position.set(0,.25,.42),b.rotation.x=.7,b.traverse(wt=>wt.castShadow=!0),S.userData.ar[1].add(b)}let An=new Lr,Qs=new Vt;function Ai(b,C){Qs.set(b/innerWidth*2-1,1-C/innerHeight*2),An.setFromCamera(Qs,o);let tt=x.yard.ray(An.ray.origin,An.ray.direction,p.z,{z:p.z+2,y:p.y+2.4}),et=null,wt=tt?tt.t+.6:1e9;if(x.spots.forEach(Jt=>{if(!Jt.m||!Jt.m.visible||Math.abs(Jt.z-p.z)>50)return;let Kt=An.intersectObject(Jt.m)[0];Kt&&Kt.distance<wt&&(wt=Kt.distance,et=Jt)}),et)return{spot:et};if(!tt)return null;let mt=x.yard.cell(tt);return{h:tt,c:mt,ok:mt.c.distanceTo(E.set(p.x,p.y+1,p.z))<13.5}}function zi(b,C,tt,et){let wt=Ai(b,C);if(wt){if(wt.spot){if(et){let mt=I.find(Jt=>Jt.work==wt.spot.id);mt&&ce(mt)}return}if(Ut==0&&!tt){if(et){let mt=wt.h.t;p.auto={x:An.ray.origin.x+An.ray.direction.x*mt,z:An.ray.origin.z+An.ray.direction.z*mt,s:0},oe=0,$(p.auto.x,An.ray.origin.y+An.ray.direction.y*mt,p.auto.z,5,.25,"#FFD21F")}return}if(!wt.ok){et&&T-Qr>3&&(Qr=T,le("\u3082\u3046\u5C11\u3057\u8FD1\u3065\u304F\u3068\u3001\u3055\u308F\u308C\u307E\u3059"));return}if(di=1,p.a=Math.atan2(wt.c.c.x-p.x,wt.c.c.z-p.z),Ut==1&&!tt){let mt=x.yard.dig(wt.h);x.yard.mow(mt.c.x,mt.c.y+.5,mt.c.z),Ne.fx("dig"),$(mt.c.x,mt.c.y,mt.c.z,14,.42,mt.m==Xt.grass?"#8C5E3A":mt.col),dt+=10,mt.m==Xt.gem&&(dt+=300,Ne.fx("get"),$(mt.c.x,mt.c.y,mt.c.z,26,.8,mt.col),le("\u5149\u308B\u77F3\u3092\u898B\u3064\u3051\u305F\uFF01\u3000+300")),Nt()}else{let mt=ee[(Ut>1?Ut:ne)-2],Jt=wt.c.nr,Kt=wt.c.c.clone(),Re=wt.c.sz,jt=Math.abs(Jt.x)>.7?Re[0]:Math.abs(Jt.y)>.7?Re[1]:Re[2];if(Kt.addScaledVector(Jt,jt/2+.5),Math.abs(Kt.x-p.x)<.95&&Math.abs(Kt.z-p.z)<.95&&Kt.y>p.y-.4&&Kt.y<p.y+2.2)return;x.yard.add({x:Kt.x,y:Kt.y,z:Kt.z,w:1,h:1,d:1,c:mt[1],m:mt[0],g:0}),Ne.fx("put"),dt+=10,Nt()}}}document.addEventListener("click",b=>{let C=b.target.closest("button");C&&b.detail>0&&!C.closest("#panel")&&C.blur()}),i.addEventListener("contextmenu",b=>b.preventDefault()),addEventListener("pointermove",b=>{Fe=b.clientX,Qe=b.clientY,b.pointerType=="mouse"&&(bn._m=b.target==i)});let is=0;function ki(b){if(di=Math.max(0,di-b*4.5),Et&&Z=="play"&&!Mt&&!J&&(Bi-=b,Bi<=0&&(Bi=.2,zi(Fe,Qe,Et==2,!1))),is-=b,is<=0&&(is=.045,bn.visible=!1,bn._m&&Z=="play"&&!Mt&&!J&&!de)){let C=Ai(Fe,Qe);i.style.cursor=C&&C.spot||Ut==0?"pointer":C&&C.ok?"crosshair":"",C&&C.ok&&Ut&&(bn.visible=!0,bn.position.copy(C.c.c),bn.quaternion.copy(C.c.q),bn.scale.set(...C.c.sz.map(tt=>Math.max(tt,.12))))}}let ta=new X,tr=new X,jn=new X,fi=new X,dl=(b,C)=>J||Math.abs(b-p.z+8)<C,ea=0,er=0;addEventListener("pointermove",b=>{ea=b.clientX/innerWidth-.5,er=b.clientY/innerHeight-.5});let T=0,V=performance.now(),J=!1,Q=[17,11,8,17,14,15,10,15,8,19],st=rn.map((b,C)=>{let tt=document.createElement("button");tt.type="button",tt.className="pin ovp"+(C%2?" dn":""),tt.innerHTML=`<small>${b.n}</small><span>${b.t}</span>`,tt.style.setProperty("--c",[L.y,L.sky,L.p,L.b,L.r,L.g,L.p,L.y,L.sky,L.r][C]),tt.addEventListener("click",()=>{St(!1),at(b.id)}),Ht("#tags").append(tt);let et=[-6,-33,-60,-95,-121,-144,-158,-203,-250,-279][C];return{b:tt,s:b,z:et,i:C}});function St(b){b!=J&&(b&&(Te(),Z=="title"&&nt(!1,!0)),J=b,oe=0,document.body.classList.toggle("ov",b),Ne.fx("open"),Ht("#mapb").textContent=b?"\u3082\u3069\u308B":"\u5168\u4F53\u56F3",Nt())}function zt(){st.forEach(b=>{let C=J;if(C){let tt=b.i%2,et=D;E.set(Wt(b.z)+(et?tt?19:-19:tt?20:0),ze(b.z)+(et?2:tt?-6:Q[b.i]+3),b.z).project(o);let wt=(E.x*.5+.5)*innerWidth,mt=(-E.y*.5+.5)*innerHeight,Jt=(b.b.offsetWidth||120)/2+6;b.b.style.transform=`translate(${Sn(wt,Jt,innerWidth-Jt)|0}px,${mt+(tt&&!et?16:-12)|0}px) translate(-50%,${tt&&!et?0:-100}%)`}b.b._v!=C&&(b.b._v=C,b.b.classList.toggle("on",C),b.b.tabIndex=C?0:-1),b.b.classList.toggle("nr",C&&b.i==Ot)})}function Tt(b){T+=b;let C=T,tt=0,et=0;if(Z=="play"&&!Mt&&!J&&!de&&vt>.35&&(tt=(bt.r||0)-(bt.l||0)+Pt.x,et=(bt.d||0)-(bt.u||0)+Pt.y-It,!tt&&!et&&Math.abs(oe)>.2)){let pt=Math.sign(oe);et=-pt*Sn(Math.abs(oe)/3,.4,1.5);let ge=Wt(p.z-pt*2);tt=Sn((ge-p.x)*.6,-.8,.8),oe-=pt*Math.min(Math.abs(oe),Math.abs(et)*8.6*b)}if(p.auto&&Z=="play"&&!Mt&&!J&&!de)if(tt||et)p.auto=null;else{let pt=p.auto,ge=pt.far?Math.max(pt.z,p.z-4):pt.z,Tn=(pt.far?Wt(p.z-4):pt.x)-p.x,En=ge-p.z,mn=Math.hypot(Tn,En);if((pt.far?p.z-pt.z:mn)<.5)p.auto=null;else{let Gi=pt.far?1.9:1.35;tt=Tn/mn*Gi,et=En/mn*Gi,pt.s=Math.hypot(p.x-(pt.px??1e9),p.z-(pt.pz??1e9))<b*1.2?pt.s+b:0,pt.px=p.x,pt.pz=p.z,pt.s>.35&&pt.s<.35+b*1.5&&yt(),pt.s>1.3&&(p.auto=null)}}let wt=Math.hypot(tt,et);wt>1&&Math.abs(oe)<=.2&&!p.auto&&(tt/=wt,et/=wt);let mt=8.6;p.vx=Kn(p.vx||0,tt*mt,1-Math.exp(-b*10)),p.vz=Kn(p.vz||0,et*mt,1-Math.exp(-b*10));let Jt=x.yard,Kt=Sn(p.x+p.vx*b,-34,34),Re=Sn(p.z+p.vz*b,-296,23);x.solids.forEach(pt=>{if(pt[2]>1.45||pt[3])return;let ge=Kt-pt[0],an=Re-pt[1],Tn=Math.hypot(ge,an),En=pt[2]+.5;Tn<En&&Tn>.01&&(Kt=pt[0]+ge/Tn*En,Re=pt[1]+an/Tn*En)}),Z=="play"&&!Jt.wall(p.x,p.z,p.y)&&(Jt.wall(Kt,p.z,p.y)&&(Kt=p.x),Jt.wall(Kt,Re,p.y)&&(Re=p.z)),p.x=Kt,p.z=Re;let jt=Math.hypot(p.vx,p.vz)/mt,ve=Z=="play"?Jt.floor(p.x,p.z,p.y+1.32):ze(p.z);if(p.vy-=26*b,p.y+=p.vy*b,p.y<ve&&(p.y=p.y<ve-.02&&p.vy<=0?Kn(p.y,ve,1-Math.exp(-b*24)):ve,p.y>ve-.03&&(p.y=ve),p.vy=0),p.g=ve,p.y<ze(p.z)-20){let pt=rn[Ot];p.z=pt.z,p.x=Wt(p.z),p.y=ze(p.z)+7,p.vy=0,oe=0,ct=!0,le("\u304A\u3063\u3068\uFF01\u3000\u5CF6\u304B\u3089\u843D\u3061\u307E\u3057\u305F")}if(jt>.08){let ge=Math.atan2(p.vx,p.vz)-p.a;ge=Math.atan2(Math.sin(ge),Math.cos(ge)),p.a+=ge*(1-Math.exp(-b*12))}S.position.set(p.x,p.y,p.z),S.rotation.y=p.a,p.walk+=b*Math.max(.4,jt),Xc(S,p.walk,jt),p.y>ve+.1?S.userData.ar.forEach((pt,ge)=>pt.rotation.z=(ge?1:-1)*1.2):S.userData.ar.forEach(pt=>pt.rotation.z=0),di>0&&(S.userData.ar[1].rotation.x=-2.3*Math.sin(di*Math.PI)),ki(b),w(p.z),R.forEach((pt,ge)=>{let an=J||Math.abs(pt.z-p.z)<62;if(pt.r.visible=an,!an)return;let Tn=C*.5+pt.o,En=Math.max(0,Math.sin(Tn*1.3));pt.r.position.x=pt.hx+Math.sin(Tn)*1.1,pt.r.position.z=pt.z+Math.cos(Tn*.7)*.8;let mn=Math.hypot(p.x-pt.r.position.x,p.z-pt.r.position.z);pt.r.rotation.y=mn<6?Math.atan2(p.x-pt.r.position.x,p.z-pt.r.position.z):Math.sin(Tn*.6)*1.4,Xc(pt.r,C+pt.o,mn<6?0:.5),pt.d=mn,mn<6?pt.r.position.y=ze(pt.z)+Math.abs(Math.sin(C*6+ge))*.22:pt.r.position.y=ze(pt.z)}),x.coins.forEach((pt,ge)=>{pt.visible&&(pt.rotation.y=C*3+ge*.4,Math.abs(pt.position.z-p.z)<1.3&&Math.abs(pt.position.x-p.x)<1.4&&Math.abs(pt.position.y-p.y-.9)<1.7&&Z=="play"&&(pt.visible=!1,dt+=100,Nt(),Ne.fx("coin"),$(pt.position.x,pt.position.y,pt.position.z,5,.4)))}),x.cards.forEach((pt,ge)=>{!pt.on&&p.z<pt.z+1.6&&Z=="play"&&p.z>pt.z-14&&(pt.on=!0,Ct++,dt+=200,Nt(),Ne.fx("card"),le(`<small>No.${ge+1} ${Zs[ge][0]}</small>${Zs[ge][2]}`,"wd"),Ct==10&&setTimeout(()=>{m.visible=!0,le("10\u306E\u3053\u3068\u3070\u3001\u305C\u3093\u3076\u96C6\u3081\u305F\uFF01\u3000\u738B\u51A0\u3092\u3069\u3046\u305E","big"),Ne.fx("get"),$(p.x,p.y+2,p.z,80,1.2),dt+=1e3,Nt()},900)),pt.t=Kn(pt.t,pt.on?1:0,1-Math.exp(-b*5)),pt.g.rotation.y=pt.ry+pt.t*Math.PI*2*(pt.on,1)-(pt.t<.99&&pt.on,0),pt.g.position.y=2.55+Math.sin(C*1.6+ge)*.1+Math.sin(pt.t*Math.PI)*.8});{let pt=g,ge=Math.atan2(p.x-pt.position.x,p.z-pt.position.z);pt.rotation.y=Z=="title"||J?.86+Math.sin(C*.35)*.1:Kn(pt.rotation.y,ge,1-Math.exp(-b*1.2)),pt.position.y=(Z=="title"?-4:-9)+Math.sin(C*.6)*.5,pt.userData.ar[1].rotation.x=-2.6+Math.sin(C*2.2)*.35*(Z=="title"||J?1:0),pt.userData.ar[1].position.y=1,pt.visible=Z=="title"||J||p.z>-150}x.anim.forEach(pt=>pt(C,b,dl)),M(b),H(b,C),x.clouds.visible=!J,x.clouds.position.x=Math.sin(C*.02)*7;let Ce=D,ye=f.ch*(Ce?1.25:1),Ie=f.cd*(Ce?1.12:1),Je=Wt(p.z-12);if(jn.set(Kn(p.x,Wt(p.z),.55)+ea*2.4,p.y*.8+ze(p.z-4)*.2+ye-er*1.4,p.z+Ie),fi.set(Kn(p.x,Je,.55),p.y+f.cl,p.z-9),Gt&&Gt.id=="gacha"&&Mt=="gacha"&&(jn.set(x.gacha.pos.x+(Ce?0:4),7.4,x.gacha.pos.z+(Ce?33:25)),fi.set(x.gacha.pos.x-(Ce?0:5.2),Ce?2:7,x.gacha.pos.z)),de&&(!de.w&&Mt!=de.p.id?de=null:(jn.copy(de.e),fi.copy(de.c))),J)if(Ce)jn.set(48,205,78),fi.set(0,0,-118);else{let pt=Math.max(1,1.72/o.aspect);jn.set(148*pt,186*pt,28),fi.set(-6,-8,-126)}if(Z=="title"){let pt=rd?0:C*.1;jn.set(Ce?20:33+Math.sin(pt)*4,Ce?30:20+Math.sin(pt*.8)*2,Ce?44:31+Math.cos(pt)*3),fi.set(Ce?-6:-43,Ce?8:4,Ce?-40:-42)}else vt<1&&(vt=Math.min(1,vt+b/1.9));let nr=ct?1:1-Math.exp(-b*(Z=="title"?1.4:vt<1?2.2:J?3.4:de?6.5:4.2));ta.lerp(jn,nr),tr.lerp(fi,nr),ct=!1,o.position.copy(ta),Ft>0&&(Ft-=b,o.position.x+=Math.sin(C*70)*Ft*.3),o.lookAt(tr),o.updateMatrixWorld(),c.color.copy(f.sc),c.intensity=f.si;let Zc=Math.round(p.x/2)*2,Jc=Math.round((p.z-15)/2)*2;c.target.position.set(Zc,p.y,Jc);let fl=f.sd.y<.3?E.copy(f.sd).setY(.32).normalize():f.sd;c.position.set(Zc+fl.x*95,p.y+fl.y*95,Jc+fl.z*95),l.color.copy(f.hc),l.groundColor.copy(f.gc),l.intensity=f.hi,x.shade.night.value=Math.max(f.night,f.sunset*.55),x.shade.time.value=C;let ir=J||de||Z=="title"?1e4:p.z;x.shade.cut.value.set(ir,p.y),x.boards.forEach(pt=>pt.visible=pt.position.z<ir+4.5),x.cards.forEach(pt=>pt.g.visible=pt.z<ir+7),x.gacha.balls.forEach(pt=>pt.visible=x.gacha.pos.z<ir+4),x.gacha.knob.visible=x.gacha.pos.z<ir+6,x.clouds.userData.mat.emissiveIntensity=.18*(1-f.night)+.02,d.intensity=v.intensity=f.night*95,h.intensity=f.night*16,d.position.set(Wt(p.z-10)-5,6,p.z-9),v.position.set(Wt(p.z-3)+5,6,p.z-4),h.position.set(p.x,p.y+3.4,p.z+1.5);let tn=u.S,ss=u.F;tn.top.value.copy(f.top),tn.mid.value.copy(f.mid),tn.bot.value.copy(f.bot),tn.sunDir.value.copy(f.sd),tn.sunCol.value.copy(f.sc),tn.hero.value.set(p.x,p.y+1,p.z),tn.fogD.value=J?4e-4:f.fog*(Z=="title"?.6:1),tn.pale.value=J?.55:0,(Z=="title"||J)&&(tn.bot.value.set("#DCDCD6"),tn.mid.value.set("#78B6E2"),tn.top.value.set("#2C7FCB")),tn.night.value=f.night,tn.sunset.value=f.sunset,tn.wet.value=f.wet,tn.time.value=C,rt&&(ut+=(ot?1:-1)*b*(30+Math.abs(ut)*1.8),ot&&ut>420&&(ut=420,rt=0),!ot&&ut<=0&&(ut=0,rt=0),!ot&&ut>150&&(ut=150)),tn.codeR.value=ut,tn.codeOn.value=ut>0?1:0,ss.codeOn.value=ut>40?1:0,lt=Math.max(0,lt-b*1.8),ss.flash.value=lt*.7,ss.time.value=C;{let pt=1-f.night;u.Y.amt.value=(Z=="title"?1.15:.95)*(J?0:1)*(.25+.75*pt),ss.rayC.value.copy(f.sc).multiplyScalar(1.15),f.night>.5&&ss.rayC.value.set("#5B4FB0")}ss.bloom.value=Kn(.18,.34,f.night)+(ut>40?.2:0);let sr=0;if(rn.forEach((pt,ge)=>{p.z<=pt.z+3&&(sr=ge)}),sr!=Ot&&Z=="play"){Ot=sr;let pt=rn[sr],ge=Ht("#stg");if(ge.innerHTML=`<small>${pt.n}</small><b>${pn(pt.e)}</b><span>${pt.t}</span>`,ge.classList.remove("on"),ge.offsetWidth,ge.classList.add("on"),Ht("#h-n").textContent=pt.n,Ne.zone(sr),pt.id=="contact"&&!Rt){Rt=!0,Ne.fx("clear");for(let an=0;an<9;an++)setTimeout(()=>{$(Wt(-279)+(an%3-1)*8,ze(-279)+11+an%2*4,-281,24,1.3),an%3==0&&Ne.fx("get")},an*420);setTimeout(()=>{!Mt&&!J&&Ee("clear")},4600)}}{let pt=0;for(;pt<rn.length-1&&p.z<=rn[pt+1].z;)pt++;let ge=rn[pt],an=rn[pt+1],Tn=Sn((pt+(an?Sn((ge.z-p.z)/(ge.z-an.z),0,1):0))/(rn.length-1),0,1);Ht("#rail").style.setProperty("--p",Tn.toFixed(4));{let En=rn[Ot+1],mn=(p.auto&&p.auto.far?1:0)+"|"+Ot,Gi=Ht("#next");Gi._k!=mn&&(Gi._k=mn,Gi.hidden=!En,En&&(Gi.innerHTML=mn[0]=="1"?"<b>\u25A0</b>\u3068\u307E\u308B":`\u3064\u304E\u3078<span>${K[Ot+1]}</span><b>\u25B6</b>`))}Ht("#rail")._c!=Ot&&(Ht("#rail")._c=Ot,jr("#rail li").forEach((En,mn)=>{En.classList.toggle("on",mn==Ot),En.classList.toggle("done",mn<Ot)}))}Zt(),zt()}let Lt=[];I.forEach(b=>b.z_=b.z);let qt=[...I].sort((b,C)=>C.z-b.z);function Zt(){let b=innerWidth,C=innerHeight,tt=null,et=1e9;Lt.length=0;let wt=b<760?86:64;if(qt.forEach(mt=>{let Jt=Math.hypot(mt.x-p.x,mt.z-p.z);if(Jt<mt.r&&mt.z<p.z+4){let jt=Jt-(mt.small?0:3);jt<et&&(et=jt,tt=mt)}E.copy(mt.v).project(o);let Kt=mt.small?24:mt.work?44:62,Re=Z=="play"&&!Mt&&!J&&!de&&E.z<1&&p.z-mt.z<Kt&&p.z-mt.z>-7&&Math.abs(E.x)<.97&&E.y>-.9&&vt>.5;if(Re){mt.w_||(mt.w_=mt.el.offsetWidth,mt.h_=mt.el.offsetHeight+14);let jt=Sn(1.08-(p.z-mt.z)/95,.7,1),ve=mt.w_*jt/2,Ce=mt.h_*jt,ye=Sn((E.x*.5+.5)*b,ve+8,b-ve-8),Ie=(-E.y*.5+.5)*C-12;Ie-Ce<wt||Lt.some(Je=>Math.abs(Je[0]-ye)<Je[2]+ve+4&&Ie-Ce<Je[1]&&Ie>Je[1]-Je[3])?Re=!1:(Lt.push([ye,Ie,ve,Ce]),mt.sx=ye,mt.sy=Ie,mt.el.style.transform=`translate(${ye|0}px,${Ie|0}px) translate(-50%,-100%) scale(${jt.toFixed(2)})`)}mt.vis=Re,mt.el._v!=Re&&(mt.el._v=Re,mt.el.classList.toggle("on",Re))}),tt!=Gt){Gt&&Gt.el.classList.remove("nr"),Gt=tt,Gt&&Gt.el.classList.add("nr");let mt=Ht("#act");mt.classList.toggle("on",!!Gt),Gt&&(mt.innerHTML=wn?`<b>\u306F\u3044\u308B</b>${pn(Gt.l)}`:`<kbd>Enter</kbd>${pn(Gt.l)}`)}Ht("#act").classList.toggle("on",!!Gt&&!Mt&&!J&&Z=="play"),R.forEach(mt=>{let Jt=mt.r.visible&&mt.d<9&&!Mt&&!J&&Z=="play";Jt&&(E.set(mt.r.position.x,mt.r.position.y+3.1,mt.r.position.z).project(o),mt.el.style.transform=`translate(${Sn((E.x*.5+.5)*b,64,b-64)|0}px,${(-E.y*.5+.5)*C|0}px) translate(-50%,-100%)`),mt.el._v!=Jt&&(mt.el._v=Jt,mt.el.classList.toggle("on",Jt))})}Ht("#next").addEventListener("click",()=>{if(p.auto&&p.auto.far){p.auto=null;return}let b=rn[Ot+1];b&&(oe=0,p.auto={far:1,z:b.z+.4,s:0})}),Ht("#wk").addEventListener("click",()=>{Z=="title"&&nt(!1,!0),Ee("list")}),Ht("#act").addEventListener("click",()=>Gt&&ce(Gt));let he=0,kt=0,re=0,Ue=0,xe=[...x.boards];function _e(){requestAnimationFrame(_e);let b=performance.now(),C=Math.min(.05,(b-V)/1e3);if(V=b,!document.hidden){if(Tt(C),((Ue++&1)==0||ct)&&(t.shadowMap.needsUpdate=!0),xe.length&&Ue%3==0){let tt=xe[0].material.map,et=tt.image;et&&et.complete!==!1&&et.width?(t.initTexture(tt),xe.shift()):xe.push(xe.shift())}if(u.render(a,o,U),!hl.has("shot")&&(he+=b-(_e.p||b),_e.p=b,kt++,kt==45)){let tt=he/45;kt=he=0,tt>24&&re<5&&(re++,Y*=1.28,k(),re==3&&(c.shadow.mapSize.set(1024,1024),c.shadow.map&&c.shadow.map.dispose(),c.shadow.map=null))}}}window.__w={P:p,step:Tt,render:()=>{t.shadowMap.needsUpdate=!0,u.render(a,o,U)},go(b,C){p.z=b,p.x=Wt(b)+(C||0),p.y=ze(b),ct=!0},start:nt,hit:zi,aim:Ai,setTool:Un,yard:x.yard,open:Ee,close:Te,setCode:O,spin:Xe,over:St,code(b){ut=b,rt=0,ot=b>0?1:0},title(){},info:()=>[t.info.render,x.count,x.yard.n],cam:o,poi:I,skip(){vt=1}},Tt(.016),ct=!0,Tt(.016),t.shadowMap.needsUpdate=!0,u.render(a,o,U),r(100),setTimeout(()=>{Ht("#boot").classList.add("rdy");let b=decodeURIComponent(location.hash.slice(1));if(!hl.has("shot")&&b&&(Pe[b]||rn.some(C=>C.id==b))){let C=rn.find(tt=>tt.id==(b.startsWith("w-")||b=="list"?"works":$r.some(et=>et.id==b)?"services":b));C&&(p.z=C.z,p.x=Wt(C.z),p.y=ze(C.z),it()),nt(!1,!0),Pe[b]&&setTimeout(()=>Ee(b),500)}},250),hl.has("shot")||_e()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
