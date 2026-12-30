(()=>{var Bc=0,al=1,zc=2;var ol=0,Gi=1,kc=2,Es=3,Ai=0,hn=1,Kn=2,Vi=0,Cs=1,ll=2,cl=3,hl=4,Gc=5;var Hi=100,Vc=101,Hc=102,Wc=103,Xc=104,qc=200,Yc=201,$c=202,Zc=203,ul=204,dl=205,Jc=206,Kc=207,jc=208,Qc=209,th=210,eh=211,nh=212,ih=213,sh=214,Kr=0,jr=1,Qr=2,ps=3,ta=4,ea=5,na=6,ia=7,Ra=0,rh=1,ah=2,En=0,fl=1,pl=2,ml=3,gl=4,_l=5,xl=6,vl=7;var yl=300,ci=301,wi=302,sr=303,rr=304,sa=1e3,qn=1001,ra=1002,ye=1003,Ia=1004;var Ml=1005;var Ye=1006,oh=1007;var Wi=1008;var fn=1009,Sl=1010,bl=1011,Rs=1012,Pa=1013,Bn=1014,$e=1015,vn=1016,La=1017,Da=1018,Xi=1020,Tl=35902,Al=35899,wl=1021,El=1022,zn=1023,$n=1026,jn=1027,Fa=1028,Na=1029,Ei=1030,Ua=1031;var Oa=1033,ar=33776,or=33777,lr=33778,cr=33779,Ba=35840,za=35841,ka=35842,Ga=35843,Va=36196,Ha=37492,Wa=37496,Xa=37488,qa=37489,hr=37490,Ya=37491,$a=37808,Za=37809,Ja=37810,Ka=37811,ja=37812,Qa=37813,to=37814,eo=37815,no=37816,io=37817,so=37818,ro=37819,ao=37820,oo=37821,lo=36492,co=36494,ho=36495,uo=36283,fo=36284,ur=36285,po=36286;var Gs=2300,aa=2301,$r=2302,jo=2303,Qo=2400,tl=2401,el=2402;var lh=3200;var mo=0,ch=1,hi="",Qe="srgb",Vs="srgb-linear",Hs="linear",ve="srgb";var Zr=7680;var hh=519,uh=512,dh=513,fh=514,Cl=515,ph=516,mh=517,Rl=518,Il=519,gh=35044;var Pl="300 es",Tn=2e3,ms=2001;function hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var uu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uu.Float16Array=Float16Array);function du(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _h(){let i=gs("canvas");return i.style.display="block",i}var cc={},_s=null;function Ll(...i){let t="THREE."+i.shift();_s?_s("log",t,...i):console.log(t,...i)}function xh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=xh(i);let t="THREE."+i.shift();if(_s)_s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=xh(i);let t="THREE."+i.shift();if(_s)_s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yn(...i){let t=i.join(" ");t in cc||(cc[t]=!0,te(...i))}function vh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yh={[Kr]:Kr,[Qr]:na,[ta]:ta,[ps]:ea,[jr]:jr,[na]:Qr,[ia]:ia,[ea]:ps},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Co=Math.PI/180,oa=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function fu(i,t){return(i%t+t)%t}function Ro(i,t,e){return(1-e)*i+e*t}function go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bl=class Bl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bl.prototype.isVector2=!0;var Qt=Bl,un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],l=n[s+2],p=n[s+3],d=r[a+0],m=r[a+1],_=r[a+2],T=r[a+3];if(p!==T||c!==d||h!==m||l!==_){let u=c*d+h*m+l*_+p*T;u<0&&(d=-d,m=-m,_=-_,T=-T,u=-u);let g=1-o;if(u<.9995){let b=Math.acos(u),I=Math.sin(b);g=Math.sin(g*b)/I,o=Math.sin(o*b)/I,c=c*g+d*o,h=h*g+m*o,l=l*g+_*o,p=p*g+T*o}else{c=c*g+d*o,h=h*g+m*o,l=l*g+_*o,p=p*g+T*o;let b=1/Math.sqrt(c*c+h*h+l*l+p*p);c*=b,h*=b,l*=b,p*=b}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],l=n[s+3],p=r[a],d=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+l*p+c*m-h*d,t[e+1]=c*_+l*d+h*p-o*m,t[e+2]=h*_+l*m+o*d-c*p,t[e+3]=l*_-o*p-c*d-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),l=o(s/2),p=o(r/2),d=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*l*p+h*m*_,this._y=h*m*p-d*l*_,this._z=h*l*_+d*m*p,this._w=h*l*p-d*m*_;break;case"YXZ":this._x=d*l*p+h*m*_,this._y=h*m*p-d*l*_,this._z=h*l*_-d*m*p,this._w=h*l*p+d*m*_;break;case"ZXY":this._x=d*l*p-h*m*_,this._y=h*m*p+d*l*_,this._z=h*l*_+d*m*p,this._w=h*l*p-d*m*_;break;case"ZYX":this._x=d*l*p-h*m*_,this._y=h*m*p+d*l*_,this._z=h*l*_-d*m*p,this._w=h*l*p+d*m*_;break;case"YZX":this._x=d*l*p+h*m*_,this._y=h*m*p+d*l*_,this._z=h*l*_-d*m*p,this._w=h*l*p-d*m*_;break;case"XZY":this._x=d*l*p-h*m*_,this._y=h*m*p-d*l*_,this._z=h*l*_+d*m*p,this._w=h*l*p+d*m*_;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],l=e[6],p=e[10],d=n+o+p;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(l-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(l-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+l)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+a*o+s*h-r*c,this._y=s*l+a*c+r*o-n*h,this._z=r*l+a*h+n*c-s*o,this._w=a*l-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),l=Math.sin(h);c=Math.sin(c*h)/l,e=Math.sin(e*h)/l,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zl=class zl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),l=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*h+a*p-o*l,this.y=n+c*l+o*h-r*p,this.z=s+c*p+r*l-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Io.copy(this).projectOnVector(t),this.sub(Io)}reflect(t){return this.sub(Io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zl.prototype.isVector3=!0;var X=zl,Io=new X,hc=new un,kl=class kl{constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],l=n[4],p=n[7],d=n[2],m=n[5],_=n[8],T=s[0],u=s[3],g=s[6],b=s[1],I=s[4],w=s[7],E=s[2],M=s[5],f=s[8];return r[0]=a*T+o*b+c*E,r[3]=a*u+o*I+c*M,r[6]=a*g+o*w+c*f,r[1]=h*T+l*b+p*E,r[4]=h*u+l*I+p*M,r[7]=h*g+l*w+p*f,r[2]=d*T+m*b+_*E,r[5]=d*u+m*I+_*M,r[8]=d*g+m*w+_*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8];return e*a*l-e*o*h-n*r*l+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],p=l*a-o*h,d=o*c-l*r,m=h*r-a*c,_=e*p+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return t[0]=p*T,t[1]=(s*h-l*n)*T,t[2]=(o*n-s*a)*T,t[3]=d*T,t[4]=(l*e-s*c)*T,t[5]=(s*r-o*e)*T,t[6]=m*T,t[7]=(n*c-h*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Po.makeScale(t,e)),this}rotate(t){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kl.prototype.isMatrix3=!0;var ee=kl,Po=new ee,uc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gu(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?Hs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Hs,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ve,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var fe=gu();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ji,la=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ji===void 0&&(ji=gs("canvas")),ji.width=t.width,ji.height=t.height;let s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=gs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_u=0,xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lo(s[a].image)):r.push(Lo(s[a]))}else r=Lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?la.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var xu=0,Do=new X,nn=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Ye,a=Wi,o=zn,c=fn,h=i.DEFAULT_ANISOTROPY,l=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=dr(),this.name="",this.source=new xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sa:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sa:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=yl;nn.DEFAULT_ANISOTROPY=1;var Gl=class Gl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],l=c[4],p=c[8],d=c[1],m=c[5],_=c[9],T=c[2],u=c[6],g=c[10];if(Math.abs(l-d)<.01&&Math.abs(p-T)<.01&&Math.abs(_-u)<.01){if(Math.abs(l+d)<.1&&Math.abs(p+T)<.1&&Math.abs(_+u)<.1&&Math.abs(h+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(h+1)/2,w=(m+1)/2,E=(g+1)/2,M=(l+d)/4,f=(p+T)/4,y=(_+u)/4;return I>w&&I>E?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=M/n,r=f/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=f/r,s=y/r),this.set(n,s,r,e),this}let b=Math.sqrt((u-_)*(u-_)+(p-T)*(p-T)+(d-l)*(d-l));return Math.abs(b)<.001&&(b=1),this.x=(u-_)/b,this.y=(p-T)/b,this.z=(d-l)/b,this.w=Math.acos((h+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gl.prototype.isVector4=!0;var Te=Gl,ca=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ca=class Ca{constructor(t,e,n,s,r,a,o,c,h,l,p,d,m,_,T,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,l,p,d,m,_,T,u)}set(t,e,n,s,r,a,o,c,h,l,p,d,m,_,T,u){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=h,g[6]=l,g[10]=p,g[14]=d,g[3]=m,g[7]=_,g[11]=T,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=a*l,m=a*p,_=o*l,T=o*p;e[0]=c*l,e[4]=-c*p,e[8]=h,e[1]=m+_*h,e[5]=d-T*h,e[9]=-o*c,e[2]=T-d*h,e[6]=_+m*h,e[10]=a*c}else if(t.order==="YXZ"){let d=c*l,m=c*p,_=h*l,T=h*p;e[0]=d+T*o,e[4]=_*o-m,e[8]=a*h,e[1]=a*p,e[5]=a*l,e[9]=-o,e[2]=m*o-_,e[6]=T+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*l,m=c*p,_=h*l,T=h*p;e[0]=d-T*o,e[4]=-a*p,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*l,e[9]=T-d*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*l,m=a*p,_=o*l,T=o*p;e[0]=c*l,e[4]=_*h-m,e[8]=d*h+T,e[1]=c*p,e[5]=T*h+d,e[9]=m*h-_,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*h,_=o*c,T=o*h;e[0]=c*l,e[4]=T-d*p,e[8]=_*p+m,e[1]=p,e[5]=a*l,e[9]=-o*l,e[2]=-h*l,e[6]=m*p+_,e[10]=d-T*p}else if(t.order==="XZY"){let d=a*c,m=a*h,_=o*c,T=o*h;e[0]=c*l,e[4]=-p,e[8]=h*l,e[1]=d*p+T,e[5]=a*l,e[9]=m*p-_,e[2]=_*p-m,e[6]=o*l,e[10]=T*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vu,t,yu)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),pi.crossVectors(n,mn),pi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),pi.crossVectors(n,mn)),pi.normalize(),Sr.crossVectors(mn,pi),s[0]=pi.x,s[4]=Sr.x,s[8]=mn.x,s[1]=pi.y,s[5]=Sr.y,s[9]=mn.y,s[2]=pi.z,s[6]=Sr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],l=n[1],p=n[5],d=n[9],m=n[13],_=n[2],T=n[6],u=n[10],g=n[14],b=n[3],I=n[7],w=n[11],E=n[15],M=s[0],f=s[4],y=s[8],U=s[12],C=s[1],B=s[5],G=s[9],k=s[13],V=s[2],j=s[6],et=s[10],J=s[14],st=s[3],K=s[7],ft=s[11],Dt=s[15];return r[0]=a*M+o*C+c*V+h*st,r[4]=a*f+o*B+c*j+h*K,r[8]=a*y+o*G+c*et+h*ft,r[12]=a*U+o*k+c*J+h*Dt,r[1]=l*M+p*C+d*V+m*st,r[5]=l*f+p*B+d*j+m*K,r[9]=l*y+p*G+d*et+m*ft,r[13]=l*U+p*k+d*J+m*Dt,r[2]=_*M+T*C+u*V+g*st,r[6]=_*f+T*B+u*j+g*K,r[10]=_*y+T*G+u*et+g*ft,r[14]=_*U+T*k+u*J+g*Dt,r[3]=b*M+I*C+w*V+E*st,r[7]=b*f+I*B+w*j+E*K,r[11]=b*y+I*G+w*et+E*ft,r[15]=b*U+I*k+w*J+E*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],l=t[2],p=t[6],d=t[10],m=t[14],_=t[3],T=t[7],u=t[11],g=t[15],b=c*m-h*d,I=o*m-h*p,w=o*d-c*p,E=a*m-h*l,M=a*d-c*l,f=a*p-o*l;return e*(T*b-u*I+g*w)-n*(_*b-u*E+g*M)+s*(_*I-T*E+g*f)-r*(_*w-T*M+u*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],l=t[10];return e*(a*l-o*h)-n*(r*l-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],p=t[9],d=t[10],m=t[11],_=t[12],T=t[13],u=t[14],g=t[15],b=e*o-n*a,I=e*c-s*a,w=e*h-r*a,E=n*c-s*o,M=n*h-r*o,f=s*h-r*c,y=l*T-p*_,U=l*u-d*_,C=l*g-m*_,B=p*u-d*T,G=p*g-m*T,k=d*g-m*u,V=b*k-I*G+w*B+E*C-M*U+f*y;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/V;return t[0]=(o*k-c*G+h*B)*j,t[1]=(s*G-n*k-r*B)*j,t[2]=(T*f-u*M+g*E)*j,t[3]=(d*M-p*f-m*E)*j,t[4]=(c*C-a*k-h*U)*j,t[5]=(e*k-s*C+r*U)*j,t[6]=(u*w-_*f-g*I)*j,t[7]=(l*f-d*w+m*I)*j,t[8]=(a*G-o*C+h*y)*j,t[9]=(n*C-e*G-r*y)*j,t[10]=(_*M-T*w+g*b)*j,t[11]=(p*w-l*M-m*b)*j,t[12]=(o*U-a*B-c*y)*j,t[13]=(e*B-n*U+s*y)*j,t[14]=(T*I-_*E-u*b)*j,t[15]=(l*E-p*I+d*b)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,l=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,l*o+n,l*c-s*a,0,h*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,l=a+a,p=o+o,d=r*h,m=r*l,_=r*p,T=a*l,u=a*p,g=o*p,b=c*h,I=c*l,w=c*p,E=n.x,M=n.y,f=n.z;return s[0]=(1-(T+g))*E,s[1]=(m+w)*E,s[2]=(_-I)*E,s[3]=0,s[4]=(m-w)*M,s[5]=(1-(d+g))*M,s[6]=(u+b)*M,s[7]=0,s[8]=(_+I)*f,s[9]=(u-b)*f,s[10]=(1-(d+T))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),c=Qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let h=1/a,l=1/o,p=1/c;return In.elements[0]*=h,In.elements[1]*=h,In.elements[2]*=h,In.elements[4]*=l,In.elements[5]*=l,In.elements[6]*=l,In.elements[8]*=p,In.elements[9]*=p,In.elements[10]*=p,e.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Tn,c=!1){let h=this.elements,l=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),_,T;if(c)_=r/(a-r),T=a*r/(a-r);else if(o===Tn)_=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===ms)_=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,c=!1){let h=this.elements,l=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),_,T;if(c)_=1/(a-r),T=a/(a-r);else if(o===Tn)_=-2/(a-r),T=-(a+r)/(a-r);else if(o===ms)_=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=p,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=_,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ca.prototype.isMatrix4=!0;var me=Ca,Qi=new X,In=new me,vu=new X(0,0,0),yu=new X(1,1,1),pi=new X,Sr=new X,mn=new X,fc=new me,pc=new un,_n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],l=s[9],p=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mu=0,mc=new X,ts=new un,ii=new me,br=new X,Ns=new X,Su=new X,bu=new un,gc=new X(1,0,0),_c=new X(0,1,0),xc=new X(0,0,1),vc={type:"added"},Tu={type:"removed"},es={type:"childadded",child:null},Fo={type:"childremoved",child:null},No=!0,Uo=!0,dn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new _n,n=new un,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new ee}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=No,this.matrixWorldAutoUpdate=Uo,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?br.copy(t):br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Ns,br,this.up):ii.lookAt(br,Ns,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(ii),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),es.child=t,this.dispatchEvent(es),es.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tu),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let p=c[h];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),l=a(t.images),p=a(t.shapes),d=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let h in o){let l=o[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uo=t}};dn.DEFAULT_UP=new X(0,1,0);var ln=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Au={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let T of t.hand.values()){let u=e.getJointPose(T,n),g=this._getHandJoint(h,T);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let l=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],d=l.position.distanceTo(p.position),m=.02,_=.005;h.inputState.pinching&&d>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Au)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Li={h:0,s:0,l:0};function Oo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=fu(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return fe.workingToColorSpace(je.copy(this),t),Math.round(pe(je.r*255,0,255))*65536+Math.round(pe(je.g*255,0,255))*256+Math.round(pe(je.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,l=(o+a)/2;if(o===a)c=0,h=0;else{let p=a-o;switch(h=l<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Qe){fe.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Li),Pn.s===0&&(Pn.h=Li.h),Li.s===0&&(Li.h=Pn.h);let n=Ro(Pn.h,Li.h,e),s=Ro(Pn.s,Li.s,e),r=Ro(Pn.l,Li.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Yt;Yt.NAMES=Mh;var Oi=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new X,si=new X,Bo=new X,ri=new X,ns=new X,is=new X,yc=new X,zo=new X,ko=new X,Go=new X,Vo=new Te,Ho=new Te,Wo=new Te,qs=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),si.subVectors(n,e),Bo.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(si),c=Ln.dot(Bo),h=si.dot(si),l=si.dot(Bo),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,m=(h*c-o*l)*d,_=(a*l-o*c)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(a,ri.y),c.addScaledVector(o,ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vo.setScalar(0),Ho.setScalar(0),Wo.setScalar(0),Vo.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),si.subVectors(t,e),Ln.cross(si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),zo.subVectors(t,n);let c=ns.dot(zo),h=is.dot(zo);if(c<=0&&h<=0)return e.copy(n);ko.subVectors(t,s);let l=ns.dot(ko),p=is.dot(ko);if(l>=0&&p<=l)return e.copy(s);let d=c*p-l*h;if(d<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),e.copy(n).addScaledVector(ns,a);Go.subVectors(t,r);let m=ns.dot(Go),_=is.dot(Go);if(_>=0&&m<=_)return e.copy(r);let T=m*h-c*_;if(T<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(n).addScaledVector(is,o);let u=l*_-m*p;if(u<=0&&p-l>=0&&m-_>=0)return yc.subVectors(r,s),o=(p-l)/(p-l+(m-_)),e.copy(s).addScaledVector(yc,o);let g=1/(u+T+d);return a=T*g,o=d*g,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Us),Ar.subVectors(this.max,Us),ss.subVectors(t.a,Us),rs.subVectors(t.b,Us),as.subVectors(t.c,Us),!Xo(wu,ss,rs,as,Ar)))return!1;mi.subVectors(rs,ss),gi.subVectors(as,rs),Di.subVectors(ss,as);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Di.z,Di.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Di.z,0,-Di.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Di.y,Di.x,0];return Xo(e,ss,rs,as,Ar)?(wr.crossVectors(mi,gi),e=[wr.x,wr.y,wr.z],Xo(e,ss,rs,as,Ar)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new X,new X,new X,new X,new X,new X,new X,new X],Dn=new X,Tr=new Jn,ss=new X,rs=new X,as=new X,mi=new X,gi=new X,Di=new X,Us=new X,Ar=new X,wr=new X,Fi=new X,wu=[1,0,0,0,1,0,0,0,1];function Xo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let o=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),c=t.dot(Fi),h=e.dot(Fi),l=n.dot(Fi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var Oe=new X,Er=new Qt,Eu=0,en=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mu(t,this.array)}};var ys=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ms=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ge=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cu=new Jn,Os=new X,qo=new X,xi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(qo)),this.expandByPoint(Os.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ru=0,bn=new me,Yo=new dn,os=new X,gn=new Jn,Bs=new Jn,Wn=new X,Cr=new X,Rr=new X,An=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?Ms:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Cr.addVectors(this.boundingBox.min,gn.min),Rr.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Cr),this.boundingBox.expandByPoint(Rr)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Cr.addVectors(gn.min,Bs.min),Rr.addVectors(gn.max,Bs.max),gn.expandByPoint(Cr),gn.expandByPoint(Rr)):(gn.expandByPoint(Bs.min),gn.expandByPoint(Bs.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)Wn.fromBufferAttribute(o,h),c&&(os.fromBufferAttribute(t,h),Wn.add(os)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new X,c[U]=new X;let l=new X,p=new X,d=new X,m=new Qt,_=new Qt,T=new Qt,u=new X,g=new X;function b(U,C,B){h[U]=h[C]=h[B]=1,l.fromBufferAttribute(n,U),p.fromBufferAttribute(n,C),d.fromBufferAttribute(n,B),m.fromBufferAttribute(r,U),_.fromBufferAttribute(r,C),T.fromBufferAttribute(r,B),p.sub(l),d.sub(l),_.sub(m),T.sub(m);let G=1/(_.x*T.y-T.x*_.y);isFinite(G)&&(u.copy(p).multiplyScalar(T.y).addScaledVector(d,-_.y).multiplyScalar(G),g.copy(d).multiplyScalar(_.x).addScaledVector(p,-T.x).multiplyScalar(G),o[U].add(u),o[C].add(u),o[B].add(u),c[U].add(g),c[C].add(g),c[B].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let U=0,C=I.length;U<C;++U){let B=I[U],G=B.start,k=B.count;for(let V=G,j=Math.min(t.count,G+k);V<j;V+=3)b(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let w=new X,E=new X,M=new X,f=new X;function y(U){M.fromBufferAttribute(s,U),f.copy(M);let C=o[U];w.copy(C),w.sub(M.multiplyScalar(M.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),E.crossVectors(f,C);let G=E.dot(c[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,G)}for(let U=0,C=n.count;U<C;++U)h[U]&&y(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,h=new X,l=new X,p=new X;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),T=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,u),l.subVectors(a,r),p.subVectors(s,r),l.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,u),o.add(l),c.add(l),h.add(l),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(u,h.x,h.y,h.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),l.subVectors(a,r),p.subVectors(s,r),l.cross(p),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wn.fromBufferAttribute(t,e),Wn.normalize(),t.setXYZ(e,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(o,c){let h=o.array,l=o.itemSize,p=o.normalized,d=new h.constructor(c.length*l),m=0,_=0;for(let T=0,u=c.length;T<u;T++){o.isInterleavedBufferAttribute?m=c[T]*o.data.stride+o.offset:m=c[T]*l;for(let g=0;g<l;g++)d[_++]=h[m++]}return new en(d,l,p)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let l=0,p=h.length;l<p;l++){let d=h[l],m=t(d,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let p=0,d=h.length;p<d;p++){let m=h[p];l.push(m.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],p=r[h];for(let d=0,m=p.length;d<m;d++)l.push(p[d].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,l=a.length;h<l;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=new X,Iu=new X,Pu=new ee,Fn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$o.subVectors(n,e).cross(Iu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($o),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pu.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lu=0,vi=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=Cs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=dl,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var oi=new X,Zo=new X,Ir=new X,Pr=new X,ua=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zo.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Pr.copy(this.origin).sub(Zo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ir),o=Pr.dot(this.direction),c=-Pr.dot(Ir),h=Pr.lengthSq(),l=Math.abs(1-a*a),p,d,m,_;if(l>0)if(p=a*c-o,d=a*o-c,_=r*l,p>=0)if(d>=-_)if(d<=_){let T=1/l;p*=T,d*=T,m=p*(p+a*d+2*o)+d*(a*p+d+2*c)+h}else d=r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*c)+h;else d=-r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*c)+h;else d<=-_?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+d*(d+2*c)+h):d<=_?(p=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+h):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+d*(d+2*c)+h);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Zo).addScaledVector(Ir,d),m}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,l=1/this.direction.y,p=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),l>=0?(r=(t.min.y-d.y)*l,a=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,a=(t.min.y-d.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-d.z)*p,c=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,c=(t.min.z-d.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,l=o.z,p=t.x-a.x,d=t.y-a.y,m=t.z-a.z,_=e.x-a.x,T=e.y-a.y,u=e.z-a.z,g=n.x-a.x,b=n.y-a.y,I=n.z-a.z,w=Math.abs(c),E=Math.abs(h),M=Math.abs(l),f,y,U,C,B,G,k,V,j,et,J,st;if(w>=E&&w>=M?(U=c,G=p,j=_,st=g,c>=0?(f=h,y=l,C=d,B=m,k=T,V=u,et=b,J=I):(f=l,y=h,C=m,B=d,k=u,V=T,et=I,J=b)):E>=M?(U=h,G=d,j=T,st=b,h>=0?(f=l,y=c,C=m,B=p,k=u,V=_,et=I,J=g):(f=c,y=l,C=p,B=m,k=_,V=u,et=g,J=I)):(U=l,G=m,j=u,st=I,l>=0?(f=c,y=h,C=p,B=d,k=_,V=T,et=g,J=b):(f=h,y=c,C=d,B=p,k=T,V=_,et=b,J=g)),U===0)return null;let K=f/U,ft=y/U,Dt=1/U,Ft=C-K*G,se=B-ft*G,it=k-K*j,mt=V-ft*j,Pt=et-K*st,Ht=J-ft*st,wt=Pt*mt-Ht*it,Gt=Ft*Ht-se*Pt,Se=it*se-mt*Ft;if(s){if(wt<0||Gt<0||Se<0)return null}else if((wt<0||Gt<0||Se<0)&&(wt>0||Gt>0||Se>0))return null;let Xt=wt+Gt+Se;if(Xt===0)return null;let ue=Dt*(wt*G+Gt*j+Se*st);return(Xt>0?ue<0:ue>0)?null:this.at(ue/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mc=new me,Ni=new ua,Lr=new xi,Sc=new X,Dr=new X,Fr=new X,Nr=new X,bc=new X,Tc=new X,Ac=new X,Ur=new Qt,Or=new Qt,Br=new Qt,Jo=new Te,zr=new Te,wc=new X,kr=new X,xe=class extends dn{constructor(t=new An,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){zr.setScalar(0);for(let h=0,l=a.length;h<l;h++){let p=c[h];p!==0&&(Jo.fromBufferAttribute(a[h],e),o?zr.addScaledVector(Jo,p):zr.addScaledVector(Jo.sub(n),p))}n.add(zr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Lr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Lr,Sc)===null||Ni.origin.distanceToSquared(Sc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,p=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,T=d.length;_<T;_++){let u=d[_],g=a[u.materialIndex],b=Math.max(u.start,m.start),I=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let w=b,E=I;w<E;w+=3){let M=o.getX(w),f=o.getX(w+1),y=o.getX(w+2);s=Gr(this,g,t,n,h,l,p,M,f,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),T=Math.min(o.count,m.start+m.count);for(let u=_,g=T;u<g;u+=3){let b=o.getX(u),I=o.getX(u+1),w=o.getX(u+2);s=Gr(this,a,t,n,h,l,p,b,I,w),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,T=d.length;_<T;_++){let u=d[_],g=a[u.materialIndex],b=Math.max(u.start,m.start),I=Math.min(c.count,Math.min(u.start+u.count,m.start+m.count));for(let w=b,E=I;w<E;w+=3){let M=w,f=w+1,y=w+2;s=Gr(this,g,t,n,h,l,p,M,f,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),T=Math.min(c.count,m.start+m.count);for(let u=_,g=T;u<g;u+=3){let b=u,I=u+1,w=u+2;s=Gr(this,a,t,n,h,l,p,b,I,w),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Du(i,t,e,n,s,r,a,o){let c;if(t.side===hn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ai,o),c===null)return null;kr.copy(o),kr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(kr);return h<e.near||h>e.far?null:{distance:h,point:kr.clone(),object:i}}function Gr(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,Dr),i.getVertexAttribute("position",c,Fr),i.getVertexAttribute("position",h,Nr);let l=Du(i,t,e,n,Dr,Fr,Nr,wc);if(l){let p=new X;qs.getBarycoord(wc,Dr,Fr,Nr,p),s&&(i.getVertexAttribute("uv",o,Ur),i.getVertexAttribute("uv",c,Or),i.getVertexAttribute("uv",h,Br),l.uv=new Qt().addScaledVector(Ur,p.x).addScaledVector(Or,p.y).addScaledVector(Br,p.z)),r&&(i.getVertexAttribute("uv1",o,Ur),i.getVertexAttribute("uv1",c,Or),i.getVertexAttribute("uv1",h,Br),l.uv1=new Qt().addScaledVector(Ur,p.x).addScaledVector(Or,p.y).addScaledVector(Br,p.z)),a&&(i.getVertexAttribute("normal",o,bc),i.getVertexAttribute("normal",c,Tc),i.getVertexAttribute("normal",h,Ac),l.normal=new X().addScaledVector(bc,p.x).addScaledVector(Tc,p.y).addScaledVector(Ac,p.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new X,materialIndex:0};qs.getNormal(Dr,Fr,Nr,d.normal),l.face=d,l.barycoord=p}return l}var Ys=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=ye,l=ye,p,d){super(null,a,o,c,h,l,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new me,Ec=new me,Vr=[],Cc=new Jn,Fu=new me,zs=new xe,ks=new xi,yi=class extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fu)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Cc.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Cc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),ks.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Ec.multiplyMatrices(n,ls),zs.matrixWorld=Ec,zs.raycast(t,Vr);for(let a=0,o=Vr.length;a<o;a++){let c=Vr[a];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ys(new Float32Array(s*this.count),s,this.count,Fa,$e));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ui=new xi,Nu=new Qt(.5,.5),Hr=new X,Mi=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],l=r[4],p=r[5],d=r[6],m=r[7],_=r[8],T=r[9],u=r[10],g=r[11],b=r[12],I=r[13],w=r[14],E=r[15];if(s[0].setComponents(h-a,m-l,g-_,E-b).normalize(),s[1].setComponents(h+a,m+l,g+_,E+b).normalize(),s[2].setComponents(h+o,m+p,g+T,E+I).normalize(),s[3].setComponents(h-o,m-p,g-T,E-I).normalize(),n)s[4].setComponents(c,d,u,w).normalize(),s[5].setComponents(h-c,m-d,g-u,E-w).normalize();else if(s[4].setComponents(h-c,m-d,g-u,E-w).normalize(),e===Tn)s[5].setComponents(h+c,m+d,g+u,E+w).normalize();else if(e===ms)s[5].setComponents(c,d,u,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);let e=Nu.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rc=new me,da=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(Rc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $s=class extends nn{constructor(t=[],e=ci,n,s,r,a,o,c,h,l){super(t,e,n,s,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bi=class extends nn{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends nn{constructor(t,e,n=Bn,s,r,a,o=ye,c=ye,h,l=$n,p=1){if(l!==$n&&l!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,a,o,c,l,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zs=class extends Un{constructor(t,e=Bn,n=ci,s,r,a=ye,o=ye,c,h=$n){let l={width:t,height:t,depth:1},p=[l,l,l,l,l,l];super(t,t,e,n,s,r,a,o,c,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Js=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ve=class i extends An{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],l=[],p=[],d=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(h,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(p,2));function _(T,u,g,b,I,w,E,M,f,y,U){let C=w/f,B=E/y,G=w/2,k=E/2,V=M/2,j=f+1,et=y+1,J=0,st=0,K=new X;for(let ft=0;ft<et;ft++){let Dt=ft*B-k;for(let Ft=0;Ft<j;Ft++){let se=Ft*C-G;K[T]=se*b,K[u]=Dt*I,K[g]=V,h.push(K.x,K.y,K.z),K[T]=0,K[u]=0,K[g]=M>0?1:-1,l.push(K.x,K.y,K.z),p.push(Ft/f),p.push(1-ft/y),J+=1}}for(let ft=0;ft<y;ft++)for(let Dt=0;Dt<f;Dt++){let Ft=d+Dt+j*ft,se=d+Dt+j*(ft+1),it=d+(Dt+1)+j*(ft+1),mt=d+(Dt+1)+j*ft;c.push(Ft,se,mt),c.push(se,it,mt),st+=6}o.addGroup(m,st,U),m+=st,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bs=class i extends An{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],p=[],d=[],m=[],_=0,T=[],u=n/2,g=0;b(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(l),this.setAttribute("position",new Ge(p,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(m,2));function b(){let w=new X,E=new X,M=0,f=(e-t)/n;for(let y=0;y<=r;y++){let U=[],C=y/r,B=C*(e-t)+t;for(let G=0;G<=s;G++){let k=G/s,V=k*c+o,j=Math.sin(V),et=Math.cos(V);E.x=B*j,E.y=-C*n+u,E.z=B*et,p.push(E.x,E.y,E.z),w.set(j,f,et).normalize(),d.push(w.x,w.y,w.z),m.push(k,1-C),U.push(_++)}T.push(U)}for(let y=0;y<s;y++)for(let U=0;U<r;U++){let C=T[U][y],B=T[U+1][y],G=T[U+1][y+1],k=T[U][y+1];(t>0||U!==0)&&(l.push(C,B,k),M+=3),(e>0||U!==r-1)&&(l.push(B,G,k),M+=3)}h.addGroup(g,M,0),g+=M}function I(w){let E=_,M=new Qt,f=new X,y=0,U=w===!0?t:e,C=w===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,u*C,0),d.push(0,C,0),m.push(.5,.5),_++;let B=_;for(let G=0;G<=s;G++){let V=G/s*c+o,j=Math.cos(V),et=Math.sin(V);f.x=U*et,f.y=u*C,f.z=U*j,p.push(f.x,f.y,f.z),d.push(0,C,0),M.x=j*.5+.5,M.y=et*.5*C+.5,m.push(M.x,M.y),_++}for(let G=0;G<s;G++){let k=E+G,V=B+G;w===!0?l.push(V,V+1,k):l.push(V+1,V,k),y+=3}h.addGroup(g,y,w===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fa=class i extends An{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),l(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let I=new X,w=new X,E=new X;for(let M=0;M<e.length;M+=3)m(e[M+0],I),m(e[M+1],w),m(e[M+2],E),c(I,w,E,b)}function c(b,I,w,E){let M=E+1,f=[];for(let y=0;y<=M;y++){f[y]=[];let U=b.clone().lerp(w,y/M),C=I.clone().lerp(w,y/M),B=M-y;for(let G=0;G<=B;G++)G===0&&y===M?f[y][G]=U:f[y][G]=U.clone().lerp(C,G/B)}for(let y=0;y<M;y++)for(let U=0;U<2*(M-y)-1;U++){let C=Math.floor(U/2);U%2===0?(d(f[y][C+1]),d(f[y+1][C]),d(f[y][C])):(d(f[y][C+1]),d(f[y+1][C+1]),d(f[y+1][C]))}}function h(b){let I=new X;for(let w=0;w<r.length;w+=3)I.x=r[w+0],I.y=r[w+1],I.z=r[w+2],I.normalize().multiplyScalar(b),r[w+0]=I.x,r[w+1]=I.y,r[w+2]=I.z}function l(){let b=new X;for(let I=0;I<r.length;I+=3){b.x=r[I+0],b.y=r[I+1],b.z=r[I+2];let w=u(b)/2/Math.PI+.5,E=g(b)/Math.PI+.5;a.push(w,1-E)}_(),p()}function p(){for(let b=0;b<a.length;b+=6){let I=a[b+0],w=a[b+2],E=a[b+4],M=Math.max(I,w,E),f=Math.min(I,w,E);M>.9&&f<.1&&(I<.2&&(a[b+0]+=1),w<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function m(b,I){let w=b*3;I.x=t[w+0],I.y=t[w+1],I.z=t[w+2]}function _(){let b=new X,I=new X,w=new X,E=new X,M=new Qt,f=new Qt,y=new Qt;for(let U=0,C=0;U<r.length;U+=9,C+=6){b.set(r[U+0],r[U+1],r[U+2]),I.set(r[U+3],r[U+4],r[U+5]),w.set(r[U+6],r[U+7],r[U+8]),M.set(a[C+0],a[C+1]),f.set(a[C+2],a[C+3]),y.set(a[C+4],a[C+5]),E.copy(b).add(I).add(w).divideScalar(3);let B=u(E);T(M,C+0,b,B),T(f,C+2,I,B),T(y,C+4,w,B)}}function T(b,I,w,E){E<0&&b.x===1&&(a[I]=b.x-1),w.x===0&&w.z===0&&(a[I]=E/2/Math.PI+.5)}function u(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ks=class i extends fa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var On=class i extends An{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,l=c+1,p=t/o,d=e/c,m=[],_=[],T=[],u=[];for(let g=0;g<l;g++){let b=g*d-a;for(let I=0;I<h;I++){let w=I*p-r;_.push(w,-b,0),T.push(0,0,1),u.push(I/o),u.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let I=b+h*g,w=b+h*(g+1),E=b+1+h*(g+1),M=b+1+h*g;m.push(I,w,M),m.push(w,E,M)}this.setIndex(m),this.setAttribute("position",new Ge(_,3)),this.setAttribute("normal",new Ge(T,3)),this.setAttribute("uv",new Ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ic(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ic(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=qi(i[e]);for(let s in n)t[s]=n[s]}return t}function Ic(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Uu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Sh={clone:qi,merge:sn},Ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ou,this.fragmentShader=Bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=Uu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pa=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var He=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ma=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ga=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_a=class extends Si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qo,endingEnd:Qo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tl:r=t,o=2*e-n;break;case el:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tl:a=t,c=2*n-e;break;case el:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),T=_*_,u=T*_,g=-d*u+2*d*T-d*_,b=(1+d)*u+(-1.5-2*d)*T+(-.5+d)*_+1,I=(-1-m)*u+(1.5+m)*T+.5*_,w=m*u-m*T;for(let E=0;E!==o;++E)r[E]=g*a[l+E]+b*a[h+E]+I*a[c+E]+w*a[p+E];return r}},xa=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=(n-e)/(s-e),p=1-l;for(let d=0;d!==o;++d)r[d]=a[h+d]*p+a[c+d]*l;return r}},va=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends Si{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,l=this.inTangents,p=this.outTangents;if(!l||!p){let _=(n-e)/(s-e),T=1-_;for(let u=0;u!==o;++u)r[u]=a[h+u]*T+a[c+u]*_;return r}let d=o*2,m=t-1;for(let _=0;_!==o;++_){let T=a[h+_],u=a[c+_],g=m*d+_*2,b=p[g],I=p[g+1],w=t*d+_*2,E=l[w],M=l[w+1],f=ku(n,e,b,E,s);r[_]=bh(f,T,I,M,u)}return r}};function bh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ku(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=zu(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cs(e,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cs(t.times,Array),values:cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Wr(t.settings)&&(n.settings={inTangents:cs(t.settings.inTangents,Array),outTangents:cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gs:e=this.InterpolantFactoryMethodDiscrete;break;case aa:e=this.InterpolantFactoryMethodLinear;break;case $r:e=this.InterpolantFactoryMethodSmooth;break;case jo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return $r;case this.InterpolantFactoryMethodBezier:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Wr(this.settings)&&(Pc(this.settings.inTangents,t),Pc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Wr(this.settings)&&(Lc(this.settings.inTangents,t),Lc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&du(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){jt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$r,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],l=t[o+1];if(h!==l&&(o!==1||h!==t[0]))if(s)c=!0;else{let p=o*n,d=p-n,m=p+n;for(let _=0;_!==n;++_){let T=e[p+_];if(T!==e[d+_]||T!==e[m+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=aa;var bi=class extends xn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Gs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="color";var Sa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="number";var ba=class extends Si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let l=h+o;h!==l;h+=4)un.slerpFlat(r,0,a,h-o,a,h,c);return r}},js=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ba(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends xn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Gs;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="vector";var Jr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Dc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Dc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Aa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,p){return h.push(l,p),this},this.removeHandler=function(l){let p=h.indexOf(l);return p!==-1&&h.splice(p,2),this},this.getHandler=function(l){for(let p=0,d=h.length;p<d;p+=2){let m=h[p],_=h[p+1];if(m.global&&(m.lastIndex=0),m.test(l))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Th=new Aa,Ts=class{constructor(t){this.manager=t!==void 0?t:Th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=new WeakMap,wa=class extends Ts{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Jr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=hs.get(a);p===void 0&&(p=[],hs.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=gs("img");function c(){l(),e&&e(this);let p=hs.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onLoad&&m.onLoad(this)}hs.delete(this),r.manager.itemEnd(t)}function h(p){l(),s&&s(p),Jr.remove(`image:${t}`);let d=hs.get(this)||[];for(let m=0;m<d.length;m++){let _=d[m];_.onError&&_.onError(p)}hs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Jr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Qs=class extends Ts{constructor(t){super(t)}load(t,e,n,s){let r=new nn,a=new wa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},As=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tr=class extends As{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ko=new me,Fc=new X,Nc=new X,er=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Nc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ko,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ms||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xr=new X,qr=new un,Xn=new X,nr=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xr,qr,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Xr,qr,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xr,qr,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_i=new X,Uc=new Qt,Oc=new Qt,tn=class extends nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Uc,Oc),e.subVectors(Oc,Uc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nl=class extends er{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},zi=class extends As{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ki=class extends nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},il=class extends er{constructor(){super(new ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends As{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new il}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var us=-90,ds=1,ws=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(us,ds,t,e);s.layers=this.layers,this.add(s);let r=new tn(us,ds,t,e);r.layers=this.layers,this.add(r);let a=new tn(us,ds,t,e);a.layers=this.layers,this.add(a);let o=new tn(us,ds,t,e);o.layers=this.layers,this.add(o);let c=new tn(us,ds,t,e);c.layers=this.layers,this.add(c);let h=new tn(us,ds,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,l]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(p,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ea=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nl="\\[\\]\\.:\\/",Gu=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",Vu="[^"+Nl.replace("\\.","")+"]",Hu=/((?:WC+[\/:])*)/.source.replace("WC",Ul),Wu=/(WCOD+)?/.source.replace("WCOD",Vu),Xu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),qu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),Yu=new RegExp("^"+Hu+Wu+Xu+qu+"$"),$u=["material","materials","bones","map"],Yr=["__proto__","constructor","prototype"],sl=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gu,"")}static parseTrackName(t){let e=Yu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$u.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yr.includes(n)||Yr.includes(e.objectIndex)||Yr.includes(s)||Yr.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=sl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s0=new Float32Array(1);var Vl=class Vl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vl.prototype.isMatrix2=!0;var rl=Vl;function Ol(i,t,e,n){let s=Zu(n);switch(e){case wl:return i*t;case Fa:return i*t/s.components*s.byteLength;case Na:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case Ua:return i*t*2/s.components*s.byteLength;case El:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case ar:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Ha:case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case hr:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lo:case co:case ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uo:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ur:case po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zu(i){switch(i){case fn:case Sl:return{byteLength:1,components:1};case Rs:case bl:case vn:return{byteLength:2,components:1};case La:case Da:return{byteLength:2,components:4};case Bn:case Pa:case $e:return{byteLength:4,components:1};case Tl:case Al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function id(i){let t=new WeakMap;function e(c,h){let l=c.array,p=c.usage,d=l.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,l,p),c.onUploadCallback();let _;if(l instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)_=i.HALF_FLOAT;else if(l instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)_=i.SHORT;else if(l instanceof Uint32Array)_=i.UNSIGNED_INT;else if(l instanceof Int32Array)_=i.INT;else if(l instanceof Int8Array)_=i.BYTE;else if(l instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:_,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,h,l){let p=h.array,d=h.updateRanges;if(i.bindBuffer(l,c),d.length===0)i.bufferSubData(l,0,p);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let T=d[m],u=d[_];u.start<=T.start+T.count+1?T.count=Math.max(T.count,u.start+u.count-T.start):(++m,d[m]=u)}d.length=m+1;for(let _=0,T=d.length;_<T;_++){let u=d[_];i.bufferSubData(l,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=t.get(c);if(l===void 0)t.set(c,e(c,h));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,h),l.version=c.version}}return{get:r,remove:a,update:o}}var sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd=`#ifdef USE_BATCHING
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
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,xd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ed=`#define PI 3.141592653589793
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
} // validated`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zd=`#ifdef USE_ANISOTROPY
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tf=`PhysicalMaterial material;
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
#endif`,ef=`uniform sampler2D dfgLUT;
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
}`,nf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,af=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,df=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pf=`#if defined( USE_POINTS_UV )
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
#endif`,mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xf=`#if defined( USE_MORPHCOLORS )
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
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`#ifdef USE_MORPHTARGETS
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
#endif`,Mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ef=`#ifdef USE_NORMALMAP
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
#endif`,Cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,If=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Df=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Of=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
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
}`,Wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform float backgroundBlurriness;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,dp=`#define DISTANCE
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
}`,fp=`#define DISTANCE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,yp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,Sp=`#define MATCAP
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
}`,bp=`#define MATCAP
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
}`,Tp=`#define NORMAL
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
}`,Ap=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Ep=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Lp=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Up=`uniform float rotation;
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
}`,Op=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:sd,alphahash_pars_fragment:rd,alphamap_fragment:ad,alphamap_pars_fragment:od,alphatest_fragment:ld,alphatest_pars_fragment:cd,aomap_fragment:hd,aomap_pars_fragment:ud,batching_pars_vertex:dd,batching_vertex:fd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:_d,bumpmap_pars_fragment:xd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:Sd,color_fragment:bd,color_pars_fragment:Td,color_pars_vertex:Ad,color_vertex:wd,common:Ed,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Rd,displacementmap_vertex:Id,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:Fd,envmap_fragment:Nd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Od,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:Zd,envmap_vertex:zd,fog_vertex:kd,fog_pars_vertex:Gd,fog_fragment:Vd,fog_pars_fragment:Hd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Yd,lights_pars_begin:$d,lights_toon_fragment:Jd,lights_toon_pars_fragment:Kd,lights_phong_fragment:jd,lights_phong_pars_fragment:Qd,lights_physical_fragment:tf,lights_physical_pars_fragment:ef,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:rf,lightprobes_pars_fragment:af,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:lf,logdepthbuf_pars_vertex:cf,logdepthbuf_vertex:hf,map_fragment:uf,map_pars_fragment:df,map_particle_fragment:ff,map_particle_pars_fragment:pf,metalnessmap_fragment:mf,metalnessmap_pars_fragment:gf,morphinstance_vertex:_f,morphcolor_vertex:xf,morphnormal_vertex:vf,morphtarget_pars_vertex:yf,morphtarget_vertex:Mf,normal_fragment_begin:Sf,normal_fragment_maps:bf,normal_pars_fragment:Tf,normal_pars_vertex:Af,normal_vertex:wf,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Cf,clearcoat_normal_fragment_maps:Rf,clearcoat_pars_fragment:If,iridescence_pars_fragment:Pf,opaque_fragment:Lf,packing:Df,premultiplied_alpha_fragment:Ff,project_vertex:Nf,dithering_fragment:Uf,dithering_pars_fragment:Of,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:kf,shadowmap_pars_vertex:Gf,shadowmap_vertex:Vf,shadowmask_pars_fragment:Hf,skinbase_vertex:Wf,skinning_pars_vertex:Xf,skinning_vertex:qf,skinnormal_vertex:Yf,specularmap_fragment:$f,specularmap_pars_fragment:Zf,tonemapping_fragment:Jf,tonemapping_pars_fragment:Kf,transmission_fragment:jf,transmission_pars_fragment:Qf,uv_pars_fragment:tp,uv_pars_vertex:ep,uv_vertex:np,worldpos_vertex:ip,background_vert:sp,background_frag:rp,backgroundCube_vert:ap,backgroundCube_frag:op,cube_vert:lp,cube_frag:cp,depth_vert:hp,depth_frag:up,distance_vert:dp,distance_frag:fp,equirect_vert:pp,equirect_frag:mp,linedashed_vert:gp,linedashed_frag:_p,meshbasic_vert:xp,meshbasic_frag:vp,meshlambert_vert:yp,meshlambert_frag:Mp,meshmatcap_vert:Sp,meshmatcap_frag:bp,meshnormal_vert:Tp,meshnormal_frag:Ap,meshphong_vert:wp,meshphong_frag:Ep,meshphysical_vert:Cp,meshphysical_frag:Rp,meshtoon_vert:Ip,meshtoon_frag:Pp,points_vert:Lp,points_frag:Dp,shadow_vert:Fp,shadow_frag:Np,sprite_vert:Up,sprite_frag:Op},mr=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ve(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Vi});r.uniforms.tEquirect.value=e;let a=new xe(s,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Ye),new ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ws(1,10,null),this._boxMesh=new xe(new Ve(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ci||t.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ah(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yo(i,t,e){return new mr(i,{minFilter:Wi,generateMipmaps:t,type:vn,colorSpace:Vs,depthBuffer:e})}function Ps(i,t,e){return new wn({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:hn,blending:Vi,depthTest:!1,depthWrite:!1})}function Ah(i){return Ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wh(i){return Ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bp=256,Eh=256,zp=512,Xl=class{constructor(t){this._cubeMapGenerator=new vo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(go(6/r),16),Bp),o=Math.min(2*a,Eh),c=2/o,h=2/a,l=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yo(a,!1,!1),n.texture.minFilter=Ye);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kp());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ci||t.mapping===wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(go(s),Eh),zp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function kp(){return Ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ti={basic:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:sn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:sn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:sn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:sn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:sn([Ot.points,Ot.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:sn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:sn([Ot.common,Ot.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:sn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:sn([Ot.sprite,Ot.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:sn([Ot.common,Ot.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:sn([Ot.lights,Ot.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ti.physical={uniforms:sn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var _o={r:0,b:0,g:0},Gp=new me,Yh=new ee;Yh.set(-1,0,0,0,1,0,0,0,1);function Vp(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,c,h,l=null,p=0,d=null,m=new WeakMap,_=null;function T(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let f=M.mapping;(f===ci||f===wi||f===sr||f===rr)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=u(E):M=t.get(M)}return M}function u(E){let M=E.background,f=m.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(E,f));let y=E.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==y){let U=M.image;if(!(U&&(M.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;_===null&&(_=new Xl(i)),f.renderTarget=_.fromTexture(M,y,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function g(E){let M=!1,f=T(E);f===null?I(a,o):f&&f.isColor&&(I(f,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,M){let f=T(M);f&&f.isCubeTexture?(h===void 0&&(h=new xe(new Ve(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:qi(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,U,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Yh),h.material.toneMapped=fe.getTransfer(f.colorSpace)!==ve,(l!==f||p!==f.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,l=f,p=f.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new xe(new On(2,2),new wn({name:"BackgroundMaterial",uniforms:qi(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=fe.getTransfer(f.colorSpace)!==ve,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(l!==f||p!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,l=f,p=f.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function I(E,M){E.getRGB(_o,Fl(i)),e.buffers.color.setClear(_o.r,_o.g,_o.b,M,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,I(a,o)},render:g,addToRenderList:b,dispose:w}}function Hp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(B,G,k,V,j){let et=!1,J=p(B,V,k,G);r!==J&&(r=J,h(r.object)),et=m(B,V,k,j),et&&_(B,V,k,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,w(B,G,k,V),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function h(B){return i.bindVertexArray(B)}function l(B){return i.deleteVertexArray(B)}function p(B,G,k,V){let j=V.wireframe===!0,et=n[G.id];et===void 0&&(et={},n[G.id]=et);let J=B.isInstancedMesh===!0?B.id:0,st=et[J];st===void 0&&(st={},et[J]=st);let K=st[k.id];K===void 0&&(K={},st[k.id]=K);let ft=K[j];return ft===void 0&&(ft=d(c()),K[j]=ft),ft}function d(B){let G=[],k=[],V=[];for(let j=0;j<e;j++)G[j]=0,k[j]=0,V[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:V,object:B,attributes:{},index:null}}function m(B,G,k,V){let j=r.attributes,et=G.attributes,J=0,st=k.getAttributes();for(let K in st)if(st[K].location>=0){let Dt=j[K],Ft=et[K];if(Ft===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(Ft=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(Ft=B.instanceColor)),Dt===void 0||Dt.attribute!==Ft||Ft&&Dt.data!==Ft.data)return!0;J++}return r.attributesNum!==J||r.index!==V}function _(B,G,k,V){let j={},et=G.attributes,J=0,st=k.getAttributes();for(let K in st)if(st[K].location>=0){let Dt=et[K];Dt===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(Dt=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(Dt=B.instanceColor));let Ft={};Ft.attribute=Dt,Dt&&Dt.data&&(Ft.data=Dt.data),j[K]=Ft,J++}r.attributes=j,r.attributesNum=J,r.index=V}function T(){let B=r.newAttributes;for(let G=0,k=B.length;G<k;G++)B[G]=0}function u(B){g(B,0)}function g(B,G){let k=r.newAttributes,V=r.enabledAttributes,j=r.attributeDivisors;k[B]=1,V[B]===0&&(i.enableVertexAttribArray(B),V[B]=1),j[B]!==G&&(i.vertexAttribDivisor(B,G),j[B]=G)}function b(){let B=r.newAttributes,G=r.enabledAttributes;for(let k=0,V=G.length;k<V;k++)G[k]!==B[k]&&(i.disableVertexAttribArray(k),G[k]=0)}function I(B,G,k,V,j,et,J){J===!0?i.vertexAttribIPointer(B,G,k,j,et):i.vertexAttribPointer(B,G,k,V,j,et)}function w(B,G,k,V){T();let j=V.attributes,et=k.getAttributes(),J=G.defaultAttributeValues;for(let st in et){let K=et[st];if(K.location>=0){let ft=j[st];if(ft===void 0&&(st==="instanceMatrix"&&B.instanceMatrix&&(ft=B.instanceMatrix),st==="instanceColor"&&B.instanceColor&&(ft=B.instanceColor)),ft!==void 0){let Dt=ft.normalized,Ft=ft.itemSize,se=t.get(ft);if(se===void 0)continue;let it=se.buffer,mt=se.type,Pt=se.bytesPerElement,Ht=mt===i.INT||mt===i.UNSIGNED_INT||ft.gpuType===Pa;if(ft.isInterleavedBufferAttribute){let wt=ft.data,Gt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Se=ft.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Xt=0;Xt<K.locationSize;Xt++)g(K.location+Xt,wt.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Xt=0;Xt<K.locationSize;Xt++)u(K.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Xt=0;Xt<K.locationSize;Xt++)I(K.location+Xt,Ft/K.locationSize,mt,Dt,Gt*Pt,(Se+Ft/K.locationSize*Xt)*Pt,Ht)}else{if(ft.isInstancedBufferAttribute){for(let wt=0;wt<K.locationSize;wt++)g(K.location+wt,ft.meshPerAttribute);B.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let wt=0;wt<K.locationSize;wt++)u(K.location+wt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let wt=0;wt<K.locationSize;wt++)I(K.location+wt,Ft/K.locationSize,mt,Dt,Ft*Pt,Ft/K.locationSize*wt*Pt,Ht)}}else if(J!==void 0){let Dt=J[st];if(Dt!==void 0)switch(Dt.length){case 2:i.vertexAttrib2fv(K.location,Dt);break;case 3:i.vertexAttrib3fv(K.location,Dt);break;case 4:i.vertexAttrib4fv(K.location,Dt);break;default:i.vertexAttrib1fv(K.location,Dt)}}}}b()}function E(){U();for(let B in n){let G=n[B];for(let k in G){let V=G[k];for(let j in V){let et=V[j];for(let J in et)l(et[J].object),delete et[J];delete V[j]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let G=n[B.id];for(let k in G){let V=G[k];for(let j in V){let et=V[j];for(let J in et)l(et[J].object),delete et[J];delete V[j]}}delete n[B.id]}function f(B){for(let G in n){let k=n[G];for(let V in k){let j=k[V];if(j[B.id]===void 0)continue;let et=j[B.id];for(let J in et)l(et[J].object),delete et[J];delete j[B.id]}}}function y(B){for(let G in n){let k=n[G],V=B.isInstancedMesh===!0?B.id:0,j=k[V];if(j!==void 0){for(let et in j){let J=j[et];for(let st in J)l(J[st].object),delete J[st];delete j[et]}delete k[V],Object.keys(k).length===0&&delete n[G]}}}function U(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:T,enableAttribute:u,disableUnusedAttributes:b}}function Wp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,l){l!==0&&(i.drawArraysInstanced(n,c,h,l),e.update(h,n,l))}function o(c,h,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,l);let d=0;for(let m=0;m<l;m++)d+=h[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==zn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let y=f===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==fn&&f!==$e&&!y&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(te("WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:w,maxSamples:E,samples:M}}function qp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Fn,o=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let m=p.length!==0||d||n!==0||s;return s=d,n=p.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=l(p,d,0)},this.setState=function(p,d,m){let _=p.clippingPlanes,T=p.clipIntersection,u=p.clipShadows,g=i.get(p);if(!s||_===null||_.length===0||r&&!u)r?l(null):h();else{let b=r?0:n,I=b*4,w=g.clippingState||null;c.value=w,w=l(_,d,I,m);for(let E=0;E!==I;++E)w[E]=e[E];g.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(p,d,m,_){let T=p!==null?p.length:0,u=null;if(T!==0){if(u=c.value,_!==!0||u===null){let g=m+T*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(u===null||u.length<g)&&(u=new Float32Array(g));for(let I=0,w=m;I!==T;++I,w+=4)a.copy(p[I]).applyMatrix4(b,o),a.normal.toArray(u,w),u[w+3]=a.constant}c.value=u,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,u}}var Ch=256,Yp=3,$p=20,$h=256,Zh=16,Zp=3,Jp=new X,Kp=new Yt,Mo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jp}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,d=c.autoClearColor,m=c.autoClearDepth,_=c.autoClearStencil,T=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,T===null&&(t.background=c.getClearColor(Kp));let u=new ws(n,s,l);return u.position.copy(o),u.update(c,t),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=m,c.autoClearStencil=_,t.background=T,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ch,go(t))}_fromTexture(t,e){t.mapping===ci||t.mapping===wi?this._setSize(t.image.length===0?Ch:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yo(t,!1,!1),n=Math.log2(t)-Yp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jp(),this._integrationMaterial=Qp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Zp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/($h*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function jp(){return Ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Qp(){return Ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zh}},`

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
	`)}function tm(){return Ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$p}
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
	`)}function em(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===sr||m===rr)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let T=new mr(_.height);return T.fromEquirectangularTexture(i,d),t.set(d,T),d.addEventListener("dispose",h),o(T.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===sr||m===rr,T=m===ci||m===wi;if(_||T){let u=e.get(d),g=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Mo(i)),u=_?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{let b=d.image;return _&&b&&b.height>0||T&&b&&c(b)?(n===null&&(n=new Mo(i)),u=_?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",l),u.texture):null}}}return d}function o(d,m){return m===sr?d.mapping=ci:m===rr&&(d.mapping=wi),d}function c(d){let m=0,_=6;for(let T=0;T<_;T++)d[T]!==void 0&&m++;return m===_}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function l(d){let m=d.target;m.removeEventListener("dispose",l);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){c(_.target)}function c(_){_.index!==null&&t.remove(_.index);for(let u in _.attributes)t.remove(_.attributes[u]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let T=r.get(_);T&&(t.remove(T),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function l(_){let T=_.attributes;for(let u in T)t.update(T[u],i.ARRAY_BUFFER)}function p(_){let T=_.index,u=_.attributes.position,g=0;if(u===void 0)return;let b=T!==null?T.count:u.count-1,I=u.count>=65535?Ms:ys,w=new I(Math.ceil(b/3)*6,1),E=w.array;if(T!==null){let f=T.array;g=T.version;for(let y=0,U=0;y<b;y+=3){let C=f[y+0],B=f[y+1],G=f[y+2];E[U++]=C,E[U++]=B,E[U++]=B,E[U++]=G,E[U++]=G,E[U++]=C}}else{g=u.version;for(let f=0,y=0;f<b;f+=3){let U=f+0,C=f+1,B=f+2;E[y++]=U,E[y++]=C,E[y++]=C,E[y++]=B,E[y++]=B,E[y++]=U}}w.version=g;let M=r.get(_);M&&t.remove(M),r.set(_,w)}function d(_){let T=r.get(_);if(T){let u=_.index;u!==null&&T.version<u.version&&p(_)}else p(_);return r.get(_)}function m(){for(let _ in s){let T=s[_].deref();T!==void 0&&c(T)}}return{get:h,update:l,getWireframeAttribute:d,dispose:m}}function sm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function h(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*a,m),e.update(d,n,m))}function l(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let T=0;for(let u=0;u<m;u++)T+=d[u];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l}function rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function am(i,t,e){let n=new WeakMap,s=new Te;function r(a,o,c){let h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=l!==void 0?l.length:0,d=n.get(o);if(d===void 0||d.count!==p){let U=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],I=0;m===!0&&(I=1),_===!0&&(I=2),T===!0&&(I=3);let w=o.attributes.position.count*I,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let M=new Float32Array(w*E*4*p),f=new Ws(M,w,E,p);f.type=$e,f.needsUpdate=!0;let y=I*4;for(let C=0;C<p;C++){let B=u[C],G=g[C],k=b[C],V=w*E*4*C;for(let j=0;j<B.count;j++){let et=j*y;m===!0&&(s.fromBufferAttribute(B,j),M[V+et+0]=s.x,M[V+et+1]=s.y,M[V+et+2]=s.z,M[V+et+3]=0),_===!0&&(s.fromBufferAttribute(G,j),M[V+et+4]=s.x,M[V+et+5]=s.y,M[V+et+6]=s.z,M[V+et+7]=0),T===!0&&(s.fromBufferAttribute(k,j),M[V+et+8]=s.x,M[V+et+9]=s.y,M[V+et+10]=s.z,M[V+et+11]=k.itemSize===4?s.w:1)}}d={count:p,texture:f,size:new Qt(w,E)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let T=0;T<h.length;T++)m+=h[T];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function om(i,t,e,n,s){let r=new WeakMap;function a(h){let l=s.render.frame,p=h.geometry,d=t.get(h,p);if(r.get(d)!==l&&(t.update(d),r.set(d,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,l))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==l&&(m.update(),r.set(m,l))}return d}function o(){r=new WeakMap}function c(h){let l=h.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var lm={[fl]:"LINEAR_TONE_MAPPING",[pl]:"REINHARD_TONE_MAPPING",[ml]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[xl]:"AGX_TONE_MAPPING",[vl]:"NEUTRAL_TONE_MAPPING",[_l]:"CUSTOM_TONE_MAPPING"};function cm(i,t,e,n,s,r){let a=new cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,l=new An;l.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ge([0,2,0,0,2,0],2));let p=new pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xe(l,p),m=new ki(-1,1,1,-1,0,1),_=null,T=null,u=!1,g,b=null,I=[],w=!1,E=performance.now();this.setSize=function(M,f){a.setSize(M,f),o!==null&&o.setSize(M,f),c!==null&&c.setSize(M,f);for(let y=0;y<I.length;y++){let U=I[y];U.setSize&&U.setSize(M,f)}},this.setEffects=function(M){I=M,w=I.length>0&&I[0].isRenderPass===!0;let f=a.width,y=a.height;I.length>0&&o===null&&(o=new cn(f,y,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new cn(f,y,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&I.some(C=>C.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&h===null&&(h=new Un(f,y),r===!0&&(h.format=jn,h.type=Xi)),a.dispose(),a.depthTexture=U?h:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let C=0;C<I.length;C++){let B=I[C];B.setSize&&B.setSize(f,y),U&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(h)}},this.begin=function(M,f){if(u||M.toneMapping===En&&I.length===0)return!1;if(b=f,f!==null){let y=f.width,U=f.height;(a.width!==y||a.height!==U)&&this.setSize(y,U)}return w===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=En,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=g,u=!0;let f=performance.now(),y=(f-E)/1e3;E=f;let U=a,C=o;for(let B=0;B<I.length;B++){let G=I[B];G.enabled!==!1&&(G.render(M,C,U,y),G.needsSwap!==!1&&(U=C,C=C===o?c:o))}if(_!==M.outputColorSpace||T!==M.toneMapping){_=M.outputColorSpace,T=M.toneMapping,p.defines={},fe.getTransfer(_)===ve&&(p.defines.SRGB_TRANSFER="");let B=lm[T];B&&(p.defines[B]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=U.texture,M.setRenderTarget(b),M.render(d,m),b=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),l.dispose(),p.dispose()}}var Jh=new nn,Kh=new Un(1,1),jh=new Zs(1),Qh=new Ws,tu=new ha,eu=new $s,Rh=[],Ih=[],Ph=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bo(i,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Xe(e,n)}}function mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),Xe(e,n)}}function gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),Xe(e,n)}}function _m(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function To(i){return i.version===0&&(i.compareFunction=Il,i.needsUpdate=!0),i}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=To(Kh):r=Jh,e.setTexture2D(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tu,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=To(jh):r=eu,e.setTextureCube(t||r,s)}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qh,s)}function Rm(i){switch(i){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return xm;case 35668:case 35672:return vm;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return Sm;case 36295:return bm;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Cm}}function Im(i,t){i.uniform1fv(this.addr,t)}function Pm(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function Lm(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function Dm(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Fm(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nm(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Om(i,t){i.uniform1iv(this.addr,t)}function Bm(i,t){i.uniform2iv(this.addr,t)}function zm(i,t){i.uniform3iv(this.addr,t)}function km(i,t){i.uniform4iv(this.addr,t)}function Gm(i,t){i.uniform1uiv(this.addr,t)}function Vm(i,t){i.uniform2uiv(this.addr,t)}function Hm(i,t){i.uniform3uiv(this.addr,t)}function Wm(i,t){i.uniform4uiv(this.addr,t)}function Xm(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=To(Kh):a=Jh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qm(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tu,r[a])}function Ym(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=To(jh):a=eu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $m(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qh,r[a])}function Zm(i){switch(i){case 5126:return Im;case 35664:return Pm;case 35665:return Lm;case 35666:return Dm;case 35674:return Fm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Gm;case 36294:return Vm;case 36295:return Hm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return $m}}var ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}},Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zm(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function Fh(i,t){i.seq.push(t),i.map[t.id]=t}function Jm(i,t,e){let n=i.name,s=n.length;for(Hl.lastIndex=0;;){let r=Hl.exec(n),a=Hl.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Fh(e,h===void 0?new ql(o,i,t):new Yl(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new $l(o),Fh(e,p)),e=p}}}var Is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Jm(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Km=37297,jm=0;function Qm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Uh=new ee;function tg(i){fe._getMatrix(Uh,fe.workingColorSpace,i);let t=`mat3( ${Uh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Hs:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Qm(i.getShaderSource(t),o)}else return r}function eg(i,t){let e=tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ng={[fl]:"Linear",[pl]:"Reinhard",[ml]:"Cineon",[gl]:"ACESFilmic",[xl]:"AgX",[vl]:"Neutral",[_l]:"Custom"};function ig(i,t){let e=ng[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xo=new X;function sg(){fe.getLuminanceCoefficients(xo);let i=xo.x.toFixed(4),t=xo.y.toFixed(4),e=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function ag(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function pr(i){return i!==""}function Bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(lg,cg)}function cg(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zl(e)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(hg,ug)}function ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var dg={[Gi]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function fg(i){return dg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pg={[wi]:"ENVMAP_MODE_REFRACTION"};function mg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gg={[Ra]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function _g(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gg[i.combine]||"ENVMAP_BLENDING_NONE"}function xg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=fg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=mg(e),p=_g(e),d=rg(e),m=ag(r),_=s.createProgram(),T,u,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pr).join(`
`),T.length>0&&(T+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(pr).join(`
`),u.length>0&&(u+=`
`)):(T=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),u=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?ce.tonemapping_pars_fragment:"",e.toneMapping!==En?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=Zl(a),a=Bh(a,e),a=zh(a,e),o=Zl(o),o=Bh(o,e),o=zh(o,e),a=kh(a),o=kh(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,T=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,u=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=g+T+a,I=g+u+o,w=Nh(s,s.VERTEX_SHADER,b),E=Nh(s,s.FRAGMENT_SHADER,I);s.attachShader(_,w),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(w)||"",k=s.getShaderInfoLog(E)||"",V=B.trim(),j=G.trim(),et=k.trim(),J=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,E);else{let K=Oh(s,w,"vertex"),ft=Oh(s,E,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+K+`
`+ft)}else V!==""?te("WebGLProgram: Program Info Log:",V):(j===""||et==="")&&(st=!1);st&&(C.diagnostics={runnable:J,programLog:V,vertexShader:{log:j,prefix:T},fragmentShader:{log:et,prefix:u}})}s.deleteShader(w),s.deleteShader(E),f=new Is(s,_),y=og(s,_)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,Km)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=E,this}var vg=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kl(t),e.set(t,n)),n}},Kl=class{constructor(t){this.id=vg++,this.code=t,this.usedTimes=0}};function yg(i){return i===Ei||i===hr||i===ur}function Mg(i,t,e,n,s,r){let a=new Xs,o=new Jl,c=new Set,h=[],l=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return c.add(f),f===0?"uv":`uv${f}`}function _(f,y,U,C,B,G){let k=C.fog,V=B.geometry,j=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,et=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,J=t.get(f.envMap||j,et),st=d[f.type],K=n.precision;f.precision!==null&&(K=n.getMaxPrecision(f.precision),K!==f.precision&&te("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));let ft=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Dt=ft!==void 0?ft.length:0,Ft=0;V.morphAttributes.position!==void 0&&(Ft=1),V.morphAttributes.normal!==void 0&&(Ft=2),V.morphAttributes.color!==void 0&&(Ft=3);let se,it,mt,Pt;if(st){let It=ti[st];se=It.vertexShader,it=It.fragmentShader}else{se=f.vertexShader,it=f.fragmentShader;let It=o.getVertexShaderStage(f),ae=o.getFragmentShaderStage(f);o.update(f,It,ae),mt=It.id,Pt=ae.id}let Ht=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Gt=B.isInstancedMesh===!0,Se=B.isBatchedMesh===!0,Xt=!!f.map,ue=!!f.matcap,oe=!!J,ne=oe&&J.isPMREMTexture===!0,we=!!f.aoMap,Me=!!f.lightMap,O=!!f.bumpMap&&f.wireframe===!1,D=!!f.normalMap,L=!!f.displacementMap,F=!!f.emissiveMap,Y=!!f.metalnessMap,q=!!f.roughnessMap,lt=f.anisotropy>0,S=f.clearcoat>0,ut=f.diffuseRoughness>0,dt=f.dispersion>0,yt=f.retroreflectivity>0,rt=f.iridescence>0,Lt=f.sheen>0,St=f.transmission>0,Ut=lt&&!!f.anisotropyMap,A=S&&!!f.clearcoatMap,x=S&&!!f.clearcoatNormalMap,H=S&&!!f.clearcoatRoughnessMap,ct=ut&&!!f.diffuseRoughnessMap,ht=rt&&!!f.iridescenceMap,bt=rt&&!!f.iridescenceThicknessMap,Ct=Lt&&!!f.sheenColorMap,at=Lt&&!!f.sheenRoughnessMap,ot=!!f.specularMap,Tt=!!f.specularColorMap,kt=!!f.specularIntensityMap,N=St&&!!f.transmissionMap,nt=St&&!!f.thicknessMap,_t=!!f.gradientMap,Mt=!!f.alphaMap,Et=f.alphaTest>0,Nt=!!f.alphaHash,Jt=!!f.extensions,xt=En;f.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(xt=i.toneMapping);let re=ne?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,Wt={shaderID:st,shaderType:f.type,shaderName:f.name,vertexShader:se,fragmentShader:it,defines:f.defines,customVertexShaderID:mt,customFragmentShaderID:Pt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:Se,batchingColor:Se&&B._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&B.instanceColor!==null,instancingMorph:Gt&&B.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Xt,matcap:ue,envMap:oe,envMapMode:oe&&J.mapping,envMapPMREM:ne,envMapMaxLod:ne?re.length-1:null,envMapSize:ne?re[0].width:null,aoMap:we,lightMap:Me,bumpMap:O,normalMap:D,displacementMap:L,emissiveMap:F,normalMapObjectSpace:D&&f.normalMapType===ch,normalMapTangentSpace:D&&f.normalMapType===mo,packedNormalMap:D&&f.normalMapType===mo&&yg(f.normalMap.format),metalnessMap:Y,roughnessMap:q,anisotropy:lt,anisotropyMap:Ut,clearcoat:S,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:H,diffuseRoughness:ut,diffuseRoughnessMap:ct,dispersion:dt,retroreflection:yt,iridescence:rt,iridescenceMap:ht,iridescenceThicknessMap:bt,sheen:Lt,sheenColorMap:Ct,sheenRoughnessMap:at,specularMap:ot,specularColorMap:Tt,specularIntensityMap:kt,transmission:St,transmissionMap:N,thicknessMap:nt,gradientMap:_t,opaque:f.transparent===!1&&f.blending===Cs&&f.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Et,alphaHash:Nt,combine:f.combine,mapUv:Xt&&m(f.map.channel),aoMapUv:we&&m(f.aoMap.channel),lightMapUv:Me&&m(f.lightMap.channel),bumpMapUv:O&&m(f.bumpMap.channel),normalMapUv:D&&m(f.normalMap.channel),displacementMapUv:L&&m(f.displacementMap.channel),emissiveMapUv:F&&m(f.emissiveMap.channel),metalnessMapUv:Y&&m(f.metalnessMap.channel),roughnessMapUv:q&&m(f.roughnessMap.channel),anisotropyMapUv:Ut&&m(f.anisotropyMap.channel),clearcoatMapUv:A&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:at&&m(f.sheenRoughnessMap.channel),specularMapUv:ot&&m(f.specularMap.channel),specularColorMapUv:Tt&&m(f.specularColorMap.channel),specularIntensityMapUv:kt&&m(f.specularIntensityMap.channel),transmissionMapUv:N&&m(f.transmissionMap.channel),thicknessMapUv:nt&&m(f.thicknessMap.channel),alphaMapUv:Mt&&m(f.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(D||lt),vertexNormals:!!V.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(Xt||Mt),fog:!!k,useFog:f.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||V.attributes.normal===void 0&&D===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:wt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Ft,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Xt&&f.map.isVideoTexture===!0&&fe.getTransfer(f.map.colorSpace)===ve,decodeVideoTextureEmissive:F&&f.emissiveMap.isVideoTexture===!0&&fe.getTransfer(f.emissiveMap.colorSpace)===ve,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Kn,flipSided:f.side===hn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Jt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&f.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Wt.vertexUv1s=c.has(1),Wt.vertexUv2s=c.has(2),Wt.vertexUv3s=c.has(3),c.clear(),Wt}function T(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let U in f.defines)y.push(U),y.push(f.defines[U]);return f.isRawShaderMaterial===!1&&(u(y,f),g(y,f)),y.push(f.customProgramCacheKey),y.join()}function u(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function g(f,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function b(f){let y=d[f.type],U;if(y){let C=ti[y];U=Sh.clone(C.uniforms)}else U=f.uniforms;return U}function I(f,y){let U=l.get(y);return U!==void 0?++U.usedTimes:(U=new xg(i,y,f,s),h.push(U),l.set(y,U)),U}function w(f){if(--f.usedTimes===0){let y=h.indexOf(f);h[y]=h[h.length-1],h.pop(),l.delete(f.cacheKey),f.destroy()}}function E(f){o.remove(f)}function M(){o.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:b,acquireProgram:I,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:M}}function Sg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,T,u,g){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:T,renderOrder:d.renderOrder,z:u,group:g},i[t]=b):(b.id=d.id,b.object=d,b.geometry=m,b.material=_,b.materialVariant=a(d),b.groupOrder=T,b.renderOrder=d.renderOrder,b.z=u,b.group=g),t++,b}function c(d,m,_,T,u,g,b){b.reversedDepth===!0&&(u=-u);let I=o(d,m,_,T,u,g);_.transmission>0?n.push(I):_.transparent===!0?s.push(I):e.push(I)}function h(d,m,_,T,u,g){let b=o(d,m,_,T,u,g);_.transmission>0?n.unshift(b):_.transparent===!0?s.unshift(b):e.unshift(b)}function l(d,m){e.length>1&&e.sort(d||bg),n.length>1&&n.sort(m||Vh),s.length>1&&s.sort(m||Vh)}function p(){for(let d=t,m=i.length;d<m;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:p,sort:l}}function Tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hh,i.set(n,[a])):s>=r.length?(a=new Hh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Yt};break;case"SpotLight":e={position:new X,direction:new X,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Eg=0;function Cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rg(i){let t=new Ag,e=wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new me,a=new me;function o(h){let l=0,p=0,d=0,m=0,_=0,T=0,u=0,g=0,b=0,I=0,w=0,E=0,M=0,f=0,y=0,U=0;h.sort(Cg);for(let B=0,G=h.length;B<G;B++){let k=h[B],V=k.color,j=k.intensity,et=k.distance,J=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ei?J=k.shadow.map.texture:J=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)l+=V.r*j,p+=V.g*j,d+=V.b*j;else if(k.isSunLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,ft=e.get(k);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[_]=ft,n.sunShadowMap[_]=J;let Dt=K.getViewportCount();for(let Ft=0;Ft<Dt;Ft++)n.sunShadowMatrix[T+Ft]=K.getMatrix(Ft),n.sunShadowCascade[T+Ft]=K._cascadeData[Ft];T+=Dt,_++}n.sun[m]=st,m++}else if(k.isDirectionalLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let K=k.shadow,ft=e.get(k);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,n.directionalShadow[u]=ft,n.directionalShadowMap[u]=J,n.directionalShadowMatrix[u]=k.shadow.matrix,E++}n.directional[u]=st,u++}else if(k.isSpotLight){let st=t.get(k);st.position.setFromMatrixPosition(k.matrixWorld),st.color.copy(V).multiplyScalar(j),st.distance=et,st.coneCos=Math.cos(k.angle),st.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),st.decay=k.decay,n.spot[b]=st;let K=k.shadow;if(k.map&&(n.spotLightMap[y]=k.map,y++,K.updateMatrices(k),k.castShadow&&U++),n.spotLightMatrix[b]=K.matrix,k.castShadow){let ft=e.get(k);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,n.spotShadow[b]=ft,n.spotShadowMap[b]=J,f++}b++}else if(k.isRectAreaLight){let st=t.get(k);st.color.copy(V).multiplyScalar(j),st.halfWidth.set(k.width*.5,0,0),st.halfHeight.set(0,k.height*.5,0),n.rectArea[I]=st,I++}else if(k.isPointLight){let st=t.get(k);if(st.color.copy(k.color).multiplyScalar(k.intensity),st.distance=k.distance,st.decay=k.decay,k.castShadow){let K=k.shadow,ft=e.get(k);ft.shadowIntensity=K.intensity,ft.shadowBias=K.bias,ft.shadowNormalBias=K.normalBias,ft.shadowRadius=K.radius,ft.shadowMapSize=K.mapSize,ft.shadowCameraNear=K.camera.near,ft.shadowCameraFar=K.camera.far,n.pointShadow[g]=ft,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=k.shadow.matrix,M++}n.point[g]=st,g++}else if(k.isHemisphereLight){let st=t.get(k);st.skyColor.copy(k.color).multiplyScalar(j),st.groundColor.copy(k.groundColor).multiplyScalar(j),n.hemi[w]=st,w++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=p,n.ambient[2]=d;let C=n.hash;(C.sunLength!==m||C.directionalLength!==u||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==I||C.hemiLength!==w||C.numSunShadows!==_||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==f||C.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=u,n.spot.length=b,n.rectArea.length=I,n.point.length=g,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+y-U,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=U,C.sunLength=m,C.directionalLength=u,C.pointLength=g,C.spotLength=b,C.rectAreaLength=I,C.hemiLength=w,C.numSunShadows=_,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=f,C.numSpotMaps=y,n.version=Eg++)}function c(h,l){let p=0,d=0,m=0,_=0,T=0,u=0,g=l.matrixWorldInverse;for(let b=0,I=h.length;b<I;b++){let w=h[b];if(w.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),p++}else if(w.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(w.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),_++}else if(w.isRectAreaLight){let E=n.rectArea[T];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),T++}else if(w.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let E=n.hemi[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),u++}}}return{setup:o,setupView:c,state:n}}function Wh(i){let t=new Rg(i),e=[],n=[],s=[];function r(p){l.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function c(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function h(p){t.setupView(e,p)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Ig(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wh(i),t.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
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
}`,Dg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Fg=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Xh=new me,fr=new X,Wl=new X;function Ng(i,t,e){let n=new Mi,s=new Qt,r=new Qt,a=new Te,o=new ma,c=new ga,h={},l=e.maxTextureSize,p={[Ai]:hn,[hn]:Ai,[Kn]:Kn},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Pg,fragmentShader:Lg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new An;_.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new xe(_,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gi;let g=this.type;this.render=function(M,f,y){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;this.type===kc&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gi);let U=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Vi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=g!==this.type;k&&f.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(j=>j.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,j=M.length;V<j;V++){let et=M[V],J=et.shadow;if(J===void 0){te("WebGLShadowMap:",et,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let st=J.getFrameExtents();s.multiply(st),r.copy(J.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/st.x),s.x=r.x*st.x,J.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/st.y),s.y=r.y*st.y,J.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=K,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Es){if(et.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new cn(s.x,s.y,{format:Ei,type:vn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),J.map.texture.name=et.name+".shadowMap",J.map.depthTexture=new Un(s.x,s.y,$e),J.map.depthTexture.name=et.name+".shadowMapDepth",J.map.depthTexture.format=$n,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ye,J.map.depthTexture.magFilter=ye}else et.isPointLight?(J.map=new mr(s.x),J.map.depthTexture=new Zs(s.x,Bn)):(J.map=new cn(s.x,s.y),J.map.depthTexture=new Un(s.x,s.y,Bn)),J.map.depthTexture.name=et.name+".shadowMap",J.map.depthTexture.format=$n,this.type===Gi?(J.map.depthTexture.compareFunction=K?Rl:Cl,J.map.depthTexture.minFilter=Ye,J.map.depthTexture.magFilter=Ye):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ye,J.map.depthTexture.magFilter=ye);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ft=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();et.isPointLight!==!0&&J.updateMatrices(et,y);let Dt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:y.layers;for(let Ft=0;Ft<ft;Ft++){let se=J.getCamera(Ft);if(et.isPointLight){let it=J.camera,mt=J.matrix,Pt=et.distance||it.far;Pt!==it.far&&(it.far=Pt,it.updateProjectionMatrix()),fr.setFromMatrixPosition(et.matrixWorld),it.position.copy(fr),Wl.copy(it.position),Wl.add(Dg[Ft]),it.up.copy(Fg[Ft]),it.lookAt(Wl),it.updateMatrixWorld(),mt.makeTranslation(-fr.x,-fr.y,-fr.z),Xh.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Xh,it.coordinateSystem,it.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ft),i.clear();else{Ft===0&&(i.setRenderTarget(J.map),i.clear());let it=J.getViewport(Ft);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),G.viewport(a)}n=J.getFrustum(Ft),w(f,y,se,et,Dt,this.type)}J.isPointLightShadow!==!0&&this.type===Es&&b(J,y),J.needsUpdate=!1}g=this.type,u.needsUpdate=!1,i.setRenderTarget(U,C,B)};function b(M,f){let y=t.update(T);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new cn(s.x,s.y,{format:Ei,type:vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(f,null,y,d,T,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(f,null,y,m,T,null)}function I(M,f,y,U){let C=null,B=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)C=B;else if(C=y.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let G=C.uuid,k=f.uuid,V=h[G];V===void 0&&(V={},h[G]=V);let j=V[k];j===void 0&&(j=C.clone(),V[k]=j,f.addEventListener("dispose",E)),C=j}if(C.visible=f.visible,C.wireframe=f.wireframe,U===Es?C.side=f.shadowSide!==null?f.shadowSide:f.side:C.side=f.shadowSide!==null?f.shadowSide:p[f.side],C.alphaMap=f.alphaMap,C.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,C.map=f.map,C.clipShadows=f.clipShadows,C.clippingPlanes=f.clippingPlanes,C.clipIntersection=f.clipIntersection,C.displacementMap=f.displacementMap,C.displacementScale=f.displacementScale,C.displacementBias=f.displacementBias,C.wireframeLinewidth=f.wireframeLinewidth,C.linewidth=f.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=i.properties.get(C);G.light=y}return C}function w(M,f,y,U,C,B){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Es)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let V=t.update(M),j=M.material;if(Array.isArray(j)){let et=V.groups;for(let J=0,st=et.length;J<st;J++){let K=et[J],ft=j[K.materialIndex];if(ft&&ft.visible){let Dt=I(M,ft,U,B);M.onBeforeShadow(i,M,f,y,V,Dt,K),i.renderBufferDirect(y,null,V,Dt,M,K),M.onAfterShadow(i,M,f,y,V,Dt,K)}}}else if(j.visible){let et=I(M,j,U,B);M.onBeforeShadow(i,M,f,y,V,et,null),i.renderBufferDirect(y,null,V,et,M,null),M.onAfterShadow(i,M,f,y,V,et,null)}}let k=M.children;for(let V=0,j=k.length;V<j;V++)w(k[V],f,y,U,C,B)}function E(M){M.target.removeEventListener("dispose",E);for(let y in h){let U=h[y],C=M.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function Ug(i,t){function e(){let N=!1,nt=new Te,_t=null,Mt=new Te(0,0,0,0);return{setMask:function(Et){_t!==Et&&!N&&(i.colorMask(Et,Et,Et,Et),_t=Et)},setLocked:function(Et){N=Et},setClear:function(Et,Nt,Jt,xt,re){re===!0&&(Et*=xt,Nt*=xt,Jt*=xt),nt.set(Et,Nt,Jt,xt),Mt.equals(nt)===!1&&(i.clearColor(Et,Nt,Jt,xt),Mt.copy(nt))},reset:function(){N=!1,_t=null,Mt.set(-1,0,0,0)}}}function n(){let N=!1,nt=!1,_t=null,Mt=null,Et=null;return{setReversed:function(Nt){if(nt!==Nt){let Jt=t.get("EXT_clip_control");Nt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),nt=Nt;let xt=Et;Et=null,this.setClear(xt)}},getReversed:function(){return nt},setTest:function(Nt){Nt?wt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(Nt){_t!==Nt&&!N&&(i.depthMask(Nt),_t=Nt)},setFunc:function(Nt){if(nt&&(Nt=yh[Nt]),Mt!==Nt){switch(Nt){case Kr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case Qr:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Nt}},setLocked:function(Nt){N=Nt},setClear:function(Nt){Et!==Nt&&(Et=Nt,nt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){N=!1,_t=null,Mt=null,Et=null,nt=!1}}}function s(){let N=!1,nt=null,_t=null,Mt=null,Et=null,Nt=null,Jt=null,xt=null,re=null;return{setTest:function(Wt){N||(Wt?wt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(Wt){nt!==Wt&&!N&&(i.stencilMask(Wt),nt=Wt)},setFunc:function(Wt,It,ae){(_t!==Wt||Mt!==It||Et!==ae)&&(i.stencilFunc(Wt,It,ae),_t=Wt,Mt=It,Et=ae)},setOp:function(Wt,It,ae){(Nt!==Wt||Jt!==It||xt!==ae)&&(i.stencilOp(Wt,It,ae),Nt=Wt,Jt=It,xt=ae)},setLocked:function(Wt){N=Wt},setClear:function(Wt){re!==Wt&&(i.clearStencil(Wt),re=Wt)},reset:function(){N=!1,nt=null,_t=null,Mt=null,Et=null,Nt=null,Jt=null,xt=null,re=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,l={},p={},d={},m=new WeakMap,_=[],T=null,u=!1,g=null,b=null,I=null,w=null,E=null,M=null,f=null,y=new Yt(0,0,0),U=0,C=!1,B=null,G=null,k=null,V=null,j=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,st=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=st>=1):K.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=st>=2);let ft=null,Dt={},Ft=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),it=new Te().fromArray(Ft),mt=new Te().fromArray(se);function Pt(N,nt,_t,Mt){let Et=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(N,Nt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<_t;Jt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(nt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Nt}let Ht={};Ht[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(ps),D(!1),L(al),wt(i.CULL_FACE),Me(Vi);function wt(N){l[N]!==!0&&(i.enable(N),l[N]=!0)}function Gt(N){l[N]!==!1&&(i.disable(N),l[N]=!1)}function Se(N,nt){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===nt&&d[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),d[i.DRAW_FRAMEBUFFER]=nt,d[i.READ_FRAMEBUFFER]=nt,!0):d[N]===nt?!1:(i.bindFramebuffer(N,nt),d[N]=nt,!0)}function Xt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function ue(N,nt){let _t=_,Mt=!1;if(N){_t=m.get(nt),_t===void 0&&(_t=[],m.set(nt,_t));let Et=N.textures;if(_t.length!==Et.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,Jt=Et.length;Nt<Jt;Nt++)_t[Nt]=i.COLOR_ATTACHMENT0+Nt;_t.length=Et.length,Mt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(_t)}function oe(N){return T!==N?(i.useProgram(N),T=N,!0):!1}let ne={[Hi]:i.FUNC_ADD,[Vc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};ne[Wc]=i.MIN,ne[Xc]=i.MAX;let we={[qc]:i.ZERO,[Yc]:i.ONE,[$c]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[th]:i.SRC_ALPHA_SATURATE,[jc]:i.DST_COLOR,[Jc]:i.DST_ALPHA,[Zc]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[Qc]:i.ONE_MINUS_DST_COLOR,[Kc]:i.ONE_MINUS_DST_ALPHA,[eh]:i.CONSTANT_COLOR,[nh]:i.ONE_MINUS_CONSTANT_COLOR,[ih]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(N,nt,_t,Mt,Et,Nt,Jt,xt,re,Wt){if(N===Vi){u===!0&&(Gt(i.BLEND),u=!1);return}if(u===!1&&(wt(i.BLEND),u=!0),N!==Gc){if(N!==g||Wt!==C){if((b!==Hi||E!==Hi)&&(i.blendEquation(i.FUNC_ADD),b=Hi,E=Hi),Wt)switch(N){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFunc(i.ONE,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",N);break}else switch(N){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cl:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hl:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",N);break}I=null,w=null,M=null,f=null,y.set(0,0,0),U=0,g=N,C=Wt}return}Et=Et||nt,Nt=Nt||_t,Jt=Jt||Mt,(nt!==b||Et!==E)&&(i.blendEquationSeparate(ne[nt],ne[Et]),b=nt,E=Et),(_t!==I||Mt!==w||Nt!==M||Jt!==f)&&(i.blendFuncSeparate(we[_t],we[Mt],we[Nt],we[Jt]),I=_t,w=Mt,M=Nt,f=Jt),(xt.equals(y)===!1||re!==U)&&(i.blendColor(xt.r,xt.g,xt.b,re),y.copy(xt),U=re),g=N,C=!1}function O(N,nt){N.side===Kn?Gt(i.CULL_FACE):wt(i.CULL_FACE);let _t=N.side===hn;nt&&(_t=!_t),D(_t),N.blending===Cs&&N.transparent===!1?Me(Vi):Me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Mt=N.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Y(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function D(N){B!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),B=N)}function L(N){N!==Bc?(wt(i.CULL_FACE),N!==G&&(N===al?i.cullFace(i.BACK):N===zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),G=N}function F(N){N!==k&&(J&&i.lineWidth(N),k=N)}function Y(N,nt,_t){N?(wt(i.POLYGON_OFFSET_FILL),(V!==nt||j!==_t)&&(V=nt,j=_t,a.getReversed()&&(nt=-nt,_t=-_t),i.polygonOffset(nt,_t))):Gt(i.POLYGON_OFFSET_FILL)}function q(N){N?wt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function lt(N){N===void 0&&(N=i.TEXTURE0+et-1),ft!==N&&(i.activeTexture(N),ft=N)}function S(N,nt,_t){_t===void 0&&(ft===null?_t=i.TEXTURE0+et-1:_t=ft);let Mt=Dt[_t];Mt===void 0&&(Mt={type:void 0,texture:void 0},Dt[_t]=Mt),(Mt.type!==N||Mt.texture!==nt)&&(ft!==_t&&(i.activeTexture(_t),ft=_t),i.bindTexture(N,nt||Ht[N]),Mt.type=N,Mt.texture=nt)}function ut(){let N=Dt[ft];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function rt(){try{i.texSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function A(){try{i.texStorage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function x(){try{i.texStorage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){jt("WebGLState:",N)}}function ct(){try{i.texImage3D(...arguments)}catch(N){jt("WebGLState:",N)}}function ht(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function bt(N,nt){p[N]!==nt&&(i.pixelStorei(N,nt),p[N]=nt)}function Ct(N){it.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),it.copy(N))}function at(N){mt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),mt.copy(N))}function ot(N,nt){let _t=h.get(nt);_t===void 0&&(_t=new WeakMap,h.set(nt,_t));let Mt=_t.get(N);Mt===void 0&&(Mt=i.getUniformBlockIndex(nt,N.name),i.uniformBlockBinding(nt,Mt,Mt),_t.set(N,Mt))}function Tt(N,nt,_t){let Et=h.get(nt).get(N);c[Et]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,_t),c[Et]=_t)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},p={},ft=null,Dt={},d={},c={},m=new WeakMap,_=[],T=null,u=!1,g=null,b=null,I=null,w=null,E=null,M=null,f=null,y=new Yt(0,0,0),U=0,C=!1,B=null,G=null,k=null,V=null,j=null,it.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Gt,bindFramebuffer:Se,getBoundFramebuffer:Xt,drawBuffers:ue,useProgram:oe,setBlending:Me,setMaterial:O,setFlipSided:D,setCullFace:L,setLineWidth:F,setPolygonOffset:Y,setScissorTest:q,activeTexture:lt,bindTexture:S,unbindTexture:ut,compressedTexImage2D:dt,compressedTexImage3D:yt,texImage2D:H,texImage3D:ct,pixelStorei:bt,getParameter:ht,updateUBOMapping:ot,uniformBlockBinding:Tt,texStorage2D:A,texStorage3D:x,texSubImage2D:rt,texSubImage3D:Lt,compressedTexSubImage2D:St,compressedTexSubImage3D:Ut,scissor:Ct,viewport:at,reset:kt}}function Og(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Qt,l=new WeakMap,p=new Set,d,m=new WeakMap,_=new Set,T=new FinalizationRegistry(A=>_.delete(A)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return u?new OffscreenCanvas(A,x):gs("canvas")}function b(A,x,H){let ct=1,ht=Ut(A);if((ht.width>H||ht.height>H)&&(ct=H/Math.max(ht.width,ht.height)),ct<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let bt=Math.floor(ct*ht.width),Ct=Math.floor(ct*ht.height);d===void 0&&(d=g(bt,Ct));let at=x?g(bt,Ct):d;return at.width=bt,at.height=Ct,at.getContext("2d").drawImage(A,0,0,bt,Ct),te("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+bt+"x"+Ct+")."),at}else return"data"in A&&te("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),A;return A}function I(A){return A.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,x,H,ct,ht,bt=!1){if(A!==null){if(i[A]!==void 0)return i[A];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Ct;ct&&(Ct=t.get("EXT_texture_norm16"),Ct||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=x;if(x===i.RED&&(H===i.FLOAT&&(at=i.R32F),H===i.HALF_FLOAT&&(at=i.R16F),H===i.UNSIGNED_BYTE&&(at=i.R8),H===i.UNSIGNED_SHORT&&Ct&&(at=Ct.R16_EXT),H===i.SHORT&&Ct&&(at=Ct.R16_SNORM_EXT)),x===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(at=i.R8UI),H===i.UNSIGNED_SHORT&&(at=i.R16UI),H===i.UNSIGNED_INT&&(at=i.R32UI),H===i.BYTE&&(at=i.R8I),H===i.SHORT&&(at=i.R16I),H===i.INT&&(at=i.R32I)),x===i.RG&&(H===i.FLOAT&&(at=i.RG32F),H===i.HALF_FLOAT&&(at=i.RG16F),H===i.UNSIGNED_BYTE&&(at=i.RG8),H===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RG16_EXT),H===i.SHORT&&Ct&&(at=Ct.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(at=i.RG8UI),H===i.UNSIGNED_SHORT&&(at=i.RG16UI),H===i.UNSIGNED_INT&&(at=i.RG32UI),H===i.BYTE&&(at=i.RG8I),H===i.SHORT&&(at=i.RG16I),H===i.INT&&(at=i.RG32I)),x===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(at=i.RGB8UI),H===i.UNSIGNED_SHORT&&(at=i.RGB16UI),H===i.UNSIGNED_INT&&(at=i.RGB32UI),H===i.BYTE&&(at=i.RGB8I),H===i.SHORT&&(at=i.RGB16I),H===i.INT&&(at=i.RGB32I)),x===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),H===i.UNSIGNED_INT&&(at=i.RGBA32UI),H===i.BYTE&&(at=i.RGBA8I),H===i.SHORT&&(at=i.RGBA16I),H===i.INT&&(at=i.RGBA32I)),x===i.RGB&&(H===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RGB16_EXT),H===i.SHORT&&Ct&&(at=Ct.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),x===i.RGBA){let ot=bt?Hs:fe.getTransfer(ht);H===i.FLOAT&&(at=i.RGBA32F),H===i.HALF_FLOAT&&(at=i.RGBA16F),H===i.UNSIGNED_BYTE&&(at=ot===ve?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&Ct&&(at=Ct.RGBA16_EXT),H===i.SHORT&&Ct&&(at=Ct.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function f(A,x){let H;return A?x===null||x===Bn||x===Xi?H=i.DEPTH24_STENCIL8:x===$e?H=i.DEPTH32F_STENCIL8:x===Rs&&(H=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Bn||x===Xi?H=i.DEPTH_COMPONENT24:x===$e?H=i.DEPTH_COMPONENT32F:x===Rs&&(H=i.DEPTH_COMPONENT16),H}function y(A,x){return I(A)===!0||A.isFramebufferTexture&&A.minFilter!==ye&&A.minFilter!==Ye?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function U(A){let x=new WeakRef(A);n.get(A).__ref=x,_.add(x),T.register(A,x,x)}function C(A){let x=n.get(A).__ref;x!==void 0&&(_.delete(x),T.unregister(x))}function B(A){k(A.target)}function G(A){V(A.target)}function k(A){A.removeEventListener("dispose",B),C(A),et(A),A.isVideoTexture&&l.delete(A),A.isHTMLTexture&&p.delete(A)}function V(A){A.removeEventListener("dispose",G),C(A),st(A)}function j(){for(let A of _){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?V(x):k(x))}_.clear(),p.clear()}function et(A){let x=n.get(A);if(x.__webglInit===void 0)return;let H=A.source,ct=m.get(H);if(ct){let ht=ct[x.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&J(A),Object.keys(ct).length===0&&m.delete(H)}n.remove(A)}function J(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let H=A.source,ct=m.get(H);delete ct[x.__cacheKey],a.memory.textures--}function st(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let H=A.depthTexture;if(H&&H.renderTarget===A&&k(H),A.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(x.__webglFramebuffer[ht]))for(let bt=0;bt<x.__webglFramebuffer[ht].length;bt++)i.deleteFramebuffer(x.__webglFramebuffer[ht][bt]);else i.deleteFramebuffer(x.__webglFramebuffer[ht]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ht])}else{if(Array.isArray(x.__webglFramebuffer))for(let ht=0;ht<x.__webglFramebuffer.length;ht++)i.deleteFramebuffer(x.__webglFramebuffer[ht]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ht=0;ht<x.__webglColorRenderbuffer.length;ht++)x.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ht]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ct=A.textures;for(let ht=0,bt=ct.length;ht<bt;ht++){let Ct=n.get(ct[ht]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),a.memory.textures--),n.remove(ct[ht])}n.remove(A)}let K=0;function ft(){K=0}function Dt(){return K}function Ft(A){K=A}function se(){let A=K;return A>=s.maxTextures&&te("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,A}function it(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function mt(A,x){let H=n.get(A);if(A.isVideoTexture&&Lt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){let ct=A.image;if(ct===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(H,A,x);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+x)}function Pt(A,x){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Me(H,A,x);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+x)}function Ht(A,x){let H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){Me(H,A,x);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+x)}function wt(A,x){let H=n.get(A);if(A.version>0&&H.__version!==A.version){O(H,A,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+x)}let Gt={[sa]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},Se={[ye]:i.NEAREST,[Ia]:i.NEAREST_MIPMAP_NEAREST,[Ml]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[oh]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Xt={[uh]:i.NEVER,[Il]:i.ALWAYS,[dh]:i.LESS,[Cl]:i.LEQUAL,[fh]:i.EQUAL,[Rl]:i.GEQUAL,[ph]:i.GREATER,[mh]:i.NOTEQUAL};function ue(A,x){let H=x.magFilter,ct=x.minFilter;if(x.type===$e&&x.format!==$n&&x.format!==jn&&t.has("OES_texture_float_linear")===!1&&((H!==ye||ct!==ye&&ct!==Ia)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ye,ct=ct!==ye&&ct!==Ye&&x.mipmaps.length>0?Ia:ye),i.texParameteri(A,i.TEXTURE_WRAP_S,Gt[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Gt[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Gt[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Se[H]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Se[ct]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Xt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ye||x.minFilter!==Ml&&x.minFilter!==Wi||x.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function oe(A,x){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",B),U(x));let ct=x.source,ht=m.get(ct);ht===void 0&&(ht={},m.set(ct,ht));let bt=it(x);if(bt!==A.__cacheKey){ht[bt]===void 0&&(ht[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ht[bt].usedTimes++;let Ct=ht[A.__cacheKey];Ct!==void 0&&(ht[A.__cacheKey].usedTimes--,Ct.usedTimes===0&&J(x)),A.__cacheKey=bt,A.__webglTexture=ht[bt].texture}return H}function ne(A,x,H){return Math.floor(Math.floor(A/H)/x)}function we(A,x,H,ct){let bt=A.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,H,ct,x.data);else{bt.sort((kt,N)=>kt.start-N.start);let Ct=0;for(let kt=1;kt<bt.length;kt++){let N=bt[Ct],nt=bt[kt],_t=N.start+N.count,Mt=ne(nt.start,x.width,4),Et=ne(N.start,x.width,4);nt.start<=_t+1&&Mt===Et&&ne(nt.start+nt.count-1,x.width,4)===Mt?N.count=Math.max(N.count,nt.start+nt.count-N.start):(++Ct,bt[Ct]=nt)}bt.length=Ct+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let kt=0,N=bt.length;kt<N;kt++){let nt=bt[kt],_t=Math.floor(nt.start/4),Mt=Math.ceil(nt.count/4),Et=_t%x.width,Nt=Math.floor(_t/x.width),Jt=Mt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Nt,Jt,xt,H,ct,x.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Me(A,x,H){let ct=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ct=i.TEXTURE_3D);let ht=oe(A,x),bt=x.source;e.bindTexture(ct,A.__webglTexture,i.TEXTURE0+H);let Ct=n.get(bt);if(bt.version!==Ct.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let xt=fe.getPrimaries(fe.workingColorSpace),re=x.colorSpace===hi?null:fe.getPrimaries(x.colorSpace),Wt=x.colorSpace===hi||xt===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ot=b(x.image,!1,s.maxTextureSize);ot=St(x,ot);let Tt=r.convert(x.format,x.colorSpace),kt=r.convert(x.type),N=M(x.internalFormat,Tt,kt,x.normalized,x.colorSpace,x.isVideoTexture);ue(ct,x);let nt,_t=x.mipmaps,Mt=x.isVideoTexture!==!0,Et=Ct.__version===void 0||ht===!0,Nt=bt.dataReady,Jt=y(x,ot);if(x.isDepthTexture)N=f(x.format===jn,x.type),Et&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,N,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,N,ot.width,ot.height,0,Tt,kt,null));else if(x.isDataTexture)if(_t.length>0){Mt&&Et&&e.texStorage2D(i.TEXTURE_2D,Jt,N,_t[0].width,_t[0].height);for(let xt=0,re=_t.length;xt<re;xt++)nt=_t[xt],Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,Tt,kt,nt.data):e.texImage2D(i.TEXTURE_2D,xt,N,nt.width,nt.height,0,Tt,kt,nt.data);x.generateMipmaps=!1}else Mt?(Et&&e.texStorage2D(i.TEXTURE_2D,Jt,N,ot.width,ot.height),Nt&&we(x,ot,Tt,kt)):e.texImage2D(i.TEXTURE_2D,0,N,ot.width,ot.height,0,Tt,kt,ot.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Mt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,N,_t[0].width,_t[0].height,ot.depth);for(let xt=0,re=_t.length;xt<re;xt++)if(nt=_t[xt],x.format!==zn)if(Tt!==null)if(Mt){if(Nt)if(x.layerUpdates.size>0){let Wt=Ol(nt.width,nt.height,x.format,x.type);for(let It of x.layerUpdates){let ae=nt.data.subarray(It*Wt/nt.data.BYTES_PER_ELEMENT,(It+1)*Wt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,It,nt.width,nt.height,1,Tt,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,ot.depth,Tt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,N,nt.width,nt.height,ot.depth,0,nt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,ot.depth,Tt,kt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,N,nt.width,nt.height,ot.depth,0,Tt,kt,nt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Mt&&Et&&e.texStorage2D(i.TEXTURE_2D,Jt,N,_t[0].width,_t[0].height);for(let xt=0,re=_t.length;xt<re;xt++)nt=_t[xt],x.format!==zn?Tt!==null?Mt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,Tt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,N,nt.width,nt.height,0,nt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,Tt,kt,nt.data):e.texImage2D(i.TEXTURE_2D,xt,N,nt.width,nt.height,0,Tt,kt,nt.data)}else if(x.isDataArrayTexture)if(Mt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,N,ot.width,ot.height,ot.depth),Nt)if(x.layerUpdates.size>0){let xt=Ol(ot.width,ot.height,x.format,x.type);for(let re of x.layerUpdates){let Wt=ot.data.subarray(re*xt/ot.data.BYTES_PER_ELEMENT,(re+1)*xt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,ot.width,ot.height,1,Tt,kt,Wt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,kt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ot.width,ot.height,ot.depth,0,Tt,kt,ot.data);else if(x.isData3DTexture)Mt?(Et&&e.texStorage3D(i.TEXTURE_3D,Jt,N,ot.width,ot.height,ot.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,kt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,N,ot.width,ot.height,ot.depth,0,Tt,kt,ot.data);else if(x.isFramebufferTexture){if(Et)if(Mt)e.texStorage2D(i.TEXTURE_2D,Jt,N,ot.width,ot.height);else{let xt=ot.width,re=ot.height;for(let Wt=0;Wt<Jt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,N,xt,re,0,Tt,kt,null),xt>>=1,re>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==xt){xt.appendChild(ot),p.add(x),xt.onpaint=ae=>{let Le=ae.changedElements;for(let pn of p)Le.includes(pn.image)&&(pn.needsUpdate=!0)},xt.requestPaint();return}let re;try{re=xt.getElementImageDefaultSize(ot)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;xt.requestPaint();return}let Wt=Math.ceil(re.width),It=Math.ceil(re.height);if(Wt===0||It===0)return;(Et||A.__width!==Wt||A.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Wt,A.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Wt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Mt&&Et){let xt=Ut(_t[0]);e.texStorage2D(i.TEXTURE_2D,Jt,N,xt.width,xt.height)}for(let xt=0,re=_t.length;xt<re;xt++)nt=_t[xt],Mt?Nt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Tt,kt,nt):e.texImage2D(i.TEXTURE_2D,xt,N,Tt,kt,nt);x.generateMipmaps=!1}else if(Mt){if(Et){let xt=Ut(ot);e.texStorage2D(i.TEXTURE_2D,Jt,N,xt.width,xt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,kt,ot)}else e.texImage2D(i.TEXTURE_2D,0,N,Tt,kt,ot);I(x)&&x.mipmapsAutoUpdate===!0&&w(ct),Ct.__version=bt.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function O(A,x,H){if(x.image.length!==6)return;let ct=oe(A,x),ht=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);let bt=n.get(ht);if(ht.version!==bt.__version||ct===!0){e.activeTexture(i.TEXTURE0+H);let Ct=fe.getPrimaries(fe.workingColorSpace),at=x.colorSpace===hi?null:fe.getPrimaries(x.colorSpace),ot=x.colorSpace===hi||Ct===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Tt=x.isCompressedTexture||x.image[0].isCompressedTexture,kt=x.image[0]&&x.image[0].isDataTexture,N=[];for(let It=0;It<6;It++)!Tt&&!kt?N[It]=b(x.image[It],!0,s.maxCubemapSize):N[It]=kt?x.image[It].image:x.image[It],N[It]=St(x,N[It]);let nt=N[0],_t=r.convert(x.format,x.colorSpace),Mt=r.convert(x.type),Et=M(x.internalFormat,_t,Mt,x.normalized,x.colorSpace),Nt=x.isVideoTexture!==!0,Jt=bt.__version===void 0||ct===!0,xt=ht.dataReady,re=y(x,nt);ue(i.TEXTURE_CUBE_MAP,x);let Wt;if(x.isDepthTexture){if(Et=f(x.format===jn,x.type),Jt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,nt.width,nt.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,nt.width,nt.height,0,_t,Mt,null)}else if(Tt){Nt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Et,nt.width,nt.height);for(let It=0;It<6;It++){Wt=N[It].mipmaps;for(let ae=0;ae<Wt.length;ae++){let Le=Wt[ae];x.format!==zn?_t!==null?Nt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae,0,0,Le.width,Le.height,_t,Le.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae,Et,Le.width,Le.height,0,Le.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae,0,0,Le.width,Le.height,_t,Mt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae,Et,Le.width,Le.height,0,_t,Mt,Le.data)}}}else{if(Wt=x.mipmaps,Nt&&Jt){Wt.length>0&&re++;let It=Ut(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Et,It.width,It.height)}for(let It=0;It<6;It++)if(kt){Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,N[It].width,N[It].height,_t,Mt,N[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,N[It].width,N[It].height,0,_t,Mt,N[It].data);for(let ae=0;ae<Wt.length;ae++){let pn=Wt[ae].image[It].image;Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae+1,0,0,pn.width,pn.height,_t,Mt,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae+1,Et,pn.width,pn.height,0,_t,Mt,pn.data)}}else{Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,_t,Mt,N[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,_t,Mt,N[It]);for(let ae=0;ae<Wt.length;ae++){let Le=Wt[ae];Nt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae+1,0,0,_t,Mt,Le.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ae+1,Et,_t,Mt,Le.image[It])}}}I(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),bt.__version=ht.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function D(A,x,H,ct,ht,bt){let Ct=r.convert(H.format,H.colorSpace),at=r.convert(H.type),ot=M(H.internalFormat,Ct,at,H.normalized,H.colorSpace),Tt=n.get(x),kt=n.get(H);if(kt.__renderTarget=x,!Tt.__hasExternalTextures){let N=Math.max(1,x.width>>bt),nt=Math.max(1,x.height>>bt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,bt,ot,N,nt,x.depth,0,Ct,at,null):e.texImage2D(ht,bt,ot,N,nt,0,Ct,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ht,kt.__webglTexture,0,yt(x)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ht,kt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(A,x,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let ct=x.depthTexture,ht=ct&&ct.isDepthTexture?ct.type:null,bt=f(x.stencilBuffer,ht),Ct=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(x),bt,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(x),bt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,bt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,A)}else{let ct=x.textures;for(let ht=0;ht<ct.length;ht++){let bt=ct[ht],Ct=r.convert(bt.format,bt.colorSpace),at=r.convert(bt.type),ot=M(bt.internalFormat,Ct,at,bt.normalized,bt.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(x),ot,x.width,x.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(x),ot,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ot,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function F(A,x,H){let ct=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(x.depthTexture);ht.__renderTarget=x;let bt=ct?x.depthTexture.image[0]:x.depthTexture.image;(!ht.__webglTexture||bt.width!==x.width||bt.height!==x.height)&&(bt.width=x.width,bt.height=x.height,x.depthTexture.needsUpdate=!0),ct?wt(x.depthTexture,0):mt(x.depthTexture,0);let Ct=ht.__webglTexture,at=yt(x),ot=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,Tt=x.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===$n)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ot,Ct,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ot,Ct,0);else if(x.depthTexture.format===jn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ot,Ct,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ot,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y(A){let x=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let ct=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ct){let ht=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ct.removeEventListener("dispose",ht)};ct.addEventListener("dispose",ht),x.__depthDisposeCallback=ht}x.__boundDepthTexture=ct}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(H)for(let ct=0;ct<6;ct++)F(x.__webglFramebuffer[ct],A,ct);else A.texture.mipmaps.length>0?F(x.__webglFramebuffer[0],A,0):F(x.__webglFramebuffer,A,0);else if(H){x.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ct]),x.__webglDepthbuffer[ct]===void 0)x.__webglDepthbuffer[ct]=i.createRenderbuffer(),L(x.__webglDepthbuffer[ct],A,!1);else{let ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=x.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,bt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),L(x.__webglDepthbuffer,A,!1);else{let ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(A,x,H){let ct=n.get(A);x!==void 0&&D(ct.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Y(A)}function lt(A){let x=A.texture,H=n.get(A),ct=n.get(x);A.addEventListener("dispose",G),U(A);let ht=A.textures,bt=A.isWebGLCubeRenderTarget===!0,Ct=ht.length>1;if(Ct||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=x.version,a.memory.textures++),bt){H.__webglFramebuffer=[];for(let at=0;at<6;at++)if(x.mipmaps.length>0){H.__webglFramebuffer[at]=[];for(let ot=0;ot<x.mipmaps.length;ot++)H.__webglFramebuffer[at][ot]=i.createFramebuffer()}else H.__webglFramebuffer[at]=i.createFramebuffer()}else{if(x.mipmaps.length>0){H.__webglFramebuffer=[];for(let at=0;at<x.mipmaps.length;at++)H.__webglFramebuffer[at]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let at=0,ot=ht.length;at<ot;at++){let Tt=n.get(ht[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let at=0;at<ht.length;at++){let ot=ht[at];H.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[at]);let Tt=r.convert(ot.format,ot.colorSpace),kt=r.convert(ot.type),N=M(ot.internalFormat,Tt,kt,ot.normalized,ot.colorSpace,A.isXRRenderTarget===!0),nt=yt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,N,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,H.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),L(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),ue(i.TEXTURE_CUBE_MAP,x);for(let at=0;at<6;at++)if(x.mipmaps.length>0)for(let ot=0;ot<x.mipmaps.length;ot++)D(H.__webglFramebuffer[at][ot],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else D(H.__webglFramebuffer[at],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);I(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let at=0,ot=ht.length;at<ot;at++){let Tt=ht[at],kt=n.get(Tt),N=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(N=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,kt.__webglTexture),ue(N,Tt),D(H.__webglFramebuffer,A,Tt,i.COLOR_ATTACHMENT0+at,N,0),I(Tt)&&w(N)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(at=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,ct.__webglTexture),ue(at,x),x.mipmaps.length>0)for(let ot=0;ot<x.mipmaps.length;ot++)D(H.__webglFramebuffer[ot],A,x,i.COLOR_ATTACHMENT0,at,ot);else D(H.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,at,0);I(x)?w(at):x.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Y(A)}function S(A){let x=A.textures;for(let H=0,ct=x.length;H<ct;H++){let ht=x[H];if(I(ht)&&ht.mipmapsAutoUpdate===!0){let bt=E(A),Ct=n.get(ht).__webglTexture;e.bindTexture(bt,Ct),w(bt),e.unbindTexture()}}}let ut=[];function dt(A){if(A.samples>0){if(rt(A)===!1){let x=A.textures,H=A.width,ct=A.height,ht=i.COLOR_BUFFER_BIT,bt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(A),at=x.length>1;if(at)for(let Tt=0;Tt<x.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<x.length;Tt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let kt=n.get(x[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,H,ct,0,0,H,ct,ht,i.NEAREST),c===!0&&(ut.length=0,ut.push(i.COLOR_ATTACHMENT0+Tt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ut.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<x.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);let kt=n.get(x[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function yt(A){return Math.min(s.maxSamples,A.samples)}function rt(A){let x=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Lt(A){let x=a.render.frame;l.get(A)!==x&&(l.set(A,x),A.update())}function St(A,x){let H=A.colorSpace,ct=A.format,ht=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Vs&&H!==hi&&(fe.getTransfer(H)===ve?(ct!==zn||ht!==fn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",H)),x}function Ut(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=se,this.resetTextureUnits=ft,this.getTextureUnits=Dt,this.setTextureUnits=Ft,this.setTexture2D=mt,this.setTexture2DArray=Pt,this.setTexture3D=Ht,this.setTextureCube=wt,this.rebindTextures=q,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=D,this.useMultisampledRTT=rt,this.dispose=j}function Bg(i,t){function e(n,s=hi){let r,a=fe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Da)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sl)return i.BYTE;if(n===bl)return i.SHORT;if(n===Rs)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===$e)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===El)return i.RGB;if(n===zn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Fa)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===ar||n===or||n===lr||n===cr)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===ka||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===hr||n===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Ha)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xa)return r.COMPRESSED_R11_EAC;if(n===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===hr)return r.COMPRESSED_RG11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$a||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$a)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===to)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===no)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===io)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===co||n===ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lo)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uo||n===fo||n===ur||n===po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:zg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,p=null,d=null,m=null,_=null,T=typeof XRWebGLBinding<"u",u=new jl,g={},b=e.getContextAttributes(),I=null,w=null,E=[],M=[],f=new Qt,y=null,U=null,C=new tn;C.viewport=new Te;let B=new tn;B.viewport=new Te;let G=[C,B],k=new Ea,V=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let mt=E[it];return mt===void 0&&(mt=new vs,E[it]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(it){let mt=E[it];return mt===void 0&&(mt=new vs,E[it]=mt),mt.getGripSpace()},this.getHand=function(it){let mt=E[it];return mt===void 0&&(mt=new vs,E[it]=mt),mt.getHandSpace()};function et(it){let mt=M.indexOf(it.inputSource);if(mt===-1)return;let Pt=E[mt];Pt!==void 0&&(Pt.update(it.inputSource,it.frame,h||a),Pt.dispatchEvent({type:it.type,data:it.inputSource}))}function J(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",st);for(let it=0;it<E.length;it++){let mt=M[it];mt!==null&&(M[it]=null,E[it].disconnect(mt))}V=null,j=null,u.reset();for(let it in g)delete g[it];if(t.setRenderTarget(I),m=null,d=null,p=null,s=null,w=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(f.width,f.height,!1),U!==null){let it=U.camera;it.fov=U.fov,it.zoom=U.zoom,it.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(it){h=it},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",J),s.addEventListener("inputsourceschange",st),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(f),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Ht=null,wt=null;b.depth&&(wt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=b.stencil?jn:$n,Ht=b.stencil?Xi:Bn);let Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new cn(d.textureWidth,d.textureHeight,{format:zn,type:fn,depthTexture:new Un(d.textureWidth,d.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new cn(m.framebufferWidth,m.framebufferHeight,{format:zn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function st(it){for(let mt=0;mt<it.removed.length;mt++){let Pt=it.removed[mt],Ht=M.indexOf(Pt);Ht>=0&&(M[Ht]=null,E[Ht].disconnect(Pt))}for(let mt=0;mt<it.added.length;mt++){let Pt=it.added[mt],Ht=M.indexOf(Pt);if(Ht===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=M.length){M.push(Pt),Ht=Gt;break}else if(M[Gt]===null){M[Gt]=Pt,Ht=Gt;break}if(Ht===-1)break}let wt=E[Ht];wt&&wt.connect(Pt)}}function K(it,mt){mt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(mt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let mt=it.near,Pt=it.far;u.texture!==null&&(u.depthNear>0&&(mt=u.depthNear),u.depthFar>0&&(Pt=u.depthFar)),k.near=B.near=C.near=mt,k.far=B.far=C.far=Pt,(V!==k.near||j!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,j=k.far),k.layers.mask=it.layers.mask|6,C.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let Ht=it.parent,wt=k.cameras;K(k,Ht);for(let Gt=0;Gt<wt.length;Gt++)K(wt[Gt],Ht);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&it.isPerspectiveCamera&&(U={camera:it,fov:it.fov,zoom:it.zoom}),ft(it,k,Ht)};function ft(it,mt,Pt){Pt===null?it.matrix.copy(mt.matrixWorld):(it.matrix.copy(Pt.matrixWorld),it.matrix.invert(),it.matrix.multiply(mt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(mt.projectionMatrix),it.projectionMatrixInverse.copy(mt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=oa*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(it){c=it,d!==null&&(d.fixedFoveation=it),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=it)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(k)},this.getCameraTexture=function(it){return g[it]};let Dt=null;function Ft(it,mt){if(l=mt.getViewerPose(h||a),_=mt,l!==null){let Pt=l.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let Ht=!1;Pt.length!==k.cameras.length&&(k.cameras.length=0,Ht=!0);for(let Xt=0;Xt<Pt.length;Xt++){let ue=Pt[Xt],oe=null;if(m!==null)oe=m.getViewport(ue);else{let we=p.getViewSubImage(d,ue);oe=we.viewport,Xt===0&&(t.setRenderTargetTextures(w,we.colorTexture,we.depthStencilTexture),t.setRenderTarget(w))}let ne=G[Xt];ne===void 0&&(ne=new tn,ne.layers.enable(Xt),ne.viewport=new Te,G[Xt]=ne),ne.matrix.fromArray(ue.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ue.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(oe.x,oe.y,oe.width,oe.height),Xt===0&&(k.matrix.copy(ne.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ht===!0&&k.cameras.push(ne)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let Xt=p.getDepthInformation(Pt[0]);Xt&&Xt.isValid&&Xt.texture&&u.init(Xt,s.renderState)}if(wt&&wt.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let Xt=0;Xt<Pt.length;Xt++){let ue=Pt[Xt].camera;if(ue){let oe=g[ue];oe||(oe=new Js,g[ue]=oe);let ne=p.getCameraImage(ue);oe.sourceTexture=ne}}}}for(let Pt=0;Pt<E.length;Pt++){let Ht=M[Pt],wt=E[Pt];Ht!==null&&wt!==void 0&&wt.update(Ht,mt,h||a)}Dt&&Dt(it,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),_=null}let se=new qh;se.setAnimationLoop(Ft),this.setAnimationLoop=function(it){Dt=it},this.dispose=function(){}}},Gg=new me,nu=new ee;nu.set(-1,0,0,0,1,0,0,0,1);function Vg(i,t){function e(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function n(u,g){g.color.getRGB(u.fogColor.value,Fl(i)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,b,I,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),p(u,g)):g.isMeshPhongMaterial?(r(u,g),l(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),d(u,g),g.isMeshPhysicalMaterial&&m(u,g,w)):g.isMeshMatcapMaterial?(r(u,g),_(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),T(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(a(u,g),g.isLineDashedMaterial&&o(u,g)):g.isPointsMaterial?c(u,g,b,I):g.isSpriteMaterial?h(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,e(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===hn&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,e(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===hn&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,e(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,e(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let b=t.get(g),I=b.envMap,w=b.envMapRotation;I&&(u.envMap.value=I,u.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(w)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(nu),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,u.aoMapTransform))}function a(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform))}function o(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function c(u,g,b,I){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*b,u.scale.value=I*.5,g.map&&(u.map.value=g.map,e(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function h(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function l(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function p(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function d(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function m(u,g,b){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===hn&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=b.texture,u.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,u.specularIntensityMapTransform))}function _(u,g){g.matcap&&(u.matcap.value=g.matcap)}function T(u,g){let b=t.get(g).light;u.referencePosition.value.setFromMatrixPosition(b.matrixWorld),u.nearDistance.value=b.shadow.camera.near,u.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hg(i,t,e,n){let s={},r={};function a(b,I){let w=I.program;n.uniformBlockBinding(b,w,s[b.id])}function o(b,I){let w=s[b.id];w===void 0&&(_(b),w=c(b),s[b.id]=w,b.addEventListener("dispose",u));let E=I.program;n.updateUBOMapping(b,E);let M=t.render.frame;r[b.id]!==M&&(h(b),r[b.id]=M)}function c(b){let I=i.createBuffer(),w=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function h(b){let I=s[b.id],w=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let M=0,f=w.length;M<f;M++){let y=w[M];if(Array.isArray(y))for(let U=0,C=y.length;U<C;U++)l(y[U],M,U,E);else l(y,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(b,I,w,E){if(d(b,I,w,E)===!0){let M=b.__offset,f=b.value;if(Array.isArray(f)){let y=0;for(let U=0;U<f.length;U++){let C=f[U],B=T(C,!0);p(C,b.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function p(b,I,w){typeof b=="number"||typeof b=="boolean"?I[w]=b:b.isMatrix3?(I[w]=b.elements[0],I[w+1]=b.elements[1],I[w+2]=b.elements[2],I[w+3]=0,I[w+4]=b.elements[3],I[w+5]=b.elements[4],I[w+6]=b.elements[5],I[w+7]=0,I[w+8]=b.elements[6],I[w+9]=b.elements[7],I[w+10]=b.elements[8],I[w+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-w),w):b.toArray(I,w)}function d(b,I,w,E){let M=b.value,f=I+"_"+w;if(Array.isArray(M)){E[f]===void 0&&(E[f]=[]);let y=E[f],U=!1;for(let C=0;C<M.length;C++)m(M[C],y,C)===!0&&(U=!0);return U}return m(M,E,f)}function m(b,I,w){if(I[w]===void 0)return typeof b=="number"||typeof b=="boolean"?I[w]=b:ArrayBuffer.isView(b)?I[w]=b.slice():I[w]=b.clone(),!0;{let E=I[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return I[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function _(b){let I=b.uniforms,w=0,E=16;for(let f=0,y=I.length;f<y;f++){let U=Array.isArray(I[f])?I[f]:[I[f]];for(let C=0,B=U.length;C<B;C++){let G=U[C],k=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(I[f])||Array.isArray(G.value),j=w;for(let J=0,st=k.length;J<st;J++){let K=k[J],ft=T(K,V),Dt=w%E,Ft=Dt%ft.boundary,se=Dt+Ft;w+=Ft,se!==0&&E-se<ft.storage&&(w+=E-se),J===0&&(j=w),w+=ft.storage}let et=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new et((w-j)/Float32Array.BYTES_PER_ELEMENT),G.__offset=j}}let M=w%E;return M>0&&(w+=E-M),b.__size=w,b.__cache={},this}function T(b,I){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):te("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function u(b){let I=b.target;I.removeEventListener("dispose",u),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var Wg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Xg(){return Qn===null&&(Qn=new Ys(Wg,16,16,Ei,vn),Qn.name="DFG_LUT",Qn.minFilter=Ye,Qn.magFilter=Ye,Qn.wrapS=qn,Qn.wrapT=qn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var So=class{constructor(t={}){let{canvas:e=_h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=fn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let T=m,u=new Set([Oa,Ua,Na]),g=new Set([fn,Bn,Rs,Xi,La,Da]),b=new Uint32Array(4),I=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,f=[],y=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,G=null,k=null,V=null,j=null;this._outputColorSpace=Qe;let et=0,J=0,st=null,K=-1,ft=null,Dt=new Te,Ft=new Te,se=null,it=new Yt(0),mt=0,Pt=e.width,Ht=e.height,wt=1,Gt=null,Se=null,Xt=new Te(0,0,Pt,Ht),ue=new Te(0,0,Pt,Ht),oe=!1,ne=new Mi,we=new da,Me=!1,O=!1,D=new me,L=new X,F=new Te,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},q=!1;function lt(){return st===null?wt:1}let S=n;function ut(v,z){return e.getContext(v,z)}let dt,yt,rt,Lt,St,Ut,A,x,H,ct,ht,bt,Ct,at,ot,Tt,kt,N,nt,_t,Mt,Et,Nt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",It,!1),S===null){let z="webgl2";if(S=ut(z,v),S===null)throw ut(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(v){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),jt("WebGLRenderer: "+v.message),v}function Jt(){dt=new nm(S),dt.init(),Mt=new Bg(S,dt),yt=new Xp(S,dt,t,Mt),rt=new Ug(S,dt),yt.reversedDepthBuffer&&d&&rt.buffers.depth.setReversed(!0),k=S.createFramebuffer(),V=S.createFramebuffer(),j=S.createFramebuffer(),Lt=new rm(S),St=new Sg,Ut=new Og(S,dt,rt,St,yt,Mt,Lt),A=new em(C),x=new id(S),Et=new Hp(S,x),H=new im(S,x,Lt,Et),ct=new om(S,H,x,Et,Lt),N=new am(S,yt,Ut),ot=new qp(St),ht=new Mg(C,A,dt,yt,Et,ot),bt=new Vg(C,St),Ct=new Tg,at=new Ig(dt),kt=new Vp(C,A,rt,ct,_,c),Tt=new Ng(C,ct,yt),Nt=new Hg(S,Lt,yt,rt),nt=new Wp(S,dt,Lt),_t=new sm(S,dt,Lt),Lt.programs=ht.programs,C.capabilities=yt,C.extensions=dt,C.properties=St,C.renderLists=Ct,C.shadowMap=Tt,C.state=rt,C.info=Lt}T!==fn&&(U=new cm(T,e.width,e.height,o,s,r));let xt=new Ql(C,S);this.xr=xt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let v=dt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=dt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(v){v===void 0||v===wt||(wt=v,this.setSize(Pt,Ht,!1))},this.getSize=function(v){return v.set(Pt,Ht)},this.setSize=function(v,z,Q=!0){if(xt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=v,Ht=z,e.width=Math.floor(v*wt),e.height=Math.floor(z*wt),Q===!0&&(e.style.width=v+"px",e.style.height=z+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,z)},this.getDrawingBufferSize=function(v){return v.set(Pt*wt,Ht*wt).floor()},this.setDrawingBufferSize=function(v,z,Q){Pt=v,Ht=z,wt=Q,e.width=Math.floor(v*Q),e.height=Math.floor(z*Q),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,z)},this.setEffects=function(v){if(T===fn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let z=0;z<v.length;z++)if(v[z].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(Dt)},this.getViewport=function(v){return v.copy(Xt)},this.setViewport=function(v,z,Q,W){v.isVector4?Xt.set(v.x,v.y,v.z,v.w):Xt.set(v,z,Q,W),rt.viewport(Dt.copy(Xt).multiplyScalar(lt()).round())},this.getScissor=function(v){return v.copy(ue)},this.setScissor=function(v,z,Q,W){v.isVector4?ue.set(v.x,v.y,v.z,v.w):ue.set(v,z,Q,W),rt.scissor(Ft.copy(ue).multiplyScalar(lt()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(v){rt.setScissorTest(oe=v)},this.setOpaqueSort=function(v){Gt=v},this.setTransparentSort=function(v){Se=v},this.getClearColor=function(v){return v.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(v=!0,z=!0,Q=!0){let W=0;if(v){let $=!1;if(st!==null){let At=st.texture.format;$=u.has(At)}if($){let At=st.texture.type,tt=g.has(At),pt=kt.getClearColor(),Rt=kt.getClearAlpha(),zt=pt.r,$t=pt.g,le=pt.b;tt?(b[0]=zt,b[1]=$t,b[2]=le,b[3]=Rt,S.clearBufferuiv(S.COLOR,0,b)):(I[0]=zt,I[1]=$t,I[2]=le,I[3]=Rt,S.clearBufferiv(S.COLOR,0,I))}else W|=S.COLOR_BUFFER_BIT}z&&(W|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(W|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&S.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),U!==null&&U.dispose(),kt.dispose(),Ct.dispose(),at.dispose(),Ut.dispose(),St.dispose(),A.dispose(),ct.dispose(),H.dispose(),Et.dispose(),Nt.dispose(),ht.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Ri),xt.removeEventListener("sessionend",P),Z.stop()};function re(v){v.preventDefault(),Ll("WebGLRenderer: Context Lost."),B=!0}function Wt(){Ll("WebGLRenderer: Context Restored."),B=!1;let v=Lt.autoReset,z=Tt.enabled,Q=Tt.autoUpdate,W=Tt.needsUpdate,$=Tt.type;Jt(),Lt.autoReset=v,Tt.enabled=z,Tt.autoUpdate=Q,Tt.needsUpdate=W,Tt.type=$}function It(v){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ae(v){let z=v.target;z.removeEventListener("dispose",ae),Le(z)}function Le(v){pn(v),St.remove(v)}function pn(v){let z=St.get(v).programs;z!==void 0&&(z.forEach(function(Q){ht.releaseProgram(Q)}),(v.isShaderMaterial||v.isNodeMaterial)&&ht.releaseShaderCache(v))}this.renderBufferDirect=function(v,z,Q,W,$,At){z===null&&(z=Y);let tt=$.isMesh&&$.matrixWorld.determinantAffine()<0,pt=di(v,z,Q,W,$);rt.setMaterial(W,tt);let Rt=Q.index,zt=1;if(W.wireframe===!0){if(Rt=H.getWireframeAttribute(Q),Rt===void 0)return;zt=2}let $t=Q.drawRange,le=Q.attributes.position,qt=$t.start*zt,he=($t.start+$t.count)*zt;At!==null&&(qt=Math.max(qt,At.start*zt),he=Math.min(he,(At.start+At.count)*zt)),Rt!==null?(qt=Math.max(qt,0),he=Math.min(he,Rt.count)):le!=null&&(qt=Math.max(qt,0),he=Math.min(he,le.count));let De=he-qt;if(De<0||De===1/0)return;Et.setup($,W,pt,Q,Rt);let Ce,be=nt;if(Rt!==null&&(Ce=x.get(Rt),be=_t,be.setIndex(Ce)),$.isMesh)W.wireframe===!0?(rt.setLineWidth(W.wireframeLinewidth*lt()),be.setMode(S.LINES)):be.setMode(S.TRIANGLES);else if($.isLine){let Ze=W.linewidth;Ze===void 0&&(Ze=1),rt.setLineWidth(Ze*lt()),$.isLineSegments?be.setMode(S.LINES):$.isLineLoop?be.setMode(S.LINE_LOOP):be.setMode(S.LINE_STRIP)}else $.isPoints?be.setMode(S.POINTS):$.isSprite&&be.setMode(S.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))be.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ze=$._multiDrawStarts,Vt=$._multiDrawCounts,on=$._multiDrawCount,_e=Rt?x.get(Rt).bytesPerElement:1,Ii=St.get(W).currentProgram.getUniforms();for(let Je=0;Je<on;Je++)Ii.setValue(S,"_gl_DrawID",Je),be.render(Ze[Je]/_e,Vt[Je])}else if($.isInstancedMesh)be.renderInstances(qt,De,$.count);else if(Q.isInstancedBufferGeometry){let Ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Vt=Math.min(Q.instanceCount,Ze);be.renderInstances(qt,De,Vt)}else be.render(qt,De)};function Ji(v,z,Q,W){G!==null&&v.isNodeMaterial&&G.setObject(W,v),Me===!0&&ot.setState(v,Q,!1),v.transparent===!0&&v.side===Kn&&v.forceSinglePass===!1?(v.side=hn,v.needsUpdate=!0,ze(v,z,W),v.side=Ai,v.needsUpdate=!0,ze(v,z,W),v.side=Kn):ze(v,z,W)}this.compile=function(v,z,Q=null){Q===null&&(Q=v),G!==null&&G.renderStart(v,z,Q),M=at.get(Q),M.init(z),y.push(M),Q.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),v!==Q&&v.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),O=this.localClippingEnabled,Me=ot.init(this.clippingPlanes,O),Me===!0&&ot.setGlobalState(this.clippingPlanes,z),G!==null&&Tt.render(M.state.shadowsArray,Q,z);let W=new Set;return v.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let At=$.material;if(At)if(Array.isArray(At))for(let tt=0;tt<At.length;tt++){let pt=At[tt];Ji(pt,Q,z,$),W.add(pt)}else Ji(At,Q,z,$),W.add(At)}),M=y.pop(),G!==null&&G.renderEnd(),W},this.compileAsync=function(v,z,Q=null){let W=this.compile(v,z,Q);return new Promise($=>{function At(){if(W.forEach(function(tt){let Rt=St.get(tt).currentProgram;(Rt===void 0||Rt.isReady())&&W.delete(tt)}),W.size===0){$(v);return}setTimeout(At,10)}dt.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ci=null;function Ki(v){Ci&&Ci(v)}function Ri(){Z.stop()}function P(){Z.start()}let Z=new qh;Z.setAnimationLoop(Ki),typeof self<"u"&&Z.setContext(self),this.setAnimationLoop=function(v){Ci=v,xt.setAnimationLoop(v),v===null?Z.stop():Z.start()},xt.addEventListener("sessionstart",Ri),xt.addEventListener("sessionend",P),this.render=function(v,z){if(z!==void 0&&z.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(v,z);let Q=xt.enabled===!0&&xt.isPresenting===!0,W=U!==null&&(st===null||Q)&&U.begin(C,st);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(z),z=xt.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,z,st),M=at.get(v,y.length),M.init(z),M.state.textureUnits=Ut.getTextureUnits(),y.push(M),D.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?we.setFromArrayCamera(z):ne.setFromProjectionMatrix(D,Tn,z.reversedDepth),O=this.localClippingEnabled,Me=ot.init(this.clippingPlanes,O),E=Ct.get(v,f.length),E.init(),f.push(E),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let tt=C.xr.getDepthSensingMesh();tt!==null&&gt(tt,z,-1/0,C.sortObjects)}gt(v,z,0,C.sortObjects),E.finish(),G!==null&&G.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(Gt,Se),q=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,q&&kt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),Me===!0&&ot.beginShadows();let $=M.state.shadowsArray;if(Tt.render($,v,z),Me===!0&&ot.endShadows(),(W&&U.hasRenderPass())===!1){let tt=E.opaque,pt=E.transmissive;if(M.setupLights(),z.isArrayCamera){let Rt=z.cameras;if(pt.length>0)for(let zt=0,$t=Rt.length;zt<$t;zt++){let le=Rt[zt];Kt(tt,pt,v,le)}q&&kt.render(v);for(let zt=0,$t=Rt.length;zt<$t;zt++){let le=Rt[zt];vt(E,v,le,le.viewport)}}else pt.length>0&&Kt(tt,pt,v,z),q&&kt.render(v),vt(E,v,z)}st!==null&&J===0&&(Ut.updateMultisampleRenderTarget(st),Ut.updateRenderTargetMipmap(st)),W&&U.end(C),v.isScene===!0&&v.onAfterRender(C,v,z),Et.resetDefaultState(),K=-1,ft=null,y.pop(),y.length>0?(M=y[y.length-1],Ut.setTextureUnits(M.state.textureUnits),Me===!0&&ot.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,G!==null&&G.renderEnd()};function gt(v,z,Q,W){if(v.visible===!1)return;if(v.layers.test(z.layers)){if(v.isGroup)Q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(z);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let tt=z.isArrayCamera?we:ne;if(!v.frustumCulled||v.intersectsFrustum(tt)){W&&F.setFromMatrixPosition(v.matrixWorld).applyMatrix4(D);let pt=ct.update(v),Rt=v.material;Rt.visible&&E.push(v,pt,Rt,Q,F.z,null,z)}}else if(v.isMesh||v.isLine||v.isPoints){let tt=z.isArrayCamera?we:ne;if(!v.frustumCulled||v.intersectsFrustum(tt)){let pt=ct.update(v),Rt=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),F.copy(v.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),F.copy(pt.boundingSphere.center)),F.applyMatrix4(v.matrixWorld).applyMatrix4(D)),Array.isArray(Rt)){let zt=pt.groups;for(let $t=0,le=zt.length;$t<le;$t++){let qt=zt[$t],he=Rt[qt.materialIndex];he&&he.visible&&E.push(v,pt,he,Q,F.z,qt,z)}}else Rt.visible&&E.push(v,pt,Rt,Q,F.z,null,z)}}}let At=v.children;for(let tt=0,pt=At.length;tt<pt;tt++)gt(At[tt],z,Q,W)}function vt(v,z,Q,W){let{opaque:$,transmissive:At,transparent:tt}=v;M.setupLightsView(Q),Me===!0&&ot.setGlobalState(C.clippingPlanes,Q),W&&rt.viewport(Dt.copy(W)),$.length>0&&Bt($,z,Q),At.length>0&&Bt(At,z,Q),tt.length>0&&Bt(tt,z,Q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Kt(v,z,Q,W){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[W.id]===void 0){let qt=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:qt?vn:fn,minFilter:Wi,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let At=M.state.transmissionRenderTarget[W.id],tt=W.viewport||Dt;At.setSize(tt.z*C.transmissionResolutionScale,tt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(it),mt=C.getClearAlpha(),mt<1&&C.setClearColor(16777215,.5),C.clear(),q&&kt.render(Q);let $t=C.toneMapping;C.toneMapping=En;let le=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),M.setupLightsView(W),Me===!0&&ot.setGlobalState(C.clippingPlanes,W),Bt(v,Q,W),Ut.updateMultisampleRenderTarget(At),Ut.updateRenderTargetMipmap(At),dt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let he=0,De=z.length;he<De;he++){let Ce=z[he],{object:be,geometry:Ze,material:Vt,group:on}=Ce;if(Vt.side===Kn&&be.layers.test(W.layers)){let _e=Vt.side;Vt.side=hn,Vt.needsUpdate=!0,de(be,Q,W,Ze,Vt,on),Vt.side=_e,Vt.needsUpdate=!0,qt=!0}}qt===!0&&(Ut.updateMultisampleRenderTarget(At),Ut.updateRenderTargetMipmap(At))}C.setRenderTarget(pt,Rt,zt),C.setClearColor(it,mt),le!==void 0&&(W.viewport=le),C.toneMapping=$t}function Bt(v,z,Q){let W=z.isScene===!0?z.overrideMaterial:null;for(let $=0,At=v.length;$<At;$++){let tt=v[$],{object:pt,geometry:Rt,group:zt}=tt,$t=tt.material;$t.allowOverride===!0&&W!==null&&($t=W),pt.layers.test(Q.layers)&&de(pt,z,Q,Rt,$t,zt)}}function de(v,z,Q,W,$,At){G!==null&&$.isNodeMaterial&&G.setObject(v,$),v.onBeforeRender(C,z,Q,W,$,At),v.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),$.onBeforeRender(C,z,Q,W,v,At),$.transparent===!0&&$.side===Kn&&$.forceSinglePass===!1?($.side=hn,$.needsUpdate=!0,C.renderBufferDirect(Q,z,W,$,v,At),$.side=Ai,$.needsUpdate=!0,C.renderBufferDirect(Q,z,W,$,v,At),$.side=Kn):C.renderBufferDirect(Q,z,W,$,v,At),v.onAfterRender(C,z,Q,W,$,At)}function Ee(v){let z=0;for(let Q of v)Q.texture!==null&&z++;return z}function ze(v,z,Q){z.isScene!==!0&&(z=Y);let W=St.get(v),$=M.state.lights,At=M.state.shadowsArray,tt=$.state.version,pt=ht.getParameters(v,$.state,At,z,Q,M.state.lightProbeGridArray),Rt=ht.getProgramCacheKey(pt),zt=W.programs;W.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let $t=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;W.envMap=A.get(v.envMap||W.environment,$t),W.envMapRotation=W.environment!==null&&v.envMap===null?z.environmentRotation:v.envMapRotation,zt===void 0&&(v.addEventListener("dispose",ae),zt=new Map,W.programs=zt,W.programVariants=new Map);let le=zt.get(Rt);if(le!==void 0){if(W.currentProgram===le&&W.lightsStateVersion===tt)return Ue(v,pt),le}else pt.uniforms=ht.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,Q,pt),v.onBeforeCompile(pt,C),le=ht.acquireProgram(pt,Rt),zt.set(Rt,le),W.uniforms=pt.uniforms;let qt=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(qt.clippingPlanes=ot.uniform),Ue(v,pt),W.needsLights=ni(v),W.lightsStateVersion=tt,W.needsLights&&(qt.ambientLightColor.value=$.state.ambient,qt.sunLights.value=$.state.sun,qt.sunLightShadows.value=$.state.sunShadow,qt.directionalLights.value=$.state.directional,qt.directionalLightShadows.value=$.state.directionalShadow,qt.spotLights.value=$.state.spot,qt.spotLightShadows.value=$.state.spotShadow,qt.rectAreaLights.value=$.state.rectArea,qt.ltc_1.value=$.state.rectAreaLTC1,qt.ltc_2.value=$.state.rectAreaLTC2,qt.pointLights.value=$.state.point,qt.pointLightShadows.value=$.state.pointShadow,qt.hemisphereLights.value=$.state.hemi,qt.sunShadowMatrix.value=$.state.sunShadowMatrix,qt.sunShadowCascade.value=$.state.sunShadowCascade,qt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,qt.spotLightMatrix.value=$.state.spotLightMatrix,qt.spotLightMap.value=$.state.spotLightMap,qt.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=Ee(M.state.lightProbeGridArray),W.currentProgram=le,W.uniformsList=null,le}function Sn(v,z,Q,W,$){let At=St.get(v),tt=At.currentProgram.id+","+W+","+$,pt=At.programVariants.get(tt);return pt===void 0?(pt=ze(v,z,Q),At.programVariants.set(tt,pt)):(At.currentProgram=pt,At.uniformsList=null,At.outputColorSpace=W,At.toneMapping=$),pt}function an(v){if(v.uniformsList===null){let z=v.currentProgram.getUniforms();v.uniformsList=Is.seqWithValue(z.seq,v.uniforms)}return v.uniformsList}function Ue(v,z){let Q=St.get(v);Q.outputColorSpace=z.outputColorSpace,Q.batching=z.batching,Q.batchingColor=z.batchingColor,Q.instancing=z.instancing,Q.instancingColor=z.instancingColor,Q.instancingMorph=z.instancingMorph,Q.skinning=z.skinning,Q.morphTargets=z.morphTargets,Q.morphNormals=z.morphNormals,Q.morphColors=z.morphColors,Q.morphTargetsCount=z.morphTargetsCount,Q.numClippingPlanes=z.numClippingPlanes,Q.numIntersection=z.numClipIntersection,Q.vertexAlphas=z.vertexAlphas,Q.vertexTangents=z.vertexTangents,Q.toneMapping=z.toneMapping}function di(v,z,Q,W,$){z.isScene!==!0&&(z=Y),Ut.resetTextureUnits();let At=z.fog,tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,pt=st===null?C.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:fe.workingColorSpace,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,zt=A.get(W.envMap||tt,Rt),$t=W.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,le=!!Q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),qt=!!Q.morphAttributes.position,he=!!Q.morphAttributes.normal,De=!!Q.morphAttributes.color,Ce=En;W.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ce=C.toneMapping);let be=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ze=be!==void 0?be.length:0,Vt=St.get(W),on=M.state.lights;if(Me===!0&&(O===!0||v!==ft)){let Re=v===ft&&W.id===K;ot.setState(W,v,Re)}let _e=!1,Ii=!1;W.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==on.state.version||$.isBatchedMesh&&Vt.batching===!1||!$.isBatchedMesh&&Vt.batching===!0||$.isBatchedMesh&&Vt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Vt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Vt.instancing===!1||!$.isInstancedMesh&&Vt.instancing===!0||$.isSkinnedMesh&&Vt.skinning===!1||!$.isSkinnedMesh&&Vt.skinning===!0||$.isInstancedMesh&&Vt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Vt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Vt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Vt.instancingMorph===!1&&$.morphTexture!==null||Vt.envMap!==zt||W.fog===!0&&Vt.fog!==At||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ot.numPlanes||Vt.numIntersection!==ot.numIntersection)||Vt.vertexAlphas!==$t||Vt.vertexTangents!==le||Vt.morphTargets!==qt||Vt.morphNormals!==he||Vt.morphColors!==De||Vt.morphTargetsCount!==Ze||Vt.numLightProbeGrids!==Ee(M.state.lightProbeGridArray)?_e=!0:(Vt.outputColorSpace!==pt||Vt.toneMapping!==Ce)&&(Ii=!0):(_e=!0,Vt.__version=W.version);let Je=Vt.currentProgram;(_e===!0||Ii===!0)&&(Je=Ii===!0?Sn(W,z,$,pt,Ce):ze(W,z,$),G&&W.isNodeMaterial&&G.onUpdateProgram(W,Je,Vt));let Mr=!1,fi=!1,Pi=!1,ge=Je.getUniforms(),qe=Vt.uniforms;if(rt.useProgram(Je.program)&&(Mr=!0,fi=!0,Pi=!0),W.id!==K&&(K=W.id,fi=!0),Mr||ft!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ge.setValue(S,"projectionMatrix",v.projectionMatrix),ge.setValue(S,"viewMatrix",v.matrixWorldInverse);let ke=ge.map.cameraPosition;ke!==void 0&&ke.setValue(S,L.setFromMatrixPosition(v.matrixWorld)),yt.logarithmicDepthBuffer&&ge.setValue(S,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ge.setValue(S,"isOrthographic",v.isOrthographicCamera===!0),ft!==v&&(ft=v,fi=!0,Pi=!0)}if(Vt.needsLights&&(on.state.sunShadowMap.length>0&&ge.setValue(S,"sunShadowMap",on.state.sunShadowMap,Ut),on.state.directionalShadowMap.length>0&&ge.setValue(S,"directionalShadowMap",on.state.directionalShadowMap,Ut),on.state.spotShadowMap.length>0&&ge.setValue(S,"spotShadowMap",on.state.spotShadowMap,Ut),on.state.pointShadowMap.length>0&&ge.setValue(S,"pointShadowMap",on.state.pointShadowMap,Ut)),$.isSkinnedMesh){ge.setOptional(S,$,"bindMatrix"),ge.setOptional(S,$,"bindMatrixInverse");let Re=$.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ge.setValue(S,"boneTexture",Re.boneTexture,Ut))}$.isBatchedMesh&&(ge.setOptional(S,$,"batchingTexture"),ge.setValue(S,"batchingTexture",$._matricesTexture,Ut),ge.setOptional(S,$,"batchingIdTexture"),ge.setValue(S,"batchingIdTexture",$._indirectTexture,Ut),ge.setOptional(S,$,"batchingColorTexture"),$._colorsTexture!==null&&ge.setValue(S,"batchingColorTexture",$._colorsTexture,Ut));let Rn=Q.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&N.update($,Q,Je),(fi||Vt.receiveShadow!==$.receiveShadow)&&(Vt.receiveShadow=$.receiveShadow,ge.setValue(S,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(qe.envMapIntensity.value=z.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Xg()),fi){if(ge.setValue(S,"toneMappingExposure",C.toneMappingExposure),Vt.needsLights&&Vn(qe,Pi),At&&W.fog===!0&&bt.refreshFogUniforms(qe,At),bt.refreshMaterialUniforms(qe,W,wt,Ht,M.state.transmissionRenderTarget[v.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Re=w,ke=0;for(let Hn of M.state.lightProbeGridArray)Hn.texture!==null&&(Re.textures[ke]=Hn.texture,Re.min[ke]=Hn.boundingBox.min,Re.max[ke]=Hn.boundingBox.max,Re.resolution[ke]=Hn.resolution,Re.intensity[ke]=Hn.intensity,ke++);for(let Hn in Re)Re[Hn].length=ke;qe.probesSH.value=Re.textures,qe.probesMin.value=Re.min,qe.probesMax.value=Re.max,qe.probesResolution.value=Re.resolution,qe.probesIntensity.value=Re.intensity}Is.upload(S,an(Vt),qe,Ut)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Is.upload(S,an(Vt),qe,Ut),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ge.setValue(S,"center",$.center),ge.setValue(S,"modelViewMatrix",$.modelViewMatrix),ge.setValue(S,"normalMatrix",$.normalMatrix),ge.setValue(S,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){let Re=W.uniformsGroups;for(let ke=0,Hn=Re.length;ke<Hn;ke++){let lc=Re[ke];Nt.update(lc,Je),Nt.bind(lc,Je)}}return Je}function Vn(v,z){v.ambientLightColor.needsUpdate=z,v.sunLights.needsUpdate=z,v.sunLightShadows.needsUpdate=z,v.directionalLights.needsUpdate=z,v.directionalLightShadows.needsUpdate=z,v.pointLights.needsUpdate=z,v.pointLightShadows.needsUpdate=z,v.spotLights.needsUpdate=z,v.spotLightShadows.needsUpdate=z,v.rectAreaLights.needsUpdate=z,v.hemisphereLights.needsUpdate=z}function ni(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(v,z,Q){let W=St.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),St.get(v.texture).__webglTexture=z,St.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,z){let Q=St.get(v);Q.__webglFramebuffer=z,Q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(v,z=0,Q=0){st=v,et=z,J=Q;let W=null,$=!1,At=!1;if(v){let pt=St.get(v);if(pt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(S.FRAMEBUFFER,pt.__webglFramebuffer),Dt.copy(v.viewport),Ft.copy(v.scissor),se=v.scissorTest,rt.viewport(Dt),rt.scissor(Ft),rt.setScissorTest(se),K=-1;return}else if(pt.__webglFramebuffer===void 0)Ut.setupRenderTarget(v);else if(pt.__hasExternalTextures)Ut.rebindTextures(v,St.get(v.texture).__webglTexture,St.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let $t=v.depthTexture;if(pt.__boundDepthTexture!==$t){if($t!==null&&St.has($t)&&(v.width!==$t.image.width||v.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(v)}}let Rt=v.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(At=!0);let zt=St.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?W=zt[z][Q]:W=zt[z],$=!0):v.samples>0&&Ut.useMultisampledRTT(v)===!1?W=St.get(v).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[Q]:W=zt,Dt.copy(v.viewport),Ft.copy(v.scissor),se=v.scissorTest}else Dt.copy(Xt).multiplyScalar(wt).round(),Ft.copy(ue).multiplyScalar(wt).round(),se=oe;if(Q!==0&&(W=k),rt.bindFramebuffer(S.FRAMEBUFFER,W)&&rt.drawBuffers(v,W),rt.viewport(Dt),rt.scissor(Ft),rt.setScissorTest(se),$){let pt=St.get(v.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+z,pt.__webglTexture,Q)}else if(At){let pt=z;for(let Rt=0;Rt<v.textures.length;Rt++){let zt=St.get(v.textures[Rt]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Rt,zt.__webglTexture,Q,pt)}}else if(v!==null&&Q!==0){let pt=St.get(v.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,pt.__webglTexture,Q)}K=-1};function Fs(v){let z=St.get(v);return(z.__readFormat!==v.format||z.__readType!==v.type)&&(z.__readFormat=v.format,z.__readType=v.type,z.__formatReadable=yt.textureFormatReadable(v.format),z.__typeReadable=yt.textureTypeReadable(v.type)),z}this.readRenderTargetPixels=function(v,z,Q,W,$,At,tt,pt=0){if(!(v&&v.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=St.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&tt!==void 0&&(Rt=Rt[tt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let zt=rt.getBoundFramebuffer(S.READ_FRAMEBUFFER);rt.bindFramebuffer(S.READ_FRAMEBUFFER,Rt);try{let $t=v.textures[pt],le=$t.format,qt=$t.type;v.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+pt);let he=Fs($t);if(he.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=v.width-W&&Q>=0&&Q<=v.height-$&&S.readPixels(z,Q,W,$,Mt.convert(le),Mt.convert(qt),At)}finally{rt.bindFramebuffer(S.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(v,z,Q,W,$,At,tt,pt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=St.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&tt!==void 0&&(Rt=Rt[tt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(z>=0&&z<=v.width-W&&Q>=0&&Q<=v.height-$){let zt=rt.getBoundFramebuffer(S.READ_FRAMEBUFFER);rt.bindFramebuffer(S.READ_FRAMEBUFFER,Rt);let $t=v.textures[pt],le=$t.format,qt=$t.type;v.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+pt);let he=Fs($t);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,De),S.bufferData(S.PIXEL_PACK_BUFFER,At.byteLength,S.STREAM_READ),S.readPixels(z,Q,W,$,Mt.convert(le),Mt.convert(qt),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(S.READ_FRAMEBUFFER,zt);let Ce=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await vh(S,Ce,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,De),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,At),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(De),S.deleteSync(Ce),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,z=null,Q=0){let W=Math.pow(2,-Q),$=Math.floor(v.image.width*W),At=Math.floor(v.image.height*W),tt=z!==null?z.x:0,pt=z!==null?z.y:0;Ut.setTexture2D(v,0),rt.activeTexture(S.TEXTURE0),S.copyTexSubImage2D(S.TEXTURE_2D,Q,0,0,tt,pt,$,At),rt.unbindTexture()},this.copyTextureToTexture=function(v,z,Q=null,W=null,$=0,At=0){let tt,pt,Rt,zt,$t,le,qt,he,De,Ce=v.isCompressedTexture?v.mipmaps[At]:v.image;if(Q!==null)tt=Q.max.x-Q.min.x,pt=Q.max.y-Q.min.y,Rt=Q.isBox3?Q.max.z-Q.min.z:1,zt=Q.min.x,$t=Q.min.y,le=Q.isBox3?Q.min.z:0;else{let ge=Math.pow(2,-$);tt=Math.floor(v.width*ge),pt=Math.floor(v.height*ge),v.isDataArrayTexture?Rt=Ce.depth:v.isData3DTexture?Rt=Math.floor(Ce.depth*ge):Rt=1,zt=0,$t=0,le=0}W!==null?(qt=W.x,he=W.y,De=W.z):(qt=0,he=0,De=0);let be=Mt.convert(z.format),Ze=Mt.convert(z.type),Vt;z.isData3DTexture?(Ut.setTexture3D(z,0),Vt=S.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ut.setTexture2DArray(z,0),Vt=S.TEXTURE_2D_ARRAY):(Ut.setTexture2D(z,0),Vt=S.TEXTURE_2D),rt.activeTexture(S.TEXTURE0),rt.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,z.flipY),rt.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),rt.pixelStorei(S.UNPACK_ALIGNMENT,z.unpackAlignment);let on=rt.getParameter(S.UNPACK_ROW_LENGTH),_e=rt.getParameter(S.UNPACK_IMAGE_HEIGHT),Ii=rt.getParameter(S.UNPACK_SKIP_PIXELS),Je=rt.getParameter(S.UNPACK_SKIP_ROWS),Mr=rt.getParameter(S.UNPACK_SKIP_IMAGES);rt.pixelStorei(S.UNPACK_ROW_LENGTH,Ce.width),rt.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ce.height),rt.pixelStorei(S.UNPACK_SKIP_PIXELS,zt),rt.pixelStorei(S.UNPACK_SKIP_ROWS,$t),rt.pixelStorei(S.UNPACK_SKIP_IMAGES,le);let fi=v.isDataArrayTexture||v.isData3DTexture,Pi=z.isDataArrayTexture||z.isData3DTexture;if(v.isDepthTexture){let ge=St.get(v),qe=St.get(z),Rn=St.get(ge.__renderTarget),Re=St.get(qe.__renderTarget);rt.bindFramebuffer(S.READ_FRAMEBUFFER,Rn.__webglFramebuffer),rt.bindFramebuffer(S.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ke=0;ke<Rt;ke++)fi&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,St.get(v).__webglTexture,$,le+ke),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,St.get(z).__webglTexture,At,De+ke)),S.blitFramebuffer(zt,$t,zt+tt,$t+pt,qt,he,qt+tt,he+pt,S.DEPTH_BUFFER_BIT,S.NEAREST);rt.bindFramebuffer(S.READ_FRAMEBUFFER,null),rt.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if($!==0||v.isRenderTargetTexture||St.has(v)){let ge=St.get(v),qe=St.get(z);rt.bindFramebuffer(S.READ_FRAMEBUFFER,V),rt.bindFramebuffer(S.DRAW_FRAMEBUFFER,j);for(let Rn=0;Rn<Rt;Rn++)fi?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ge.__webglTexture,$,le+Rn):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,ge.__webglTexture,$),Pi?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,qe.__webglTexture,At,De+Rn):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,qe.__webglTexture,At),$!==0?S.blitFramebuffer(zt,$t,zt+tt,$t+pt,qt,he,qt+tt,he+pt,S.COLOR_BUFFER_BIT,S.NEAREST):Pi?S.copyTexSubImage3D(Vt,At,qt,he,De+Rn,zt,$t,tt,pt):S.copyTexSubImage2D(Vt,At,qt,he,zt,$t,tt,pt);rt.bindFramebuffer(S.READ_FRAMEBUFFER,null),rt.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Pi?v.isDataTexture||v.isData3DTexture?S.texSubImage3D(Vt,At,qt,he,De,tt,pt,Rt,be,Ze,Ce.data):z.isCompressedArrayTexture?S.compressedTexSubImage3D(Vt,At,qt,he,De,Ce.width,Ce.height,Rt,be,Ce.data):S.texSubImage3D(Vt,At,qt,he,De,tt,pt,Rt,be,Ze,Ce):v.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,At,qt,he,tt,pt,be,Ze,Ce.data):v.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,At,qt,he,Ce.width,Ce.height,be,Ce.data):S.texSubImage2D(S.TEXTURE_2D,At,qt,he,tt,pt,be,Ze,Ce);rt.pixelStorei(S.UNPACK_ROW_LENGTH,on),rt.pixelStorei(S.UNPACK_IMAGE_HEIGHT,_e),rt.pixelStorei(S.UNPACK_SKIP_PIXELS,Ii),rt.pixelStorei(S.UNPACK_SKIP_ROWS,Je),rt.pixelStorei(S.UNPACK_SKIP_IMAGES,Mr),At===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&S.generateMipmap(Vt),rt.unbindTexture()},this.initRenderTarget=function(v){St.get(v).__webglFramebuffer===void 0&&Ut.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ut.setTextureCube(v,0):v.isData3DTexture?Ut.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ut.setTexture2DArray(v,0):Ut.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){et=0,J=0,st=null,rt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function su(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new An;c.morphTargetsRelative=o;let h=0;for(let l=0;l<i.length;++l){let p=i[l],d=0,m=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in p.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(p.attributes[_]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in p.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(p.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,_,l),h+=_}}if(e){let l=0,p=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let _=0;_<m.count;++_)p.push(m.getX(_)+l);l+=i[d].attributes.position.count}c.setIndex(p)}for(let l in r){let p=iu(r[l]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,p)}for(let l in a){let p=a[l][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<p;++d){let m=[];for(let T=0;T<a[l].length;++T)m.push(a[l][T][d]);let _=iu(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(_)}}}return c}function iu(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let l=i[h];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=l.isInterleavedBufferAttribute?$e:l.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}let a=new t(r),o=new en(a,e,n),c=0;for(let h=0;h<i.length;++h){let l=i[h];if(l.isInterleavedBufferAttribute){let p=c/e;for(let d=0,m=l.count;d<m;d++)for(let _=0;_<e;_++){let T=l.getComponent(d,_);o.setComponent(d+p,_,T)}}else a.set(l.array,c);c+=l.count*e}return s!==void 0&&(o.gpuType=s),o}var qg=new Float64Array(1),Ev=new Int32Array(qg.buffer);var R={ink:"#1D1D1F",paper:"#F6F3EA",plat:"#E7E2D5",b:"#2F5BEA",y:"#FFD21F",r:"#FF4B3A",g:"#19C25F",p:"#FF8DEA",sky:"#7CCBEE"},Ds=[["MORNING",`Prompt first,
coffee second.`,"\u671D\u3044\u3061\u3070\u3093\u306B\u3001\u65B0\u3057\u3044AI\u3092\u3055\u308F\u308B\u3002"],["BUILD",`Tool not found?
Make it.`,"\u898B\u3064\u304B\u3089\u306A\u3044\u9053\u5177\u306F\u3001\u3064\u304F\u3063\u3066\u3057\u307E\u3046\u3002"],["CRAFT",`Human
in the loop.`,"AI\u306E\u51FA\u529B\u306F\u3001\u6700\u5F8C\u306B\u4EBA\u306E\u76EE\u3067\u4ED5\u4E0A\u3052\u308B\u3002"],["OPEN",`Show
the recipe.`,"\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u306F\u3001\u305C\u3093\u3076\u898B\u305B\u308B\u3002"],["AUTOMATE",`Boring first,
to the AI.`,"\u9000\u5C48\u306A\u4F5C\u696D\u304B\u3089\u3001\u5148\u306BAI\u3078\u307E\u304B\u305B\u308B\u3002"],["SPEED",`First draft
in a week.`,"\u521D\u56DE\u30A2\u30C3\u30D7\u306F\u30011\u9031\u9593\u4EE5\u5185\u306B\u3002"],["UPDATE",`Yesterday\u2019s
best is old.`,"\u6628\u65E5\u306E\u6B63\u89E3\u3082\u3001\u4ECA\u65E5\u30A2\u30C3\u30D7\u30C7\u30FC\u30C8\u3059\u308B\u3002"],["PLAY",`Play is
a feature.`,"\u904A\u3073\u5FC3\u306F\u3001\u4ED5\u69D8\u306E\u3072\u3068\u3064\u3002"],["TOGETHER",`Mania is
contagious.`,"\u5922\u4E2D\u306F\u3001\u3068\u306A\u308A\u306E\u4EBA\u306B\u3046\u3064\u308B\u3002"],["POLICY",`Stay hungry,
Stay mania.`,"\u305A\u3063\u3068\u3001\u5922\u4E2D\u3067\u3002"]],gr=[["SR","\u307E\u308F\u3059","SNS\u306E\u81EA\u52D5\u904B\u7528","\u6295\u7A3F\u306E\u753B\u50CF\u3065\u304F\u308A\u304B\u3089\u4E88\u7D04\u6295\u7A3F\u307E\u3067\u3001\u6BCE\u65E5\u307E\u308F\u308B\u4ED5\u7D44\u307F\u306B\u3002","#FFD21F"],["SR","\u307E\u308F\u3059","\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304F\u308A\u8FD4\u3057\u306E\u4F5C\u696D\u3092\u6D17\u3044\u51FA\u3057\u3066\u3001AI\u306B\u307E\u304B\u305B\u3089\u308C\u308B\u5F62\u3078\u3002","#19C25F"],["R","\u307E\u308F\u3059","\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u3042\u3061\u3053\u3061\u306E\u6570\u5B57\u3092\u96C6\u3081\u3066\u3001\u3072\u3068\u76EE\u3067\u898B\u3089\u308C\u308B\u3088\u3046\u306B\u3002","#7CCBEE"],["SSR","\u3064\u304F\u308B","\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\u4F01\u753B\u304B\u3089LP\u30FB\u52D5\u753B\u30FB\u30DF\u30CB\u30B2\u30FC\u30E0\u307E\u3067\u3001\u7A93\u53E3\u3072\u3068\u3064\u3067\u3002","#FF4B3A"],["R","\u3064\u304F\u308B","LP\u30C7\u30B6\u30A4\u30F3","\u69CB\u6210\u30FB\u30B3\u30D4\u30FC\u304B\u3089\u30D3\u30B8\u30E5\u30A2\u30EB\u3001\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u307E\u3067\u3002","#2F5BEA"],["R","\u3064\u304F\u308B","\u52D5\u753B\u4F5C\u6210","AI\u306E\u6620\u50CF\u7D20\u6750\u3068\u7DE8\u96C6\u6280\u8853\u3067\u3001\u4E00\u672C\u306E\u52D5\u753B\u306B\u3002","#FF8DEA"],["SR","\u3064\u304F\u308B","\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\u30EA\u30F3\u30AF\u3092\u958B\u304F\u3060\u3051\u3067\u904A\u3079\u308B\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0\u3002","#19C25F"],["SR","\u3064\u304F\u308B","\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9","3D\u306E\u30D6\u30FC\u30B9\u6848\u304B\u3089\u3001\u6620\u50CF\u30FB\u30B2\u30FC\u30E0\u30FB\u51FA\u5C55LP\u307E\u3067\u3002","#FFD21F"],["SSR","\u305D\u3060\u3066\u308B","AI\u6D3B\u7528\u306E\u4F34\u8D70","\u793E\u5185\u306B\u300C\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u300D\u304C\u751F\u307E\u308C\u308B\u307E\u3067\u3001\u3068\u306A\u308A\u3067\u3002","#FF4B3A"],["R","\u305D\u3060\u3066\u308B","\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u4F7F\u3063\u305FAI\u3068\u5DE5\u7A0B\u30921\u679A\u306B\u3002\u6B21\u306E\u4F01\u753B\u306B\u3082\u6D3B\u304B\u305B\u307E\u3059\u3002","#7CCBEE"]],_r=[{id:"create",ja:"\u3064\u304F\u308B",en:"Create.",c:R.b,li:[["\u30AD\u30E3\u30F3\u30DA\u30FC\u30F3\u4E00\u5F0F","\xA5200,000\u301C"],["LP\u30C7\u30B6\u30A4\u30F3","\xA550,000\u301C"],["\u52D5\u753B\u4F5C\u6210","\xA580,000\u301C"],["\u30DF\u30CB\u30B2\u30FC\u30E0\u958B\u767A","\xA580,000\u301C"],["\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u30FB\u30A2\u30D7\u30EA","\u304A\u898B\u7A4D\u308A"]]},{id:"automate",ja:"\u307E\u308F\u3059",en:"Automate.",c:R.y,li:[["SNS\u306E\u81EA\u52D5\u904B\u7528","\u304A\u898B\u7A4D\u308A"],["\u30B3\u30F3\u30C6\u30F3\u30C4\u751F\u6210\u306E\u4ED5\u7D44\u307F\u5316","\u304A\u898B\u7A4D\u308A"],["\u696D\u52D9\u306E\u81EA\u52D5\u5316\u30FB\u6539\u5584","\u304A\u898B\u7A4D\u308A"],["\u6570\u5B57\u306E\u96C6\u8A08\u30FB\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9","\u304A\u898B\u7A4D\u308A"]]},{id:"grow",ja:"\u305D\u3060\u3066\u308B",en:"Grow.",c:R.r,li:[["AI\u6D3B\u7528\u306E\u4F34\u8D70","\u304A\u898B\u7A4D\u308A"],["\u5236\u4F5C\u30D7\u30ED\u30BB\u30B9\u306E\u5171\u6709","\u7D0D\u54C1\u6642"],["\u3046\u307E\u304F\u3044\u3063\u305F\u578B\u306E\u898B\u3048\u308B\u5316","\u304A\u898B\u7A4D\u308A"]]}],xr=[["07:00","\u65B0\u3057\u3044AI\u306E\u30CB\u30E5\u30FC\u30B9\u3092\u78BA\u8A8D","ok"],["07:10","SNS\u7528\u306E\u753B\u50CF\u3092\u4F5C\u6210","3 files"],["07:12","\u6295\u7A3F\u3092\u4E88\u7D04","done"],["09:00","\u65B0\u7740\u6848\u4EF6\u3092\u30C1\u30A7\u30C3\u30AF","ok"],["09:05","\u63D0\u6848\u6587\u306E\u4E0B\u66F8\u304D\u3092\u4F5C\u6210","\u8981\u78BA\u8A8D"],["12:00","\u5E83\u544A\u306E\u6570\u5B57\u3092\u96C6\u8A08","ok"],["12:02","\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u66F4\u65B0","done"],["18:00","\u4ECA\u65E5\u306E\u307E\u3068\u3081\u3092\u4F5C\u6210","sent"],["18:01","\u660E\u65E5\u306E\u6E96\u5099","ready"]],Yi="https://aimania.tech",kn=[{id:"omron",k:"WORK",y:"2026",t:"\u30AA\u30E0\u30ED\u30F3 \u30D5\u30A3\u30FC\u30EB\u30C9\u30A8\u30F3\u30B8\u30CB\u30A2\u30EA\u30F3\u30B0 \u69D8",s:"\u5C55\u793A\u4F1ALP",i:"omron-dx2026.jpg",u:"https://socialsolution.omron.com/field-engineering/industrydx2026/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"grani",k:"WORK",y:"2026",t:"GRANI \u69D8",s:"\u516C\u5F0F\u30B5\u30A4\u30C8\u30FBEC",i:"grani-web.jpg",u:"https://grani-beauty.com/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"odjaseiki",k:"WORK",y:"2026",t:"\u30AA\u30C2\u30E4\u30BB\u30A4\u30AD \u69D8",s:"\u30D7\u30ED\u30E2\u30FC\u30B7\u30E7\u30F3\u6620\u50CF",i:"yt_guB39evxSbs.jpg",yt:"guB39evxSbs",u:"https://www.youtube.com/watch?v=guB39evxSbs",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"grani-ig",k:"AUTO",y:"2026",t:"GRANI \u69D8",s:"Instagram\u81EA\u52D5\u904B\u7528",i:null,u:"#contact",a:"\u3053\u306E\u4ED5\u7D44\u307F\u306B\u3064\u3044\u3066\u805E\u304F"},{id:"ecolead",k:"WORK",y:"2026",t:"\u30A8\u30B3\u30EA\u30FC\u30C9 \u69D8",s:"\u96C6\u5BA2\u30B5\u30A4\u30C8",i:"ecolead.jpg",u:"https://ecolead.jp/",a:"\u30B5\u30A4\u30C8\u3092\u898B\u308B"},{id:"jci",k:"WORK",y:"2024",t:"JCI\u6771\u4EAC \u69D8",s:"75\u5468\u5E74\u8A18\u5FF5\u6620\u50CF",i:"yt_vPu_x7cImTY.jpg",yt:"vPu_x7cImTY",u:"https://www.youtube.com/watch?v=vPu_x7cImTY",a:"\u6620\u50CF\u3092\u898B\u308B"},{id:"secret",k:"SECRET",y:"\xD74",t:"\u5927\u624B\u4F01\u696D\u3055\u307E\u306E\u975E\u516C\u958B\u4E8B\u4F8B",s:"\u304A\u4F1A\u3044\u3057\u305F\u3068\u304D\u306B\u304A\u898B\u305B\u3057\u307E\u3059",i:"confidential-web.jpg",u:"#contact",a:"\u898B\u305B\u3066\u3082\u3089\u3046"},{id:"hayate",k:"PLAY",y:"",t:"\u75BE\u98A8\u5FCD\u4F1D",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"game3.jpg",u:Yi+"/hayate/",a:"\u904A\u3076"},{id:"sanpai",k:"PLAY",y:"",t:"\u53C2\u62DD\u30AF\u30A8\u30B9\u30C8",s:"\u30D6\u30E9\u30A6\u30B6\u30B2\u30FC\u30E0",i:"sanpai.jpg",u:"https://claudecreative.github.io/sanpai-quest/",a:"\u904A\u3076"},{id:"salon",k:"LP",y:"SAMPLE",t:"\u7F8E\u5BB9\u30B5\u30ED\u30F3LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-salon.jpg",u:Yi+"/samples/salon/",a:"\u898B\u308B"},{id:"ramen",k:"LP",y:"SAMPLE",t:"\u98F2\u98DF\u5E97LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-ramen.jpg",u:Yi+"/samples/ramen/",a:"\u898B\u308B"},{id:"english",k:"LP",y:"SAMPLE",t:"\u30AA\u30F3\u30E9\u30A4\u30F3\u8B1B\u5EA7LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-english.jpg",u:Yi+"/samples/english/",a:"\u898B\u308B"},{id:"recruit",k:"LP",y:"SAMPLE",t:"\u63A1\u7528LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-recruit.jpg",u:Yi+"/samples/recruit/",a:"\u898B\u308B"},{id:"kicks",k:"LP",y:"SAMPLE",t:"EC\u5546\u54C1LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-kicks.jpg",u:Yi+"/samples/kicks/",a:"\u898B\u308B"},{id:"fes",k:"LP",y:"SAMPLE",t:"\u30A4\u30D9\u30F3\u30C8\u544A\u77E5LP",s:"\u30B5\u30F3\u30D7\u30EB",i:"lp-fes.jpg",u:Yi+"/samples/fes/",a:"\u898B\u308B"},{id:"jump",k:"GAME",y:"",t:"\u30B8\u30E3\u30F3\u30D7\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game4.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"puzzle",k:"GAME",y:"",t:"\u30D1\u30BA\u30EB\u30A2\u30AF\u30B7\u30E7\u30F3",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game1.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"race",k:"GAME",y:"",t:"\u30EC\u30FC\u30B9\u30B2\u30FC\u30E0",s:"\u30DF\u30CB\u30B2\u30FC\u30E0",i:"game2.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"movie",k:"MOVIE",y:"",t:"\u30B5\u30FC\u30D3\u30B9\u7D39\u4ECB\u52D5\u753B",s:"\u52D5\u753B",i:"video.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"},{id:"app",k:"APP",y:"",t:"\u4E88\u7D04\u7BA1\u7406Web\u30A2\u30D7\u30EA",s:"\u30A2\u30D7\u30EA",i:"app.jpg",u:"#contact",a:"\u76F8\u8AC7\u3059\u308B"}],$i=[{id:"start",n:"START",t:"\u306F\u3058\u307E\u308A\u306E\u5E83\u5834",e:"Stay hungry, Stay mania.",z:4},{id:"manifesto",n:"STAGE 01",t:"\u30DE\u30CB\u30D5\u30A7\u30B9\u30C8",e:"Here\u2019s to the manias.",z:-26},{id:"words",n:"STAGE 02",t:"10\u306E\u3053\u3068\u3070",e:"Working with 10 words.",z:-45},{id:"gacha",n:"STAGE 03",t:"\u30DE\u30CB\u30A2\u30AC\u30C1\u30E3",e:"Turn the knob.",z:-85},{id:"services",n:"STAGE 04",t:"\u3067\u304D\u308B\u3053\u3068",e:"What we do.",z:-109},{id:"live",n:"STAGE 05",t:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",e:"We eat our own dogfood.",z:-137},{id:"booth",n:"STAGE 05.5",t:"3D\u30D6\u30FC\u30B9",e:"Booth, in 3D.",z:-156},{id:"works",n:"STAGE 06",t:"\u5B9F\u7E3E\u30FB\u30B5\u30F3\u30D7\u30EB",e:"All works.",z:-172},{id:"motto",n:"STAGE 07",t:"\u30E2\u30C3\u30C8\u30FC",e:"\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002",z:-237},{id:"contact",n:"GOAL",t:"\u76F8\u8AC7\u3059\u308B",e:"\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002",z:-269}];var ec=7,Cn=()=>(ec=ec*16807%2147483647,ec/2147483647),Ae=(i,t)=>i+(t-i)*Cn(),Pe=i=>i[Cn()*i.length|0],Zt=i=>Math.sin(i*.026)*6*Math.min(1,Math.max(0,(-i-4)/30))*Math.min(1,Math.max(0,(i+262)/30)),Fe=i=>i>-240?0:i<-263?9:Math.floor((-240-i)/1.15+1)*.45,ru=i=>i>-22?10:i>-44?8:i>-78?5.5:i>-104?11:i>-134?12:i>-152||i>-168?9:i>-238?6.2:i>-263?4.6:11,nc=new Ve(1,1,1);function au(i,t){let e={},n={},s=new me,r=new un,a=new _n,o=new X,c=new X,h=(O,D,L,F,Y,q,lt,S,ut=0,dt=0,yt=0)=>{let rt=Math.floor(F/-36);(O[rt]||(O[rt]=[])).push([D,L+q/2,F,Y,q,lt,S,ut,dt,yt])},l=(O,D,L,F,Y,q,lt,S,ut,dt)=>h(e,O,D,L,F,Y,q,lt,S,ut,dt),p=(O,D,L,F,Y,q,lt,S,ut,dt)=>h(n,O,D,L,F,Y,q,lt,S,ut,dt),d=(O,D,L,...F)=>l(O+Zt(L),D+Fe(L),L,...F),m=(O,D,L,...F)=>p(O+Zt(L),D+Fe(L),L,...F),_=[],T=[],u=[],g=[],b=[],I=[],w=new Qs,E=O=>{let D=w.load("img/"+O);return D.colorSpace=Qe,D.anisotropy=4,D},M=(O,D,L,F=!0)=>{let Y=document.createElement("canvas");Y.width=O,Y.height=D;let q=Y.getContext("2d");L(q,O,D);let lt=new Bi(Y);return lt.colorSpace=Qe,F&&(lt.magFilter=ye),lt.anisotropy=4,lt.userData={x:q,fn:L},lt},f=(O,D,L,F,Y,q,lt=0,S=1,ut=i)=>{let dt=new xe(new On(Y,q),new Nn({map:O,color:new Yt(S,S,S)}));return dt.position.set(D,L,F),dt.rotation.y=lt,ut.add(dt),u.push(dt),dt},y=(O,D,L)=>{let F=O.material.map,Y=()=>{let q=F.image;if(!q||!q.width)return;let lt=q.width/q.height;lt>D?(F.repeat.set(D/lt,1),F.offset.set((1-D/lt)/2,0)):(F.repeat.set(1,lt/D),F.offset.set(0,L?1-lt/D:(1-lt/D)/2))};if(F.image&&F.image.width)Y();else{let q=setInterval(()=>{F.image&&F.image.width&&(Y(),clearInterval(q))},200)}},U=(O,D,L,F,Y,q,lt,S=R.ink,ut=1.02)=>{l(D-Math.sin(lt)*.28,L-q/2-.3,F-Math.cos(lt)*.28,Y+.6,q+.6,.4,S,lt);let dt=f(E(O),D,L,F,Y,q,lt,ut);return y(dt,Y/q,!0),dt},C=(O,D,L,F,Y,q,lt,S={})=>{let ut=Math.round(Y*24),dt=Math.round(q*24);return l(D-Math.sin(lt)*.2,L-q/2-.15,F-Math.cos(lt)*.2,Y+.3,q+.3,.3,S.fr||R.ink,lt),f(M(ut,dt,yt=>{yt.fillStyle=S.bg||R.ink,yt.fillRect(0,0,ut,dt),yt.fillStyle=S.fg||"#fff",yt.textAlign="center",yt.textBaseline="middle";let rt=S.v?[...O]:O.split(`
`),Lt=S.font||"DotGothic16",St=S.px||Math.min(dt/(rt.length*1.25),S.v?ut*.8:999);if(yt.font=`${S.st||""} ${St}px '${Lt}'`,!S.v)for(;St>8&&Math.max(...rt.map(Ut=>yt.measureText(Ut).width))>ut*.9;)St--,yt.font=`${S.st||""} ${St}px '${Lt}'`;rt.forEach((Ut,A)=>yt.fillText(Ut,ut/2,dt/2+(A-(rt.length-1)/2)*St*1.16+1))}),D,L,F,Y,q,lt,S.k||1)},B=(O,D,L,F,Y,q,lt,S,ut,dt)=>{let yt=document.createElement("canvas"),rt=yt.getContext("2d",{willReadFrequently:!0});rt.font=D.replace("PX",L);let Lt=Math.ceil(rt.measureText(O).width)+8;yt.width=Lt,yt.height=L*1.6|0,rt.font=D.replace("PX",L),rt.textBaseline="alphabetic",rt.fillText(O,4,L*1.15);let St=rt.getImageData(0,0,Lt,yt.height).data,Ut=0;for(let A=0;A<yt.height;A++)for(let x=0;x<Lt;)if(St[(A*Lt+x)*4+3]>110){let H=x;for(;H<Lt&&St[(A*Lt+H)*4+3]>110;)H++;let ct=H-x;(dt?p:l)(F+(x+ct/2-Lt/2)*lt,Y+(L*1.15-A)*lt,q,ct*lt,lt,S,typeof ut=="function"?ut((x+ct/2)/Lt):ut),x=H,Ut++}else x++;return Lt*lt},G=["#9BD56B","#8FCC62","#A5DB74"],k=["#34363F","#2F3139","#383A45"];for(let O=24;O>-298;O-=2){let D=O>-168?20+Math.sin(O*.13)*2.5+Cn()*2:O>-238?23:O>-264?13+Cn()*2:17+Math.sin(O*.3)*2+Cn()*2,L=Zt(O-1),F=Fe(O-1),Y=O>10?(24-O)*1.2+8:O<-284?(O+298)*1.2+4:99,q=Math.min(D,Y),lt=O<=-36&&O>-42||O<=-160&&O>-166;for(let S=-24;S<24;S+=2){let ut=Math.abs(S+1);if(ut>q)continue;let dt=ut<(O>-168?3.2:O>-238?6.2:4),yt,rt=0;if(O>-78?yt=Pe(dt?["#F3E7C9","#EFE0BD","#F6ECD4"]:G):O>-104?yt=O/2+S/2&1?"#3E68EE":"#2F5BEA":O>-134?yt=dt?Pe(["#E9DFC9","#E2D7BE"]):O/2+S/2&1?"#D9CFB9":"#CFC4AC":O>-152?yt=dt?"#DCD3C0":Pe(["#A9B1BC","#A1AAB6"]):O>-168?yt=dt?"#E7DDC8":Pe(["#C9B6E4","#BFA9DF"]):O>-238?yt=ut<6.2?Pe(k):Pe(["#4A4C59","#454754"]):O>-264?yt=dt?O/2&1?"#F6F3EA":"#E7E2D5":Pe(["#4C6B8F","#55769B"]):yt=Pe(dt?["#F3E7C9","#EFE0BD"]:["#8FCC62","#A8DB78","#9BD56B"]),lt&&!dt&&(rt=-1.1,yt=Pe(["#59B9E8","#64C2EE"])),l(S+1+L,F-1+rt,O-1,2,1,2,yt),ut>q-5||lt){let Lt=Ae(1.5,4)+(q-ut<2?Ae(0,2):Ae(2,6));l(S+1+L,F-1+rt-Lt,O-1,2,Lt,2,Pe(["#A8774B","#9A6A41","#8D5F39"])),Cn()<.4&&l(S+1+L,F-1+rt-Lt-Ae(1,4),O-1,1.2,3,1.2,"#7A5131")}else Cn()<.1&&l(S+1+L,F-8+rt,O-1,2,7,2,"#7A5131")}if((O>-168||O<-264)&&Cn()<.55&&!lt){let S=Pe([-1,1])*Ae(9,q-1);Math.abs(S)>8.5&&V(S+L,F,O)}lt&&(l(L,F,O-1,8.4,.25,1.9,"#C98F55"),[-4.2,4.2].forEach(S=>{l(S+L,F,O-1,.3,1.3,.3,"#8D5F39"),l(S+L,F+1.1,O-1,.25,.25,2,"#8D5F39")}))}function V(O,D,L){for(let F=0;F<3;F++){let Y=O+Ae(-1,1),q=L+Ae(-1,1);l(Y,D,q,.12,.4,.12,"#5FA544"),l(Y,D+.38,q,.34,.2,.34,Pe([R.r,R.y,R.p,"#fff"]))}}let j=(O,D,L=1,F)=>{let Y=O+Zt(D),q=Fe(D);l(Y,q,D,.7*L,2*L,.7*L,"#8D5F39");let lt=F||Pe([["#4FAF4B","#5CBC55"],["#3F9F5A","#4DAE67"],["#FF9EC4","#FFB3D2"]]);l(Y,q+1.7*L,D,3.4*L,1.6*L,3.4*L,lt[0]),l(Y+.2*L,q+3.1*L,D-.1,2.6*L,1.3*L,2.6*L,lt[1]),l(Y-.2*L,q+4.2*L,D,1.4*L,.9*L,1.4*L,lt[1]),l(Y+1.5*L,q+2.4*L,D+1.2*L,1*L,1*L,1*L,lt[1])},et=(O,D,L=1)=>{let F=O+Zt(D),Y=Fe(D);l(F,Y,D,.6*L,1.4*L,.6*L,"#7A5131"),[[3,1.2],[2.3,1.1],[1.6,1],[.8,1]].forEach((q,lt)=>l(F,Y+(1.1+lt*1)*L,D,q[0]*L,q[1]*L,q[0]*L,lt&1?"#2F8F63":"#278056"))};[[-12,14],[13,12],[-16,6],[16,2],[-13,-3],[14.5,-8],[-15,-13],[13,-18],[-12,-33],[12,-33],[-14,-47],[14,-51],[-15,-60],[15,-64],[-13,-72],[13,-74]].forEach(([O,D],L)=>L%3==2?et(O,D,1.25):j(O,D,Ae(1,1.4))),[[-9,-46],[9,-56],[-9.5,-66],[17,-57],[-18,-54]].forEach(([O,D])=>et(O,D,1));let J=(O,D,L="#FFE9A8")=>{d(O,0,D,.7,.3,.7,R.ink),d(O,.3,D,.24,3.6,.24,R.ink),d(O,3.8,D,.9,.18,.9,R.ink),m(O,3.95,D,.62,.7,.62,L),d(O,4.65,D,.9,.18,.9,R.ink)};for(let O=14;O>-162;O-=13)!(O<-34&&O>-43)&&!(O<-78&&O>-104&&!1)&&(J(-6.3,O),J(6.3,O-6));let st=(O,D,L)=>{for(let F=D;F>L;F-=1.6)d(O,0,F,.3,1.1,.3,"#fff"),d(O,.65,F-.8,.18,.22,1.6,"#fff")};st(-7.6,-46,-76),st(7.6,-46,-76);let K=(O,D,L)=>{d(O,0,D,1,1.1,1,L),d(O,.35,D,1.06,.2,1.06,R.ink)};[[-44,-6,-20,5],[46,-9,-62,6],[-48,2,-104,6],[50,-2,-140,5],[-46,4,-262,6],[44,8,-282,5]].forEach(([O,D,L,F])=>{for(let Y=-F;Y<=F;Y+=2)for(let q=-F;q<=F;q+=2){let lt=Math.hypot(Y,q);if(lt>F)continue;l(O+Y,D,L+q,2,1,2,Pe(G));let S=(F-lt)*1.1+1;l(O+Y,D-S,L+q,2,S,2,Pe(["#A8774B","#8D5F39"]))}l(O,D+1,L,.7,2.4,.7,"#8D5F39"),l(O,D+3,L,3.6,2,3.6,"#4FAF4B"),l(O,D+4.8,L,2.2,1.4,2.2,"#5CBC55")});let ft=new ln;i.add(ft);{let O=new Ve(1,1,1),D=new He({color:"#fff",emissive:"#fff",emissiveIntensity:.18}),L=new yi(O,D,260),F=0;for(let Y=0;Y<44&&F<255;Y++){let q=Y%3?Ae(13,32):Ae(-24,-14),lt=Ae(30,-320),S=Pe([-1,1])*Ae(26,95);q>0&&lt>-90&&S>0&&(S=-S-10);let ut=Ae(1,2.4);[[0,0,0,7,1.6,4],[1,1.2,0,4.4,1.6,3],[-1.6,.8,.5,2.6,1.4,2.6],[3,.3,-.6,3,1.2,2.4]].forEach(dt=>{s.compose(o.set(S+dt[0]*ut,q+dt[1]*ut,lt+dt[2]*ut),r.identity(),c.set(dt[3]*ut,dt[4]*ut,dt[5]*ut)),L.setMatrixAt(F++,s)})}L.count=F,L.frustumCulled=!1,ft.add(L),ft.userData.mat=D}B("AI mania","italic 500 PXpx 'EB Garamond'",28,Zt(-18),8,-18,.27,.9,R.ink),[-9.4,9.4].forEach(O=>{d(O,0,-18,1.5,9.2,1.5,"#F6F3EA"),d(O,9.2,-18,2,.5,2,R.ink),d(O,0,-18,2,.6,2,R.ink),[R.b,R.y,R.r,R.g,R.p].forEach((D,L)=>d(O,1.6+L*1.4,-18,1.56,.45,1.56,D))}),d(0,8.7,-18,19.4,.55,1,"#F6F3EA"),[R.b,R.y,R.r,R.g,R.p].forEach((O,D)=>d(-7.76+D*3.88,8.35,-18,3.88,.4,1.05,O));{let L=-9.6+Zt(-7),F=.5,Y=(rt,Lt,St)=>[L+rt*Math.cos(F)+St*Math.sin(F),Lt,-7-rt*Math.sin(F)+St*Math.cos(F)],q=(rt,Lt,St,Ut,A,x,H)=>{let ct=Y(rt,Lt,St);l(ct[0],ct[1],ct[2],Ut,A,x,H,F)};q(0,0,0,6.6,.7,5.2,"#CFC8B8"),q(0,.7,0,6.2,7.2,5,"#E7E2D5"),q(0,7.9,-.2,5.6,.35,4.4,"#DAD3C3"),q(0,3,2.45,5.2,4.2,.25,"#CFC8B8"),q(0,3.25,2.5,4.7,3.7,.25,R.ink),q(1.3,1.55,2.5,2.4,.28,.2,R.ink),[R.b,R.y,R.r,R.g,R.p].forEach((rt,Lt)=>q(-2.3+Lt*.22,1.4,2.52,.22,.5,.15,rt));let lt=M(120,92,()=>{}),S=Y(0,5.1,2.66),ut=f(lt,S[0],S[1],S[2],4.4,3.4,F,1.05),dt=lt.userData.x,yt=0;g.push((rt,Lt,St)=>{St(-7,60)&&(yt+=Lt,!(yt<.25)&&(yt=0,dt.fillStyle="#fff",dt.fillRect(0,0,120,92),dt.fillStyle=R.ink,dt.font="14px 'DotGothic16'",dt.textAlign="center",dt.fillText("hello, mania.",60,30),dt.fillText("\u4ECA\u65E5\u306EAI\u306F",60,52),dt.fillText("\u4F55\u3092\u3059\u308B\uFF1F",60,68),rt%1<.5&&dt.fillRect(56,75,8,9),lt.needsUpdate=!0))}),T.push([L,-7,4])}C("MANIA WORLD",Zt(-2)+9.8,3.2,-3,5.4,1.5,-.45,{bg:R.y,fg:R.ink}),d(8.3,0,-2.6,.3,2.6,.3,R.ink),d(11.2,0,-3.6,.3,2.6,.3,R.ink),K(7,8,R.r),K(8.2,8.6,R.y),K(-7,9,R.b);{l(Zt(-31)+11.2,0,-32,.8,9.6,.8,R.ink),l(Zt(-31)-0+19.4,0,-31-2.6,.8,9.6,.8,R.ink);let D=M(320,200,(F,Y,q)=>{F.fillStyle="#1D1D1F",F.fillRect(0,0,Y,q),F.strokeStyle="#2c2c30";for(let S=0;S<Y;S+=16)F.beginPath(),F.moveTo(S,0),F.lineTo(S,q),F.stroke();for(let S=0;S<q;S+=16)F.beginPath(),F.moveTo(0,S),F.lineTo(Y,S),F.stroke();F.fillStyle="#fff",F.font="italic 50px 'EB Garamond'",F.fillText("Here\u2019s to",18,58),F.fillText("the manias.",18,104);let lt=[R.b,R.y,R.r,R.g,R.p];for(let S=0;S<64;S++)F.fillStyle="#8a8a8a",S%2==0&&F.fillRect(S*5,150-S*.12,3,3),F.fillStyle=lt[Math.min(4,S/13|0)],F.fillRect(S*5,Math.max(8,182-Math.pow(S/10,2.55)*1.35),5,4)}),L=Zt(-31)+15.2;l(L-.08,2.9,-31-1.95,10.9,7,.5,R.ink,-.2),f(D,L,6.4,-31-1.6,10.3,6.4,-.2,1.05);for(let F=0;F<3;F++)for(let Y=0;Y<4;Y++)d(10+Y*1.8,0,-22-F*2,1.2,.6,.7,Pe([R.r,R.b,R.y]));T.push([L,-32,6])}let Dt=[];Ds.forEach((O,D)=>{let L=-46.5-D*3.05,F=D%2?1:-1,Y=Zt(L)+F*5.9,q=-F*.62,lt=new ln;lt.position.set(Y,2.55,L),lt.rotation.y=q;let S=rt=>M(150,200,(Lt,St,Ut)=>{Lt.fillStyle=rt?"#14151B":"#fff",Lt.fillRect(0,0,St,Ut);let A=[R.b,R.y,R.r,R.g,R.p][D%5];if(Lt.fillStyle=A,Lt.fillRect(0,0,St,16),Lt.fillStyle=rt?"#7CCBEE":R.ink,Lt.font="16px 'DotGothic16'",Lt.fillText("No."+(D+1),12,44),Lt.fillStyle=rt?A:"#5A5A5A",Lt.fillText(O[0],12,64),rt){Lt.fillStyle="#C3E88D",Lt.font="16px 'DotGothic16'";let x=O[2],H=102;for(let ct=0;ct<x.length;ct+=8)Lt.fillText(x.slice(ct,ct+8),11,H),H+=22;Lt.fillStyle="#19C25F",Lt.fillText("\u25CF running",11,186)}else{Lt.fillStyle=R.ink;let x=29,H=O[1].split(`
`);for(Lt.font=`italic ${x}px 'EB Garamond'`;Math.max(...H.map(ct=>Lt.measureText(ct).width))>St-22;)x--,Lt.font=`italic ${x}px 'EB Garamond'`;H.forEach((ct,ht)=>Lt.fillText(ct,11,112+ht*31))}}),ut=new xe(new Ve(3.2,4.2,.24),new He({color:R.ink}));ut.castShadow=!0,lt.add(ut);let dt=new xe(new On(3,4),new Nn({map:S(0)}));dt.position.z=.13;let yt=new xe(new On(3,4),new Nn({map:S(1)}));yt.position.z=-.13,yt.rotation.y=Math.PI,lt.add(dt,yt),i.add(lt),l(Y,0,L,1.4,.45,1.4,R.ink),Dt.push({g:lt,z:L,ry:q,on:!1,t:0,x:Y}),T.push([Y,L,1.5])});let Ft={};{let D=Zt(-95)-9,L=new ln;L.position.set(D-0,0,-95),i.add(L),l(D,0,-95,11,.6,9,R.ink),l(D,.6,-95,10,.4,8,"#fff"),l(D,1,-95,7.4,6,6,R.r),l(D,7,-95,8,.5,6.6,R.ink),[-3.7,3.7].forEach(S=>[-3,3].forEach(ut=>l(D+S,7.5,-95+ut,.35,6,.35,R.ink))),l(D,13.5,-95,8,.5,6.6,R.ink),l(D,14,-95,6.4,1,5.2,R.r),l(D,15,-95,2.2,1.2,2.2,R.y),l(D,7.5,-98,7.2,6,.15,"#CFE0FF"),l(D+1.9,1.7,-95+3.05,2.6,2.3,.3,R.ink),l(D+1.9,1.4,-95+3.6,3,.3,1.4,R.ink),C("AI MANIA \xA50",D-1.6,6.05,-95+3.2,3.3,.8,0,{bg:R.y,fg:R.ink}),C("\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",D,10.6+4,-95+3.6,6,1.1,0,{bg:R.ink,fg:R.y});let F=new ln;F.position.set(D-1.6,3.7,-95+3.25);let Y=new xe(new bs(1.35,1.35,.4,8),new He({color:"#fff"}));Y.rotation.x=Math.PI/2;let q=new xe(new Ve(.55,2.3,.5),new He({color:R.ink}));q.position.z=.4,F.add(Y,q),i.add(F),Ft.knob=F;let lt=S=>{let ut=new Ks(.85,1),dt=ut.attributes.position.count,yt=new Float32Array(dt*3),rt=new Yt(S),Lt=new Yt("#fff");for(let St=0;St<dt;St+=3){let A=(ut.attributes.position.getY(St)+ut.attributes.position.getY(St+1)+ut.attributes.position.getY(St+2))/3>0?rt:Lt;for(let x=0;x<3;x++)yt[(St+x)*3]=A.r,yt[(St+x)*3+1]=A.g,yt[(St+x)*3+2]=A.b}return ut.setAttribute("color",new en(yt,3)),new xe(ut,new He({vertexColors:!0,flatShading:!0}))};Ft.balls=[];for(let S=0;S<34;S++){let ut=lt([R.b,R.y,R.r,R.g,R.p,R.sky][S%6]);ut.position.set(D+Ae(-2.8,2.8),8.4+Math.floor(S/9)*1.25+Ae(0,.3),-95+Ae(-2,2.2)),ut.rotation.set(Ae(0,6),Ae(0,6),0),ut.userData.p=ut.position.clone(),ut.castShadow=!0,i.add(ut),Ft.balls.push(ut)}Ft.drop=lt(R.y),Ft.drop.visible=!1,i.add(Ft.drop),Ft.pos=new X(D,0,-95),Ft.cg=lt,T.push([D,-95,5.6]),[[15,-82],[16.5,-90],[15.5,-98],[-17,-81]].forEach(([S,ut],dt)=>{let yt=S+Zt(ut);l(yt,0,ut,3.4,.5,3.4,R.ink),l(yt,.5,ut,2.8,3,2.8,[R.y,R.p,R.g,R.sky][dt]),l(yt,3.5,ut,3.2,.3,3.2,R.ink),l(yt,3.8,ut,2.6,2.4,2.6,"#CFE0FF"),l(yt,6.2,ut,3.2,.4,3.2,R.ink),C("\u30AC\u30C1\u30E3",yt,1.9,ut+1.6,2.2,.9,0,{bg:R.ink,fg:"#fff"})});for(let S=0;S<10;S++)m(-10.6,.02,-79-S*2.5,.5,.1,.5,R.y),m(10.6,.02,-79-S*2.5,.5,.1,.5,R.y)}let se=(O,D,L,F,Y,q=0,lt="#FFE3A0")=>p(O,D,L,F,Y,.12,lt,q);_r.forEach((O,D)=>{let L=[-114,-121,-128][D],F=[-1,1,-1][D],Y=F*13,q=Y+Zt(L),lt=F*-0,S={0:"#2448BD",1:"#E0B400",2:"#D63A2B"}[D];l(q,0,L,10.4,.5,7.4,R.ink),l(q,.5,L,9.6,6,6.6,"#F6F3EA"),l(q,.5,L,9.7,1.3,6.7,O.c);for(let dt=0;dt<4;dt++)l(q-3.6+dt*2.4,6.5,L,2.4,1,6.6,S),l(q-3+dt*2.4,7.5,L,1.2,.8,6.6,O.c);[-3.2,-1.1].forEach(dt=>se(q+dt*1+(F<0?-.4:.4),2.6,L+3.36,1.5,1.7)),[-1.8,.6].forEach(dt=>se(q-F*4.86,2.6,L+dt,1.5,1.7,Math.PI/2)),l(q+F*3.2,6.5,L-1.6,1.5,6.4,1.5,O.c),l(q+F*3.2,11.4,L-1.6,1.6,.7,1.6,"#fff"),l(q+F*3.2,12.9,L-1.6,1.8,.4,1.8,R.ink),C(O.ja,q-F*1,5.35,L+3.6,4.6,1.9,0,{bg:O.c,fg:D==1?R.ink:"#fff",font:"Shippori Mincho",st:"700"}),C(O.en,q-F*1,9.6,L+.4,5.2,1.5,0,{bg:R.ink,fg:"#fff",font:"EB Garamond",st:"italic"}),l(q-F*1,7.6,L+.2,.3,1.4,.3,R.ink);let ut=q-F*7.2;l(ut,0,L,1.8,.8,6.4,R.ink),l(ut,.8,L,1.5,.12,6.4,"#5a5a62");for(let dt=0;dt<3;dt++){let yt=new xe(nc,new He({color:[O.c,"#fff",R.ink][dt]}));yt.scale.setScalar(.9),yt.castShadow=!0,i.add(yt),g.push((rt,Lt,St)=>{if(!St(L,60))return;let Ut=(rt*.9+dt*2.1)%6.3;yt.position.set(ut,1.4,L-3.1+Ut),yt.scale.setScalar(Ut<.4?Ut/.4*.9:Ut>5.9?(6.3-Ut)/.4*.9:.9)})}it(q+F*3.2,13.4,L-1.6),T.push([q,L,6])});function it(O,D,L){let F=[];for(let Y=0;Y<5;Y++){let q=new xe(nc,new He({color:"#fff",emissive:"#fff",emissiveIntensity:.15}));i.add(q),F.push(q)}g.push((Y,q,lt)=>{let S=lt(L,75);F.forEach((ut,dt)=>{if(ut.visible=S,!S)return;let yt=(Y*.22+dt/5)%1;ut.position.set(O+Math.sin(yt*5+dt)*.7+yt*2,D+yt*6,L),ut.scale.setScalar(.5+yt*2*(1-yt*.55)),ut.rotation.y=yt*3})})}C("CREATE \u25B6 AUTOMATE \u25B6 GROW",Zt(-106),8.4,-106.5,12,1.2,0,{bg:R.ink,fg:R.y}),d(-7,0,-106.6,.6,9.4,.6,R.ink),d(7,0,-106.6,.6,9.4,.6,R.ink),d(0,9,-106.6,14.6,.4,.6,R.ink);{let D=Zt(-144)+12.6;l(D,0,-144,9,.5,7,R.ink),l(D,.5,-144,8.2,7.4,6.2,"#23242C"),l(D,7.9,-144,8.8,.5,6.8,R.ink),l(D,8.4,-144,3,1.4,3,"#3a3c48"),l(D,9.8,-144,.3,4.6,.3,R.ink),p(D,14.2,-144,.8,.8,.8,R.r),[1.4,2.6].forEach((S,ut)=>l(D,10.6+ut*1.4,-144,S==1.4?3:2,.2,.2,R.ink));let L=M(210,150,()=>{});f(L,D-.4,4.7,-144+3.2,6.6,4.7,-0,1.15);let F=L.userData.x,Y=0,q=1;g.push((S,ut,dt)=>{q+=ut,!(!dt(-144,60)||q<.9)&&(q=0,Y=(Y+1)%(xr.length+3),F.fillStyle="#0A0C11",F.fillRect(0,0,210,150),F.fillStyle="#E7E2D5",F.fillRect(0,0,210,16),F.fillStyle=R.ink,F.font="13px 'DotGothic16'",F.textAlign="left",F.fillText("mania_daily.log",8,13),xr.slice(Math.max(0,Y-7),Y).forEach((yt,rt)=>{let Lt=34+rt*16;F.fillStyle="#7CCBEE",F.fillText(yt[0],6,Lt),F.fillStyle="#fff",F.fillText(yt[1].slice(0,11),44,Lt),F.fillStyle=yt[2]=="\u8981\u78BA\u8A8D"?R.y:R.g,F.fillText(yt[2],166,Lt)}),L.needsUpdate=!0)});for(let S=0;S<3;S++)for(let ut=0;ut<5;ut++)p(D-4.2,1.4+ut*1.2,-146+S*2,.14,.5,.9,Pe([R.g,R.sky,R.y,R.p]));C("\u25CF running",D-.4,8.6,-141,4,1,0,{bg:R.g,fg:"#fff"}),T.push([D,-144,5.6]);let lt=Zt(-144)-13;for(let S=0;S<4;S++){l(lt+Ae(-1,1),0,-139-S*3.4,3,3.6+S%2,2.2,"#2C2E38");for(let ut=0;ut<5;ut++)for(let dt=0;dt<3;dt++)p(lt-.9+dt*.9,.7+ut*.65,-139-S*3.4+1.14,.5,.24,.1,Pe([R.g,R.sky,R.y,R.r]))}T.push([lt,-144,4.4])}{let D=Zt(-157.5)-13;l(D,0,-157.5,11,.35,8,"#fff"),l(D,.35,-157.5,10.6,.1,7.6,R.b),l(D,.4,-157.5-3.6,10.6,7,.5,"#F6F3EA"),l(D-5.1,.4,-157.5,.5,7,7.6,"#F6F3EA"),l(D,7.4,-157.5,10.8,.9,7.8,R.b),l(D+5,.4,-157.5+3.4,.6,7,.6,R.ink),U("booth-3d.jpg",D+.6,4.1,-157.5-3.2,7.2,4.4,0,R.ink),C("Booth, in 3D.",D,7.86,-157.5+4.05,7,.86,0,{bg:R.b,fg:"#fff",font:"EB Garamond",st:"italic",fr:R.b}),l(D+2,.4,-157.5+1.6,3,1.6,1.2,"#fff"),l(D+2,2,-157.5+1.6,3.2,.2,1.4,R.ink),l(D-2.4,.4,-157.5+1.2,1.2,1,1.2,R.y),[-3,0,3].forEach(L=>p(D+L,7.2,-157.5+3.4,.7,.25,.7,"#fff")),T.push([D,-157.5,6.2])}let mt=["#2A2350","#1F2A5C","#3A2354","#25304F","#40254A","#1E3350","#332B62"],Pt=(O,D,L,F,Y,q,lt)=>{l(O,0,D,L,F,Y,q),l(O,0,D,L+.4,.6,Y+.4,R.ink),l(O,F,D,L+.3,.5,Y+.3,R.ink);let ut=Math.floor((L-1)/1.5),dt=Math.floor((Y-1)/1.5),yt=Math.floor((F-4)/2),rt=["#FFE3A0","#FFD27A","#9FE4FF","#FF9EEB","#FFE3A0"];for(let St=0;St<yt;St++){for(let Ut=0;Ut<ut;Ut++)Cn()<.62&&p(O-(ut-1)*.75+Ut*1.5,4+St*2,D+Y/2+.03,.85,1,.1,Pe(rt));for(let Ut=0;Ut<dt;Ut++)Cn()<.62&&p(O-lt*(L/2+.03),4+St*2,D-(dt-1)*.75+Ut*1.5,.1,1,.85,Pe(rt))}let Lt=Cn();Lt<.35?(l(O+1,F+.5,D,2,1.4,2,"#6B5A3A"),l(O+1,F+1.9,D,2.3,.3,2.3,R.ink)):Lt<.7?(l(O-1,F+.5,D,.25,4,.25,R.ink),p(O-1,F+4.4,D,.4,.4,.4,R.r)):l(O,F+.5,D-1,2.4,1,1.6,"#5b5f70"),T.push([O,D,Math.max(L,Y)/2+.3,1])};for(let O=0;O<8;O++)[-1,1].forEach(D=>{let L=-173-O*8.4-(D>0?3:0),F=Ae(7,8.6),Y=Ae(11,24),q=Zt(L)+D*(8.2+F/2);Pt(q,L,F,Y,7.4,mt[(O*2+(D>0?1:0))%mt.length],D),Pt(Zt(L)+D*(20+Ae(0,3)),L-3,Ae(6,9),Ae(20,38),7,mt[(O*3+2)%mt.length],D)});let Ht=O=>kn.find(D=>D.id===O),wt=[],Gt=(O,D,L,F,Y,q,lt,S=.42)=>{let ut=Ht(O),dt=Zt(L)+D*(6.9+Y/2*.55),yt=ut.i?U(ut.i,dt,F,L,Y,q,-D*S,lt):null;return l(dt+D*Y*.42,F-q/2-.2,L-.9,.5,q*.5,.5,R.ink),wt.push({id:O,x:dt,y:F,z:L,m:yt,h:q}),dt};Gt("omron",-1,-171,8.2,8.6,5.2,"#fff"),Gt("grani",1,-175.5,8.8,8.6,5.2,R.p),Gt("odjaseiki",-1,-184,9.8,8,6,R.sky),Gt("ecolead",1,-189,8,7.6,5,R.g),Gt("jci",-1,-196.5,8.4,7.6,5.6,R.y);{let D=Gt("grani-ig",1,-202.5,8.6,7,7,R.p),L=M(180,180,F=>{F.fillStyle="#FFF4C9",F.fillRect(0,0,180,180);let Y=[R.y,R.p,R.sky,R.g,R.r,R.b,"#fff",R.y,R.g];for(let q=0;q<9;q++)F.fillStyle=R.ink,F.fillRect(17+q%3*50,14+(q/3|0)*50,46,46),F.fillStyle=Y[q],F.fillRect(20+q%3*50,17+(q/3|0)*50,40,40);F.fillStyle=R.ink,F.font="17px 'DotGothic16'",F.fillText("AUTO POST \u25CF",38,173)});l(D-0+Math.sin(.42)*.28,8.6-3.8,-202.5-.28,7.6,7.6,.4,R.p,-.42),f(L,D,8.6,-202.5,7,7,-.42,1.02),wt.find(F=>F.id==="grani-ig").y=8.6}Gt("secret",-1,-209,8.6,7,5,"#888"),Gt("hayate",1,-215.5,9.4,8,5.4,R.b),Gt("sanpai",-1,-221.5,8.4,7.4,5.4,R.r);let Se=(O,D,L,F)=>{let Y=Ht(O),q=D+Zt(L),lt=Math.sign(D),S=-lt*.5;l(q,0,L,2,1.5,1.9,F,S),l(q,1.5,L,2,.25,2.1,R.ink,S),l(q-Math.sin(S)*.4,1.75,L-Math.cos(S)*.4,2,2.4,1.1,F,S);let ut=U(Y.i,q+Math.sin(S)*.2,3,L+Math.cos(S)*.2,1.6,1.3,S,R.ink,1.25);p(q-Math.sin(S)*.3,4.1,L-Math.cos(S)*.3,2.1,.6,1.3,R.y,S),wt.push({id:O,x:q,y:2.6,z:L,m:ut,h:3,small:1}),T.push([q,L,1.4])};Se("jump",-5.2,-178.5,R.r),Se("puzzle",5.2,-182,R.b),Se("race",-5.2,-190.5,R.g),Se("app",5.2,-195.5,R.p),Se("movie",-5.2,-203,R.y),["salon","ramen","english","recruit","kicks","fes"].forEach((O,D)=>{let L=-207-D*5,F=D%2?-1:1,Y=Zt(L)+F*5.4,q=-F*.7;l(Y,0,L,.3,1.2,.3,R.ink,q);let lt=U(Ht(O).i,Y,2.7,L,2.5,3.1,q,"#fff",1.1);p(Y-Math.sin(q)*.2,4.5,L-Math.cos(q)*.2,2.9,.25,.5,"#fff",q),wt.push({id:O,x:Y,y:2.8,z:L,m:lt,h:3.4,small:1}),T.push([Y,L,1.3])}),[["\u3064\u304F\u308B",-1,-179,15,R.b],["\u52D5\u753B",1,-181,14,R.r],["\u30B2\u30FC\u30E0",-1,-190.5,17,R.g],["\u307E\u308F\u3059",1,-195,16,"#E0A800"],["SNS",-1,-203,14,R.p],["\u305D\u3060\u3066\u308B",1,-208.5,15,R.r],["LP",-1,-215.5,13,R.sky],["3D",1,-221,15,R.g],["AI",-1,-228,14,"#E0A800"],["\u3042\u305D\u3076",1,-228,16,R.p]].forEach(([O,D,L,F,Y])=>{let q=[...O].length,lt=q*1.75+.6;C(O,Zt(L)+D*7.4,F-lt/2,L,1.9,lt,0,{v:1,bg:Y,fg:"#fff",k:1.7,fr:"#fff"})});for(let O=-171;O>-236;O-=8){let D=Zt(O);[-1,1].forEach(L=>p(D+L*6.35,.02,O,.16,.08,6,L>0?R.p:R.sky)),Math.round(O)%16;for(let L=0;L<=16;L++){let F=L/16;p(D-7+F*14,10.8-Math.sin(F*Math.PI)*1.7,O-4,.32,.4,.32,[R.r,R.y,R.g,R.sky,R.p][L%5])}for(let L=0;L<2;L++)l(D,0,O-2-L*3,.3,.03,1.6,"#F6F3EA")}for(let O=0;O<6;O++)l(Zt(-169.5)-5+O*2,0,-169.5,1.1,.04,3,"#F6F3EA");{let D=Zt(-168.5);[-7.4,7.4].forEach(L=>{l(D+L,0,-168.5,1.1,11,1.1,R.ink),p(D+L,1,-168.5+.6,.4,9,.1,R.p)}),l(D,11,-168.5,16.4,3.4,1.2,R.ink),B("All works.","italic 500 PXpx 'EB Garamond'",17,D,11,-168.5+.7,.19,.3,"#FFF1C4",1);for(let L=0;L<20;L++)p(D-7.8+L*.82,14.15,-168.5+.6,.3,.3,.2,L&1?R.y:R.r),p(D-7.8+L*.82,11.05,-168.5+.6,.3,.3,.2,L&1?R.r:R.y)}for(let O=0;O<12;O++){let D=Pe([R.y,R.p,R.sky,R.r]),L=new ln,F=new xe(new Ve(1.1,.6,2.6),new He({color:D,emissive:D,emissiveIntensity:.35})),Y=new xe(new Ve(.9,.2,.2),new Nn({color:new Yt(3,.5,.4)}));Y.position.z=1.35;let q=new xe(new Ve(.9,.2,.2),new Nn({color:new Yt(2.4,2.3,1.8)}));q.position.z=-1.35,L.add(F,Y,q),i.add(L);let lt=Cn()*70,S=Ae(5,11),ut=O&1?1:-1,dt=Ae(15,26),yt=Ae(-5,5)+(O%3-1)*9;g.push(rt=>{let Lt=(rt*S+lt)%90,St=ut>0?-160-Lt:-250+Lt;L.position.set(Zt(St)+yt,dt+Math.sin(rt+O)*.4,St),L.rotation.y=ut>0?0:Math.PI})}["\u96A0\u3055\u306A\u3044\u3002","\u5171\u6709\u3059\u308B\u3002","\u4F38\u3070\u3059\u3002"].forEach((O,D)=>{let L=[-243,-250.5,-258][D],F=[-1,1,-1][D],Y=Zt(L)+F*7.6,q=Fe(L);l(Y,q-3,L,5.4,3.4,2.2,"#F6F3EA"),l(Y,q+.4,L,5,.3,1.8,R.ink);let lt=[R.b,R.y,R.r][D];l(Y,q+.7,L-.1,.4,1,.4,R.ink),C(O,Y,q+3.2,L+.2,5.6,2.6,-F*.3,{bg:"#fff",fg:R.ink,font:"Shippori Mincho",st:"700"}),l(Y,q+4.65,L,5.7,.4,.6,lt,-F*.3),T.push([Y,L,2.6])});{let O=1,D=-8,L=[R.b,R.y,R.r,R.g,R.p];for(let F=0;F<70;F++){let Y=-238-F*.42,q=F/70;O=Fe(Y)+1.2+Math.pow(q,5)*46+q*2,p(Zt(Y)+11+q*2.5,O,Y,.8,.8+Math.pow(q,4)*4,.5,L[Math.min(4,F/14|0)])}}{let D=Zt(-279),L=Fe(-279);for(let Y=0;Y<3;Y++)l(D,L+Y*.4,-279,12-Y*2,.4,10-Y*2,Y&1?"#E7E2D5":"#F6F3EA");let F=L+1.2;[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(Y=>l(D+Y[0],F,-279+Y[1],.5,6,.5,R.r)),l(D,F,-279,4,.4,4,R.r),l(D,F+6,-279,4.4,1.1,4.4,R.r),l(D,F+7.1,-279,3.4,.6,3.4,R.r),l(D,F+7.7,-279,1.2,.5,1.2,R.y),l(D,F+.4,-279-1.6,3,5.6,.15,"#CFE0FF"),[-1.85,1.85].forEach(Y=>[1.6,3.2,4.8].forEach(q=>l(D+Y,F+q,-279,.2,.2,3.2,R.r))),C("TALK ABOUT AI",D,F+6.55,-279+2.35,3.8,.8,0,{bg:"#fff",fg:R.ink,fr:R.r}),l(D,F+.4,-279-.9,1.1,2.4,.9,R.ink),l(D,F+2.8,-279-.7,1.3,.5,1,R.y),p(D,F+5.7,-279,1.6,.25,1.6,"#FFF1C4"),T.push([D,-279,3]),j(-9,-272,1.3,["#FF9EC4","#FFB3D2"]),j(9.5,-275,1.4,["#FF9EC4","#FFB3D2"]),j(-11,-284,1.5,["#FF9EC4","#FFC4DC"]),j(10.5,-286,1.2,["#FF9EC4","#FFB3D2"]),B("Stay hungry,","italic 500 PXpx 'EB Garamond'",30,D,L+15.6,-293,.125,.6,R.ink),B("Stay mania.","italic 500 PXpx 'EB Garamond'",30,D,L+12.1,-293,.125,.6,R.ink)}{let O=new bs(.46,.46,.16,8);O.rotateX(Math.PI/2);let D=new He({color:R.y,emissive:"#FFB000",emissiveIntensity:.55,flatShading:!0}),L=[],F=(Y,q,lt)=>{for(let S=0;S<q;S++){let ut=Y-S*2;L.push([lt(S)+Zt(ut),1.2,ut])}};F(-6,3,()=>0),F(-20,5,Y=>Math.sin(Y)*2),F(-37,4,()=>0),F(-50,6,Y=>(Y&1?1:-1)*1.6),F(-66,4,()=>0),F(-82,3,Y=>(Y-1)*4),F(-108,6,Y=>Math.sin(Y*1.2)*3),F(-136,5,()=>0),F(-160,3,()=>0),F(-174,6,Y=>Math.sin(Y)*2.4),F(-192,6,()=>0),F(-210,8,Y=>Math.sin(Y*.9)*2.6),F(-242,8,()=>0),L.forEach((Y,q)=>{Y[1]+=Fe(Y[2])+(q%7==3?1.7:0);let lt=new xe(O,D);lt.position.set(...Y),lt.castShadow=!0,i.add(lt),b.push(lt)})}let Xt={night:{value:0},time:{value:0}},ue=new He;ue.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=position.y;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 ww=vec4(transformed,1.);
#ifdef USE_INSTANCING
ww=instanceMatrix*ww;
#endif
vW=(modelMatrix*ww).xyz;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying float vG;float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.80,1.04,smoothstep(-.5,.35,vG));diffuseColor.rgb*=.93+.12*hh(floor(vW*3.+.01));`)};let oe=new Nn;oe.onBeforeCompile=O=>{O.uniforms.uN=Xt.night,O.uniforms.uT=Xt.time,O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453);`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN,uT;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
float fl=vR>.93?step(.35,fract(uT*.7+vR*9.)):1.;diffuseColor.rgb*=mix(.92,1.35+vR*.75,uN)*mix(1.,mix(.25,1.,fl),uN);`)};let ne=(O,D,L)=>{let F=0;for(let Y in O){let q=O[Y],lt=new yi(nc,D,q.length),S=new Yt;q.forEach((ut,dt)=>{r.setFromEuler(a.set(ut[8],ut[7],ut[9])),s.compose(o.set(ut[0],ut[1],ut[2]),r,c.set(ut[3],ut[4],ut[5])),lt.setMatrixAt(dt,s),lt.setColorAt(dt,S.set(ut[6]))}),lt.castShadow=L,lt.receiveShadow=L,lt.computeBoundingSphere(),i.add(lt),F+=q.length}return F},we=ne(e,ue,!0),Me=ne(n,oe,!1);return{pins:_,solids:T,boards:u,anim:g,coins:b,cards:Dt,gacha:Ft,spots:wt,clouds:ft,shade:Xt,count:[we,Me]}}function ic(i){let t=[],e=(m,_,T,u,g,b,I)=>{let w=new Ve(u,g,b);w.translate(m,_+g/2,T);let E=w.attributes.position.count,M=new Float32Array(E*3),f=new Yt(I);for(let y=0;y<E;y++)M[y*3]=f.r,M[y*3+1]=f.g,M[y*3+2]=f.b;w.setAttribute("color",new en(M,3)),w.deleteAttribute("uv"),t.push(w)},n=i.c,s="#1D1D1F",r=i.a||"#FF4B3A",a=.34;e(0,a,0,1.5,.98,1.1,n),e(0,a+.12,0,1.72,.74,1,n),e(0,a+.12,0,1.4,.74,1.26,n),e(0,a+.92,0,1.3,.14,.96,i.cap||s),i.pants&&e(0,a-.02,0,1.52,.3,1.12,i.pants);let o=.64;i.gl?([-.33,.33].forEach(m=>{e(m,a+.42,o,.46,.4,.06,s),e(m,a+.49,o+.03,.3,.26,.06,"#fff"),e(m+.02,a+.55,o+.06,.12,.14,.05,s)}),e(0,a+.58,o,.24,.08,.06,s),e(0,a+.24,o,.34,.09,.05,s)):([-.3,.3].forEach(m=>e(m,a+.44,o,.18,.34,.06,s)),e(0,a+.26,o,.34,.1,.06,s)),i.t==="cat"?[-.5,.5].forEach(m=>{e(m,a+.98,0,.34,.36,.3,s),e(m,a+1,.1,.18,.22,.14,"#FF8DEA")}):i.t==="horn"?[-.45,.45].forEach(m=>e(m,a+.98,0,.18,.44,.18,r)):(e(0,a+1.04,0,.14,.26,.14,s),e(0,a+1.28,0,.34,.24,.34,r));let c=new xe(su(t),new He({vertexColors:!0}));c.castShadow=!0;let h=new ln,l=new ln;l.add(c),h.add(l);let p=[];[-.38,.38].forEach(m=>{let _=new xe(new Ve(.42,.34,.66),new He({color:s}));_.position.set(m,.17,.06),_.castShadow=!0,h.add(_),p.push(_)});let d=[];return[-.98,.98].forEach(m=>{let _=new xe(new Ve(.24,.42,.3),new He({color:n}));_.position.set(m,.78,0),_.castShadow=!0,l.add(_),d.push(_)}),h.userData={body:l,ft:p,ar:d},h}function sc(i,t,e){let n=i.userData,s=Math.min(1,e),r=Math.sin(t*13);n.ft[0].position.set(-.38,.17+Math.max(0,r)*.22*s,.06+r*.3*s),n.ft[1].position.set(.38,.17+Math.max(0,-r)*.22*s,.06-r*.3*s),n.body.position.y=Math.abs(r)*.1*s+(1-s)*Math.sin(t*3)*.03,n.ar[0].rotation.x=-r*.9*s,n.ar[1].rotation.x=r*.9*s,n.body.rotation.z=r*.05*s}var Yg="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",ou="float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",$g=`precision highp float;varying vec2 vUv;
uniform sampler2D tC,tD,tG;uniform mat4 iPV,PV;uniform vec3 cam,top,mid,bot,sunDir,sunCol,hero;uniform vec2 res;uniform float nr,fr,fogD,night,sunset,wet,time,codeR,codeOn,ink;
${ou}
float D(vec2 u){return texture2D(tD,u).x;}
float iz(float d){return (fr-d*(fr-nr))/(nr*fr);}
vec3 W(vec2 u,float d){vec4 p=iPV*vec4(u*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
float bayer(vec2 p){vec2 a=mod(floor(p),4.);float x=a.x,y=a.y;float m=mod(x+y*2.,4.)*4.+mod(x*3.+y,4.);return (m+.5)/16.;}
vec3 sky(vec3 r){float y=r.y+(bayer(vUv*res)-.5)*.035;y=floor(y*34.)/34.;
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
void main(){vec2 px=1./res;float d=D(vUv);vec3 col=texture2D(tC,vUv).rgb;vec3 wf=W(vUv,1.);vec3 rd=normalize(wf-cam);
 vec3 wp=W(vUv,d);float dist=length(wp-cam);bool bg=d>=.99999;
 float c=iz(d),l=iz(D(vUv-vec2(px.x,0.))),r=iz(D(vUv+vec2(px.x,0.))),u=iz(D(vUv+vec2(0.,px.y))),b=iz(D(vUv-vec2(0.,px.y)));
 float lx=(l+r-2.*c)/c,ly=(u+b-2.*c)/c;float s=max(-lx,0.)+max(-ly,0.),k=max(lx,0.)+max(ly,0.);
 vec3 dx=abs(l-c)<abs(r-c)?wp-W(vUv-vec2(px.x,0.),D(vUv-vec2(px.x,0.))):W(vUv+vec2(px.x,0.),D(vUv+vec2(px.x,0.)))-wp;
 vec3 dy=abs(b-c)<abs(u-c)?wp-W(vUv-vec2(0.,px.y),D(vUv-vec2(0.,px.y))):W(vUv+vec2(0.,px.y),D(vUv+vec2(0.,px.y)))-wp;
 vec3 n=normalize(cross(dx,dy));vec3 sk=sky(rd);vec3 o;
 float sil=smoothstep(.035,.09,s),cv=smoothstep(.0012,.004,s)*(1.-sil),cc=smoothstep(.002,.008,k)*(1.-smoothstep(.05,.1,k));
 float fade=1.-smoothstep(55.,110.,dist);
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
 gl_FragColor=vec4(o,1.);}`,Zg="precision highp float;varying vec2 vUv;uniform sampler2D t;uniform vec2 dir;uniform float th;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float f=float(i);float g=exp(-f*f/11.);vec3 c=texture2D(t,vUv+dir*f).rgb;if(th>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(th,th+.9,m);}s+=min(c,vec3(6.))*g;w+=g;}gl_FragColor=vec4(s/w,1.);}",Jg=`precision highp float;varying vec2 vUv;uniform sampler2D tS,tB,tL,tD;uniform vec2 res,out_;uniform float nr,fr,focus,time,bloom,dofK,codeOn,flash,soft;${ou}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));}
void main(){vec2 p=vUv*res;vec2 i=floor(p),f=p-i;vec2 sc=max(out_/res,vec2(1.));vec2 rg=.5-.5/sc,ce=f-.5;vec2 uv=(i+(ce-clamp(ce,-rg,rg))*sc+.5)/res;
 float d=texture2D(tD,(i+.5)/res).x;float z=nr*fr/(fr-d*(fr-nr));float q=z/focus;float co=smoothstep(1.5,4.2,q)*.82+smoothstep(.62,.3,q)*.95;co=clamp(co*dofK,0.,1.);
 vec3 c=mix(texture2D(tS,uv).rgb,texture2D(tB,vUv).rgb,co);c+=texture2D(tL,vUv).rgb*bloom;
 c=c/(1.+max(vec3(0.),c-.82)*.62);
 vec2 v=vUv-.5;c*=1.-dot(v,v)*.62;c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.09);
 c=srgb(clamp(c,0.,1.));c+=(h2(floor(p)+floor(time*12.))-.5)*.018;
 c*=1.-codeOn*.10*step(.5,fract(p.y*.5));c=mix(c,vec3(1.),flash);gl_FragColor=vec4(c,1.);}`;function lu(i,t){let e=new ki(-1,1,1,-1,0,1),n=new xe(new On(2,2)),s=new Oi;s.add(n);let r=(E,M)=>new wn({vertexShader:Yg,fragmentShader:E,uniforms:M,depthTest:!1,depthWrite:!1}),a=E=>({value:E}),o=document.createElement("canvas");o.width=256,o.height=16;let c=o.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,256,16),c.fillStyle="#fff",c.font="15px DotGothic16,monospace",c.textAlign="center",[..."01<>/{}=;AImania#"].slice(0,16).forEach((E,M)=>c.fillText(E,M*16+8,13));let h=new Bi(o);h.magFilter=h.minFilter=ye,h.generateMipmaps=!1;let l,p,d,m,_,T,u=(E,M,f={})=>new cn(E,M,{type:vn,minFilter:Ye,magFilter:Ye,depthBuffer:!1,...f}),g=r($g,{tC:a(null),tD:a(null),tG:a(h),iPV:a(new me),PV:a(new me),cam:a(new X),top:a(new Yt),mid:a(new Yt),bot:a(new Yt),sunDir:a(new X(0,1,0)),sunCol:a(new Yt),hero:a(new X),res:a(new Qt),nr:a(1),fr:a(500),fogD:a(.006),night:a(0),sunset:a(0),wet:a(0),time:a(0),codeR:a(0),codeOn:a(0),ink:a(1)}),b=r(Zg,{t:a(null),dir:a(new Qt),th:a(0)}),I=r(Jg,{tS:a(null),tB:a(null),tL:a(null),tD:a(null),res:a(new Qt),out_:a(new Qt),nr:a(1),fr:a(500),focus:a(14),time:a(0),bloom:a(.8),dofK:a(1),codeOn:a(0),flash:a(0),soft:a(0)}),w={S:g.uniforms,F:I.uniforms,w:0,h:0,size(E,M,f){let y=Math.max(160,Math.round(E/f)),U=Math.max(160,Math.round(M/f));w.w=y,w.h=U,[l,p,d,m,_,T].forEach(G=>G&&G.dispose()),l=u(y,U,{depthBuffer:!0,minFilter:ye,magFilter:ye}),l.depthTexture=new Un(y,U,$e),l.depthTexture.minFilter=l.depthTexture.magFilter=ye,p=u(y,U);let C=y>>1,B=U>>1;d=u(C,B),m=u(C,B),_=u(y>>2,U>>2),T=u(y>>2,U>>2),g.uniforms.res.value.set(y,U),I.uniforms.res.value.set(y,U)},render(E,M,f){let y=(k,V)=>{n.material=k,i.setRenderTarget(V),i.render(s,e)};i.setRenderTarget(l),i.clear(),i.render(E,M);let U=g.uniforms;U.tC.value=l.texture,U.tD.value=l.depthTexture,U.PV.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),U.iPV.value.copy(U.PV.value).invert(),U.cam.value.copy(M.position),U.nr.value=M.near,U.fr.value=M.far,y(g,p);let C=b.uniforms,B=(k,V,j,et,J)=>{C.t.value=k.texture,C.th.value=J,C.dir.value.set(et/V.width,0),y(b,V),C.t.value=V.texture,C.th.value=0,C.dir.value.set(0,et/V.height),y(b,j)};t.dof&&B(p,d,m,.8,0),B(p,_,T,1.25,.95);let G=I.uniforms;G.tS.value=p.texture,G.tB.value=t.dof?m.texture:p.texture,G.tL.value=T.texture,G.tD.value=l.depthTexture,G.nr.value=M.near,G.fr.value=M.far,G.out_.value.set(f.x,f.y),y(I,null)}};return w}var Ne,yn,yr,vr=!1,rc=0,ui=0,Ao=0,oc,Kg=i=>440*Math.pow(2,(i-69)/12),jg=[[57,60,64,69],[53,57,60,65],[48,55,60,64],[55,59,62,67]],Qg=[[76,0,72,74,0,69,0,72,74,0,76,0,79,0,76,74],[72,0,69,0,72,74,0,77,76,0,72,0,69,0,0,67],[67,0,72,0,76,0,79,76,0,74,72,0,74,0,0,72],[74,0,71,0,74,76,0,74,71,0,67,0,71,74,0,0]];function Gn(i,t,e,n,s,r=yr){let a=Ne.createOscillator(),o=Ne.createGain();a.type=n,a.frequency.value=Kg(t),o.gain.setValueAtTime(s,i),o.gain.exponentialRampToValueAtTime(8e-4,i+e),a.connect(o).connect(r),a.start(i),a.stop(i+e+.02)}function ac(i,t,e,n){let s=Ne.createBuffer(1,Ne.sampleRate*t,Ne.sampleRate),r=s.getChannelData(0);for(let h=0;h<r.length;h++)r[h]=(Math.random()*2-1)*(1-h/r.length);let a=Ne.createBufferSource(),o=Ne.createGain(),c=Ne.createBiquadFilter();c.type="highpass",c.frequency.value=n,a.buffer=s,o.gain.value=e,a.connect(c).connect(o).connect(yr),a.start(i)}function cu(){if(vr){for(;ui<Ne.currentTime+.18;){let i=(rc>>4)%8,t=rc&15,e=jg[i&3],n=Ao>=7,s=n?.125:.135;t%4==0&&Gn(ui,e[0]-12+(t==12?7:0),.22,"triangle",.2),t%2==0&&Gn(ui,e[t>>1&3]+(n?0:12),n?.16:.09,"square",.022);let r=Qg[i&3][t];r&&(i<4||t%3!=1)&&Ao!=8&&Gn(ui,r+0,.2,n?"sawtooth":"square",n?.026:.034),Ao>=2&&(t%8==0&&ac(ui,.06,.1,60),t%8==4&&ac(ui,.09,.055,1800),t%2&&ac(ui,.025,.018,7e3)),ui+=s,rc++}oc=setTimeout(cu,60)}}var Be={get on(){return vr},start(){Ne||(Ne=new(window.AudioContext||window.webkitAudioContext),yn=Ne.createGain(),yn.gain.value=.55,yn.connect(Ne.destination),yr=Ne.createGain(),yr.gain.value=.8,yr.connect(yn)),Ne.resume(),vr=!0,ui=Ne.currentTime+.05,clearTimeout(oc),cu()},stop(){vr=!1,clearTimeout(oc),Ne&&Ne.suspend()},zone(i){Ao=i},fx(i){if(!vr)return;let t=Ne.currentTime;if(i=="coin")Gn(t,88,.08,"square",.07,yn),Gn(t+.07,95,.22,"square",.07,yn);else if(i=="jump"){let e=Ne.createOscillator(),n=Ne.createGain();e.type="square",e.frequency.setValueAtTime(260,t),e.frequency.exponentialRampToValueAtTime(720,t+.16),n.gain.setValueAtTime(.05,t),n.gain.exponentialRampToValueAtTime(.001,t+.2),e.connect(n).connect(yn),e.start(t),e.stop(t+.22)}else if(i=="open")[72,76,79].forEach((e,n)=>Gn(t+n*.05,e,.14,"square",.05,yn));else if(i=="card")[84,88].forEach((e,n)=>Gn(t+n*.05,e,.1,"triangle",.12,yn));else if(i=="gacha")for(let e=0;e<9;e++)Gn(t+e*.09,60+e*2+(e&1)*5,.07,"square",.05,yn);else if(i=="get")[72,76,79,84,79,84,88].forEach((e,n)=>Gn(t+n*.08,e,.2,"square",.055,yn));else if(i=="code")for(let e=0;e<14;e++)Gn(t+e*.035,90-e*3,.05,"sawtooth",.03,yn);else i=="clear"&&[72,72,72,76,79,76,79,84].forEach((e,n)=>Gn(t+n*.12,e,.3,"square",.06,yn))}};var ie=i=>document.querySelector(i),t0=i=>[...document.querySelectorAll(i)],rn=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),wo=new URLSearchParams(location.search),Zi=matchMedia("(hover:none)").matches,e0=matchMedia("(prefers-reduced-motion:reduce)").matches,ei=(i,t,e)=>i+(t-i)*e,Mn=(i,t,e)=>Math.min(e,Math.max(t,i)),Eo=(i,t,e)=>(e=Mn((e-i)/(t-i),0,1),e*e*(3-2*e)),n0="https://aimania.tech/";i0().catch(i=>{console.error(i),document.body.classList.add("nogl"),ie("#boot").classList.add("err")});async function i0(){let i=ie("#cv"),t;try{t=new So({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1})}catch(P){throw P}let e={dof:!0,sh:Zi?1024:2048},n=ie("#ld i"),s=ie("#ld b"),r=P=>{n.style.width=P+"%",s.textContent=Math.round(P)+"%"};r(8),await Promise.race([Promise.all(["italic 500 40px 'EB Garamond'","16px DotGothic16","700 20px 'Shippori Mincho'"].map((P,Z)=>document.fonts.load(P,["Stay hungry,mania.","\u3042\u25B60","\u96A0\u3055\u306A\u3044\u3002\u5171\u6709\u3059\u308B\u3002\u4F38\u3070\u3059\u3002\u3064\u304F\u308B\u307E\u308F\u3059\u305D\u3060\u3066\u308B"][Z]))),new Promise(P=>setTimeout(P,4500))]),r(35),await new Promise(P=>setTimeout(P,30)),t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.type=Gi,t.toneMapping=En;let a=new Oi,o=new tn(40,1,.6,420),c=new tr("#fff","#c9b48a",1.1),h=new ir("#fff",2.4);h.castShadow=!0,h.shadow.mapSize.set(e.sh,e.sh),Object.assign(h.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:130}),h.shadow.bias=-6e-4,h.shadow.normalBias=.05,a.add(c,h,h.target);let l=new zi("#FF4FD0",0,26,1.6),p=new zi("#38B6FF",0,26,1.6),d=new zi("#FFE0A0",0,14,1.5);a.add(l,p,d);let m=au(a,e);r(75),await new Promise(P=>setTimeout(P,20));let _=lu(t,e),T=ic({c:R.y,gl:1,pants:R.b,a:R.r});T.scale.setScalar(1.12),a.add(T);let u={x:0,z:9,y:0,vy:0,a:0,sp:0,walk:0,auto:null},g=[[R.p,"",4.5,-1,"one more thing\u2026"],[R.sky,"cat",-3.5,-9,"hello, mania."],[R.g,"horn",6,-25,"\u4ECA\u65E5\u306F\u4F55\u3092\u3055\u308F\u308B\uFF1F"],[R.y,"cat",-6,-62,"\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046"],[R.p,"horn",7.6,-88,"\u307E\u308F\u3057\u3066\u307F\u3066"],[R.g,"",-8,-90,"\u4F55\u304C\u51FA\u308B\u304B\u306A"],[R.y,"cat",5.4,-118,"\u307E\u308F\u3059\u3002"],[R.r,"horn",-5,-124,"\u305D\u3060\u3066\u308B\u3002"],[R.b,"",4.6,-112,"\u3064\u304F\u308B\u3002"],[R.sky,"cat",5.6,-142,"\u25CF running"],[R.p,"",-6,-153,"\u3050\u308B\u3063\u3068\u56DE\u3057\u3066\u307F\u3066"],[R.sky,"horn",3.6,-181,"All works."],[R.p,"cat",-3.4,-194,"\u3055\u308F\u3063\u3066\u3001\u306E\u305E\u3044\u3066"],[R.g,"",3.8,-206,"\u904A\u3093\u3067\u3044\u3063\u3066"],[R.y,"horn",-3.6,-219,"\u5922\u4E2D\u306F\u3001\u3046\u3064\u308B\u3002"],[R.p,"",5.4,-271,"\u307E\u305A\u306F\u8A71\u3057\u3066\u307F\u308B\uFF1F"],[R.sky,"cat",-5.2,-274,"\u304A\u3064\u304B\u308C\u3055\u307E\uFF01"]].map(([P,Z,gt,vt,Kt],Bt)=>{let de=ic({c:P,t:Z,a:Z=="horn"?R.y:R.r});de.position.set(gt+Zt(vt),Fe(vt),vt),a.add(de);let Ee=document.createElement("div");return Ee.className="say",Ee.textContent=Kt,ie("#tags").append(Ee),{r:de,u:gt,z:vt,el:Ee,o:Bt*1.7,hx:gt+Zt(vt)}}),b=new X,I=[{id:"manifesto",l:"Here\u2019s to the manias.",s:"STAGE 01",x:Zt(-31)+15.2,y:11,z:-32,r:13},{id:"gacha",l:"\u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059",s:"STAGE 03",x:Zt(-95)-9,y:17,z:-92,r:11.5},{id:"create",l:"\u3064\u304F\u308B",s:"STAGE 04",x:Zt(-114)-13,y:12,z:-112,r:9.5},{id:"automate",l:"\u307E\u308F\u3059",s:"STAGE 04",x:Zt(-121)+13,y:12,z:-119,r:9.5},{id:"grow",l:"\u305D\u3060\u3066\u308B",s:"STAGE 04",x:Zt(-128)-13,y:12,z:-126,r:9.5},{id:"live",l:"\u52D5\u3044\u3066\u3044\u308B\u4ED5\u7D44\u307F",s:"STAGE 05",x:Zt(-144)+12.6,y:11,z:-141,r:11},{id:"booth",l:"3D\u30D6\u30FC\u30B9",s:"STAGE 05.5",x:Zt(-157)-13,y:9.6,z:-153,r:11.5},{id:"contact",l:"\u76F8\u8AC7\u3059\u308B",s:"GOAL",x:Zt(-279),y:15.2,z:-277,r:8}];m.spots.forEach(P=>{let Z=kn.find(gt=>gt.id==P.id);I.push({id:"w-"+P.id,l:Z.t.replace(" \u69D8","")+(Z.t.includes("\u69D8")?" \u69D8":""),s:Z.k+(Z.y?" "+Z.y:""),x:P.x,y:P.y+(P.small?P.h/2+.6:P.h/2+.7),z:P.z,r:P.small?4.6:9.5,small:P.small,work:P.id})}),I.forEach(P=>{let Z=document.createElement("button");Z.type="button",Z.className="pin"+(P.small?" sm":""),Z.innerHTML=`<small>${rn(P.s)}</small><span>${rn(P.l)}</span>`,Z.addEventListener("click",gt=>{gt.stopPropagation(),oe(P.id)}),Z.tabIndex=-1,ie("#tags").append(Z),P.el=Z,P.v=new X(P.x,P.y+Fe(P.z)*(P.id=="contact"?0:1),P.z)});let w=[[30,"#4FB2EE","#A9DDF3","#F6F3EA","#FFF1D0",3.45,"#EAF6FF","#D0C3A6",1.9,[-.5,.72,.42],0,0,0,.005,6.4,13.5,3.7],[-30,"#4FB2EE","#A9DDF3","#F6F3EA","#FFF1D0",3.45,"#EAF6FF","#D0C3A6",1.9,[-.5,.72,.42],0,0,0,.005,6.6,13.5,2.8],[-60,"#4AAAF0","#9AD4F4","#FFF4DA","#FFF0CC",3.45,"#EAF6FF","#D0C3A6",1.9,[-.45,.75,.35],0,0,0,.0052,6.6,13.5,2.4],[-100,"#3F8FE8","#A7C8F5","#FFE4B8","#FFE6B0",3.6,"#F2EEFF","#C9AE92",1.9,[-.6,.55,.1],0,.1,0,.006,7.6,16,3.4],[-128,"#5A5FC4","#E99BA8","#FFC46B","#FFB765",4.6,"#FFD9D0","#B08AA0",2.2,[-.62,.26,-.62],0,.75,0,.0068,7.4,15.5,3.2],[-152,"#3A2F8E","#D9548F","#FF9A4E","#FF8F55",3.8,"#E2B4E8","#7C66AC",2,[-.34,.1,-.93],.12,1,.1,.0075,6.8,14.5,3.4],[-172,"#0C0E33","#3B1F70","#C2418F","#8E7BFF",1.1,"#7072E8","#40306E",1.15,[-.35,.55,.3],.9,0,1,.009,5.6,13.5,4.6],[-205,"#080A26","#1D1B55","#6A2C8E","#8A8CFF",.8,"#5F6BE6","#33265E",.95,[-.35,.6,.3],1,0,1,.0092,5.4,13.5,4.8],[-236,"#0A0D30","#2A2467","#8E3F93","#A6A0FF",1,"#7A83EE","#3A2C66",1,[-.35,.6,-.2],1,0,.9,.008,6,14,4.4],[-253,"#28307E","#B56FB0","#FFA58A","#FFB9A0",2.6,"#D6C6FF","#7E6A9C",1.6,[.1,.1,-.99],.25,.6,0,.006,6.6,14.5,3.6],[-266,"#4AA3E8","#BFDDF4","#FFE7B0","#FFE9BE",3.9,"#F4F4FF","#D3BC98",2.1,[.24,.3,-.92],0,.3,0,.0026,5.8,15.5,5.4],[-300,"#4AA3E8","#BFDDF4","#FFE7B0","#FFE9BE",3.9,"#F4F4FF","#D3BC98",2.1,[.24,.3,-.92],0,.3,0,.0026,5.8,15.5,5.4]].map(P=>P.map(Z=>typeof Z=="string"?new Yt(Z):Array.isArray(Z)?new X(...Z).normalize():Z)),E={top:new Yt,mid:new Yt,bot:new Yt,sc:new Yt,hc:new Yt,gc:new Yt,sd:new X,n:[]};function M(P){let Z=0;for(;Z<w.length-2&&P<w[Z+1][0];)Z++;let gt=w[Z],vt=w[Z+1],Kt=Eo(0,1,Mn((gt[0]-P)/(gt[0]-vt[0]),0,1));E.top.lerpColors(gt[1],vt[1],Kt),E.mid.lerpColors(gt[2],vt[2],Kt),E.bot.lerpColors(gt[3],vt[3],Kt),E.sc.lerpColors(gt[4],vt[4],Kt),E.hc.lerpColors(gt[6],vt[6],Kt),E.gc.lerpColors(gt[7],vt[7],Kt),E.sd.lerpVectors(gt[9],vt[9],Kt).normalize(),E.si=ei(gt[5],vt[5],Kt),E.hi=ei(gt[8],vt[8],Kt),["night","sunset","wet","fog","ch","cd","cl"].forEach((Bt,de)=>E[Bt]=ei(gt[10+de],vt[10+de],Kt))}let f=new Qt,y=!1,U=2;function C(){let P=innerWidth,Z=innerHeight,gt=Math.min(devicePixelRatio||1,2);y=Z>P,t.setPixelRatio(gt),t.setSize(P,Z,!1),f.set(P*gt,Z*gt),U=+wo.get("px")||Mn(Math.min(P,Z)/(y?300:430),1.15,2.6),_.size(P,Z,U),o.aspect=P/Z,o.fov=y?58:40,o.updateProjectionMatrix()}addEventListener("resize",C),C();let B="title",G=0,k=0,V=0,j=0,et=0,J=0,st=null,K=null,ft=0,Dt=!1,Ft=0,se=0,it={},mt={on:!1,x:0,y:0,sx:0,sy:0,id:null,m:0},Pt=0,Ht=()=>{ie("#h-s").textContent=("00000"+et).slice(-5),ie("#h-w").textContent=J+"/10"};Ht();let wt=(P,Z="")=>{let gt=document.createElement("p");gt.className=Z,gt.innerHTML=P,ie("#toast").append(gt),setTimeout(()=>gt.classList.add("x"),2300),setTimeout(()=>gt.remove(),2800)},Gt=(P,Z,gt="")=>`<div class="win ${gt}"><div class="tb"><button type="button" class="cl" data-x aria-label="\u3068\u3058\u308B"></button><b>${P}</b></div><div class="bd">${Z}</div></div>`,Se=P=>P=="#contact"?'data-go="contact" href="#contact"':`href="${rn(P)}" target="_blank" rel="noopener"`,Xt={manifesto:()=>Gt("MANIFESTO.TXT",'<div class="mf"><h2>Here\u2019s to<br>the manias.</h2><p>\u65B0\u3057\u3044AI\u304C\u51FA\u305F\u3089\u3001<br>\u8AAC\u660E\u66F8\u3088\u308A\u5148\u306B\u3001\u3055\u308F\u3063\u3066\u307F\u308B\u4EBA\u305F\u3061\u3002</p><p>\u3046\u307E\u304F\u3044\u304B\u306A\u304B\u3063\u305F\u591C\u3082\u3001<br>\u300C\u6B21\u306F\u3053\u3046\u8A66\u305D\u3046\u300D\u3068\u30E1\u30E2\u3092\u6B8B\u3059\u4EBA\u305F\u3061\u3002</p><p>\u79C1\u305F\u3061\u306F\u3001\u305D\u3046\u3044\u3046\u30DE\u30CB\u30A2\u3067\u3044\u305F\u3044\u3002<br>\u305D\u3057\u3066\u3001\u3042\u306A\u305F\u306E\u4F1A\u793E\u306B\u3082\u3001<br>\u3072\u3068\u308A\u76EE\u306E\u30DE\u30CB\u30A2\u3092\u3002</p><p class="en">Stay hungry, Stay mania.</p></div>',"dk"),words:()=>Gt("10_words.app",`<h2 class="en">Working with 10 words.</h2><ol class="wd">${Ds.map((P,Z)=>`<li style="--c:${[R.b,R.y,R.r,R.g,R.p][Z%5]}"><small>No.${Z+1} ${P[0]}</small><b>${rn(P[1]).replace(`
`," ")}</b><span>${P[2]}</span></li>`).join("")}</ol>`,"wide"),gacha:()=>Gt("mania_gacha.app",'<div class="gc"><p class="px">AI\u3067\u3067\u304D\u308B\u3053\u3068\u3001\u30AC\u30C1\u30E3\u30671\u3064\u3002</p><div id="gr" class="gr"><small>PRESS START</small><b>\u30CF\u30F3\u30C9\u30EB\u3092\u3001\u307E\u308F\u3057\u3066\u307F\u3088\u3046</b><span>\u4F55\u304C\u51FA\u308B\u304B\u306F\u3001\u304A\u697D\u3057\u307F\u3002</span></div><button type="button" class="btn y" data-spin>\u25B6 \u30AC\u30C1\u30E3\u3092\u307E\u308F\u3059</button></div>',"side"),live:()=>Gt("mania_daily.log",`<h2 class="mc">\u307E\u305A\u3001\u81EA\u5206\u306E\u4F1A\u793E\u3067<br>\u6BCE\u65E5\u307E\u308F\u3057\u3066\u3044\u307E\u3059\u3002</h2><p class="px">01 SNS\u306E\u6295\u7A3F\u3065\u304F\u308A \uFF0F 02 \u55B6\u696D\u306E\u4E0B\u66F8\u304D \uFF0F 03 \u6570\u5B57\u306E\u307E\u3068\u3081</p><ul class="lg">${xr.map((P,Z)=>`<li style="animation-delay:${Z*.09}s"><i>${P[0]}</i><span>${P[1]}</span><b class="${P[2]=="\u8981\u78BA\u8A8D"?"y":""}">${P[2]}</b></li>`).join("")}</ul><p class="nt">\u753B\u9762\u306F\u30A4\u30E1\u30FC\u30B8\u3067\u3059</p>`,"dk"),booth:()=>Gt("booth3d.app \u2014 \u5C55\u793A\u4F1A\u30D6\u30FC\u30B9 A\u30FBB\u30FBC\u6848",'<div class="bt3"><button type="button" class="pl" data-booth><img src="img/booth-3d.jpg" alt="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B9\u306E3D\u30E2\u30C7\u30EB"><span>\u25B6 3D\u3092\u52D5\u304B\u3059</span></button></div><p>\u5CF6\u5C0F\u9593\u30FB\u89D2\u5C0F\u9593\u30FB\u4E26\u5217\u5C0F\u9593\u3092\u3001\u5BF8\u6CD5\u5165\u308A\u306E3D\u3067\u6BD4\u3079\u3089\u308C\u307E\u3059\uFF08\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u306F\u67B6\u7A7A\u306E\u898B\u672C\u3067\u3059\uFF09</p><p><a class="btn" href="https://aimania.tech/booth/" target="_blank" rel="noopener">\u5168\u753B\u9762\u3067\u958B\u304F \u2197</a></p>',"wide"),contact:()=>Gt(innerWidth<760?"contact.app":"contact.app \u2014 \u3054\u76F8\u8AC7\u30FB\u304A\u898B\u7A4D\u308A\u306F\u7121\u6599\u3067\u3059",ie("#t-form").innerHTML,"wide"),map:()=>Gt("WORLD MAP",`<nav class="mp">${$i.map((P,Z)=>`<button type="button" data-warp="${P.id}" class="${Z==se?"on":""}"><i style="--c:${[R.y,R.sky,R.p,R.b,R.r,R.g,R.p,R.y,R.sky,R.r][Z]}"></i><small>${P.n}</small><b>${P.t}</b><span>${rn(P.e)}</span></button>`).join("")}</nav><p class="ft2"><button type="button" data-open="list">\u5B9F\u7E3E\u3092\u4E00\u89A7\u3067\u898B\u308B</button><a href="${n0}">\u3075\u3064\u3046\u306E\u30B5\u30A4\u30C8\u3067\u898B\u308B</a><a href="mailto:info@aimania.tech">info@aimania.tech</a></p>`,"wide"),list:()=>Gt("works.app",`<h2 class="en">All works.</h2><div class="wl">${kn.map(P=>`<button type="button" data-open="w-${P.id}">${P.i?`<img src="img/${P.i}" alt="" loading="lazy">`:"<em>AUTO POST \u25CF</em>"}<small>${P.k} ${P.y}</small><b>${rn(P.t)}</b><span>${rn(P.s)}</span></button>`).join("")}</div>`,"wide"),help:()=>Gt("HOW TO PLAY",`<dl class="hp"><dt>\u3042\u308B\u304F</dt><dd>${Zi?"\u753B\u9762\u3092\u6307\u3067\u30C9\u30E9\u30C3\u30B0":"\u77E2\u5370\u30AD\u30FC \u307E\u305F\u306F W A S D"}</dd><dt>\u3059\u3059\u3080</dt><dd>${Zi?"\u53F3\u4E0B\u306E\u300C\u3059\u3059\u3080\u300D\u3092\u9577\u62BC\u3057":"\u30DE\u30A6\u30B9\u306E\u30DB\u30A4\u30FC\u30EB\uFF08\u30B9\u30AF\u30ED\u30FC\u30EB\uFF09"}</dd><dt>\u306F\u3044\u308B</dt><dd>${Zi?"\u51FA\u3066\u304D\u305F\u672D\u3092\u30BF\u30C3\u30D7":"\u672D\u3092\u30AF\u30EA\u30C3\u30AF \u307E\u305F\u306F Enter"}</dd><dt>\u30B8\u30E3\u30F3\u30D7</dt><dd>${Zi?"\u300C\u30B8\u30E3\u30F3\u30D7\u300D\u30DC\u30BF\u30F3":"\u30B9\u30DA\u30FC\u30B9\u30AD\u30FC"}</dd><dt>CODE</dt><dd>\u53F3\u4E0B\u306E\u30B9\u30A4\u30C3\u30C1\u3067\u3001\u4E16\u754C\u306F\u305C\u3093\u3076\u30B3\u30FC\u30C9\u306B\u3002</dd></dl>`),clear:()=>Gt("STAGE CLEAR",`<div class="mf c"><h2>Stay hungry,<br>Stay mania.</h2><p class="px">SCORE ${("00000"+et).slice(-5)}\u3000WORDS ${J}/10</p><p>\u6700\u5F8C\u307E\u3067\u6B69\u3044\u3066\u304F\u308C\u3066\u3001\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002<br>\u307E\u305A\u306F\u3001AI\u306E\u8A71\u3092\u3057\u3088\u3046\u3002</p><p><button type="button" class="btn y" data-open="contact">\u30D5\u30A9\u30FC\u30E0\u3067\u76F8\u8AC7\u3059\u308B</button> <button type="button" class="btn lt" data-x>\u3082\u3046\u5C11\u3057\u6B69\u304F</button></p></div>`,"dk")};_r.forEach(P=>Xt[P.id]=()=>Gt(P.en,`<div class="sv" style="--c:${P.c}"><h2 class="mc">${P.ja}</h2><ul>${P.li.map(Z=>`<li><b>${Z[0]}</b><span>${Z[1]}</span></li>`).join("")}</ul><p><button type="button" class="btn" data-open="contact">\u76F8\u8AC7\u3059\u308B \u2192</button></p></div>`,"side")),kn.forEach((P,Z)=>Xt["w-"+P.id]=()=>{let gt=kn[(Z+kn.length-1)%kn.length],vt=kn[(Z+1)%kn.length];return`<div class="wkp"><div class="hd"><button type="button" data-open="w-${gt.id}">\u25C0 \u524D\u3078</button><p><small>${P.k} ${P.y}</small></p><button type="button" data-open="w-${vt.id}">\u6B21\u3078 \u25B6</button></div><h2>${rn(P.t)}</h2><p class="sb">${rn(P.s)}</p>${P.yt?`<button type="button" class="ph" data-yt="${P.yt}"><img src="img/${P.i}" alt="${rn(P.t)} ${rn(P.s)}"><span>\u25B6 \u518D\u751F</span></button>`:P.i?`<div class="ph ${/confid|game|video|app/.test(P.i)?"fit":""}"><img src="img/${P.i}" alt="${rn(P.t)} ${rn(P.s)}"></div>`:`<div class="ph au">${Array.from({length:9},(Kt,Bt)=>`<i style="--c:${[R.y,R.p,R.sky,R.g,R.r,R.b,"#fff",R.y,R.g][Bt]};--d:${Bt*.12}s"></i>`).join("")}<span>AUTO POST \u25CF</span></div>`}<p class="ac"><a class="btn y" ${Se(P.u)}>${P.a} ${P.u[0]=="#"?"\u2192":"\u2197"}</a><button type="button" class="btn lt" data-open="list">\u5B9F\u7E3E\u306E\u4E00\u89A7</button><button type="button" class="btn lt" data-x>\u8857\u306B\u3082\u3069\u308B</button></p></div>`});let ue=null;function oe(P,Z){if(!Xt[P])return;let gt=ie("#panel");st||(ue=document.activeElement),st=P,gt.innerHTML='<div class="sh" data-x></div>'+Xt[P](),gt.className="on "+(P.startsWith("w-")?"work":"")+(P=="gacha"?" clearbg":""),document.body.classList.add("pn"),Be.fx("open"),et+=50,Ht(),I.find(Bt=>Bt.id==P)&&!Z&&(u.auto=null,Pt=0),P=="contact"&&N();let Kt=gt.querySelector(".cl,.hd button");Kt&&Kt.focus({preventScroll:!0});try{history.replaceState(null,"","#"+P)}catch{}}function ne(){if(st){st=null,ie("#panel").className="",document.body.classList.remove("pn"),setTimeout(()=>{st||(ie("#panel").innerHTML="")},260);try{history.replaceState(null,"",location.pathname+location.search)}catch{}ue&&ue.focus&&ue.focus({preventScroll:!0})}}ie("#panel").addEventListener("click",P=>{let Z=P.target.closest("[data-x],[data-open],[data-warp],[data-go],[data-spin],[data-booth],[data-yt]");if(!Z)return;let gt=Z.dataset;"x"in gt?ne():gt.open?oe(gt.open):gt.warp?St(gt.warp):gt.go?(P.preventDefault(),oe("contact")):"spin"in gt?O():"booth"in gt?Z.outerHTML='<iframe src="https://aimania.tech/booth/" title="\u5C55\u793A\u4F1A\u30D6\u30FC\u30B93D" allow="fullscreen"></iframe>':gt.yt&&(Z.outerHTML=`<div class="ph"><iframe src="https://www.youtube-nocookie.com/embed/${gt.yt}?autoplay=1" title="\u6620\u50CF" allow="autoplay;fullscreen;encrypted-media" allowfullscreen></iframe></div>`)});let we=0,Me=-1;function O(){if(we)return;we=.001,Be.fx("gacha");let P=ie("#gr");P&&(P.className="gr go")}function D(P){let Z=m.gacha;if(!we){Z.balls.forEach((vt,Kt)=>{vt.position.y=vt.userData.p.y});return}we+=P;let gt=we;if(Z.knob.rotation.z=-Eo(0,1.1,gt)*Math.PI*2,Z.balls.forEach((vt,Kt)=>{let Bt=Eo(0,.2,gt)*(1-Eo(1,1.4,gt));vt.position.y=vt.userData.p.y+Math.abs(Math.sin(gt*14+Kt*2.1))*1.3*Bt,vt.rotation.x+=P*6*Bt}),gt>1.1&&!Z.drop.visible){Me=(Me+1+(Math.random()*(gr.length-1)|0))%gr.length;let vt=Z.cg(gr[Me][4]);Z.drop.geometry.dispose(),Z.drop.geometry=vt.geometry,Z.drop.visible=!0}if(Z.drop.visible){let vt=Mn((gt-1.1)/.9,0,1);Z.drop.position.set(Z.pos.x+1.9,1.9+Math.abs(Math.cos(vt*Math.PI*2.5))*2.4*(1-vt)+.4,Z.pos.z+3.6+vt*3.4),Z.drop.rotation.x=vt*9,Z.drop.scale.setScalar(1+vt*.5)}if(gt>2.1){let vt=gr[Me];we=0,Z.drop.visible=!1,Be.fx("get"),j=.5,lt(Z.pos.x+1.9,2.4,Z.pos.z+7,40);let Kt=ie("#gr");Kt&&(Kt.className="gr get",Kt.style.setProperty("--c",vt[4]),Kt.innerHTML=`<em>${vt[0]}</em><small>GET! \uFF0F ${vt[1]}</small><b>${vt[2]}</b><span>${vt[3]}</span><button type="button" class="btn lt" data-open="contact">\u3053\u308C\u306B\u3064\u3044\u3066\u76F8\u8AC7\u3059\u308B \u2192</button>`),et+=500,Ht()}}let L=220,F=new yi(new Ve(.26,.26,.26),new He,L),Y=[];{let P=new Yt,Z=new me().makeScale(0,0,0);for(let gt=0;gt<L;gt++)F.setColorAt(gt,P.set([R.b,R.y,R.r,R.g,R.p][gt%5])),F.setMatrixAt(gt,Z),Y.push({l:0});F.frustumCulled=!1,a.add(F)}let q=0;function lt(P,Z,gt,vt,Kt=1){for(let Bt=0;Bt<vt;Bt++){let de=Y[q=(q+1)%L];de.x=P,de.y=Z,de.z=gt;let Ee=Math.random()*6.28,ze=2+Math.random()*6*Kt;de.vx=Math.cos(Ee)*ze,de.vz=Math.sin(Ee)*ze,de.vy=4+Math.random()*9*Kt,de.l=1.2+Math.random()}}let S=new me,ut=new un,dt=new _n,yt=new X,rt=new X;function Lt(P,Z){for(let gt=0;gt<L;gt++){let vt=Y[gt];if(vt.l<=0&&!vt.z0)continue;vt.l-=P,vt.vy-=18*P,vt.x+=vt.vx*P,vt.y+=vt.vy*P,vt.z+=vt.vz*P;let Kt=Fe(vt.z)+.14;vt.y<Kt&&(vt.y=Kt,vt.vy*=-.3,vt.vx*=.6,vt.vz*=.6);let Bt=vt.l>0?Math.min(1,vt.l*2):0;vt.z0=Bt>0,S.compose(rt.set(vt.x,vt.y,vt.z),ut.setFromEuler(dt.set(Z*5+gt,Z*4+gt,0)),yt.setScalar(Bt)),F.setMatrixAt(gt,S)}F.instanceMatrix.needsUpdate=!0}function St(P){let Z=$i.find(vt=>vt.id==P);if(!Z)return;ne(),Be.fx("open");let gt=ie("#wipe");gt.className="go",setTimeout(()=>{u.z=Z.z,u.x=Zt(Z.z),u.y=Fe(Z.z),u.a=0,u.vy=0,Pt=0,B=="title"&&x(!1,!0),A(),gt.className="back",setTimeout(()=>gt.className="",520)},420)}let Ut=!0,A=()=>{Ut=!0};function x(P,Z){B=="title"&&(B="play",document.body.classList.add("play"),ie("#boot").classList.add("bye"),P&&(Be.start(),H()),ft=performance.now(),ct=Z?1:0,Z||setTimeout(()=>wt(Zi?"\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u6B69\u3051\u307E\u3059":"\u77E2\u5370\u30AD\u30FC\u30FB\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u3001\u5965\u3078","hp"),1700))}let H=()=>{ie("#snd").classList.toggle("on",Be.on),ie("#snd").setAttribute("aria-pressed",Be.on),ie("#snd span").textContent=Be.on?"ON":"OFF"},ct=0;ie("#go").addEventListener("click",()=>x(!0)),ie("#go2").addEventListener("click",()=>x(!1)),ie("#snd").addEventListener("click",()=>{Be.on?Be.stop():Be.start(),H()}),ie("#mapb").addEventListener("click",()=>st=="map"?ne():oe("map")),ie("#helpb").addEventListener("click",()=>oe("help")),ie("#cta").addEventListener("click",()=>{B=="title"&&x(!1,!0),oe("contact")}),ie("#logo").addEventListener("click",()=>St("start")),ie("#code").addEventListener("click",()=>ht(!G));function ht(P){G=P?1:0,ie("#code").classList.toggle("on",!!G),ie("#code").setAttribute("aria-checked",!!G),ie("#code b").textContent=G?"ON":"OFF",document.body.classList.toggle("codeon",!!G),Be.fx("code"),k=1,G&&(V=0)}let bt={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"},Ct=P=>/INPUT|TEXTAREA|SELECT/.test(P.target.tagName);addEventListener("keydown",P=>{if(P.key=="Escape"){ne();return}if(!(Ct(P)||P.metaKey||P.ctrlKey||P.altKey)){if(B=="title"){P.key=="Enter"&&document.activeElement==document.body&&x(!0);return}if(st){st.startsWith("w-")&&(P.key=="ArrowLeft"||P.key=="ArrowRight")&&(t0("#panel .hd button")[P.key=="ArrowLeft"?0:1].click(),P.preventDefault());return}bt[P.code]?(it[bt[P.code]]=1,Pt=0,P.preventDefault()):P.code=="Space"&&!/BUTTON|A/.test(document.activeElement.tagName)?(at(),P.preventDefault()):P.key=="Enter"&&K&&!/BUTTON|A/.test(document.activeElement.tagName)?(oe(K.id),P.preventDefault()):P.key=="m"?oe("map"):P.key=="c"&&ht(!G)}}),addEventListener("keyup",P=>{bt[P.code]&&(it[bt[P.code]]=0)}),addEventListener("blur",()=>{for(let P in it)it[P]=0;mt.on=!1});function at(){u.y<=Fe(u.z)+.05&&(u.vy=9.6,Be.fx("jump"))}addEventListener("wheel",P=>{if(B=="title"){P.deltaY>20&&x(!1);return}if(st)return;let Z=Mn(P.deltaY*(P.deltaMode?30:1),-240,240);Pt=Mn(Pt+Z*.028,-26,26)},{passive:!0}),i.addEventListener("pointerdown",P=>{if(!(B!="play"||st)){mt.on=!0,mt.id=P.pointerId,mt.sx=P.clientX,mt.sy=P.clientY,mt.x=mt.y=mt.m=0;try{i.setPointerCapture(P.pointerId)}catch{}}}),i.addEventListener("pointermove",P=>{if(!mt.on||P.pointerId!=mt.id)return;let Z=P.clientX-mt.sx,gt=P.clientY-mt.sy,vt=Math.hypot(Z,gt);if(mt.m=Math.max(mt.m,vt),vt<8){mt.x=mt.y=0;return}let Kt=Math.min(1,vt/60);mt.x=Z/vt*Kt,mt.y=gt/vt*Kt,Pt=0;let Bt=ie("#joy");Bt.style.transform=`translate(${mt.sx-55}px,${mt.sy-55}px)`,Bt.classList.add("on"),Bt.firstElementChild.style.transform=`translate(${mt.x*34}px,${mt.y*34}px)`});let ot=P=>{if(mt.on){if(mt.on=!1,ie("#joy").classList.remove("on"),mt.m<8){let Z=null,gt=90;I.forEach(vt=>{if(vt.sx==null||!vt.vis)return;let Kt=Math.hypot(vt.sx-P.clientX,vt.sy+40-P.clientY);Kt<gt&&(gt=Kt,Z=vt)}),Z&&oe(Z.id)}mt.x=mt.y=0}};i.addEventListener("pointerup",ot),i.addEventListener("pointercancel",ot);let Tt=0,kt=ie("#fwd");["pointerdown"].forEach(P=>kt.addEventListener(P,Z=>{Tt=1,Z.preventDefault()})),["pointerup","pointercancel","pointerleave"].forEach(P=>kt.addEventListener(P,()=>Tt=0)),ie("#jmp").addEventListener("pointerdown",P=>{P.preventDefault(),at()});function N(){let P=ie("#panel form"),Z=vt=>P.elements[vt].value.trim(),gt=ie("#panel .msg");P.addEventListener("submit",vt=>{if(vt.preventDefault(),Z("_honey"))return;let Kt=P.querySelector("[type=submit]");Kt.disabled=!0,Kt.textContent="\u9001\u4FE1\u4E2D\u2026";let Bt="\u304A\u540D\u524D: "+Z("name")+`
\u4F1A\u793E\u540D: `+(Z("org")||"\uFF08\u672A\u8A18\u5165\uFF09")+`
\u30E1\u30FC\u30EB: `+Z("mail")+`
\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9: `+Z("kind")+`
\u5E0C\u671B\u6642\u671F: `+Z("when")+`

\u3054\u76F8\u8AC7\u5185\u5BB9:
`+(Z("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"),de=()=>{Kt.disabled=!1,Kt.textContent="\u9001\u4FE1\u3059\u308B \u2192",gt.className="msg ng",gt.innerHTML=`\u9001\u4FE1\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u304A\u624B\u6570\u3067\u3059\u304C <a href="mailto:info@aimania.tech?subject=${encodeURIComponent("AI mania inc. \u3078\u306E\u3054\u76F8\u8AC7")}&body=${encodeURIComponent(Bt)}">info@aimania.tech</a> \u3078\u30E1\u30FC\u30EB\u3067\u304A\u9001\u308A\u304F\u3060\u3055\u3044\u3002`};fetch("https://formsubmit.co/ajax/info@aimania.tech",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"\u3010AI mania inc.\u3011\u3054\u76F8\u8AC7\uFF08"+Z("kind")+"\uFF09",_template:"table",_captcha:"false",\u304A\u540D\u524D:Z("name"),\u4F1A\u793E\u540D:Z("org")||"\uFF08\u672A\u8A18\u5165\uFF09",email:Z("mail"),\u5E0C\u671B\u30B5\u30FC\u30D3\u30B9:Z("kind"),\u5E0C\u671B\u6642\u671F:Z("when"),\u3054\u76F8\u8AC7\u5185\u5BB9:Z("msg")||"\uFF08\u672A\u8A18\u5165\uFF09"})}).then(Ee=>Ee.json()).then(Ee=>{Ee&&String(Ee.success)=="true"?(P.hidden=!0,gt.className="msg ok",gt.textContent="\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002\u3054\u76F8\u8AC7\u3042\u308A\u304C\u3068\u3046\u3054\u3056\u3044\u307E\u3059\u3002\u5185\u5BB9\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30E1\u30FC\u30EB\u3067\u3054\u9023\u7D61\u3057\u307E\u3059\u3002",Be.fx("clear")):de()}).catch(de)})}let nt=new X,_t=new X,Mt=new X,Et=new X,Nt=(P,Z)=>Math.abs(P-u.z+8)<Z,Jt=0,xt=0;addEventListener("pointermove",P=>{Jt=P.clientX/innerWidth-.5,xt=P.clientY/innerHeight-.5});let re=0,Wt=performance.now();function It(P){re+=P;let Z=re,gt=0,vt=0;if(B=="play"&&!st&&ct>.35&&(gt=(it.r||0)-(it.l||0)+mt.x,vt=(it.d||0)-(it.u||0)+mt.y-Tt,!gt&&!vt&&Math.abs(Pt)>.2)){let tt=Math.sign(Pt);vt=-tt*Mn(Math.abs(Pt)/3,.4,1.5);let pt=Zt(u.z-tt*2);gt=Mn((pt-u.x)*.6,-.8,.8),Pt-=tt*Math.min(Math.abs(Pt),Math.abs(vt)*8.6*P)}let Kt=Math.hypot(gt,vt);Kt>1&&Math.abs(Pt)<=.2&&(gt/=Kt,vt/=Kt);let Bt=8.6;u.vx=ei(u.vx||0,gt*Bt,1-Math.exp(-P*10)),u.vz=ei(u.vz||0,vt*Bt,1-Math.exp(-P*10));let de=u.x+u.vx*P,Ee=Mn(u.z+u.vz*P,-273.5,13),ze=ru(Ee)-.7;de=Mn(de,Zt(Ee)-ze,Zt(Ee)+ze),m.solids.forEach(tt=>{let pt=de-tt[0],Rt=Ee-tt[1],zt=Math.hypot(pt,Rt),$t=tt[2]+.7;zt<$t&&zt>.01&&tt[2]<3.2&&!tt[3]&&(de=tt[0]+pt/zt*$t,Ee=tt[1]+Rt/zt*$t)});{let tt=m.gacha.pos,pt=de-tt.x,Rt=Ee-tt.z,zt=6.3-Math.abs(pt),$t=5.4-Math.abs(Rt);zt>0&&$t>0&&(zt<$t?de+=Math.sign(pt)*zt:Ee+=Math.sign(Rt)*$t)}u.x=de,u.z=Ee;let Sn=Math.hypot(u.vx,u.vz)/Bt,an=Fe(u.z);if(u.vy-=26*P,u.y+=u.vy*P,u.y<an&&(u.y=u.y<an-.02&&u.vy<=0?ei(u.y,an,1-Math.exp(-P*24)):an,u.y>an-.03&&(u.y=an),u.vy=0),Sn>.08){let pt=Math.atan2(u.vx,u.vz)-u.a;pt=Math.atan2(Math.sin(pt),Math.cos(pt)),u.a+=pt*(1-Math.exp(-P*12))}T.position.set(u.x,u.y,u.z),T.rotation.y=u.a,u.walk+=P*Math.max(.4,Sn),sc(T,u.walk,Sn),u.y>an+.1?T.userData.ar.forEach((tt,pt)=>tt.rotation.z=(pt?1:-1)*1.2):T.userData.ar.forEach(tt=>tt.rotation.z=0),M(u.z),g.forEach((tt,pt)=>{let Rt=Math.abs(tt.z-u.z)<62;if(tt.r.visible=Rt,!Rt)return;let zt=Z*.5+tt.o,$t=Math.max(0,Math.sin(zt*1.3));tt.r.position.x=tt.hx+Math.sin(zt)*1.1,tt.r.position.z=tt.z+Math.cos(zt*.7)*.8;let le=Math.hypot(u.x-tt.r.position.x,u.z-tt.r.position.z);tt.r.rotation.y=le<6?Math.atan2(u.x-tt.r.position.x,u.z-tt.r.position.z):Math.sin(zt*.6)*1.4,sc(tt.r,Z+tt.o,le<6?0:.5),tt.d=le,le<6?tt.r.position.y=Fe(tt.z)+Math.abs(Math.sin(Z*6+pt))*.22:tt.r.position.y=Fe(tt.z)}),m.coins.forEach((tt,pt)=>{tt.visible&&(tt.rotation.y=Z*3+pt*.4,Math.abs(tt.position.z-u.z)<1.3&&Math.abs(tt.position.x-u.x)<1.4&&Math.abs(tt.position.y-u.y-.9)<1.7&&B=="play"&&(tt.visible=!1,et+=100,Ht(),Be.fx("coin"),lt(tt.position.x,tt.position.y,tt.position.z,5,.4)))}),m.cards.forEach((tt,pt)=>{!tt.on&&u.z<tt.z+1.6&&B=="play"&&u.z>tt.z-14&&(tt.on=!0,J++,et+=200,Ht(),Be.fx("card"),wt(`<small>No.${pt+1} ${Ds[pt][0]}</small>${Ds[pt][2]}`,"wd"),J==10&&setTimeout(()=>{wt("10\u306E\u3053\u3068\u3070\u3001\u305C\u3093\u3076\u96C6\u3081\u305F\uFF01","big"),Be.fx("get"),lt(u.x,u.y+2,u.z,80,1.2),et+=1e3,Ht()},900)),tt.t=ei(tt.t,tt.on?1:0,1-Math.exp(-P*5)),tt.g.rotation.y=tt.ry+tt.t*Math.PI*2*(tt.on,1)-(tt.t<.99&&tt.on,0),tt.g.position.y=2.55+Math.sin(Z*1.6+pt)*.1+Math.sin(tt.t*Math.PI)*.8}),m.anim.forEach(tt=>tt(Z,P,Nt)),D(P),Lt(P,Z),m.clouds.position.x=Math.sin(Z*.02)*7;let Ue=y,di=E.ch*(Ue?1.22:1),Vn=E.cd*(Ue?1.1:1),ni=Zt(u.z-9);if(Mt.set(ei(u.x,Zt(u.z),.45)+Jt*1.6+Math.sin(u.a)*0,u.y*.8+Fe(u.z-4)*.2+di-xt*1,u.z+Vn),Et.set(ei(u.x,ni,.45),u.y+E.cl,u.z-9),K&&K.id=="gacha"&&st=="gacha"&&(Mt.set(m.gacha.pos.x+(Ue?0:4),7.4,m.gacha.pos.z+(Ue?33:25)),Et.set(m.gacha.pos.x-(Ue?0:5.2),Ue?2:7,m.gacha.pos.z)),B=="title"){let tt=e0?0:Z*.1;Mt.set(Ue?20:36+Math.sin(tt)*5,Ue?30:24+Math.sin(tt*.8)*2.4,Ue?44:38+Math.cos(tt)*4),Et.set(Ue?-6:-35,Ue?8:3,Ue?-40:-46)}else ct<1&&(ct=Math.min(1,ct+P/1.9));let Fs=Ut?1:1-Math.exp(-P*(B=="title"?1.4:ct<1?2.2:4.2));nt.lerp(Mt,Fs),_t.lerp(Et,Fs),Ut=!1,o.position.copy(nt),Ft>0&&(Ft-=P,o.position.x+=Math.sin(Z*70)*Ft*.3),o.lookAt(_t),o.updateMatrixWorld(),h.color.copy(E.sc),h.intensity=E.si;let v=Math.round(u.x/2)*2,z=Math.round((u.z-13)/2)*2;h.target.position.set(v,u.y,z);let Q=E.sd.y<.3?b.copy(E.sd).setY(.32).normalize():E.sd;h.position.set(v+Q.x*70,u.y+Q.y*70,z+Q.z*70),c.color.copy(E.hc),c.groundColor.copy(E.gc),c.intensity=E.hi,m.shade.night.value=Math.max(E.night,E.sunset*.55),m.shade.time.value=Z,m.clouds.userData.mat.emissiveIntensity=.18*(1-E.night)+.02,l.intensity=p.intensity=E.night*95,d.intensity=E.night*16,l.position.set(Zt(u.z-10)-5,6,u.z-9),p.position.set(Zt(u.z-3)+5,6,u.z-4),d.position.set(u.x,u.y+3.4,u.z+1.5);let W=_.S,$=_.F;W.top.value.copy(E.top),W.mid.value.copy(E.mid),W.bot.value.copy(E.bot),W.sunDir.value.copy(E.sd),W.sunCol.value.copy(E.sc),W.hero.value.set(u.x,u.y+1,u.z),W.fogD.value=E.fog*(B=="title"?.42:1),B=="title"&&(W.bot.value.set("#D3EEF8"),W.mid.value.set("#A6DCF2"),W.top.value.set("#4FB2EE")),W.night.value=E.night,W.sunset.value=E.sunset,W.wet.value=E.wet,W.time.value=Z,k&&(V+=(G?1:-1)*P*(30+Math.abs(V)*1.8),G&&V>420&&(V=420,k=0),!G&&V<=0&&(V=0,k=0),!G&&V>150&&(V=150)),W.codeR.value=V,W.codeOn.value=V>0?1:0,$.codeOn.value=V>40?1:0,j=Math.max(0,j-P*1.8),$.flash.value=j*.7,$.time.value=Z,$.focus.value=B=="title"?46:o.position.distanceTo(b.set(u.x,u.y+1,u.z)),$.bloom.value=ei(.42,.95,E.night)+(V>40?.25:0),$.dofK.value=B=="title"?.55:V>40?.45:Ue?.7:1;let At=0;if($i.forEach((tt,pt)=>{u.z<=tt.z+3&&(At=pt)}),At!=se&&B=="play"){se=At;let tt=$i[At],pt=ie("#stg");pt.innerHTML=`<small>${tt.n}</small><b>${rn(tt.e)}</b><span>${tt.t}</span>`,pt.classList.remove("on"),pt.offsetWidth,pt.classList.add("on"),ie("#h-n").textContent=tt.n,Be.zone(At),tt.id=="contact"&&!Dt&&(Dt=!0,Be.fx("clear"),lt(u.x,u.y+3,u.z-6,150,1.6),setTimeout(()=>{st||oe("clear")},2600))}ie("#pg i").style.transform=`scaleX(${Mn((13-u.z)/286.5,0,1)})`,pn()}let ae=[];I.forEach(P=>P.z_=P.z);let Le=[...I].sort((P,Z)=>Z.z-P.z);function pn(){let P=innerWidth,Z=innerHeight,gt=null,vt=1e9;ae.length=0;let Kt=P<760?86:64;if(Le.forEach(Bt=>{let de=Math.hypot(Bt.x-u.x,Bt.z-u.z);if(de<Bt.r&&Bt.z<u.z+4){let Sn=de-(Bt.small?0:3);Sn<vt&&(vt=Sn,gt=Bt)}b.copy(Bt.v).project(o);let Ee=Bt.small?19:Bt.work?34:46,ze=B=="play"&&!st&&b.z<1&&u.z-Bt.z<Ee&&u.z-Bt.z>-3&&Math.abs(b.x)<.97&&b.y>-.9&&ct>.5;if(ze){Bt.w_||(Bt.w_=Bt.el.offsetWidth,Bt.h_=Bt.el.offsetHeight+14);let Sn=Mn(1.08-(u.z-Bt.z)/95,.7,1),an=Bt.w_*Sn/2,Ue=Bt.h_*Sn,di=Mn((b.x*.5+.5)*P,an+8,P-an-8),Vn=(-b.y*.5+.5)*Z-12;Vn-Ue<Kt||ae.some(ni=>Math.abs(ni[0]-di)<ni[2]+an+4&&Vn-Ue<ni[1]&&Vn>ni[1]-ni[3])?ze=!1:(ae.push([di,Vn,an,Ue]),Bt.sx=di,Bt.sy=Vn,Bt.el.style.transform=`translate(${di|0}px,${Vn|0}px) translate(-50%,-100%) scale(${Sn.toFixed(2)})`)}Bt.vis=ze,Bt.el._v!=ze&&(Bt.el._v=ze,Bt.el.classList.toggle("on",ze))}),gt!=K){K&&K.el.classList.remove("nr"),K=gt,K&&K.el.classList.add("nr");let Bt=ie("#act");Bt.classList.toggle("on",!!K),K&&(Bt.innerHTML=Zi?`<b>\u306F\u3044\u308B</b>${rn(K.l)}`:`<kbd>Enter</kbd>${rn(K.l)}`)}ie("#act").classList.toggle("on",!!K&&!st&&B=="play"),g.forEach(Bt=>{let de=Bt.r.visible&&Bt.d<9&&!st&&B=="play";de&&(b.set(Bt.r.position.x,Bt.r.position.y+2.5,Bt.r.position.z).project(o),Bt.el.style.transform=`translate(${(b.x*.5+.5)*P|0}px,${(-b.y*.5+.5)*Z|0}px) translate(-50%,-100%)`),Bt.el._v!=de&&(Bt.el._v=de,Bt.el.classList.toggle("on",de))})}ie("#act").addEventListener("click",()=>K&&oe(K.id));let Ji=0,Ci=0,Ki=0;function Ri(){requestAnimationFrame(Ri);let P=performance.now(),Z=Math.min(.05,(P-Wt)/1e3);if(Wt=P,!document.hidden&&(It(Z),_.render(a,o,f),!wo.has("shot")&&(Ji+=P-(Ri.p||P),Ri.p=P,Ci++,Ci==70))){let gt=Ji/70;Ci=Ji=0,gt>27&&Ki<3&&(Ki++,Ki==1?e.dof=!1:Ki==2?(U*=1.35,_.size(innerWidth,innerHeight,U)):(h.shadow.mapSize.set(1024,1024),h.shadow.map&&h.shadow.map.dispose(),h.shadow.map=null,t.shadowMap.type=ol))}}window.__w={P:u,step:It,render:()=>_.render(a,o,f),go(P,Z){u.z=P,u.x=Zt(P)+(Z||0),u.y=Fe(P),Ut=!0},start:x,open:oe,close:ne,setCode:ht,spin:O,code(P){V=P,k=0,G=P>0?1:0},title(){},info:()=>[t.info.render,m.count],cam:o,poi:I,skip(){ct=1}},It(.016),Ut=!0,It(.016),_.render(a,o,f),r(100),setTimeout(()=>{ie("#boot").classList.add("rdy");let P=decodeURIComponent(location.hash.slice(1));if(!wo.has("shot")&&P&&(Xt[P]||$i.some(Z=>Z.id==P))){let Z=$i.find(gt=>gt.id==(P.startsWith("w-")||P=="list"?"works":_r.some(vt=>vt.id==P)?"services":P));Z&&(u.z=Z.z,u.x=Zt(Z.z),u.y=Fe(Z.z),A()),x(!1,!0),Xt[P]&&setTimeout(()=>oe(P),500)}},250),wo.has("shot")||Ri()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
