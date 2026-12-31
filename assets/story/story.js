(()=>{var k0=Object.defineProperty;var z0=(s,t,e)=>t in s?k0(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Tt=(s,t,e)=>z0(s,typeof t!="symbol"?t+"":t,e);var dp=0,bu=1,pp=2;var ha=1,gp=2,so=3,Us=0,gn=1,Vn=2,rr=0,ro=1,Ai=2,Du=3,Tu=4,mp=5;var or=100,Cp=101,Ap=102,vp=103,xp=104,wp=200,_p=201,Mp=202,yp=203,Lu=204,Iu=205,Sp=206,Ep=207,bp=208,Dp=209,Tp=210,Lp=211,Ip=212,Rp=213,Pp=214,Tl=0,Ll=1,Il=2,Kr=3,Rl=4,Pl=5,Nl=6,Bl=7,Ru=0,Np=1,Bp=2,Hi=0,Pu=1,Nu=2,Bu=3,Uu=4,Fu=5,Qu=6,Ou=7;var ku=300,ar=301,oo=302,Cc=303,Ac=304,Ul=1e3,Oi=1001,Fl=1002,cn=1003,Up=1004;var ua=1005;var Nn=1006,vc=1007;var cs=1008;var oi=1009,zu=1010,Gu=1011,ao=1012,xc=1013,Ri=1014,Pi=1015,Ni=1016,wc=1017,_c=1018,lr=1020,Hu=35902,Ku=35899,Vu=1021,Ju=1022,Bi=1023,rs=1026,hs=1027,Yu=1028,Mc=1029,Fs=1030,yc=1031;var Sc=1033,fa=33776,da=33777,pa=33778,ga=33779,Ec=35840,bc=35841,Dc=35842,Tc=35843,Lc=36196,Ic=37492,Rc=37496,Pc=37488,Nc=37489,ma=37490,Bc=37491,Uc=37808,Fc=37809,Qc=37810,Oc=37811,kc=37812,zc=37813,Gc=37814,Hc=37815,Kc=37816,Vc=37817,Jc=37818,Yc=37819,Wc=37820,Xc=37821,qc=36492,jc=36494,Zc=36495,$c=36283,th=36284,Ca=36285,eh=36286;var Ko=2300,Ql=2301,bl=2302,xu=2303,wu=2400,_u=2401,Mu=2402;var Fp=3200;var Wu=0,Qp=1,us="",ii="srgb",Vo="srgb-linear",Jo="linear",we="srgb";var Dl=7680;var Op=519,kp=512,zp=513,Gp=514,Xu=515,Hp=516,Kp=517,qu=518,ju=519,Vp=35044;var Zu="300 es",mi=2e3,Yo=2001;function G0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function H0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Wo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Jp(){let s=Wo("canvas");return s.style.display="block",s}var Qd={},Vr=null;function $u(...s){let t="THREE."+s.shift();Vr?Vr("log",t,...s):console.log(t,...s)}function Yp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=Yp(s);let t="THREE."+s.shift();if(Vr)Vr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Yt(...s){s=Yp(s);let t="THREE."+s.shift();if(Vr)Vr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Oo(...s){let t=s.join(" ");t in Qd||(Qd[t]=!0,Ht(...s))}function Wp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xp={[Tl]:Tl,[Il]:Nl,[Rl]:Rl,[Kr]:Pl,[Ll]:Ll,[Nl]:Il,[Bl]:Bl,[Pl]:Kr},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=1234567,ko=Math.PI/180,Jr=180/Math.PI;function lo(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function tf(s,t){return(s%t+t)%t}function K0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function V0(s,t,e){return s!==t?(e-s)/(t-s):0}function zo(s,t,e){return(1-e)*s+e*t}function J0(s,t,e,n){return zo(s,t,1-Math.exp(-e*n))}function Y0(s,t=1){return t-Math.abs(tf(s,t*2)-t)}function W0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function X0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function q0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function j0(s,t){return s+Math.random()*(t-s)}function Z0(s){return s*(.5-Math.random())}function $0(s){s!==void 0&&(Od=s);let t=Od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tC(s){return s*ko}function eC(s){return s*Jr}function nC(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function iC(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ef(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function sC(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*u,a*c);break;case"YXY":s.set(l*u,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*u,a*h,a*c);break;default:Ht("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function nf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qp(s,t){if(t.constructor===Float32Array)return s;let e=nf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function jp(s,t){if(t.constructor===Float32Array)return s;let e=nf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Jn={DEG2RAD:ko,RAD2DEG:Jr,generateUUID:lo,clamp:ae,euclideanModulo:tf,mapLinear:K0,inverseLerp:V0,lerp:zo,damp:J0,pingpong:Y0,smoothstep:W0,smootherstep:X0,randInt:q0,randFloat:j0,randFloatSpread:Z0,seededRandom:$0,degToRad:tC,radToDeg:eC,isPowerOfTwo:nC,ceilPowerOfTwo:iC,floorPowerOfTwo:ef,setQuaternionFromProperEuler:sC,normalize:jp,denormalize:qp},cf=class cf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cf.prototype.isVector2=!0;var Gt=cf,Gi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[o+0],u=r[o+1],g=r[o+2],C=r[o+3];if(d!==C||l!==f||c!==u||h!==g){let p=l*f+c*u+h*g+d*C;p<0&&(f=-f,u=-u,g=-g,C=-C,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),M=Math.sin(x);m=Math.sin(m*x)/M,a=Math.sin(a*x)/M,l=l*m+f*a,c=c*m+u*a,h=h*m+g*a,d=d*m+C*a}else{l=l*m+f*a,c=c*m+u*a,h=h*m+g*a,d=d*m+C*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-a*u,t[e+2]=c*g+h*u+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),f=l(n/2),u=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hf=class hf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jh.copy(this).projectOnVector(t),this.sub(jh)}reflect(t){return this.sub(jh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hf.prototype.isVector3=!0;var O=hf,jh=new O,kd=new Gi,uf=class uf{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],C=i[0],p=i[3],m=i[6],x=i[1],M=i[4],v=i[7],E=i[2],y=i[5],A=i[8];return r[0]=o*C+a*x+l*E,r[3]=o*p+a*M+l*y,r[6]=o*m+a*v+l*A,r[1]=c*C+h*x+d*E,r[4]=c*p+h*M+d*y,r[7]=c*m+h*v+d*A,r[2]=f*C+u*x+g*E,r[5]=f*p+u*M+g*y,r[8]=f*m+u*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,g=e*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/g;return t[0]=d*C,t[1]=(i*c-h*n)*C,t[2]=(a*n-i*o)*C,t[3]=f*C,t[4]=(h*e-i*l)*C,t[5]=(i*r-a*e)*C,t[6]=u*C,t[7]=(n*l-c*e)*C,t[8]=(o*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zh.makeScale(t,e)),this}rotate(t){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zh.makeRotation(-t)),this}translate(t,e){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uf.prototype.isMatrix3=!0;var Wt=uf,Zh=new Wt,zd=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rC(){let s={enabled:!0,workingColorSpace:Vo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(i.r=Hr(i.r),i.g=Hr(i.g),i.b=Hr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===us?Jo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Vo]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:zd,fromXYZ:Gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:t,whitePoint:n,transfer:we,toXYZ:zd,fromXYZ:Gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),s}var fe=rC();function ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Lr,Ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=Wo("canvas")),Lr.width=t.width,Lr.height=t.height;let i=Lr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},oC=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oC++}),this.uuid=lo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push($h(i[o].image)):r.push($h(i[o]))}else r=$h(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function $h(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Ol.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var aC=0,tu=new O,Hn=class s extends zi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Oi,i=Oi,r=Nn,o=cs,a=Bi,l=oi,c=s.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aC++}),this.uuid=lo(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tu).x}get height(){return this.source.getSize(tu).y}get depth(){return this.source.getSize(tu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ul:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case Fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ul:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case Fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=ku;Hn.DEFAULT_ANISOTROPY=1;var ff=class ff{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],C=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-C)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+C)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(u+1)/2,E=(m+1)/2,y=(h+f)/4,A=(d+C)/4,w=(g+p)/4;return M>v&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=y/n,r=A/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=w/r),this.set(n,i,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(d-C)*(d-C)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-C)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ff.prototype.isVector4=!0;var Fe=ff,kl=class extends zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends Hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var mc=class mc{constructor(t,e,n,i,r,o,a,l,c,h,d,f,u,g,C,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,d,f,u,g,C,p)}set(t,e,n,i,r,o,a,l,c,h,d,f,u,g,C,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=g,m[11]=C,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,g=a*h,C=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-C*c,e[9]=-a*l,e[2]=C-f*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,C=c*d;e[0]=f+C*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=C+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,C=c*d;e[0]=f-C*a,e[4]=-o*d,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=C-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,g=a*h,C=a*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+C,e[1]=l*d,e[5]=C*c+f,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,g=a*l,C=a*c;e[0]=l*h,e[4]=C-f*d,e[8]=g*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-C*d}else if(t.order==="XZY"){let f=o*l,u=o*c,g=a*l,C=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+C,e[5]=o*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=a*h,e[10]=C*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lC,t,cC)}lookAt(t,e,n){let i=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ys.crossVectors(n,ei),ys.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ys.crossVectors(n,ei)),ys.normalize(),il.crossVectors(ei,ys),i[0]=ys.x,i[4]=il.x,i[8]=ei.x,i[1]=ys.y,i[5]=il.y,i[9]=ei.y,i[2]=ys.z,i[6]=il.z,i[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],C=n[6],p=n[10],m=n[14],x=n[3],M=n[7],v=n[11],E=n[15],y=i[0],A=i[4],w=i[8],L=i[12],D=i[1],P=i[5],N=i[9],V=i[13],I=i[2],z=i[6],X=i[10],Q=i[14],at=i[3],J=i[7],T=i[11],ot=i[15];return r[0]=o*y+a*D+l*I+c*at,r[4]=o*A+a*P+l*z+c*J,r[8]=o*w+a*N+l*X+c*T,r[12]=o*L+a*V+l*Q+c*ot,r[1]=h*y+d*D+f*I+u*at,r[5]=h*A+d*P+f*z+u*J,r[9]=h*w+d*N+f*X+u*T,r[13]=h*L+d*V+f*Q+u*ot,r[2]=g*y+C*D+p*I+m*at,r[6]=g*A+C*P+p*z+m*J,r[10]=g*w+C*N+p*X+m*T,r[14]=g*L+C*V+p*Q+m*ot,r[3]=x*y+M*D+v*I+E*at,r[7]=x*A+M*P+v*z+E*J,r[11]=x*w+M*N+v*X+E*T,r[15]=x*L+M*V+v*Q+E*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],C=t[7],p=t[11],m=t[15],x=l*u-c*f,M=a*u-c*d,v=a*f-l*d,E=o*u-c*h,y=o*f-l*h,A=o*d-a*h;return e*(C*x-p*M+m*v)-n*(g*x-p*E+m*y)+i*(g*M-C*E+m*A)-r*(g*v-C*y+p*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],C=t[13],p=t[14],m=t[15],x=e*a-n*o,M=e*l-i*o,v=e*c-r*o,E=n*l-i*a,y=n*c-r*a,A=i*c-r*l,w=h*C-d*g,L=h*p-f*g,D=h*m-u*g,P=d*p-f*C,N=d*m-u*C,V=f*m-u*p,I=x*V-M*N+v*P+E*D-y*L+A*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*V-l*N+c*P)*z,t[1]=(i*N-n*V-r*P)*z,t[2]=(C*A-p*y+m*E)*z,t[3]=(f*y-d*A-u*E)*z,t[4]=(l*D-o*V-c*L)*z,t[5]=(e*V-i*D+r*L)*z,t[6]=(p*v-g*A-m*M)*z,t[7]=(h*A-f*v+u*M)*z,t[8]=(o*N-a*D+c*w)*z,t[9]=(n*D-e*N-r*w)*z,t[10]=(g*y-C*v+m*x)*z,t[11]=(d*v-h*y-u*x)*z,t[12]=(a*L-o*P-l*w)*z,t[13]=(e*P-n*L+i*w)*z,t[14]=(C*M-g*E-p*x)*z,t[15]=(h*E-d*M+f*x)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,g=r*d,C=o*h,p=o*d,m=a*d,x=l*c,M=l*h,v=l*d,E=n.x,y=n.y,A=n.z;return i[0]=(1-(C+m))*E,i[1]=(u+v)*E,i[2]=(g-M)*E,i[3]=0,i[4]=(u-v)*y,i[5]=(1-(f+m))*y,i[6]=(p+x)*y,i[7]=0,i[8]=(g+M)*A,i[9]=(p-x)*A,i[10]=(1-(f+C))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(i[0],i[1],i[2]).length(),a=Ir.set(i[4],i[5],i[6]).length(),l=Ir.set(i[8],i[9],i[10]).length();r<0&&(o=-o),bi.copy(this);let c=1/o,h=1/a,d=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=d,bi.elements[9]*=d,bi.elements[10]*=d,e.setFromRotationMatrix(bi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),g,C;if(l)g=r/(o-r),C=o*r/(o-r);else if(a===mi)g=-(o+r)/(o-r),C=-2*o*r/(o-r);else if(a===Yo)g=-o/(o-r),C=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=C,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=mi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),g,C;if(l)g=1/(o-r),C=o/(o-r);else if(a===mi)g=-2/(o-r),C=-(o+r)/(o-r);else if(a===Yo)g=-1/(o-r),C=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=C,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};mc.prototype.isMatrix4=!0;var Pe=mc,Ir=new O,bi=new Pe,lC=new O(0,0,0),cC=new O(1,1,1),ys=new O,il=new O,ei=new O,Hd=new Pe,Kd=new Gi,Ls=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hC=0,Vd=new O,Rr=new Gi,$i=new Pe,sl=new O,No=new O,uC=new O,fC=new Gi,Jd=new O(1,0,0),Yd=new O(0,1,0),Wd=new O(0,0,1),Xd={type:"added"},dC={type:"removed"},Pr={type:"childadded",child:null},eu={type:"childremoved",child:null},Kn=class s extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hC++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Ls,n=new Gi,i=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Wt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(Jd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Vd.copy(t).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sl.copy(t):sl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(No,sl,this.up):$i.lookAt(sl,No,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Rr.setFromRotationMatrix($i),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xd),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dC),eu.child=t,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xd),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,uC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,fC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kn.DEFAULT_UP=new O(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},pC={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let C of t.hand.values()){let p=e.getJointPose(C,n),m=this._getHandJoint(c,C);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pC)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},rl={h:0,s:0,l:0};function nu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ii){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=tf(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=nu(o,r,t+1/3),this.g=nu(o,r,t),this.b=nu(o,r,t-1/3)}return fe.colorSpaceToWorking(this,i),this}setStyle(t,e=ii){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ii){let n=Zp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ii){return fe.workingToColorSpace(_n.copy(this),t),Math.round(ae(_n.r*255,0,255))*65536+Math.round(ae(_n.g*255,0,255))*256+Math.round(ae(_n.b*255,0,255))}getHexString(t=ii){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(_n.copy(this),e);let n=_n.r,i=_n.g,r=_n.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=ii){fe.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,i=_n.b;return t!==ii?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(rl);let n=zo(Ss.h,rl.h,e),i=zo(Ss.s,rl.s,e),r=zo(Ss.l,rl.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new le;le.NAMES=Zp;var jo=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new O,ts=new O,iu=new O,es=new O,Nr=new O,Br=new O,qd=new O,su=new O,ru=new O,ou=new O,au=new Fe,lu=new Fe,cu=new Fe,Ts=class s{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Di.subVectors(t,e),i.cross(Di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Di.subVectors(i,e),ts.subVectors(n,e),iu.subVectors(t,e);let o=Di.dot(Di),a=Di.dot(ts),l=Di.dot(iu),c=ts.dot(ts),h=ts.dot(iu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return au.setScalar(0),lu.setScalar(0),cu.setScalar(0),au.fromBufferAttribute(t,e),lu.fromBufferAttribute(t,n),cu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(au,r.x),o.addScaledVector(lu,r.y),o.addScaledVector(cu,r.z),o}static isFrontFacing(t,e,n,i){return Di.subVectors(n,e),ts.subVectors(t,e),Di.cross(ts).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Di.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Nr.subVectors(i,n),Br.subVectors(r,n),su.subVectors(t,n);let l=Nr.dot(su),c=Br.dot(su);if(l<=0&&c<=0)return e.copy(n);ru.subVectors(t,i);let h=Nr.dot(ru),d=Br.dot(ru);if(h>=0&&d<=h)return e.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Nr,o);ou.subVectors(t,r);let u=Nr.dot(ou),g=Br.dot(ou);if(g>=0&&u<=g)return e.copy(r);let C=u*c-l*g;if(C<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Br,a);let p=h*g-u*d;if(p<=0&&d-h>=0&&u-g>=0)return qd.subVectors(r,i),a=(d-h)/(d-h+(u-g)),e.copy(i).addScaledVector(qd,a);let m=1/(p+C+f);return o=C*m,a=f*m,e.copy(n).addScaledVector(Nr,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Is=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),al.subVectors(this.max,Bo),Ur.subVectors(t.a,Bo),Fr.subVectors(t.b,Bo),Qr.subVectors(t.c,Bo),Es.subVectors(Fr,Ur),bs.subVectors(Qr,Fr),tr.subVectors(Ur,Qr);let e=[0,-Es.z,Es.y,0,-bs.z,bs.y,0,-tr.z,tr.y,Es.z,0,-Es.x,bs.z,0,-bs.x,tr.z,0,-tr.x,-Es.y,Es.x,0,-bs.y,bs.x,0,-tr.y,tr.x,0];return!hu(e,Ur,Fr,Qr,al)||(e=[1,0,0,0,1,0,0,0,1],!hu(e,Ur,Fr,Qr,al))?!1:(ll.crossVectors(Es,bs),e=[ll.x,ll.y,ll.z],hu(e,Ur,Fr,Qr,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new O,new O,new O,new O,new O,new O,new O,new O],Ti=new O,ol=new Is,Ur=new O,Fr=new O,Qr=new O,Es=new O,bs=new O,tr=new O,Bo=new O,al=new O,ll=new O,er=new O;function hu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){er.fromArray(s,r);let a=i.x*Math.abs(er.x)+i.y*Math.abs(er.y)+i.z*Math.abs(er.z),l=t.dot(er),c=e.dot(er),h=n.dot(er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qe=new O,cl=new Gt,gC=0,ki=class extends zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gC++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vp,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=t!==void 0?nf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jp(t,this.array)}};var Zo=class extends ki{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $o=class extends ki{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends ki{constructor(t,e,n){super(new Float32Array(t),e,n)}},mC=new Is,Uo=new O,uu=new O,Rs=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mC.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);let e=Uo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Uo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(uu)),this.expandByPoint(Uo.copy(t.center).sub(uu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},CC=0,gi=new Pe,fu=new Kn,Or=new O,ni=new Is,Fo=new Is,ln=new O,hn=class s extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CC++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?$o:Zo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return fu.lookAt(t),fu.updateMatrix(),this.applyMatrix4(fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(ni.min,Fo.min),ni.expandByPoint(ln),ln.addVectors(ni.max,Fo.max),ni.expandByPoint(ln)):(ni.expandByPoint(Fo.min),ni.expandByPoint(Fo.max))}ni.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(t,c),ln.add(Or)),i=Math.max(i,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ki(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new O,l[L]=new O;let h=new O,d=new O,f=new O,u=new Gt,g=new Gt,C=new Gt,p=new O,m=new O;function x(L,D,P){c[L]=c[D]=c[P]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,D),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,L),g.fromBufferAttribute(r,D),C.fromBufferAttribute(r,P),d.sub(h),f.sub(h),g.sub(u),C.sub(u);let N=1/(g.x*C.y-C.x*g.y);isFinite(N)&&(p.copy(d).multiplyScalar(C.y).addScaledVector(f,-g.y).multiplyScalar(N),m.copy(f).multiplyScalar(g.x).addScaledVector(d,-C.x).multiplyScalar(N),a[L].add(p),a[D].add(p),a[P].add(p),l[L].add(m),l[D].add(m),l[P].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,D=M.length;L<D;++L){let P=M[L],N=P.start,V=P.count;for(let I=N,z=N+V;I<z;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new O,E=new O,y=new O,A=new O;function w(L){y.fromBufferAttribute(i,L),A.copy(y);let D=a[L];v.copy(D),v.sub(y.multiplyScalar(y.dot(D))).normalize(),E.crossVectors(A,D);let N=E.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,N)}for(let L=0,D=n.count;L<D;++L)c[L]&&w(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ki(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),C=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,C),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,C),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(C,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let C=0,p=l.length;C<p;C++){a.isInterleavedBufferAttribute?u=l[C]*a.data.stride+a.offset:u=l[C]*h;for(let m=0;m<h;m++)f[g++]=c[u++]}return new ki(f,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var du=new O,AC=new O,vC=new Wt,Li=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=du.subVectors(n,e).cross(AC.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(du),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vC.getNormalMatrix(t),i=this.coplanarPoint(du).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xC=0,os=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xC++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=ro,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lu,this.blendDst=Iu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new O,pu=new O,hl=new O,ul=new O,Xr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){pu.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),ul.copy(this.origin).sub(pu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hl),a=ul.dot(this.direction),l=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-o*o),d,f,u,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let C=1/h;d*=C,f*=C,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(pu).addScaledVector(hl,f),u}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),i=is.dot(is)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,g=e.x-o.x,C=e.y-o.y,p=e.z-o.z,m=n.x-o.x,x=n.y-o.y,M=n.z-o.z,v=Math.abs(l),E=Math.abs(c),y=Math.abs(h),A,w,L,D,P,N,V,I,z,X,Q,at;if(v>=E&&v>=y?(L=l,N=d,z=g,at=m,l>=0?(A=c,w=h,D=f,P=u,V=C,I=p,X=x,Q=M):(A=h,w=c,D=u,P=f,V=p,I=C,X=M,Q=x)):E>=y?(L=c,N=f,z=C,at=x,c>=0?(A=h,w=l,D=u,P=d,V=p,I=g,X=M,Q=m):(A=l,w=h,D=d,P=u,V=g,I=p,X=m,Q=M)):(L=h,N=u,z=p,at=M,h>=0?(A=l,w=c,D=d,P=f,V=g,I=C,X=m,Q=x):(A=c,w=l,D=f,P=d,V=C,I=g,X=x,Q=m)),L===0)return null;let J=A/L,T=w/L,ot=1/L,yt=D-J*N,zt=P-T*N,$=V-J*z,gt=I-T*z,xt=X-J*at,St=Q-T*at,Ct=xt*gt-St*$,Ut=yt*St-zt*xt,Ce=$*zt-gt*yt;if(i){if(Ct<0||Ut<0||Ce<0)return null}else if((Ct<0||Ut<0||Ce<0)&&(Ct>0||Ut>0||Ce>0))return null;let ht=Ct+Ut+Ce;if(ht===0)return null;let Vt=ot*(Ct*N+Ut*z+Ce*at);return(ht>0?Vt<0:Vt>0)?null:this.at(Vt/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new Pe,nr=new Xr,fl=new Rs,Zd=new O,dl=new O,pl=new O,gl=new O,gu=new O,ml=new O,$d=new O,Cl=new O,un=class extends Kn{constructor(t=new hn,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(gu.fromBufferAttribute(d,t),o?ml.addScaledVector(gu,h):ml.addScaledVector(gu.sub(e),h))}e.add(ml)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(fl.containsPoint(nr.origin)===!1&&(nr.intersectSphere(fl,Zd)===null||nr.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),nr.copy(t.ray).applyMatrix4(jd),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,C=f.length;g<C;g++){let p=f[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,E=M;v<E;v+=3){let y=a.getX(v),A=a.getX(v+1),w=a.getX(v+2);i=Al(this,m,t,n,c,h,d,y,A,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),C=Math.min(a.count,u.start+u.count);for(let p=g,m=C;p<m;p+=3){let x=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);i=Al(this,o,t,n,c,h,d,x,M,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,C=f.length;g<C;g++){let p=f[g],m=o[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,E=M;v<E;v+=3){let y=v,A=v+1,w=v+2;i=Al(this,m,t,n,c,h,d,y,A,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),C=Math.min(l.count,u.start+u.count);for(let p=g,m=C;p<m;p+=3){let x=p,M=p+1,v=p+2;i=Al(this,o,t,n,c,h,d,x,M,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function wC(s,t,e,n,i,r,o,a){let l;if(t.side===gn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Us,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:s}}function Al(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,dl),s.getVertexPosition(l,pl),s.getVertexPosition(c,gl);let h=wC(s,t,e,n,dl,pl,gl,$d);if(h){let d=new O;Ts.getBarycoord($d,dl,pl,gl,d),i&&(h.uv=Ts.getInterpolatedAttribute(i,a,l,c,d,new Gt)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,a,l,c,d,new Gt)),o&&(h.normal=Ts.getInterpolatedAttribute(o,a,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};Ts.getNormal(dl,pl,gl,f.normal),h.face=f,h.barycoord=d}return h}var Gl=class extends Hn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=cn,h=cn,d,f){super(null,o,a,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=new Rs,_C=new Gt(.5,.5),vl=new O,sr=class{constructor(t=new Li,e=new Li,n=new Li,i=new Li,r=new Li,o=new Li){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],C=r[9],p=r[10],m=r[11],x=r[12],M=r[13],v=r[14],E=r[15];if(i[0].setComponents(c-o,u-h,m-g,E-x).normalize(),i[1].setComponents(c+o,u+h,m+g,E+x).normalize(),i[2].setComponents(c+a,u+d,m+C,E+M).normalize(),i[3].setComponents(c-a,u-d,m-C,E-M).normalize(),n)i[4].setComponents(l,f,p,v).normalize(),i[5].setComponents(c-l,u-f,m-p,E-v).normalize();else if(i[4].setComponents(c-l,u-f,m-p,E-v).normalize(),e===mi)i[5].setComponents(c+l,u+f,m+p,E+v).normalize();else if(e===Yo)i[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=_C.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(vl.x=i.normal.x>0?t.max.x:t.min.x,vl.y=i.normal.y>0?t.max.y:t.min.y,vl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tp=new Pe,Hl=class s{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new sr),n[i].setFromProjectionMatrix(tp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new sr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var qr=class extends os{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Kl=new O,Vl=new O,ep=new Pe,Qo=new Xr,xl=new Rs,mu=new O,np=new O,Jl=class extends Kn{constructor(t=new hn,e=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Kl.fromBufferAttribute(e,i-1),Vl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Kl.distanceTo(Vl);t.setAttribute("lineDistance",new _e(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(i),xl.radius+=r,t.ray.intersectsSphere(xl)===!1)return;ep.copy(i).invert(),Qo.copy(t.ray).applyMatrix4(ep);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let C=u,p=g-1;C<p;C+=c){let m=h.getX(C),x=h.getX(C+1),M=wl(this,t,Qo,l,m,x,C);M&&e.push(M)}if(this.isLineLoop){let C=h.getX(g-1),p=h.getX(u),m=wl(this,t,Qo,l,C,p,g-1);m&&e.push(m)}}else{let u=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let C=u,p=g-1;C<p;C+=c){let m=wl(this,t,Qo,l,C,C+1,C);m&&e.push(m)}if(this.isLineLoop){let C=wl(this,t,Qo,l,g-1,u,g-1);C&&e.push(C)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wl(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Kl.fromBufferAttribute(a,i),Vl.fromBufferAttribute(a,r),e.distanceSqToSegment(Kl,Vl,mu,np)>n)return;mu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(mu);if(!(c<t.near||c>t.far))return{distance:c,point:np.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var ta=class extends Jl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Yl=class extends os{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ip=new Pe,yu=new Xr,_l=new Rs,Ml=new O,jr=class extends Kn{constructor(t=new hn,e=new Yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(i),_l.radius+=r,t.ray.intersectsSphere(_l)===!1)return;ip.copy(i).invert(),yu.copy(t.ray).applyMatrix4(ip);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=f,C=u;g<C;g++){let p=c.getX(g);Ml.fromBufferAttribute(d,p),sp(Ml,p,l,i,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let g=f,C=u;g<C;g++)Ml.fromBufferAttribute(d,g),sp(Ml,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sp(s,t,e,n,i,r,o){let a=yu.distanceSqToPoint(s);if(a<e){let l=new O;yu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ea=class extends Hn{constructor(t=[],e=ar,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ls=class extends Hn{constructor(t,e,n=Ri,i,r,o,a=cn,l=cn,c,h=rs,d=1){if(h!==rs&&h!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends ls{constructor(t,e=Ri,n=ar,i,r,o=cn,a=cn,l,c=rs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zr=class s extends hn{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2));function g(C,p,m,x,M,v,E,y,A,w,L){let D=v/A,P=E/w,N=v/2,V=E/2,I=y/2,z=A+1,X=w+1,Q=0,at=0,J=new O;for(let T=0;T<X;T++){let ot=T*P-V;for(let yt=0;yt<z;yt++){let zt=yt*D-N;J[C]=zt*x,J[p]=ot*M,J[m]=I,c.push(J.x,J.y,J.z),J[C]=0,J[p]=0,J[m]=y>0?1:-1,h.push(J.x,J.y,J.z),d.push(yt/A),d.push(1-T/w),Q+=1}}for(let T=0;T<w;T++)for(let ot=0;ot<A;ot++){let yt=f+ot+z*T,zt=f+ot+z*(T+1),$=f+(ot+1)+z*(T+1),gt=f+(ot+1)+z*T;l.push(yt,zt,gt),l.push(zt,$,gt),at+=6}a.addGroup(u,at,L),u+=at,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $r=class s extends hn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Gt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],r=[],o=[],a=new O,l=new Pe;for(let u=0;u<=t;u++){let g=u/t;i[u]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ae(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ae(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sa=class extends Ci{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Gt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wl=class extends sa{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var rp=new O,op=new O,Cu=new sf,Au=new sf,vu=new sf,to=class extends Ci{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(op.subVectors(i[0],i[1]).add(i[0]),c=op);let d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(rp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=rp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),C=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);C<1e-4&&(C=1),g<1e-4&&(g=C),p<1e-4&&(p=C),Cu.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,C,p),Au.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,C,p),vu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,C,p)}else this.curveType==="catmullrom"&&(Cu.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Au.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),vu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Cu.calc(l),Au.calc(l),vu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ap(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function MC(s,t){let e=1-s;return e*e*t}function yC(s,t){return 2*(1-s)*s*t}function SC(s,t){return s*s*t}function Go(s,t,e,n){return MC(s,t)+yC(s,e)+SC(s,n)}function EC(s,t){let e=1-s;return e*e*e*t}function bC(s,t){let e=1-s;return 3*e*e*s*t}function DC(s,t){return 3*(1-s)*s*s*t}function TC(s,t){return s*s*s*t}function Ho(s,t,e,n,i){return EC(s,t)+bC(s,e)+DC(s,n)+TC(s,i)}var Xl=class extends Ci{constructor(t=new Gt,e=new Gt,n=new Gt,i=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Gt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ho(t,i.x,r.x,o.x,a.x),Ho(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ql=class extends Ci{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ho(t,i.x,r.x,o.x,a.x),Ho(t,i.y,r.y,o.y,a.y),Ho(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jl=class extends Ci{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends Ci{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$l=class extends Ci{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,i.x,r.x,o.x),Go(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Ci{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,i.x,r.x,o.x),Go(t,i.y,r.y,o.y),Go(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tc=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(ap(a,l.x,c.x,h.x,d.x),ap(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Gt().fromArray(i))}return this}},LC=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:to,CubicBezierCurve:Xl,CubicBezierCurve3:ql,EllipseCurve:sa,LineCurve:jl,LineCurve3:Zl,QuadraticBezierCurve:$l,QuadraticBezierCurve3:ra,SplineCurve:tc});var oa=class s extends hn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,f=e/l,u=[],g=[],C=[],p=[];for(let m=0;m<h;m++){let x=m*f-o;for(let M=0;M<c;M++){let v=M*d-r;g.push(v,-x,0),C.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let M=x+c*m,v=x+c*(m+1),E=x+1+c*(m+1),y=x+1+c*m;u.push(M,v,y),u.push(v,E,y)}this.setIndex(u),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(C,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},eo=class s extends hn{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/i,u=new O,g=new Gt;for(let C=0;C<=i;C++){for(let p=0;p<=n;p++){let m=r+p/n*o;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let C=0;C<i;C++){let p=C*(n+1);for(let m=0;m<n;m++){let x=m+p,M=x,v=x+n+1,E=x+n+2,y=x+1;a.push(M,v,y),a.push(v,E,y)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var no=class s extends hn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new O,f=new O,u=[],g=[],C=[],p=[];for(let m=0;m<=n;m++){let x=[],M=m/n,v=o+M*a,E=t*Math.cos(v),y=Math.sqrt(t*t-E*E),A=0;m===0&&o===0?A=.5/e:m===n&&l===Math.PI&&(A=-.5/e);for(let w=0;w<=e;w++){let L=w/e,D=i+L*r;d.x=-y*Math.cos(D),d.y=E,d.z=y*Math.sin(D),g.push(d.x,d.y,d.z),f.copy(d).normalize(),C.push(f.x,f.y,f.z),p.push(L+A,1-M),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let M=h[m][x+1],v=h[m][x],E=h[m+1][x],y=h[m+1][x+1];(m!==0||o>0)&&u.push(M,v,y),(m!==n-1||l<Math.PI)&&u.push(v,E,y)}this.setIndex(u),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(C,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var aa=class s extends hn{constructor(t=new ra(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Gt,h=new O,d=[],f=[],u=[],g=[];C(),this.setIndex(g),this.setAttribute("position",new _e(d,3)),this.setAttribute("normal",new _e(f,3)),this.setAttribute("uv",new _e(u,2));function C(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),x(),m()}function p(M){h=t.getPointAt(M/e,h);let v=o.normals[M],E=o.binormals[M];for(let y=0;y<=i;y++){let A=y/i*Math.PI*2,w=Math.sin(A),L=-Math.cos(A);l.x=L*v.x+w*E.x,l.y=L*v.y+w*E.y,l.z=L*v.z+w*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let v=1;v<=i;v++){let E=(i+1)*(M-1)+(v-1),y=(i+1)*M+(v-1),A=(i+1)*M+v,w=(i+1)*(M-1)+v;g.push(E,y,w),g.push(y,A,w)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=i;v++)c.x=M/e,c.y=v/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new LC[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cr(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(lp(i))i.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(lp(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){let t={};for(let e=0;e<s.length;e++){let n=cr(s[e]);for(let i in n)t[i]=n[i]}return t}function lp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function IC(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var $p={clone:cr,merge:yn},RC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RC,this.fragmentShader=PC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=IC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(i.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ec=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nc=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function yl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ps=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=t,a=2*e-n;break;case Mu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,l=2*n-e;break;case Mu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),C=g*g,p=C*g,m=-f*p+2*f*C-f*g,x=(1+f)*p+(-1.5-2*f)*C+(-.5+f)*g+1,M=(-1-u)*p+(1.5+u)*C+.5*g,v=u*p-u*C;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+x*o[c+E]+M*o[l+E]+v*o[d+E];return r}},rc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},oc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends Ps{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(i-e),C=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*C+o[l+p]*g;return r}let f=a*2,u=t-1;for(let g=0;g!==a;++g){let C=o[c+g],p=o[l+g],m=u*f+g*2,x=d[m],M=d[m+1],v=t*f+g*2,E=h[v],y=h[v+1],A=BC(n,e,x,E,i);r[g]=tg(A,C,M,y,p)}return r}};function tg(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function NC(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function BC(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=tg(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=NC(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ri=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),yl(t.settings)&&(n.settings={inTangents:kr(t.settings.inTangents,Array),outTangents:kr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;yl(this.settings)&&(cp(this.settings.inTangents,t),cp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;yl(this.settings)&&(hp(this.settings.inTangents,t),hp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&H0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===bl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let C=e[d+g];if(C!==e[f+g]||C!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,yl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function cp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function hp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Ql;var Ns=class extends ri{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ko;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};lc.prototype.ValueTypeName="color";var cc=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};cc.prototype.ValueTypeName="number";var hc=class extends Ps{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},la=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends ri{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Ko;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends ri{constructor(t,e,n,i){super(t,e,n,i)}};uc.prototype.ValueTypeName="vector";var fc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},eg=new fc,dc=class{constructor(t){this.manager=t!==void 0?t:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sl=new O,El=new Gi,Qi=new O,ca=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sl,El,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,El,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Sl,El,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,El,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new O,up=new Gt,fp=new Gt,Pn=class extends ca{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,up,fp),e.subVectors(fp,up)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ko*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pc=class extends ca{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zr=-90,Gr=1,io=class extends Kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pn(zr,Gr,t,e);i.layers=this.layers,this.add(i);let r=new Pn(zr,Gr,t,e);r.layers=this.layers,this.add(r);let o=new Pn(zr,Gr,t,e);o.layers=this.layers,this.add(o);let a=new Pn(zr,Gr,t,e);a.layers=this.layers,this.add(a);let l=new Pn(zr,Gr,t,e);l.layers=this.layers,this.add(l);let c=new Pn(zr,Gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gc=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var of="\\[\\]\\.:\\/",UC=new RegExp("["+of+"]","g"),af="[^"+of+"]",FC="[^"+of.replace("\\.","")+"]",QC=/((?:WC+[\/:])*)/.source.replace("WC",af),OC=/(WCOD+)?/.source.replace("WCOD",FC),kC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),zC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),GC=new RegExp("^"+QC+OC+kC+zC+"$"),HC=["material","materials","bones","map"],Su=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(UC,"")}static parseTrackName(t){let e=GC.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);HC.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Su;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);var df=class df{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};df.prototype.isMatrix2=!0;var Eu=df;function lf(s,t,e,n){let i=KC(n);switch(e){case Vu:return s*t;case Yu:return s*t/i.components*i.byteLength;case Mc:return s*t/i.components*i.byteLength;case Fs:return s*t*2/i.components*i.byteLength;case yc:return s*t*2/i.components*i.byteLength;case Ju:return s*t*3/i.components*i.byteLength;case Bi:return s*t*4/i.components*i.byteLength;case Sc:return s*t*4/i.components*i.byteLength;case fa:case da:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case pa:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:case Tc:return Math.max(s,16)*Math.max(t,8)/4;case Ec:case Dc:return Math.max(s,8)*Math.max(t,8)/2;case Lc:case Ic:case Pc:case Nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Rc:case ma:case Bc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case qc:case jc:case Zc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case $c:case th:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ca:case eh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function KC(s){switch(s){case oi:case zu:return{byteLength:1,components:1};case ao:case Gu:case Ni:return{byteLength:2,components:1};case wc:case _c:return{byteLength:2,components:4};case Ri:case xc:case Pi:return{byteLength:4,components:1};case Hu:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mg(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function JC(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],C=d[u];C.start<=g.start+g.count+1?g.count=Math.max(g.count,C.start+C.count-g.start):(++f,d[f]=C)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let C=d[u];s.bufferSubData(c,C.start*h.BYTES_PER_ELEMENT,h,C.start,C.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var YC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WC=`#ifdef USE_ALPHAHASH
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
#endif`,XC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$C=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,tA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eA=`#ifdef USE_BATCHING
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
#endif`,nA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oA=`#ifdef USE_IRIDESCENCE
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
#endif`,aA=`#ifdef USE_BUMPMAP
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
#endif`,lA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mA=`#define PI 3.141592653589793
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
} // validated`,CA=`vec3 transformedNormal = objectNormal;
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
#endif`,AA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_A="gl_FragColor = linearToOutputTexel( gl_FragColor );",MA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yA=`#ifdef USE_ENVMAP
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
#endif`,SA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,EA=`#ifdef USE_ENVMAP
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
#endif`,bA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DA=`#ifdef USE_ENVMAP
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
#endif`,TA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,LA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,IA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,RA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,NA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,QA=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,OA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,HA=`PhysicalMaterial material;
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
#endif`,KA=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,VA=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,JA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,YA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,WA=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,XA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$A=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ov=`#if defined( USE_MORPHCOLORS )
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
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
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
#endif`,mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,Uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yv=`uniform sampler2D t2D;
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`#include <common>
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
}`,$v=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,Cx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,vx=`#define TOON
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
}`,xx=`uniform float size;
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
}`,wx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,Mx=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:YC,alphahash_pars_fragment:WC,alphamap_fragment:XC,alphamap_pars_fragment:qC,alphatest_fragment:jC,alphatest_pars_fragment:ZC,aomap_fragment:$C,aomap_pars_fragment:tA,batching_pars_vertex:eA,batching_vertex:nA,begin_vertex:iA,beginnormal_vertex:sA,bsdfs:rA,iridescence_fragment:oA,bumpmap_pars_fragment:aA,clipping_planes_fragment:lA,clipping_planes_pars_fragment:cA,clipping_planes_pars_vertex:hA,clipping_planes_vertex:uA,color_fragment:fA,color_pars_fragment:dA,color_pars_vertex:pA,color_vertex:gA,common:mA,defaultnormal_vertex:CA,displacementmap_pars_vertex:AA,displacementmap_vertex:vA,emissivemap_fragment:xA,emissivemap_pars_fragment:wA,colorspace_fragment:_A,colorspace_pars_fragment:MA,envmap_fragment:yA,envmap_common_pars_fragment:SA,envmap_pars_fragment:EA,envmap_pars_vertex:bA,envmap_physical_pars_fragment:QA,envmap_vertex:DA,fog_vertex:TA,fog_pars_vertex:LA,fog_fragment:IA,fog_pars_fragment:RA,gradientmap_pars_fragment:PA,lightmap_pars_fragment:NA,lights_lambert_fragment:BA,lights_lambert_pars_fragment:UA,lights_pars_begin:FA,lights_toon_fragment:OA,lights_toon_pars_fragment:kA,lights_phong_fragment:zA,lights_phong_pars_fragment:GA,lights_physical_fragment:HA,lights_physical_pars_fragment:KA,lights_fragment_begin:VA,lights_fragment_maps:JA,lights_fragment_end:YA,lightprobes_pars_fragment:WA,logdepthbuf_fragment:XA,logdepthbuf_pars_fragment:qA,logdepthbuf_pars_vertex:jA,logdepthbuf_vertex:ZA,map_fragment:$A,map_pars_fragment:tv,map_particle_fragment:ev,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:ov,morphnormal_vertex:av,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:fv,normal_pars_vertex:dv,normal_vertex:pv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:mv,clearcoat_normal_fragment_maps:Cv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:vv,opaque_fragment:xv,packing:wv,premultiplied_alpha_fragment:_v,project_vertex:Mv,dithering_fragment:yv,dithering_pars_fragment:Sv,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:bv,shadowmap_pars_fragment:Dv,shadowmap_pars_vertex:Tv,shadowmap_vertex:Lv,shadowmask_pars_fragment:Iv,skinbase_vertex:Rv,skinning_pars_vertex:Pv,skinning_vertex:Nv,skinnormal_vertex:Bv,specularmap_fragment:Uv,specularmap_pars_fragment:Fv,tonemapping_fragment:Qv,tonemapping_pars_fragment:Ov,transmission_fragment:kv,transmission_pars_fragment:zv,uv_pars_fragment:Gv,uv_pars_vertex:Hv,uv_vertex:Kv,worldpos_vertex:Vv,background_vert:Jv,background_frag:Yv,backgroundCube_vert:Wv,backgroundCube_frag:Xv,cube_vert:qv,cube_frag:jv,depth_vert:Zv,depth_frag:$v,distance_vert:tx,distance_frag:ex,equirect_vert:nx,equirect_frag:ix,linedashed_vert:sx,linedashed_frag:rx,meshbasic_vert:ox,meshbasic_frag:ax,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:hx,meshmatcap_frag:ux,meshnormal_vert:fx,meshnormal_frag:dx,meshphong_vert:px,meshphong_frag:gx,meshphysical_vert:mx,meshphysical_frag:Cx,meshtoon_vert:Ax,meshtoon_frag:vx,points_vert:xx,points_frag:wx,shadow_vert:_x,shadow_frag:Mx,sprite_vert:yx,sprite_frag:Sx},Et={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Vi={basic:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:yn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:yn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:yn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new le(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:yn([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:yn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:yn([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:yn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:yn([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:yn([Et.common,Et.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:yn([Et.lights,Et.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Vi.physical={uniforms:yn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var nh={r:0,b:0,g:0},Ex=new Pe,yg=new Wt;yg.set(-1,0,0,0,1,0,0,0,1);function bx(s,t,e,n,i,r){let o=new le(0),a=i===!0?0:1,l,c,h=null,d=0,f=null;function u(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let v=x.backgroundBlurriness>0;M=t.get(M,v)}return M}function g(x){let M=!1,v=u(x);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function C(x,M){let v=u(M);v&&v.isCubeTexture?(c===void 0&&(c=new un(new Zr(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:cr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yg),c.material.toneMapped=fe.getTransfer(v.colorSpace)!==we,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new un(new oa(2,2),new Mn({name:"BackgroundMaterial",uniforms:cr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(nh,rf(s)),e.buffers.color.setClear(nh.r,nh.g,nh.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:C,dispose:m}}function Dx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(P,N,V,I,z){let X=!1,Q=d(P,I,V,N);r!==Q&&(r=Q,c(r.object)),X=u(P,I,V,z),X&&g(P,I,V,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(P,N,V,I),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function d(P,N,V,I){let z=I.wireframe===!0,X=n[N.id];X===void 0&&(X={},n[N.id]=X);let Q=P.isInstancedMesh===!0?P.id:0,at=X[Q];at===void 0&&(at={},X[Q]=at);let J=at[V.id];J===void 0&&(J={},at[V.id]=J);let T=J[z];return T===void 0&&(T=f(l()),J[z]=T),T}function f(P){let N=[],V=[],I=[];for(let z=0;z<e;z++)N[z]=0,V[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:I,object:P,attributes:{},index:null}}function u(P,N,V,I){let z=r.attributes,X=N.attributes,Q=0,at=V.getAttributes();for(let J in at)if(at[J].location>=0){let ot=z[J],yt=X[J];if(yt===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(yt=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(yt=P.instanceColor)),ot===void 0||ot.attribute!==yt||yt&&ot.data!==yt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==I}function g(P,N,V,I){let z={},X=N.attributes,Q=0,at=V.getAttributes();for(let J in at)if(at[J].location>=0){let ot=X[J];ot===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor));let yt={};yt.attribute=ot,ot&&ot.data&&(yt.data=ot.data),z[J]=yt,Q++}r.attributes=z,r.attributesNum=Q,r.index=I}function C(){let P=r.newAttributes;for(let N=0,V=P.length;N<V;N++)P[N]=0}function p(P){m(P,0)}function m(P,N){let V=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;V[P]=1,I[P]===0&&(s.enableVertexAttribArray(P),I[P]=1),z[P]!==N&&(s.vertexAttribDivisor(P,N),z[P]=N)}function x(){let P=r.newAttributes,N=r.enabledAttributes;for(let V=0,I=N.length;V<I;V++)N[V]!==P[V]&&(s.disableVertexAttribArray(V),N[V]=0)}function M(P,N,V,I,z,X,Q){Q===!0?s.vertexAttribIPointer(P,N,V,z,X):s.vertexAttribPointer(P,N,V,I,z,X)}function v(P,N,V,I){C();let z=I.attributes,X=V.getAttributes(),Q=N.defaultAttributeValues;for(let at in X){let J=X[at];if(J.location>=0){let T=z[at];if(T===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(T=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(T=P.instanceColor)),T!==void 0){let ot=T.normalized,yt=T.itemSize,zt=t.get(T);if(zt===void 0)continue;let $=zt.buffer,gt=zt.type,xt=zt.bytesPerElement,St=gt===s.INT||gt===s.UNSIGNED_INT||T.gpuType===xc;if(T.isInterleavedBufferAttribute){let Ct=T.data,Ut=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Ce=T.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let ht=0;ht<J.locationSize;ht++)m(J.location+ht,Ct.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let ht=0;ht<J.locationSize;ht++)p(J.location+ht);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ht=0;ht<J.locationSize;ht++)M(J.location+ht,yt/J.locationSize,gt,ot,Ut*xt,(Ce+yt/J.locationSize*ht)*xt,St)}else{if(T.isInstancedBufferAttribute){for(let Ct=0;Ct<J.locationSize;Ct++)m(J.location+Ct,T.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let Ct=0;Ct<J.locationSize;Ct++)p(J.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Ct=0;Ct<J.locationSize;Ct++)M(J.location+Ct,yt/J.locationSize,gt,ot,yt*xt,yt/J.locationSize*Ct*xt,St)}}else if(Q!==void 0){let ot=Q[at];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(J.location,ot);break;case 3:s.vertexAttrib3fv(J.location,ot);break;case 4:s.vertexAttrib4fv(J.location,ot);break;default:s.vertexAttrib1fv(J.location,ot)}}}}x()}function E(){L();for(let P in n){let N=n[P];for(let V in N){let I=N[V];for(let z in I){let X=I[z];for(let Q in X)h(X[Q].object),delete X[Q];delete I[z]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let V in N){let I=N[V];for(let z in I){let X=I[z];for(let Q in X)h(X[Q].object),delete X[Q];delete I[z]}}delete n[P.id]}function A(P){for(let N in n){let V=n[N];for(let I in V){let z=V[I];if(z[P.id]===void 0)continue;let X=z[P.id];for(let Q in X)h(X[Q].object),delete X[Q];delete z[P.id]}}}function w(P){for(let N in n){let V=n[N],I=P.isInstancedMesh===!0?P.id:0,z=V[I];if(z!==void 0){for(let X in z){let Q=z[X];for(let at in Q)h(Q[at].object),delete Q[at];delete z[X]}delete V[I],Object.keys(V).length===0&&delete n[N]}}}function L(){D(),o=!0,r!==i&&(r=i,c(r.object))}function D(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:A,initAttributes:C,enableAttribute:p,disableUnusedAttributes:x}}function Tx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Bi&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let w=A===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==oi&&A!==Pi&&!w&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:C,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:y}}function Ix(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Li,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,C=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,M=x*4,v=m.clippingState||null;l.value=v,v=h(g,f,M,u);for(let E=0;E!==M;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let C=d!==null?d.length:0,p=null;if(C!==0){if(p=l.value,g!==!0||p===null){let m=u+C*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=u;M!==C;++M,v+=4)o.copy(d[M]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,p}}var xa=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ea(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zr(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:rr});r.uniforms.tEquirect.value=e;let o=new un(i,r),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=Nn),new io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ng=256,Rx=3,Px=20,Sg=256,Eg=16,Nx=3,Bx=new O,Ux=new le,sh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new io(1,10,null),this._boxMesh=new un(new Zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Bx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,C=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,C===null&&(t.background=l.getClearColor(Ux));let p=new io(n,i,h);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=C,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ng,ef(t))}_fromTexture(t,e){t.mapping===ar||t.mapping===oo?this._setSize(t.image.length===0?ng:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ig(t,!1,!1),n=Math.log2(t)-Rx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ig(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ar||t.mapping===oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fx(),this._integrationMaterial=Qx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Eg);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Nx)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Sg*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ox());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function ig(s,t,e){return new xa(s,{minFilter:cs,generateMipmaps:t,type:Ni,colorSpace:Vo,depthBuffer:e})}function wa(s,t,e){return new Mn({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:gn,blending:rr,depthTest:!1,depthWrite:!1})}function Fx(){return wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`)}function Qx(){return wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eg}},`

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
	`)}function Ox(){return wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Px}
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
	`)}function sg(){return wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rg(){return wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Cc||u===Ac)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let C=new xa(g.height);return C.fromEquirectangularTexture(s,f),t.set(f,C),f.addEventListener("dispose",c),a(C.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===Cc||u===Ac,C=u===ar||u===oo;if(g||C){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new sh(s)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let x=f.image;return g&&x&&x.height>0||C&&x&&l(x)?(n===null&&(n=new sh(s)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,u){return u===Cc?f.mapping=ar:u===Ac&&(f.mapping=oo),f}function l(f){let u=0,g=6;for(let C=0;C<g;C++)f[C]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function zx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Oo("WebGLRenderer: "+n+" extension not supported."),i}}}function Gx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let C=r.get(g);C&&(t.remove(C),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,C){return i[C.id]!==void 0||(C.addEventListener("dispose",a),i[C.id]=new WeakRef(C),o.register(C,C.id,C),e.memory.geometries++),C}function h(g){let C=g.attributes;for(let p in C)t.update(C[p],s.ARRAY_BUFFER)}function d(g){let C=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=C!==null?C.array.length:p.array.length/3-1,M=p.count>=65535?$o:Zo,v=new M(Math.ceil(x/3)*6,1),E=v.array;if(C!==null){let A=C.array;m=C.version;for(let w=0,L=0;w<x;w+=3){let D=A[w+0],P=A[w+1],N=A[w+2];E[L++]=D,E[L++]=P,E[L++]=P,E[L++]=N,E[L++]=N,E[L++]=D}}else{m=p.version;for(let A=0,w=0;A<x;A+=3){let L=A+0,D=A+1,P=A+2;E[w++]=L,E[w++]=D,E[w++]=D,E[w++]=P,E[w++]=P,E[w++]=L}}v.version=m;let y=r.get(g);y&&t.remove(y),r.set(g,v)}function f(g){let C=r.get(g);if(C){let p=g.index;p!==null&&C.version<p.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in i){let C=i[g].deref();C!==void 0&&l(C)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Hx(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let C=0;for(let p=0;p<u;p++)C+=f[p];e.update(C,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Vx(s,t,e){let n=new WeakMap,i=new Fe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let L=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,C=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),C===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let y=new Float32Array(v*E*4*d),A=new Xo(y,v,E,d);A.type=Pi,A.needsUpdate=!0;let w=M*4;for(let D=0;D<d;D++){let P=p[D],N=m[D],V=x[D],I=v*E*4*D;for(let z=0;z<P.count;z++){let X=z*w;u===!0&&(i.fromBufferAttribute(P,z),y[I+X+0]=i.x,y[I+X+1]=i.y,y[I+X+2]=i.z,y[I+X+3]=0),g===!0&&(i.fromBufferAttribute(N,z),y[I+X+4]=i.x,y[I+X+5]=i.y,y[I+X+6]=i.z,y[I+X+7]=0),C===!0&&(i.fromBufferAttribute(V,z),y[I+X+8]=i.x,y[I+X+9]=i.y,y[I+X+10]=i.z,y[I+X+11]=V.itemSize===4?i.w:1)}}f={count:d,texture:A,size:new Gt(v,E)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let C=0;C<c.length;C++)u+=c[C];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Jx(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Yx={[Pu]:"LINEAR_TONE_MAPPING",[Nu]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[Uu]:"ACES_FILMIC_TONE_MAPPING",[Qu]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Fu]:"CUSTOM_TONE_MAPPING"};function Wx(s,t,e,n,i,r){let o=new si(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new hn;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let d=new ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new un(h,d),u=new pc(-1,1,1,-1,0,1),g=null,C=null,p=!1,m,x=null,M=[],v=!1;this.setSize=function(E,y){o.setSize(E,y),a!==null&&a.setSize(E,y),l!==null&&l.setSize(E,y);for(let A=0;A<M.length;A++){let w=M[A];w.setSize&&w.setSize(E,y)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let y=o.width,A=o.height;M.length>0&&a===null&&(a=new si(y,A,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new si(y,A,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let w=i===!0&&M.some(L=>L.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new ls(y,A),r===!0&&(c.format=hs,c.type=lr)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let L=0;L<M.length;L++){let D=M[L];D.setSize&&D.setSize(y,A),w&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,y){if(p||E.toneMapping===Hi&&M.length===0)return!1;if(x=y,y!==null){let A=y.width,w=y.height;(o.width!==A||o.height!==w)&&this.setSize(A,w)}return v===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=Hi,!0},this.hasRenderPass=function(){return v},this.end=function(E,y){E.toneMapping=m,p=!0;let A=o,w=a;for(let L=0;L<M.length;L++){let D=M[L];D.enabled!==!1&&(D.render(E,w,A,y),D.needsSwap!==!1&&(A=w,w=w===a?l:a))}if(g!==E.outputColorSpace||C!==E.toneMapping){g=E.outputColorSpace,C=E.toneMapping,d.defines={},fe.getTransfer(g)===we&&(d.defines.SRGB_TRANSFER="");let L=Yx[C];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(x),E.render(f,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var bg=new Hn,Dg=new ls(1,1),Tg=new na(1),Lg=new Xo,Ig=new zl,Rg=new ea,og=[],ag=[],lg=new Float32Array(16),cg=new Float32Array(9),hg=new Float32Array(4);function ho(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=og[i];if(r===void 0&&(r=new Float32Array(i),og[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function nn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function sn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function oh(s,t){let e=ag[t];e===void 0&&(e=new Int32Array(t),ag[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Xx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2fv(this.addr,t),sn(e,t)}}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;s.uniform3fv(this.addr,t),sn(e,t)}}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4fv(this.addr,t),sn(e,t)}}function $x(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;hg.set(n),s.uniformMatrix2fv(this.addr,!1,hg),sn(e,n)}}function tw(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;cg.set(n),s.uniformMatrix3fv(this.addr,!1,cg),sn(e,n)}}function ew(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;lg.set(n),s.uniformMatrix4fv(this.addr,!1,lg),sn(e,n)}}function nw(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function iw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2iv(this.addr,t),sn(e,t)}}function sw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3iv(this.addr,t),sn(e,t)}}function rw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4iv(this.addr,t),sn(e,t)}}function ow(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function aw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;s.uniform2uiv(this.addr,t),sn(e,t)}}function lw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;s.uniform3uiv(this.addr,t),sn(e,t)}}function cw(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;s.uniform4uiv(this.addr,t),sn(e,t)}}function ah(s){return s.version===0&&(s.compareFunction=ju,s.needsUpdate=!0),s}function hw(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ah(Dg):r=bg,e.setTexture2D(t||r,i)}function uw(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ig,i)}function fw(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ah(Tg):r=Rg,e.setTextureCube(t||r,i)}function dw(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Lg,i)}function pw(s){switch(s){case 5126:return Xx;case 35664:return qx;case 35665:return jx;case 35666:return Zx;case 35674:return $x;case 35675:return tw;case 35676:return ew;case 5124:case 35670:return nw;case 35667:case 35671:return iw;case 35668:case 35672:return sw;case 35669:case 35673:return rw;case 5125:return ow;case 36294:return aw;case 36295:return lw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return dw}}function gw(s,t){s.uniform1fv(this.addr,t)}function mw(s,t){let e=ho(t,this.size,2);s.uniform2fv(this.addr,e)}function Cw(s,t){let e=ho(t,this.size,3);s.uniform3fv(this.addr,e)}function Aw(s,t){let e=ho(t,this.size,4);s.uniform4fv(this.addr,e)}function vw(s,t){let e=ho(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xw(s,t){let e=ho(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ww(s,t){let e=ho(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _w(s,t){s.uniform1iv(this.addr,t)}function Mw(s,t){s.uniform2iv(this.addr,t)}function yw(s,t){s.uniform3iv(this.addr,t)}function Sw(s,t){s.uniform4iv(this.addr,t)}function Ew(s,t){s.uniform1uiv(this.addr,t)}function bw(s,t){s.uniform2uiv(this.addr,t)}function Dw(s,t){s.uniform3uiv(this.addr,t)}function Tw(s,t){s.uniform4uiv(this.addr,t)}function Lw(s,t,e){let n=this.cache,i=t.length,r=oh(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ah(Dg):o=bg;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Iw(s,t,e){let n=this.cache,i=t.length,r=oh(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ig,r[o])}function Rw(s,t,e){let n=this.cache,i=t.length,r=oh(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ah(Tg):o=Rg;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function Pw(s,t,e){let n=this.cache,i=t.length,r=oh(e,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Lg,r[o])}function Nw(s){switch(s){case 5126:return gw;case 35664:return mw;case 35665:return Cw;case 35666:return Aw;case 35674:return vw;case 35675:return xw;case 35676:return ww;case 5124:case 35670:return _w;case 35667:case 35671:return Mw;case 35668:case 35672:return yw;case 35669:case 35673:return Sw;case 5125:return Ew;case 36294:return bw;case 36295:return Dw;case 36296:return Tw;case 35678:case 36198:case 36298:case 36306:case 35682:return Lw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return Rw;case 36289:case 36303:case 36311:case 36292:return Pw}}var mf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pw(e.type)}},Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nw(e.type)}},Af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},pf=/(\w+)(\])?(\[|\.)?/g;function ug(s,t){s.seq.push(t),s.map[t.id]=t}function Bw(s,t,e){let n=s.name,i=n.length;for(pf.lastIndex=0;;){let r=pf.exec(n),o=pf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ug(e,c===void 0?new mf(a,s,t):new Cf(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Af(a),ug(e,d)),e=d}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Bw(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function fg(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Uw=37297,Fw=0;function Qw(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var dg=new Wt;function Ow(s){fe._getMatrix(dg,fe.workingColorSpace,s);let t=`mat3( ${dg.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case Jo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function pg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qw(s.getShaderSource(t),a)}else return r}function kw(s,t){let e=Ow(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zw={[Pu]:"Linear",[Nu]:"Reinhard",[Bu]:"Cineon",[Uu]:"ACESFilmic",[Qu]:"AgX",[Ou]:"Neutral",[Fu]:"Custom"};function Gw(s,t){let e=zw[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ih=new O;function Hw(){fe.getLuminanceCoefficients(ih);let s=ih.x.toFixed(4),t=ih.y.toFixed(4),e=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Vw(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jw(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function va(s){return s!==""}function gg(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mg(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function vf(s){return s.replace(Yw,Ww)}function Ww(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vf(e)}var Xw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cg(s){return s.replace(Xw,qw)}function qw(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ag(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var jw={[ha]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function Zw(s){return jw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $w={[oo]:"ENVMAP_MODE_REFRACTION"};function t_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$w[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e_={[Ru]:"ENVMAP_BLENDING_MULTIPLY",[Np]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function n_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":e_[s.combine]||"ENVMAP_BLENDING_NONE"}function i_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=t_(e),d=n_(e),f=Kw(e),u=Vw(r),g=i.createProgram(),C,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(va).join(`
`),C.length>0&&(C+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(va).join(`
`),p.length>0&&(p+=`
`)):(C=[Ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),p=[Ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Gw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,kw("linearToOutputTexel",e.outputColorSpace),Hw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),o=vf(o),o=gg(o,e),o=mg(o,e),a=vf(a),a=gg(a,e),a=mg(a,e),o=Cg(o),a=Cg(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,C=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,p=["#define varying in",e.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+C+o,M=m+p+a,v=fg(i,i.VERTEX_SHADER,x),E=fg(i,i.FRAGMENT_SHADER,M);i.attachShader(g,v),i.attachShader(g,E),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function y(D){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(v)||"",V=i.getShaderInfoLog(E)||"",I=P.trim(),z=N.trim(),X=V.trim(),Q=!0,at=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,v,E);else{let J=pg(i,v,"vertex"),T=pg(i,E,"fragment");Yt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+J+`
`+T)}else I!==""?Ht("WebGLProgram: Program Info Log:",I):(z===""||X==="")&&(at=!1);at&&(D.diagnostics={runnable:Q,programLog:I,vertexShader:{log:z,prefix:C},fragmentShader:{log:X,prefix:p}})}i.deleteShader(v),i.deleteShader(E),A=new co(i,g),w=Jw(i,g)}let A;this.getUniforms=function(){return A===void 0&&y(this),A};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(g,Uw)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fw++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var s_=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wf(t),e.set(t,n)),n}},wf=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};function r_(s){return s===Fs||s===ma||s===Ca}function o_(s,t,e,n,i,r){let o=new qo,a=new xf,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,w,L,D,P,N){let V=D.fog,I=P.geometry,z=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?D.environment:null,X=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,Q=t.get(A.envMap||z,X),at=f[A.type],J=n.precision;A.precision!==null&&(J=n.getMaxPrecision(A.precision),J!==A.precision&&Ht("WebGLProgram.getParameters:",A.precision,"not supported, using",J,"instead."));let T=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ot=T!==void 0?T.length:0,yt=0;I.morphAttributes.position!==void 0&&(yt=1),I.morphAttributes.normal!==void 0&&(yt=2),I.morphAttributes.color!==void 0&&(yt=3);let zt,$,gt,xt;if(at){let et=Vi[at];zt=et.vertexShader,$=et.fragmentShader}else{zt=A.vertexShader,$=A.fragmentShader;let et=a.getVertexShaderStage(A),wt=a.getFragmentShaderStage(A);a.update(A,et,wt),gt=et.id,xt=wt.id}let St=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Ut=P.isInstancedMesh===!0,Ce=P.isBatchedMesh===!0,ht=!!A.map,Vt=!!A.matcap,Lt=!!Q,Rt=Lt&&Q.isPMREMTexture===!0,$t=!!A.aoMap,se=!!A.lightMap,j=!!A.bumpMap&&A.wireframe===!1,Kt=!!A.normalMap,Pt=!!A.displacementMap,ye=!!A.emissiveMap,re=!!A.metalnessMap,ve=!!A.roughnessMap,Ne=A.anisotropy>0,F=A.clearcoat>0,ce=A.diffuseRoughness>0,te=A.dispersion>0,It=A.retroreflectivity>0,mt=A.iridescence>0,ee=A.sheen>0,bt=A.transmission>0,kt=Ne&&!!A.anisotropyMap,b=F&&!!A.clearcoatMap,_=F&&!!A.clearcoatNormalMap,k=F&&!!A.clearcoatRoughnessMap,ut=ce&&!!A.diffuseRoughnessMap,ct=mt&&!!A.iridescenceMap,dt=mt&&!!A.iridescenceThicknessMap,At=ee&&!!A.sheenColorMap,H=ee&&!!A.sheenRoughnessMap,rt=!!A.specularMap,pt=!!A.specularColorMap,R=!!A.specularIntensityMap,st=bt&&!!A.transmissionMap,tt=bt&&!!A.thicknessMap,U=!!A.gradientMap,K=!!A.alphaMap,it=A.alphaTest>0,nt=!!A.alphaHash,lt=!!A.extensions,Y=Hi;A.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(Y=s.toneMapping);let W=Rt?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,ft={shaderID:at,shaderType:A.type,shaderName:A.name,vertexShader:zt,fragmentShader:$,defines:A.defines,customVertexShaderID:gt,customFragmentShaderID:xt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:J,batching:Ce,batchingColor:Ce&&P._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&P.instanceColor!==null,instancingMorph:Ut&&P.morphTexture!==null,outputColorSpace:St===null?s.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:ht,matcap:Vt,envMap:Lt,envMapMode:Lt&&Q.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?W.length-1:null,envMapSize:Rt?W[0].width:null,aoMap:$t,lightMap:se,bumpMap:j,normalMap:Kt,displacementMap:Pt,emissiveMap:ye,normalMapObjectSpace:Kt&&A.normalMapType===Qp,normalMapTangentSpace:Kt&&A.normalMapType===Wu,packedNormalMap:Kt&&A.normalMapType===Wu&&r_(A.normalMap.format),metalnessMap:re,roughnessMap:ve,anisotropy:Ne,anisotropyMap:kt,clearcoat:F,clearcoatMap:b,clearcoatNormalMap:_,clearcoatRoughnessMap:k,diffuseRoughness:ce,diffuseRoughnessMap:ut,dispersion:te,retroreflection:It,iridescence:mt,iridescenceMap:ct,iridescenceThicknessMap:dt,sheen:ee,sheenColorMap:At,sheenRoughnessMap:H,specularMap:rt,specularColorMap:pt,specularIntensityMap:R,transmission:bt,transmissionMap:st,thicknessMap:tt,gradientMap:U,opaque:A.transparent===!1&&A.blending===ro&&A.alphaToCoverage===!1,alphaMap:K,alphaTest:it,alphaHash:nt,combine:A.combine,mapUv:ht&&u(A.map.channel),aoMapUv:$t&&u(A.aoMap.channel),lightMapUv:se&&u(A.lightMap.channel),bumpMapUv:j&&u(A.bumpMap.channel),normalMapUv:Kt&&u(A.normalMap.channel),displacementMapUv:Pt&&u(A.displacementMap.channel),emissiveMapUv:ye&&u(A.emissiveMap.channel),metalnessMapUv:re&&u(A.metalnessMap.channel),roughnessMapUv:ve&&u(A.roughnessMap.channel),anisotropyMapUv:kt&&u(A.anisotropyMap.channel),clearcoatMapUv:b&&u(A.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&u(A.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&u(A.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&u(A.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(A.sheenColorMap.channel),sheenRoughnessMapUv:H&&u(A.sheenRoughnessMap.channel),specularMapUv:rt&&u(A.specularMap.channel),specularColorMapUv:pt&&u(A.specularColorMap.channel),specularIntensityMapUv:R&&u(A.specularIntensityMap.channel),transmissionMapUv:st&&u(A.transmissionMap.channel),thicknessMapUv:tt&&u(A.thicknessMap.channel),alphaMapUv:K&&u(A.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Kt||Ne),vertexNormals:!!I.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(ht||K),fog:!!V,useFog:A.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||I.attributes.normal===void 0&&Kt===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ct,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:yt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(et=>et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:Y,decodeVideoTexture:ht&&A.map.isVideoTexture===!0&&fe.getTransfer(A.map.colorSpace)===we,decodeVideoTextureEmissive:ye&&A.emissiveMap.isVideoTexture===!0&&fe.getTransfer(A.emissiveMap.colorSpace)===we,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Vn,flipSided:A.side===gn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:lt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&A.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function C(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)w.push(L),w.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(p(w,A),m(w,A),w.push(s.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function p(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapPMREM),A.push(w.envMapMaxLod),A.push(w.envMapSize),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.diffuseRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.numSunLights),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numSunLightShadows),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.numLightProbeGrids),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function m(A,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function x(A){let w=f[A.type],L;if(w){let D=Vi[w];L=$p.clone(D.uniforms)}else L=A.uniforms;return L}function M(A,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new i_(s,w,A,i),c.push(L),h.set(w,L)),L}function v(A){if(--A.usedTimes===0){let w=c.indexOf(A);c[w]=c[c.length-1],c.pop(),h.delete(A.cacheKey),A.destroy()}}function E(A){a.remove(A)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:C,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:y}}function a_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function l_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function vg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xg(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,g,C,p,m){let x=s[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:g,materialVariant:o(f),groupOrder:C,renderOrder:f.renderOrder,z:p,group:m},s[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=g,x.materialVariant=o(f),x.groupOrder=C,x.renderOrder=f.renderOrder,x.z=p,x.group=m),t++,x}function l(f,u,g,C,p,m,x){x.reversedDepth===!0&&(p=-p);let M=a(f,u,g,C,p,m);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):e.push(M)}function c(f,u,g,C,p,m){let x=a(f,u,g,C,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?i.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||l_),n.length>1&&n.sort(u||vg),i.length>1&&i.sort(u||vg)}function d(){for(let f=t,u=s.length;f<u;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function c_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new xg,s.set(n,[o])):i>=r.length?(o=new xg,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function h_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new le};break;case"SpotLight":e={position:new O,direction:new O,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function u_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var f_=0;function d_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function p_(s){let t=new h_,e=u_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,r=new Pe,o=new Pe;function a(c){let h=0,d=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let u=0,g=0,C=0,p=0,m=0,x=0,M=0,v=0,E=0,y=0,A=0,w=0,L=0,D=0;c.sort(d_);for(let N=0,V=c.length;N<V;N++){let I=c[N],z=I.color,X=I.intensity,Q=I.distance,at=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Fs?at=I.shadow.map.texture:at=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*X,d+=z.g*X,f+=z.b*X;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],X);D++}else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let T=I.shadow,ot=e.get(I);ot.shadowIntensity=T.intensity,ot.shadowBias=T.bias,ot.shadowNormalBias=T.normalBias,ot.shadowRadius=T.radius,ot.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),n.sunShadow[g]=ot,n.sunShadowMap[g]=at;let yt=T.getViewportCount();for(let zt=0;zt<yt;zt++)n.sunShadowMatrix[C+zt]=T.getMatrix(zt),n.sunShadowCascade[C+zt]=T._cascadeData[zt];C+=yt,g++}n.sun[u]=J,u++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let T=I.shadow,ot=e.get(I);ot.shadowIntensity=T.intensity,ot.shadowBias=T.bias,ot.shadowNormalBias=T.normalBias,ot.shadowRadius=T.radius,ot.shadowMapSize=T.mapSize,n.directionalShadow[p]=ot,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=J,p++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(z).multiplyScalar(X),J.distance=Q,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[x]=J;let T=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,T.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[x]=T.matrix,I.castShadow){let ot=e.get(I);ot.shadowIntensity=T.intensity,ot.shadowBias=T.bias,ot.shadowNormalBias=T.normalBias,ot.shadowRadius=T.radius,ot.shadowMapSize=T.mapSize,n.spotShadow[x]=ot,n.spotShadowMap[x]=at,A++}x++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(z).multiplyScalar(X),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=J,M++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let T=I.shadow,ot=e.get(I);ot.shadowIntensity=T.intensity,ot.shadowBias=T.bias,ot.shadowNormalBias=T.normalBias,ot.shadowRadius=T.radius,ot.shadowMapSize=T.mapSize,ot.shadowCameraNear=T.camera.near,ot.shadowCameraFar=T.camera.far,n.pointShadow[m]=ot,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=J,m++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(X),J.groundColor.copy(I.groundColor).multiplyScalar(X),n.hemi[v]=J,v++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.sunLength!==u||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==M||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==y||P.numSpotShadows!==A||P.numSpotMaps!==w||P.numLightProbes!==D)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=D,P.sunLength=u,P.directionalLength=p,P.pointLength=m,P.spotLength=x,P.rectAreaLength=M,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=y,P.numSpotShadows=A,P.numSpotMaps=w,P.numLightProbes=D,n.version=f_++)}function l(c,h){let d=0,f=0,u=0,g=0,C=0,p=0,m=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let v=c[x];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),f++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let E=n.rectArea[C];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),C++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function wg(s){let t=new p_(s),e=[],n=[],i=[];function r(d){h.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new wg(s),t.set(i,[a])):r>=o.length?(a=new wg(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,A_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],v_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],_g=new Pe,Aa=new O,gf=new O;function x_(s,t,e){let n=new sr,i=new Gt,r=new Gt,o=new Fe,a=new nc,l=new ic,c={},h=e.maxTextureSize,d={[Us]:gn,[gn]:Us,[Vn]:Vn},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:m_,fragmentShader:C_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new un(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let m=this.type;this.render=function(y,A,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===gp&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let L=s.getRenderTarget(),D=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(rr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=m!==this.type;V&&A.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=y.length;I<z;I++){let X=y[I],Q=X.shadow;if(Q===void 0){Ht("WebGLShadowMap:",X,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let at=Q.getFrameExtents();i.multiply(at),r.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,Q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,Q.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=J,Q.map===null||V===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===so){if(X.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new si(i.x,i.y,{format:Fs,type:Ni,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),Q.map.texture.name=X.name+".shadowMap",Q.map.depthTexture=new ls(i.x,i.y,Pi),Q.map.depthTexture.name=X.name+".shadowMapDepth",Q.map.depthTexture.format=rs,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=cn,Q.map.depthTexture.magFilter=cn}else X.isPointLight?(Q.map=new xa(i.x),Q.map.depthTexture=new na(i.x,Ri)):(Q.map=new si(i.x,i.y),Q.map.depthTexture=new ls(i.x,i.y,Ri)),Q.map.depthTexture.name=X.name+".shadowMap",Q.map.depthTexture.format=rs,this.type===ha?(Q.map.depthTexture.compareFunction=J?qu:Xu,Q.map.depthTexture.minFilter=Nn,Q.map.depthTexture.magFilter=Nn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=cn,Q.map.depthTexture.magFilter=cn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==i.x||Q.map.height!==i.y)&&Q.map.setSize(i.x,i.y);let T=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();X.isPointLight!==!0&&Q.updateMatrices(X,w);let ot=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:w.layers;for(let yt=0;yt<T;yt++){let zt=Q.getCamera(yt);if(X.isPointLight){let $=Q.camera,gt=Q.matrix,xt=X.distance||$.far;xt!==$.far&&($.far=xt,$.updateProjectionMatrix()),Aa.setFromMatrixPosition(X.matrixWorld),$.position.copy(Aa),gf.copy($.position),gf.add(A_[yt]),$.up.copy(v_[yt]),$.lookAt(gf),$.updateMatrixWorld(),gt.makeTranslation(-Aa.x,-Aa.y,-Aa.z),_g.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(_g,$.coordinateSystem,$.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)s.setRenderTarget(Q.map,yt),s.clear();else{yt===0&&(s.setRenderTarget(Q.map),s.clear());let $=Q.getViewport(yt);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o)}n=Q.getFrustum(yt),v(A,w,zt,X,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===so&&x(Q,w),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(L,D,P)};function x(y,A){let w=t.update(C);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new si(i.x,i.y,{format:Fs,type:Ni}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(A,null,w,f,C,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(A,null,w,u,C,null)}function M(y,A,w,L){let D=null,P=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)D=P;else if(D=w.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=D.uuid,V=A.uuid,I=c[N];I===void 0&&(I={},c[N]=I);let z=I[V];z===void 0&&(z=D.clone(),I[V]=z,A.addEventListener("dispose",E)),D=z}if(D.visible=A.visible,D.wireframe=A.wireframe,L===so?D.side=A.shadowSide!==null?A.shadowSide:A.side:D.side=A.shadowSide!==null?A.shadowSide:d[A.side],D.alphaMap=A.alphaMap,D.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,D.map=A.map,D.clipShadows=A.clipShadows,D.clippingPlanes=A.clippingPlanes,D.clipIntersection=A.clipIntersection,D.displacementMap=A.displacementMap,D.displacementScale=A.displacementScale,D.displacementBias=A.displacementBias,D.wireframeLinewidth=A.wireframeLinewidth,D.linewidth=A.linewidth,w.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let N=s.properties.get(D);N.light=w}return D}function v(y,A,w,L,D,P){if(y.visible===!1)return;if(y.layers.test(D)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===so)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let I=t.update(y),z=y.material;if(Array.isArray(z)){let X=I.groups;for(let Q=0,at=X.length;Q<at;Q++){let J=X[Q],T=z[J.materialIndex];if(T&&T.visible){let ot=M(y,T,L,P);y.onBeforeShadow(s,y,A,w,I,ot,J),s.renderBufferDirect(w,null,I,ot,y,J),y.onAfterShadow(s,y,A,w,I,ot,J)}}}else if(z.visible){let X=M(y,z,L,P);y.onBeforeShadow(s,y,A,w,I,X,null),s.renderBufferDirect(w,null,I,X,y,null),y.onAfterShadow(s,y,A,w,I,X,null)}}let V=y.children;for(let I=0,z=V.length;I<z;I++)v(V[I],A,w,L,D,P)}function E(y){y.target.removeEventListener("dispose",E);for(let w in c){let L=c[w],D=y.target.uuid;D in L&&(L[D].dispose(),delete L[D])}}}function w_(s,t){function e(){let R=!1,st=new Fe,tt=null,U=new Fe(0,0,0,0);return{setMask:function(K){tt!==K&&!R&&(s.colorMask(K,K,K,K),tt=K)},setLocked:function(K){R=K},setClear:function(K,it,nt,lt,Y){Y===!0&&(K*=lt,it*=lt,nt*=lt),st.set(K,it,nt,lt),U.equals(st)===!1&&(s.clearColor(K,it,nt,lt),U.copy(st))},reset:function(){R=!1,tt=null,U.set(-1,0,0,0)}}}function n(){let R=!1,st=!1,tt=null,U=null,K=null;return{setReversed:function(it){if(st!==it){let nt=t.get("EXT_clip_control");it?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),st=it;let lt=K;K=null,this.setClear(lt)}},getReversed:function(){return st},setTest:function(it){it?Ct(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(it){tt!==it&&!R&&(s.depthMask(it),tt=it)},setFunc:function(it){if(st&&(it=Xp[it]),U!==it){switch(it){case Tl:s.depthFunc(s.NEVER);break;case Ll:s.depthFunc(s.ALWAYS);break;case Il:s.depthFunc(s.LESS);break;case Kr:s.depthFunc(s.LEQUAL);break;case Rl:s.depthFunc(s.EQUAL);break;case Pl:s.depthFunc(s.GEQUAL);break;case Nl:s.depthFunc(s.GREATER);break;case Bl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}U=it}},setLocked:function(it){R=it},setClear:function(it){K!==it&&(K=it,st&&(it=1-it),s.clearDepth(it))},reset:function(){R=!1,tt=null,U=null,K=null,st=!1}}}function i(){let R=!1,st=null,tt=null,U=null,K=null,it=null,nt=null,lt=null,Y=null;return{setTest:function(W){R||(W?Ct(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(W){st!==W&&!R&&(s.stencilMask(W),st=W)},setFunc:function(W,ft,et){(tt!==W||U!==ft||K!==et)&&(s.stencilFunc(W,ft,et),tt=W,U=ft,K=et)},setOp:function(W,ft,et){(it!==W||nt!==ft||lt!==et)&&(s.stencilOp(W,ft,et),it=W,nt=ft,lt=et)},setLocked:function(W){R=W},setClear:function(W){Y!==W&&(s.clearStencil(W),Y=W)},reset:function(){R=!1,st=null,tt=null,U=null,K=null,it=null,nt=null,lt=null,Y=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],C=null,p=!1,m=null,x=null,M=null,v=null,E=null,y=null,A=null,w=new le(0,0,0),L=0,D=!1,P=null,N=null,V=null,I=null,z=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,at=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(J)[1]),Q=at>=1):J.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Q=at>=2);let T=null,ot={},yt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),$=new Fe().fromArray(yt),gt=new Fe().fromArray(zt);function xt(R,st,tt,U){let K=new Uint8Array(4),it=s.createTexture();s.bindTexture(R,it),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<tt;nt++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,U,0,s.RGBA,s.UNSIGNED_BYTE,K):s.texImage2D(st+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,K);return it}let St={};St[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),St[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),St[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ct(s.DEPTH_TEST),o.setFunc(Kr),j(!1),Kt(bu),Ct(s.CULL_FACE),$t(rr);function Ct(R){h[R]!==!0&&(s.enable(R),h[R]=!0)}function Ut(R){h[R]!==!1&&(s.disable(R),h[R]=!1)}function Ce(R,st){return f[R]!==st?(s.bindFramebuffer(R,st),f[R]=st,R===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=st),R===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=st),!0):!1}function ht(R,st){let tt=g,U=!1;if(R){tt=u.get(st),tt===void 0&&(tt=[],u.set(st,tt));let K=R.textures;if(tt.length!==K.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let it=0,nt=K.length;it<nt;it++)tt[it]=s.COLOR_ATTACHMENT0+it;tt.length=K.length,U=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,U=!0);U&&s.drawBuffers(tt)}function Vt(R){return C!==R?(s.useProgram(R),C=R,!0):!1}let Lt={[or]:s.FUNC_ADD,[Cp]:s.FUNC_SUBTRACT,[Ap]:s.FUNC_REVERSE_SUBTRACT};Lt[vp]=s.MIN,Lt[xp]=s.MAX;let Rt={[wp]:s.ZERO,[_p]:s.ONE,[Mp]:s.SRC_COLOR,[Lu]:s.SRC_ALPHA,[Tp]:s.SRC_ALPHA_SATURATE,[bp]:s.DST_COLOR,[Sp]:s.DST_ALPHA,[yp]:s.ONE_MINUS_SRC_COLOR,[Iu]:s.ONE_MINUS_SRC_ALPHA,[Dp]:s.ONE_MINUS_DST_COLOR,[Ep]:s.ONE_MINUS_DST_ALPHA,[Lp]:s.CONSTANT_COLOR,[Ip]:s.ONE_MINUS_CONSTANT_COLOR,[Rp]:s.CONSTANT_ALPHA,[Pp]:s.ONE_MINUS_CONSTANT_ALPHA};function $t(R,st,tt,U,K,it,nt,lt,Y,W){if(R===rr){p===!0&&(Ut(s.BLEND),p=!1);return}if(p===!1&&(Ct(s.BLEND),p=!0),R!==mp){if(R!==m||W!==D){if((x!==or||E!==or)&&(s.blendEquation(s.FUNC_ADD),x=or,E=or),W)switch(R){case ro:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ai:s.blendFunc(s.ONE,s.ONE);break;case Du:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Yt("WebGLState: Invalid blending: ",R);break}else switch(R){case ro:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ai:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Du:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",R);break}M=null,v=null,y=null,A=null,w.set(0,0,0),L=0,m=R,D=W}return}K=K||st,it=it||tt,nt=nt||U,(st!==x||K!==E)&&(s.blendEquationSeparate(Lt[st],Lt[K]),x=st,E=K),(tt!==M||U!==v||it!==y||nt!==A)&&(s.blendFuncSeparate(Rt[tt],Rt[U],Rt[it],Rt[nt]),M=tt,v=U,y=it,A=nt),(lt.equals(w)===!1||Y!==L)&&(s.blendColor(lt.r,lt.g,lt.b,Y),w.copy(lt),L=Y),m=R,D=!1}function se(R,st){R.side===Vn?Ut(s.CULL_FACE):Ct(s.CULL_FACE);let tt=R.side===gn;st&&(tt=!tt),j(tt),R.blending===ro&&R.transparent===!1?$t(rr):$t(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let U=R.stencilWrite;a.setTest(U),U&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ye(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Ct(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(R){P!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),P=R)}function Kt(R){R!==dp?(Ct(s.CULL_FACE),R!==N&&(R===bu?s.cullFace(s.BACK):R===pp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),N=R}function Pt(R){R!==V&&(Q&&s.lineWidth(R),V=R)}function ye(R,st,tt){R?(Ct(s.POLYGON_OFFSET_FILL),(I!==st||z!==tt)&&(I=st,z=tt,o.getReversed()&&(st=-st,tt=-tt),s.polygonOffset(st,tt))):Ut(s.POLYGON_OFFSET_FILL)}function re(R){R?Ct(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function ve(R){R===void 0&&(R=s.TEXTURE0+X-1),T!==R&&(s.activeTexture(R),T=R)}function Ne(R,st,tt){tt===void 0&&(T===null?tt=s.TEXTURE0+X-1:tt=T);let U=ot[tt];U===void 0&&(U={type:void 0,texture:void 0},ot[tt]=U),(U.type!==R||U.texture!==st)&&(T!==tt&&(s.activeTexture(tt),T=tt),s.bindTexture(R,st||St[R]),U.type=R,U.texture=st)}function F(){let R=ot[T];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ce(){try{s.compressedTexImage2D(...arguments)}catch(R){Yt("WebGLState:",R)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(R){Yt("WebGLState:",R)}}function It(){try{s.texSubImage2D(...arguments)}catch(R){Yt("WebGLState:",R)}}function mt(){try{s.texSubImage3D(...arguments)}catch(R){Yt("WebGLState:",R)}}function ee(){try{s.compressedTexSubImage2D(...arguments)}catch(R){Yt("WebGLState:",R)}}function bt(){try{s.compressedTexSubImage3D(...arguments)}catch(R){Yt("WebGLState:",R)}}function kt(){try{s.texStorage2D(...arguments)}catch(R){Yt("WebGLState:",R)}}function b(){try{s.texStorage3D(...arguments)}catch(R){Yt("WebGLState:",R)}}function _(){try{s.texImage2D(...arguments)}catch(R){Yt("WebGLState:",R)}}function k(){try{s.texImage3D(...arguments)}catch(R){Yt("WebGLState:",R)}}function ut(R){return d[R]!==void 0?d[R]:s.getParameter(R)}function ct(R,st){d[R]!==st&&(s.pixelStorei(R,st),d[R]=st)}function dt(R){$.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function At(R){gt.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),gt.copy(R))}function H(R,st){let tt=c.get(st);tt===void 0&&(tt=new WeakMap,c.set(st,tt));let U=tt.get(R);U===void 0&&(U=s.getUniformBlockIndex(st,R.name),s.uniformBlockBinding(st,U,U),tt.set(R,U))}function rt(R,st,tt){let K=c.get(st).get(R);l[K]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,K,tt),l[K]=tt)}function pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},T=null,ot={},f={},l={},u=new WeakMap,g=[],C=null,p=!1,m=null,x=null,M=null,v=null,E=null,y=null,A=null,w=new le(0,0,0),L=0,D=!1,P=null,N=null,V=null,I=null,z=null,$.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ct,disable:Ut,bindFramebuffer:Ce,drawBuffers:ht,useProgram:Vt,setBlending:$t,setMaterial:se,setFlipSided:j,setCullFace:Kt,setLineWidth:Pt,setPolygonOffset:ye,setScissorTest:re,activeTexture:ve,bindTexture:Ne,unbindTexture:F,compressedTexImage2D:ce,compressedTexImage3D:te,texImage2D:_,texImage3D:k,pixelStorei:ct,getParameter:ut,updateUBOMapping:H,uniformBlockBinding:rt,texStorage2D:kt,texStorage3D:b,texSubImage2D:It,texSubImage3D:mt,compressedTexSubImage2D:ee,compressedTexSubImage3D:bt,scissor:dt,viewport:At,reset:pt}}function __(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,C=new FinalizationRegistry(b=>g.delete(b)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,_){return p?new OffscreenCanvas(b,_):Wo("canvas")}function x(b,_,k){let ut=1,ct=kt(b);if((ct.width>k||ct.height>k)&&(ut=k/Math.max(ct.width,ct.height)),ut<1)if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap||typeof VideoFrame!="undefined"&&b instanceof VideoFrame){let dt=Math.floor(ut*ct.width),At=Math.floor(ut*ct.height);f===void 0&&(f=m(dt,At));let H=_?m(dt,At):f;return H.width=dt,H.height=At,H.getContext("2d").drawImage(b,0,0,dt,At),Ht("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+dt+"x"+At+")."),H}else return"data"in b&&Ht("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),b;return b}function M(b){return b.generateMipmaps}function v(b){s.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(b,_,k,ut,ct,dt=!1){if(b!==null){if(s[b]!==void 0)return s[b];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let At;ut&&(At=t.get("EXT_texture_norm16"),At||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=_;if(_===s.RED&&(k===s.FLOAT&&(H=s.R32F),k===s.HALF_FLOAT&&(H=s.R16F),k===s.UNSIGNED_BYTE&&(H=s.R8),k===s.UNSIGNED_SHORT&&At&&(H=At.R16_EXT),k===s.SHORT&&At&&(H=At.R16_SNORM_EXT)),_===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(H=s.R8UI),k===s.UNSIGNED_SHORT&&(H=s.R16UI),k===s.UNSIGNED_INT&&(H=s.R32UI),k===s.BYTE&&(H=s.R8I),k===s.SHORT&&(H=s.R16I),k===s.INT&&(H=s.R32I)),_===s.RG&&(k===s.FLOAT&&(H=s.RG32F),k===s.HALF_FLOAT&&(H=s.RG16F),k===s.UNSIGNED_BYTE&&(H=s.RG8),k===s.UNSIGNED_SHORT&&At&&(H=At.RG16_EXT),k===s.SHORT&&At&&(H=At.RG16_SNORM_EXT)),_===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(H=s.RG8UI),k===s.UNSIGNED_SHORT&&(H=s.RG16UI),k===s.UNSIGNED_INT&&(H=s.RG32UI),k===s.BYTE&&(H=s.RG8I),k===s.SHORT&&(H=s.RG16I),k===s.INT&&(H=s.RG32I)),_===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(H=s.RGB8UI),k===s.UNSIGNED_SHORT&&(H=s.RGB16UI),k===s.UNSIGNED_INT&&(H=s.RGB32UI),k===s.BYTE&&(H=s.RGB8I),k===s.SHORT&&(H=s.RGB16I),k===s.INT&&(H=s.RGB32I)),_===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(H=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(H=s.RGBA16UI),k===s.UNSIGNED_INT&&(H=s.RGBA32UI),k===s.BYTE&&(H=s.RGBA8I),k===s.SHORT&&(H=s.RGBA16I),k===s.INT&&(H=s.RGBA32I)),_===s.RGB&&(k===s.UNSIGNED_SHORT&&At&&(H=At.RGB16_EXT),k===s.SHORT&&At&&(H=At.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(H=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(H=s.R11F_G11F_B10F)),_===s.RGBA){let rt=dt?Jo:fe.getTransfer(ct);k===s.FLOAT&&(H=s.RGBA32F),k===s.HALF_FLOAT&&(H=s.RGBA16F),k===s.UNSIGNED_BYTE&&(H=rt===we?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&At&&(H=At.RGBA16_EXT),k===s.SHORT&&At&&(H=At.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(H=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(H=s.RGB5_A1)}return(H===s.R16F||H===s.R32F||H===s.RG16F||H===s.RG32F||H===s.RGBA16F||H===s.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function A(b,_){let k;return b?_===null||_===Ri||_===lr?k=s.DEPTH24_STENCIL8:_===Pi?k=s.DEPTH32F_STENCIL8:_===ao&&(k=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ri||_===lr?k=s.DEPTH_COMPONENT24:_===Pi?k=s.DEPTH_COMPONENT32F:_===ao&&(k=s.DEPTH_COMPONENT16),k}function w(b,_){return M(b)===!0||b.isFramebufferTexture&&b.minFilter!==cn&&b.minFilter!==Nn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function L(b){let _=new WeakRef(b);n.get(b).__ref=_,g.add(_),C.register(b,_,_)}function D(b){let _=n.get(b).__ref;_!==void 0&&(g.delete(_),C.unregister(_))}function P(b){V(b.target)}function N(b){I(b.target)}function V(b){b.removeEventListener("dispose",P),D(b),X(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function I(b){b.removeEventListener("dispose",N),D(b),at(b)}function z(){for(let b of g){let _=b.deref();_!==void 0&&(_.isRenderTarget===!0?I(_):V(_))}g.clear(),d.clear()}function X(b){let _=n.get(b);if(_.__webglInit===void 0)return;let k=b.source,ut=u.get(k);if(ut){let ct=ut[_.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&Q(b),Object.keys(ut).length===0&&u.delete(k)}n.remove(b)}function Q(b){let _=n.get(b);s.deleteTexture(_.__webglTexture);let k=b.source,ut=u.get(k);delete ut[_.__cacheKey],o.memory.textures--}function at(b){let _=n.get(b);_.__depthDisposeCallback&&_.__depthDisposeCallback();let k=b.depthTexture;if(k&&k.renderTarget===b&&V(k),b.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(_.__webglFramebuffer[ct]))for(let dt=0;dt<_.__webglFramebuffer[ct].length;dt++)s.deleteFramebuffer(_.__webglFramebuffer[ct][dt]);else s.deleteFramebuffer(_.__webglFramebuffer[ct]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[ct])}else{if(Array.isArray(_.__webglFramebuffer))for(let ct=0;ct<_.__webglFramebuffer.length;ct++)s.deleteFramebuffer(_.__webglFramebuffer[ct]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ct=0;ct<_.__webglColorRenderbuffer.length;ct++)_.__webglColorRenderbuffer[ct]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[ct]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ut=b.textures;for(let ct=0,dt=ut.length;ct<dt;ct++){let At=n.get(ut[ct]);At.__webglTexture&&(s.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(ut[ct])}n.remove(b)}let J=0;function T(){J=0}function ot(){return J}function yt(b){J=b}function zt(){let b=J;return b>=i.maxTextures&&Ht("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,b}function $(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.mipmapsAutoUpdate),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function gt(b,_){let k=n.get(b);if(b.isVideoTexture&&ee(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&k.__version!==b.version){let ut=b.image;if(ut===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{se(k,b,_);return}}else b.isExternalTexture&&(k.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+_)}function xt(b,_){let k=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){se(k,b,_);return}else b.isExternalTexture&&(k.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+_)}function St(b,_){let k=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){se(k,b,_);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+_)}function Ct(b,_){let k=n.get(b);if(b.version>0&&k.__version!==b.version){j(k,b,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+_)}let Ut={[Ul]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[Fl]:s.MIRRORED_REPEAT},Ce={[cn]:s.NEAREST,[Up]:s.NEAREST_MIPMAP_NEAREST,[ua]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[vc]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},ht={[kp]:s.NEVER,[ju]:s.ALWAYS,[zp]:s.LESS,[Xu]:s.LEQUAL,[Gp]:s.EQUAL,[qu]:s.GEQUAL,[Hp]:s.GREATER,[Kp]:s.NOTEQUAL};function Vt(b,_){if(_.type===Pi&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Nn||_.magFilter===vc||_.magFilter===ua||_.magFilter===cs||_.minFilter===Nn||_.minFilter===vc||_.minFilter===ua||_.minFilter===cs)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,Ut[_.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,Ut[_.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,Ut[_.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,Ce[_.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,Ce[_.minFilter]),_.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,ht[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===cn||_.minFilter!==ua&&_.minFilter!==cs||_.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(b,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Lt(b,_){let k=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",P),L(_));let ut=_.source,ct=u.get(ut);ct===void 0&&(ct={},u.set(ut,ct));let dt=$(_);if(dt!==b.__cacheKey){ct[dt]===void 0&&(ct[dt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ct[dt].usedTimes++;let At=ct[b.__cacheKey];At!==void 0&&(ct[b.__cacheKey].usedTimes--,At.usedTimes===0&&Q(_)),b.__cacheKey=dt,b.__webglTexture=ct[dt].texture}return k}function Rt(b,_,k){return Math.floor(Math.floor(b/k)/_)}function $t(b,_,k,ut){let dt=b.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,k,ut,_.data);else{dt.sort((R,st)=>R.start-st.start);let At=0;for(let R=1;R<dt.length;R++){let st=dt[At],tt=dt[R],U=st.start+st.count,K=Rt(tt.start,_.width,4),it=Rt(st.start,_.width,4);tt.start<=U+1&&K===it&&Rt(tt.start+tt.count-1,_.width,4)===K?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++At,dt[At]=tt)}dt.length=At+1;let H=e.getParameter(s.UNPACK_ROW_LENGTH),rt=e.getParameter(s.UNPACK_SKIP_PIXELS),pt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let R=0,st=dt.length;R<st;R++){let tt=dt[R],U=Math.floor(tt.start/4),K=Math.ceil(tt.count/4),it=U%_.width,nt=Math.floor(U/_.width),lt=K,Y=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(s.TEXTURE_2D,0,it,nt,lt,Y,k,ut,_.data)}b.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,H),e.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(s.UNPACK_SKIP_ROWS,pt)}}function se(b,_,k){let ut=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ut=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ut=s.TEXTURE_3D);let ct=Lt(b,_),dt=_.source;e.bindTexture(ut,b.__webglTexture,s.TEXTURE0+k);let At=n.get(dt);if(dt.version!==At.__version||ct===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let Y=fe.getPrimaries(fe.workingColorSpace),W=_.colorSpace===us?null:fe.getPrimaries(_.colorSpace),ft=_.colorSpace===us||Y===W?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment);let rt=x(_.image,!1,i.maxTextureSize);rt=bt(_,rt);let pt=r.convert(_.format,_.colorSpace),R=r.convert(_.type),st=y(_.internalFormat,pt,R,_.normalized,_.colorSpace,_.isVideoTexture);Vt(ut,_);let tt,U=_.mipmaps,K=_.isVideoTexture!==!0,it=At.__version===void 0||ct===!0,nt=dt.dataReady,lt=w(_,rt);if(_.isDepthTexture)st=A(_.format===hs,_.type),it&&(K?e.texStorage2D(s.TEXTURE_2D,1,st,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,st,rt.width,rt.height,0,pt,R,null));else if(_.isDataTexture)if(U.length>0){K&&it&&e.texStorage2D(s.TEXTURE_2D,lt,st,U[0].width,U[0].height);for(let Y=0,W=U.length;Y<W;Y++)tt=U[Y],K?nt&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,tt.width,tt.height,pt,R,tt.data):e.texImage2D(s.TEXTURE_2D,Y,st,tt.width,tt.height,0,pt,R,tt.data);_.generateMipmaps=!1}else K?(it&&e.texStorage2D(s.TEXTURE_2D,lt,st,rt.width,rt.height),nt&&$t(_,rt,pt,R)):e.texImage2D(s.TEXTURE_2D,0,st,rt.width,rt.height,0,pt,R,rt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){K&&it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,st,U[0].width,U[0].height,rt.depth);for(let Y=0,W=U.length;Y<W;Y++)if(tt=U[Y],_.format!==Bi)if(pt!==null)if(K){if(nt)if(_.layerUpdates.size>0){let ft=lf(tt.width,tt.height,_.format,_.type);for(let et of _.layerUpdates){let wt=tt.data.subarray(et*ft/tt.data.BYTES_PER_ELEMENT,(et+1)*ft/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,et,tt.width,tt.height,1,pt,wt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,tt.width,tt.height,rt.depth,pt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Y,st,tt.width,tt.height,rt.depth,0,tt.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Y,0,0,0,tt.width,tt.height,rt.depth,pt,R,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Y,st,tt.width,tt.height,rt.depth,0,pt,R,tt.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{K&&it&&e.texStorage2D(s.TEXTURE_2D,lt,st,U[0].width,U[0].height);for(let Y=0,W=U.length;Y<W;Y++)tt=U[Y],_.format!==Bi?pt!==null?K?nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Y,0,0,tt.width,tt.height,pt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,Y,st,tt.width,tt.height,0,tt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?nt&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,tt.width,tt.height,pt,R,tt.data):e.texImage2D(s.TEXTURE_2D,Y,st,tt.width,tt.height,0,pt,R,tt.data)}else if(_.isDataArrayTexture)if(K){if(it&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,st,rt.width,rt.height,rt.depth),nt)if(_.layerUpdates.size>0){let Y=lf(rt.width,rt.height,_.format,_.type);for(let W of _.layerUpdates){let ft=rt.data.subarray(W*Y/rt.data.BYTES_PER_ELEMENT,(W+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,W,rt.width,rt.height,1,pt,R,ft)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,R,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,st,rt.width,rt.height,rt.depth,0,pt,R,rt.data);else if(_.isData3DTexture)K?(it&&e.texStorage3D(s.TEXTURE_3D,lt,st,rt.width,rt.height,rt.depth),nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,R,rt.data)):e.texImage3D(s.TEXTURE_3D,0,st,rt.width,rt.height,rt.depth,0,pt,R,rt.data);else if(_.isFramebufferTexture){if(it)if(K)e.texStorage2D(s.TEXTURE_2D,lt,st,rt.width,rt.height);else{let Y=rt.width,W=rt.height;for(let ft=0;ft<lt;ft++)e.texImage2D(s.TEXTURE_2D,ft,st,Y,W,0,pt,R,null),Y>>=1,W>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in s){let Y=s.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),rt.parentNode!==Y){Y.appendChild(rt),d.add(_),Y.onpaint=W=>{let ft=W.changedElements;for(let et of d)ft.includes(et.image)&&(et.needsUpdate=!0)},Y.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,rt);else{let ft=s.RGBA,et=s.RGBA,wt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ft,et,wt,rt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(U.length>0){if(K&&it){let Y=kt(U[0]);e.texStorage2D(s.TEXTURE_2D,lt,st,Y.width,Y.height)}for(let Y=0,W=U.length;Y<W;Y++)tt=U[Y],K?nt&&e.texSubImage2D(s.TEXTURE_2D,Y,0,0,pt,R,tt):e.texImage2D(s.TEXTURE_2D,Y,st,pt,R,tt);_.generateMipmaps=!1}else if(K){if(it){let Y=kt(rt);e.texStorage2D(s.TEXTURE_2D,lt,st,Y.width,Y.height)}nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,R,rt)}else e.texImage2D(s.TEXTURE_2D,0,st,pt,R,rt);M(_)&&_.mipmapsAutoUpdate===!0&&v(ut),At.__version=dt.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function j(b,_,k){if(_.image.length!==6)return;let ut=Lt(b,_),ct=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+k);let dt=n.get(ct);if(ct.version!==dt.__version||ut===!0){e.activeTexture(s.TEXTURE0+k);let At=fe.getPrimaries(fe.workingColorSpace),H=_.colorSpace===us?null:fe.getPrimaries(_.colorSpace),rt=_.colorSpace===us||At===H?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let pt=_.isCompressedTexture||_.image[0].isCompressedTexture,R=_.image[0]&&_.image[0].isDataTexture,st=[];for(let et=0;et<6;et++)!pt&&!R?st[et]=x(_.image[et],!0,i.maxCubemapSize):st[et]=R?_.image[et].image:_.image[et],st[et]=bt(_,st[et]);let tt=st[0],U=r.convert(_.format,_.colorSpace),K=r.convert(_.type),it=y(_.internalFormat,U,K,_.normalized,_.colorSpace),nt=_.isVideoTexture!==!0,lt=dt.__version===void 0||ut===!0,Y=ct.dataReady,W=w(_,tt);Vt(s.TEXTURE_CUBE_MAP,_);let ft;if(_.isDepthTexture){if(it=A(_.format===hs,_.type),lt)if(nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,it,tt.width,tt.height);else for(let et=0;et<6;et++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,it,tt.width,tt.height,0,U,K,null)}else if(pt){nt&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,W,it,tt.width,tt.height);for(let et=0;et<6;et++){ft=st[et].mipmaps;for(let wt=0;wt<ft.length;wt++){let Jt=ft[wt];_.format!==Bi?U!==null?nt?Y&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,Jt.width,Jt.height,U,Jt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,it,Jt.width,Jt.height,0,Jt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,0,0,Jt.width,Jt.height,U,K,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt,it,Jt.width,Jt.height,0,U,K,Jt.data)}}}else{if(ft=_.mipmaps,nt&&lt){ft.length>0&&W++;let et=kt(st[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,W,it,et.width,et.height)}for(let et=0;et<6;et++)if(R){nt?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,st[et].width,st[et].height,U,K,st[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,it,st[et].width,st[et].height,0,U,K,st[et].data);for(let wt=0;wt<ft.length;wt++){let vt=ft[wt].image[et].image;nt?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,vt.width,vt.height,U,K,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,it,vt.width,vt.height,0,U,K,vt.data)}}else{nt?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,U,K,st[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,it,U,K,st[et]);for(let wt=0;wt<ft.length;wt++){let Jt=ft[wt];nt?Y&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,0,0,U,K,Jt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,wt+1,it,U,K,Jt.image[et])}}}M(_)&&_.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),dt.__version=ct.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Kt(b,_,k,ut,ct,dt){let At=r.convert(k.format,k.colorSpace),H=r.convert(k.type),rt=y(k.internalFormat,At,H,k.normalized,k.colorSpace),pt=n.get(_),R=n.get(k);if(R.__renderTarget=_,!pt.__hasExternalTextures){let st=Math.max(1,_.width>>dt),tt=Math.max(1,_.height>>dt);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,dt,rt,st,tt,_.depth,0,At,H,null):e.texImage2D(ct,dt,rt,st,tt,0,At,H,null)}e.bindFramebuffer(s.FRAMEBUFFER,b),mt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,ct,R.__webglTexture,0,It(_)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ut,ct,R.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(b,_,k){if(s.bindRenderbuffer(s.RENDERBUFFER,b),_.depthBuffer){let ut=_.depthTexture,ct=ut&&ut.isDepthTexture?ut.type:null,dt=A(_.stencilBuffer,ct),At=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(_),dt,_.width,_.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(_),dt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,dt,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,At,s.RENDERBUFFER,b)}else{let ut=_.textures;for(let ct=0;ct<ut.length;ct++){let dt=ut[ct],At=r.convert(dt.format,dt.colorSpace),H=r.convert(dt.type),rt=y(dt.internalFormat,At,H,dt.normalized,dt.colorSpace);mt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It(_),rt,_.width,_.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,It(_),rt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,rt,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(b,_,k){let ut=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(_.depthTexture);ct.__renderTarget=_;let dt=ut?_.depthTexture.image[0]:_.depthTexture.image;(!ct.__webglTexture||dt.width!==_.width||dt.height!==_.height)&&(dt.width=_.width,dt.height=_.height,_.depthTexture.needsUpdate=!0),ut?Ct(_.depthTexture,0):gt(_.depthTexture,0);let At=ct.__webglTexture,H=It(_),rt=ut?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,pt=_.depthTexture.format===hs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===rs)mt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,rt,At,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,pt,rt,At,0);else if(_.depthTexture.format===hs)mt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,rt,At,0,H):s.framebufferTexture2D(s.FRAMEBUFFER,pt,rt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(b){let _=n.get(b),k=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let ut=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ut){let ct=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ut.removeEventListener("dispose",ct)};ut.addEventListener("dispose",ct),_.__depthDisposeCallback=ct}_.__boundDepthTexture=ut}if(b.depthTexture&&!_.__autoAllocateDepthBuffer)if(k)for(let ut=0;ut<6;ut++)ye(_.__webglFramebuffer[ut],b,ut);else b.texture.mipmaps.length>0?ye(_.__webglFramebuffer[0],b,0):ye(_.__webglFramebuffer,b,0);else if(k){_.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[ut]),_.__webglDepthbuffer[ut]===void 0)_.__webglDepthbuffer[ut]=s.createRenderbuffer(),Pt(_.__webglDepthbuffer[ut],b,!1);else{let ct=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=_.__webglDepthbuffer[ut];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,dt)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Pt(_.__webglDepthbuffer,b,!1);else{let ct=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(b,_,k){let ut=n.get(b);_!==void 0&&Kt(ut.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&re(b)}function Ne(b){let _=b.texture,k=n.get(b),ut=n.get(_);b.addEventListener("dispose",N),L(b);let ct=b.textures,dt=b.isWebGLCubeRenderTarget===!0,At=ct.length>1;if(At||(ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture()),ut.__version=_.version,o.memory.textures++),dt){k.__webglFramebuffer=[];for(let H=0;H<6;H++)if(_.mipmaps.length>0){k.__webglFramebuffer[H]=[];for(let rt=0;rt<_.mipmaps.length;rt++)k.__webglFramebuffer[H][rt]=s.createFramebuffer()}else k.__webglFramebuffer[H]=s.createFramebuffer()}else{if(_.mipmaps.length>0){k.__webglFramebuffer=[];for(let H=0;H<_.mipmaps.length;H++)k.__webglFramebuffer[H]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(At)for(let H=0,rt=ct.length;H<rt;H++){let pt=n.get(ct[H]);pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture(),o.memory.textures++)}if(b.samples>0&&mt(b)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let H=0;H<ct.length;H++){let rt=ct[H];k.__webglColorRenderbuffer[H]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[H]);let pt=r.convert(rt.format,rt.colorSpace),R=r.convert(rt.type),st=y(rt.internalFormat,pt,R,rt.normalized,rt.colorSpace,b.isXRRenderTarget===!0),tt=It(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,st,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.RENDERBUFFER,k.__webglColorRenderbuffer[H])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Pt(k.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,_);for(let H=0;H<6;H++)if(_.mipmaps.length>0)for(let rt=0;rt<_.mipmaps.length;rt++)Kt(k.__webglFramebuffer[H][rt],b,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+H,rt);else Kt(k.__webglFramebuffer[H],b,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);M(_)?v(s.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(At){for(let H=0,rt=ct.length;H<rt;H++){let pt=ct[H],R=n.get(pt),st=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(st=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,R.__webglTexture),Vt(st,pt),Kt(k.__webglFramebuffer,b,pt,s.COLOR_ATTACHMENT0+H,st,0),M(pt)&&v(st)}e.unbindTexture()}else{let H=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(H=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(H,ut.__webglTexture),Vt(H,_),_.mipmaps.length>0)for(let rt=0;rt<_.mipmaps.length;rt++)Kt(k.__webglFramebuffer[rt],b,_,s.COLOR_ATTACHMENT0,H,rt);else Kt(k.__webglFramebuffer,b,_,s.COLOR_ATTACHMENT0,H,0);M(_)?v(H):_.mipmaps.length>0&&s.texParameteri(H,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&re(b)}function F(b){let _=b.textures;for(let k=0,ut=_.length;k<ut;k++){let ct=_[k];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let dt=E(b),At=n.get(ct).__webglTexture;e.bindTexture(dt,At),v(dt),e.unbindTexture()}}}let ce=[];function te(b){if(b.samples>0){if(mt(b)===!1){let _=b.textures,k=b.width,ut=b.height,ct=s.COLOR_BUFFER_BIT,dt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(b),H=_.length>1;if(H)for(let pt=0;pt<_.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let pt=0;pt<_.length;pt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),H){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[pt]);let R=n.get(_[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,R,0)}s.blitFramebuffer(0,0,k,ut,0,0,k,ut,ct,s.NEAREST),l===!0&&(ce.length=0,ce.push(s.COLOR_ATTACHMENT0+pt),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&ce.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),H)for(let pt=0;pt<_.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,At.__webglColorRenderbuffer[pt]);let R=n.get(_[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,R,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let _=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function It(b){return Math.min(i.maxSamples,b.samples)}function mt(b){let _=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ee(b){let _=o.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function bt(b,_){let k=b.colorSpace,ut=b.format,ct=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||k!==Vo&&k!==us&&(fe.getTransfer(k)===we?(ut!==Bi||ct!==oi)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",k)),_}function kt(b){return typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame!="undefined"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=T,this.getTextureUnits=ot,this.setTextureUnits=yt,this.setTexture2D=gt,this.setTexture2DArray=xt,this.setTexture3D=St,this.setTextureCube=Ct,this.rebindTextures=ve,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=mt,this.dispose=z}function M_(s,t){function e(n,i=us){let r,o=fe.getTransfer(i);if(n===oi)return s.UNSIGNED_BYTE;if(n===wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===zu)return s.BYTE;if(n===Gu)return s.SHORT;if(n===ao)return s.UNSIGNED_SHORT;if(n===xc)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===Pi)return s.FLOAT;if(n===Ni)return s.HALF_FLOAT;if(n===Vu)return s.ALPHA;if(n===Ju)return s.RGB;if(n===Bi)return s.RGBA;if(n===rs)return s.DEPTH_COMPONENT;if(n===hs)return s.DEPTH_STENCIL;if(n===Yu)return s.RED;if(n===Mc)return s.RED_INTEGER;if(n===Fs)return s.RG;if(n===yc)return s.RG_INTEGER;if(n===Sc)return s.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ga)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===bc||n===Dc||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Ic||n===Rc||n===Pc||n===Nc||n===ma||n===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Ic)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return r.COMPRESSED_R11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===Fc||n===Qc||n===Oc||n===kc||n===zc||n===Gc||n===Hc||n===Kc||n===Vc||n===Jc||n===Yc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===jc||n===Zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===th||n===Ca||n===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mn({vertexShader:y_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new un(new oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends zi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,C=typeof XRWebGLBinding!="undefined",p=new _f,m={},x=e.getContextAttributes(),M=null,v=null,E=[],y=[],A=new Gt,w=null,L=null,D=new Pn;D.viewport=new Fe;let P=new Pn;P.viewport=new Fe;let N=[D,P],V=new gc,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let gt=E[$];return gt===void 0&&(gt=new Wr,E[$]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function($){let gt=E[$];return gt===void 0&&(gt=new Wr,E[$]=gt),gt.getGripSpace()},this.getHand=function($){let gt=E[$];return gt===void 0&&(gt=new Wr,E[$]=gt),gt.getHandSpace()};function X($){let gt=y.indexOf($.inputSource);if(gt===-1)return;let xt=E[gt];xt!==void 0&&(xt.update($.inputSource,$.frame,c||o),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function Q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",at);for(let $=0;$<E.length;$++){let gt=y[$];gt!==null&&(y[$]=null,E[$].disconnect(gt))}I=null,z=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(M),u=null,f=null,d=null,i=null,v=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&C&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",at),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,St=null,Ct=null;x.depth&&(Ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=x.stencil?hs:rs,St=x.stencil?lr:Ri);let Ut={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ut),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new si(f.textureWidth,f.textureHeight,{format:Bi,type:oi,depthTexture:new ls(f.textureWidth,f.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new si(u.framebufferWidth,u.framebufferHeight,{format:Bi,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function at($){for(let gt=0;gt<$.removed.length;gt++){let xt=$.removed[gt],St=y.indexOf(xt);St>=0&&(y[St]=null,E[St].disconnect(xt))}for(let gt=0;gt<$.added.length;gt++){let xt=$.added[gt],St=y.indexOf(xt);if(St===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=y.length){y.push(xt),St=Ut;break}else if(y[Ut]===null){y[Ut]=xt,St=Ut;break}if(St===-1)break}let Ct=E[St];Ct&&Ct.connect(xt)}}function J($,gt){gt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(gt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let gt=$.near,xt=$.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),V.near=P.near=D.near=gt,V.far=P.far=D.far=xt,(I!==V.near||z!==V.far)&&(i.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,z=V.far),V.layers.mask=$.layers.mask|6,D.layers.mask=V.layers.mask&-5,P.layers.mask=V.layers.mask&-3;let St=$.parent,Ct=V.cameras;J(V,St);for(let Ut=0;Ut<Ct.length;Ut++)J(Ct[Ut],St);V.projectionMatrix.copy(D.projectionMatrix),V.projectionMatrixInverse.copy(D.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),T($,V,St)};function T($,gt,xt){xt===null?$.matrix.copy(gt.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(gt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Jr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function($){return m[$]};let ot=null;function yt($,gt){if(h=gt.getViewerPose(c||o),g=gt,h!==null){let xt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let St=!1;xt.length!==V.cameras.length&&(V.cameras.length=0,St=!0);for(let ht=0;ht<xt.length;ht++){let Vt=xt[ht],Lt=null;if(u!==null)Lt=u.getViewport(Vt);else{let $t=d.getViewSubImage(f,Vt);Lt=$t.viewport,ht===0&&(t.setRenderTargetTextures(v,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(v))}let Rt=N[ht];Rt===void 0&&(Rt=new Pn,Rt.layers.enable(ht),Rt.viewport=new Fe,N[ht]=Rt),Rt.matrix.fromArray(Vt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Vt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),ht===0&&(V.matrix.copy(Rt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),St===!0&&V.cameras.push(Rt)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&C){d=n.getBinding();let ht=d.getDepthInformation(xt[0]);ht&&ht.isValid&&ht.texture&&p.init(ht,i.renderState)}if(Ct&&Ct.includes("camera-access")&&C){t.state.unbindTexture(),d=n.getBinding();for(let ht=0;ht<xt.length;ht++){let Vt=xt[ht].camera;if(Vt){let Lt=m[Vt];Lt||(Lt=new ia,m[Vt]=Lt);let Rt=d.getCameraImage(Vt);Lt.sourceTexture=Rt}}}}for(let xt=0;xt<E.length;xt++){let St=y[xt],Ct=E[xt];St!==null&&Ct!==void 0&&Ct.update(St,gt,c||o)}ot&&ot($,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let zt=new Mg;zt.setAnimationLoop(yt),this.setAnimationLoop=function($){ot=$},this.dispose=function(){}}},E_=new Pe,Pg=new Wt;Pg.set(-1,0,0,0,1,0,0,0,1);function b_(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,rf(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&u(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),C(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),M=x.envMap,v=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function C(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function D_(s,t,e,n){let i={},r={};function o(x,M){let v=M.program;n.uniformBlockBinding(x,v,i[x.id])}function a(x,M){let v=i[x.id];v===void 0&&(g(x),v=l(x),i[x.id]=v,x.addEventListener("dispose",p));let E=M.program;n.updateUBOMapping(x,E);let y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){let M=s.createBuffer(),v=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,v,E),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(x){let M=i[x.id],v=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let y=0,A=v.length;y<A;y++){let w=v[y];if(Array.isArray(w))for(let L=0,D=w.length;L<D;L++)h(w[L],y,L,E);else h(w,y,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,v,E){if(f(x,M,v,E)===!0){let y=x.__offset,A=x.value;if(Array.isArray(A)){let w=0;for(let L=0;L<A.length;L++){let D=A[L],P=C(D,!0);d(D,x.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(A,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,x.__data)}}function d(x,M,v){typeof x=="number"||typeof x=="boolean"?M[v]=x:x.isMatrix3?(M[v]=x.elements[0],M[v+1]=x.elements[1],M[v+2]=x.elements[2],M[v+3]=0,M[v+4]=x.elements[3],M[v+5]=x.elements[4],M[v+6]=x.elements[5],M[v+7]=0,M[v+8]=x.elements[6],M[v+9]=x.elements[7],M[v+10]=x.elements[8],M[v+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-v),v):x.toArray(M,v)}function f(x,M,v,E){let y=x.value,A=M+"_"+v;if(Array.isArray(y)){E[A]===void 0&&(E[A]=[]);let w=E[A],L=!1;for(let D=0;D<y.length;D++)u(y[D],w,D)===!0&&(L=!0);return L}return u(y,E,A)}function u(x,M,v){if(M[v]===void 0)return typeof x=="number"||typeof x=="boolean"?M[v]=x:ArrayBuffer.isView(x)?M[v]=x.slice():M[v]=x.clone(),!0;{let E=M[v];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return M[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function g(x){let M=x.uniforms,v=0,E=16;for(let A=0,w=M.length;A<w;A++){let L=Array.isArray(M[A])?M[A]:[M[A]];for(let D=0,P=L.length;D<P;D++){let N=L[D],V=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(M[A])||Array.isArray(N.value),z=v;for(let Q=0,at=V.length;Q<at;Q++){let J=V[Q],T=C(J,I),ot=v%E,yt=ot%T.boundary,zt=ot+yt;v+=yt,zt!==0&&E-zt<T.storage&&(v+=E-zt),Q===0&&(z=v),v+=T.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((v-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}let y=v%E;return y>0&&(v+=E-y),x.__size=v,x.__cache={},this}function C(x,M){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let M=x.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:o,update:a,dispose:m}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function L_(){return Ki===null&&(Ki=new Gl(T_,16,16,Fs,Ni),Ki.name="DFG_LUT",Ki.minFilter=Nn,Ki.magFilter=Nn,Ki.wrapS=Oi,Ki.wrapT=Oi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var rh=class{constructor(t={}){let{canvas:e=Jp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=oi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let C=u,p=new Set([Sc,yc,Mc]),m=new Set([oi,Ri,ao,lr,wc,_c]),x=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,y=null,A=[],w=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,P=!1,N=null,V=null,I=null,z=null;this._outputColorSpace=ii;let X=0,Q=0,at=null,J=-1,T=null,ot=new Fe,yt=new Fe,zt=null,$=new le(0),gt=0,xt=e.width,St=e.height,Ct=1,Ut=null,Ce=null,ht=new Fe(0,0,xt,St),Vt=new Fe(0,0,xt,St),Lt=!1,Rt=new sr,$t=new Hl,se=!1,j=!1,Kt=new Pe,Pt=new O,ye=new Fe,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function Ne(){return at===null?Ct:1}let F=n;function ce(S,B){return e.getContext(S,B)}let te,It,mt,ee,bt,kt,b,_,k,ut,ct,dt,At,H,rt,pt,R,st,tt,U,K,it,nt;try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",et,!1),F===null){let B="webgl2";if(F=ce(B,S),F===null)throw ce(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(S){throw e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",et,!1),Yt("WebGLRenderer: "+S.message),S}function lt(){te=new zx(F),te.init(),K=new M_(F,te),It=new Lx(F,te,t,K),mt=new w_(F,te),It.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),V=F.createFramebuffer(),I=F.createFramebuffer(),z=F.createFramebuffer(),ee=new Kx(F),bt=new a_,kt=new __(F,te,mt,bt,It,K,ee),b=new kx(D),_=new JC(F),it=new Dx(F,_),k=new Gx(F,_,ee,it),ut=new Jx(F,k,_,it,ee),st=new Vx(F,It,kt),rt=new Ix(bt),ct=new o_(D,b,te,It,it,rt),dt=new b_(D,bt),At=new c_,H=new g_(te),R=new bx(D,b,mt,ut,g,l),pt=new x_(D,ut,It),nt=new D_(F,ee,It,mt),tt=new Tx(F,te,ee),U=new Hx(F,te,ee),ee.programs=ct.programs,D.capabilities=It,D.extensions=te,D.properties=bt,D.renderLists=At,D.shadowMap=pt,D.state=mt,D.info=ee}C!==oi&&(L=new Wx(C,e.width,e.height,a,i,r));let Y=new Mf(D,F);this.xr=Y,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=te.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=te.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(S){S!==void 0&&(Ct=S,this.setSize(xt,St,!1))},this.getSize=function(S){return S.set(xt,St)},this.setSize=function(S,B,Z=!0){if(Y.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=S,St=B,e.width=Math.floor(S*Ct),e.height=Math.floor(B*Ct),Z===!0&&(e.style.width=S+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(xt*Ct,St*Ct).floor()},this.setDrawingBufferSize=function(S,B,Z){xt=S,St=B,Ct=Z,e.width=Math.floor(S*Z),e.height=Math.floor(B*Z),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(C===oi){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ot)},this.getViewport=function(S){return S.copy(ht)},this.setViewport=function(S,B,Z,G){S.isVector4?ht.set(S.x,S.y,S.z,S.w):ht.set(S,B,Z,G),mt.viewport(ot.copy(ht).multiplyScalar(Ne()).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,B,Z,G){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,B,Z,G),mt.scissor(yt.copy(Vt).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(S){mt.setScissorTest(Lt=S)},this.setOpaqueSort=function(S){Ut=S},this.setTransparentSort=function(S){Ce=S},this.getClearColor=function(S){return S.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,Z=!0){let G=0;if(S){let q=!1;if(at!==null){let Mt=at.texture.format;q=p.has(Mt)}if(q){let Mt=at.texture.type,Bt=m.has(Mt),_t=R.getClearColor(),Dt=R.getClearAlpha(),Ot=_t.r,Xt=_t.g,he=_t.b;Bt?(x[0]=Ot,x[1]=Xt,x[2]=he,x[3]=Dt,F.clearBufferuiv(F.COLOR,0,x)):(M[0]=Ot,M[1]=Xt,M[2]=he,M[3]=Dt,F.clearBufferiv(F.COLOR,0,M))}else G|=F.COLOR_BUFFER_BIT}B&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",et,!1),R.dispose(),At.dispose(),H.dispose(),kt.dispose(),bt.dispose(),b.dispose(),ut.dispose(),k.dispose(),it.dispose(),nt.dispose(),ct.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ge),Y.removeEventListener("sessionend",me),Je.stop()};function W(S){S.preventDefault(),$u("WebGLRenderer: Context Lost."),P=!0}function ft(){$u("WebGLRenderer: Context Restored."),P=!1;let S=ee.autoReset,B=pt.enabled,Z=pt.autoUpdate,G=pt.needsUpdate,q=pt.type;lt(),ee.autoReset=S,pt.enabled=B,pt.autoUpdate=Z,pt.needsUpdate=G,pt.type=q}function et(S){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function wt(S){let B=S.target;B.removeEventListener("dispose",wt),Jt(B)}function Jt(S){vt(S),bt.remove(S)}function vt(S){let B=bt.get(S).programs;B!==void 0&&(B.forEach(function(Z){ct.releaseProgram(Z)}),S.isShaderMaterial&&ct.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,Z,G,q,Mt){B===null&&(B=re);let Bt=q.isMesh&&q.matrixWorld.determinantAffine()<0,_t=pi(S,B,Z,G,q);mt.setMaterial(G,Bt);let Dt=Z.index,Ot=1;if(G.wireframe===!0){if(Dt=k.getWireframeAttribute(Z),Dt===void 0)return;Ot=2}let Xt=Z.drawRange,he=Z.attributes.position,Ft=Xt.start*Ot,ue=(Xt.start+Xt.count)*Ot;Mt!==null&&(Ft=Math.max(Ft,Mt.start*Ot),ue=Math.min(ue,(Mt.start+Mt.count)*Ot)),Dt!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,Dt.count)):he!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,he.count));let Xe=ue-Ft;if(Xe<0||Xe===1/0)return;it.setup(q,G,_t,Z,Dt);let Ie,Te=tt;if(Dt!==null&&(Ie=_.get(Dt),Te=U,Te.setIndex(Ie)),q.isMesh)G.wireframe===!0?(mt.setLineWidth(G.wireframeLinewidth*Ne()),Te.setMode(F.LINES)):Te.setMode(F.TRIANGLES);else if(q.isLine){let vn=G.linewidth;vn===void 0&&(vn=1),mt.setLineWidth(vn*Ne()),q.isLineSegments?Te.setMode(F.LINES):q.isLineLoop?Te.setMode(F.LINE_LOOP):Te.setMode(F.LINE_STRIP)}else q.isPoints?Te.setMode(F.POINTS):q.isSprite&&Te.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Te.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let vn=q._multiDrawStarts,Qt=q._multiDrawCounts,Rn=q._multiDrawCount,Ae=Dt?_.get(Dt).bytesPerElement:1,Zs=bt.get(G).currentProgram.getUniforms();for(let xn=0;xn<Rn;xn++)Zs.setValue(F,"_gl_DrawID",xn),Te.render(vn[xn]/Ae,Qt[xn])}else if(q.isInstancedMesh)Te.renderInstances(Ft,Xe,q.count);else if(Z.isInstancedBufferGeometry){let vn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Qt=Math.min(Z.instanceCount,vn);Te.renderInstances(Ft,Xe,Qt)}else Te.render(Ft,Xe)};function oe(S,B,Z,G){N!==null&&S.isNodeMaterial&&N.setObject(G,S),se===!0&&rt.setState(S,Z,!1),S.transparent===!0&&S.side===Vn&&S.forceSinglePass===!1?(S.side=gn,S.needsUpdate=!0,ti(S,B,G),S.side=Us,S.needsUpdate=!0,ti(S,B,G),S.side=Vn):ti(S,B,G)}this.compile=function(S,B,Z=null){Z===null&&(Z=S),N!==null&&N.renderStart(S,B,Z),y=H.get(Z),y.init(B),w.push(y),Z.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),S!==Z&&S.traverseVisible(function(q){q.isLight&&q.layers.test(B.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),j=this.localClippingEnabled,se=rt.init(this.clippingPlanes,j),se===!0&&rt.setGlobalState(this.clippingPlanes,B),N!==null&&pt.render(y.state.shadowsArray,Z,B);let G=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Bt=0;Bt<Mt.length;Bt++){let _t=Mt[Bt];oe(_t,Z,B,q),G.add(_t)}else oe(Mt,Z,B,q),G.add(Mt)}),y=w.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(S,B,Z=null){let G=this.compile(S,B,Z);return new Promise(q=>{function Mt(){if(G.forEach(function(Bt){let Dt=bt.get(Bt).currentProgram;(Dt===void 0||Dt.isReady())&&G.delete(Bt)}),G.size===0){q(S);return}setTimeout(Mt,10)}te.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let xe=null;function be(S){xe&&xe(S)}function ge(){Je.stop()}function me(){Je.start()}let Je=new Mg;Je.setAnimationLoop(be),typeof self!="undefined"&&Je.setContext(self),this.setAnimationLoop=function(S){xe=S,Y.setAnimationLoop(S),S===null?Je.stop():Je.start()},Y.addEventListener("sessionstart",ge),Y.addEventListener("sessionend",me),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(S,B);let Z=Y.enabled===!0&&Y.isPresenting===!0,G=L!==null&&(at===null||Z)&&L.begin(D,at);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,B,at),y=H.get(S,w.length),y.init(B),y.state.textureUnits=kt.getTextureUnits(),w.push(y),Kt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?$t.setFromArrayCamera(B):Rt.setFromProjectionMatrix(Kt,mi,B.reversedDepth),j=this.localClippingEnabled,se=rt.init(this.clippingPlanes,j),E=At.get(S,A.length),E.init(),A.push(E),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let Bt=D.xr.getDepthSensingMesh();Bt!==null&&Se(Bt,B,-1/0,D.sortObjects)}Se(S,B,0,D.sortObjects),E.finish(),N!==null&&N.updateLights(y.state.lightsArray),D.sortObjects===!0&&E.sort(Ut,Ce),ve=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ve&&R.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),se===!0&&rt.beginShadows();let q=y.state.shadowsArray;if(pt.render(q,S,B),se===!0&&rt.endShadows(),(G&&L.hasRenderPass())===!1){let Bt=E.opaque,_t=E.transmissive;if(y.setupLights(),B.isArrayCamera){let Dt=B.cameras;if(_t.length>0)for(let Ot=0,Xt=Dt.length;Ot<Xt;Ot++){let he=Dt[Ot];$n(Bt,_t,S,he)}ve&&R.render(S);for(let Ot=0,Xt=Dt.length;Ot<Xt;Ot++){let he=Dt[Ot];$e(E,S,he,he.viewport)}}else _t.length>0&&$n(Bt,_t,S,B),ve&&R.render(S),$e(E,S,B)}at!==null&&Q===0&&(kt.updateMultisampleRenderTarget(at),kt.updateRenderTargetMipmap(at)),G&&L.end(D),S.isScene===!0&&S.onAfterRender(D,S,B),it.resetDefaultState(),J=-1,T=null,w.pop(),w.length>0?(y=w[w.length-1],kt.setTextureUnits(y.state.textureUnits),se===!0&&rt.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?E=A[A.length-1]:E=null,N!==null&&N.renderEnd()};function Se(S,B,Z,G){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)y.pushLight(S),S.castShadow&&y.pushShadow(S);else if(S.isSprite){let Bt=B.isArrayCamera?$t:Rt;if(!S.frustumCulled||S.intersectsFrustum(Bt)){G&&ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Kt);let _t=ut.update(S),Dt=S.material;Dt.visible&&E.push(S,_t,Dt,Z,ye.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let Bt=B.isArrayCamera?$t:Rt;if(!S.frustumCulled||S.intersectsFrustum(Bt)){let _t=ut.update(S),Dt=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ye.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),ye.copy(_t.boundingSphere.center)),ye.applyMatrix4(S.matrixWorld).applyMatrix4(Kt)),Array.isArray(Dt)){let Ot=_t.groups;for(let Xt=0,he=Ot.length;Xt<he;Xt++){let Ft=Ot[Xt],ue=Dt[Ft.materialIndex];ue&&ue.visible&&E.push(S,_t,ue,Z,ye.z,Ft,B)}}else Dt.visible&&E.push(S,_t,Dt,Z,ye.z,null,B)}}}let Mt=S.children;for(let Bt=0,_t=Mt.length;Bt<_t;Bt++)Se(Mt[Bt],B,Z,G)}function $e(S,B,Z,G){let{opaque:q,transmissive:Mt,transparent:Bt}=S;y.setupLightsView(Z),se===!0&&rt.setGlobalState(D.clippingPlanes,Z),G&&mt.viewport(ot.copy(G)),q.length>0&&ze(q,B,Z),Mt.length>0&&ze(Mt,B,Z),Bt.length>0&&ze(Bt,B,Z),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function $n(S,B,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[G.id]===void 0){let Ft=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[G.id]=new si(1,1,{generateMipmaps:!0,type:Ft?Ni:oi,minFilter:cs,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Mt=y.state.transmissionRenderTarget[G.id],Bt=G.viewport||ot;Mt.setSize(Bt.z*D.transmissionResolutionScale,Bt.w*D.transmissionResolutionScale);let _t=D.getRenderTarget(),Dt=D.getActiveCubeFace(),Ot=D.getActiveMipmapLevel();D.setRenderTarget(Mt),D.getClearColor($),gt=D.getClearAlpha(),gt<1&&D.setClearColor(16777215,.5),D.clear(),ve&&R.render(Z);let Xt=D.toneMapping;D.toneMapping=Hi;let he=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),y.setupLightsView(G),se===!0&&rt.setGlobalState(D.clippingPlanes,G),ze(S,Z,G),kt.updateMultisampleRenderTarget(Mt),kt.updateRenderTargetMipmap(Mt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,Xe=B.length;ue<Xe;ue++){let Ie=B[ue],{object:Te,geometry:vn,material:Qt,group:Rn}=Ie;if(Qt.side===Vn&&Te.layers.test(G.layers)){let Ae=Qt.side;Qt.side=gn,Qt.needsUpdate=!0,We(Te,Z,G,vn,Qt,Rn),Qt.side=Ae,Qt.needsUpdate=!0,Ft=!0}}Ft===!0&&(kt.updateMultisampleRenderTarget(Mt),kt.updateRenderTargetMipmap(Mt))}D.setRenderTarget(_t,Dt,Ot),D.setClearColor($,gt),he!==void 0&&(G.viewport=he),D.toneMapping=Xt}function ze(S,B,Z){let G=B.isScene===!0?B.overrideMaterial:null;for(let q=0,Mt=S.length;q<Mt;q++){let Bt=S[q],{object:_t,geometry:Dt,group:Ot}=Bt,Xt=Bt.material;Xt.allowOverride===!0&&G!==null&&(Xt=G),_t.layers.test(Z.layers)&&We(_t,B,Z,Dt,Xt,Ot)}}function We(S,B,Z,G,q,Mt){N!==null&&q.isNodeMaterial&&N.setObject(S,q),S.onBeforeRender(D,B,Z,G,q,Mt),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(D,B,Z,G,S,Mt),q.transparent===!0&&q.side===Vn&&q.forceSinglePass===!1?(q.side=gn,q.needsUpdate=!0,D.renderBufferDirect(Z,B,G,q,S,Mt),q.side=Us,q.needsUpdate=!0,D.renderBufferDirect(Z,B,G,q,S,Mt),q.side=Vn):D.renderBufferDirect(Z,B,G,q,S,Mt),S.onAfterRender(D,B,Z,G,q,Mt)}function tn(S){let B=0;for(let Z of S)Z.texture!==null&&B++;return B}function ti(S,B,Z){B.isScene!==!0&&(B=re);let G=bt.get(S),q=y.state.lights,Mt=y.state.shadowsArray,Bt=q.state.version,_t=ct.getParameters(S,q.state,Mt,B,Z,y.state.lightProbeGridArray),Dt=ct.getProgramCacheKey(_t),Ot=G.programs;G.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,G.fog=B.fog;let Xt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;G.envMap=b.get(S.envMap||G.environment,Xt),G.envMapRotation=G.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",wt),Ot=new Map,G.programs=Ot,G.programVariants=new Map);let he=Ot.get(Dt);if(he!==void 0){if(G.currentProgram===he&&G.lightsStateVersion===Bt)return Ge(S,_t),he}else _t.uniforms=ct.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,Z,_t),S.onBeforeCompile(_t,D),he=ct.acquireProgram(_t,Dt),Ot.set(Dt,he),G.uniforms=_t.uniforms;let Ft=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=rt.uniform),Ge(S,_t),G.needsLights=el(S),G.lightsStateVersion=Bt,G.needsLights&&(Ft.ambientLightColor.value=q.state.ambient,Ft.lightProbe.value=q.state.probe,Ft.sunLights.value=q.state.sun,Ft.sunLightShadows.value=q.state.sunShadow,Ft.directionalLights.value=q.state.directional,Ft.directionalLightShadows.value=q.state.directionalShadow,Ft.spotLights.value=q.state.spot,Ft.spotLightShadows.value=q.state.spotShadow,Ft.rectAreaLights.value=q.state.rectArea,Ft.ltc_1.value=q.state.rectAreaLTC1,Ft.ltc_2.value=q.state.rectAreaLTC2,Ft.pointLights.value=q.state.point,Ft.pointLightShadows.value=q.state.pointShadow,Ft.hemisphereLights.value=q.state.hemi,Ft.sunShadowMatrix.value=q.state.sunShadowMatrix,Ft.sunShadowCascade.value=q.state.sunShadowCascade,Ft.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ft.spotLightMatrix.value=q.state.spotLightMatrix,Ft.spotLightMap.value=q.state.spotLightMap,Ft.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=tn(y.state.lightProbeGridArray),G.currentProgram=he,G.uniformsList=null,he}function Tr(S,B,Z,G,q){let Mt=bt.get(S),Bt=Mt.currentProgram.id+","+G+","+q,_t=Mt.programVariants.get(Bt);return _t===void 0?(_t=ti(S,B,Z),Mt.programVariants.set(Bt,_t)):(Mt.currentProgram=_t,Mt.uniformsList=null,Mt.outputColorSpace=G,Mt.toneMapping=q),_t}function en(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=co.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Ge(S,B){let Z=bt.get(S);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function pi(S,B,Z,G,q){B.isScene!==!0&&(B=re),kt.resetTextureUnits();let Mt=B.fog,Bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?B.environment:null,_t=at===null?D.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:fe.workingColorSpace,Dt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ot=b.get(G.envMap||Bt,Dt),Xt=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,he=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!Z.morphAttributes.position,ue=!!Z.morphAttributes.normal,Xe=!!Z.morphAttributes.color,Ie=Hi;G.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ie=D.toneMapping);let Te=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vn=Te!==void 0?Te.length:0,Qt=bt.get(G),Rn=y.state.lights;if(se===!0&&(j===!0||S!==T)){let Ue=S===T&&G.id===J;rt.setState(G,S,Ue)}let Ae=!1,Zs=!1;G.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Rn.state.version||q.isBatchedMesh&&Qt.batching===!1||!q.isBatchedMesh&&Qt.batching===!0||q.isBatchedMesh&&Qt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Qt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Qt.instancing===!1||!q.isInstancedMesh&&Qt.instancing===!0||q.isSkinnedMesh&&Qt.skinning===!1||!q.isSkinnedMesh&&Qt.skinning===!0||q.isInstancedMesh&&Qt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Qt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Qt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Qt.instancingMorph===!1&&q.morphTexture!==null||Qt.envMap!==Ot||G.fog===!0&&Qt.fog!==Mt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==rt.numPlanes||Qt.numIntersection!==rt.numIntersection)||Qt.vertexAlphas!==Xt||Qt.vertexTangents!==he||Qt.morphTargets!==Ft||Qt.morphNormals!==ue||Qt.morphColors!==Xe||Qt.morphTargetsCount!==vn||Qt.numLightProbeGrids!==tn(y.state.lightProbeGridArray)?Ae=!0:(Qt.outputColorSpace!==_t||Qt.toneMapping!==Ie)&&(Zs=!0):(Ae=!0,Qt.__version=G.version);let xn=Qt.currentProgram;(Ae===!0||Zs===!0)&&(xn=Zs===!0?Tr(G,B,q,_t,Ie):ti(G,B,q),N&&G.isNodeMaterial&&N.onUpdateProgram(G,xn,Qt));let nl=!1,Ms=!1,$s=!1,pe=xn.getUniforms(),pn=Qt.uniforms;if(mt.useProgram(xn.program)&&(nl=!0,Ms=!0,$s=!0),G.id!==J&&(J=G.id,Ms=!0),nl||T!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(F,"projectionMatrix",S.projectionMatrix),pe.setValue(F,"viewMatrix",S.matrixWorldInverse);let an=pe.map.cameraPosition;an!==void 0&&an.setValue(F,Pt.setFromMatrixPosition(S.matrixWorld)),It.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),T!==S&&(T=S,Ms=!0,$s=!0)}if(Qt.needsLights&&(Rn.state.sunShadowMap.length>0&&pe.setValue(F,"sunShadowMap",Rn.state.sunShadowMap,kt),Rn.state.directionalShadowMap.length>0&&pe.setValue(F,"directionalShadowMap",Rn.state.directionalShadowMap,kt),Rn.state.spotShadowMap.length>0&&pe.setValue(F,"spotShadowMap",Rn.state.spotShadowMap,kt),Rn.state.pointShadowMap.length>0&&pe.setValue(F,"pointShadowMap",Rn.state.pointShadowMap,kt)),q.isSkinnedMesh){pe.setOptional(F,q,"bindMatrix"),pe.setOptional(F,q,"bindMatrixInverse");let Ue=q.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),pe.setValue(F,"boneTexture",Ue.boneTexture,kt))}q.isBatchedMesh&&(pe.setOptional(F,q,"batchingTexture"),pe.setValue(F,"batchingTexture",q._matricesTexture,kt),pe.setOptional(F,q,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",q._indirectTexture,kt),pe.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",q._colorsTexture,kt));let Ei=Z.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&st.update(q,Z,xn),(Ms||Qt.receiveShadow!==q.receiveShadow)&&(Qt.receiveShadow=q.receiveShadow,pe.setValue(F,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&B.environment!==null&&(pn.envMapIntensity.value=B.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=L_()),Ms){if(pe.setValue(F,"toneMappingExposure",D.toneMappingExposure),Qt.needsLights&&Po(pn,$s),Mt&&G.fog===!0&&dt.refreshFogUniforms(pn,Mt),dt.refreshMaterialUniforms(pn,G,Ct,St,y.state.transmissionRenderTarget[S.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Ue=v,an=0;for(let Zi of y.state.lightProbeGridArray)Zi.texture!==null&&(Ue.textures[an]=Zi.texture,Ue.min[an]=Zi.boundingBox.min,Ue.max[an]=Zi.boundingBox.max,Ue.resolution[an]=Zi.resolution,an++);for(let Zi in Ue)Ue[Zi].length=an;pn.probesSH.value=Ue.textures,pn.probesMin.value=Ue.min,pn.probesMax.value=Ue.max,pn.probesResolution.value=Ue.resolution}co.upload(F,en(Qt),pn,kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(co.upload(F,en(Qt),pn,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(F,"center",q.center),pe.setValue(F,"modelViewMatrix",q.modelViewMatrix),pe.setValue(F,"normalMatrix",q.normalMatrix),pe.setValue(F,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let Ue=G.uniformsGroups;for(let an=0,Zi=Ue.length;an<Zi;an++){let Fd=Ue[an];nt.update(Fd,xn),nt.bind(Fd,xn)}}return xn}function Po(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function el(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(S,B,Z){let G=bt.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),bt.get(S.texture).__webglTexture=B,bt.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let Z=bt.get(S);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,Z=0){at=S,X=B,Q=Z;let G=null,q=!1,Mt=!1;if(S){let _t=bt.get(S);if(_t.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),ot.copy(S.viewport),yt.copy(S.scissor),zt=S.scissorTest,mt.viewport(ot),mt.scissor(yt),mt.setScissorTest(zt),J=-1;return}else if(_t.__webglFramebuffer===void 0)kt.setupRenderTarget(S);else if(_t.__hasExternalTextures)kt.rebindTextures(S,bt.get(S.texture).__webglTexture,bt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Xt=S.depthTexture;if(_t.__boundDepthTexture!==Xt){if(Xt!==null&&bt.has(Xt)&&(S.width!==Xt.image.width||S.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(S)}}let Dt=S.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Mt=!0);let Ot=bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[B])?G=Ot[B][Z]:G=Ot[B],q=!0):S.samples>0&&kt.useMultisampledRTT(S)===!1?G=bt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?G=Ot[Z]:G=Ot,ot.copy(S.viewport),yt.copy(S.scissor),zt=S.scissorTest}else ot.copy(ht).multiplyScalar(Ct).floor(),yt.copy(Vt).multiplyScalar(Ct).floor(),zt=Lt;if(Z!==0&&(G=V),mt.bindFramebuffer(F.FRAMEBUFFER,G)&&mt.drawBuffers(S,G),mt.viewport(ot),mt.scissor(yt),mt.setScissorTest(zt),q){let _t=bt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,Z)}else if(Mt){let _t=B;for(let Dt=0;Dt<S.textures.length;Dt++){let Ot=bt.get(S.textures[Dt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Dt,Ot.__webglTexture,Z,_t)}}else if(S!==null&&Z!==0){let _t=bt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,Z)}J=-1};function _s(S){let B=bt.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=It.textureFormatReadable(S.format),B.__typeReadable=It.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,Z,G,q,Mt,Bt,_t=0){if(!(S&&S.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){mt.bindFramebuffer(F.FRAMEBUFFER,Dt);try{let Ot=S.textures[_t],Xt=Ot.format,he=Ot.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Ft=_s(Ot);if(Ft.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-G&&Z>=0&&Z<=S.height-q&&F.readPixels(B,Z,G,q,K.convert(Xt),K.convert(he),Mt)}finally{let Ot=at!==null?bt.get(at).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(S,B,Z,G,q,Mt,Bt,_t=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(B>=0&&B<=S.width-G&&Z>=0&&Z<=S.height-q){mt.bindFramebuffer(F.FRAMEBUFFER,Dt);let Ot=S.textures[_t],Xt=Ot.format,he=Ot.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let Ft=_s(Ot);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ue),F.bufferData(F.PIXEL_PACK_BUFFER,Mt.byteLength,F.STREAM_READ),F.readPixels(B,Z,G,q,K.convert(Xt),K.convert(he),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Xe=at!==null?bt.get(at).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Xe);let Ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Wp(F,Ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ue),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ue),F.deleteSync(Ie),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,Z=0){let G=Math.pow(2,-Z),q=Math.floor(S.image.width*G),Mt=Math.floor(S.image.height*G),Bt=B!==null?B.x:0,_t=B!==null?B.y:0;kt.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Bt,_t,q,Mt),mt.unbindTexture()},this.copyTextureToTexture=function(S,B,Z=null,G=null,q=0,Mt=0){let Bt,_t,Dt,Ot,Xt,he,Ft,ue,Xe,Ie=S.isCompressedTexture?S.mipmaps[Mt]:S.image;if(Z!==null)Bt=Z.max.x-Z.min.x,_t=Z.max.y-Z.min.y,Dt=Z.isBox3?Z.max.z-Z.min.z:1,Ot=Z.min.x,Xt=Z.min.y,he=Z.isBox3?Z.min.z:0;else{let pe=Math.pow(2,-q);Bt=Math.floor(Ie.width*pe),_t=Math.floor(Ie.height*pe),S.isDataArrayTexture?Dt=Ie.depth:S.isData3DTexture?Dt=Math.floor(Ie.depth*pe):Dt=1,Ot=0,Xt=0,he=0}G!==null?(Ft=G.x,ue=G.y,Xe=G.z):(Ft=0,ue=0,Xe=0);let Te=K.convert(B.format),vn=K.convert(B.type),Qt;B.isData3DTexture?(kt.setTexture3D(B,0),Qt=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(kt.setTexture2DArray(B,0),Qt=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(B,0),Qt=F.TEXTURE_2D),mt.activeTexture(F.TEXTURE0),mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),mt.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Rn=mt.getParameter(F.UNPACK_ROW_LENGTH),Ae=mt.getParameter(F.UNPACK_IMAGE_HEIGHT),Zs=mt.getParameter(F.UNPACK_SKIP_PIXELS),xn=mt.getParameter(F.UNPACK_SKIP_ROWS),nl=mt.getParameter(F.UNPACK_SKIP_IMAGES);mt.pixelStorei(F.UNPACK_ROW_LENGTH,Ie.width),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie.height),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Xt),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,he);let Ms=S.isDataArrayTexture||S.isData3DTexture,$s=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let pe=bt.get(S),pn=bt.get(B),Ei=bt.get(pe.__renderTarget),Ue=bt.get(pn.__renderTarget);mt.bindFramebuffer(F.READ_FRAMEBUFFER,Ei.__webglFramebuffer),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let an=0;an<Dt;an++)Ms&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(S).__webglTexture,q,he+an),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,Mt,Xe+an)),F.blitFramebuffer(Ot,Xt,Ot+Bt,Xt+_t,Ft,ue,Ft+Bt,ue+_t,F.DEPTH_BUFFER_BIT,F.NEAREST);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||bt.has(S)){let pe=bt.get(S),pn=bt.get(B);mt.bindFramebuffer(F.READ_FRAMEBUFFER,I),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Ei=0;Ei<Dt;Ei++)Ms?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.__webglTexture,q,he+Ei):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,q),$s?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,Mt,Xe+Ei):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,Mt),q!==0?F.blitFramebuffer(Ot,Xt,Ot+Bt,Xt+_t,Ft,ue,Ft+Bt,ue+_t,F.COLOR_BUFFER_BIT,F.NEAREST):$s?F.copyTexSubImage3D(Qt,Mt,Ft,ue,Xe+Ei,Ot,Xt,Bt,_t):F.copyTexSubImage2D(Qt,Mt,Ft,ue,Ot,Xt,Bt,_t);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else $s?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Qt,Mt,Ft,ue,Xe,Bt,_t,Dt,Te,vn,Ie.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Qt,Mt,Ft,ue,Xe,Bt,_t,Dt,Te,Ie.data):F.texSubImage3D(Qt,Mt,Ft,ue,Xe,Bt,_t,Dt,Te,vn,Ie):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Mt,Ft,ue,Bt,_t,Te,vn,Ie.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Mt,Ft,ue,Ie.width,Ie.height,Te,Ie.data):F.texSubImage2D(F.TEXTURE_2D,Mt,Ft,ue,Bt,_t,Te,vn,Ie);mt.pixelStorei(F.UNPACK_ROW_LENGTH,Rn),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Zs),mt.pixelStorei(F.UNPACK_SKIP_ROWS,xn),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,nl),Mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Qt),mt.unbindTexture()},this.initRenderTarget=function(S){bt.get(S).__webglFramebuffer===void 0&&kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?kt.setTextureCube(S,0):S.isData3DTexture?kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?kt.setTexture2DArray(S,0):kt.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){X=0,Q=0,at=null,mt.reset(),it.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function fs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Gg(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var qn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ba={duration:.5,overwrite:!1,delay:0},Of,mn,Be,xi=1e8,De=1/xi,If=Math.PI*2,I_=If/4,R_=0,Hg=Math.sqrt,P_=Math.cos,N_=Math.sin,rn=function(t){return typeof t=="string"},He=function(t){return typeof t=="function"},ps=function(t){return typeof t=="number"},vh=function(t){return typeof t=="undefined"},Wi=function(t){return typeof t=="object"},Xn=function(t){return t!==!1},kf=function(){return typeof window!="undefined"},lh=function(t){return He(t)||rn(t)},Kg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},En=Array.isArray,B_=/random\([^)]+\)/g,U_=/,\s*/g,Ng=/(?:-?\.?\d|\.)+/gi,zf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,dr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,yf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Gf=/[+-]=-?[.\d]+/,F_=/[^,'"\[\]\s]+/gi,Q_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Oe,Ji,Rf,Hf,li={},fh={},Vg,Jg=function(t){return(fh=fo(t,li))&&bn},xh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Da=function(t,e){return!e&&console.warn(t)},Yg=function(t,e){return t&&(li[t]=e)&&fh&&(fh[t]=e)||li},Ta=function(){return 0},O_={suppressEvents:!0,isStart:!0,kill:!1},ch={suppressEvents:!0,kill:!1},k_={suppressEvents:!0},Kf={},Os=[],Pf={},Wg,Yn={},Sf={},Bg=30,hh=[],Vf="",Jf=function(t){var e=t[0],n,i;if(Wi(e)||He(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=hh.length;i--&&!hh[i].targetTest(e););n=hh[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new qf(t[i],n)))||t.splice(i,1);return t},ks=function(t){return t._gsap||Jf(wi(t))[0]._gsap},Yf=function(t,e,n){return(n=t[e])&&He(n)?t[e]():vh(n)&&t.getAttribute&&t.getAttribute(e)||n},Bn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ke=function(t){return Math.round(t*1e5)/1e5||0},Qe=function(t){return Math.round(t*1e7)/1e7||0},pr=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},z_=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},dh=function(){var t=Os.length,e=Os.slice(0),n,i;for(Pf={},Os.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Wf=function(t){return!!(t._initted||t._startAt||t.add)},Xg=function(t,e,n,i){Os.length&&!mn&&dh(),t.render(e,n,i||!!(mn&&e<0&&Wf(t))),Os.length&&!mn&&dh()},qg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(F_).length<2?e:rn(t)?t.trim():t},jg=function(t){return t},ci=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},G_=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},fo=function(t,e){for(var n in e)t[n]=e[n];return t},Ug=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Wi(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},ph=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},ya=function(t){var e=t.parent||Oe,n=t.keyframes?G_(En(t.keyframes)):ci;if(Xn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},H_=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Zg=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},wh=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},zs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},hr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},K_=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Nf=function(t,e,n,i){return t._startAt&&(mn?t._startAt.revert(ch):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},V_=function s(t){return!t||t._ts&&s(t.parent)},Fg=function(t){return t._repeat?po(t._tTime,t=t.duration()+t._rDelay)*t:0},po=function(t,e){var n=Math.floor(t=Qe(t/e));return t&&n===t?n-1:n},gh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},_h=function(t){return t._end=Qe(t._start+(t._tDur/Math.abs(t._ts||t._rts||De)||0))},Mh=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Qe(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),_h(t),n._dirty||hr(n,t)),t},$g=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=gh(t.rawTime(),e),(!e._dur||Pa(0,e.totalDuration(),n)-e._tTime>De)&&e.render(n,!0)),hr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-De}},Yi=function(t,e,n,i){return e.parent&&zs(e),e._start=Qe((ps(n)?n:!n&&mh(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Oe?vi(t,n,e):t._time)+e._delay),e._end=Qe(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Zg(t,e,"_first","_last",t._sort?"_start":0),mh(e)||(t._recent=e),i||$g(t,e),t._ts<0&&Mh(t,t._tTime),t},tm=function(t,e){return(li.ScrollTrigger||xh("scrollTrigger",e))&&li.ScrollTrigger.create(e,t)},em=function(t,e,n,i,r){if($f(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Wg!==Wn.frame)return Os.push(t),t._lazy=[r,i],1},J_=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},mh=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Y_=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&J_(t)&&!(!t._initted&&mh(t))||(t._ts<0||t._dp._ts<0)&&!mh(t))?0:1,a=t._rDelay,l=0,c,h,d;if(a&&t._repeat&&(l=Pa(0,t._tDur,e),h=po(l,a),t._yoyo&&h&1&&(o=1-o),h!==po(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||mn||i||t._zTime===De||!e&&t._zTime){if(!t._initted&&em(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?De:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Nf(t,e,n,!0),t._onUpdate&&!n&&ai(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ai(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&zs(t,1),!n&&!mn&&(ai(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},W_=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},go=function(t,e,n,i){var r=t._repeat,o=Qe(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Qe(o*(r+1)+t._rDelay*r):o,a>0&&!i&&Mh(t,t._tTime=t._tDur*a),t.parent&&_h(t),n||hr(t.parent,t),t},Qg=function(t){return t instanceof Sn?hr(t):go(t,t._dur)},X_={_start:0,endTime:Ta,totalDuration:Ta},vi=function s(t,e,n){var i=t.labels,r=t._recent||X_,o=t.duration()>=xi?r.endTime(!1):t._dur,a,l,c;return rn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(En(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Sa=function(t,e,n){var i=ps(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Xn(l.vars.inherit)&&l.parent;o.immediateRender=Xn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Ye(e[0],o,e[r+1])},Gs=function(t,e){return t||t===0?e(t):e},Pa=function(t,e,n){return n<t?t:n>e?e:n},Cn=function(t,e){return!rn(t)||!(e=Q_.exec(t))?"":e[1]},q_=function(t,e,n){return Gs(n,function(i){return Pa(t,e,i)})},Bf=[].slice,nm=function(t,e){return t&&Wi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Wi(t[0]))&&!t.nodeType&&t!==Ji},j_=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return rn(i)&&!e||nm(i,1)?(r=n).push.apply(r,wi(i)):n.push(i)})||n},wi=function(t,e,n){return Be&&!e&&Be.selector?Be.selector(t):rn(t)&&!n&&(Rf||!mo())?Bf.call((e||Hf).querySelectorAll(t),0):En(t)?j_(t,n):nm(t)?Bf.call(t,0):t?[t]:[]},Uf=function(t){return t=wi(t)[0]||Da("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return wi(e,n.querySelectorAll?n:n===t?Da("Invalid scope")||Hf.createElement("div"):t)}},im=function(t){return t.sort(function(){return .5-Math.random()})},sm=function(t){if(He(t))return t;var e=Wi(t)?t:{each:t},n=ur(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,d=i;return rn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],d=i[1]),function(f,u,g){var C=(g||e).length,p=o[C],m,x,M,v,E,y,A,w,L;if(!p){if(L=e.grid==="auto"?0:(e.grid||[1,xi])[1],!L){for(A=-xi;A<(A=g[L++].getBoundingClientRect().left)&&L<C;);L<C&&L--}for(p=o[C]=[],m=l?Math.min(L,C)*h-.5:i%L,x=L===xi?0:l?C*d/L-.5:i/L|0,A=0,w=xi,y=0;y<C;y++)M=y%L-m,v=x-(y/L|0),p[y]=E=c?Math.abs(c==="y"?v:M):Hg(M*M+v*v),E>A&&(A=E),E<w&&(w=E);i==="random"&&im(p),p.max=A-w,p.min=w,p.v=C=(parseFloat(e.amount)||parseFloat(e.each)*(L>C?C-1:c?c==="y"?C/L:L:Math.max(L,C/L))||0)*(i==="edges"?-1:1),p.b=C<0?r-C:r,p.u=Cn(e.amount||e.each)||0,n=n&&C<0?hM(n):n}return C=(p[f]-p.min)/p.max||0,Qe(p.b+(n?n(C):C)*p.v)+p.u}},Ff=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Qe(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(ps(n)?0:Cn(n))}},rm=function(t,e){var n=En(t),i,r;return!n&&Wi(t)&&(i=n=t.radius||xi,t.values?(t=wi(t.values),(r=!ps(t[0]))&&(i*=i)):t=Ff(t.increment)),Gs(e,n?He(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=xi,h=0,d=t.length,f,u;d--;)r?(f=t[d].x-a,u=t[d].y-l,f=f*f+u*u):f=Math.abs(t[d]-a),f<c&&(c=f,h=d);return h=!i||c<=i?t[h]:o,r||h===o||ps(o)?h:h+Cn(o)}:Ff(t))},om=function(t,e,n,i){return Gs(En(t)?!e:n===!0?!!(n=0):!i,function(){return En(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Z_=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},$_=function(t,e){return function(n){return t(parseFloat(n))+(e||Cn(n))}},tM=function(t,e,n){return lm(t,e,0,1,n)},am=function(t,e,n){return Gs(n,function(i){return t[~~e(i)]})},eM=function s(t,e,n){var i=e-t;return En(t)?am(t,s(0,t.length),e):Gs(n,function(r){return(i+(r-t)%i)%i+t})},nM=function s(t,e,n){var i=e-t,r=i*2;return En(t)?am(t,s(0,t.length-1),e):Gs(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},Co=function(t){return t.replace(B_,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(U_);return om(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},lm=function(t,e,n,i,r){var o=e-t,a=i-n;return Gs(r,function(l){return n+((l-t)/o*a||0)})},iM=function s(t,e,n,i){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var o=rn(t),a={},l,c,h,d,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(En(t)&&!En(e)){for(h=[],d=t.length,f=d-2,c=1;c<d;c++)h.push(s(t[c-1],t[c]));d--,r=function(g){g*=d;var C=Math.min(f,~~g);return h[C](g-C)},n=e}else i||(t=fo(En(t)?[]:{},t));if(!h){for(l in e)jf.call(a,t,l,"get",e[l]);r=function(g){return nd(g,a)||(o?t.p:t)}}}return Gs(n,r)},Og=function(t,e,n){var i=t.labels,r=xi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},ai=function(t,e,n){var i=t.vars,r=i[e],o=Be,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Os.length&&dh(),a&&(Be=a),h=l?r.apply(c,l):r.call(c),Be=o,h},_a=function(t){return zs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!mn),t.progress()<1&&ai(t,"onInterrupt"),t},uo,cm=[],hm=function(t){if(t)if(t=!t.name&&t.default||t,kf()||t.headless){var e=t.name,n=He(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Ta,render:nd,add:jf,kill:xM,modifier:vM,rawVars:0},o={targetTest:0,get:0,getSetter:yh,aliases:{},register:0};if(mo(),t!==i){if(Yn[e])return;ci(i,ci(ph(t,r),o)),fo(i.prototype,fo(r,ph(t,o))),Yn[i.prop=e]=i,t.targetTest&&(hh.push(i),Kf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Yg(e,i),t.register&&t.register(bn,i,Un)}else cm.push(t)},Le=255,Ma={aqua:[0,Le,Le],lime:[0,Le,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Le],navy:[0,0,128],white:[Le,Le,Le],olive:[128,128,0],yellow:[Le,Le,0],orange:[Le,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Le,0,0],pink:[Le,192,203],cyan:[0,Le,Le],transparent:[Le,Le,Le,0]},Ef=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Le+.5|0},um=function(t,e,n){var i=t?ps(t)?[t>>16,t>>8&Le,t&Le]:0:Ma.black,r,o,a,l,c,h,d,f,u,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ma[t])i=Ma[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Le,i&Le,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Le,t&Le]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Ng),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=Ef(l+1/3,r,o),i[1]=Ef(l,r,o),i[2]=Ef(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(zf),n&&i.length<4&&(i[3]=1),i}else i=t.match(Ng)||Ma.transparent;i=i.map(Number)}return e&&!g&&(r=i[0]/Le,o=i[1]/Le,a=i[2]/Le,d=Math.max(r,o,a),f=Math.min(r,o,a),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===r?(o-a)/u+(o<a?6:0):d===o?(a-r)/u+2:(r-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},fm=function(t){var e=[],n=[],i=-1;return t.split(ds).forEach(function(r){var o=r.match(dr)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},kg=function(t,e,n){var i="",r=(t+i).match(ds),o=e?"hsla(":"rgba(",a=0,l,c,h,d;if(!r)return t;if(r=r.map(function(f){return(f=um(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=fm(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(ds,"1").split(dr),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(ds),d=c.length-1;a<d;a++)i+=c[a]+r[a];return i+c[d]},ds=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ma)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),sM=/hsl[a]?\(/,Xf=function(t){var e=t.join(" "),n;if(ds.lastIndex=0,ds.test(e))return n=sM.test(e),t[1]=kg(t[1],n),t[0]=kg(t[0],n,fm(t[1])),!0},La,Wn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,d,f,u,g=function C(p){var m=s()-i,x=p===!0,M,v,E,y;if((m>t||m<0)&&(n+=m-e),i+=m,E=i-n,M=E-o,(M>0||x)&&(y=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,o+=M+(M>=r?0:r-M),v=1),x||(l=c(C)),v)for(u=0;u<a.length;u++)a[u](E,f,y,p)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Vg&&(!Rf&&kf()&&(Ji=Rf=window,Hf=Ji.document||{},li.gsap=bn,(Ji.gsapVersions||(Ji.gsapVersions=[])).push(bn.version),Jg(fh||Ji.GreenSockGlobals||!Ji.gsap&&Ji||{}),cm.forEach(hm)),h=typeof requestAnimationFrame!="undefined"&&requestAnimationFrame,l&&d.sleep(),c=h||function(p){return setTimeout(p,o-d.time*1e3+1|0)},La=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),La=0,c=Ta},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){r=1e3/(p||240),o=d.time*1e3+r},add:function(p,m,x){var M=m?function(v,E,y,A){p(v,E,y,A),d.remove(M)}:p;return d.remove(p),a[x?"unshift":"push"](M),mo(),M},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&u>=m&&u--},_listeners:a},d})(),mo=function(){return!La&&Wn.wake()},de={},rM=/^[\d.\-M][\d.\-,\s]/,oM=/["']/g,aM=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(oM,"").trim():+c,i=l.substr(a+1).trim();return e},lM=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},cM=function(t){var e=(t+"").split("("),n=de[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[aM(e[1])]:lM(t).split(",").map(qg)):de._CE&&rM.test(t)?de._CE("",t):n},hM=function(t){return function(e){return 1-t(1-e)}},ur=function(t,e){return t&&(He(t)?t:de[t]||cM(t))||e},gr=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Bn(t,function(a){de[a]=li[a]=r,de[o=a.toLowerCase()]=n;for(var l in r)de[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=de[a+"."+l]=r[l]}),r},dm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},bf=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/If*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*N_((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:dm(a);return r=If/r,l.config=function(c,h){return s(t,c,h)},l},Df=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:dm(n);return i.config=function(r){return s(t,r)},i};Bn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;gr(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});de.Linear.easeNone=de.none=de.Linear.easeIn;gr("Elastic",bf("in"),bf("out"),bf());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};gr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);gr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});gr("Circ",function(s){return-(Hg(1-s*s)-1)});gr("Sine",function(s){return s===1?1:-P_(s*I_)+1});gr("Back",Df("in"),Df("out"),Df());de.SteppedEase=de.steps=li.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-De;return function(a){return((i*Pa(0,o,a)|0)+r)*n}}};ba.ease=de["quad.out"];Bn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Vf+=s+","+s+"Params,"});var qf=function(t,e){this.id=R_++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Yf,this.set=e?e.getSetter:yh},Ia=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,go(this,+e.duration,1,1),this.data=e.data,Be&&(this._ctx=Be,Be.data.push(this)),La||Wn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,go(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(mo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Mh(this,n),!r._dp||r.parent||$g(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Yi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===De||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Xg(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Fg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Fg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?po(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-De?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?gh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-De?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Pa(-Math.abs(this._delay),a,r),i!==!1),_h(this),K_(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{mo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==De,o;if(r)for(this._tTime-=De,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+De){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Qe(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Yi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Xn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?gh(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=k_);var i=mn;return mn=n,Wf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),mn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Qg(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Qg(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(vi(this,n),Xn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Xn(i)),this._dur||(this._zTime=-De),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-De:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-De,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-De)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=He(n)?n:jg,l=function(){var h=i.then;i.then=null,r&&r(),He(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){_a(this)},s})();ci(Ia.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-De,_prom:0,_ps:!1,_rts:1});var Sn=(function(s){Gg(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Xn(n.sortChildren),Oe&&Yi(n.parent||Oe,fs(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&tm(fs(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return Sa(0,arguments,this),this},e.from=function(i,r,o){return Sa(1,arguments,this),this},e.fromTo=function(i,r,o,a){return Sa(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,ya(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ye(i,r,vi(this,o),1),this},e.call=function(i,r,o){return Yi(this,Ye.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Ye(i,o,vi(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,ya(o).immediateRender=Xn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,d){return a.startAt=o,ya(a).immediateRender=Xn(a.immediateRender),this.staggerTo(i,r,a,l,c,h,d)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Qe(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,u,g,C,p,m,x,M,v,E,y,A;if(this!==Oe&&h>l&&i>=0&&(h=l),h!==this._tTime||o||d){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),f=h,v=this._start,M=this._ts,m=!M,d&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(y=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,o);if(f=Qe(h%p),h===l?(C=this._repeat,f=c):(E=Qe(h/p),C=~~E,C&&C===E&&(f=c,C--),f>c&&(f=c)),E=po(this._tTime,p),!a&&this._tTime&&E!==C&&this._tTime-E*p-this._dur<=0&&(E=C),y&&C&1&&(f=c-f,A=1),C!==E&&!this._lock){var w=y&&E&1,L=w===(y&&C&1);if(C<E&&(w=!w),a=w?0:h%c?c:h,this._lock=1,this.render(a||(A?0:Qe(C*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!A&&(this.invalidate()._lock=1,E=C),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,L&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!A&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=W_(this,Qe(a),Qe(f)),x&&(h-=f-(f=x._start))),this._tTime=h,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!E&&(ai(this,"onStart"),this._tTime!==h))return this;if(f>=a&&i>=0)for(u=this._first;u;){if(g=u._next,(u._act||f>=u._start)&&u._ts&&x!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,r,o),f!==this._time||!this._ts&&!m){x=0,g&&(h+=this._zTime=-De);break}}u=g}else{u=this._last;for(var D=i<0?i:f;u;){if(g=u._prev,(u._act||D<=u._end)&&u._ts&&x!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(D-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(D-u._start)*u._ts,r,o||mn&&Wf(u)),f!==this._time||!this._ts&&!m){x=0,g&&(h+=this._zTime=D?-De:De);break}}u=g}}if(x&&!r&&(this.pause(),x.render(f>=a?0:-De)._zTime=f>=a?1:-1,this._ts))return this._start=v,_h(this),this.render(i,r,o);this._onUpdate&&!r&&ai(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&zs(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(ai(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(ps(r)||(r=vi(this,r,i)),!(i instanceof Ia)){if(En(i))return i.forEach(function(a){return o.add(a,r)}),this;if(rn(i))return this.addLabel(i,r);if(He(i))i=Ye.delayedCall(0,i);else return this}return this!==i?Yi(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-xi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ye?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return rn(i)?this.removeLabel(i):He(i)?this.killTweensOf(i):(i.parent===this&&wh(this,i),i===this._recent&&(this._recent=this._last),hr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Qe(Wn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=vi(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=Ye.delayedCall(0,r||Ta,o);return a.data="isPause",this._hasPause=1,Yi(this,a,vi(this,i))},e.removePause=function(i){var r=this._first;for(i=vi(this,i);r;)r._start===i&&r.data==="isPause"&&zs(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Qs!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=wi(i),l=this._first,c=ps(r),h;l;)l instanceof Ye?z_(l._targets,a)&&(c?(!Qs||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=vi(o,i),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,g=Ye.to(o,ci({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||De,onStart:function(){if(o.pause(),!u){var p=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&go(g,p,0,1).render(g._time,!0,!0),u=1}h&&h.apply(g,d||[])}},r));return f?g.render(0):g},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,ci({startAt:{time:vi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Og(this,vi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Og(this,vi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+De)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Qe(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return hr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),hr(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=xi,c,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Yi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Qe(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;go(o,o===Oe&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Oe._ts&&(Xg(Oe,gh(i,Oe)),Wg=Wn.frame),Wn.frame>=Bg){Bg+=qn.autoSleep||120;var r=Oe._first;if((!r||!r._ts)&&qn.autoSleep&&Wn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Wn.sleep()}}},t})(Ia);ci(Sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var uM=function(t,e,n,i,r,o,a){var l=new Un(this._pt,t,e,0,1,ed,null,r),c=0,h=0,d,f,u,g,C,p,m,x;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=Co(i)),o&&(x=[n,i],o(x,t,e),n=x[0],i=x[1]),f=n.match(yf)||[];d=yf.exec(i);)g=d[0],C=i.substring(c,d.index),u?u=(u+1)%5:C.substr(-5)==="rgba("&&(u=1),g!==f[h++]&&(p=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:C||h===1?C:",",s:p,c:g.charAt(1)==="="?pr(p,g)-p:parseFloat(g)-p,m:u&&u<4?Math.round:0},c=yf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Gf.test(i)||m)&&(l.e=0),this._pt=l,l},jf=function(t,e,n,i,r,o,a,l,c,h){He(i)&&(i=i(r||0,t,o));var d=t[e],f=n!=="get"?n:He(d)?c?t[e.indexOf("set")||!He(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,u=He(d)?c?mM:gm:td,g;if(rn(i)&&(~i.indexOf("random(")&&(i=Co(i)),i.charAt(1)==="="&&(g=pr(f,i)+(Cn(f)||0),(g||g===0)&&(i=g))),!h||f!==i||Qf)return!isNaN(f*i)&&i!==""?(g=new Un(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?AM:mm,0,u),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!d&&!(e in t)&&xh(e,i),uM.call(this,t,e,f,i,u,l||qn.stringFilter,c))},fM=function(t,e,n,i,r){if(He(t)&&(t=Ea(t,r,e,n,i)),!Wi(t)||t.style&&t.nodeType||En(t)||Kg(t))return rn(t)?Ea(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Ea(t[a],r,e,n,i);return o},Zf=function(t,e,n,i,r,o){var a,l,c,h;if(Yn[t]&&(a=new Yn[t]).init(r,a.rawVars?e[t]:fM(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new Un(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==uo))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Qs,Qf,$f=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,f=i.keyframes,u=i.autoRevert,g=t._dur,C=t._startAt,p=t._targets,m=t.parent,x=m&&m.data==="nested"?m.vars.targets:p,M=t._overwrite==="auto"&&!Of,v=t.timeline,E=i.easeReverse||d,y,A,w,L,D,P,N,V,I,z,X,Q,at;if(v&&(!f||!r)&&(r="none"),t._ease=ur(r,ba.ease),t._rEase=E&&(ur(E)||t._ease),t._from=!v&&!!i.runBackwards,t._from&&(t.ratio=1),!v||f&&!i.stagger){if(V=p[0]?ks(p[0]).harness:0,Q=V&&i[V.prop],y=ph(i,Kf),C&&(C._zTime<0&&C.progress(1),e<0&&h&&a&&!u?C.render(-1,!0):C.revert(h&&g?ch:O_),C._lazy=0),o){if(zs(t._startAt=Ye.set(p,ci({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!C&&Xn(l),startAt:null,delay:0,onUpdate:c&&function(){return ai(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(mn||!a&&!u)&&t._startAt.revert(ch),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&g&&!C){if(e&&(a=!1),w=ci({overwrite:!1,data:"isFromStart",lazy:a&&!C&&Xn(l),immediateRender:a,stagger:0,parent:m},y),Q&&(w[V.prop]=Q),zs(t._startAt=Ye.set(p,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(mn?t._startAt.revert(ch):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,De,De);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&Xn(l)||l&&!g,A=0;A<p.length;A++){if(D=p[A],N=D._gsap||Jf(p)[A]._gsap,t._ptLookup[A]=z={},Pf[N.id]&&Os.length&&dh(),X=x===p?A:x.indexOf(D),V&&(I=new V).init(D,Q||y,t,X,x)!==!1&&(t._pt=L=new Un(t._pt,D,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(J){z[J]=L}),I.priority&&(P=1)),!V||Q)for(w in y)Yn[w]&&(I=Zf(w,y,t,X,D,x))?I.priority&&(P=1):z[w]=L=jf.call(t,D,w,"get",y[w],X,x,0,i.stringFilter);t._op&&t._op[A]&&t.kill(D,t._op[A]),M&&t._pt&&(Qs=t,Oe.killTweensOf(D,z,t.globalTime(e)),at=!t.parent,Qs=0),t._pt&&l&&(Pf[N.id]=1)}P&&id(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!at,f&&e<=0&&v.render(xi,!0,!0)},dM=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,f,u;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,u=t._targets.length;u--;){if(h=f[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Qf=1,t.vars[e]="+=0",$f(t,a),Qf=0,l?Da(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,d.e&&(d.e=Ke(n)+Cn(d.e)),d.b&&(d.b=h.s+Cn(d.b))},pM=function(t,e){var n=t[0]?ks(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=fo({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},gM=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(En(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Ea=function(t,e,n,i,r){return He(t)?t.call(e,n,i,r):rn(t)&&~t.indexOf("random(")?Co(t):t},Ch=Vf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",pm={};Bn(Ch+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return pm[s]=1});Ch=Ch.split(",");var Ye=(function(s){Gg(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:ya(i))||this;var l=a.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,g=l.keyframes,C=l.defaults,p=l.scrollTrigger,m=i.parent||Oe,x=(En(n)||Kg(n)?ps(n[0]):"length"in i)?[n]:wi(n),M,v,E,y,A,w,L,D;if(a._targets=x.length?Jf(x):Da("GSAP target "+n+" not found. https://gsap.com",!qn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,g||f||lh(c)||lh(h)){i=a.vars;var P=i.easeReverse||i.yoyoEase;if(M=a.timeline=new Sn({data:"nested",defaults:C||{},targets:m&&m.data==="nested"?m.vars.targets:x}),M.kill(),M.parent=M._dp=fs(a),M._start=0,f||lh(c)||lh(h)){if(y=x.length,L=f&&sm(f),Wi(f))for(A in f)~Ch.indexOf(A)&&(D||(D={}),D[A]=f[A]);for(v=0;v<y;v++)E=ph(i,pm),E.stagger=0,P&&(E.easeReverse=P),D&&fo(E,D),w=x[v],E.duration=+Ea(c,fs(a),v,w,x),E.delay=(+Ea(h,fs(a),v,w,x)||0)-a._delay,!f&&y===1&&E.delay&&(a._delay=h=E.delay,a._start+=h,E.delay=0),M.to(w,E,L?L(v,w,x):0),M._ease=de.none;M.duration()?c=h=0:a.timeline=0}else if(g){ya(ci(M.vars.defaults,{ease:"none"})),M._ease=ur(g.ease||i.ease||"none");var N=0,V,I,z;if(En(g))g.forEach(function(X){return M.to(x,X,">")}),M.duration();else{E={};for(A in g)A==="ease"||A==="easeEach"||gM(A,g[A],E,g.easeEach);for(A in E)for(V=E[A].sort(function(X,Q){return X.t-Q.t}),N=0,v=0;v<V.length;v++)I=V[v],z={ease:I.e,duration:(I.t-(v?V[v-1].t:0))/100*c},z[A]=I.v,M.to(x,z,N),N+=z.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return u===!0&&!Of&&(Qs=fs(a),Oe.killTweensOf(x),Qs=0),Yi(m,fs(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!g&&a._start===Qe(m._time)&&Xn(d)&&V_(fs(a))&&m.data!=="nested")&&(a._tTime=-De,a.render(Math.max(0,-h)||0)),p&&tm(fs(a),p),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-De&&!h?l:i<De?0:i,f,u,g,C,p,m,x,M;if(!c)Y_(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,M=this.timeline,this._repeat){if(C=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(C*100+i,r,o);if(f=Qe(d%C),d===l?(g=this._repeat,f=c):(p=Qe(d/C),g=~~p,g&&g===p?(f=c,g--):f>c&&(f=c)),m=this._yoyo&&g&1,m&&(f=c-f),p=po(this._tTime,C),f===a&&!o&&this._initted&&g===p)return this._tTime=d,this;g!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&f!==C&&this._initted&&(this._lock=o=1,this.render(Qe(C*g),!0).invalidate()._lock=0)}if(!this._initted){if(em(this,h?i:f,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var E=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(v?-1:1)/E:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(f/c);if(this._from&&(this.ratio=x=1-x),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!p&&(ai(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(x,u.d),u=u._next;M&&M.render(i<0?i:M._dur*M._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Nf(this,i,r,o),ai(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&ai(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&Nf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&zs(this,1),!r&&!(h&&!a)&&(d||a||m)&&(ai(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){La||Wn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||$f(this,c),h=this._ease(c/this._dur),dM(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(Mh(this,0),this.parent||Zg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?_a(this):this.scrollTrigger&&this.scrollTrigger.kill(!!mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Qs&&Qs.vars.overwrite!==!0)._first||_a(this),this.parent&&o!==this.timeline.totalDuration()&&go(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?wi(i):a,c=this._ptLookup,h=this._pt,d,f,u,g,C,p,m;if((!r||r==="all")&&H_(a,l))return r==="all"&&(this._pt=0),_a(this);for(d=this._op=this._op||[],r!=="all"&&(rn(r)&&(C={},Bn(r,function(x){return C[x]=1}),r=C),r=pM(a,r)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],r==="all"?(d[m]=r,g=f,u={}):(u=d[m]=d[m]||{},g=r);for(C in g)p=f&&f[C],p&&((!("kill"in p.d)||p.d.kill(C)===!0)&&wh(this,p,"_pt"),delete f[C]),u!=="all"&&(u[C]=1)}return this._initted&&!this._pt&&h&&_a(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Sa(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return Sa(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Oe.killTweensOf(i,r,o)},t})(Ia);ci(Ye.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Bn("staggerTo,staggerFrom,staggerFromTo",function(s){Ye[s]=function(){var t=new Sn,e=Bf.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var td=function(t,e,n){return t[e]=n},gm=function(t,e,n){return t[e](n)},mM=function(t,e,n,i){return t[e](i.fp,n)},CM=function(t,e,n){return t.setAttribute(e,n)},yh=function(t,e){return He(t[e])?gm:vh(t[e])&&t.setAttribute?CM:td},mm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},AM=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ed=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},nd=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},vM=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},xM=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?wh(this,e,"_pt"):e.dep||(n=1),e=i;return!n},wM=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},id=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Un=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||mm,this.d=l||this,this.set=c||td,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=wM,this.m=n,this.mt=r,this.tween=i},s})();Bn(Vf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Kf[s]=1});li.TweenMax=li.TweenLite=Ye;li.TimelineLite=li.TimelineMax=Sn;Oe=new Sn({sortChildren:!1,defaults:ba,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});qn.stringFilter=Xf;var fr=[],uh={},_M=[],zg=0,MM=0,Tf=function(t){return(uh[t]||_M).map(function(e){return e()})},Ra=function(){var t=Date.now(),e=[];t-zg>2&&(Tf("matchMediaInit"),fr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Ji.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Tf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),zg=t,Tf("matchMedia"))},Cm=(function(){function s(e,n){this.selector=n&&Uf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=MM++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){He(n)&&(r=i,i=n,n=He);var o=this,a=function(){var c=Be,h=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=Uf(r)),Be=o,d=i.apply(o,arguments),He(d)&&o._r.push(d),Be=c,o.selector=h,o.isReverted=!1,d};return o.last=a,n===He?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Be;Be=null,n(this),Be=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Ye&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Sn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ye)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=fr.length;o--;)fr[o].id===this.id&&fr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ra):a.removeEventListener("change",Ra)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),yM=(function(){function s(e){this.contexts=[],this.scope=e,Be&&Be.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){Wi(n)||(n={matches:n});var o=new Cm(0,r||this.scope),a=o.conditions={},l,c,h;Be&&!o.selector&&(o.selector=Be.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Ji.matchMedia(n[c]),l&&(fr.indexOf(o)<0&&fr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Ra):l.addEventListener("change",Ra),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Ah={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return hm(i)})},timeline:function(t){return new Sn(t)},getTweensOf:function(t,e){return Oe.getTweensOf(t,e)},getProperty:function(t,e,n,i){rn(t)&&(t=wi(t)[0]);var r=ks(t||{}).get,o=n?jg:qg;return n==="native"&&(n=""),t&&(e?o((Yn[e]&&Yn[e].get||r)(t,e,n,i)):function(a,l,c){return o((Yn[a]&&Yn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=wi(t),t.length>1){var i=t.map(function(h){return bn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}t=t[0]||{};var o=Yn[e],a=ks(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var d=new o;uo._pt=0,d.init(t,n?h+n:h,uo,0,[t]),d.render(1,d),uo._pt&&nd(1,uo)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=bn.to(t,ci((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Oe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ur(t.ease,ba.ease)),Ug(ba,t||{})},config:function(t){return Ug(qn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Yn[a]&&!li[a]&&Da(e+" effect requires "+a+" plugin.")}),Sf[e]=function(a,l,c){return n(wi(a),ci(l||{},r),c)},o&&(Sn.prototype[e]=function(a,l,c){return this.add(Sf[e](a,Wi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){de[t]=ur(e)},parseEase:function(t,e){return arguments.length?ur(t,e):de},getById:function(t){return Oe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Sn(t),i,r;for(n.smoothChildTiming=Xn(t.smoothChildTiming),Oe.remove(n),n._dp=0,n._time=n._tTime=Oe._time,i=Oe._first;i;)r=i._next,(e||!(!i._dur&&i instanceof Ye&&i.vars.onComplete===i._targets[0]))&&Yi(n,i,i._start-i._delay),i=r;return Yi(Oe,n,0),n},context:function(t,e){return t?new Cm(t,e):Be},matchMedia:function(t){return new yM(t)},matchMediaRefresh:function(){return fr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Ra()},addEventListener:function(t,e){var n=uh[t]||(uh[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=uh[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:eM,wrapYoyo:nM,distribute:sm,random:om,snap:rm,normalize:tM,getUnit:Cn,clamp:q_,splitColor:um,toArray:wi,selector:Uf,mapRange:lm,pipe:Z_,unitize:$_,interpolate:iM,shuffle:im},install:Jg,effects:Sf,ticker:Wn,updateRoot:Sn.updateRoot,plugins:Yn,globalTimeline:Oe,core:{PropTween:Un,globals:Yg,Tween:Ye,Timeline:Sn,Animation:Ia,getCache:ks,_removeLinkedListItem:wh,reverting:function(){return mn},context:function(t){return t&&Be&&(Be.data.push(t),t._ctx=Be),Be},suppressOverwrites:function(t){return Of=t}}};Bn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Ah[s]=Ye[s]});Wn.add(Sn.updateRoot);uo=Ah.to({},{duration:0});var SM=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},EM=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=SM(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},Lf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(rn(r)&&(l={},Bn(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}EM(a,r)}}}},bn=Ah.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)mn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Lf("roundProps",Ff),Lf("modifiers"),Lf("snap",rm))||Ah;Ye.version=Sn.version=bn.version="3.15.1";Vg=1;kf()&&mo();var bM=de.Power0,DM=de.Power1,TM=de.Power2,LM=de.Power3,IM=de.Power4,RM=de.Linear,PM=de.Quad,NM=de.Cubic,BM=de.Quart,UM=de.Quint,FM=de.Strong,QM=de.Elastic,OM=de.Back,kM=de.SteppedEase,zM=de.Bounce,GM=de.Sine,HM=de.Expo,KM=de.Circ;var Am,Hs,vo,cd,vr,VM,vm,hd,JM=function(){return typeof window!="undefined"},ms={},Ar=180/Math.PI,xo=Math.PI/180,Ao=Math.atan2,xm=1e8,ud=/([A-Z])/g,YM=/(left|right|width|margin|padding|x)/i,WM=/[\s,\(]\S/,Xi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},rd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},XM=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},qM=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},jM=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ZM=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Dm=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Tm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},$M=function(t,e,n){return t.style[e]=n},ty=function(t,e,n){return t.style.setProperty(e,n)},ey=function(t,e,n){return t._gsap[e]=n},ny=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},iy=function(t,e,n,i,r){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},sy=function(t,e,n,i,r){var o=t._gsap;o[e]=n,o.renderTransform(r,o)},ke="transform",jn=ke+"Origin",ry=function s(t,e){var n=this,i=this.target,r=i.style,o=i._gsap;if(t in ms&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Xi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=gs(i,a)}):this.tfm[t]=o.x?o[t]:gs(i,t),t===jn&&(this.tfm.zOrigin=o.zOrigin);else return Xi.transform.split(",").forEach(function(a){return s.call(n,a,e)});if(this.props.indexOf(ke)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(jn,e,"")),t=ke}(r||e)&&this.props.push(t,e,r[t])},Lm=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},oy=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(ud,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=hd(),(!r||!r.isStart)&&!n[ke]&&(Lm(n),i.zOrigin&&n[jn]&&(n[jn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Im=function(t,e){var n={target:t,props:[],revert:oy,save:ry};return t._gsap||bn.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Rm,od=function(t,e){var n=Hs.createElementNS?Hs.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Hs.createElement(t);return n&&n.style?n:Hs.createElement(t)},hi=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(ud,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,wo(e)||e,1)||""},wm="O,Moz,ms,Ms,Webkit".split(","),wo=function(t,e,n){var i=e||vr,r=i.style,o=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(wm[o]+t in r););return o<0?null:(o===3?"ms":o>=0?wm[o]:"")+t},ad=function(){JM()&&window.document&&(Am=window,Hs=Am.document,vo=Hs.documentElement,vr=od("div")||{style:{}},VM=od("div"),ke=wo(ke),jn=ke+"Origin",vr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Rm=!!wo("perspective"),hd=bn.core.reverting,cd=1)},_m=function(t){var e=t.ownerSVGElement,n=od("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),vo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),vo.removeChild(n),r},Mm=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Pm=function(t){var e,n;try{e=t.getBBox()}catch{e=_m(t),n=1}return e&&(e.width||e.height)||n||(e=_m(t)),e&&!e.width&&!e.x&&!e.y?{x:+Mm(t,["x","cx","x1"])||0,y:+Mm(t,["y","cy","y1"])||0,width:0,height:0}:e},Nm=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Pm(t))},Vs=function(t,e){if(e){var n=t.style,i;e in ms&&e!==jn&&(e=ke),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(ud,"-$1").toLowerCase())):n.removeAttribute(e)}},Ks=function(t,e,n,i,r,o){var a=new Un(t._pt,e,n,0,1,o?Tm:Dm);return t._pt=a,a.b=i,a.e=r,t._props.push(n),a},ym={deg:1,rad:1,turn:1},ay={grid:1,flex:1},Js=function s(t,e,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=vr.style,l=YM.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",u=i==="%",g,C,p,m;if(i===o||!r||ym[i]||ym[o])return r;if(o!=="px"&&!f&&(r=s(t,e,n,"px")),m=t.getCTM&&Nm(t),(u||o==="%")&&(ms[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[h],Ke(u?r/g*d:r/100*g);if(a[l?"width":"height"]=d+(f?o:i),C=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(C=(t.ownerSVGElement||{}).parentNode),(!C||C===Hs||!C.appendChild)&&(C=Hs.body),p=C._gsap,p&&u&&p.width&&l&&p.time===Wn.time&&!p.uncache)return Ke(r/p.width*d);if(u&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=d+i,g=t[h],x?t.style[e]=x:Vs(t,e)}else(u||o==="%")&&!ay[hi(C,"display")]&&(a.position=hi(t,"position")),C===t&&(a.position="static"),C.appendChild(vr),g=vr[h],C.removeChild(vr),a.position="absolute";return l&&u&&(p=ks(C),p.time=Wn.time,p.width=C[h]),Ke(f?g*r/d:g&&r?d/g*r:0)},gs=function(t,e,n,i){var r;return cd||ad(),e in Xi&&e!=="transform"&&(e=Xi[e],~e.indexOf(",")&&(e=e.split(",")[0])),ms[e]&&e!=="transform"?(r=Ua(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Eh(hi(t,jn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Sh[e]&&Sh[e](t,e,n)||hi(t,e)||Yf(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Js(t,e,r,n)+n:r},ly=function(t,e,n,i){if(!n||n==="none"){var r=wo(e,t,1),o=r&&hi(t,r,1);o&&o!==n?(e=r,n=o):e==="borderColor"&&(n=hi(t,"borderTopColor"))}var a=new Un(this._pt,t.style,e,0,1,ed),l=0,c=0,h,d,f,u,g,C,p,m,x,M,v,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=hi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(C=t.style[e],t.style[e]=i,i=hi(t,e)||i,C?t.style[e]=C:Vs(t,e)),h=[n,i],Xf(h),n=h[0],i=h[1],f=n.match(dr)||[],E=i.match(dr)||[],E.length){for(;d=dr.exec(i);)p=d[0],x=i.substring(l,d.index),g?g=(g+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(g=1),p!==(C=f[c++]||"")&&(u=parseFloat(C)||0,v=C.substr((u+"").length),p.charAt(1)==="="&&(p=pr(u,p)+v),m=parseFloat(p),M=p.substr((m+"").length),l=dr.lastIndex-M.length,M||(M=M||qn.units[e]||v,l===i.length&&(i+=M,a.e+=M)),v!==M&&(u=Js(t,e,C,M)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:u,c:m-u,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Tm:Dm;return Gf.test(i)&&(a.e=0),this._pt=a,a},Sm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},cy=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Sm[n]||n,e[1]=Sm[i]||i,e.join(" ")},hy=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],ms[a]&&(l=1,a=a==="transformOrigin"?jn:ke),Vs(n,a);l&&(Vs(n,ke),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ua(n,1),o.uncache=1,Lm(i)))}},Sh={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Un(t._pt,e,n,0,0,hy);return o.u=i,o.pr=-10,o.tween=r,t._props.push(n),1}}},Ba=[1,0,0,1,0,0],Bm={},Um=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Em=function(t){var e=hi(t,ke);return Um(e)?Ba:e.substr(7).match(zf).map(Ke)},fd=function(t,e){var n=t._gsap||ks(t),i=t.style,r=Em(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Ba:r):(r===Ba&&!t.offsetParent&&t!==vo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,vo.appendChild(t)),r=Em(t),l?i.display=l:Vs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):vo.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},ld=function(t,e,n,i,r,o){var a=t._gsap,l=r||fd(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,u=l[0],g=l[1],C=l[2],p=l[3],m=l[4],x=l[5],M=e.split(" "),v=parseFloat(M[0])||0,E=parseFloat(M[1])||0,y,A,w,L;n?l!==Ba&&(A=u*p-g*C)&&(w=v*(p/A)+E*(-C/A)+(C*x-p*m)/A,L=v*(-g/A)+E*(u/A)-(u*x-g*m)/A,v=w,E=L):(y=Pm(t),v=y.x+(~M[0].indexOf("%")?v/100*y.width:v),E=y.y+(~(M[1]||M[0]).indexOf("%")?E/100*y.height:E)),i||i!==!1&&a.smooth?(m=v-c,x=E-h,a.xOffset=d+(m*u+x*C)-m,a.yOffset=f+(m*g+x*p)-x):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=E,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[jn]="0px 0px",o&&(Ks(o,a,"xOrigin",c,v),Ks(o,a,"yOrigin",h,E),Ks(o,a,"xOffset",d,a.xOffset),Ks(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",v+" "+E)},Ua=function(t,e){var n=t._gsap||new qf(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=hi(t,jn)||"0",h,d,f,u,g,C,p,m,x,M,v,E,y,A,w,L,D,P,N,V,I,z,X,Q,at,J,T,ot,yt,zt,$,gt;return h=d=f=C=p=m=x=M=v=0,u=g=1,n.svg=!!(t.getCTM&&Nm(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[ke]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ke]!=="none"?l[ke]:"")),i.scale=i.rotate=i.translate="none"),A=fd(t,n.svg),n.svg&&(n.uncache?(at=t.getBBox(),c=n.xOrigin-at.x+"px "+(n.yOrigin-at.y)+"px",Q=""):Q=!e&&t.getAttribute("data-svg-origin"),ld(t,Q||c,!!Q||n.originIsAbsolute,n.smooth!==!1,A)),E=n.xOrigin||0,y=n.yOrigin||0,A!==Ba&&(P=A[0],N=A[1],V=A[2],I=A[3],h=z=A[4],d=X=A[5],A.length===6?(u=Math.sqrt(P*P+N*N),g=Math.sqrt(I*I+V*V),C=P||N?Ao(N,P)*Ar:0,x=V||I?Ao(V,I)*Ar+C:0,x&&(g*=Math.abs(Math.cos(x*xo))),n.svg&&(h-=E-(E*P+y*V),d-=y-(E*N+y*I))):(gt=A[6],zt=A[7],T=A[8],ot=A[9],yt=A[10],$=A[11],h=A[12],d=A[13],f=A[14],w=Ao(gt,yt),p=w*Ar,w&&(L=Math.cos(-w),D=Math.sin(-w),Q=z*L+T*D,at=X*L+ot*D,J=gt*L+yt*D,T=z*-D+T*L,ot=X*-D+ot*L,yt=gt*-D+yt*L,$=zt*-D+$*L,z=Q,X=at,gt=J),w=Ao(-V,yt),m=w*Ar,w&&(L=Math.cos(-w),D=Math.sin(-w),Q=P*L-T*D,at=N*L-ot*D,J=V*L-yt*D,$=I*D+$*L,P=Q,N=at,V=J),w=Ao(N,P),C=w*Ar,w&&(L=Math.cos(w),D=Math.sin(w),Q=P*L+N*D,at=z*L+X*D,N=N*L-P*D,X=X*L-z*D,P=Q,z=at),p&&Math.abs(p)+Math.abs(C)>359.9&&(p=C=0,m=180-m),u=Ke(Math.sqrt(P*P+N*N+V*V)),g=Ke(Math.sqrt(X*X+gt*gt)),w=Ao(z,X),x=Math.abs(w)>2e-4?w*Ar:0,v=$?1/($<0?-$:$):0),n.svg&&(Q=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Um(hi(t,ke)),Q&&t.setAttribute("transform",Q))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(u*=-1,x+=C<=0?180:-180,C+=C<=0?180:-180):(g*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Ke(u),n.scaleY=Ke(g),n.rotation=Ke(C)+a,n.rotationX=Ke(p)+a,n.rotationY=Ke(m)+a,n.skewX=x+a,n.skewY=M+a,n.transformPerspective=v+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[jn]=Eh(c)),n.xOffset=n.yOffset=0,n.force3D=qn.force3D,n.renderTransform=n.svg?fy:Rm?Fm:uy,n.uncache=0,n},Eh=function(t){return(t=t.split(" "))[0]+" "+t[1]},sd=function(t,e,n){var i=Cn(e);return Ke(parseFloat(e)+parseFloat(Js(t,"x",n+"px",i)))+i},uy=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Fm(t,e)},mr="0deg",Na="0px",Cr=") ",Fm=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,f=n.skewX,u=n.skewY,g=n.scaleX,C=n.scaleY,p=n.transformPerspective,m=n.force3D,x=n.target,M=n.zOrigin,v="",E=m==="auto"&&t&&t!==1||m===!0;if(M&&(d!==mr||h!==mr)){var y=parseFloat(h)*xo,A=Math.sin(y),w=Math.cos(y),L;y=parseFloat(d)*xo,L=Math.cos(y),o=sd(x,o,A*L*-M),a=sd(x,a,-Math.sin(y)*-M),l=sd(x,l,w*L*-M+M)}p!==Na&&(v+="perspective("+p+Cr),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(E||o!==Na||a!==Na||l!==Na)&&(v+=l!==Na||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Cr),c!==mr&&(v+="rotate("+c+Cr),h!==mr&&(v+="rotateY("+h+Cr),d!==mr&&(v+="rotateX("+d+Cr),(f!==mr||u!==mr)&&(v+="skew("+f+", "+u+Cr),(g!==1||C!==1)&&(v+="scale("+g+", "+C+Cr),x.style[ke]=v||"translate(0, 0)"},fy=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,f=n.scaleY,u=n.target,g=n.xOrigin,C=n.yOrigin,p=n.xOffset,m=n.yOffset,x=n.forceCSS,M=parseFloat(o),v=parseFloat(a),E,y,A,w,L;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=xo,c*=xo,E=Math.cos(l)*d,y=Math.sin(l)*d,A=Math.sin(l-c)*-f,w=Math.cos(l-c)*f,c&&(h*=xo,L=Math.tan(c-h),L=Math.sqrt(1+L*L),A*=L,w*=L,h&&(L=Math.tan(h),L=Math.sqrt(1+L*L),E*=L,y*=L)),E=Ke(E),y=Ke(y),A=Ke(A),w=Ke(w)):(E=d,w=f,y=A=0),(M&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(M=Js(u,"x",o,"px"),v=Js(u,"y",a,"px")),(g||C||p||m)&&(M=Ke(M+g-(g*E+C*A)+p),v=Ke(v+C-(g*y+C*w)+m)),(i||r)&&(L=u.getBBox(),M=Ke(M+i/100*L.width),v=Ke(v+r/100*L.height)),L="matrix("+E+","+y+","+A+","+w+","+M+","+v+")",u.setAttribute("transform",L),x&&(u.style[ke]=L)},dy=function(t,e,n,i,r){var o=360,a=rn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Ar:1),c=l-i,h=i+c+"deg",d,f;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*xm)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*xm)%o-~~(c/o)*o)),t._pt=f=new Un(t._pt,e,n,i,c,XM),f.e=h,f.u="deg",t._props.push(n),f},bm=function(t,e){for(var n in e)t[n]=e[n];return t},py=function(t,e,n){var i=bm({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,d,f,u,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[ke]=e,a=Ua(n,1),Vs(n,ke),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ke],o[ke]=e,a=Ua(n,1),o[ke]=c);for(l in ms)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(u=Cn(c),g=Cn(h),d=u!==g?Js(n,l,c,g):parseFloat(c),f=parseFloat(h),t._pt=new Un(t._pt,a,l,d,f-d,rd),t._pt.u=g||0,t._props.push(l));bm(a,i)};Bn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",o=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(a){return t<2?s+a:"border"+a+s});Sh[t>1?"border"+s:s]=function(a,l,c,h,d){var f,u;if(arguments.length<4)return f=o.map(function(g){return gs(a,g,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},o.forEach(function(g,C){return u[g]=f[C]=f[C]||f[(C-1)/2|0]}),a.init(l,u,d)}});var dd={name:"css",register:ad,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var o=this._props,a=t.style,l=n.vars.startAt,c,h,d,f,u,g,C,p,m,x,M,v,E,y,A,w,L;cd||ad(),this.styles=this.styles||Im(t),w=this.styles.props,this.tween=n;for(C in e)if(C!=="autoRound"&&(h=e[C],!(Yn[C]&&Zf(C,e,n,i,t,r)))){if(u=typeof h,g=Sh[C],u==="function"&&(h=h.call(n,i,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Co(h)),g)g(this,t,C,h,n)&&(A=1);else if(C.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(C)+"").trim(),h+="",ds.lastIndex=0,ds.test(c)||(p=Cn(c),m=Cn(h),m?p!==m&&(c=Js(t,C,c,m)+m):p&&(h+=p)),this.add(a,"setProperty",c,h,i,r,0,0,C),o.push(C),w.push(C,0,a[C]);else if(u!=="undefined"){if(l&&C in l?(c=typeof l[C]=="function"?l[C].call(n,i,t,r):l[C],rn(c)&&~c.indexOf("random(")&&(c=Co(c)),Cn(c+"")||c==="auto"||(c+=qn.units[C]||Cn(gs(t,C))||""),(c+"").charAt(1)==="="&&(c=gs(t,C))):c=gs(t,C),f=parseFloat(c),x=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),d=parseFloat(h),C in Xi&&(C==="autoAlpha"&&(f===1&&gs(t,"visibility")==="hidden"&&d&&(f=0),w.push("visibility",0,a.visibility),Ks(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),C!=="scale"&&C!=="transform"&&(C=Xi[C],~C.indexOf(",")&&(C=C.split(",")[0]))),M=C in ms,M){if(this.styles.save(C),L=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=hi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var D=t.style.perspective;t.style.perspective=h,h=hi(t,"perspective"),D?t.style.perspective=D:Vs(t,"perspective")}d=parseFloat(h)}if(v||(E=t._gsap,E.renderTransform&&!e.parseTransform||Ua(t,e.parseTransform),y=e.smoothOrigin!==!1&&E.smooth,v=this._pt=new Un(this._pt,a,ke,0,1,E.renderTransform,E,0,-1),v.dep=1),C==="scale")this._pt=new Un(this._pt,E,"scaleY",E.scaleY,(x?pr(E.scaleY,x+d):d)-E.scaleY||0,rd),this._pt.u=0,o.push("scaleY",C),C+="X";else if(C==="transformOrigin"){w.push(jn,0,a[jn]),h=cy(h),E.svg?ld(t,h,0,y,0,this):(m=parseFloat(h.split(" ")[2])||0,m!==E.zOrigin&&Ks(this,E,"zOrigin",E.zOrigin,m),Ks(this,a,C,Eh(c),Eh(h)));continue}else if(C==="svgOrigin"){ld(t,h,1,y,0,this);continue}else if(C in Bm){dy(this,E,C,f,x?pr(f,x+h):h);continue}else if(C==="smoothOrigin"){Ks(this,E,"smooth",E.smooth,h);continue}else if(C==="force3D"){E[C]=h;continue}else if(C==="transform"){py(this,h,t);continue}}else C in a||(C=wo(C)||C);if(M||(d||d===0)&&(f||f===0)&&!WM.test(h)&&C in a)p=(c+"").substr((f+"").length),d||(d=0),m=Cn(h)||(C in qn.units?qn.units[C]:p),p!==m&&(f=Js(t,C,c,m)),this._pt=new Un(this._pt,M?E:a,C,f,(x?pr(f,x+d):d)-f,!M&&(m==="px"||C==="zIndex")&&e.autoRound!==!1?ZM:rd),this._pt.u=m||0,M&&L!==h?(this._pt.b=c,this._pt.e=L,this._pt.r=jM):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=qM);else if(C in a)ly.call(this,t,C,c,x?x+h:h);else if(C in t)this.add(t,C,c||t[C],x?x+h:h,i,r);else if(C!=="parseTransform"){xh(C,h);continue}M||(C in a?w.push(C,0,a[C]):typeof t[C]=="function"?w.push(C,2,t[C]()):w.push(C,1,c||t[C])),o.push(C)}}A&&id(this)},render:function(t,e){if(e.tween._time||!hd())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:gs,aliases:Xi,getSetter:function(t,e,n){var i=Xi[e];return i&&i.indexOf(",")<0&&(e=i),e in ms&&e!==jn&&(t._gsap.x||gs(t,"x"))?n&&vm===n?e==="scale"?ny:ey:(vm=n||{})&&(e==="scale"?iy:sy):t.style&&!vh(t.style[e])?$M:~e.indexOf("-")?ty:yh(t,e)},core:{_removeProperty:Vs,_getMatrix:fd}};bn.utils.checkPrefix=wo;bn.core.getStyleSaver=Im;(function(s,t,e,n){var i=Bn(s+","+t+","+e,function(r){ms[r]=1});Bn(t,function(r){qn.units[r]="deg",Bm[r]=1}),Xi[i[13]]=s+","+t,Bn(n,function(r){var o=r.split(":");Xi[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Bn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){qn.units[s]="px"});bn.registerPlugin(dd);var _i=bn.registerPlugin(dd)||bn,ED=_i.core.Tween;function Qm(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function gy(s,t,e){return t&&Qm(s.prototype,t),e&&Qm(s,e),s}var An,Th,my,Zn,Ys,Ws,Mo,km,xr,yo,zm,Cs,Ui,Gm,Hm=function(){return An||typeof window!="undefined"&&(An=window.gsap)&&An.registerPlugin&&An},Km=1,_o=[],Zt=[],Fi=[],Qa=Date.now,pd=function(t,e){return e},Cy=function(){var t=yo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,Zt),i.push.apply(i,Fi),Zt=n,Fi=i,pd=function(o,a){return e[o](a)}},vs=function(t,e){return~Fi.indexOf(t)&&Fi[Fi.indexOf(t)+1][e]},Oa=function(t){return!!~zm.indexOf(t)},Qn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},Fn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},bh="scrollLeft",Dh="scrollTop",gd=function(){return Cs&&Cs.isPressed||Zt.cache++},Lh=function(t,e){var n=function i(r){if(r||r===0){Km&&Zn.history.scrollRestoration!=="manual"&&(Zn.history.scrollRestoration="manual");var o=Cs&&Cs.isPressed;r=i.v=Math.round(r)||(Cs&&Cs.iOS?1:0),t(r),i.cacheID=Zt.cache,o&&pd("ss",r)}else(e||Zt.cache!==i.cacheID||pd("ref"))&&(i.cacheID=Zt.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Dn={s:bh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Lh(function(s){return arguments.length?Zn.scrollTo(s,je.sc()):Zn.pageXOffset||Ys[bh]||Ws[bh]||Mo[bh]||0})},je={s:Dh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Dn,sc:Lh(function(s){return arguments.length?Zn.scrollTo(Dn.sc(),s):Zn.pageYOffset||Ys[Dh]||Ws[Dh]||Mo[Dh]||0})},On=function(t,e){return(e&&e._ctx&&e._ctx.selector||An.utils.toArray)(t)[0]||(typeof t=="string"&&An.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Ay=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},As=function(t,e){var n=e.s,i=e.sc;Oa(t)&&(t=Ys.scrollingElement||Ws);var r=Zt.indexOf(t),o=i===je.sc?1:2;!~r&&(r=Zt.push(t)-1),Zt[r+o]||Qn(t,"scroll",gd);var a=Zt[r+o],l=a||(Zt[r+o]=Lh(vs(t,n),!0)||(Oa(t)?i:Lh(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=An.getProperty(t,"scrollBehavior")==="smooth"),l},Ih=function(t,e,n){var i=t,r=t,o=Qa(),a=o,l=e||50,c=Math.max(500,l*3),h=function(g,C){var p=Qa();C||p-o>l?(r=i,i=g,a=o,o=p):n?i+=g:i=r+(g-r)/(p-a)*(o-a)},d=function(){r=i=n?0:i,a=o=0},f=function(g){var C=a,p=r,m=Qa();return(g||g===0)&&g!==i&&h(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-C)*1e3};return{update:h,reset:d,getVelocity:f}},Fa=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Om=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Vm=function(){yo=An.core.globals().ScrollTrigger,yo&&yo.core&&Cy()},Jm=function(t){return An=t||Hm(),!Th&&An&&typeof document!="undefined"&&document.body&&(Zn=window,Ys=document,Ws=Ys.documentElement,Mo=Ys.body,zm=[Zn,Ys,Ws,Mo],my=An.utils.clamp,Gm=An.core.context||function(){},xr="onpointerenter"in Mo?"pointer":"mouse",km=Ve.isTouch=Zn.matchMedia&&Zn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Zn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ui=Ve.eventTypes=("ontouchstart"in Ws?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Ws?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Km=0},500),Th=1),yo||Vm(),Th};Dn.op=je;Zt.cache=0;var Ve=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){Th||Jm(An)||console.warn("Please gsap.registerPlugin(Observer)"),yo||Vm();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,d=n.onStop,f=n.onStopDelay,u=n.ignore,g=n.wheelSpeed,C=n.event,p=n.onDragStart,m=n.onDragEnd,x=n.onDrag,M=n.onPress,v=n.onRelease,E=n.onRight,y=n.onLeft,A=n.onUp,w=n.onDown,L=n.onChangeX,D=n.onChangeY,P=n.onChange,N=n.onToggleX,V=n.onToggleY,I=n.onHover,z=n.onHoverEnd,X=n.onMove,Q=n.ignoreCheck,at=n.isNormalizer,J=n.onGestureStart,T=n.onGestureEnd,ot=n.onWheel,yt=n.onEnable,zt=n.onDisable,$=n.onClick,gt=n.scrollSpeed,xt=n.capture,St=n.allowClicks,Ct=n.lockAxis,Ut=n.onLockAxis;this.target=a=On(a)||Ws,this.vars=n,u&&(u=An.utils.toArray(u)),i=i||1e-9,r=r||0,g=g||1,gt=gt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Zn.getComputedStyle(Mo).lineHeight)||22);var Ce,ht,Vt,Lt,Rt,$t,se,j=this,Kt=0,Pt=0,ye=n.passive||!h&&n.passive!==!1,re=As(a,Dn),ve=As(a,je),Ne=re(),F=ve(),ce=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ui[0]==="pointerdown",te=Oa(a),It=a.ownerDocument||Ys,mt=[0,0,0],ee=[0,0,0],bt=0,kt=function(){return bt=Qa()},b=function(lt,Y){return(j.event=lt)&&u&&Ay(lt.target,u)||Y&&ce&&lt.pointerType!=="touch"||Q&&Q(lt,Y)},_=function(){j._vx.reset(),j._vy.reset(),ht.pause(),d&&d(j)},k=function(){var lt=j.deltaX=Om(mt),Y=j.deltaY=Om(ee),W=Math.abs(lt)>=i,ft=Math.abs(Y)>=i;P&&(W||ft)&&P(j,lt,Y,mt,ee),W&&(E&&j.deltaX>0&&E(j),y&&j.deltaX<0&&y(j),L&&L(j),N&&j.deltaX<0!=Kt<0&&N(j),Kt=j.deltaX,mt[0]=mt[1]=mt[2]=0),ft&&(w&&j.deltaY>0&&w(j),A&&j.deltaY<0&&A(j),D&&D(j),V&&j.deltaY<0!=Pt<0&&V(j),Pt=j.deltaY,ee[0]=ee[1]=ee[2]=0),(Lt||Vt)&&(X&&X(j),Vt&&(p&&Vt===1&&p(j),x&&x(j),Vt=0),Lt=!1),$t&&!($t=!1)&&Ut&&Ut(j),Rt&&(ot(j),Rt=!1),Ce=0},ut=function(lt,Y,W){mt[W]+=lt,ee[W]+=Y,j._vx.update(lt),j._vy.update(Y),c?Ce||(Ce=requestAnimationFrame(k)):k()},ct=function(lt,Y){Ct&&!se&&(j.axis=se=Math.abs(lt)>Math.abs(Y)?"x":"y",$t=!0),se!=="y"&&(mt[2]+=lt,j._vx.update(lt,!0)),se!=="x"&&(ee[2]+=Y,j._vy.update(Y,!0)),c?Ce||(Ce=requestAnimationFrame(k)):k()},dt=function(lt){if(!b(lt,1)){lt=Fa(lt,h);var Y=lt.clientX,W=lt.clientY,ft=Y-j.x,et=W-j.y,wt=j.isDragging;j.x=Y,j.y=W,(wt||(ft||et)&&(Math.abs(j.startX-Y)>=r||Math.abs(j.startY-W)>=r))&&(Vt||(Vt=wt?2:1),wt||(j.isDragging=!0),ct(ft,et))}},At=j.onPress=function(nt){b(nt,1)||nt&&nt.button||(j.axis=se=null,ht.pause(),j.isPressed=!0,nt=Fa(nt),Kt=Pt=0,j.startX=j.x=nt.clientX,j.startY=j.y=nt.clientY,j._vx.reset(),j._vy.reset(),Qn(at?a:It,Ui[1],dt,ye,!0),j.deltaX=j.deltaY=0,M&&M(j))},H=j.onRelease=function(nt){if(!b(nt,1)){Fn(at?a:It,Ui[1],dt,!0);var lt=!isNaN(j.y-j.startY),Y=j.isDragging,W=Y&&(Math.abs(j.x-j.startX)>3||Math.abs(j.y-j.startY)>3),ft=Fa(nt);!W&&lt&&(j._vx.reset(),j._vy.reset(),h&&St&&An.delayedCall(.08,function(){if(Qa()-bt>300&&!nt.defaultPrevented){if(nt.target.click)nt.target.click();else if(It.createEvent){var et=It.createEvent("MouseEvents");et.initMouseEvent("click",!0,!0,Zn,1,ft.screenX,ft.screenY,ft.clientX,ft.clientY,!1,!1,!1,!1,0,null),nt.target.dispatchEvent(et)}}})),j.isDragging=j.isGesturing=j.isPressed=!1,d&&Y&&!at&&ht.restart(!0),Vt&&k(),m&&Y&&m(j),v&&v(j,W)}},rt=function(lt){return lt.touches&&lt.touches.length>1&&(j.isGesturing=!0)&&J(lt,j.isDragging)},pt=function(){return(j.isGesturing=!1)||T(j)},R=function(lt){if(!b(lt)){var Y=re(),W=ve();ut((Y-Ne)*gt,(W-F)*gt,1),Ne=Y,F=W,d&&ht.restart(!0)}},st=function(lt){if(!b(lt)){lt=Fa(lt,h),ot&&(Rt=!0);var Y=(lt.deltaMode===1?l:lt.deltaMode===2?Zn.innerHeight:1)*g;ut(lt.deltaX*Y,lt.deltaY*Y,0),d&&!at&&ht.restart(!0)}},tt=function(lt){if(!b(lt)){var Y=lt.clientX,W=lt.clientY,ft=Y-j.x,et=W-j.y;j.x=Y,j.y=W,Lt=!0,d&&ht.restart(!0),(ft||et)&&ct(ft,et)}},U=function(lt){j.event=lt,I(j)},K=function(lt){j.event=lt,z(j)},it=function(lt){return b(lt)||Fa(lt,h)&&$(j)};ht=j._dc=An.delayedCall(f||.25,_).pause(),j.deltaX=j.deltaY=0,j._vx=Ih(0,50,!0),j._vy=Ih(0,50,!0),j.scrollX=re,j.scrollY=ve,j.isDragging=j.isGesturing=j.isPressed=!1,Gm(this),j.enable=function(nt){return j.isEnabled||(Qn(te?It:a,"scroll",gd),o.indexOf("scroll")>=0&&Qn(te?It:a,"scroll",R,ye,xt),o.indexOf("wheel")>=0&&Qn(a,"wheel",st,ye,xt),(o.indexOf("touch")>=0&&km||o.indexOf("pointer")>=0)&&(Qn(a,Ui[0],At,ye,xt),Qn(It,Ui[2],H),Qn(It,Ui[3],H),St&&Qn(a,"click",kt,!0,!0),$&&Qn(a,"click",it),J&&Qn(It,"gesturestart",rt),T&&Qn(It,"gestureend",pt),I&&Qn(a,xr+"enter",U),z&&Qn(a,xr+"leave",K),X&&Qn(a,xr+"move",tt)),j.isEnabled=!0,j.isDragging=j.isGesturing=j.isPressed=Lt=Vt=!1,j._vx.reset(),j._vy.reset(),Ne=re(),F=ve(),nt&&nt.type&&At(nt),yt&&yt(j)),j},j.disable=function(){j.isEnabled&&(_o.filter(function(nt){return nt!==j&&Oa(nt.target)}).length||Fn(te?It:a,"scroll",gd),j.isPressed&&(j._vx.reset(),j._vy.reset(),Fn(at?a:It,Ui[1],dt,!0)),Fn(te?It:a,"scroll",R,xt),Fn(a,"wheel",st,xt),Fn(a,Ui[0],At,xt),Fn(It,Ui[2],H),Fn(It,Ui[3],H),Fn(a,"click",kt,!0),Fn(a,"click",it),Fn(It,"gesturestart",rt),Fn(It,"gestureend",pt),Fn(a,xr+"enter",U),Fn(a,xr+"leave",K),Fn(a,xr+"move",tt),j.isEnabled=j.isPressed=j.isDragging=!1,zt&&zt(j))},j.kill=j.revert=function(){j.disable();var nt=_o.indexOf(j);nt>=0&&_o.splice(nt,1),Cs===j&&(Cs=0)},_o.push(j),at&&Oa(a)&&(Cs=j),j.enable(C)},gy(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Ve.version="3.15.1";Ve.create=function(s){return new Ve(s)};Ve.register=Jm;Ve.getAll=function(){return _o.slice()};Ve.getById=function(s){return _o.filter(function(t){return t.vars.id===s})[0]};Hm()&&An.registerPlugin(Ve);var Nt,Do,ie,Ee,di,Me,Td,Yh,Za,Ja,za,Rh,Tn,qh,_d,zn,Ym,Wm,To,h0,md,u0,kn,Md,f0,d0,Xs,yd,Ld,Lo,Id,qs,Sd,Cd,Ph=1,Ln=Date.now,Ad=Ln(),Si=0,Ga=0,Xm=function(t,e,n){var i=fi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},qm=function(t,e){return e&&(!fi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},vy=function s(){return Ga&&requestAnimationFrame(s)},jm=function(){return qh=1},Zm=function(){return qh=0},qi=function(t){return t},Ha=function(t){return Math.round(t*1e5)/1e5||0},p0=function(){return typeof window!="undefined"},g0=function(){return Nt||p0()&&(Nt=window.gsap)&&Nt.registerPlugin&&Nt},Er=function(t){return!!~Td.indexOf(t)},m0=function(t){return(t==="Height"?Id:ie["inner"+t])||di["client"+t]||Me["client"+t]},C0=function(t){return vs(t,"getBoundingClientRect")||(Er(t)?function(){return Jh.width=ie.innerWidth,Jh.height=Id,Jh}:function(){return xs(t)})},xy=function(t,e,n){var i=n.d,r=n.d2,o=n.a;return(o=vs(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?m0(r):t["client"+r])||0}},wy=function(t,e){return!e||~Fi.indexOf(t)?C0(t):function(){return Jh}},ji=function(t,e){var n=e.s,i=e.d2,r=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=vs(t,n))?o()-C0(t)()[r]:Er(t)?(di[n]||Me[n])-m0(i):t[n]-t["offset"+i])},Nh=function(t,e){for(var n=0;n<To.length;n+=3)(!e||~e.indexOf(To[n+1]))&&t(To[n],To[n+1],To[n+2])},fi=function(t){return typeof t=="string"},In=function(t){return typeof t=="function"},Ka=function(t){return typeof t=="number"},wr=function(t){return typeof t=="object"},ka=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},So=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Eo=Math.abs,A0="left",v0="top",Rd="right",Pd="bottom",Mr="width",yr="height",Ya="Right",Wa="Left",Xa="Top",qa="Bottom",Ze="padding",Mi="margin",Ro="Width",Nd="Height",on="px",yi=function(t){return ie.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},_y=function(t){var e=yi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},$m=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},xs=function(t,e){var n=e&&yi(t)[_d]!=="matrix(1, 0, 0, 1, 0, 0)"&&Nt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Wh=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},x0=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},My=function(t){return function(e){return Nt.utils.snap(x0(t),e)}},Bd=function(t){var e=Nt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return e(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=e(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:e(r<0?i-t:i+t)}},yy=function(t){return function(e,n){return Bd(x0(t))(e,n.direction)}},Bh=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},dn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},fn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Uh=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},t0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Fh={toggleActions:"play",anticipatePin:0},Xh={top:0,left:0,center:.5,bottom:1,right:1},Gh=function(t,e){if(fi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Xh?Xh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Qh=function(t,e,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,d=r.fontSize,f=r.indent,u=r.fontWeight,g=Ee.createElement("div"),C=Er(n)||vs(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,m=C?Me:n.tagName==="IFRAME"?n.contentDocument.body:n,x=t.indexOf("start")!==-1,M=x?c:h,v="border-color:"+M+";font-size:"+d+";color:"+M+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((p||l)&&C?"fixed;":"absolute;"),(p||l||!C)&&(v+=(i===je?Rd:Pd)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=x,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=v,g.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],Hh(g,0,i,x),g},Hh=function(t,e,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Ro]=1,r["border"+a+Ro]=0,r[n.p]=e+"px",Nt.set(t,r)},ne=[],Ed={},$a,e0=function(){return Ln()-Si>34&&($a||($a=requestAnimationFrame(ws)))},bo=function(){(!kn||!kn.isPressed||kn.startX>Me.clientWidth)&&(Zt.cache++,kn?$a||($a=requestAnimationFrame(ws)):ws(),Si||Dr("scrollStart"),Si=Ln())},vd=function(){d0=ie.innerWidth,f0=ie.innerHeight},Va=function(t){Zt.cache++,(t===!0||!Tn&&!u0&&!Ee.fullscreenElement&&!Ee.webkitFullscreenElement&&(!Md||d0!==ie.innerWidth||Math.abs(ie.innerHeight-f0)>ie.innerHeight*.25))&&Yh.restart(!0)},br={},Sy=[],w0=function s(){return fn(qt,"scrollEnd",s)||_r(!0)},Dr=function(t){return br[t]&&br[t].map(function(e){return e()})||Sy},ui=[],_0=function(t){for(var e=0;e<ui.length;e+=5)(!t||ui[e+4]&&ui[e+4].query===t)&&(ui[e].style.cssText=ui[e+1],ui[e].getBBox&&ui[e].setAttribute("transform",ui[e+2]||""),ui[e+3].uncache=1)},M0=function(){Zt.cache++,Zt.forEach(function(t){return In(t)&&(t.rec=t())})},Ud=function(t,e){var n;for(zn=0;zn<ne.length;zn++)n=ne[zn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));qs=!0,e&&_0(e),e||Dr("revert")},y0=function(t,e){Zt.cache++,(e||!Gn)&&Zt.forEach(function(n){return In(n)&&n.cacheID++&&(n.rec=0)}),fi(t)&&(Ld=t,ie.history.scrollRestoration!==t&&(ie.history.scrollRestoration=t))},Gn,Sr=0,n0,Ey=function(){if(n0!==Sr){var t=n0=Sr;requestAnimationFrame(function(){return t===Sr&&_r(!0)})}},S0=function(){Me.appendChild(Lo),Id=!kn&&Lo.offsetHeight||ie.innerHeight,Me.removeChild(Lo)},i0=function(t){return Za(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},_r=function(t,e){if(di=Ee.documentElement,Me=Ee.body,Td=[ie,Ee,di,Me],Si&&!t&&!qs){dn(qt,"scrollEnd",w0);return}S0(),Gn=qt.isRefreshing=!0,qs||M0();var n=Dr("refreshInit");h0&&qt.sort(),e||Ud(),Zt.forEach(function(i){In(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ne.slice(0).forEach(function(i){return i.refresh()}),qs=!1,ne.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Sd=1,i0(!0),ne.forEach(function(i){var r=ji(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),i0(!1),Sd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Zt.forEach(function(i){In(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),y0(Ld,1),Yh.pause(),Sr++,Gn=2,ws(2),ne.forEach(function(i){return In(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Gn=qt.isRefreshing=!1,Dr("refresh")},bd=0,Kh=1,ja,ws=function(t){if(t===2||!Gn&&!qs){qt.isUpdating=!0,ja&&ja.update(0);var e=ne.length,n=Ln(),i=n-Ad>=50,r=e&&ne[0].scroll();if(Kh=bd>r?-1:1,Gn||(bd=r),i&&(Si&&!qh&&n-Si>200&&(Si=0,Dr("scrollEnd")),za=Ad,Ad=n),Kh<0){for(zn=e;zn-- >0;)ne[zn]&&ne[zn].update(0,i);Kh=1}else for(zn=0;zn<e;zn++)ne[zn]&&ne[zn].update(0,i);qt.isUpdating=!1}$a=0},Dd=[A0,v0,Pd,Rd,Mi+qa,Mi+Ya,Mi+Xa,Mi+Wa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Vh=Dd.concat([Mr,yr,"boxSizing","max"+Ro,"max"+Nd,"position",Mi,Ze,Ze+Xa,Ze+Ya,Ze+qa,Ze+Wa]),by=function(t,e,n){Io(n);var i=t._gsap;if(i.spacerIsNative)Io(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},xd=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=Dd.length,o=e.style,a=t.style,l;r--;)l=Dd[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Pd]=a[Rd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Mr]=Wh(t,Dn)+on,o[yr]=Wh(t,je)+on,o[Ze]=a[Mi]=a[v0]=a[A0]="0",Io(i),a[Mr]=a["max"+Ro]=n[Mr],a[yr]=a["max"+Nd]=n[yr],a[Ze]=n[Ze],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Dy=/([A-Z])/g,Io=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,o;for((t.t._gsap||Nt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],r=t[i],o?e[r]=o:e[r]&&e.removeProperty(r.replace(Dy,"-$1").toLowerCase())}},Oh=function(t){for(var e=Vh.length,n=t.style,i=[],r=0;r<e;r++)i.push(Vh[r],n[Vh[r]]);return i.t=t,i},Ty=function(t,e,n){for(var i=[],r=t.length,o=n?8:0,a;o<r;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Jh={left:0,top:0},s0=function(t,e,n,i,r,o,a,l,c,h,d,f,u,g){In(t)&&(t=t(l)),fi(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Gh("0"+t.substr(3),n):0));var C=u?u.time():0,p,m,x;if(u&&u.seek(0),isNaN(t)||(t=+t),Ka(t))u&&(t=Nt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,t)),a&&Hh(a,n,i,!0);else{In(e)&&(e=e(l));var M=(t||"0").split(" "),v,E,y,A;x=On(e,l)||Me,v=xs(x)||{},(!v||!v.left&&!v.top)&&yi(x).display==="none"&&(A=x.style.display,x.style.display="block",v=xs(x),A?x.style.display=A:x.style.removeProperty("display")),E=Gh(M[0],v[i.d]),y=Gh(M[1]||"0",n),t=v[i.p]-c[i.p]-h+E+r-y,a&&Hh(a,y,i,n-y<20||a._isStart&&y>20),n-=n-y}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var w=t+n,L=o._isStart;p="scroll"+i.d2,Hh(o,w,i,L&&w>20||!L&&(d?Math.max(Me[p],di[p]):o.parentNode[p])<=w+1),d&&(c=xs(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+on))}return u&&x&&(p=xs(x),u.seek(f),m=xs(x),u._caScrollDist=p[i.p]-m[i.p],t=t/u._caScrollDist*f),u&&u.seek(C),u?t:Math.round(t)},Ly=/(webkit|moz|length|cssText|inset)/i,r0=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,o,a;if(e===Me){t._stOrig=r.cssText,a=yi(t);for(o in a)!+o&&!Ly.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=t._stOrig;Nt.core.getCache(t).uncache=1,e.appendChild(t)}},E0=function(t,e,n){var i=e,r=i;return function(o){var a=Math.round(t());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},kh=function(t,e,n){var i={};i[e.p]="+="+n,Nt.set(t,i)},o0=function(t,e){var n=As(t,e),i="_scroll"+e.p2,r=function o(a,l,c,h,d){var f=o.tween,u=l.onComplete,g={};c=c||n();var C=E0(n,c,function(){f.kill(),o.tween=0});return d=h&&d||0,h=h||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return C(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){Zt.cache++,o.tween&&ws()},l.onComplete=function(){o.tween=0,u&&u.call(f)},f=o.tween=Nt.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},dn(t,"wheel",n.wheelHandler),qt.isTouch&&dn(t,"touchmove",n.wheelHandler),r},qt=(function(){function s(e,n){Do||s.register(Nt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),yd(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Ga){this.update=this.refresh=this.kill=qi;return}n=$m(fi(n)||Ka(n)||n.nodeType?{trigger:n}:n,Fh);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,d=r.scrub,f=r.trigger,u=r.pin,g=r.pinSpacing,C=r.invalidateOnRefresh,p=r.anticipatePin,m=r.onScrubComplete,x=r.onSnapComplete,M=r.once,v=r.snap,E=r.pinReparent,y=r.pinSpacer,A=r.containerAnimation,w=r.fastScrollEnd,L=r.preventOverlaps,D=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Dn:je,P=!d&&d!==0,N=On(n.scroller||ie),V=Nt.core.getCache(N),I=Er(N),z=("pinType"in n?n.pinType:vs(N,"pinType")||I&&"fixed")==="fixed",X=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],Q=P&&n.toggleActions.split(" "),at="markers"in n?n.markers:Fh.markers,J=I?0:parseFloat(yi(N)["border"+D.p2+Ro])||0,T=this,ot=n.onRefreshInit&&function(){return n.onRefreshInit(T)},yt=xy(N,I,D),zt=wy(N,I),$=0,gt=0,xt=0,St=As(N,D),Ct,Ut,Ce,ht,Vt,Lt,Rt,$t,se,j,Kt,Pt,ye,re,ve,Ne,F,ce,te,It,mt,ee,bt,kt,b,_,k,ut,ct,dt,At,H,rt,pt,R,st,tt,U,K;if(T._startClamp=T._endClamp=!1,T._dir=D,p*=45,T.scroller=N,T.scroll=A?A.time.bind(A):St,ht=St(),qs&&St.rec==null&&(St.rec=ht),T.vars=n,i=i||n.animation,"refreshPriority"in n&&(h0=1,n.refreshPriority===-9999&&(ja=T)),V.tweenScroll=V.tweenScroll||{top:o0(N,je),left:o0(N,Dn)},T.tweenTo=Ct=V.tweenScroll[D.p],T.scrubDuration=function(W){rt=Ka(W)&&W,rt?H?H.duration(W):H=Nt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:rt,paused:!0,onComplete:function(){return m&&m(T)}}):(H&&H.progress(1).kill(),H=0)},i&&(i.vars.lazy=!1,i._initted&&!T.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),T.animation=i.pause(),i.scrollTrigger=T,T.scrubDuration(d),dt=0,l||(l=i.vars.id)),v&&((!wr(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Me.style&&Nt.set(I?[Me,di]:N,{scrollBehavior:"auto"}),Zt.forEach(function(W){return In(W)&&W.target===(I?Ee.scrollingElement||di:N)&&(W.smooth=!1)}),Ce=In(v.snapTo)?v.snapTo:v.snapTo==="labels"?My(i):v.snapTo==="labelsDirectional"?yy(i):v.directional!==!1?function(W,ft){return Bd(v.snapTo)(W,Ln()-gt<500?0:ft.direction)}:Nt.utils.snap(v.snapTo),pt=v.duration||{min:.1,max:2},pt=wr(pt)?Ja(pt.min,pt.max):Ja(pt,pt),R=Nt.delayedCall(v.delay||rt/2||.1,function(){var W=St(),ft=Ln()-gt<500,et=Ct.tween;if((ft||Math.abs(T.getVelocity())<10)&&!et&&!qh&&$!==W){var wt=(W-Lt)/re,Jt=i&&!P?i.totalProgress():wt,vt=ft?0:(Jt-At)/(Ln()-za)*1e3||0,oe=Nt.utils.clamp(-wt,1-wt,Eo(vt/2)*vt/.185),xe=wt+(v.inertia===!1?0:oe),be,ge,me=v,Je=me.onStart,Se=me.onInterrupt,$e=me.onComplete;if(be=Ce(xe,T),Ka(be)||(be=xe),ge=Math.max(0,Math.round(Lt+be*re)),W<=Rt&&W>=Lt&&ge!==W){if(et&&!et._initted&&et.data<=Eo(ge-W))return;v.inertia===!1&&(oe=be-wt),Ct(ge,{duration:pt(Eo(Math.max(Eo(xe-Jt),Eo(be-Jt))*.185/vt/.05||0)),ease:v.ease||"power3",data:Eo(ge-W),onInterrupt:function(){return R.restart(!0)&&Se&&So(T,Se)},onComplete:function(){T.update(),$=St(),i&&!P&&(H?H.resetTo("totalProgress",be,i._tTime/i._tDur):i.progress(be)),dt=At=i&&!P?i.totalProgress():T.progress,x&&x(T),$e&&So(T,$e)}},W,oe*re,ge-W-oe*re),Je&&So(T,Je,Ct.tween)}}else T.isActive&&$!==W&&R.restart(!0)}).pause()),l&&(Ed[l]=T),f=T.trigger=On(f||u!==!0&&u),K=f&&f._gsap&&f._gsap.stRevert,K&&(K=K(T)),u=u===!0?f:On(u),fi(a)&&(a={targets:f,className:a}),u&&(g===!1||g===Mi||(g=!g&&u.parentNode&&u.parentNode.style&&yi(u.parentNode).display==="flex"?!1:Ze),T.pin=u,Ut=Nt.core.getCache(u),Ut.spacer?ve=Ut.pinState:(y&&(y=On(y),y&&!y.nodeType&&(y=y.current||y.nativeElement),Ut.spacerIsNative=!!y,y&&(Ut.spacerState=Oh(y))),Ut.spacer=ce=y||Ee.createElement("div"),ce.classList.add("pin-spacer"),l&&ce.classList.add("pin-spacer-"+l),Ut.pinState=ve=Oh(u)),n.force3D!==!1&&Nt.set(u,{force3D:!0}),T.spacer=ce=Ut.spacer,ct=yi(u),kt=ct[g+D.os2],It=Nt.getProperty(u),mt=Nt.quickSetter(u,D.a,on),xd(u,ce,ct),F=Oh(u)),at){Pt=wr(at)?$m(at,t0):t0,j=Qh("scroller-start",l,N,D,Pt,0),Kt=Qh("scroller-end",l,N,D,Pt,0,j),te=j["offset"+D.op.d2];var it=On(vs(N,"content")||N);$t=this.markerStart=Qh("start",l,it,D,Pt,te,0,A),se=this.markerEnd=Qh("end",l,it,D,Pt,te,0,A),A&&(U=Nt.quickSetter([$t,se],D.a,on)),!z&&!(Fi.length&&vs(N,"fixedMarkers")===!0)&&(_y(I?Me:N),Nt.set([j,Kt],{force3D:!0}),_=Nt.quickSetter(j,D.a,on),ut=Nt.quickSetter(Kt,D.a,on))}if(A){var nt=A.vars.onUpdate,lt=A.vars.onUpdateParams;A.eventCallback("onUpdate",function(){T.update(0,0,1),nt&&nt.apply(A,lt||[])})}if(T.previous=function(){return ne[ne.indexOf(T)-1]},T.next=function(){return ne[ne.indexOf(T)+1]},T.revert=function(W,ft){if(!ft)return T.kill(!0);var et=W!==!1||!T.enabled,wt=Tn;et!==T.isReverted&&(et&&(st=Math.max(St(),T.scroll.rec||0),xt=T.progress,tt=i&&i.progress()),$t&&[$t,se,j,Kt].forEach(function(Jt){return Jt.style.display=et?"none":"block"}),et&&(Tn=T,T.update(et)),u&&(!E||!T.isActive)&&(et?by(u,ce,ve):xd(u,ce,yi(u),b)),et||T.update(et),Tn=wt,T.isReverted=et)},T.refresh=function(W,ft,et,wt){if(!((Tn||!T.enabled)&&!ft)){if(u&&W&&Si){dn(s,"scrollEnd",w0);return}!Gn&&ot&&ot(T),Tn=T,Ct.tween&&!et&&(Ct.tween.kill(),Ct.tween=0),H&&H.pause(),C&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(G){return G.vars.immediateRender&&G.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),T.isReverted||T.revert(!0,!0),T._subPinOffset=!1;var Jt=yt(),vt=zt(),oe=A?A.duration():ji(N,D),xe=re<=.01||!re,be=0,ge=wt||0,me=wr(et)?et.end:n.end,Je=n.endTrigger||f,Se=wr(et)?et.start:n.start||(n.start===0||!f?0:u?"0 0":"0 100%"),$e=T.pinnedContainer=n.pinnedContainer&&On(n.pinnedContainer,T),$n=f&&Math.max(0,ne.indexOf(T))||0,ze=$n,We,tn,ti,Tr,en,Ge,pi,Po,el,_s,S,B,Z;for(at&&wr(et)&&(B=Nt.getProperty(j,D.p),Z=Nt.getProperty(Kt,D.p));ze-- >0;)Ge=ne[ze],Ge.end||Ge.refresh(0,1)||(Tn=T),pi=Ge.pin,pi&&(pi===f||pi===u||pi===$e)&&!Ge.isReverted&&(_s||(_s=[]),_s.unshift(Ge),Ge.revert(!0,!0)),Ge!==ne[ze]&&($n--,ze--);for(In(Se)&&(Se=Se(T)),Se=Xm(Se,"start",T),Lt=s0(Se,f,Jt,D,St(),$t,j,T,vt,J,z,oe,A,T._startClamp&&"_startClamp")||(u?-.001:0),In(me)&&(me=me(T)),fi(me)&&!me.indexOf("+=")&&(~me.indexOf(" ")?me=(fi(Se)?Se.split(" ")[0]:"")+me:(be=Gh(me.substr(2),Jt),me=fi(Se)?Se:(A?Nt.utils.mapRange(0,A.duration(),A.scrollTrigger.start,A.scrollTrigger.end,Lt):Lt)+be,Je=f)),me=Xm(me,"end",T),Rt=Math.max(Lt,s0(me||(Je?"100% 0":oe),Je,Jt,D,St()+be,se,Kt,T,vt,J,z,oe,A,T._endClamp&&"_endClamp"))||-.001,be=0,ze=$n;ze--;)Ge=ne[ze]||{},pi=Ge.pin,pi&&Ge.start-Ge._pinPush<=Lt&&!A&&Ge.end>0&&(We=Ge.end-(T._startClamp?Math.max(0,Ge.start):Ge.start),(pi===f&&Ge.start-Ge._pinPush<Lt||pi===$e)&&isNaN(Se)&&(be+=We*(1-Ge.progress)),pi===u&&(ge+=We));if(Lt+=be,Rt+=be,T._startClamp&&(T._startClamp+=be),T._endClamp&&!Gn&&(T._endClamp=Rt||-.001,Rt=Math.min(Rt,ji(N,D))),re=Rt-Lt||(Lt-=.01)&&.001,xe&&(xt=Nt.utils.clamp(0,1,Nt.utils.normalize(Lt,Rt,st))),T._pinPush=ge,$t&&be&&(We={},We[D.a]="+="+be,$e&&(We[D.p]="-="+St()),Nt.set([$t,se],We)),u&&!(Sd&&T.end>=ji(N,D)))We=yi(u),Tr=D===je,ti=St(),ee=parseFloat(It(D.a))+ge,!oe&&Rt>1&&(S=(I?Ee.scrollingElement||di:N).style,S={style:S,value:S["overflow"+D.a.toUpperCase()]},I&&yi(Me)["overflow"+D.a.toUpperCase()]!=="scroll"&&(S.style["overflow"+D.a.toUpperCase()]="scroll")),xd(u,ce,We),F=Oh(u),tn=xs(u,!0),Po=z&&As(N,Tr?Dn:je)(),g?(b=[g+D.os2,re+ge+on],b.t=ce,ze=g===Ze?Wh(u,D)+re+ge:0,ze&&(b.push(D.d,ze+on),ce.style.flexBasis!=="auto"&&(ce.style.flexBasis=ze+on)),Io(b),$e&&ne.forEach(function(G){G.pin===$e&&G.vars.pinSpacing!==!1&&(G._subPinOffset=!0)}),z&&St(st)):(ze=Wh(u,D),ze&&ce.style.flexBasis!=="auto"&&(ce.style.flexBasis=ze+on)),z&&(en={top:tn.top+(Tr?ti-Lt:Po)+on,left:tn.left+(Tr?Po:ti-Lt)+on,boxSizing:"border-box",position:"fixed"},en[Mr]=en["max"+Ro]=Math.ceil(tn.width)+on,en[yr]=en["max"+Nd]=Math.ceil(tn.height)+on,en[Mi]=en[Mi+Xa]=en[Mi+Ya]=en[Mi+qa]=en[Mi+Wa]="0",en[Ze]=We[Ze],en[Ze+Xa]=We[Ze+Xa],en[Ze+Ya]=We[Ze+Ya],en[Ze+qa]=We[Ze+qa],en[Ze+Wa]=We[Ze+Wa],Ne=Ty(ve,en,E),Gn&&St(0)),i?(el=i._initted,md(1),i.render(i.duration(),!0,!0),bt=It(D.a)-ee+re+ge,k=Math.abs(re-bt)>1,z&&k&&Ne.splice(Ne.length-2,2),i.render(0,!0,!0),el||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),md(0)):bt=re,S&&(S.value?S.style["overflow"+D.a.toUpperCase()]=S.value:S.style.removeProperty("overflow-"+D.a));else if(f&&St()&&!A)for(tn=f.parentNode;tn&&tn!==Me;)tn._pinOffset&&(Lt-=tn._pinOffset,Rt-=tn._pinOffset),tn=tn.parentNode;_s&&_s.forEach(function(G){return G.revert(!1,!0)}),T.start=Lt,T.end=Rt,ht=Vt=Gn?st:St(),!A&&!Gn&&!qs&&(ht<st&&St(st),T.scroll.rec=0),T.revert(!1,!0),gt=Ln(),R&&($=-1,R.restart(!0)),Tn=0,i&&P&&(i._initted||tt)&&i.progress()!==tt&&i.progress(tt||0,!0).render(i.time(),!0,!0),(xe||xt!==T.progress||A||C||i&&!i._initted)&&(i&&!P&&(i._initted||xt||i.vars.immediateRender!==!1)&&i.totalProgress(A&&Lt<-.001&&!xt?Nt.utils.normalize(Lt,Rt,0):xt,!0),T.progress=xe||(ht-Lt)/re===xt?0:xt),u&&g&&(ce._pinOffset=Math.round(T.progress*bt)),H&&H.invalidate(),isNaN(B)||(B-=Nt.getProperty(j,D.p),Z-=Nt.getProperty(Kt,D.p),kh(j,D,B),kh($t,D,B-(wt||0)),kh(Kt,D,Z),kh(se,D,Z-(wt||0))),xe&&!Gn&&T.update(),h&&!Gn&&!ye&&(ye=!0,h(T),ye=!1)}},T.getVelocity=function(){return(St()-Vt)/(Ln()-za)*1e3||0},T.endAnimation=function(){ka(T.callbackAnimation),i&&(H?H.progress(1):i.paused()?P||ka(i,T.direction<0,1):ka(i,i.reversed()))},T.labelToScroll=function(W){return i&&i.labels&&(Lt||T.refresh()||Lt)+i.labels[W]/i.duration()*re||0},T.getTrailing=function(W){var ft=ne.indexOf(T),et=T.direction>0?ne.slice(0,ft).reverse():ne.slice(ft+1);return(fi(W)?et.filter(function(wt){return wt.vars.preventOverlaps===W}):et).filter(function(wt){return T.direction>0?wt.end<=Lt:wt.start>=Rt})},T.update=function(W,ft,et){if(!(A&&!et&&!W)){var wt=Gn===!0?st:T.scroll(),Jt=W?0:(wt-Lt)/re,vt=Jt<0?0:Jt>1?1:Jt||0,oe=T.progress,xe,be,ge,me,Je,Se,$e,$n;if(ft&&(Vt=ht,ht=A?St():wt,v&&(At=dt,dt=i&&!P?i.totalProgress():vt)),p&&u&&!Tn&&!Ph&&Si&&(!vt&&Lt<wt+(wt-Vt)/(Ln()-za)*p?vt=1e-4:vt===1&&Rt>wt+(wt-Vt)/(Ln()-za)*p&&(vt=.9999)),vt!==oe&&T.enabled){if(xe=T.isActive=!!vt&&vt<1,be=!!oe&&oe<1,Se=xe!==be,Je=Se||!!vt!=!!oe,T.direction=vt>oe?1:-1,T.progress=vt,Je&&!Tn&&(ge=vt&&!oe?0:vt===1?1:oe===1?2:3,P&&(me=!Se&&Q[ge+1]!=="none"&&Q[ge+1]||Q[ge],$n=i&&(me==="complete"||me==="reset"||me in i))),L&&(Se||$n)&&($n||d||!i)&&(In(L)?L(T):T.getTrailing(L).forEach(function(ti){return ti.endAnimation()})),P||(H&&!Tn&&!Ph?(H._dp._time-H._start!==H._time&&H.render(H._dp._time-H._start),H.resetTo?H.resetTo("totalProgress",vt,i._tTime/i._tDur):(H.vars.totalProgress=vt,H.invalidate().restart())):i&&i.totalProgress(vt,!!(Tn&&(gt||W)))),u){if(W&&g&&(ce.style[g+D.os2]=kt),!z)mt(Ha(ee+bt*vt));else if(Je){if($e=!W&&vt>oe&&Rt+1>wt&&wt+1>=ji(N,D),E)if(!W&&(xe||$e)){var ze=xs(u,!0),We=wt-Lt;r0(u,Me,ze.top+(D===je?We:0)+on,ze.left+(D===je?0:We)+on)}else r0(u,ce);Io(xe||$e?Ne:F),k&&vt<1&&xe||mt(ee+(vt===1&&!$e?bt:0))}}v&&!Ct.tween&&!Tn&&!Ph&&R.restart(!0),a&&(Se||M&&vt&&(vt<1||!Cd))&&Za(a.targets).forEach(function(ti){return ti.classList[xe||M?"add":"remove"](a.className)}),o&&!P&&!W&&o(T),Je&&!Tn?(P&&($n&&(me==="complete"?i.pause().totalProgress(1):me==="reset"?i.restart(!0).pause():me==="restart"?i.restart(!0):i[me]()),o&&o(T)),(Se||!Cd)&&(c&&Se&&So(T,c),X[ge]&&So(T,X[ge]),M&&(vt===1?T.kill(!1,1):X[ge]=0),Se||(ge=vt===1?1:3,X[ge]&&So(T,X[ge]))),w&&!xe&&Math.abs(T.getVelocity())>(Ka(w)?w:2500)&&(ka(T.callbackAnimation),H?H.progress(1):ka(i,me==="reverse"?1:!vt,1))):P&&o&&!Tn&&o(T)}if(ut){var tn=A?wt/A.duration()*(A._caScrollDist||0):wt;_(tn+(j._isFlipped?1:0)),ut(tn)}U&&U(-wt/A.duration()*(A._caScrollDist||0))}},T.enable=function(W,ft){T.enabled||(T.enabled=!0,dn(N,"resize",Va),I||dn(N,"scroll",bo),ot&&dn(s,"refreshInit",ot),W!==!1&&(T.progress=xt=0,ht=Vt=$=St()),ft!==!1&&T.refresh())},T.getTween=function(W){return W&&Ct?Ct.tween:H},T.setPositions=function(W,ft,et,wt){if(A){var Jt=A.scrollTrigger,vt=A.duration(),oe=Jt.end-Jt.start;W=Jt.start+oe*W/vt,ft=Jt.start+oe*ft/vt}T.refresh(!1,!1,{start:qm(W,et&&!!T._startClamp),end:qm(ft,et&&!!T._endClamp)},wt),T.update()},T.adjustPinSpacing=function(W){if(b&&W){var ft=b.indexOf(D.d)+1;b[ft]=parseFloat(b[ft])+W+on,b[1]=parseFloat(b[1])+W+on,Io(b)}},T.disable=function(W,ft){if(W!==!1&&T.revert(!0,!0),T.enabled&&(T.enabled=T.isActive=!1,ft||H&&H.pause(),st=0,Ut&&(Ut.uncache=1),ot&&fn(s,"refreshInit",ot),R&&(R.pause(),Ct.tween&&Ct.tween.kill()&&(Ct.tween=0)),!I)){for(var et=ne.length;et--;)if(ne[et].scroller===N&&ne[et]!==T)return;fn(N,"resize",Va),I||fn(N,"scroll",bo)}},T.kill=function(W,ft){T.disable(W,ft),H&&!ft&&H.kill(),l&&delete Ed[l];var et=ne.indexOf(T);et>=0&&ne.splice(et,1),et===zn&&Kh>0&&zn--,et=0,ne.forEach(function(wt){return wt.scroller===T.scroller&&(et=1)}),et||Gn||qs||(T.scroll.rec=0),i&&(i.scrollTrigger=null,W&&i.revert({kill:!1}),ft||i.kill()),$t&&[$t,se,j,Kt].forEach(function(wt){return wt.parentNode&&wt.parentNode.removeChild(wt)}),ja===T&&(ja=0),u&&(Ut&&(Ut.uncache=1),et=0,ne.forEach(function(wt){return wt.pin===u&&et++}),et||(Ut.spacer=0)),n.onKill&&n.onKill(T)},ne.push(T),T.enable(!1,!1),K&&K(T),i&&i.add&&!re){var Y=T.update;T.update=function(){T.update=Y,Zt.cache++,Lt||Rt||T.refresh()},Nt.delayedCall(.01,T.update),re=.01,Lt=Rt=0}else T.refresh();u&&Ey()},s.register=function(n){return Do||(Nt=n||g0(),p0()&&window.document&&s.enable(),Do=Ga),Do},s.defaults=function(n){if(n)for(var i in n)Fh[i]=n[i];return Fh},s.disable=function(n,i){Ga=0,ne.forEach(function(o){return o[i?"kill":"disable"](n)}),fn(ie,"wheel",bo),fn(Ee,"scroll",bo),clearInterval(Rh),fn(Ee,"touchcancel",qi),fn(Me,"touchstart",qi),Bh(fn,Ee,"pointerdown,touchstart,mousedown",jm),Bh(fn,Ee,"pointerup,touchend,mouseup",Zm),Yh.kill(),Nh(fn);for(var r=0;r<Zt.length;r+=3)Uh(fn,Zt[r],Zt[r+1]),Uh(fn,Zt[r],Zt[r+2])},s.enable=function(){if(ie=window,Ee=document,di=Ee.documentElement,Me=Ee.body,Nt){if(Za=Nt.utils.toArray,Ja=Nt.utils.clamp,yd=Nt.core.context||qi,md=Nt.core.suppressOverwrites||qi,Ld=ie.history.scrollRestoration||"auto",bd=ie.pageYOffset||0,Nt.core.globals("ScrollTrigger",s),Me){Ga=1,Lo=document.createElement("div"),Lo.style.height="100vh",Lo.style.position="absolute",S0(),vy(),Ve.register(Nt),s.isTouch=Ve.isTouch,Xs=Ve.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Md=Ve.isTouch===1,dn(ie,"wheel",bo),Td=[ie,Ee,di,Me],Nt.matchMedia?(s.matchMedia=function(h){var d=Nt.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},Nt.addEventListener("matchMediaInit",function(){M0(),Ud()}),Nt.addEventListener("matchMediaRevert",function(){return _0()}),Nt.addEventListener("matchMedia",function(){_r(0,1),Dr("matchMedia")}),Nt.matchMedia().add("(orientation: portrait)",function(){return vd(),vd})):console.warn("Requires GSAP 3.11.0 or later"),vd(),dn(Ee,"scroll",bo);var n=Me.hasAttribute("style"),i=Me.style,r=i.borderTopStyle,o=Nt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=xs(Me),je.m=Math.round(a.top+je.sc())||0,Dn.m=Math.round(a.left+Dn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Me.setAttribute("style",""),Me.removeAttribute("style")),Rh=setInterval(e0,250),Nt.delayedCall(.5,function(){return Ph=0}),dn(Ee,"touchcancel",qi),dn(Me,"touchstart",qi),Bh(dn,Ee,"pointerdown,touchstart,mousedown",jm),Bh(dn,Ee,"pointerup,touchend,mouseup",Zm),_d=Nt.utils.checkPrefix("transform"),Vh.push(_d),Do=Ln(),Yh=Nt.delayedCall(.2,_r).pause(),To=[Ee,"visibilitychange",function(){var h=ie.innerWidth,d=ie.innerHeight;Ee.hidden?(Ym=h,Wm=d):(Ym!==h||Wm!==d)&&Va()},Ee,"DOMContentLoaded",_r,ie,"load",_r,ie,"resize",Va],Nh(dn),ne.forEach(function(h){return h.enable(0,1)}),l=0;l<Zt.length;l+=3)Uh(fn,Zt[l],Zt[l+1]),Uh(fn,Zt[l],Zt[l+2])}else if(Ee){var c=function h(){s.enable(),Ee.removeEventListener("DOMContentLoaded",h)};Ee.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(Cd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Rh)||(Rh=i)&&setInterval(e0,i),"ignoreMobileResize"in n&&(Md=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Nh(fn)||Nh(dn,n.autoRefreshEvents||"none"),u0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=On(n),o=Zt.indexOf(r),a=Er(r);~o&&Zt.splice(o,a?6:2),i&&(a?Fi.unshift(ie,i,Me,i,di,i):Fi.unshift(r,i))},s.clearMatchMedia=function(n){ne.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(fi(n)?On(n):n).getBoundingClientRect(),a=o[r?Mr:yr]*i||0;return r?o.right-a>0&&o.left+a<ie.innerWidth:o.bottom-a>0&&o.top+a<ie.innerHeight},s.positionInViewport=function(n,i,r){fi(n)&&(n=On(n));var o=n.getBoundingClientRect(),a=o[r?Mr:yr],l=i==null?a/2:i in Xh?Xh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/ie.innerWidth:(o.top+l)/ie.innerHeight},s.killAll=function(n){if(ne.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=br.killAll||[];br={},i.forEach(function(r){return r()})}},s})();qt.version="3.15.1";qt.saveStyles=function(s){return s?Za(s).forEach(function(t){if(t&&t.style){var e=ui.indexOf(t);e>=0&&ui.splice(e,5),ui.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Nt.core.getCache(t),yd())}}):ui};qt.revert=function(s,t){return Ud(!s,t)};qt.create=function(s,t){return new qt(s,t)};qt.refresh=function(s){return s?Va(!0):(Do||qt.register())&&_r(!0)};qt.update=function(s){return++Zt.cache&&ws(s===!0?2:0)};qt.clearScrollMemory=y0;qt.maxScroll=function(s,t){return ji(s,t?Dn:je)};qt.getScrollFunc=function(s,t){return As(On(s),t?Dn:je)};qt.getById=function(s){return Ed[s]};qt.getAll=function(){return ne.filter(function(s){return s.vars.id!=="ScrollSmoother"})};qt.isScrolling=function(){return!!Si};qt.snapDirectional=Bd;qt.addEventListener=function(s,t){var e=br[s]||(br[s]=[]);~e.indexOf(t)||e.push(t)};qt.removeEventListener=function(s,t){var e=br[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};qt.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var d=[],f=[],u=Nt.delayedCall(i,function(){h(d,f),d=[],f=[]}).pause();return function(g){d.length||u.restart(!0),d.push(g.trigger),f.push(g),r<=d.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&In(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return In(r)&&(r=r(),dn(qt,"refresh",function(){return r=t.batchMax()})),Za(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(qt.create(c))}),e};var a0=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},wd=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Ve.isTouch?" pinch-zoom":""):"none",t===di&&s(Me,e)},zh={auto:1,scroll:1},Iy=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Nt.core.getCache(r),a=Ln(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Me&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(zh[(l=yi(r)).overflowY]||zh[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Er(r)&&(zh[(l=yi(r)).overflowY]||zh[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},b0=function(t,e,n,i){return Ve.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Iy,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&dn(Ee,Ve.eventTypes[0],c0,!1,!0)},onDisable:function(){return fn(Ee,Ve.eventTypes[0],c0,!0)}})},Ry=/(input|label|select|textarea)/i,l0,c0=function(t){var e=Ry.test(t.target.tagName);(e||l0)&&(t._gsapAllow=!0,l0=e)},Py=function(t){wr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=On(t.target)||di,h=Nt.core.globals().ScrollSmoother,d=h&&h.get(),f=Xs&&(t.content&&On(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),u=As(c,je),g=As(c,Dn),C=1,p=(Ve.isTouch&&ie.visualViewport?ie.visualViewport.scale*ie.visualViewport.width:ie.outerWidth)/ie.innerWidth,m=0,x=In(i)?function(){return i(a)}:function(){return i||2.8},M,v,E=b0(c,t.type,!0,r),y=function(){return v=!1},A=qi,w=qi,L=function(){l=ji(c,je),w=Ja(Xs?1:0,l),n&&(A=Ja(0,ji(c,Dn))),M=Sr},D=function(){f._gsap.y=Ha(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},P=function(){if(v){requestAnimationFrame(y);var at=Ha(a.deltaY/2),J=w(u.v-at);if(f&&J!==u.v+u.offset){u.offset=J-u.v;var T=Ha((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+T+", 0, 1)",f._gsap.y=T+"px",u.cacheID=Zt.cache,ws()}return!0}u.offset&&D(),v=!0},N,V,I,z,X=function(){L(),N.isActive()&&N.vars.scrollY>l&&(u()>l?N.progress(1)&&u(l):N.resetTo("scrollY",l))};return f&&Nt.set(f,{y:"+=0"}),t.ignoreCheck=function(Q){return Xs&&Q.type==="touchmove"&&P(Q)||C>1.05&&Q.type!=="touchstart"||a.isGesturing||Q.touches&&Q.touches.length>1},t.onPress=function(){v=!1;var Q=C;C=Ha((ie.visualViewport&&ie.visualViewport.scale||1)/p),N.pause(),Q!==C&&wd(c,C>1.01?!0:n?!1:"x"),V=g(),I=u(),L(),M=Sr},t.onRelease=t.onGestureStart=function(Q,at){if(u.offset&&D(),!at)z.restart(!0);else{Zt.cache++;var J=x(),T,ot;n&&(T=g(),ot=T+J*.05*-Q.velocityX/.227,J*=a0(g,T,ot,ji(c,Dn)),N.vars.scrollX=A(ot)),T=u(),ot=T+J*.05*-Q.velocityY/.227,J*=a0(u,T,ot,ji(c,je)),N.vars.scrollY=w(ot),N.invalidate().duration(J).play(.01),(Xs&&N.vars.scrollY>=l||T>=l-1)&&Nt.to({},{onUpdate:X,duration:J})}o&&o(Q)},t.onWheel=function(){N._ts&&N.pause(),Ln()-m>1e3&&(M=0,m=Ln())},t.onChange=function(Q,at,J,T,ot){if(Sr!==M&&L(),at&&n&&g(A(T[2]===at?V+(Q.startX-Q.x):g()+at-T[1])),J){u.offset&&D();var yt=ot[2]===J,zt=yt?I+Q.startY-Q.y:u()+J-ot[1],$=w(zt);yt&&zt!==$&&(I+=$-zt),u($)}(J||at)&&ws()},t.onEnable=function(){wd(c,n?!1:"x"),qt.addEventListener("refresh",X),dn(ie,"resize",X),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=g.smooth=!1),E.enable()},t.onDisable=function(){wd(c,!0),fn(ie,"resize",X),qt.removeEventListener("refresh",X),E.kill()},t.lockAxis=t.lockAxis!==!1,a=new Ve(t),a.iOS=Xs,Xs&&!u()&&u(1),Xs&&Nt.ticker.add(qi),z=a._dc,N=Nt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:E0(u,u(),function(){return N.pause()})},onUpdate:ws,onComplete:z.vars.onComplete}),a};qt.sort=function(s){if(In(s))return ne.sort(s);var t=ie.pageYOffset||0;return qt.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ie.innerHeight}),ne.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};qt.observe=function(s){return new Ve(s)};qt.normalizeScroll=function(s){if(typeof s=="undefined")return kn;if(s===!0&&kn)return kn.enable();if(s===!1){kn&&kn.kill(),kn=s;return}var t=s instanceof Ve?s:Py(s);return kn&&kn.target===t.target&&kn.kill(),Er(t.target)&&(kn=t),t};qt.core={_getVelocityProp:Ih,_inputObserver:b0,_scrollers:Zt,_proxies:Fi,bridge:{ss:function(){Si||Dr("scrollStart"),Si=Ln()},ref:function(){return Tn}}};g0()&&Nt.registerPlugin(qt);var D0="1.3.32";function P0(s,t,e){return Math.max(s,Math.min(t,e))}function Ny(s,t,e){return(1-e)*s+e*t}function By(s,t,e,n){return Ny(s,t,1-Math.exp(-e*n))}function T0(s,t){return(s%t+t)%t}var Uy=.05,Fy=class{constructor(){Tt(this,"isRunning",!1);Tt(this,"value",0);Tt(this,"from",0);Tt(this,"to",0);Tt(this,"currentTime",0);Tt(this,"lerp");Tt(this,"duration");Tt(this,"easing");Tt(this,"onUpdate")}advance(s){var e;if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let n=P0(0,this.currentTime/this.duration,1);t=n>=1;let i=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=By(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<Uy&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),(e=this.onUpdate)==null||e.call(this,this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r==null||r(),this.onUpdate=o}};function Qy(s,t){let e;return function(...n){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,n)},t)}}var Oy=class{constructor(s,t,{autoResize:e=!0,debounce:n=250}={}){Tt(this,"wrapper");Tt(this,"content");Tt(this,"width",0);Tt(this,"height",0);Tt(this,"scrollHeight",0);Tt(this,"scrollWidth",0);Tt(this,"debouncedResize");Tt(this,"wrapperResizeObserver");Tt(this,"contentResizeObserver");Tt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Tt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Tt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=Qy(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var s,t;(s=this.wrapperResizeObserver)==null||s.disconnect(),(t=this.contentResizeObserver)==null||t.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},N0=class{constructor(){Tt(this,"events",{})}emit(s,...t){var n;let e=this.events[s]||[];for(let i=0,r=e.length;i<r;i++)(n=e[i])==null||n.call(e,...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{var e;this.events[s]=(e=this.events[s])==null?void 0:e.filter(n=>t!==n)}}off(s,t){var e;this.events[s]=(e=this.events[s])==null?void 0:e.filter(n=>t!==n)}destroy(){this.events={}}},L0=40,ky=.875,zy=new Set(["button","checkbox","image","reset","submit"]);function Gy(s,t){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&zy.has(s.type)?t===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function Hy({key:s,shiftKey:t},e,n,i){if(t&&s!==" ")return;let r=e*ky;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:L0};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:L0,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:t?-r:r};if(s==="Home")return{deltaX:0,deltaY:-n};if(s==="End")return{deltaX:0,deltaY:i-n}}var Ky=100/6,js={passive:!1};function I0(s,t){return s===1?Ky:s===2?t:1}var Vy=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Tt(this,"element");Tt(this,"options");Tt(this,"touchStart",{x:0,y:0});Tt(this,"lastDelta",{x:0,y:0});Tt(this,"window",{width:0,height:0});Tt(this,"emitter",new N0);Tt(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Tt(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Tt(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Tt(this,"onWheel",s=>{let{deltaMode:t}=s,{deltaX:e,deltaY:n}=s,i=I0(t,this.window.width),r=I0(t,this.window.height);e*=i,n*=r,e*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:n,event:s})});Tt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,js),this.element.addEventListener("touchstart",this.onTouchStart,js),this.element.addEventListener("touchmove",this.onTouchMove,js),this.element.addEventListener("touchend",this.onTouchEnd,js)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,js),this.element.removeEventListener("touchstart",this.onTouchStart,js),this.element.removeEventListener("touchmove",this.onTouchMove,js),this.element.removeEventListener("touchend",this.onTouchEnd,js)}},R0=s=>Math.min(1,1.001-2**(-10*s)),tl=new WeakMap,B0=class U0{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:n=t,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:C=1,autoResize:p=!0,prevent:m,virtualScroll:x,overscroll:M=!0,autoRaf:v=!1,anchors:E=!1,autoToggle:y=!1,allowNestedScroll:A=!1,__experimental__naiveDimensions:w=!1,naiveDimensions:L=w,stopInertiaOnNavigate:D=!1,respectReducedMotion:P=!0,smoothKeyboard:N=!1}={}){Tt(this,"_isScrolling",!1);Tt(this,"_isStopped",!1);Tt(this,"_isLocked",!1);Tt(this,"_isManuallyLocked",!1);Tt(this,"_preventNextNativeScrollEvent",!1);Tt(this,"_resetVelocityTimeout",null);Tt(this,"_rafId",null);Tt(this,"_isDraggingSelection",!1);Tt(this,"_pressedNode",null);Tt(this,"nestedInstances",new Set);Tt(this,"_nestedSweepFrame",0);Tt(this,"_adopter",null);Tt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Tt(this,"isTouching");Tt(this,"isIos");Tt(this,"time",0);Tt(this,"userData",{});Tt(this,"lastVelocity",0);Tt(this,"velocity",0);Tt(this,"direction",0);Tt(this,"options");Tt(this,"targetScroll");Tt(this,"animatedScroll");Tt(this,"animate",new Fy);Tt(this,"emitter",new N0);Tt(this,"dimensions");Tt(this,"virtualScroll");Tt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Tt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Tt(this,"onTransitionEnd",t=>{var e;(e=t.propertyName)!=null&&e.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Tt(this,"onClick",t=>{let e=t.composedPath().flatMap(i=>{if(!(i instanceof HTMLAnchorElement&&i.href))return[];try{return[new URL(i.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let i=e.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=i,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Tt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Tt(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});Tt(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Tt(this,"onKeyDown",t=>{var r,o,a;if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(Gy(e[0],t.key))return;let n=(r=this._pressedNode)==null?void 0:r.deref();if(e[0]===document.body&&(n!=null&&n.isConnected)){e=[];for(let l=n;l;l=(a=(o=l.parentNode)!=null?o:l.host)!=null?a:null)e.push(l)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let i=Hy(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?T0(this.targetScroll,this.limit):this.targetScroll,this.limit);i&&this.onVirtualScroll({...i,event:t},e)});Tt(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:n,deltaY:i,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:i,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let o=r.type.includes("touch"),a=r.type.includes("wheel"),l=r.type==="keydown";if(o&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&i===0;if(this.options.syncTouch&&o&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&n===0,d=this.options.allowNestedScroll==="smooth";if(c||h&&!d)return;let f=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let u=e.slice(0,e.indexOf(this.rootElement)),g=this.options.prevent,C=y=>{var A,w,L,D,P,N;return typeof g=="function"&&(g==null?void 0:g(y))||((A=y.hasAttribute)==null?void 0:A.call(y,"data-lenis-prevent"))||f==="vertical"&&((w=y.hasAttribute)==null?void 0:w.call(y,"data-lenis-prevent-vertical"))||f==="horizontal"&&((L=y.hasAttribute)==null?void 0:L.call(y,"data-lenis-prevent-horizontal"))||o&&((D=y.hasAttribute)==null?void 0:D.call(y,"data-lenis-prevent-touch"))||a&&((P=y.hasAttribute)==null?void 0:P.call(y,"data-lenis-prevent-wheel"))||l&&((N=y.hasAttribute)==null?void 0:N.call(y,"data-lenis-prevent-keyboard"))},p=u.find(y=>y instanceof HTMLElement&&(C(y)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(y,{deltaX:n,deltaY:i})));if(p){d&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!u.slice(u.indexOf(p)).some(y=>y instanceof HTMLElement&&C(y))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,t);return}if(h)return;let m=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,x=!m&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!x){r.cancelable&&r.preventDefault();return}if(!m){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let M=i;this.options.gestureOrientation==="both"?M=Math.abs(i)>Math.abs(n)?i:n:this.options.gestureOrientation==="horizontal"&&(M=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?M:i)>0||this.animatedScroll===this.limit&&(this._adopter?M:i)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let v=o&&this.options.syncTouch,E=o&&r.type==="touchend";E&&(M=Math.sign(M)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+M,{programmatic:!1,...v?{lerp:E?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Tt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Tt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=e,n.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=D0,window.lenis||(window.lenis={}),window.lenis.version=D0,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=R0:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:g,wheelMultiplier:C,autoResize:p,prevent:m,virtualScroll:x,overscroll:M,autoRaf:v,anchors:E,autoToggle:y,allowNestedScroll:A,naiveDimensions:L,stopInertiaOnNavigate:D,respectReducedMotion:P,smoothKeyboard:N},this.dimensions=new Oy(t,e,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Vy(n,{touchMultiplier:g,wheelMultiplier:C}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),tl.set(this.rootElement,this)}static get(t){return tl.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),tl.get(this.rootElement)===this&&tl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){var h;let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let n=(h=t.targetTouches[0])!=null?h:t.changedTouches[0];if(!n)return!1;let i=e.getRangeAt(0).getClientRects();if(i.length===0)return!1;let r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=t,g=e;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let C=null;if(typeof u=="string"?(C=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),C||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(C=u),C){if(this.options.wrapper!==window){let E=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?E.left:E.top}let p=C.getBoundingClientRect(),m=getComputedStyle(C),x=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),M=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);u=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let C=u-this.animatedScroll;C>this.limit/2?u-=this.limit:C<-this.limit/2&&(u+=this.limit)}}else u=P0(0,u,this.limit);if(u===this.targetScroll){c==null||c(this),h==null||h(this);return}if(this.userData=f!=null?f:{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h==null||h(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=R0:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(C,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=C-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=C,this.setScroll(this.scroll),r&&(this.targetScroll=C),p||this.emit(),p&&(this.internalReset(),this.emit(),h==null||h(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(tl.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){var c,h;let n=getComputedStyle(t),i=["auto","overlay","scroll"].includes(n.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!r?"horizontal":"vertical",a=(c=window.lenis)==null?void 0:c.horizontal,l=new U0({wrapper:t,content:(h=t.firstElementChild)!=null?h:t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:n}){var A;let i=Date.now();t._lenis||(t._lenis={});let r=t._lenis,o,a,l,c,h,d,f,u,g,C;if(i-((A=r.time)!=null?A:0)>2e3){r.time=Date.now();let w=window.getComputedStyle(t);if(r.computedStyle=w,o=["auto","overlay","scroll"].includes(w.overflowX),a=["auto","overlay","scroll"].includes(w.overflowY),h=["auto"].includes(w.overscrollBehaviorX),d=["auto"].includes(w.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=t.scrollWidth,u=t.scrollHeight,g=t.clientWidth,C=t.clientHeight,l=f>g,c=u>C,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=u,r.clientWidth=g,r.clientHeight=C,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,u=r.scrollHeight,g=r.clientWidth,C=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let p=Math.abs(e)>=Math.abs(n)?"horizontal":"vertical",m,x,M,v,E,y;if(p==="horizontal")m=Math.round(t.scrollLeft),x=f-g,M=e,v=o,E=l,y=h;else if(p==="vertical")m=Math.round(t.scrollTop),x=u-C,M=n,v=a,E=c,y=d;else return!1;return!y&&(m>=x||m<=0)?!0:(M>0?m<x:m>0)&&v&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){var e,n;let t=this.options.wrapper;return this.isHorizontal?(e=t.scrollX)!=null?e:t.scrollLeft:(n=t.scrollY)!=null?n:t.scrollTop}get scroll(){return this.options.infinite?T0(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var F0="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uvJhB7ryLua38j84sfJU5LDykC6u8mY2rfKFCKzyU+ep8mQ5p/JR6qTyeeWh8oo3nvJ36JvyiTqa8tstl/LQB5bynuaT8q84kfKc6Y7yxOSL8tY2iPLD54Xy1DmD8sHqgvL8NIDy6eV98vo3e/Ln6HfyD+R28koudPIhNnLyDudv8h85bfIM6mryNOVn8kU3ZfIy6GLyRDpg8pYtXPJZ5lnyajhX8lfpVPJ/5FHykDZO8n3nS/KPOUbypOVD8rU3QfKi6D7ytDo98srjOPLJ5jXy2jgw8u/kLvKuQy3yADcq8u3nJ/L/OSLyFOYf8iU4HPIS6RnyOuQW8ks2FPI45xHySjkL8l/lCvIeRAjycDcG8l3oA/JuOv3xg+b68ZU4+PGC6fXxquTy8bs28PGo5+3xujnn8c/l5PHgN+Lxzeje8fXj2fHz5tbxBTnQ8RrlzfErN8vxGOjI8Sk6wvE+5r/xUDi98T3puvFl5LTxY+ex8XQ5rPGJ5arxSUSp8Zs3pvGI6KPxmTqj8bDjnvGu5pvxwDiY8azplfHV5JLx5jaQ8dPnjfHkOYfx+eWE8Qs4gfH46H7xIOR58R7ndvEvOXDxROVt8VY3a/FD6GjxVDpn8WvjYvFp5l/xejhc8WfpWfGP5FTxjudR8Z85S/G05UnxdERI8cY3RfGy6ELx2+M98dnmO/GYRTrx6jg08f/kMfERNy7x/ucm8STmJPHjRCLxNTgg8SLpHfFK5BfxSecU8Vo5DvFv5QvxgDcJ8W3oBvGV4wDxlOb+8FNF/fClOPfwuuTy8Lnn6fDf5efwnkTm8PA34/Dd6ODwBeTa8ATn1/AVOdHwKuXD8E/mwfAORbrwdeS08HPnrPCa5arwWUSj8MDjnfC/5pTw5eSF8Armg/DJRHzwMOR38C7nbvBV5WXwe+Nf8HnmVvCg5FDwnudH8MXlRfCERD7w6+M48OnmL/AQ5SbwNuMg8DTmF/Bb5BLwWecI8H/l/++m4/bvtTjw78vk7u+KQ+fv2jnh7+/l3++vRNjvFuTP7yU5ye865cfv+kPA72Hjuu9f5rHvheSv70VDqO+VOaLvquWY79Hjj+/gOInv9eSH77VDgO8c43rvGuZw70Dkb+8AQ2fvUDlh72XlUu+K5kjvsORG73BDP+/AOTnv1eUw7/vjLu+7QibvCzkg7yDlEe9F5gfva+QF7ypD+O6Q5e7utuPs7nZC3u7b5M/uAObF7ibkw+7lQrXuS+Ws7nHjqu4wQqbub+ac7pbkjO665YLu4eOA7qBCcu4G5WnuLONn7utBWe5R5E3uNkFJ7nXlP+6c4z3uW0Iv7sDkJe7n4iPupkEV7gzkBO4w5frtV+P47RZC6u175ODtouLa7aDl0O3G47/t6+S17RLjpe025JTtW+WK7YHjee2m5G/tzOJp7cvlXu3x403tFuVD7TzjPe075jLtYeQh7YblF+2s4wbt0eT77Pfi6uwc5NnsQeXZ7Pcaz+xn473sjOSz7LLirOxnG6Hs1+OQ7Pvkhewi43TsR+RX7JLjRuy25Dvs3eIp7AHkDOxN4/rrceTh65To3eu848vr4eS/6wfjsesE6a3rLOSP63fjfeuc5F/r5+NM6wzlQesy4/zqx+Td6hLkyuo25avqguSX6qbleOrx5A==";var Q0="mwjKCZ0I4AmdCPYJnAgMCpsIIgqaCC0KmQg4CpsIQwqdCFkKnQhvCpwIhQqbCJsKmgimCpoIsQqbCLwKnQjSCp0I6AqdCP4KmwgUC5oIHwuaCCoLmwg1C50ISwudCGELnQh3C5sIjQuaCJgLmgijC5sIrgucCMQLnQjaC50I8AubCAYMmQgRDJoIHAybCCcMnAg9DJ0IUwydCGkMmwh/DJkIigyaCJUMmwigDJwItgydCMwMnQjiDJsI+AyZCAMNmggODZsIGQ2cCC8NnQhFDZ0IWw2cCHENmQh8DZoIhw2bCJINnAioDZ0Ivg2dCNQNnAjqDZkI9Q2aCAAOmwgLDpwIIQ6dCDcOnQhNDpwIYw6mCMgJowjTCagI3gmiCOkJqAj0CaII/wmnCAoKowgVCqYIIAqlCCsKpAg2CqYIQQqjCEwKqAhXCqIIYgqoCG0Kogh4CqcIgwqjCI4KpgiZCqUIpAqlCK8Kpgi6CqMIxQqoCNAKogjbCqgI5gqiCPEKqAj8CqMIBwumCBILpQgdC6UIKAumCDMLowg+C6gISQuiCFQLqAhfC6IIaguoCHULowiAC6YIiwulCJYLpQihC6YIrAujCLcLpwjCC6IIzQuoCNgLogjjC6gI7gujCPkLpggEDKQIDwylCBoMpgglDKMIMAynCDsMoghGDKgIUQyiCFwMqAhnDKMIcgymCH0MpAiIDKUIkwymCJ4MowipDKcItAyiCL8MqAjKDKII1QyoCOAMowjrDKYI9gykCAENpQgMDaYIFw2jCCINpwgtDaIIOA2oCEMNoghODagIWQ2jCGQNpwhvDaQIeg2lCIUNpgiQDaMImw2nCKYNogixDagIvA2iCMcNqAjSDaMI3Q2nCOgNpAjzDaUI/g2mCAkOowgUDqcIHw6iCCoOqAg1DqIIQA6oCEsOowhWDrEIxwmuCNIJswjdCa0I6AmzCPMJrQj+CbIICQquCBQKsQgfCrAIKgqvCDUKsQhACq4ISwqzCFYKrQhhCrMIbAqtCHcKsgiCCq4IjQqxCJgKsAijCrAIrgqxCLkKrgjECrMIzwqtCNoKswjlCq0I8AqzCPsKrggGC7EIEQuwCBwLsAgnC7EIMguuCD0LswhIC60IUwuzCF4LrQhpC7MIdAuuCH8LsQiKC7AIlQuwCKALsQirC64ItguyCMELrQjMC7MI1wutCOILswjtC64I+AuxCAMMrwgODLAIGQyxCCQMrggvDLIIOgytCEUMswhQDK0IWwyzCGYMrghxDLEIfAyvCIcMsAiSDLEInQyuCKgMsgizDK0IvgyzCMkMrQjUDLMI3wyuCOoMsQj1DK8IAA2wCAsNsQgWDa4IIQ2yCCwNrQg3DbMIQg2tCE0NswhYDa4IYw2yCG4Nrwh5DbAIhA2xCI8NrgiaDbIIpQ2tCLANswi7Da0Ixg2zCNENrgjcDbII5w2vCPINsAj9DbEICA6uCBMOsggeDq0IKQ6zCDQOrQg/DrMISg68CMsJuQjWCb4I4Qm4COwJvgj3CbgIAgq9CA0KuQgYCrwIIwq7CC4Kugg5CrwIRAq5CE8KvghaCrgIZQq+CHAKuAh7Cr0Ihgq5CJEKvAicCrsIpwq7CLIKvAi9CrkIyAq+CNMKuAjeCr4I6Qq4CPQKvgj/CrkICgu8CBULuwggC7sIKwu8CDYLuQhBC74ITAu4CFcLvghiC7gIbQu+CHgLuQiDC7wIjgu7CJkLuwikC7wIrwu5CLoLvQjFC7gI0Au+CNsLuAjmC74I8Qu5CPwLvAgHDLoIEgy7CB0MvAgoDLkIMwy9CD4MuAhJDL4IVAy4CF8MvghqDLkIdQy8CIAMugiLDLsIlgy8CKEMuQisDL0Itwy4CMIMvgjNDLgI2Ay+COMMuQjuDLwI+Qy6CAQNuwgPDbwIGg25CCUNvQgwDbgIOw2+CEYNuAhRDb4IXA25CGcNvQhyDboIfQ27CIgNvAiTDbkIng29CKkNuAi0Db4Ivw24CMoNvgjVDbkI4A29COsNugj2DbsIAQ68CAwOuQgXDr0IIg64CC0Ovgg4DrgIQw7HCMUJxAjQCckI2wnDCOYJyQjxCcMI/AnICAcKxAgSCscIHQrGCCgKxQgzCscIPgrECEkKyQhUCsMIXwrJCGoKwwh1CsgIgArECIsKxwiWCsYIoQrGCKwKxwi3CsQIwgrJCM0KwwjYCskI4wrDCO4KyQj5CsQIBAvHCA8LxggaC8YIJQvHCDALxAg7C8kIRgvDCFELyQhcC8MIZwvJCHILxAh9C8cIiAvGCJMLxgieC8cIqQvECLQLyAi/C8MIygvJCNULwwjgC8kI6wvECPYLxwgBDMUIDAzGCBcMxwgiDMQILQzICDgMwwhDDMkITgzDCFkMyQhkDMQIbwzHCHoMxQiFDMYIkAzHCJsMxAimDMgIsQzDCLwMyQjHDMMI0gzJCN0MxAjoDMcI8wzFCP4MxggJDccIFA3ECB8NyAgqDcMINQ3JCEANwwhLDckIVg3ECGENyAhsDcUIdw3GCIINxwiNDcQImA3ICKMNwwiuDckIuQ3DCMQNyQjPDcQI2g3ICOUNxQjwDcYI+w3HCAYOxAgRDsgIHA7DCCcO0gjKCc8I1QnUCOAJzgjrCdQI9gnOCAEK0wgMCs8IFwrSCCIK0QgtCtAIOArSCEMKzwhOCtQIWQrOCGQK1AhvCs4IegrTCIUKzwiQCtIImwrRCKYK0QixCtIIvArPCMcK1AjSCs4I3QrUCOgKzgjzCtQI/grPCAkL0ggUC9EIHwvRCCoL0gg1C88IQAvUCEsLzghWC9QIYQvOCGwL1Ah3C88IggvSCI0L0QiYC9EIowvSCK4Lzwi5C9MIxAvOCM8L1AjaC84I5QvUCPALzwj7C9IIBgzQCBEM0QgcDNIIJwzPCDIM0wg9DM4ISAzUCFMMzgheDNQIaQzPCHQM0gh/DNAIigzRCJUM0gigDM8IqwzTCLYMzgjBDNQIzAzOCNcM1AjiDM8I7QzSCPgM0AgDDdEIDg3SCBkNzwgkDdMILw3OCDoN1AhFDc4IUA3UCFsNzwhmDdMIcQ3QCHwN0QiHDdIIkg3PCJ0N0wioDc4Isw3UCL4NzgjJDdQI1A3PCN8N0wjqDdAI9Q3RCAAO0ggLDs8IFg7TCCEO3QjICdoI0wnfCN4J2QjpCd8I9AnZCP8J3ggKCtoIFQrdCCAK3AgrCtsINgrdCEEK2ghMCt8IVwrZCGIK3whtCtkIeAreCIMK2giOCt0ImQrcCKQK3AivCt0IugraCMUK3wjQCtkI2wrfCOYK2QjxCt8I/AraCAcL3QgSC9wIHQvcCCgL3QgzC9oIPgvfCEkL2QhUC98IXwvZCGoL3wh1C9oIgAvdCIsL3AiWC9wIoQvdCKwL2gi3C94IwgvZCM0L3wjYC9kI4wvfCO4L2gj5C90IBAzbCA8M3AgaDN0IJQzaCDAM3gg7DNkIRgzfCFEM2QhcDN8IZwzaCHIM3Qh9DNsIiAzcCJMM3QieDNoIqQzeCLQM2Qi/DN8IygzZCNUM3wjgDNoI6wzdCPYM2wgBDdwIDA3dCBcN2ggiDd4ILQ3ZCDgN3whDDdkITg3fCFkN2ghkDd4Ibw3bCHoN3AiFDd0IkA3aCJsN3gimDdkIsQ3fCLwN2QjHDd8I0g3aCN0N3gjoDdsI8w3cCP4N3QgJDtoIFA7oCMYJ5QjRCeoI3AnkCOcJ6gjyCeQI/QnpCAgK5QgTCugIHgrnCCkK5gg0CugIPwrlCEoK6ghVCuQIYArqCGsK5Ah2CukIgQrlCIwK6AiXCucIogrnCK0K6Ai4CuUIwwrqCM4K5AjZCuoI5ArkCO8K6gj6CuUIBQvoCBAL5wgbC+cIJgvoCDEL5Qg8C+oIRwvkCFIL6ghdC+QIaAvqCHML5Qh+C+gIiQvnCJQL5wifC+gIqgvlCLUL6QjAC+QIywvqCNYL5AjhC+oI7AvlCPcL6AgCDOYIDQznCBgM6AgjDOUILgzpCDkM5AhEDOoITwzkCFoM6ghlDOUIcAzoCHsM5giGDOcIkQzoCJwM5QinDOkIsgzkCL0M6gjIDOQI0wzqCN4M5QjpDOgI9AzmCP8M5wgKDegIFQ3lCCAN6QgrDeQINg3qCEEN5AhMDeoIVw3lCGIN6QhtDeYIeA3nCIMN6AiODeUImQ3pCKQN5AivDeoIug3kCMUN6gjQDeUI2w3pCOYN5gjxDecI/A3oCAcO8wjLCfAI1gn1COEJ7wjsCfUI9wnvCAIK9AgNCvAIGArzCCMK8gguCvEIOQrzCEQK8AhPCvUIWgrvCGUK9QhwCu8Iewr0CIYK8AiRCvMInAryCKcK8giyCvMIvQrwCMgK9QjTCu8I3gr1COkK7wj0CvUI/wrwCAoL8wgVC/IIIAvyCCsL8wg2C/AIQQv1CEwL7whXC/UIYgvvCG0L9Qh4C/AIgwvzCI4L8giZC/IIpAvzCK8L8Ai6C/QIxQvvCNAL9QjbC+8I5gv1CPEL8Aj8C/MIBwzxCBIM8ggdDPMIKAzwCDMM9Ag+DO8ISQz1CFQM7whfDPUIagzwCHUM8wiADPEIiwzyCJYM8wihDPAIrAz0CLcM7wjCDPUIzQzvCNgM9QjjDPAI7gzzCPkM8QgEDfIIDw3zCBoN8AglDfQIMA3vCDsN9QhGDe8IUQ31CFwN8AhnDfQIcg3xCH0N8giIDfMIkw3wCJ4N9AipDe8ItA31CL8N7wjKDfUI1Q3wCOAN9AjrDfEI9g3+CMUJ+wjQCQAJ2wn6COYJAAnxCfoI/An/CAcK+wgSCv4IHQr9CCgK/AgzCv4IPgr7CEkKAAlUCvoIXwoACWoK+gh1Cv8IgAr7CIsK/giWCv0IoQr9CKwK/gi3CvsIwgoACc0K+gjYCgAJ4wr6CO4KAAn5CvsIBAv+CA8L/QgaC/0IJQv+CDAL+wg7CwAJRgv6CFELAAlcC/oIZwsACXIL+wh9C/4IiAv9CJML/QieC/4IqQv7CLQL/wi/C/oIygsACdUL+gjgCwAJ6wv7CPYL/ggBDPwIDAz9CBcM/ggiDPsILQz/CDgM+ghDDAAJTgz6CFkMAAlkDPsIbwz+CHoM/AiFDP0IkAz+CJsM+wimDP8IsQz6CLwMAAnHDPoI0gwACd0M+wjoDP4I8wz8CP4M/QgJDf4IFA37CB8N/wgqDfoINQ0ACUAN+ghLDQAJVg37CGEN/whsDfwIdw39CIIN/giNDfsImA3/CKMN+giuDQAJuQ36CMQNAAnPDfsI2g3/COUNCQnJCQYJ1AkLCd8JBQnqCQsJ9QkFCQAKCgkLCgYJFgoJCSEKCAksCgcJNwoJCUIKBglNCgsJWAoFCWMKCwluCgUJeQoKCYQKBgmPCgkJmgoICaUKCAmwCgkJuwoGCcYKCwnRCgUJ3AoLCecKBQnyCgsJ/QoGCQgLCQkTCwgJHgsICSkLCQk0CwYJPwsLCUoLBQlVCwsJYAsFCWsLCwl2CwYJgQsJCYwLCAmXCwgJogsJCa0LBgm4CwoJwwsFCc4LCwnZCwUJ5AsLCe8LBgn6CwkJBQwHCRAMCAkbDAkJJgwGCTEMCgk8DAUJRwwLCVIMBQldDAsJaAwGCXMMCQl+DAcJiQwICZQMCQmfDAYJqgwKCbUMBQnADAsJywwFCdYMCwnhDAYJ7AwJCfcMBwkCDQgJDQ0JCRgNBgkjDQoJLg0FCTkNCwlEDQUJTw0LCVoNBgllDQoJcA0HCXsNCAmGDQkJkQ0GCZwNCgmnDQUJsg0LCb0NBQnIDQsJ0w0GCd4NFAnJCREJ1AkWCd8JEAnqCRYJ9QkQCQAKFQkLChEJFgoUCSEKEwksChIJNwoUCUIKEQlNChYJWAoQCWMKFgluChAJeQoVCYQKEQmPChQJmgoTCaUKEwmwChQJuwoRCcYKFgnRChAJ3AoWCecKEAnyChYJ/QoRCQgLFAkTCxMJHgsTCSkLFAk0CxEJPwsWCUoLEAlVCxYJYAsQCWsLFgl2CxEJgQsUCYwLEwmXCxMJogsUCa0LEQm4CxUJwwsQCc4LFgnZCxAJ5AsWCe8LEQn6CxQJBQwSCRAMEwkbDBQJJgwRCTEMFQk8DBAJRwwWCVIMEAldDBYJaAwRCXMMFAl+DBIJiQwTCZQMFAmfDBEJqgwVCbUMEAnADBYJywwQCdYMFgnhDBEJ7AwUCfcMEgkCDRMJDQ0UCRgNEQkjDRUJLg0QCTkNFglEDRAJTw0WCVoNEQllDRUJcA0SCXsNEwmGDRQJkQ0RCZwNFQmnDRAJsg0WCb0NEAnIDRYJ0w0RCd4NHwnGCRwJ0QkhCdwJGwnnCSEJ8gkbCf0JIAkIChwJEwofCR4KHgkpCh0JNAofCT8KHAlKCiEJVQobCWAKIQlrChsJdgogCYEKHAmMCh8JlwoeCaIKHgmtCh8JuAocCcMKIQnOChsJ2QohCeQKGwnvCiEJ+gocCQULHwkQCx4JGwseCSYLHwkxCxwJPAshCUcLGwlSCyEJXQsbCWgLIQlzCxwJfgsfCYkLHgmUCx4JnwsfCaoLHAm1CyAJwAsbCcsLIQnWCxsJ4QshCewLHAn3Cx8JAgwdCQ0MHgkYDB8JIwwcCS4MIAk5DBsJRAwhCU8MGwlaDCEJZQwcCXAMHwl7DB0JhgweCZEMHwmcDBwJpwwgCbIMGwm9DCEJyAwbCdMMIQneDBwJ6QwfCfQMHQn/DB4JCg0fCRUNHAkgDSAJKw0bCTYNIQlBDRsJTA0hCVcNHAliDSAJbQ0dCXgNHgmDDR8Jjg0cCZkNIAmkDRsJrw0hCboNGwnFDSEJ0A0cCdsNKgnLCScJ1gksCeEJJgnsCSwJ9wkmCQIKKwkNCicJGAoqCSMKKQkuCigJOQoqCUQKJwlPCiwJWgomCWUKLAlwCiYJeworCYYKJwmRCioJnAopCacKKQmyCioJvQonCcgKLAnTCiYJ3gosCekKJgn0CiwJ/wonCQoLKgkVCykJIAspCSsLKgk2CycJQQssCUwLJglXCywJYgsmCW0LLAl4CycJgwsqCY4LKQmZCykJpAsqCa8LJwm6CysJxQsmCdALLAnbCyYJ5gssCfELJwn8CyoJBwwoCRIMKQkdDCoJKAwnCTMMKwk+DCYJSQwsCVQMJglfDCwJagwnCXUMKgmADCgJiwwpCZYMKgmhDCcJrAwrCbcMJgnCDCwJzQwmCdgMLAnjDCcJ7gwqCfkMKAkEDSkJDw0qCRoNJwklDSsJMA0mCTsNLAlGDSYJUQ0sCVwNJwlnDSsJcg0oCX0NKQmIDSoJkw0nCZ4NKwmpDSYJtA0sCb8NJgnKDSwJ1Q01CcYJMgnRCTcJ3AkxCecJNwnyCTEJ/Qk2CQgKMgkTCjUJHgo0CSkKMwk0CjUJPwoyCUoKNwlVCjEJYAo3CWsKMQl2CjYJgQoyCYwKNQmXCjQJogo0Ca0KNQm4CjIJwwo3Cc4KMQnZCjcJ5AoxCe8KNwn6CjIJBQs1CRALNAkbCzQJJgs1CTELMgk8CzcJRwsxCVILNwldCzEJaAs3CXMLMgl+CzUJiQs0CZQLNAmfCzUJqgsyCbULNgnACzEJyws3CdYLMQnhCzcJ7AsyCfcLNQkCDDMJDQw0CRgMNQkjDDIJLgw2CTkMMQlEDDcJTwwxCVoMNwllDDIJcAw1CXsMMwmGDDQJkQw1CZwMMgmnDDYJsgwxCb0MNwnIDDEJ0ww3Cd4MMgnpDDUJ9AwzCf8MNAkKDTUJFQ0yCSANNgkrDTEJNg03CUENMQlMDTcJVw0yCWINNgltDTMJeA00CYMNNQmODTIJmQ02CaQNMQmvDTcJug0xCcUNNwnQDTIJ2w1ACckJPQnUCUIJ3wk8CeoJQgn1CTwJAApBCQsKPQkWCkAJIQo/CSwKPgk3CkAJQgo9CU0KQglYCjwJYwpCCW4KPAl5CkEJhAo9CY8KQAmaCj8JpQo/CbAKQAm7Cj0JxgpCCdEKPAncCkIJ5wo8CfIKQgn9Cj0JCAtACRMLPwkeCz8JKQtACTQLPQk/C0IJSgs8CVULQglgCzwJawtCCXYLPQmBC0AJjAs/CZcLPwmiC0AJrQs9CbgLQQnDCzwJzgtCCdkLPAnkC0IJ7ws9CfoLQAkFDD4JEAw/CRsMQAkmDD0JMQxBCTwMPAlHDEIJUgw8CV0MQgloDD0JcwxACX4MPgmJDD8JlAxACZ8MPQmqDEEJtQw8CcAMQgnLDDwJ1gxCCeEMPQnsDEAJ9ww+CQINPwkNDUAJGA09CSMNQQkuDTwJOQ1CCUQNPAlPDUIJWg09CWUNQQlwDT4Jew0/CYYNQAmRDT0JnA1BCacNPAmyDUIJvQ08CcgNQgnTDT0J3g1LCckJSAnUCU0J3wlHCeoJTQn1CUcJAApMCQsKSAkWCksJIQpKCSwKSQk3CksJQgpICU0KTQlYCkcJYwpNCW4KRwl5CkwJhApICY8KSwmaCkoJpQpKCbAKSwm7CkgJxgpNCdEKRwncCk0J5wpHCfIKTQn9CkgJCAtLCRMLSgkeC0oJKQtLCTQLSAk/C00JSgtHCVULTQlgC0cJawtNCXYLSAmBC0sJjAtKCZcLSgmiC0sJrQtICbgLTAnDC0cJzgtNCdkLRwnkC00J7wtICfoLSwkFDEkJEAxKCRsMSwkmDEgJMQxMCTwMRwlHDE0JUgxHCV0MTQloDEgJcwxLCX4MSQmJDEoJlAxLCZ8MSAmqDEwJtQxHCcAMTQnLDEcJ1gxNCeEMSAnsDEsJ9wxJCQINSgkNDUsJGA1ICSMNTAkuDUcJOQ1NCUQNRwlPDU0JWg1ICWUNTAlwDUkJew1KCYYNSwmRDUgJnA1MCacNRwmyDU0JvQ1HCcgNTQnTDUgJ3g1WCcUJUwnQCVgJ2wlSCeYJWAnxCVIJ/AlXCQcKUwkSClYJHQpVCSgKVAkzClYJPgpTCUkKWAlUClIJXwpYCWoKUgl1ClcJgApTCYsKVgmWClUJoQpVCawKVgm3ClMJwgpYCc0KUgnYClgJ4wpSCe4KWAn5ClMJBAtWCQ8LVQkaC1UJJQtWCTALUwk7C1gJRgtSCVELWAlcC1IJZwtYCXILUwl9C1YJiAtVCZMLVQmeC1YJqQtTCbQLVwm/C1IJygtYCdULUgngC1gJ6wtTCfYLVgkBDFQJDAxVCRcMVgkiDFMJLQxXCTgMUglDDFgJTgxSCVkMWAlkDFMJbwxWCXoMVAmFDFUJkAxWCZsMUwmmDFcJsQxSCbwMWAnHDFIJ0gxYCd0MUwnoDFYJ8wxUCf4MVQkJDVYJFA1TCR8NVwkqDVIJNQ1YCUANUglLDVgJVg1TCWENVwlsDVQJdw1VCYINVgmNDVMJmA1XCaMNUgmuDVgJuQ1SCcQNWAnPDVMJ2g1XCeUNYQnLCV4J1gljCeEJXQnsCWMJ9wldCQIKYgkNCl4JGAphCSMKYAkuCl8JOQphCUQKXglPCmMJWgpdCWUKYwlwCl0JewpiCYYKXgmRCmEJnApgCacKYAmyCmEJvQpeCcgKYwnTCl0J3gpjCekKXQn0CmMJ/wpeCQoLYQkVC2AJIAtgCSsLYQk2C14JQQtjCUwLXQlXC2MJYgtdCW0LYwl4C14JgwthCY4LYAmZC2AJpAthCa8LXgm6C2IJxQtdCdALYwnbC10J5gtjCfELXgn8C2EJBwxfCRIMYAkdDGEJKAxeCTMMYgk+DF0JSQxjCVQMXQlfDGMJagxeCXUMYQmADF8JiwxgCZYMYQmhDF4JrAxiCbcMXQnCDGMJzQxdCdgMYwnjDF4J7gxhCfkMXwkEDWAJDw1hCRoNXgklDWIJMA1dCTsNYwlGDV0JUQ1jCVwNXglnDWIJcg1fCX0NYAmIDWEJkw1eCZ4NYgmpDV0JtA1jCb8NXQnKDWMJ1Q1eCeANbAnGCWkJ0QluCdwJaAnnCW4J8gloCf0JbQkICmkJEwpsCR4KawkpCmoJNApsCT8KaQlKCm4JVQpoCWAKbglrCmgJdgptCYEKaQmMCmwJlwprCaIKawmtCmwJuAppCcMKbgnOCmgJ2QpuCeQKaAnvCm4J+gppCQULbAkQC2sJGwtrCSYLbAkxC2kJPAtuCUcLaAlSC24JXQtoCWgLbglzC2kJfgtsCYkLawmUC2sJnwtsCaoLaQm1C20JwAtoCcsLbgnWC2gJ4QtuCewLaQn3C2wJAgxqCQ0MawkYDGwJIwxpCS4MbQk5DGgJRAxuCU8MaAlaDG4JZQxpCXAMbAl7DGoJhgxrCZEMbAmcDGkJpwxtCbIMaAm9DG4JyAxoCdMMbgneDGkJ6QxsCfQMagn/DGsJCg1sCRUNaQkgDW0JKw1oCTYNbglBDWgJTA1uCVcNaQliDW0JbQ1qCXgNawmDDWwJjg1pCZkNbQmkDWgJrw1uCboNaAnFDW4J0A1pCdsNdwnICXQJ0wl5Cd4JcwnpCXkJ9AlzCf8JeAkKCnQJFQp3CSAKdgkrCnUJNgp3CUEKdAlMCnkJVwpzCWIKeQltCnMJeAp4CYMKdAmOCncJmQp2CaQKdgmvCncJugp0CcUKeQnQCnMJ2wp5CeYKcwnxCnkJ/Ap0CQcLdwkSC3YJHQt2CSgLdwkzC3QJPgt5CUkLcwlUC3kJXwtzCWoLeQl1C3QJgAt3CYsLdgmWC3YJoQt3CawLdAm3C3gJwgtzCc0LeQnYC3MJ4wt5Ce4LdAn5C3cJBAx1CQ8MdgkaDHcJJQx0CTAMeAk7DHMJRgx5CVEMcwlcDHkJZwx0CXIMdwl9DHUJiAx2CZMMdwmeDHQJqQx4CbQMcwm/DHkJygxzCdUMeQngDHQJ6wx3CfYMdQkBDXYJDA13CRcNdAkiDXgJLQ1zCTgNeQlDDXMJTg15CVkNdAlkDXgJbw11CXoNdgmFDXcJkA10CZsNeAmmDXMJsQ15CbwNcwnHDXkJ0g2CCcoJfwnVCYQJ4Al+CesJhAn2CX4JAQqDCQwKfwkXCoIJIgqBCS0KgAk4CoIJQwp/CU4KhAlZCn4JZAqECW8Kfgl6CoMJhQp/CZAKggmbCoEJpgqBCbEKggm8Cn8JxwqECdIKfgndCoQJ6Ap+CfMKhAn+Cn8JCQuCCRQLgQkfC4EJKguCCTULfwlAC4QJSwt+CVYLhAlhC34JbAuECXcLfwmCC4IJjQuBCZgLgQmjC4IJrgt/CbkLgwnEC34JzwuECdoLfgnlC4QJ8At/CfsLggkGDIAJEQyBCRwMggknDH8JMgyDCT0MfglIDIQJUwx+CV4MhAlpDH8JdAyCCX8MgAmKDIEJlQyCCaAMfwmrDIMJtgx+CcEMhAnMDH4J1wyECeIMfwntDIIJ+AyACQMNgQkODYIJGQ1/CSQNgwkvDX4JOg2ECUUNfglQDYQJWw1/CWYNgwlxDYAJfA2BCYcNggmSDX8JnQ2DCagNfgmzDYQJvg1+CckNjQnFCYoJ0AmPCdsJiQnmCY8J8QmJCfwJjgkHCooJEgqNCR0KjAkoCosJMwqNCT4KiglJCo8JVAqJCV8KjwlqCokJdQqOCYAKigmLCo0JlgqMCaEKjAmsCo0JtwqKCcIKjwnNCokJ2AqPCeMKiQnuCo8J+QqKCQQLjQkPC4wJGguMCSULjQkwC4oJOwuPCUYLiQlRC48JXAuJCWcLjwlyC4oJfQuNCYgLjAmTC4wJnguNCakLigm0C44JvwuJCcoLjwnVC4kJ4AuPCesLign2C40JAQyLCQwMjAkXDI0JIgyKCS0Mjgk4DIkJQwyPCU4MiQlZDI8JZAyKCW8MjQl6DIsJhQyMCZAMjQmbDIoJpgyOCbEMiQm8DI8JxwyJCdIMjwndDIoJ6AyNCfMMiwn+DIwJCQ2NCRQNigkfDY4JKg2JCTUNjwlADYkJSw2PCVYNiglhDY4JbA2LCXcNjAmCDY0JjQ2KCZgNjgmjDYkJrg2PCbkNiQnEDZgJywmVCdYJmgnhCZQJ7AmaCfcJlAkCCpkJDQqVCRgKmAkjCpcJLgqWCTkKmAlECpUJTwqaCVoKlAllCpoJcAqUCXsKmQmGCpUJkQqYCZwKlwmnCpcJsgqYCb0KlQnICpoJ0wqUCd4KmgnpCpQJ9AqaCf8KlQkKC5gJFQuXCSALlwkrC5gJNguVCUELmglMC5QJVwuaCWILlAltC5oJeAuVCYMLmAmOC5cJmQuXCaQLmAmvC5UJuguZCcULlAnQC5oJ2wuUCeYLmgnxC5UJ/AuYCQcMlgkSDJcJHQyYCSgMlQkzDJkJPgyUCUkMmglUDJQJXwyaCWoMlQl1DJgJgAyWCYsMlwmWDJgJoQyVCawMmQm3DJQJwgyaCc0MlAnYDJoJ4wyVCe4MmAn5DJYJBA2XCQ8NmAkaDZUJJQ2ZCTANlAk7DZoJRg2UCVENmglcDZUJZw2ZCXINlgl9DZcJiA2YCZMNlQmeDZkJqQ2UCbQNownGCaAJ0QmlCdwJnwnnCaUJ8gmfCf0JpAkICqAJEwqjCR4KogkpCqEJNAqjCT8KoAlKCqUJVQqfCWAKpQlrCp8JdgqkCYEKoAmMCqMJlwqiCaIKogmtCqMJuAqgCcMKpQnOCp8J2QqlCeQKnwnvCqUJ+gqgCQULowkQC6IJGwuiCSYLowkxC6AJPAulCUcLnwlSC6UJXQufCWgLpQlzC6AJfgujCYkLogmUC6IJnwujCaoLoAm1C6QJwAufCcsLpQnWC58J4QulCewLoAn3C6MJAgyhCQ0MogkYDKMJIwygCS4MpAk5DJ8JRAylCU8MnwlaDKUJZQygCXAMowl7DKEJhgyiCZEMowmcDKAJpwykCbIMnwm9DKUJyAyfCdMMpQneDKAJ6QyjCfQMoQn/DKIJCg2jCRUNoAkgDaQJKw2fCTYNpQlBDZ8JTA2lCVcNoAliDaQJbQ2hCXgNogmDDaMJjg2gCZkNpAmkDZ8Jrw2uCcgJqwnTCbAJ3gmqCekJsAn0CaoJ/wmvCQoKqwkVCq4JIAqtCSsKrAk2Cq4JQQqrCUwKsAlXCqoJYgqwCW0Kqgl4Cq8JgwqrCY4KrgmZCq0JpAqtCa8Krgm6CqsJxQqwCdAKqgnbCrAJ5gqqCfEKsAn8CqsJBwuuCRILrQkdC60JKAuuCTMLqwk+C7AJSQuqCVQLsAlfC6oJaguwCXULqwmAC64JiwutCZYLrQmhC64JrAurCbcLrwnCC6oJzQuwCdgLqgnjC7AJ7gurCfkLrgkEDKwJDwytCRoMrgklDKsJMAyvCTsMqglGDLAJUQyqCVwMsAlnDKsJcgyuCX0MrAmIDK0JkwyuCZ4MqwmpDK8JtAyqCb8MsAnKDKoJ1QywCeAMqwnrDK4J9gysCQENrQkMDa4JFw2rCSINrwktDaoJOA2wCUMNqglODbAJWQ2rCWQNrwlvDawJeg2tCYUNrgmQDasJmw2vCaYNuQnKCbYJ1Qm7CeAJtQnrCbsJ9gm1CQEKugkMCrYJFwq5CSIKuAktCrcJOAq5CUMKtglOCrsJWQq1CWQKuwlvCrUJegq6CYUKtgmQCrkJmwq4CaYKuAmxCrkJvAq2CccKuwnSCrUJ3Qq7CegKtQnzCrsJ/gq2CQkLuQkUC7gJHwu4CSoLuQk1C7YJQAu7CUsLtQlWC7sJYQu1CWwLuwl3C7YJggu5CY0LuAmYC7gJowu5Ca4Ltgm5C7oJxAu1Cc8LuwnaC7UJ5Qu7CfALtgn7C7kJBgy3CREMuAkcDLkJJwy2CTIMugk9DLUJSAy7CVMMtQleDLsJaQy2CXQMuQl/DLcJigy4CZUMuQmgDLYJqwy6CbYMtQnBDLsJzAy1CdcMuwniDLYJ7Qy5CfgMtwkDDbgJDg25CRkNtgkkDboJLw21CToNuwlFDbUJUA27CVsNtglmDboJcQ23CXwNuAmHDbkJkg22CZ0NxAnFCcEJ0AnGCdsJwAnmCcYJ8QnACfwJxQkHCsEJEgrECR0KwwkoCsIJMwrECT4KwQlJCsYJVArACV8KxglqCsAJdQrFCYAKwQmLCsQJlgrDCaEKwwmsCsQJtwrBCcIKxgnNCsAJ2ArGCeMKwAnuCsYJ+QrBCQQLxAkPC8MJGgvDCSULxAkwC8EJOwvGCUYLwAlRC8YJXAvACWcLxglyC8EJfQvECYgLwwmTC8MJngvECakLwQm0C8UJvwvACcoLxgnVC8AJ4AvGCesLwQn2C8QJAQzCCQwMwwkXDMQJIgzBCS0MxQk4DMAJQwzGCU4MwAlZDMYJZAzBCW8MxAl6DMIJhQzDCZAMxAmbDMEJpgzFCbEMwAm8DMYJxwzACdIMxgndDMEJ6AzECfMMwgn+DMMJCQ3ECRQNwQkfDcUJKg3ACTUNxglADcAJSw3GCVYNwQlhDcUJbA3CCXcNwwmCDcQJjQ3BCZgNzwnLCcwJ1gnRCeEJywnsCdEJ9wnLCQIK0AkNCswJGArPCSMKzgkuCs0JOQrPCUQKzAlPCtEJWgrLCWUK0QlwCssJewrQCYYKzAmRCs8JnArOCacKzgmyCs8JvQrMCcgK0QnTCssJ3grRCekKywn0CtEJ/wrMCQoLzwkVC84JIAvOCSsLzwk2C8wJQQvRCUwLywlXC9EJYgvLCW0L0Ql4C8wJgwvPCY4LzgmZC84JpAvPCa8LzAm6C9AJxQvLCdAL0QnbC8sJ5gvRCfELzAn8C88JBwzNCRIMzgkdDM8JKAzMCTMM0Ak+DMsJSQzRCVQMywlfDNEJagzMCXUMzwmADM0JiwzOCZYMzwmhDMwJrAzQCbcMywnCDNEJzQzLCdgM0QnjDMwJ7gzPCfkMzQkEDc4JDw3PCRoNzAklDdAJMA3LCTsN0QlGDcsJUQ3RCVwNzAlnDdAJcg3NCX0NzgmIDc8Jkw3aCccJ1wnSCdwJ3QnWCegJ3AnzCdYJ/gnbCQkK1wkUCtoJHwrZCSoK2Ak1CtoJQArXCUsK3AlWCtYJYQrcCWwK1gl3CtsJggrXCY0K2gmYCtkJowrZCa4K2gm5CtcJxArcCc8K1gnaCtwJ5QrWCfAK3An7CtcJBgvaCREL2QkcC9kJJwvaCTIL1wk9C9wJSAvWCVML3AleC9YJaQvcCXQL1wl/C9oJigvZCZUL2QmgC9oJqwvXCbYL2wnBC9YJzAvcCdcL1gniC9wJ7QvXCfgL2gkDDNgJDgzZCRkM2gkkDNcJLwzbCToM1glFDNwJUAzWCVsM3AlmDNcJcQzaCXwM2AmHDNkJkgzaCZ0M1wmoDNsJswzWCb4M3AnJDNYJ1AzcCd8M1wnqDNoJ9QzYCQAN2QkLDdoJFg3XCSEN2wksDdYJNw3cCUIN1glNDdwJWA3XCWMN2wluDdgJeQ3ZCYQN5QnHCeIJ0gnnCd0J4QnoCecJ8wnhCf4J5gkJCuIJFArlCR8K5AkqCuMJNQrlCUAK4glLCucJVgrhCWEK5wlsCuEJdwrmCYIK4gmNCuUJmArkCaMK5AmuCuUJuQriCcQK5wnPCuEJ2grnCeUK4QnwCucJ+wriCQYL5QkRC+QJHAvkCScL5QkyC+IJPQvnCUgL4QlTC+cJXgvhCWkL5wl0C+IJfwvlCYoL5AmVC+QJoAvlCasL4gm2C+YJwQvhCcwL5wnXC+EJ4gvnCe0L4gn4C+UJAwzjCQ4M5AkZDOUJJAziCS8M5gk6DOEJRQznCVAM4QlbDOcJZgziCXEM5Ql8DOMJhwzkCZIM5QmdDOIJqAzmCbMM4Qm+DOcJyQzhCdQM5wnfDOIJ6gzlCfUM4wkADeQJCw3lCRYN4gkhDeYJLA3hCTcN5wlCDeEJTQ3nCVgN4gljDeYJbg3jCXkN5AmEDfAJygntCdUJ8gngCewJ6wnyCfYJ7AkBCvEJDArtCRcK8AkiCu8JLQruCTgK8AlDCu0JTgryCVkK7AlkCvIJbwrsCXoK8QmFCu0JkArwCZsK7wmmCu8JsQrwCbwK7QnHCvIJ0grsCd0K8gnoCuwJ8wryCf4K7QkJC/AJFAvvCR8L7wkqC/AJNQvtCUAL8glLC+wJVgvyCWEL7AlsC/IJdwvtCYIL8AmNC+8JmAvvCaML8AmuC+0JuQvxCcQL7AnPC/IJ2gvsCeUL8gnwC+0J+wvwCQYM7gkRDO8JHAzwCScM7QkyDPEJPQzsCUgM8glTDOwJXgzyCWkM7Ql0DPAJfwzuCYoM7wmVDPAJoAztCasM8Qm2DOwJwQzyCcwM7AnXDPIJ4gztCe0M8An4DO4JAw3vCQ4N8AkZDe0JJA3xCS8N7Ak6DfIJRQ3sCVAN8glbDe0JZg3xCXEN7gl8DfsJxQn4CdAJ/QnbCfcJ5gn9CfEJ9wn8CfwJBwr4CRIK+wkdCvoJKAr5CTMK+wk+CvgJSQr9CVQK9wlfCv0Jagr3CXUK/AmACvgJiwr7CZYK+gmhCvoJrAr7CbcK+AnCCv0JzQr3CdgK/QnjCvcJ7gr9CfkK+AkEC/sJDwv6CRoL+gklC/sJMAv4CTsL/QlGC/cJUQv9CVwL9wlnC/0Jcgv4CX0L+wmIC/oJkwv6CZ4L+wmpC/gJtAv8Cb8L9wnKC/0J1Qv3CeAL/QnrC/gJ9gv7CQEM+QkMDPoJFwz7CSIM+AktDPwJOAz3CUMM/QlODPcJWQz9CWQM+AlvDPsJegz5CYUM+gmQDPsJmwz4CaYM/AmxDPcJvAz9CccM9wnSDP0J3Qz4CegM+wnzDPkJ/gz6CQkN+wkUDfgJHw38CSoN9wk1Df0JQA33CUsN/QlWDfgJYQ38CWwN+Ql3DQYKygkDCtUJCArgCQIK6wkICvYJAgoBCgcKDAoDChcKBgoiCgUKLQoECjgKBgpDCgMKTgoIClkKAgpkCggKbwoCCnoKBwqFCgMKkAoGCpsKBQqmCgUKsQoGCrwKAwrHCggK0goCCt0KCAroCgIK8woICv4KAwoJCwYKFAsFCh8LBQoqCwYKNQsDCkALCApLCwIKVgsICmELAgpsCwgKdwsDCoILBgqNCwUKmAsFCqMLBgquCwMKuQsHCsQLAgrPCwgK2gsCCuULCArwCwMK+wsGCgYMBAoRDAUKHAwGCicMAwoyDAcKPQwCCkgMCApTDAIKXgwICmkMAwp0DAYKfwwECooMBQqVDAYKoAwDCqsMBwq2DAIKwQwICswMAgrXDAgK4gwDCu0MBgr4DAQKAw0FCg4NBgoZDQMKJA0HCi8NAgo6DQgKRQ0CClANCApbDQMKZg0HCnENEQrHCQ4K0gkTCt0JDQroCRMK8wkNCv4JEgoJCg4KFAoRCh8KEAoqCg8KNQoRCkAKDgpLChMKVgoNCmEKEwpsCg0KdwoSCoIKDgqNChEKmAoQCqMKEAquChEKuQoOCsQKEwrPCg0K2goTCuUKDQrwChMK+woOCgYLEQoRCxAKHAsQCicLEQoyCw4KPQsTCkgLDQpTCxMKXgsNCmkLEwp0Cw4KfwsRCooLEAqVCxAKoAsRCqsLDgq2CxIKwQsNCswLEwrXCw0K4gsTCu0LDgr4CxEKAwwPCg4MEAoZDBEKJAwOCi8MEgo6DA0KRQwTClAMDQpbDBMKZgwOCnEMEQp8DA8KhwwQCpIMEQqdDA4KqAwSCrMMDQq+DBMKyQwNCtQMEwrfDA4K6gwRCvUMDwoADRAKCw0RChYNDgohDRIKLA0NCjcNEwpCDQ0KTQ0TClgNDgpjDRwKxwkZCtIJHgrdCRgK6AkeCvMJGAr+CR0KCQoZChQKHAofChsKKgoaCjUKHApAChkKSwoeClYKGAphCh4KbAoYCncKHQqCChkKjQocCpgKGwqjChsKrgocCrkKGQrECh4KzwoYCtoKHgrlChgK8AoeCvsKGQoGCxwKEQsbChwLGwonCxwKMgsZCj0LHgpICxgKUwseCl4LGAppCx4KdAsZCn8LHAqKCxsKlQsbCqALHAqrCxkKtgsdCsELGArMCx4K1wsYCuILHgrtCxkK+AscCgMMGgoODBsKGQwcCiQMGQovDB0KOgwYCkUMHgpQDBgKWwweCmYMGQpxDBwKfAwaCocMGwqSDBwKnQwZCqgMHQqzDBgKvgweCskMGArUDB4K3wwZCuoMHAr1DBoKAA0bCgsNHAoWDRkKIQ0dCiwNGAo3DR4KQg0YCk0NHgpYDRkKYw0nCssJJArWCSkK4QkjCuwJKQr3CSMKAgooCg0KJAoYCicKIwomCi4KJQo5CicKRAokCk8KKQpaCiMKZQopCnAKIwp7CigKhgokCpEKJwqcCiYKpwomCrIKJwq9CiQKyAopCtMKIwreCikK6QojCvQKKQr/CiQKCgsnChULJgogCyYKKwsnCjYLJApBCykKTAsjClcLKQpiCyMKbQspCngLJAqDCycKjgsmCpkLJgqkCycKrwskCroLKArFCyMK0AspCtsLIwrmCykK8QskCvwLJwoHDCUKEgwmCh0MJwooDCQKMwwoCj4MIwpJDCkKVAwjCl8MKQpqDCQKdQwnCoAMJQqLDCYKlgwnCqEMJAqsDCgKtwwjCsIMKQrNDCMK2AwpCuMMJAruDCcK+QwlCgQNJgoPDScKGg0kCiUNKAowDSMKOw0pCkYNIwpRDSkKXA0yCsUJLwrQCTQK2wkuCuYJNArxCS4K/AkzCgcKLwoSCjIKHQoxCigKMAozCjIKPgovCkkKNApUCi4KXwo0CmoKLgp1CjMKgAovCosKMgqWCjEKoQoxCqwKMgq3Ci8Kwgo0Cs0KLgrYCjQK4wouCu4KNAr5Ci8KBAsyCg8LMQoaCzEKJQsyCjALLwo7CzQKRgsuClELNApcCy4KZws0CnILLwp9CzIKiAsxCpMLMQqeCzIKqQsvCrQLMwq/Cy4Kygs0CtULLgrgCzQK6wsvCvYLMgoBDDAKDAwxChcMMgoiDC8KLQwzCjgMLgpDDDQKTgwuClkMNApkDC8KbwwyCnoMMAqFDDEKkAwyCpsMLwqmDDMKsQwuCrwMNArHDC4K0gw0Ct0MLwroDDIK8wwwCv4MMQoJDTIKFA0vCh8NMwoqDS4KNQ00CkANLgpLDT0Kygk6CtUJPwrgCTkK6wk/CvYJOQoBCj4KDAo6ChcKPQoiCjwKLQo7CjgKPQpDCjoKTgo/ClkKOQpkCj8Kbwo5CnoKPgqFCjoKkAo9CpsKPAqmCjwKsQo9CrwKOgrHCj8K0go5Ct0KPwroCjkK8wo/Cv4KOgoJCz0KFAs8Ch8LPAoqCz0KNQs6CkALPwpLCzkKVgs/CmELOQpsCz8Kdws6CoILPQqNCzwKmAs8CqMLPQquCzoKuQs+CsQLOQrPCz8K2gs5CuULPwrwCzoK+ws9CgYMOwoRDDwKHAw9CicMOgoyDD4KPQw5CkgMPwpTDDkKXgw/CmkMOgp0DD0Kfww7CooMPAqVDD0KoAw6CqsMPgq2DDkKwQw/CswMOQrXDD8K4gw6Cu0MPQr4DDsKAw08Cg4NPQoZDToKJA0+Ci8NOQo6DT8KRQ05ClANSArICUUK0wlKCt4JRArpCUoK9AlECv8JSQoKCkUKFQpICiAKRworCkYKNgpICkEKRQpMCkoKVwpECmIKSgptCkQKeApJCoMKRQqOCkgKmQpHCqQKRwqvCkgKugpFCsUKSgrQCkQK2wpKCuYKRArxCkoK/ApFCgcLSAoSC0cKHQtHCigLSAozC0UKPgtKCkkLRApUC0oKXwtECmoLSgp1C0UKgAtICosLRwqWC0cKoQtICqwLRQq3C0kKwgtECs0LSgrYC0QK4wtKCu4LRQr5C0gKBAxGCg8MRwoaDEgKJQxFCjAMSQo7DEQKRgxKClEMRApcDEoKZwxFCnIMSAp9DEYKiAxHCpMMSAqeDEUKqQxJCrQMRAq/DEoKygxECtUMSgrgDEUK6wxICvYMRgoBDUcKDA1IChcNRQoiDUkKLQ1ECjgNSgpDDVMKxglQCtEJVQrcCU8K5wlVCvIJTwr9CVQKCApQChMKUwoeClIKKQpRCjQKUwo/ClAKSgpVClUKTwpgClUKawpPCnYKVAqBClAKjApTCpcKUgqiClIKrQpTCrgKUArDClUKzgpPCtkKVQrkCk8K7wpVCvoKUAoFC1MKEAtSChsLUgomC1MKMQtQCjwLVQpHC08KUgtVCl0LTwpoC1UKcwtQCn4LUwqJC1IKlAtSCp8LUwqqC1AKtQtUCsALTwrLC1UK1gtPCuELVQrsC1AK9wtTCgIMUQoNDFIKGAxTCiMMUAouDFQKOQxPCkQMVQpPDE8KWgxVCmUMUApwDFMKewxRCoYMUgqRDFMKnAxQCqcMVAqyDE8KvQxVCsgMTwrTDFUK3gxQCukMUwr0DFEK/wxSCgoNUwoVDVAKIA1UCisNTwo2DVUKQQ1eCssJWwrWCWAK4QlaCuwJYAr3CVoKAgpfCg0KWwoYCl4KIwpdCi4KXAo5Cl4KRApbCk8KYApaCloKZQpgCnAKWgp7Cl8KhgpbCpEKXgqcCl0KpwpdCrIKXgq9ClsKyApgCtMKWgreCmAK6QpaCvQKYAr/ClsKCgteChULXQogC10KKwteCjYLWwpBC2AKTAtaClcLYApiC1oKbQtgCngLWwqDC14KjgtdCpkLXQqkC14KrwtbCroLXwrFC1oK0AtgCtsLWgrmC2AK8QtbCvwLXgoHDFwKEgxdCh0MXgooDFsKMwxfCj4MWgpJDGAKVAxaCl8MYApqDFsKdQxeCoAMXAqLDF0KlgxeCqEMWwqsDF8KtwxaCsIMYArNDFoK2AxgCuMMWwruDF4K+QxcCgQNXQoPDV4KGg1bCiUNXwowDVoKOw1pCsUJZgrQCWsK2wllCuYJawrxCWUK/AlqCgcKZgoSCmkKHQpoCigKZwozCmkKPgpmCkkKawpUCmUKXwprCmoKZQp1CmoKgApmCosKaQqWCmgKoQpoCqwKaQq3CmYKwgprCs0KZQrYCmsK4wplCu4Kawr5CmYKBAtpCg8LaAoaC2gKJQtpCjALZgo7C2sKRgtlClELawpcC2UKZwtrCnILZgp9C2kKiAtoCpMLaAqeC2kKqQtmCrQLagq/C2UKygtrCtULZQrgC2sK6wtmCvYLaQoBDGcKDAxoChcMaQoiDGYKLQxqCjgMZQpDDGsKTgxlClkMawpkDGYKbwxpCnoMZwqFDGgKkAxpCpsMZgqmDGoKsQxlCrwMawrHDGUK0gxrCt0MZgroDGkK8wxnCv4MaAoJDWkKFA1mCh8NagoqDWUKNQ10CsoJcQrVCXYK4AlwCusJdgr2CXAKAQp1CgwKcQoXCnQKIgpzCi0Kcgo4CnQKQwpxCk4KdgpZCnAKZAp2Cm8KcAp6CnUKhQpxCpAKdAqbCnMKpgpzCrEKdAq8CnEKxwp2CtIKcArdCnYK6ApwCvMKdgr+CnEKCQt0ChQLcwofC3MKKgt0CjULcQpAC3YKSwtwClYLdgphC3AKbAt2CncLcQqCC3QKjQtzCpgLcwqjC3QKrgtxCrkLdQrEC3AKzwt2CtoLcArlC3YK8AtxCvsLdAoGDHIKEQxzChwMdAonDHEKMgx1Cj0McApIDHYKUwxwCl4MdgppDHEKdAx0Cn8McgqKDHMKlQx0CqAMcQqrDHUKtgxwCsEMdgrMDHAK1wx2CuIMcQrtDHQK+AxyCgMNcwoODXQKGQ1xCiQNdQovDX8KyAl8CtMJgQreCXsK6QmBCvQJewr/CYAKCgp8ChUKfwogCn4KKwp9CjYKfwpBCnwKTAqBClcKewpiCoEKbQp7CngKgAqDCnwKjgp/CpkKfgqkCn4Krwp/CroKfArFCoEK0Ap7CtsKgQrmCnsK8QqBCvwKfAoHC38KEgt+Ch0LfgooC38KMwt8Cj4LgQpJC3sKVAuBCl8LewpqC4EKdQt8CoALfwqLC34Klgt+CqELfwqsC3wKtwuACsILewrNC4EK2At7CuMLgQruC3wK+Qt/CgQMfQoPDH4KGgx/CiUMfAowDIAKOwx7CkYMgQpRDHsKXAyBCmcMfApyDH8KfQx9CogMfgqTDH8Kngx8CqkMgAq0DHsKvwyBCsoMewrVDIEK4Ax8CusMfwr2DH0KAQ1+CgwNfwoXDXwKIg2ACi0NigrGCYcK0QmMCtwJhgrnCYwK8gmGCv0JiwoICocKEwqKCh4KiQopCogKNAqKCj8KhwpKCowKVQqGCmAKjAprCoYKdgqLCoEKhwqMCooKlwqJCqIKiQqtCooKuAqHCsMKjArOCoYK2QqMCuQKhgrvCowK+gqHCgULigoQC4kKGwuJCiYLigoxC4cKPAuMCkcLhgpSC4wKXQuGCmgLjApzC4cKfguKCokLiQqUC4kKnwuKCqoLhwq1C4sKwAuGCssLjArWC4YK4QuMCuwLhwr3C4oKAgyICg0MiQoYDIoKIwyHCi4Miwo5DIYKRAyMCk8MhgpaDIwKZQyHCnAMigp7DIgKhgyJCpEMigqcDIcKpwyLCrIMhgq9DIwKyAyGCtMMjAreDIcK6QyKCvQMiAr/DIkKCg2KChUNhwogDZUKywmSCtYJlwrhCZEK7AmXCvcJkQoCCpYKDQqSChgKlQojCpQKLgqTCjkKlQpECpIKTwqXCloKkQplCpcKcAqRCnsKlgqGCpIKkQqVCpwKlAqnCpQKsgqVCr0KkgrICpcK0wqRCt4KlwrpCpEK9AqXCv8KkgoKC5UKFQuUCiALlAorC5UKNguSCkELlwpMC5EKVwuXCmILkQptC5cKeAuSCoMLlQqOC5QKmQuUCqQLlQqvC5IKuguWCsULkQrQC5cK2wuRCuYLlwrxC5IK/AuVCgcMkwoSDJQKHQyVCigMkgozDJYKPgyRCkkMlwpUDJEKXwyXCmoMkgp1DJUKgAyTCosMlAqWDJUKoQySCqwMlgq3DJEKwgyXCs0MkQrYDJcK4wySCu4MlQr5DJMKBA2UCg8NlQoaDZIKJQ2gCsUJnQrQCaIK2wmcCuYJogrxCZwK/AmhCgcKnQoSCqAKHQqfCigKngozCqAKPgqdCkkKogpUCpwKXwqiCmoKnAp1CqEKgAqdCosKoAqWCp8KoQqfCqwKoAq3Cp0KwgqiCs0KnArYCqIK4wqcCu4Kogr5Cp0KBAugCg8LnwoaC58KJQugCjALnQo7C6IKRgucClELogpcC5wKZwuiCnILnQp9C6AKiAufCpMLnwqeC6AKqQudCrQLoQq/C5wKyguiCtULnArgC6IK6wudCvYLoAoBDJ4KDAyfChcMoAoiDJ0KLQyhCjgMnApDDKIKTgycClkMogpkDJ0KbwygCnoMngqFDJ8KkAygCpsMnQqmDKEKsQycCrwMogrHDJwK0gyiCt0MnQroDKAK8wyeCv4MnwoJDaAKFA2dCh8NqwrJCagK1AmtCt8JpwrqCa0K9QmnCgAKrAoLCqgKFgqrCiEKqgosCqkKNwqrCkIKqApNCq0KWAqnCmMKrQpuCqcKeQqsCoQKqAqPCqsKmgqqCqUKqgqwCqsKuwqoCsYKrQrRCqcK3AqtCucKpwryCq0K/QqoCggLqwoTC6oKHguqCikLqwo0C6gKPwutCkoLpwpVC60KYAunCmsLrQp2C6gKgQurCowLqgqXC6oKogurCq0LqAq4C6wKwwunCs4LrQrZC6cK5AutCu8LqAr6C6sKBQypChAMqgobDKsKJgyoCjEMrAo8DKcKRwytClIMpwpdDK0KaAyoCnMMqwp+DKkKiQyqCpQMqwqfDKgKqgysCrUMpwrADK0KywynCtYMrQrhDKgK7AyrCvcMqQoCDaoKDQ2rChgNtgrJCbMK1Am4Ct8JsgrqCbgK9QmyCgAKtwoLCrMKFgq2CiEKtQosCrQKNwq2CkIKswpNCrgKWAqyCmMKuApuCrIKeQq3CoQKswqPCrYKmgq1CqUKtQqwCrYKuwqzCsYKuArRCrIK3Aq4CucKsgryCrgK/QqzCggLtgoTC7UKHgu1CikLtgo0C7MKPwu4CkoLsgpVC7gKYAuyCmsLuAp2C7MKgQu2CowLtQqXC7UKogu2Cq0Lswq4C7cKwwuyCs4LuArZC7IK5Au4Cu8Lswr6C7YKBQy0ChAMtQobDLYKJgyzCjEMtwo8DLIKRwy4ClIMsgpdDLgKaAyzCnMMtgp+DLQKiQy1CpQMtgqfDLMKqgy3CrUMsgrADLgKywyyCtYMuArhDLMK7Ay2CvcMtAoCDbUKDQ3BCsYJvgrRCcMK3Am9CucJwwryCb0K/QnCCggKvgoTCsEKHgrACikKvwo0CsEKPwq+CkoKwwpVCr0KYArDCmsKvQp2CsIKgQq+CowKwQqXCsAKogrACq0KwQq4Cr4KwwrDCs4KvQrZCsMK5Aq9Cu8Kwwr6Cr4KBQvBChALwAobC8AKJgvBCjELvgo8C8MKRwu9ClILwwpdC70KaAvDCnMLvgp+C8EKiQvACpQLwAqfC8EKqgu+CrULwgrAC70KywvDCtYLvQrhC8MK7Au+CvcLwQoCDL8KDQzAChgMwQojDL4KLgzCCjkMvQpEDMMKTwy9CloMwwplDL4KcAzBCnsMvwqGDMAKkQzBCpwMvgqnDMIKsgy9Cr0MwwrIDL0K0wzDCt4MvgrpDMEK9Ay/Cv8MwAoKDcwKywnJCtYJzgrhCcgK7AnOCvcJyAoCCs0KDQrJChgKzAojCssKLgrKCjkKzApECskKTwrOCloKyAplCs4KcArICnsKzQqGCskKkQrMCpwKywqnCssKsgrMCr0KyQrICs4K0wrICt4KzgrpCsgK9ArOCv8KyQoKC8wKFQvLCiALyworC8wKNgvJCkELzgpMC8gKVwvOCmILyAptC84KeAvJCoMLzAqOC8sKmQvLCqQLzAqvC8kKugvNCsULyArQC84K2wvICuYLzgrxC8kK/AvMCgcMygoSDMsKHQzMCigMyQozDM0KPgzICkkMzgpUDMgKXwzOCmoMyQp1DMwKgAzKCosMywqWDMwKoQzJCqwMzQq3DMgKwgzOCs0MyArYDM4K4wzJCu4MzAr5DMoKBA3XCsYJ1ArRCdkK3AnTCucJ2QryCdMK/QnYCggK1AoTCtcKHgrWCikK1Qo0CtcKPwrUCkoK2QpVCtMKYArZCmsK0wp2CtgKgQrUCowK1wqXCtYKogrWCq0K1wq4CtQKwwrZCs4K0wrZCtkK5ArTCu8K2Qr6CtQKBQvXChAL1gobC9YKJgvXCjEL1Ao8C9kKRwvTClIL2QpdC9MKaAvZCnML1Ap+C9cKiQvWCpQL1gqfC9cKqgvUCrUL2ArAC9MKywvZCtYL0wrhC9kK7AvUCvcL1woCDNUKDQzWChgM1wojDNQKLgzYCjkM0wpEDNkKTwzTCloM2QplDNQKcAzXCnsM1QqGDNYKkQzXCpwM1AqnDNgKsgzTCr0M2QrIDNMK0wzZCt4M1ArpDNcK9AzVCv8M2QpBDeIKyQnfCtQJ5ArfCd4K6gnkCvUJ3goACuMKCwrfChYK4gohCuEKLArgCjcK4gpCCt8KTQrkClgK3gpjCuQKbgreCnkK4wqECt8KjwriCpoK4QqlCuEKsAriCrsK3wrGCuQK0QreCtwK5ArnCt4K8grkCv0K3woIC+IKEwvhCh4L4QopC+IKNAvfCj8L5ApKC94KVQvkCmAL3gprC+QKdgvfCoEL4gqMC+EKlwvhCqIL4gqtC98KuAvjCsML3grOC+QK2QveCuQL5ArvC98K+gviCgUM4AoQDOEKGwziCiYM3woxDOMKPAzeCkcM5ApSDN4KXQzkCmgM3wpzDOIKfgzgCokM4QqUDOIKnwzfCqoM4wq1DN4KwAzkCssM3grWDOQK4QzfCuwM4gr3DOMKLg3eCjkN5ApEDd4KTw3kCloN7QrJCeoK1AnvCt8J6QrqCe8K9QnpCgAK7goLCuoKFgrtCiEK7AosCusKNwrtCkIK6gpNCu8KWArpCmMK7wpuCukKeQruCoQK6gqPCu0KmgrsCqUK7AqwCu0KuwrqCsYK7wrRCukK3ArvCucK6QryCu8K/QrqCggL7QoTC+wKHgvsCikL7Qo0C+oKPwvvCkoL6QpVC+8KYAvpCmsL7wp2C+oKgQvtCowL7AqXC+wKogvtCq0L6gq4C+4KwwvpCs4L7wrZC+kK5AvvCu8L6gr6C+0KBQzrChAM7AobDO0KJgzqCjEM7go8DOkKRwzvClIM6QpdDO8KaAzqCnMM7Qp+DOsKiQzsCpQM7QqfDOoKqgzuCrUM6QrADO8KywzpCtYM7wrhDOoK7AzqCiMN7gouDekKOQ3vCkQN6QpPDe8KWg34CsUJ9QrQCfoK2wn0CuYJ+grxCfQK/An5CgcK9QoSCvgKHQr3CigK9gozCvgKPgr1CkkK+gpUCvQKXwr6CmoK9Ap1CvkKgAr1CosK+AqWCvcKoQr3CqwK+Aq3CvUKwgr6Cs0K9ArYCvoK4wr0Cu4K+gr5CvUKBAv4Cg8L9woaC/cKJQv4CjAL9Qo7C/oKRgv0ClEL+gpcC/QKZwv6CnIL9Qp9C/gKiAv3CpML9wqeC/gKqQv1CrQL+Qq/C/QKygv6CtUL9ArgC/oK6wv1CvYL+AoBDPYKDAz3ChcM+AoiDPUKLQz5CjgM9ApDDPoKTgz0ClkM+gpkDPUKbwz4CnoM9gqFDPcKkAz4CpsM9QqmDPkKsQz0CrwM+grHDPQK0gz6Ct0M9QroDPgKFA31Ch8N+QoqDfQKNQ36CkAN9ApLDfoKVg31CmENAwvLCQAL1gkFC+EJ/wrsCQUL9wn/CgIKBAsNCgALGAoDCyMKAgsuCgELOQoDC0QKAAtPCgULWgr/CmUKBQtwCv8KewoEC4YKAAuRCgMLnAoCC6cKAguyCgMLvQoAC8gKBQvTCv8K3goFC+kK/wr0CgUL/woACwoLAwsVCwILIAsCCysLAws2CwALQQsFC0wL/wpXCwULYgv/Cm0LBQt4CwALgwsDC44LAguZCwILpAsDC68LAAu6CwQLxQv/CtALBQvbC/8K5gsFC/ELAAv8CwMLBwwBCxIMAgsdDAMLKAwACzMMBAs+DP8KSQwFC1QM/wpfDAULagwAC3UMAwuADAELiwwCC5YMAwuhDAALrAwEC7cM/wrCDAULzQz/CtgMBQvjDAILDw0DCxoNAAslDQQLMA3/CjsNBQtGDf8KUQ0FC1wNAAtnDQ4LxgkLC9EJEAvcCQoL5wkQC/IJCgv9CQ8LCAoLCxMKDgseCg0LKQoMCzQKDgs/CgsLSgoQC1UKCgtgChALawoKC3YKDwuBCgsLjAoOC5cKDQuiCg0LrQoOC7gKCwvDChALzgoKC9kKEAvkCgoL7woQC/oKCwsFCw4LEAsNCxsLDQsmCw4LMQsLCzwLEAtHCwoLUgsQC10LCgtoCxALcwsLC34LDguJCw0LlAsNC58LDguqCwsLtQsPC8ALCgvLCxAL1gsKC+ELEAvsCwsL9wsOCwIMDAsNDA0LGAwOCyMMCwsuDA8LOQwKC0QMEAtPDAoLWgwQC2UMCwtwDA4LewwMC4YMDQuRDA4LnAwLC6cMDwuyDAoLvQwQC8gMCgvTDBAL3gwNCwoNDgsVDQsLIA0PCysNCgs2DRALQQ0KC0wNEAtXDQsLYg0PC20NGQvICRYL0wkbC94JFQvpCRsL9AkVC/8JGgsKChYLFQoZCyAKGAsrChcLNgoZC0EKFgtMChsLVwoVC2IKGwttChULeAoaC4MKFguOChkLmQoYC6QKGAuvChkLugoWC8UKGwvQChUL2wobC+YKFQvxChsL/AoWCwcLGQsSCxgLHQsYCygLGQszCxYLPgsbC0kLFQtUCxsLXwsVC2oLGwt1CxYLgAsZC4sLGAuWCxgLoQsZC6wLFgu3CxoLwgsVC80LGwvYCxUL4wsbC+4LFgv5CxkLBAwXCw8MGAsaDBkLJQwWCzAMGgs7DBULRgwbC1EMFQtcDBsLZwwWC3IMGQt9DBcLiAwYC5MMGQueDBYLqQwaC7QMFQu/DBsLygwVC9UMGQv2DBcLAQ0YCwwNGQsXDRYLIg0aCy0NFQs4DRsLQw0VC04NGwtZDRYLZA0aC28NJAvKCSEL1QkmC+AJIAvrCSYL9gkgCwEKJQsMCiELFwokCyIKIwstCiILOAokC0MKIQtOCiYLWQogC2QKJgtvCiALegolC4UKIQuQCiQLmwojC6YKIwuxCiQLvAohC8cKJgvSCiAL3QomC+gKIAvzCiYL/gohCwkLJAsUCyMLHwsjCyoLJAs1CyELQAsmC0sLIAtWCyYLYQsgC2wLJgt3CyELggskC40LIwuYCyMLowskC64LIQu5CyULxAsgC88LJgvaCyAL5QsmC/ALIQv7CyQLBgwiCxEMIwscDCQLJwwhCzIMJQs9DCALSAwmC1MMIAteDCYLaQwhC3QMJAt/DCILigwjC5UMJAugDCELqwwlC7YMIAvBDCYLzAwgC9cMJAv4DCILAw0jCw4NJAsZDSELJA0lCy8NIAs6DSYLRQ0gC1ANJgtbDSELZg0lC3ENLwvFCSwL0AkxC9sJKwvmCTEL8QkrC/wJMAsHCiwLEgovCx0KLgsoCi0LMwovCz4KLAtJCjELVAorC18KMQtqCisLdQowC4AKLAuLCi8LlgouC6EKLgusCi8LtwosC8IKMQvNCisL2AoxC+MKKwvuCjEL+QosCwQLLwsPCy4LGgsuCyULLwswCywLOwsxC0YLKwtRCzELXAsrC2cLMQtyCywLfQsvC4gLLguTCy4LngsvC6kLLAu0CzALvwsrC8oLMQvVCysL4AsxC+sLLAv2Cy8LAQwtCwwMLgsXDC8LIgwsCy0MMAs4DCsLQwwxC04MKwtZDDELZAwsC28MLwt6DC0LhQwuC5AMLwubDCwLpgwwC7EMKwu8DDELxwwvC/MMLQv+DC4LCQ0vCxQNLAsfDTALKg0rCzUNMQtADSsLSw0xC1YNLAthDTALbA0tC3cNOgvLCTcL1gk8C+EJNgvsCTwL9wk2CwIKOwsNCjcLGAo6CyMKOQsuCjgLOQo6C0QKNwtPCjwLWgo2C2UKPAtwCjYLewo7C4YKNwuRCjoLnAo5C6cKOQuyCjoLvQo3C8gKPAvTCjYL3go8C+kKNgv0CjwL/wo3CwoLOgsVCzkLIAs5CysLOgs2CzcLQQs8C0wLNgtXCzwLYgs2C20LPAt4CzcLgws6C44LOQuZCzkLpAs6C68LNwu6CzsLxQs2C9ALPAvbCzYL5gs8C/ELNwv8CzoLBww4CxIMOQsdDDoLKAw3CzMMOws+DDYLSQw8C1QMNgtfDDwLagw3C3UMOguADDgLiww5C5YMOguhDDcLrAw7C7cMNgvCDDwL4ww3C+4MOgv5DDgLBA05Cw8NOgsaDTcLJQ07CzANNgs7DTwLRg02C1ENPAtcDTcLZw07C3INOAt9DUULxglCC9EJRwvcCUEL5wlHC/IJQQv9CUYLCApCCxMKRQseCkQLKQpDCzQKRQs/CkILSgpHC1UKQQtgCkcLawpBC3YKRguBCkILjApFC5cKRAuiCkQLrQpFC7gKQgvDCkcLzgpBC9kKRwvkCkEL7wpHC/oKQgsFC0ULEAtECxsLRAsmC0ULMQtCCzwLRwtHC0ELUgtHC10LQQtoC0cLcwtCC34LRQuJC0QLlAtEC58LRQuqC0ILtQtGC8ALQQvLC0cL1gtBC+ELRwvsC0IL9wtFCwIMQwsNDEQLGAxFCyMMQgsuDEYLOQxBC0QMRwtPDEELWgxHC2UMQgtwDEULewxDC4YMRAuRDEULnAxCC6cMRguyDEELvQxHC94MQgvpDEUL9AxDC/8MRAsKDUULFQ1CCyANRgsrDUELNg1HC0ENQQtMDUcLVw1CC2INRgttDUMLeA1QC8gJTQvTCVIL3glMC+kJUgv0CUwL/wlRCwoKTQsVClALIApPCysKTgs2ClALQQpNC0wKUgtXCkwLYgpSC20KTAt4ClELgwpNC44KUAuZCk8LpApPC68KUAu6Ck0LxQpSC9AKTAvbClIL5gpMC/EKUgv8Ck0LBwtQCxILTwsdC08LKAtQCzMLTQs+C1ILSQtMC1QLUgtfC0wLagtSC3ULTQuAC1ALiwtPC5YLTwuhC1ALrAtNC7cLUQvCC0wLzQtSC9gLTAvjC1IL7gtNC/kLUAsEDE4LDwxPCxoMUAslDE0LMAxRCzsMTAtGDFILUQxMC1wMUgtnDE0LcgxQC30MTguIDE8LkwxQC54MTQupDFELtAxMC78MUgvgDE0L6wxQC/YMTgsBDU8LDA1QCxcNTQsiDVELLQ1MCzgNUgtDDUwLTg1SC1kNTQtkDVELbw1OC3oNWwvKCVgL1QldC+AJVwvrCV0L9glXCwEKXAsMClgLFwpbCyIKWgstClkLOApbC0MKWAtOCl0LWQpXC2QKXQtvClcLegpcC4UKWAuQClsLmwpaC6YKWguxClsLvApYC8cKXQvSClcL3QpdC+gKVwvzCl0L/gpYCwkLWwsUC1oLHwtaCyoLWws1C1gLQAtdC0sLVwtWC10LYQtXC2wLXQt3C1gLggtbC40LWguYC1oLowtbC64LWAu5C1wLxAtXC88LXQvaC1cL5QtdC/ALWAv7C1sLBgxZCxEMWgscDFsLJwxYCzIMXAs9DFcLSAxdC1MMVwteDF0LaQxYC3QMWwt/DFkLigxaC5UMWwugDFgLqwxcC7YMVwvXDF0L4gxYC+0MWwv4DFkLAw1aCw4NWwsZDVgLJA1cCy8NVws6DV0LRQ1XC1ANXQtbDVgLZg1cC3ENWQt8DWYLxQljC9AJaAvbCWIL5gloC/EJYgv8CWcLBwpjCxIKZgsdCmULKApkCzMKZgs+CmMLSQpoC1QKYgtfCmgLagpiC3UKZwuACmMLiwpmC5YKZQuhCmULrApmC7cKYwvCCmgLzQpiC9gKaAvjCmIL7gpoC/kKYwsEC2YLDwtlCxoLZQslC2YLMAtjCzsLaAtGC2ILUQtoC1wLYgtnC2gLcgtjC30LZguIC2ULkwtlC54LZgupC2MLtAtnC78LYgvKC2gL1QtiC+ALaAvrC2ML9gtmCwEMZAsMDGULFwxmCyIMYwstDGcLOAxiC0MMaAtODGILWQxoC2QMYwtvDGYLegxkC4UMZQuQDGYLmwxjC6YMZwuxDGIL0gxoC90MYwvoDGYL8wxkC/4MZQsJDWYLFA1jCx8NZwsqDWILNQ1oC0ANYgtLDWgLVg1jC2ENZwtsDWQLdw1lC4INZguNDXELywluC9YJcwvhCW0L7AlzC/cJbQsCCnILDQpuCxgKcQsjCnALLgpvCzkKcQtECm4LTwpzC1oKbQtlCnMLcAptC3sKcguGCm4LkQpxC5wKcAunCnALsgpxC70KbgvICnML0wptC94KcwvpCm0L9ApzC/8KbgsKC3ELFQtwCyALcAsrC3ELNgtuC0ELcwtMC20LVwtzC2ILbQttC3MLeAtuC4MLcQuOC3ALmQtwC6QLcQuvC24LugtyC8ULbQvQC3ML2wttC+YLcwvxC24L/AtxCwcMbwsSDHALHQxxCygMbgszDHILPgxtC0kMcwtUDG0LXwxzC2oMbgt1DHELgAxvC4sMcAuWDHELoQxuC6wMcwvNDG0L2AxzC+MMbgvuDHEL+QxvCwQNcAsPDXELGg1uCyUNcgswDW0LOw1zC0YNbQtRDXMLXA1uC2cNcgtyDW8LfQ1wC4gNcQuTDXwLxwl5C9IJfgvdCXgL6Al+C/MJeAv+CX0LCQp5CxQKfAsfCnsLKgp6CzUKfAtACnkLSwp+C1YKeAthCn4LbAp4C3cKfQuCCnkLjQp8C5gKewujCnsLrgp8C7kKeQvECn4Lzwp4C9oKfgvlCngL8Ap+C/sKeQsGC3wLEQt7CxwLewsnC3wLMgt5Cz0LfgtIC3gLUwt+C14LeAtpC34LdAt5C38LfAuKC3sLlQt7C6ALfAurC3kLtgt9C8ELeAvMC34L1wt4C+ILfgvtC3kL+At8CwMMegsODHsLGQx8CyQMeQsvDH0LOgx4C0UMfgtQDHgLWwx+C2YMeQtxDHwLfAx6C4cMewuSDHwLnQx5C6gMfgvJDHgL1Ax+C98MeQvqDHwL9Qx6CwANewsLDXwLFg15CyENfQssDXgLNw1+C0INeAtNDX4LWA15C2MNfQtuDXoLeQ17C4QNfAuPDXkLmg2FC7wJhwvHCYQL0gmJC90JgwvoCYkL8wmDC/4JiAsJCoQLFAqHCx8KhgsqCoULNQqHC0AKhAtLCokLVgqDC2EKiQtsCoMLdwqIC4IKhAuNCocLmAqGC6MKhguuCocLuQqEC8QKiQvPCoML2gqJC+UKgwvwCokL+wqECwYLhwsRC4YLHAuGCycLhwsyC4QLPQuJC0gLgwtTC4kLXguDC2kLiQt0C4QLfwuHC4oLhguVC4YLoAuHC6sLhAu2C4gLwQuDC8wLiQvXC4ML4guJC+0LhAv4C4cLAwyFCw4MhgsZDIcLJAyECy8MiAs6DIMLRQyJC1AMgwtbDIkLZgyEC3EMhwt8DIULhwyGC5IMhwudDIQLqAyDC74MiQvJDIML1AyJC98MhAvqDIcL9QyFCwANhgsLDYcLFg2ECyENiAssDYMLNw2JC0INgwtNDYkLWA2EC2MNiAtuDYULeQ2GC4QNhwuPDYQLmg2QC78JkgvKCY8L1QmUC+AJjgvrCZQL9gmOCwEKkwsMCo8LFwqSCyIKkQstCpALOAqSC0MKjwtOCpQLWQqOC2QKlAtvCo4LegqTC4UKjwuQCpILmwqRC6YKkQuxCpILvAqPC8cKlAvSCo4L3QqUC+gKjgvzCpQL/gqPCwkLkgsUC5ELHwuRCyoLkgs1C48LQAuUC0sLjgtWC5QLYQuOC2wLlAt3C48LgguSC40LkQuYC5ELowuSC64Ljwu5C5MLxAuOC88LlAvaC44L5QuUC/ALjwv7C5ILBgyQCxEMkQscDJILJwyPCzIMkws9DI4LSAyUC1MMjgteDJQLaQyPC3QMkgt/DJALigyRC5UMkgugDJMLtgyOC8EMlAvMDI4L1wyUC+IMjwvtDJIL+AyQCwMNkQsODZILGQ2PCyQNkwsvDY4LOg2UC0UNjgtQDZQLWw2PC2YNkwtxDZALfA2RC4cNkguSDY8LnQ2bC7oJnQvFCZoL0AmfC9sJmQvmCZ8L8QmZC/wJngsHCpoLEgqdCx0KnAsoCpsLMwqdCz4KmgtJCp8LVAqZC18KnwtqCpkLdQqeC4AKmguLCp0LlgqcC6EKnAusCp0LtwqaC8IKnwvNCpkL2AqfC+MKmQvuCp8L+QqaCwQLnQsPC5wLGgucCyULnQswC5oLOwufC0YLmQtRC58LXAuZC2cLnwtyC5oLfQudC4gLnAuTC5wLngudC6kLmgu0C54LvwuZC8oLnwvVC5kL4AufC+sLmgv2C50LAQybCwwMnAsXDJ0LIgyaCy0Mngs4DJkLQwyfC04MmQtZDJ8LZAyaC28MnQt6DJsLhQycC5AMnQubDJ4LsQyZC7wMnwvHDJkL0gyfC90MmgvoDJ0L8wybC/4MnAsJDZ0LFA2aCx8NngsqDZkLNQ2fC0ANmQtLDZ8LVg2aC2ENngtsDZsLdw2cC4INnQuNDZoLmA2nC7QJpgu/CagLygmlC9UJqgvgCaQL6wmqC/YJpAsBCqkLDAqlCxcKqAsiCqcLLQqmCzgKqAtDCqULTgqqC1kKpAtkCqoLbwqkC3oKqQuFCqULkAqoC5sKpwumCqcLsQqoC7wKpQvHCqoL0gqkC90KqgvoCqQL8wqqC/4KpQsJC6gLFAunCx8LpwsqC6gLNQulC0ALqgtLC6QLVguqC2ELpAtsC6oLdwulC4ILqAuNC6cLmAunC6MLqAuuC6ULuQupC8QLpAvPC6oL2gukC+ULqgvwC6UL+wuoCwYMpgsRDKcLHAyoCycMpQsyDKkLPQykC0gMqgtTDKQLXgyqC2kMpQt0DKgLfwymC4oMpwuVDKgLoAypC7YMpAvBDKoLzAykC9cMqgviDKUL7QyoC/gMpgsDDacLDg2oCxkNpQskDakLLw2kCzoNqgtFDaQLUA2qC1sNpQtmDakLcQ2mC3wNpwuHDagLkg2yC7EJsQu8CbMLxwmwC9IJtQvdCa8L6Am1C/MJrwv+CbQLCQqwCxQKswsfCrILKgqxCzUKswtACrALSwq1C1YKrwthCrULbAqvC3cKtAuCCrALjQqzC5gKsgujCrILrgqzC7kKsAvECrULzwqvC9oKtQvlCq8L8Aq1C/sKsAsGC7MLEQuyCxwLsgsnC7MLMguwCz0LtQtIC68LUwu1C14LrwtpC7ULdAuwC38LswuKC7ILlQuyC6ALswurC7ALtgu0C8ELrwvMC7UL1wuvC+ILtQvtC7AL+AuzCwMMsQsODLILGQyzCyQMsAsvDLQLOgyvC0UMtQtQDK8LWwy1C2YMsAtxDLMLfAyxC4cMsguSDLMLnQywC6gMtAuzDK8Lvgy1C8kMrwvUDLUL3wywC+oMswv1DLELAA2yCwsNswsWDbALIQ20CywNrws3DbULQg2vC00NtQtYDbALYw20C24NsQt5DbILhA2zC48NvQuxCbwLvAm+C8cJuwvSCcAL3Qm6C+gJwAvzCboL/gm/CwkKuwsUCr4LHwq9CyoKvAs1Cr4LQAq7C0sKwAtWCroLYQrAC2wKugt3Cr8Lggq7C40KvguYCr0Lowq9C64Kvgu5CrsLxArAC88KugvaCsAL5Qq6C/AKwAv7CrsLBgu+CxELvQscC70LJwu+CzILuws9C8ALSAu6C1MLwAteC7oLaQvAC3QLuwt/C74Ligu9C5ULvQugC74Lqwu7C7YLvwvBC7oLzAvAC9cLugviC8AL7Qu7C/gLvgsDDLwLDgy9CxkMvgskDLsLLwy/CzoMugtFDMALUAy6C1sMwAtmDLsLcQy+C3wMvAuHDL0Lkgy+C50MuwuoDL8Lswy6C74MwAvJDLoL1AzAC98MuwvqDL4L9Qy8CwANvQsLDb4LFg27CyENvwssDboLNw3AC0INugtNDcALWA27C2MNvwtuDbwLeQ29C4QNvguPDcgLtQnHC8AJyQvLCcYL1gnLC+EJxQvsCcsL9wnFCwIKygsNCsYLGArJCyMKyAsuCscLOQrJC0QKxgtPCssLWgrFC2UKywtwCsULewrKC4YKxguRCskLnArIC6cKyAuyCskLvQrGC8gKywvTCsUL3grLC+kKxQv0CssL/wrGCwoLyQsVC8gLIAvICysLyQs2C8YLQQvLC0wLxQtXC8sLYgvFC20Lywt4C8YLgwvJC44LyAuZC8gLpAvJC68Lxgu6C8oLxQvFC9ALywvbC8UL5gvLC/ELxgv8C8kLBwzHCxIMyAsdDMkLKAzGCzMMygs+DMULSQzLC1QMxQtfDMsLagzGC3UMyQuADMcLiwzIC5YMyQuhDMYLrAzKC7cMxQvCDMsLzQzFC9gMywvjDMYL7gzJC/kMxwsEDcgLDw3JCxoNxgslDcoLMA3FCzsNywtGDcULUQ3LC1wNxgtnDcoLcg3HC30NyAuIDdILugnUC8UJ0QvQCdYL2wnQC+YJ1gvxCdAL/AnVCwcK0QsSCtQLHQrTCygK0gszCtQLPgrRC0kK1gtUCtALXwrWC2oK0At1CtULgArRC4sK1AuWCtMLoQrTC6wK1Au3CtELwgrWC80K0AvYCtYL4wrQC+4K1gv5CtELBAvUCw8L0wsaC9MLJQvUCzAL0Qs7C9YLRgvQC1EL1gtcC9ALZwvWC3IL0Qt9C9QLiAvTC5ML0wueC9QLqQvRC7QL1Qu/C9ALygvWC9UL0AvgC9YL6wvRC/YL1AsBDNILDAzTCxcM1AsiDNELLQzVCzgM0AtDDNYLTgzQC1kM1gtkDNELbwzUC3oM0guFDNMLkAzUC5sM0QumDNULsQzQC7wM1gvHDNAL0gzWC90M0QvoDNQL8wzSC/4M0wsJDdQLFA3RCx8N1QsqDdALNQ3WC0AN0AtLDdYLVg3RC2EN1QtsDdILdw3TC4IN3gu0Cd0LvwnfC8oJ3AvVCeEL4AnbC+sJ4Qv2CdsLAQrgCwwK3AsXCt8LIgreCy0K3Qs4Ct8LQwrcC04K4QtZCtsLZArhC28K2wt6CuALhQrcC5AK3wubCt4LpgreC7EK3wu8CtwLxwrhC9IK2wvdCuEL6ArbC/MK4Qv+CtwLCQvfCxQL3gsfC94LKgvfCzUL3AtAC+ELSwvbC1YL4QthC9sLbAvhC3cL3AuCC98LjQveC5gL3gujC98LrgvcC7kL4AvEC9sLzwvhC9oL2wvlC+EL8AvcC/sL3wsGDN0LEQzeCxwM3wsnDNwLMgzgCz0M2wtIDOELUwzbC14M4QtpDNwLdAzfC38M3QuKDN4LlQzfC6AM3AurDOALtgzbC8EM4QvMDNsL1wzhC+IM3AvtDN8L+AzdCwMN3gsODd8LGQ3cCyQN4AsvDdsLOg3hC0UN2wtQDeELWw3cC2YN4AtxDd0LfA3oC70J6gvICecL0wnsC94J5gvpCewL9AnmC/8J6wsKCucLFQrqCyAK6QsrCugLNgrqC0EK5wtMCuwLVwrmC2IK7AttCuYLeArrC4MK5wuOCuoLmQrpC6QK6QuvCuoLugrnC8UK7AvQCuYL2wrsC+YK5gvxCuwL/ArnCwcL6gsSC+kLHQvpCygL6gszC+cLPgvsC0kL5gtUC+wLXwvmC2oL7At1C+cLgAvqC4sL6QuWC+kLoQvqC6wL5wu3C+sLwgvmC80L7AvYC+YL4wvsC+4L5wv5C+oLBAzoCw8M6QsaDOoLJQznCzAM6ws7DOYLRgzsC1EM5gtcDOwLZwznC3IM6gt9DOgLiAzpC5MM6gueDOcLqQzrC7QM5gu/DOwLygzmC9UM7AvgDOcL6wzqC/YM6AsBDekLDA3qCxcN5wsiDesLLQ3mCzgN7AtDDeYLTg3sC1kN5wtkDesLbw3oC3oN9QvGCfIL0Qn3C9wJ8QvnCfcL8gnxC/0J9gsICvILEwr1Cx4K9AspCvMLNAr1Cz8K8gtKCvcLVQrxC2AK9wtrCvELdgr2C4EK8guMCvULlwr0C6IK9AutCvULuAryC8MK9wvOCvEL2Qr3C+QK8QvvCvcL+gryCwUL9QsQC/QLGwv0CyYL9QsxC/ILPAv3C0cL8QtSC/cLXQvxC2gL9wtzC/ILfgv1C4kL9AuUC/QLnwv1C6oL8gu1C/YLwAvxC8sL9wvWC/EL4Qv3C+wL8gv3C/ULAgzzCw0M9AsYDPULIwzyCy4M9gs5DPELRAz3C08M8QtaDPcLZQzyC3AM9Qt7DPMLhgz0C5EM9QucDPILpwz2C7IM8Qu9DPcLyAzxC9MM9wveDPIL6Qz1C/QM8wv/DPQLCg31CxUN8gsgDfYLKw3xCzYN9wtBDfELTA33C1cN8gtiDfYLbQ3zC3gN/gvACQAMywn9C9YJAgzhCfwL7AkCDPcJ/AsCCgEMDQr9CxgKAAwjCv8LLgr+CzkKAAxECv0LTwoCDFoK/AtlCgIMcAr8C3sKAQyGCv0LkQoADJwK/wunCv8LsgoADL0K/QvICgIM0wr8C94KAgzpCvwL9AoCDP8K/QsKCwAMFQv/CyAL/wsrCwAMNgv9C0ELAgxMC/wLVwsCDGIL/AttCwIMeAv9C4MLAAyOC/8LmQv/C6QLAAyvC/0LugsBDMUL/AvQCwIM2wv8C+YLAgzxC/0L/AsADAcM/gsSDP8LHQwADCgM/QszDAEMPgz8C0kMAgxUDPwLXwwCDGoM/Qt1DAAMgAz+C4sM/wuWDAAMoQz9C6wMAQy3DPwLwgwCDM0M/AvYDAIM4wz9C+4MAAz5DP4LBA3/Cw8NAAwaDf0LJQ0BDDAN/As7DQIMRg38C1ENAgxcDf0LZw0BDHINCwzFCQgM0AkNDNsJBwzmCQ0M8QkHDPwJDAwHCggMEgoLDB0KCgwoCgkMMwoLDD4KCAxJCg0MVAoHDF8KDQxqCgcMdQoMDIAKCAyLCgsMlgoKDKEKCgysCgsMtwoIDMIKDQzNCgcM2AoNDOMKBwzuCg0M+QoIDAQLCwwPCwoMGgsKDCULCwwwCwgMOwsNDEYLBwxRCw0MXAsHDGcLDQxyCwgMfQsLDIgLCgyTCwoMngsLDKkLCAy0CwwMvwsHDMoLDQzVCwcM4AsNDOsLCAz2CwsMAQwJDAwMCgwXDAsMIgwIDC0MDAw4DAcMQwwNDE4MBwxZDA0MZAwIDG8MCwx6DAkMhQwKDJAMCwybDAgMpgwMDLEMBwy8DA0MxwwHDNIMDQzdDAgM6AwLDPMMCQz+DAoMCQ0LDBQNCAwfDQwMKg0HDDUNDQxADQcMSw0NDFYNCAxhDQwMbA0UDL8JFgzKCRMM1QkYDOAJEgzrCRgM9gkSDAEKFwwMChMMFwoWDCIKFQwtChQMOAoWDEMKEwxOChgMWQoSDGQKGAxvChIMegoXDIUKEwyQChYMmwoVDKYKFQyxChYMvAoTDMcKGAzSChIM3QoYDOgKEgzzChgM/goTDAkLFgwUCxUMHwsVDCoLFgw1CxIMVgsSDGwLGAx3CxMMggsWDI0LFQyYCxUMowsWDK4LEwy5CxcMxAsSDM8LGAzaCxIM5QsYDPALEwz7CxYMBgwUDBEMFQwcDBYMJwwTDDIMFww9DBIMSAwYDFMMEgxeDBgMaQwTDHQMFgx/DBQMigwVDJUMFgygDBMMqwwXDLYMEgzBDBgMzAwSDNcMGAziDBMM7QwWDPgMFAwDDRUMDg0WDBkNEwwkDRcMLw0SDDoNGAxFDRIMUA0YDFsNEwxmDSAMsgkfDL0JIQzICR4M0wkjDN4JHQzpCSMM9AkdDP8JIgwKCh4MFQohDCAKIAwrCh8MNgohDEEKHgxMCiMMVwodDGIKIwxtCh0MeAoiDIMKHgyOCiEMmQogDKQKIAyvCiEMugoeDMUKIwzQCh0M2wojDOYKHQzxCiMM/AoeDAcLIQwSCx4MgAshDIsLIAyWCyAMoQshDKwLHgy3CyIMwgsdDM0LIwzYCx0M4wsjDO4LHgz5CyEMBAwfDA8MIAwaDCEMJQweDDAMIgw7DB0MRgwjDFEMHQxcDCMMZwweDHIMHwyIDCAMkwwhDJ4MHgypDCIMtAwdDL8MIwzKDB0M1QwdDE4NIwxZDR4MZA0qDLsJLAzGCSkM0QkuDNwJKAznCS4M8gkoDP0JLQwICikMEwosDB4KKwwpCioMNAosDD8KKQxKCi4MVQooDGAKLgxrCigMdgotDIEKKQyMCiwMlworDKIKKwytCiwMuAopDMMKLgzOCigM2QouDOQKKAzvCisMlAsrDJ8LLAyqCykMtQstDMALKAzLCy4M1gsoDOELLgzsCykM9wssDAIMKgwNDCsMGAwsDCMMKQwuDC0MOQwoDEQMLgxPDCgMWgwuDGUMKQxwDCsMkQwsDJwMKQynDCgMvQwpDGINNQzACTcMywk0DNYJOQzhCTMM7Ak5DPcJMwwCCjgMDQo0DBgKNwwjCjYMLgo1DDkKNwxECjQMTwo5DFoKMwxlCjkMcAozDHsKOAyGCjQMkQo3DJwKNgynCjYMsgo3DL0KNAzICjYMpAs3DK8LNAy6CzgMxQszDNALOQzbCzMM5gs5DPELNAz8CzcMBww1DBIMNgwdDDcMKAw0DDMMOAw+DDMMSQw5DFQMMwxfDD8M0AlEDNsJPgzmCUQM8Qk+DPwJQwwHCj8MEgpCDB0KQQwoCkAMMwpCDD4KPwxJCkQMVAo+DF8KRAxqCj4MdQpDDIAKPwyLCkIMlgpBDKEKPwy0C0MMvws+DMoLRAzVCz4M4AtEDOsLPwz2C0IMAQxADAwMQQwXDEIMIgw/DC0MQww4DD4MQwxEDE4MPgxZDEoM1AlPDN8JSQzqCU8M9QlJDAAKTgwLCkoMFgpNDCEKTAwsCksMNwpNDEIKSgxNCk8MWApJDGMKTwxuCkkMeQpJDM4LSQzkC08M7wtKDPoLTQwFDEsMEAxMDBsMTQwmDEoMMQxJDEcMVAzqCVQMAApVDBYKVQxNCg==",O0=[[36.87,22],[32.9,22],[29.02,22],[25,22],[25,25.68],[25,29.24],[24.7,30.04],[24.96,30.66],[24.8,31.09],[25.17,31.57],[26.49,31.59],[27.46,31.32],[28.45,31.03],[28.91,30.87],[29.68,31.19],[30.09,31.47],[30.98,31.56],[31.69,31.43],[31.96,30.93],[32.19,31.26],[32.99,31.02],[33.77,30.97],[34.27,31.22],[34.82,29.76],[34.92,29.5],[34.64,29.1],[34.43,28.34],[34.16,27.82],[33.92,27.65],[33.59,27.97],[33.14,28.42],[32.42,29.85],[32.32,29.76],[32.73,28.7],[33.35,27.7],[34.1,26.14],[34.47,25.6],[34.8,25.03],[35.69,23.93],[35.49,23.75],[35.53,23.1],[36.69,22.21],[36.87,22]];(function(){"use strict";let s=document.getElementById("story");if(!s)return;let t=s.querySelector(".story-stage"),e=s.querySelector(".story-canvas"),n=[...s.querySelectorAll(".story-panel")],i=[...s.querySelectorAll(".story-label")],r=[...s.querySelectorAll(".story-index button")],o=s.querySelector(".story-marquee span"),a=matchMedia("(prefers-reduced-motion: reduce)").matches,l=()=>{s.classList.add("story--static")},c=()=>{s.classList.add("story--static","story--nogl")};if(a)return l();let h;try{h=new rh({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1})}catch{return c()}if(!h.getContext())return c();e.addEventListener("webglcontextlost",U=>{U.preventDefault(),c()});let d=U=>U*Math.PI/180,f=(U,K,it=1)=>new O(it*Math.cos(d(U))*Math.sin(d(K)),it*Math.sin(d(U)),it*Math.cos(d(U))*Math.cos(d(K))),u=(U,K)=>{let it=atob(U),nt=new Uint8Array(it.length);for(let Y=0;Y<it.length;Y++)nt[Y]=it.charCodeAt(Y);return{a:new Int16Array(nt.buffer),n:K}},g=U=>new le(U),C=U=>(U=(U+Math.PI)%(Math.PI*2),U<0&&(U+=Math.PI*2),U-Math.PI),p=(U=>()=>{U|=0,U=U+1831565813|0;let K=Math.imul(U^U>>>15,1|U);return K=K+Math.imul(K^K>>>7,61|K)^K,((K^K>>>14)>>>0)/4294967296})(777),m=new jo;m.background=g("#031f1b");let x=34,M=new Pn(x,1,.05,200);M.position.set(0,0,6);let v=new Ii;m.add(v);let E={time:{value:0},scale:{value:800}},y=new un(new no(1,96,64),new Mn({uniforms:{uTime:E.time,uAmber:{value:0}},vertexShader:"varying vec3 vP; varying vec3 vN; varying vec3 vV; void main(){ vP = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }",fragmentShader:`varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float uAmber;
      float gl(float v){ float f = abs(fract(v-0.5)-0.5); return 1.0 - smoothstep(0.0, 1.4*fwidth(v), f); }
      void main(){
        vec3 n = normalize(vN); float lit = dot(n, normalize(vec3(-0.5,0.55,0.75)))*0.5+0.5;
        vec3 col = mix(vec3(0.006,0.075,0.075), vec3(0.018,0.20,0.18), lit);
        float lat = asin(clamp(vP.y,-1.0,1.0)), lon = atan(vP.x, vP.z);
        float g = max(gl(lat/0.2618), gl(lon/0.2618)); col += vec3(0.35,1.0,0.8) * g * 0.07;
        float fr = pow(1.0 - clamp(dot(n, normalize(vV)),0.0,1.0), 2.6); col += mix(vec3(0.10,0.9,0.7), vec3(1.0,0.6,0.2), uAmber) * fr * 0.30;
        gl_FragColor = vec4(col, 1.0);
      }`}));v.add(y);let A=new un(new no(1.17,64,48),new Mn({transparent:!0,side:gn,blending:Ai,depthWrite:!1,uniforms:{uAmber:y.material.uniforms.uAmber},vertexShader:"varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"varying vec3 vN; uniform float uAmber; void main(){ float i = pow(max(0.0, 0.68 - dot(vN, vec3(0.0,0.0,1.0))), 3.2); gl_FragColor = vec4(mix(vec3(0.16,0.95,0.72), vec3(1.0,0.62,0.22), uAmber) * i * 0.55, i * 0.55); }"}));m.add(A);let w=(U,K,it,nt)=>new Mn({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{uTime:E.time,uScale:E.scale,uSize:{value:U},uColorA:{value:g(K)},uColorB:{value:g(it)},uAmber:y.material.uniforms.uAmber,uReveal:{value:9},uCenter:{value:f(30.04,31.24).normalize()},uBoost:{value:1},uEgypt:{value:nt?1:0},uAlphaK:{value:nt?.8:1}},vertexShader:`attribute float aSeed; uniform float uTime, uScale, uSize, uReveal, uBoost; uniform vec3 uCenter; varying float vA; varying float vS;
      void main(){
        vec4 mv = modelViewMatrix*vec4(position,1.0);
        vec3 nrm = normalize(mat3(modelViewMatrix)*normalize(position)); float face = dot(nrm, normalize(-mv.xyz));
        float d = acos(clamp(dot(normalize(position), uCenter), -1.0, 1.0));
        float rev = uReveal > 5.0 ? 1.0 : 1.0 - smoothstep(uReveal*0.30 - 0.06, uReveal*0.30, d);
        float tw = 0.75 + 0.25*sin(uTime*1.4 + aSeed*60.0);
        gl_PointSize = max(1.1, uSize*(0.7 + 0.7*aSeed)*tw*rev*uBoost*uScale / -mv.z);
        vA = rev * mix(0.07, 1.0, smoothstep(-0.05, 0.38, face)); vS = aSeed;
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:`uniform vec3 uColorA, uColorB; uniform float uAmber, uEgypt, uAlphaK; varying float vA; varying float vS;
      void main(){
        float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5, 0.12, d)*vA*uAlphaK; if (a < 0.01) discard;
        vec3 col = mix(uColorA, uColorB, vS); col = mix(col, vec3(1.0,0.62,0.22), uAmber*(0.35+0.65*fract(vS*9.0)));
        gl_FragColor = vec4(col, a);
      }`}),L=(U,K,it)=>{let nt=new Float32Array(U.n*3),lt=new Float32Array(U.n);for(let ft=0;ft<U.n;ft++){let et=f(U.a[ft*2]/100,U.a[ft*2+1]/100,K);nt.set([et.x,et.y,et.z],ft*3),lt[ft]=p()}let Y=new hn;Y.setAttribute("position",new _e(nt,3)),Y.setAttribute("aSeed",new _e(lt,1));let W=new jr(Y,it);return W.frustumCulled=!1,W},D=w(.011,"#2fb892","#9ff3d0",!1),P=w(.0019,"#74d94c","#d2f86a",!0),N=L(u(F0,14710),1.002,D),V=L(u(Q0,7471),1.003,P);v.add(N,V);let I=(U,K,it)=>new Mn({transparent:!0,depthWrite:!1,blending:Ai,side:Vn,uniforms:{uTime:E.time,uProg:{value:0},uAlpha:{value:1},uColor:{value:g(U)},uPulse:{value:K?1:0},uOff:{value:it||0}},vertexShader:"varying float vU; void main(){ vU = uv.x; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying float vU; uniform float uTime, uProg, uAlpha, uPulse, uOff; uniform vec3 uColor;
      void main(){ float vis = step(vU, uProg); float head = smoothstep(uProg-0.10, uProg, vU);
        float pk = uPulse * smoothstep(0.07, 0.0, abs(fract(uTime*0.2 + uOff) - vU));
        float a = vis * (0.50 + 0.5*head + pk*1.4) * uAlpha; gl_FragColor = vec4(uColor * (1.0 + pk), a); }`}),z=(U,K,it,nt,lt)=>{let Y=new un(new aa(new to(U,nt,"catmullrom",.5),lt||220,K,5,nt),it);return Y.frustumCulled=!1,v.add(Y),Y},X=z(O0.map(([U,K])=>f(K,U,1.006)),.0016,I("#d8f477"),!0,260);X.material.uniforms.uProg.value=1,X.material.uniforms.uAlpha.value=0;let Q=[[24.09,32.9],[24.98,32.87],[25.7,32.64],[26.16,32.72],[27.18,31.19],[28.09,30.75],[29.07,31.1],[30.04,31.24]],at=[[30.04,31.24],[30.8,30.9],[31.4,30.42]],J=[[30.04,31.24],[30.8,31.6],[31.42,31.81]],T=I("#d8f477"),ot=I("#d8f477"),yt=I("#d8f477");z(Q.map(([U,K])=>f(U,K,1.008)),.0026,T,!1,160),z(at.map(([U,K])=>f(U,K,1.008)),.0019,ot,!1,40),z(J.map(([U,K])=>f(U,K,1.008)),.0019,yt,!1,40);let zt=[["cairo",30.04,31.24],["alex",31.2,29.92],["aswan",24.09,32.9],["luxor",25.7,32.64],["suez",29.97,32.55],["hurghada",27.26,33.81]],$=[];zt.forEach(([U,K,it])=>{let nt=f(K,it,1.01),lt=new Ii;lt.position.copy(nt),lt.quaternion.setFromUnitVectors(new O(0,0,1),nt.clone().normalize());let Y=new un(new $r(.0075,20),new as({color:g("#e4ff7a"),transparent:!0,depthWrite:!1,blending:Ai})),W=new un(new eo(.0085,.0105,40),new as({color:g("#bfffe9"),transparent:!0,depthWrite:!1,blending:Ai}));lt.add(Y,W),v.add(lt),$.push({g:lt,core:Y,ring:W,ph:p()*6})});let gt=f(30.04,31.24).normalize(),xt=[];for(let U=0;U<3;U++){let K=new un(new eo(.97,1,80),new as({color:g("#d8f477"),transparent:!0,depthWrite:!1,blending:Ai,side:Vn}));K.position.copy(gt).multiplyScalar(1.004),K.quaternion.setFromUnitVectors(new O(0,0,1),gt),v.add(K),xt.push(K)}let St=[["geneva",46.2,6.15],["london",51.5,-.12],["newyork",40.7,-74],["beijing",39.9,116.4],["nairobi",-1.29,36.8],["dubai",25.2,55.3]],Ct=[];St.forEach(([U,K,it],nt)=>{let lt=f(30.04,31.24).normalize(),Y=f(K,it).normalize(),W=Math.acos(Jn.clamp(lt.dot(Y),-1,1)),ft=[];for(let wt=0;wt<=48;wt++){let Jt=wt/48,vt=lt.clone().multiplyScalar(Math.sin((1-Jt)*W)).add(Y.clone().multiplyScalar(Math.sin(Jt*W))).divideScalar(Math.sin(W));ft.push(vt.multiplyScalar(1.004+.13*Math.sin(Math.PI*Jt)*(.35+W/Math.PI)))}let et=I(nt===0?"#ffffff":"#7dffd0",!0,nt*.17);et.uniforms.uAlpha.value=.9,Ct.push({mesh:z(ft,.0017,et,!1,90),mat:et})});let Ut=[];[[1.34,62,.35],[1.52,-38,-.22]].forEach(([U,K,it],nt)=>{let lt=new Ii;lt.rotation.x=d(K),lt.rotation.z=nt*.9,m.add(lt);let Y=new ta(new hn().setFromPoints(Array.from({length:128},(ft,et)=>new O(Math.cos(et/128*6.2832)*U,0,Math.sin(et/128*6.2832)*U))),new qr({color:g("#8dffd2"),transparent:!0,opacity:.12})),W=new un(new $r(.014,16),new as({color:g("#e4ff7a"),blending:Ai,transparent:!0,depthWrite:!1,side:Vn}));lt.add(Y,W),Ut.push({holder:lt,sat:W,r:U,spd:it,a:nt*2})});let Ce=(()=>{let K=new Float32Array(2100),it=new Float32Array(700);for(let Y=0;Y<700;Y++){let W=new O(p()-.5,p()-.5,p()-.5).normalize().multiplyScalar(30+p()*40);K.set([W.x,W.y,W.z],Y*3),it[Y]=p()}let nt=new hn;nt.setAttribute("position",new _e(K,3)),nt.setAttribute("aSeed",new _e(it,1));let lt=new jr(nt,new Mn({transparent:!0,depthWrite:!1,blending:Ai,uniforms:{uTime:E.time,uScale:E.scale},vertexShader:"attribute float aSeed; uniform float uTime, uScale; varying float vA; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = max(1.0, (0.06+0.1*aSeed)*uScale/-mv.z*(0.7+0.3*sin(uTime*0.8+aSeed*50.0))); vA = 0.25+0.5*aSeed; gl_Position = projectionMatrix*mv; }",fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord-0.5); gl_FragColor = vec4(0.75,1.0,0.9, smoothstep(0.5,0.1,d)*vA); }"}));return lt.frustumCulled=!1,m.add(lt),lt})(),ht={lon:8,lat:20,dist:5,gx:-.27,gy:0,spin:1,spinMix:1,nile:0,reveal:9,border:0,markers:0,labA:0,labB:0,arcs:0,rings:0,amber:0},Vt=0,Lt=1,Rt=1,$t=!1,se=!0,j=!0,Kt={x:0,y:0,tx:0,ty:0},Pt={lon:0,lat:0,vx:0,vy:0,active:!1,id:-1,x:0,y:0,t:0};t.addEventListener("pointermove",U=>{let K=t.getBoundingClientRect();Kt.tx=((U.clientX-K.left)/K.width-.5)*2,Kt.ty=((U.clientY-K.top)/K.height-.5)*2},{passive:!0});let ye=".story-panel, a, button, .story-index, .story-skip";t.addEventListener("pointerdown",U=>{if(!(U.button>0||U.target.closest&&U.target.closest(ye))){Pt.active=!0,Pt.id=U.pointerId,Pt.x=U.clientX,Pt.y=U.clientY,Pt.t=performance.now(),Pt.vx=Pt.vy=0,Pt.touch=U.pointerType==="touch";try{t.setPointerCapture(U.pointerId)}catch{}t.classList.add("is-dragging")}}),t.addEventListener("pointermove",U=>{if(!Pt.active||U.pointerId!==Pt.id)return;let K=performance.now(),it=Math.max(.008,(K-Pt.t)/1e3),nt=.11+.05*ht.dist,lt=U.clientX-Pt.x,Y=Pt.touch?0:U.clientY-Pt.y;Pt.lon-=lt*nt,Pt.lat+=Y*nt,Pt.vx=Jn.lerp(Pt.vx,-lt*nt/it,.4),Pt.vy=Jn.lerp(Pt.vy,Y*nt/it,.4),Pt.x=U.clientX,Pt.y=U.clientY,Pt.t=K});let re=U=>{!Pt.active||U&&U.pointerId!==Pt.id||(Pt.active=!1,t.classList.remove("is-dragging"),Pt.vx=Jn.clamp(Pt.vx,-160,160),Pt.vy=Jn.clamp(Pt.vy,-90,90))};t.addEventListener("pointerup",re),t.addEventListener("pointercancel",re);let ve=new O,Ne=new O,F=new O;function ce(U){let K=Lt/Rt,it=Math.max(.6,ht.dist-1),nt=2*Math.tan(d(x/2))*it,lt=nt*K;if(Kt.x+=(Kt.tx-Kt.x)*.05,Kt.y+=(Kt.ty-Kt.y)*.05,Vt=C(Vt+U*.11*ht.spin),!Pt.active){Pt.lon+=Pt.vx*U,Pt.lat+=Pt.vy*U;let vt=Math.pow(.02,U);Pt.vx*=vt,Pt.vy*=vt;let oe=Math.exp(-U*.3);Pt.lon*=oe,Pt.lat*=oe}Pt.lat=Jn.clamp(Pt.lat,-55,55);let Y=E.time.value,W=Math.sin(Y*.33)*2.2,ft=Math.sin(Y*.27+1)*1.1,et=ht.lon+W+Pt.lon+Vt*180/Math.PI*ht.spinMix,wt=se?1:-1;v.position.set(ht.gx*wt*lt+Kt.x*.05,ht.gy*nt-Kt.y*.03,0),v.rotation.set(d(ht.lat+ft+Pt.lat)+Kt.y*.1,-d(et)-Kt.x*.16,0),A.position.copy(v.position),Ut.forEach(vt=>{vt.holder.position.copy(v.position),vt.a+=U*vt.spd,vt.sat.position.set(Math.cos(vt.a)*vt.r,0,Math.sin(vt.a)*vt.r),vt.sat.lookAt(M.position),vt.sat.visible=ht.dist>3.6,vt.sat.scale.setScalar(Math.max(.5,ht.dist/5))}),M.position.set(0,0,ht.dist),M.lookAt(0,0,0);let Jt=Jn.clamp(ht.dist/5.4,.28,1);D.uniforms.uBoost.value=Jt,P.uniforms.uBoost.value=Jn.clamp(ht.dist/2.6,.7,1.4),P.uniforms.uReveal.value=ht.reveal,D.uniforms.uReveal.value=9,y.material.uniforms.uAmber.value=ht.amber,T.uniforms.uProg.value=Jn.clamp(ht.nile/.72,0,1),ot.uniforms.uProg.value=Jn.clamp((ht.nile-.72)/.28,0,1),yt.uniforms.uProg.value=ot.uniforms.uProg.value,[T,ot,yt].forEach(vt=>{vt.uniforms.uAlpha.value=ht.nile>0?1:0}),X.material.uniforms.uAlpha.value=ht.border,$.forEach((vt,oe)=>{let xe=E.time.value*1.6+vt.ph,be=ht.markers*(.9+.1*Math.sin(xe));vt.core.scale.setScalar(Math.max(be,1e-4)),vt.core.material.opacity=ht.markers;let ge=xe*.35%1;vt.ring.scale.setScalar(Math.max(ht.markers,1e-4)*(1+ge*2.2)),vt.ring.material.opacity=ht.markers*(1-ge)}),xt.forEach((vt,oe)=>{let xe=(E.time.value*.16+oe/3)%1;vt.scale.setScalar(.02+xe*.55),vt.material.opacity=ht.rings*(1-xe)*.55,vt.visible=ht.rings>.01}),Ct.forEach((vt,oe)=>{vt.mat.uniforms.uProg.value=Jn.clamp(ht.arcs*1.35-oe*.05,0,1),vt.mat.uniforms.uAlpha.value=ht.arcs>0?.9:0}),Ce.rotation.y+=U*.004,v.updateMatrixWorld(),F.copy(M.position),i.forEach(vt=>{let[oe,xe]=vt.dataset.ll.split(",").map(Number),be=vt.dataset.g,ge=ht[be==="a"?"labA":"labB"];ve.copy(f(oe,xe,1.02)),v.localToWorld(ve),Ne.copy(ve).sub(v.position).normalize();let me=Ne.dot(F.clone().sub(ve).normalize());ve.project(M);let Je=(ve.x*.5+.5)*Lt,Se=(-ve.y*.5+.5)*Rt,$e=ge*Jn.smoothstep(me,.12,.35);vt.style.opacity=$e.toFixed(3),vt.style.transform=`translate3d(${Je.toFixed(1)}px,${Se.toFixed(1)}px,0)`,vt.style.visibility=$e<.02?"hidden":"visible"})}function te(){let U=t.getBoundingClientRect();Lt=Math.max(280,U.width),Rt=Math.max(320,U.height);let K=Math.min(window.devicePixelRatio||1,j?1.75:1.1);h.setPixelRatio(K),h.setSize(Lt,Rt,!1),M.aspect=Lt/Rt,M.updateProjectionMatrix(),E.scale.value=h.domElement.height/(2*Math.tan(d(x/2)));let it=Lt<860;se=getComputedStyle(t).direction==="rtl",(it!==$t||!It)&&($t=it,k())}let It=null,mt=null,ee=0,bt=0,kt=null,b=()=>parseFloat(getComputedStyle(t).top)||67,_=[0,.14,.3,.47,.64,.81];function k(){It&&It.kill(),mt&&mt.kill(),_i.set(n,{clearProps:"all"}),_i.set(o,{clearProps:"all"}),_i.set(n,{transformPerspective:900}),Object.assign(ht,{lon:8,lat:20,dist:$t?6.2:5,gx:$t?0:-.27,gy:$t?.2:0,spin:1,spinMix:1,nile:0,reveal:9,border:0,markers:0,labA:0,labB:0,arcs:0,rings:0,amber:0});let U=$t,K=Lt/Rt<1.5?1.3:1,it=W=>U?0:W*K,nt=U?.19:0;It=_i.timeline({paused:!0,defaults:{ease:"power2.inOut"}}),It.to(ht,{lon:31,lat:26,dist:U?4.3:3.5,gx:it(.25),gy:nt,spin:0,spinMix:0,duration:.07},.1),It.to(ht,{border:1,duration:.06,ease:"none"},.17),It.to(ht,{lon:31.3,lat:27.2,dist:U?3.2:2.35,gx:it(-.23),gy:nt,reveal:1,duration:.06},.27),It.to(ht,{markers:1,duration:.05,ease:"none"},.33).to(ht,{nile:1,duration:.12,ease:"none"},.34).to(ht,{labA:1,duration:.04,ease:"none"},.37),It.to(ht,{lon:29,lat:30,dist:U?4.6:3.4,gx:it(.24),gy:nt,labA:0,duration:.06},.44),It.to(ht,{arcs:1,rings:1,duration:.09,ease:"none"},.5).to(ht,{labB:1,duration:.04,ease:"none"},.52),It.to(ht,{lon:22,lat:18,dist:U?5.6:4.4,gx:it(-.26),gy:nt,arcs:.35,rings:0,labB:0,duration:.06},.61),It.to(ht,{amber:1,duration:.05,ease:"sine.inOut"},.68).to(ht,{amber:0,duration:.06,ease:"sine.inOut"},.74),It.to(ht,{lon:40,lat:22,dist:U?6.8:7.4,gx:it(0),gy:U?.22:.27,arcs:0,markers:.5,nile:1,spin:1,spinMix:1,duration:.06},.78);let lt=W=>W.dataset.side==="start"===se?1:-1,Y=[[0,.1,.14],[.14,0,.31],[.31,0,.48],[.48,0,.65],[.65,0,.82],[.82,0,2]];n.forEach((W,ft)=>{let[et,,wt]=Y[ft],Jt=lt(W),vt=.04,oe=U?{yPercent:40,autoAlpha:0}:{xPercent:Jt*70,autoAlpha:0,rotateY:-Jt*16},xe=U?{yPercent:0,autoAlpha:1}:{xPercent:0,autoAlpha:1,rotateY:0};if(ft===0){It.to(W,{...U?{yPercent:30}:{xPercent:Jt*70,rotateY:-Jt*16},autoAlpha:0,ease:"power2.in",duration:vt},wt-vt);return}_i.set(W,oe),It.fromTo(W,oe,{...xe,duration:vt,ease:"power3.out",immediateRender:!1},et),ft<n.length-1&&It.to(W,{...oe,ease:"power2.in",duration:vt},wt-vt)}),It.to(o,{xPercent:se?38:-38,ease:"none",duration:1},0),mt=qt.create({trigger:s,start:()=>"top "+b()+"px",invalidateOnRefresh:!0,end:"bottom bottom",onUpdate:W=>{ee=W.progress}}),bt=ee=Math.max(0,Math.min(1,mt.progress||0)),It.progress(bt),ce(0),qt.refresh()}let ut=!1,ct=!0,dt=0,At=0,H=0,rt=U=>{if(!ut)return;let K=U,it=Math.min(.05,H?K-H:.016);H=K,E.time.value=K,bt+=(ee-bt)*Math.min(1,it*7),Math.abs(ee-bt)<2e-4&&(bt=ee),It.progress(bt),ce(it),h.render(m,M);let nt=_.reduce((lt,Y,W)=>bt>=Y-.01?W:lt,0);r.forEach((lt,Y)=>lt.classList.toggle("is-on",Y===nt)),s.classList.toggle("is-started",bt>.015),++dt>30&&dt<150&&it>.034&&At++,dt===150&&j&&At>60&&pt()},pt=()=>{j=!1,te()},R=U=>{U&&!ut&&!a&&ct&&!document.hidden?(ut=!0,H=0,_i.ticker.add(rt)):!U&&ut&&(ut=!1,_i.ticker.remove(rt))},st=()=>{E.time.value=2,It.progress(bt),ce(0),h.render(m,M)};_i.registerPlugin(qt),kt=new B0({lerp:.09,smoothWheel:!0}),kt.on("scroll",qt.update),_i.ticker.add(U=>kt.raf(U*1e3)),_i.ticker.lagSmoothing(0),new ResizeObserver(()=>{te(),ut||st()}).observe(t),new IntersectionObserver(U=>{ct=U[0].isIntersecting,R(ct)},{threshold:0}).observe(s),document.addEventListener("visibilitychange",()=>R(!document.hidden)),addEventListener("athar-lang",()=>{te(),k(),ut||st()}),r.forEach((U,K)=>U.addEventListener("click",()=>{let it=s.getBoundingClientRect().top+scrollY,nt=s.offsetHeight-t.offsetHeight,lt=it-b()+nt*(_[K]+(K?.045:0));kt?kt.scrollTo(lt,{duration:1.6}):scrollTo({top:lt,behavior:a?"auto":"smooth"})}));let tt=s.querySelector(".story-skip");tt&&tt.addEventListener("click",U=>{let K=document.getElementById("story-end");if(!K)return;U.preventDefault();let it=K.getBoundingClientRect().top+scrollY-70;kt?kt.scrollTo(it,{duration:1.4}):scrollTo({top:it})}),te(),s.classList.add("is-ready"),R(!0),window.AtharStory={drag:Pt,setProgress(U){ee=bt=U,It.progress(U),ce(0),h.render(m,M)},stop:()=>R(!1),state:ht,resize:te}})();})();
